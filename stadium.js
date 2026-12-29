(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jc=0,nl=1,$c=2;var Js=1,Kc=2,fs=3,mi=0,Ft=1,pt=2,Pi=0,ds=1,$s=2,il=3,sl=4,jc=5;var Li=100,Qc=101,eh=102,th=103,nh=104,ih=200,sh=201,rh=202,ah=203,rl=204,al=205,oh=206,lh=207,ch=208,hh=209,uh=210,fh=211,dh=212,ph=213,mh=214,Hr=0,Wr=1,Xr=2,is=3,qr=4,Yr=5,Zr=6,Jr=7,ol=0,gh=1,vh=2,Nn=0,ll=1,cl=2,hl=3,ul=4,fl=5,dl=6,pl=7;var ml=300,$n=301,gi=302,Ks=303,js=304,ss=1e3,En=1001,$r=1002,et=1003,xa=1004;var gl=1005;var vt=1006,xh=1007;var tn=1008;var Ot=1009,vl=1010,xl=1011,ps=1012,_a=1013,Bt=1014,nn=1015,zt=1016,ya=1017,Ma=1018,Di=1020,_l=35902,yl=35899,Ml=1021,bl=1022,Mn=1023,Rn=1026,Un=1027,ba=1028,Sa=1029,vi=1030,wa=1031;var Ta=1033,Qs=33776,er=33777,tr=33778,nr=33779,Aa=35840,Ea=35841,Ca=35842,Ra=35843,Ia=36196,Pa=37492,La=37496,Da=37488,Na=37489,ir=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,ka=37812,Va=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,$a=36492,Ka=36494,ja=36495,Qa=36283,eo=36284,sr=36285,to=36286;var Ps=2300,Kr=2301,kr=2302,$o=2303,Ko=2400,jo=2401,Qo=2402;var _h=3200;var Sl=0,yh=1,Kn="",Qt="srgb",Ls="srgb-linear",Ds="linear",lt="srgb";var Vr=7680;var Mh=519,bh=512,Sh=513,wh=514,wl=515,Th=516,Ah=517,Tl=518,Al=519,Eh=35044,Fn=35048;var El="300 es",un=2e3,Ns=2001;function Wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xu.Float16Array=Float16Array);function qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=rs("canvas");return i.style.display="block",i}var Mc={},as=null;function Cl(...i){let e="THREE."+i.shift();as?as("log",e,...i):console.log(e,...i)}function Rh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Rh(i);let e="THREE."+i.shift();if(as)as("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){i=Rh(i);let e="THREE."+i.shift();if(as)as("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cn(...i){let e=i.join(" ");e in Mc||(Mc[e]=!0,Oe(...i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ph={[Hr]:Hr,[Xr]:Zr,[qr]:qr,[is]:Yr,[Wr]:Wr,[Zr]:Xr,[Jr]:Jr,[Yr]:is},In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=1234567,Rs=Math.PI/180,os=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function Yu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function Ju(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function $u(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function Ku(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ef(i,e){return i+Math.random()*(e-i)}function tf(i){return i*(.5-Math.random())}function nf(i){i!==void 0&&(bc=i);let e=bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sf(i){return i*Rs}function rf(i){return i*os}function af(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function of(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function rr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),m=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*v,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*v,o*c);break;case"ZYZ":i.set(l*v,l*m,o*h,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var On={DEG2RAD:Rs,RAD2DEG:os,generateUUID:ms,clamp:Ze,euclideanModulo:Rl,mapLinear:Yu,inverseLerp:Zu,lerp:Is,damp:Ju,pingpong:$u,smoothstep:Ku,smootherstep:ju,randInt:Qu,randFloat:ef,randFloatSpread:tf,seededRandom:nf,degToRad:sf,radToDeg:rf,isPowerOfTwo:af,ceilPowerOfTwo:of,floorPowerOfTwo:rr,setQuaternionFromProperEuler:lf,normalize:Dh,denormalize:Lh},Ul=class Ul{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ul.prototype.isVector2=!0;var We=Ul,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==v){let d=l*u+c*m+h*v+f*_;d<0&&(u=-u,m=-m,v=-v,_=-_,d=-d);let p=1-o;if(d<.9995){let x=Math.acos(d),A=Math.sin(x);p=Math.sin(p*x)/A,o=Math.sin(o*x)/A,l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+_*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+v*o,f=f*p+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*f+l*m-c*u,e[t+1]=l*v+h*u+c*f-o*m,e[t+2]=c*v+h*m+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f+u*m*v;break;case"YZX":this._x=u*h*f+c*m*v,this._y=c*m*f+u*h*v,this._z=c*h*v-u*m*f,this._w=c*h*f-u*m*v;break;case"XZY":this._x=u*h*f-c*m*v,this._y=c*m*f-u*h*v,this._z=c*h*v+u*m*f,this._w=c*h*f+u*m*v;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fl=class Fl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fl.prototype.isVector3=!0;var O=Fl,Ro=new O,Sc=new Pn,Ol=class Ol{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],_=s[0],d=s[3],p=s[6],x=s[1],A=s[4],M=s[7],w=s[2],b=s[5],g=s[8];return r[0]=a*_+o*x+l*w,r[3]=a*d+o*A+l*b,r[6]=a*p+o*M+l*g,r[1]=c*_+h*x+f*w,r[4]=c*d+h*A+f*b,r[7]=c*p+h*M+f*g,r[2]=u*_+m*x+v*w,r[5]=u*d+m*A+v*b,r[8]=u*p+m*M+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,v=t*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Io.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Io.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Io.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ol.prototype.isMatrix3=!0;var Ve=Ol,Io=new Ve,wc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){let i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var je=cf();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,jr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=rs("canvas")),Vi.width=e.width,Vi.height=e.height;let s=Vi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hf=0,ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var uf=0,Lo=new O,Yt=class i extends In{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=vt,a=tn,o=Mn,l=Ot,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ms(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ml;Yt.DEFAULT_ANISOTROPY=1;var Bl=class Bl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],v=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(m+1)/2,w=(p+1)/2,b=(h+u)/4,g=(f+_)/4,y=(v+d)/4;return A>M&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=g/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-v)*(d-v)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(d-v)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bl.prototype.isVector4=!0;var Qe=Bl,Qr=class extends In{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_t=class extends Qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Us=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=et,this.minFilter=et,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=et,this.minFilter=et,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var va=class va{constructor(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d)}set(e,t,n,s,r,a,o,l,c,h,f,u,m,v,_,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+v*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,v=c*h,_=c*f;t[0]=u+_*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,v=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=l*h,t[4]=v*c-m,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=v*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+v,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,m=a*c,v=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,df)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),si.crossVectors(n,Kt),si.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),si.crossVectors(n,Kt)),si.normalize(),pr.crossVectors(Kt,si),s[0]=si.x,s[4]=pr.x,s[8]=Kt.x,s[1]=si.y,s[5]=pr.y,s[9]=Kt.y,s[2]=si.z,s[6]=pr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],_=n[6],d=n[10],p=n[14],x=n[3],A=n[7],M=n[11],w=n[15],b=s[0],g=s[4],y=s[8],P=s[12],C=s[1],L=s[5],F=s[9],D=s[13],z=s[2],H=s[6],X=s[10],B=s[14],Y=s[3],q=s[7],Q=s[11],pe=s[15];return r[0]=a*b+o*C+l*z+c*Y,r[4]=a*g+o*L+l*H+c*q,r[8]=a*y+o*F+l*X+c*Q,r[12]=a*P+o*D+l*B+c*pe,r[1]=h*b+f*C+u*z+m*Y,r[5]=h*g+f*L+u*H+m*q,r[9]=h*y+f*F+u*X+m*Q,r[13]=h*P+f*D+u*B+m*pe,r[2]=v*b+_*C+d*z+p*Y,r[6]=v*g+_*L+d*H+p*q,r[10]=v*y+_*F+d*X+p*Q,r[14]=v*P+_*D+d*B+p*pe,r[3]=x*b+A*C+M*z+w*Y,r[7]=x*g+A*L+M*H+w*q,r[11]=x*y+A*F+M*X+w*Q,r[15]=x*P+A*D+M*B+w*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],v=e[3],_=e[7],d=e[11],p=e[15],x=l*m-c*u,A=o*m-c*f,M=o*u-l*f,w=a*m-c*h,b=a*u-l*h,g=a*f-o*h;return t*(_*x-d*A+p*M)-n*(v*x-d*w+p*b)+s*(v*A-_*w+p*g)-r*(v*M-_*b+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],v=e[12],_=e[13],d=e[14],p=e[15],x=t*o-n*a,A=t*l-s*a,M=t*c-r*a,w=n*l-s*o,b=n*c-r*o,g=s*c-r*l,y=h*_-f*v,P=h*d-u*v,C=h*p-m*v,L=f*d-u*_,F=f*p-m*_,D=u*p-m*d,z=x*D-A*F+M*L+w*C-b*P+g*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return e[0]=(o*D-l*F+c*L)*H,e[1]=(s*F-n*D-r*L)*H,e[2]=(_*g-d*b+p*w)*H,e[3]=(u*b-f*g-m*w)*H,e[4]=(l*C-a*D-c*P)*H,e[5]=(t*D-s*C+r*P)*H,e[6]=(d*M-v*g-p*A)*H,e[7]=(h*g-u*M+m*A)*H,e[8]=(a*F-o*C+c*y)*H,e[9]=(n*C-t*F-r*y)*H,e[10]=(v*b-_*M+p*x)*H,e[11]=(f*M-h*b-m*x)*H,e[12]=(o*P-a*L-l*y)*H,e[13]=(t*L-n*P+s*y)*H,e[14]=(_*A-v*w-d*x)*H,e[15]=(h*w-f*A+u*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,v=r*f,_=a*h,d=a*f,p=o*f,x=l*c,A=l*h,M=l*f,w=n.x,b=n.y,g=n.z;return s[0]=(1-(_+p))*w,s[1]=(m+M)*w,s[2]=(v-A)*w,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(u+p))*b,s[6]=(d+x)*b,s[7]=0,s[8]=(v+A)*g,s[9]=(d-x)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length(),o=Gi.set(s[4],s[5],s[6]).length(),l=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,f=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(l)v=r/(a-r),_=a*r/(a-r);else if(o===un)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ns)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=un,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(l)v=1/(a-r),_=a/(a-r);else if(o===un)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ns)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;var it=va,Gi=new O,gn=new it,ff=new O(0,0,0),df=new O(1,1,1),si=new O,pr=new O,Kt=new O,Ac=new it,Ec=new Pn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pf=0,Cc=new O,Hi=new Pn,Gn=new it,mr=new O,Ss=new O,mf=new O,gf=new Pn,Rc=new O(1,0,0),Ic=new O(0,1,0),Pc=new O(0,0,1),Lc={type:"added"},vf={type:"removed"},Wi={type:"childadded",child:null},Do={type:"childremoved",child:null},No=!0,Uo=!0,Jt=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new li,n=new Pn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ve}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=No,this.matrixWorldAutoUpdate=Uo,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Rc,e)}rotateY(e){return this.rotateOnAxis(Ic,e)}rotateZ(e){return this.rotateOnAxis(Pc,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rc,e)}translateY(e){return this.translateOnAxis(Ic,e)}translateZ(e){return this.translateOnAxis(Pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Ss,mr,this.up):Gn.lookAt(mr,Ss,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),Do.child=e,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo=e}};Jt.DEFAULT_UP=new O(0,1,0);var Ci=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xf={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Rl(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fo(a,r,e+1/3),this.g=Fo(a,r,e),this.b=Fo(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=Nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return je.workingToColorSpace(Ht.copy(this),e),Math.round(Ze(Ht.r*255,0,255))*65536+Math.round(Ze(Ht.g*255,0,255))*256+Math.round(Ze(Ht.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Qt){je.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(Si),vn.s===0&&(vn.h=Si.h),Si.s===0&&(Si.h=vn.h);let n=Is(vn.h,Si.h,t),s=Is(vn.s,Si.s,t),r=Is(vn.l,Si.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Je;Je.NAMES=Nh;var Zn=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new O,Hn=new O,Oo=new O,Wn=new O,Xi=new O,qi=new O,Dc=new O,Bo=new O,zo=new O,ko=new O,Vo=new Qe,Go=new Qe,Ho=new Qe,Os=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Hn.subVectors(n,t),Oo.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Hn),l=xn.dot(Oo),c=Hn.dot(Hn),h=Hn.dot(Oo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vo.setScalar(0),Go.setScalar(0),Ho.setScalar(0),Vo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),Ho.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Hn.subVectors(e,t),xn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,n),qi.subVectors(r,n),Bo.subVectors(e,n);let l=Xi.dot(Bo),c=qi.dot(Bo);if(l<=0&&c<=0)return t.copy(n);zo.subVectors(e,s);let h=Xi.dot(zo),f=qi.dot(zo);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Xi,a);ko.subVectors(e,r);let m=Xi.dot(ko),v=qi.dot(ko);if(v>=0&&m<=v)return t.copy(r);let _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(qi,o);let d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return Dc.subVectors(r,s),o=(f-h)/(f-h+(m-v)),t.copy(s).addScaledVector(Dc,o);let p=1/(d+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),vr.subVectors(this.max,ws),Yi.subVectors(e.a,ws),Zi.subVectors(e.b,ws),Ji.subVectors(e.c,ws),!Wo(_f,Yi,Zi,Ji,vr)))return!1;ri.subVectors(Zi,Yi),ai.subVectors(Ji,Zi),wi.subVectors(Yi,Ji);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-wi.z,wi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-wi.y,wi.x,0];return Wo(t,Yi,Zi,Ji,vr)?(xr.crossVectors(ri,ai),t=[xr.x,xr.y,xr.z],Wo(t,Yi,Zi,Ji,vr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,gr=new fn,Yi=new O,Zi=new O,Ji=new O,ri=new O,ai=new O,wi=new O,ws=new O,vr=new O,xr=new O,Ti=new O,_f=[1,0,0,0,1,0,0,0,1];function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tt=new O,_r=new We,yf=0,Lt=class extends In{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?Il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.array)}};var Bs=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mf=new fn,Ts=new O,Xo=new O,ci=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Xo)),this.expandByPoint(Ts.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bf=0,hn=new it,qo=new Jt,$i=new O,jt=new fn,As=new fn,Tn=new O,yr=new O,Mr=new O,$t=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?zs:Bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,jt.min),Mr.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(yr),this.boundingBox.expandByPoint(Mr)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(yr.addVectors(jt.min,As.min),Mr.addVectors(jt.max,As.max),jt.expandByPoint(yr),jt.expandByPoint(Mr)):(jt.expandByPoint(As.min),jt.expandByPoint(As.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),Tn.add($i)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;let h=new O,f=new O,u=new O,m=new We,v=new We,_=new We,d=new O,p=new O;function x(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),v.sub(m),_.sub(m);let F=1/(v.x*_.y-_.x*v.y);isFinite(F)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(F),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-_.x).multiplyScalar(F),o[P].add(d),o[C].add(d),o[L].add(d),l[P].add(p),l[C].add(p),l[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,C=A.length;P<C;++P){let L=A[P],F=L.start,D=L.count;for(let z=F,H=Math.min(e.count,F+D);z<H;z+=3)x(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new O,w=new O,b=new O,g=new O;function y(P){b.fromBufferAttribute(s,P),g.copy(b);let C=o[P];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,C);let F=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,C=n.count;P<C;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),_=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)u[v++]=c[m++]}return new Lt(u,h,f)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yo=new O,Sf=new O,wf=new Ve,yn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yo.subVectors(n,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wf.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tf=0,Ri=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ds,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qn=new O,Zo=new O,br=new O,Sr=new O,ta=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Zo.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Zo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(br),o=Sr.dot(this.direction),l=-Sr.dot(br),c=Sr.lengthSq(),h=Math.abs(1-a*a),f,u,m,v;if(h>0)if(f=a*l-o,u=a*o-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zo).addScaledVector(br,u),m}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,_=t.y-a.y,d=t.z-a.z,p=n.x-a.x,x=n.y-a.y,A=n.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),g,y,P,C,L,F,D,z,H,X,B,Y;if(M>=w&&M>=b?(P=l,F=f,H=v,Y=p,l>=0?(g=c,y=h,C=u,L=m,D=_,z=d,X=x,B=A):(g=h,y=c,C=m,L=u,D=d,z=_,X=A,B=x)):w>=b?(P=c,F=u,H=_,Y=x,c>=0?(g=h,y=l,C=m,L=f,D=d,z=v,X=A,B=p):(g=l,y=h,C=f,L=m,D=v,z=d,X=p,B=A)):(P=h,F=m,H=d,Y=A,h>=0?(g=l,y=c,C=f,L=u,D=v,z=_,X=p,B=x):(g=c,y=l,C=u,L=f,D=_,z=v,X=x,B=p)),P===0)return null;let q=g/P,Q=y/P,pe=1/P,ye=C-q*F,ke=L-Q*F,J=D-q*H,ce=z-Q*H,Me=X-q*Y,Ee=B-Q*Y,ae=Me*ce-Ee*J,De=ye*Ee-ke*Me,st=J*ke-ce*ye;if(s){if(ae<0||De<0||st<0)return null}else if((ae<0||De<0||st<0)&&(ae>0||De>0||st>0))return null;let Ie=ae+De+st;if(Ie===0)return null;let tt=pe*(ae*F+De*H+st*Y);return(Ie>0?tt<0:tt>0)?null:this.at(tt/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},na=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new it,Ai=new ta,wr=new ci,Uc=new O,Tr=new O,Ar=new O,Er=new O,Fc=new O,Oc=new O,Bc=new O,Cr=new We,Rr=new We,Ir=new We,Jo=new Qe,Pr=new Qe,zc=new O,Lr=new O,yt=class extends Jt{constructor(e=new $t,t=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Pr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Jo.fromBufferAttribute(a[c],t),o?Pr.addScaledVector(Jo,f):Pr.addScaledVector(Jo.sub(n),f))}n.add(Pr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(wr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(wr,Uc)===null||Ai.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let d=u[v],p=a[d.materialIndex],x=Math.max(d.start,m.start),A=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,w=A;M<w;M+=3){let b=o.getX(M),g=o.getX(M+1),y=o.getX(M+2);s=Dr(this,p,e,n,c,h,f,b,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){let x=o.getX(d),A=o.getX(d+1),M=o.getX(d+2);s=Dr(this,a,e,n,c,h,f,x,A,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let d=u[v],p=a[d.materialIndex],x=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,w=A;M<w;M+=3){let b=M,g=M+1,y=M+2;s=Dr(this,p,e,n,c,h,f,b,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=v,p=_;d<p;d+=3){let x=d,A=d+1,M=d+2;s=Dr(this,a,e,n,c,h,f,x,A,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Af(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lr);return c<t.near||c>t.far?null:{distance:c,point:Lr.clone(),object:i}}function Dr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Tr),i.getVertexAttribute("position",l,Ar),i.getVertexAttribute("position",c,Er);let h=Af(i,e,t,n,Tr,Ar,Er,zc);if(h){let f=new O;Os.getBarycoord(zc,Tr,Ar,Er,f),s&&(i.getVertexAttribute("uv",o,Cr),i.getVertexAttribute("uv",l,Rr),i.getVertexAttribute("uv",c,Ir),h.uv=new We().addScaledVector(Cr,f.x).addScaledVector(Rr,f.y).addScaledVector(Ir,f.z)),r&&(i.getVertexAttribute("uv1",o,Cr),i.getVertexAttribute("uv1",l,Rr),i.getVertexAttribute("uv1",c,Ir),h.uv1=new We().addScaledVector(Cr,f.x).addScaledVector(Rr,f.y).addScaledVector(Ir,f.z)),a&&(i.getVertexAttribute("normal",o,Fc),i.getVertexAttribute("normal",l,Oc),i.getVertexAttribute("normal",c,Bc),h.normal=new O().addScaledVector(Fc,f.x).addScaledVector(Oc,f.y).addScaledVector(Bc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Os.getNormal(Tr,Ar,Er,u.normal),h.face=u,h.barycoord=f}return h}var ks=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=et,h=et,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new it,kc=new it,Nr=[],Vc=new fn,Ef=new it,Es=new yt,Cs=new ci,hi=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ut(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ef)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Vc.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Cs.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),kc.multiplyMatrices(n,Ki),Es.matrixWorld=kc,Es.raycast(e,Nr);for(let a=0,o=Nr.length;a<o;a++){let l=Nr[a];l.instanceId=r,l.object=this,t.push(l)}Nr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ut(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,ba,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ei=new ci,Cf=new We(.5,.5),Ur=new O,Jn=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],_=r[9],d=r[10],p=r[11],x=r[12],A=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,p-v,w-x).normalize(),s[1].setComponents(c+a,m+h,p+v,w+x).normalize(),s[2].setComponents(c+o,m+f,p+_,w+A).normalize(),s[3].setComponents(c-o,m-f,p-_,w-A).normalize(),n)s[4].setComponents(l,u,d,M).normalize(),s[5].setComponents(c-l,m-u,p-d,w-M).normalize();else if(s[4].setComponents(c-l,m-u,p-d,w-M).normalize(),t===un)s[5].setComponents(c+l,m+u,p+d,w+M).normalize();else if(t===Ns)s[5].setComponents(l,u,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);let t=Cf.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new it,ia=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(Gc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vs=class extends Yt{constructor(e=[],t=$n,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zt=class extends Yt{constructor(e,t,n=Bt,s,r,a,o=et,l=et,c,h=Rn,f=1){if(h!==Rn&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gs=class extends Zt{constructor(e,t=Bt,n=$n,s,r,a=et,o=et,l,c=Rn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hs=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function v(_,d,p,x,A,M,w,b,g,y,P){let C=M/g,L=w/y,F=M/2,D=w/2,z=b/2,H=g+1,X=y+1,B=0,Y=0,q=new O;for(let Q=0;Q<X;Q++){let pe=Q*L-D;for(let ye=0;ye<H;ye++){let ke=ye*C-F;q[_]=ke*x,q[d]=pe*A,q[p]=z,c.push(q.x,q.y,q.z),q[_]=0,q[d]=0,q[p]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(ye/g),f.push(1-Q/y),B+=1}}for(let Q=0;Q<y;Q++)for(let pe=0;pe<g;pe++){let ye=u+pe+H*Q,ke=u+pe+H*(Q+1),J=u+(pe+1)+H*(Q+1),ce=u+(pe+1)+H*Q;l.push(ye,ke,ce),l.push(ke,J,ce),Y+=6}o.addGroup(m,Y,P),m+=Y,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ws=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,m=[],v=[],_=[],d=[];for(let p=0;p<h;p++){let x=p*u-a;for(let A=0;A<c;A++){let M=A*f-r;v.push(M,-x,0),_.push(0,0,1),d.push(A/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let A=x+c*p,M=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;m.push(A,M,b),m.push(M,w,b)}this.setIndex(m),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,u=new O,m=[],v=[],_=[],d=[];for(let p=0;p<=n;p++){let x=[],A=p/n,M=a+A*o,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let P=y/t,C=s+P*r;f.x=-b*Math.cos(C),f.y=w,f.z=b*Math.sin(C),v.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(P+g,1-A),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let A=h[p][x+1],M=h[p][x],w=h[p+1][x],b=h[p+1][x+1];(p!==0||a>0)&&m.push(A,M,b),(p!==n-1||l<Math.PI)&&m.push(M,w,b)}this.setIndex(m),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hc(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Uh={clone:Ni,merge:Wt},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ln=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ko,endingEnd:Ko}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=e,o=2*t-n;break;case Qo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jo:a=e,l=2*n-t;break;case Qo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,d=_*v,p=-u*d+2*u*_-u*v,x=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*v+1,A=(-1-m)*d+(1.5+m)*_+.5*v,M=m*d-m*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+x*a[c+w]+A*a[l+w]+M*a[f+w];return r}},oa=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},la=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),_=1-v;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let _=a[c+v],d=a[l+v],p=m*u+v*2,x=f[p],A=f[p+1],M=e*u+v*2,w=h[M],b=h[M+1],g=Df(n,t,x,w,s);r[v]=Fh(g,_,A,b,d)}return r}};function Fh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Df(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Fh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fr(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break;case $o:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return kr;case this.InterpolantFactoryMethodBezier:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fr(this.settings)&&(Wc(this.settings.inTangents,e),Wc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fr(this.settings)&&(Xc(this.settings.inTangents,e),Xc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let _=t[f+v];if(_!==t[u+v]||_!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Kr;var fi=class extends en{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Ps;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var fa=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},qs=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends en{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Ps;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var Gr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oh=new pa,us=class{constructor(e){this.manager=e!==void 0?e:Oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi=new WeakMap,ma=class extends us{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Qi.get(a);f===void 0&&(f=[],Qi.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=rs("img");function l(){h(),t&&t(this);let f=Qi.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Gr.remove(`image:${e}`);let u=Qi.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(f)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ys=class extends us{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new ma(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Or=new O,Br=new Pn,An=new O,Zs=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,Br,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Or,Br,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,An.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},oi=new O,Yc=new We,Zc=new We,Nt=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Zc),t.subVectors(Zc,Yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dn=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ii=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var es=-90,ts=1,pi=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new Nt(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new Nt(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new Nt(es,ts,e,t);o.layers=this.layers,this.add(o);let l=new Nt(es,ts,e,t);l.layers=this.layers,this.add(l);let c=new Nt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ga=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ll="\\[\\]\\.:\\/",Nf=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",Uf="[^"+Ll.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Dl),Of=/(WCOD+)?/.source.replace("WCOD",Uf),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),kf=new RegExp("^"+Ff+Of+Bf+zf+"$"),Vf=["material","materials","bones","map"],zr=["__proto__","constructor","prototype"],el=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(e){let t=kf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(zr.includes(n)||zr.includes(t.objectIndex)||zr.includes(s)||zr.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=el;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var zl=class zl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zl.prototype.isMatrix2=!0;var tl=zl;function Nl(i,e,t,n){let s=Gf(n);switch(t){case Ml:return i*e;case ba:return i*e/s.components*s.byteLength;case Sa:return i*e/s.components*s.byteLength;case vi:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case bl:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Qs:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ra:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case Pa:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case ir:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case Ka:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qa:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sr:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gf(i){switch(i){case Ot:case vl:return{byteLength:1,components:1};case ps:case xl:case zt:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case Bt:case _a:case nn:return{byteLength:4,components:1};case _l:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ru(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wf(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let _=u[m],d=u[v];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++m,u[m]=d)}u.length=m+1;for(let v=0,_=u.length;v<_;v++){let d=u[v];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qf=`#ifdef USE_BATCHING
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
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sd=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Gd=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ep=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,cm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,xm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Xf,alphahash_pars_fragment:qf,alphamap_fragment:Yf,alphamap_pars_fragment:Zf,alphatest_fragment:Jf,alphatest_pars_fragment:$f,aomap_fragment:Kf,aomap_pars_fragment:jf,batching_pars_vertex:Qf,batching_vertex:ed,begin_vertex:td,beginnormal_vertex:nd,bsdfs:id,iridescence_fragment:sd,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ld,clipping_planes_vertex:cd,color_fragment:hd,color_pars_fragment:ud,color_pars_vertex:fd,color_vertex:dd,common:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:vd,emissivemap_fragment:xd,emissivemap_pars_fragment:_d,colorspace_fragment:yd,colorspace_pars_fragment:Md,envmap_fragment:bd,envmap_common_pars_fragment:Sd,envmap_pars_fragment:wd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Fd,envmap_vertex:Ad,fog_vertex:Ed,fog_pars_vertex:Cd,fog_fragment:Rd,fog_pars_fragment:Id,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Nd,lights_pars_begin:Ud,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Hd,lights_fragment_maps:Wd,lights_fragment_end:Xd,lightprobes_pars_fragment:qd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:$d,map_fragment:Kd,map_pars_fragment:jd,map_particle_fragment:Qd,map_particle_pars_fragment:ep,metalnessmap_fragment:tp,metalnessmap_pars_fragment:np,morphinstance_vertex:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:cp,normal_pars_fragment:hp,normal_pars_vertex:up,normal_vertex:fp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:vp,opaque_fragment:xp,packing:_p,premultiplied_alpha_fragment:yp,project_vertex:Mp,dithering_fragment:bp,dithering_pars_fragment:Sp,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:Ep,shadowmap_vertex:Cp,shadowmask_pars_fragment:Rp,skinbase_vertex:Ip,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Dp,specularmap_fragment:Np,specularmap_pars_fragment:Up,tonemapping_fragment:Fp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:zp,uv_pars_fragment:kp,uv_pars_vertex:Vp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Wp,background_frag:Xp,backgroundCube_vert:qp,backgroundCube_frag:Yp,cube_vert:Zp,cube_frag:Jp,depth_vert:$p,depth_frag:Kp,distance_vert:jp,distance_frag:Qp,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:fm,meshphong_frag:dm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:xm,points_frag:_m,shadow_vert:ym,shadow_frag:Mm,sprite_vert:bm,sprite_frag:Sm},Ui=class extends _t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Pi});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===tn&&(t.minFilter=vt),new pi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},so=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pi(1,10,null),this._boxMesh=new yt(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$n||e.mapping===gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ro(i,e,t){return new Ui(i,{minFilter:tn,generateMipmaps:e,type:zt,colorSpace:Ls,depthBuffer:t})}function vs(i,e,t){return new ut({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Ft,blending:Pi,depthTest:!1,depthWrite:!1})}function Bh(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zh(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wm=256,kh=256,Tm=512,Gl=class{constructor(e){this._cubeMapGenerator=new so(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rr(6/r),16),wm),o=Math.min(2*a,kh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ro(a,!1,!1),n.texture.minFilter=vt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Am());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$n||e.mapping===gi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rr(s),kh),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Am(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var xe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},zn={basic:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Wt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Wt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Wt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Wt([xe.points,xe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Wt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Wt([xe.common,xe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Wt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Wt([xe.sprite,xe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Wt([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Wt([xe.lights,xe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};zn.physical={uniforms:Wt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var no={r:0,b:0,g:0},Em=new it,au=new Ve;au.set(-1,0,0,0,1,0,0,0,1);function Cm(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,v=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let g=b.mapping;(g===$n||g===gi||g===Ks||g===js)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(w):b=e.get(b)}return b}function d(w){let b=w.background,g=m.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(w,g));let y=w.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==y){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new Gl(i)),g.renderTarget=v.fromTexture(b,y,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(w){let b=!1,g=_(w);g===null?A(a,o):g&&g.isColor&&(A(g,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new yt(new hs(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Ni(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(au),c.material.toneMapped=je.getTransfer(g.colorSpace)!==lt,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new yt(new Ws(2,2),new ut({name:"BackgroundMaterial",uniforms:Ni(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=je.getTransfer(g.colorSpace)!==lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,b){w.getRGB(no,Pl(i)),t.buffers.color.setClear(no.r,no.g,no.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:p,addToRenderList:x,dispose:M}}function Rm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,D,z,H){let X=!1,B=f(L,z,D,F);r!==B&&(r=B,c(r.object)),X=m(L,z,D,H),X&&v(L,z,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(L,F,D,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,F,D,z){let H=z.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let B=L.isInstancedMesh===!0?L.id:0,Y=X[B];Y===void 0&&(Y={},X[B]=Y);let q=Y[D.id];q===void 0&&(q={},Y[D.id]=q);let Q=q[H];return Q===void 0&&(Q=u(l()),q[H]=Q),Q}function u(L){let F=[],D=[],z=[];for(let H=0;H<t;H++)F[H]=0,D[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:z,object:L,attributes:{},index:null}}function m(L,F,D,z){let H=r.attributes,X=F.attributes,B=0,Y=D.getAttributes();for(let q in Y)if(Y[q].location>=0){let pe=H[q],ye=X[q];if(ye===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function v(L,F,D,z){let H={},X=F.attributes,B=0,Y=D.getAttributes();for(let q in Y)if(Y[q].location>=0){let pe=X[q];pe===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),H[q]=ye,B++}r.attributes=H,r.attributesNum=B,r.index=z}function _(){let L=r.newAttributes;for(let F=0,D=L.length;F<D;F++)L[F]=0}function d(L){p(L,0)}function p(L,F){let D=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;D[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),H[L]!==F&&(i.vertexAttribDivisor(L,F),H[L]=F)}function x(){let L=r.newAttributes,F=r.enabledAttributes;for(let D=0,z=F.length;D<z;D++)F[D]!==L[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function A(L,F,D,z,H,X,B){B===!0?i.vertexAttribIPointer(L,F,D,H,X):i.vertexAttribPointer(L,F,D,z,H,X)}function M(L,F,D,z){_();let H=z.attributes,X=D.getAttributes(),B=F.defaultAttributeValues;for(let Y in X){let q=X[Y];if(q.location>=0){let Q=H[Y];if(Q===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let pe=Q.normalized,ye=Q.itemSize,ke=e.get(Q);if(ke===void 0)continue;let J=ke.buffer,ce=ke.type,Me=ke.bytesPerElement,Ee=ce===i.INT||ce===i.UNSIGNED_INT||Q.gpuType===_a;if(Q.isInterleavedBufferAttribute){let ae=Q.data,De=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,st=Q.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ie=0;Ie<q.locationSize;Ie++)p(q.location+Ie,ae.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<q.locationSize;Ie++)d(q.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ie=0;Ie<q.locationSize;Ie++)A(q.location+Ie,ye/q.locationSize,ce,pe,De*Me,(st+ye/q.locationSize*Ie)*Me,Ee)}else{if(Q.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)p(q.location+ae,Q.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ae=0;ae<q.locationSize;ae++)d(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ae=0;ae<q.locationSize;ae++)A(q.location+ae,ye/q.locationSize,ce,pe,ye*Me,ye/q.locationSize*ae*Me,Ee)}}else if(B!==void 0){let pe=B[Y];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(q.location,pe);break;case 3:i.vertexAttrib3fv(q.location,pe);break;case 4:i.vertexAttrib4fv(q.location,pe);break;default:i.vertexAttrib1fv(q.location,pe)}}}}x()}function w(){P();for(let L in n){let F=n[L];for(let D in F){let z=F[D];for(let H in z){let X=z[H];for(let B in X)h(X[B].object),delete X[B];delete z[H]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let D in F){let z=F[D];for(let H in z){let X=z[H];for(let B in X)h(X[B].object),delete X[B];delete z[H]}}delete n[L.id]}function g(L){for(let F in n){let D=n[F];for(let z in D){let H=D[z];if(H[L.id]===void 0)continue;let X=H[L.id];for(let B in X)h(X[B].object),delete X[B];delete H[L.id]}}}function y(L){for(let F in n){let D=n[F],z=L.isInstancedMesh===!0?L.id:0,H=D[z];if(H!==void 0){for(let X in H){let B=H[X];for(let Y in B)h(B[Y].object),delete B[Y];delete H[X]}delete D[z],Object.keys(D).length===0&&delete n[F]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function Im(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Mn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ot&&g!==nn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Lm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!d)r?h(null):c();else{let x=r?0:n,A=x*4,M=p.clippingState||null;l.value=M,M=h(v,u,A,m);for(let w=0;w!==A;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,v){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,v!==!0||d===null){let p=m+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let A=0,M=m;A!==_;++A,M+=4)a.copy(f[A]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var Vh=256,Dm=3,Nm=20,ou=256,lu=16,Um=3,Fm=new O,Om=new Je,ao=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new so(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Om));let d=new pi(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vh,rr(e))}_fromTexture(e,t){e.mapping===$n||e.mapping===gi?this._setSize(e.image.length===0?Vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ro(e,!1,!1),n=Math.log2(e)-Dm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ro(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bm(),this._integrationMaterial=zm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Um)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=km());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Bm(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function zm(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function km(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nm}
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
	`)}function Vm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ks||m===js)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Ui(v.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===Ks||m===js,_=m===$n||m===gi;if(v||_){let d=t.get(u),p=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ao(i)),d=v?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let x=u.image;return v&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new ao(i)),d=v?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===Ks?u.mapping=$n:m===js&&(u.mapping=gi),u}function l(u){let m=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cn("WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(e.remove(_),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(v){let _=v.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function f(v){let _=v.index,d=v.attributes.position,p=0;if(d===void 0)return;let x=_!==null?_.count:d.count-1,A=d.count>=65535?zs:Bs,M=new A(Math.ceil(x/3)*6,1),w=M.array;if(_!==null){let g=_.array;p=_.version;for(let y=0,P=0;y<x;y+=3){let C=g[y+0],L=g[y+1],F=g[y+2];w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=F,w[P++]=F,w[P++]=C}}else{p=d.version;for(let g=0,y=0;g<x;g+=3){let P=g+0,C=g+1,L=g+2;w[y++]=P,w[y++]=C,w[y++]=C,w[y++]=L,w[y++]=L,w[y++]=P}}M.version=p;let b=r.get(v);b&&e.remove(b),r.set(v,M)}function u(v){let _=r.get(v);if(_){let d=v.index;d!==null&&_.version<d.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let _=s[v].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Wm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let d=0;d<m;d++)_+=u[d];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,e,t){let n=new WeakMap,s=new Qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let P=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],A=0;m===!0&&(A=1),v===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*f),g=new Us(b,M,w,f);g.type=nn,g.needsUpdate=!0;let y=A*4;for(let C=0;C<f;C++){let L=d[C],F=p[C],D=x[C],z=M*w*4*C;for(let H=0;H<L.count;H++){let X=H*y;m===!0&&(s.fromBufferAttribute(L,H),b[z+X+0]=s.x,b[z+X+1]=s.y,b[z+X+2]=s.z,b[z+X+3]=0),v===!0&&(s.fromBufferAttribute(F,H),b[z+X+4]=s.x,b[z+X+5]=s.y,b[z+X+6]=s.z,b[z+X+7]=0),_===!0&&(s.fromBufferAttribute(D,H),b[z+X+8]=s.x,b[z+X+9]=s.y,b[z+X+10]=s.z,b[z+X+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new We(M,w)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ym(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Zm={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function Jm(i,e,t,n,s,r){let a=new _t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let f=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,f),m=new Dn(-1,1,1,-1,0,1),v=null,_=null,d=!1,p,x=null,A=[],M=!1,w=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let y=0;y<A.length;y++){let P=A[y];P.setSize&&P.setSize(b,g)}},this.setEffects=function(b){A=b,M=A.length>0&&A[0].isRenderPass===!0;let g=a.width,y=a.height;A.length>0&&o===null&&(o=new _t(g,y,{type:zt,depthBuffer:!1,stencilBuffer:!1}),l=new _t(g,y,{type:zt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Zt(g,y),r===!0&&(c.format=Un,c.type=Di)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(g,y),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,g){if(d||b.toneMapping===Nn&&A.length===0)return!1;if(x=g,g!==null){let y=g.width,P=g.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=p,d=!0;let g=performance.now(),y=(g-w)/1e3;w=g;let P=a,C=o;for(let L=0;L<A.length;L++){let F=A[L];F.enabled!==!1&&(F.render(b,C,P,y),F.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(v!==b.outputColorSpace||_!==b.toneMapping){v=b.outputColorSpace,_=b.toneMapping,f.defines={},je.getTransfer(v)===lt&&(f.defines.SRGB_TRANSFER="");let L=Zm[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(x),b.render(u,m),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var cu=new Yt,hu=new Zt(1,1),uu=new Gs(1),fu=new Us,du=new ea,pu=new Vs,Gh=[],Hh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lo(i,e){let t=Hh[e];t===void 0&&(t=new Int32Array(e),Hh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),It(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),It(t,n)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),It(t,n)}}function ig(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function og(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function co(i){return i.version===0&&(i.compareFunction=Al,i.needsUpdate=!0),i}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=co(hu):r=cu,t.setTexture2D(e||r,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||du,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=co(uu):r=pu,t.setTextureCube(e||r,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function mg(i){switch(i){case 5126:return $m;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,e){i.uniform1fv(this.addr,e)}function vg(i,e){let t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function _g(i,e){let t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function yg(i,e){let t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mg(i,e){let t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bg(i,e){let t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function wg(i,e){i.uniform2iv(this.addr,e)}function Tg(i,e){i.uniform3iv(this.addr,e)}function Ag(i,e){i.uniform4iv(this.addr,e)}function Eg(i,e){i.uniform1uiv(this.addr,e)}function Cg(i,e){i.uniform2uiv(this.addr,e)}function Rg(i,e){i.uniform3uiv(this.addr,e)}function Ig(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=co(hu):a=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Lg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||du,r[a])}function Dg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=co(uu):a=pu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fu,r[a])}function Ug(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return xg;case 35666:return _g;case 35674:return yg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Eg;case 36294:return Cg;case 36295:return Rg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Yh(i,e){i.seq.push(e),i.map[e.id]=e}function Fg(i,e,t){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(t,c===void 0?new Hl(o,i,e):new Wl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Xl(o),Yh(t,f)),t=f}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Og=37297,Bg=0;function zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jh=new Ve;function kg(i){je._getMatrix(Jh,je.workingColorSpace,i);let e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ds:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(e),o)}else return r}function Vg(i,e){let t=kg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gg={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[dl]:"AgX",[pl]:"Neutral",[fl]:"Custom"};function Hg(i,e){let t=Gg[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var io=new O;function Wg(){je.getLuminanceCoefficients(io);let i=io.x.toFixed(4),e=io.y.toFixed(4),t=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Zg,Jg)}function Jg(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ql(t)}var $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(i){return i.replace($g,Kg)}function Kg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jg={[Js]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function Qg(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e0={[gi]:"ENVMAP_MODE_REFRACTION"};function t0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":e0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n0={[ol]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[vh]:"ENVMAP_BLENDING_ADD"};function i0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":n0[i.combine]||"ENVMAP_BLENDING_NONE"}function s0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t0(t),f=i0(t),u=Xg(t),m=qg(r),v=s.createProgram(),_,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),d.length>0&&(d+=`
`)):(_=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),d=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=ql(a),a=Kh(a,t),a=jh(a,t),o=ql(o),o=Kh(o,t),o=jh(o,t),a=Qh(a),o=Qh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=p+_+a,A=p+d+o,M=Zh(s,s.VERTEX_SHADER,x),w=Zh(s,s.FRAGMENT_SHADER,A);s.attachShader(v,M),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",z=L.trim(),H=F.trim(),X=D.trim(),B=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,w);else{let q=$h(s,M,"vertex"),Q=$h(s,w,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+q+`
`+Q)}else z!==""?Oe("WebGLProgram: Program Info Log:",z):(H===""||X==="")&&(Y=!1);Y&&(C.diagnostics={runnable:B,programLog:z,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:d}})}s.deleteShader(M),s.deleteShader(w),g=new gs(s,v),y=Yg(s,v)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,Og)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var r0=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=r0++,this.code=e,this.usedTimes=0}};function a0(i){return i===vi||i===ir||i===sr}function o0(i,e,t,n,s,r){let a=new Fs,o=new Yl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,y,P,C,L,F){let D=C.fog,z=L.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||H,X),Y=u[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=Q!==void 0?Q.length:0,ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let ke,J,ce,Me;if(Y){let ve=zn[Y];ke=ve.vertexShader,J=ve.fragmentShader}else{ke=g.vertexShader,J=g.fragmentShader;let ve=o.getVertexShaderStage(g),Xe=o.getFragmentShaderStage(g);o.update(g,ve,Xe),ce=ve.id,Me=Xe.id}let Ee=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,Ie=!!g.map,tt=!!g.matcap,R=!!B,ee=R&&B.isPMREMTexture===!0,se=!!g.aoMap,be=!!g.lightMap,nt=!!g.bumpMap&&g.wireframe===!1,Be=!!g.normalMap,$e=!!g.displacementMap,xt=!!g.emissiveMap,Mt=!!g.metalnessMap,Dt=!!g.roughnessMap,ln=g.anisotropy>0,U=g.clearcoat>0,cn=g.diffuseRoughness>0,mt=g.dispersion>0,gt=g.retroreflectivity>0,he=g.iridescence>0,Et=g.sheen>0,Ne=g.transmission>0,Ge=ln&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,S=U&&!!g.clearcoatNormalMap,k=U&&!!g.clearcoatRoughnessMap,te=cn&&!!g.diffuseRoughnessMap,j=he&&!!g.iridescenceMap,oe=he&&!!g.iridescenceThicknessMap,ue=Et&&!!g.sheenColorMap,$=Et&&!!g.sheenRoughnessMap,K=!!g.specularMap,le=!!g.specularColorMap,we=!!g.specularIntensityMap,I=Ne&&!!g.transmissionMap,Z=Ne&&!!g.thicknessMap,ne=!!g.gradientMap,re=!!g.alphaMap,me=g.alphaTest>0,ge=!!g.alphaHash,Ue=!!g.extensions,ie=Nn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ie=i.toneMapping);let He=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Re={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:ke,fragmentShader:J,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:tt,envMap:R,envMapMode:R&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?He.length-1:null,envMapSize:ee?He[0].width:null,aoMap:se,lightMap:be,bumpMap:nt,normalMap:Be,displacementMap:$e,emissiveMap:xt,normalMapObjectSpace:Be&&g.normalMapType===yh,normalMapTangentSpace:Be&&g.normalMapType===Sl,packedNormalMap:Be&&g.normalMapType===Sl&&a0(g.normalMap.format),metalnessMap:Mt,roughnessMap:Dt,anisotropy:ln,anisotropyMap:Ge,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:cn,diffuseRoughnessMap:te,dispersion:mt,retroreflection:gt,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:Et,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:K,specularColorMap:le,specularIntensityMap:we,transmission:Ne,transmissionMap:I,thicknessMap:Z,gradientMap:ne,opaque:g.transparent===!1&&g.blending===ds&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:ge,combine:g.combine,mapUv:Ie&&m(g.map.channel),aoMapUv:se&&m(g.aoMap.channel),lightMapUv:be&&m(g.lightMap.channel),bumpMapUv:nt&&m(g.bumpMap.channel),normalMapUv:Be&&m(g.normalMap.channel),displacementMapUv:$e&&m(g.displacementMap.channel),emissiveMapUv:xt&&m(g.emissiveMap.channel),metalnessMapUv:Mt&&m(g.metalnessMap.channel),roughnessMapUv:Dt&&m(g.roughnessMap.channel),anisotropyMapUv:Ge&&m(g.anisotropyMap.channel),clearcoatMapUv:E&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(g.sheenRoughnessMap.channel),specularMapUv:K&&m(g.specularMap.channel),specularColorMapUv:le&&m(g.specularColorMap.channel),specularIntensityMapUv:we&&m(g.specularIntensityMap.channel),transmissionMapUv:I&&m(g.transmissionMap.channel),thicknessMapUv:Z&&m(g.thicknessMap.channel),alphaMapUv:re&&m(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Be||ln),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ie||re),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&Be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&je.getTransfer(g.map.colorSpace)===lt,decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&je.getTransfer(g.emissiveMap.colorSpace)===lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===pt,flipSided:g.side===Ft,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ue&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&g.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)y.push(P),y.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(d(y,g),p(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let y=u[g.type],P;if(y){let C=zn[y];P=Uh.clone(C.uniforms)}else P=g.uniforms;return P}function A(g,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new s0(i,y,g,s),c.push(P),h.set(y,P)),P}function M(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:x,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function l0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,_,d,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=v,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=d,x.group=p),e++,x}function l(u,m,v,_,d,p,x){x.reversedDepth===!0&&(d=-d);let A=o(u,m,v,_,d,p);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(u,m,v,_,d,p){let x=o(u,m,v,_,d,p);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,m){t.length>1&&t.sort(u||c0),n.length>1&&n.sort(m||tu),s.length>1&&s.sort(m||tu)}function f(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function h0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nu,i.set(n,[a])):s>=r.length?(a=new nu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function f0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d0=0;function p0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m0(i){let e=new u0,t=f0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new it,a=new it;function o(c){let h=0,f=0,u=0,m=0,v=0,_=0,d=0,p=0,x=0,A=0,M=0,w=0,b=0,g=0,y=0,P=0;c.sort(p0);for(let L=0,F=c.length;L<F;L++){let D=c[L],z=D.color,H=D.intensity,X=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vi?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*H,f+=z.g*H,u+=z.b*H;else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[v]=Q,n.sunShadowMap[v]=B;let pe=q.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[_+ye]=q.getMatrix(ye),n.sunShadowCascade[_+ye]=q._cascadeData[ye];_+=pe,v++}n.sun[m]=Y,m++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=D.shadow.matrix,w++}n.directional[d]=Y,d++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(z).multiplyScalar(H),Y.distance=X,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[x]=Y;let q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[x]=q.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=B,g++}x++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(z).multiplyScalar(H),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=Y,A++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=D.shadow.matrix,b++}n.point[p]=Y,p++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(H),Y.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=Y,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==m||C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==A||C.hemiLength!==M||C.numSunShadows!==v||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=d,n.spot.length=x,n.rectArea.length=A,n.point.length=p,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=A,C.hemiLength=M,C.numSunShadows=v,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=y,n.version=d0++)}function l(c,h){let f=0,u=0,m=0,v=0,_=0,d=0,p=h.matrixWorldInverse;for(let x=0,A=c.length;x<A;x++){let M=c[x];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(M.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),v++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function iu(i){let e=new m0(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new iu(i),e.set(s,[o])):r>=a.length?(o=new iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var v0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],y0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],su=new it,ar=new O,Vl=new O;function M0(i,e,t){let n=new Jn,s=new We,r=new We,a=new Qe,o=new Ln,l=new ra,c={},h=t.maxTextureSize,f={[mi]:Ft,[Ft]:mi,[pt]:pt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:v0,fragmentShader:x0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new $t;v.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let p=this.type;this.render=function(b,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Kc&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=b.length;z<H;z++){let X=b[z],B=X.shadow;if(B===void 0){Oe("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fs){if(X.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _t(s.x,s.y,{format:vi,type:zt,minFilter:vt,magFilter:vt,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Zt(s.x,s.y,nn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Rn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=et,B.map.depthTexture.magFilter=et}else X.isPointLight?(B.map=new Ui(s.x),B.map.depthTexture=new Gs(s.x,Bt)):(B.map=new _t(s.x,s.y),B.map.depthTexture=new Zt(s.x,s.y,Bt)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Rn,this.type===Js?(B.map.depthTexture.compareFunction=q?Tl:wl,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=et,B.map.depthTexture.magFilter=et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,y);let pe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ye=0;ye<Q;ye++){let ke=B.getCamera(ye);if(X.isPointLight){let J=B.camera,ce=B.matrix,Me=X.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),ar.setFromMatrixPosition(X.matrixWorld),J.position.copy(ar),Vl.copy(J.position),Vl.add(_0[ye]),J.up.copy(y0[ye]),J.lookAt(Vl),J.updateMatrixWorld(),ce.makeTranslation(-ar.x,-ar.y,-ar.z),su.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(su,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(B.map),i.clear());let J=B.getViewport(ye);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=B.getFrustum(ye),M(g,y,ke,X,pe,this.type)}B.isPointLightShadow!==!0&&this.type===fs&&x(B,y),B.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(P,C,L)};function x(b,g){let y=e.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new _t(s.x,s.y,{format:vi,type:zt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,y,u,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,y,m,_,null)}function A(b,g,y,P){let C=null,L=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=C.uuid,D=g.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let H=z[D];H===void 0&&(H=C.clone(),z[D]=H,g.addEventListener("dispose",w)),C=H}if(C.visible=g.visible,C.wireframe=g.wireframe,P===fs?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=y}return C}function M(b,g,y,P,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===fs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let z=e.update(b),H=b.material;if(Array.isArray(H)){let X=z.groups;for(let B=0,Y=X.length;B<Y;B++){let q=X[B],Q=H[q.materialIndex];if(Q&&Q.visible){let pe=A(b,Q,P,L);b.onBeforeShadow(i,b,g,y,z,pe,q),i.renderBufferDirect(y,null,z,pe,b,q),b.onAfterShadow(i,b,g,y,z,pe,q)}}}else if(H.visible){let X=A(b,H,P,L);b.onBeforeShadow(i,b,g,y,z,X,null),i.renderBufferDirect(y,null,z,X,b,null),b.onAfterShadow(i,b,g,y,z,X,null)}}let D=b.children;for(let z=0,H=D.length;z<H;z++)M(D[z],g,y,P,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let P=c[y],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function b0(i,e){function t(){let I=!1,Z=new Qe,ne=null,re=new Qe(0,0,0,0);return{setMask:function(me){ne!==me&&!I&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){I=me},setClear:function(me,ge,Ue,ie,He){He===!0&&(me*=ie,ge*=ie,Ue*=ie),Z.set(me,ge,Ue,ie),re.equals(Z)===!1&&(i.clearColor(me,ge,Ue,ie),re.copy(Z))},reset:function(){I=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,ne=null,re=null,me=null;return{setReversed:function(ge){if(Z!==ge){let Ue=e.get("EXT_clip_control");ge?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Z=ge;let ie=me;me=null,this.setClear(ie)}},getReversed:function(){return Z},setTest:function(ge){ge?ae(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!I&&(i.depthMask(ge),ne=ge)},setFunc:function(ge){if(Z&&(ge=Ph[ge]),re!==ge){switch(ge){case Hr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ge}},setLocked:function(ge){I=ge},setClear:function(ge){me!==ge&&(me=ge,Z&&(ge=1-ge),i.clearDepth(ge))},reset:function(){I=!1,ne=null,re=null,me=null,Z=!1}}}function s(){let I=!1,Z=null,ne=null,re=null,me=null,ge=null,Ue=null,ie=null,He=null;return{setTest:function(Re){I||(Re?ae(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Re){Z!==Re&&!I&&(i.stencilMask(Re),Z=Re)},setFunc:function(Re,ve,Xe){(ne!==Re||re!==ve||me!==Xe)&&(i.stencilFunc(Re,ve,Xe),ne=Re,re=ve,me=Xe)},setOp:function(Re,ve,Xe){(ge!==Re||Ue!==ve||ie!==Xe)&&(i.stencilOp(Re,ve,Xe),ge=Re,Ue=ve,ie=Xe)},setLocked:function(Re){I=Re},setClear:function(Re){He!==Re&&(i.clearStencil(Re),He=Re)},reset:function(){I=!1,Z=null,ne=null,re=null,me=null,ge=null,Ue=null,ie=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,v=[],_=null,d=!1,p=null,x=null,A=null,M=null,w=null,b=null,g=null,y=new Je(0,0,0),P=0,C=!1,L=null,F=null,D=null,z=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Y>=2);let Q=null,pe={},ye=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),J=new Qe().fromArray(ye),ce=new Qe().fromArray(ke);function Me(I,Z,ne,re){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(I,ge),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<ne;Ue++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(Z+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let Ee={};Ee[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(is),Be(!1),$e(nl),ae(i.CULL_FACE),be(Pi);function ae(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function De(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function st(I,Z){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[I]===Z?!1:(i.bindFramebuffer(I,Z),u[I]=Z,!0)}function Ie(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function tt(I,Z){let ne=v,re=!1;if(I){ne=m.get(Z),ne===void 0&&(ne=[],m.set(Z,ne));let me=I.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ue=me.length;ge<Ue;ge++)ne[ge]=i.COLOR_ATTACHMENT0+ge;ne.length=me.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function R(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let ee={[Li]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};ee[th]=i.MIN,ee[nh]=i.MAX;let se={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function be(I,Z,ne,re,me,ge,Ue,ie,He,Re){if(I===Pi){d===!0&&(De(i.BLEND),d=!1);return}if(d===!1&&(ae(i.BLEND),d=!0),I!==jc){if(I!==p||Re!==C){if((x!==Li||w!==Li)&&(i.blendEquation(i.FUNC_ADD),x=Li,w=Li),Re)switch(I){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",I);break}else switch(I){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I);break}A=null,M=null,b=null,g=null,y.set(0,0,0),P=0,p=I,C=Re}return}me=me||Z,ge=ge||ne,Ue=Ue||re,(Z!==x||me!==w)&&(i.blendEquationSeparate(ee[Z],ee[me]),x=Z,w=me),(ne!==A||re!==M||ge!==b||Ue!==g)&&(i.blendFuncSeparate(se[ne],se[re],se[ge],se[Ue]),A=ne,M=re,b=ge,g=Ue),(ie.equals(y)===!1||He!==P)&&(i.blendColor(ie.r,ie.g,ie.b,He),y.copy(ie),P=He),p=I,C=!1}function nt(I,Z){I.side===pt?De(i.CULL_FACE):ae(i.CULL_FACE);let ne=I.side===Ft;Z&&(ne=!ne),Be(ne),I.blending===ds&&I.transparent===!1?be(Pi):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let re=I.stencilWrite;o.setTest(re),re&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function $e(I){I!==Jc?(ae(i.CULL_FACE),I!==F&&(I===nl?i.cullFace(i.BACK):I===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),F=I}function xt(I){I!==D&&(B&&i.lineWidth(I),D=I)}function Mt(I,Z,ne){I?(ae(i.POLYGON_OFFSET_FILL),(z!==Z||H!==ne)&&(z=Z,H=ne,a.getReversed()&&(Z=-Z,ne=-ne),i.polygonOffset(Z,ne))):De(i.POLYGON_OFFSET_FILL)}function Dt(I){I?ae(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function ln(I){I===void 0&&(I=i.TEXTURE0+X-1),Q!==I&&(i.activeTexture(I),Q=I)}function U(I,Z,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+X-1:ne=Q);let re=pe[ne];re===void 0&&(re={type:void 0,texture:void 0},pe[ne]=re),(re.type!==I||re.texture!==Z)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(I,Z||Ee[I]),re.type=I,re.texture=Z)}function cn(){let I=pe[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function he(){try{i.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Et(){try{i.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function E(){try{i.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function S(){try{i.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function oe(I,Z){f[I]!==Z&&(i.pixelStorei(I,Z),f[I]=Z)}function ue(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function $(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function K(I,Z){let ne=c.get(Z);ne===void 0&&(ne=new WeakMap,c.set(Z,ne));let re=ne.get(I);re===void 0&&(re=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,re,re),ne.set(I,re))}function le(I,Z,ne){let me=c.get(Z).get(I);l[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),l[me]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,pe={},u={},l={},m=new WeakMap,v=[],_=null,d=!1,p=null,x=null,A=null,M=null,w=null,b=null,g=null,y=new Je(0,0,0),P=0,C=!1,L=null,F=null,D=null,z=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:De,bindFramebuffer:st,getBoundFramebuffer:Ie,drawBuffers:tt,useProgram:R,setBlending:be,setMaterial:nt,setFlipSided:Be,setCullFace:$e,setLineWidth:xt,setPolygonOffset:Mt,setScissorTest:Dt,activeTexture:ln,bindTexture:U,unbindTexture:cn,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:k,texImage3D:te,pixelStorei:oe,getParameter:j,updateUBOMapping:K,uniformBlockBinding:le,texStorage2D:E,texStorage3D:S,texSubImage2D:he,texSubImage3D:Et,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Ge,scissor:ue,viewport:$,reset:we}}function S0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,f=new Set,u,m=new WeakMap,v=new Set,_=new FinalizationRegistry(E=>v.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,S){return d?new OffscreenCanvas(E,S):rs("canvas")}function x(E,S,k){let te=1,j=Ge(E);if((j.width>k||j.height>k)&&(te=k/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let oe=Math.floor(te*j.width),ue=Math.floor(te*j.height);u===void 0&&(u=p(oe,ue));let $=S?p(oe,ue):u;return $.width=oe,$.height=ue,$.getContext("2d").drawImage(E,0,0,oe,ue),Oe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+ue+")."),$}else return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function A(E){return E.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,k,te,j,oe=!1){if(E!==null){if(i[E]!==void 0)return i[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),k===i.SHORT&&ue&&($=ue.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),S===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),k===i.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),k===i.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let K=oe?Ds:je.getTransfer(j);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=K===lt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),k===i.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(E,S){let k;return E?S===null||S===Bt||S===Di?k=i.DEPTH24_STENCIL8:S===nn?k=i.DEPTH32F_STENCIL8:S===ps&&(k=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bt||S===Di?k=i.DEPTH_COMPONENT24:S===nn?k=i.DEPTH_COMPONENT32F:S===ps&&(k=i.DEPTH_COMPONENT16),k}function y(E,S){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==et&&E.minFilter!==vt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function P(E){let S=new WeakRef(E);n.get(E).__ref=S,v.add(S),_.register(E,S,S)}function C(E){let S=n.get(E).__ref;S!==void 0&&(v.delete(S),_.unregister(S))}function L(E){D(E.target)}function F(E){z(E.target)}function D(E){E.removeEventListener("dispose",L),C(E),X(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function z(E){E.removeEventListener("dispose",F),C(E),Y(E)}function H(){for(let E of v){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):D(S))}v.clear(),f.clear()}function X(E){let S=n.get(E);if(S.__webglInit===void 0)return;let k=E.source,te=m.get(k);if(te){let j=te[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(E),Object.keys(te).length===0&&m.delete(k)}n.remove(E)}function B(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let k=E.source,te=m.get(k);delete te[S.__cacheKey],a.memory.textures--}function Y(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&D(k),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let oe=0;oe<S.__webglFramebuffer[j].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[j][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=E.textures;for(let j=0,oe=te.length;j<oe;j++){let ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(E)}let q=0;function Q(){q=0}function pe(){return q}function ye(E){q=E}function ke(){let E=q;return E>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function J(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function ce(E,S){let k=n.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let te=E.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{be(k,E,S);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function Me(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){be(k,E,S);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Ee(E,S){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){be(k,E,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function ae(E,S){let k=n.get(E);if(E.version>0&&k.__version!==E.version){nt(k,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let De={[ss]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},st={[et]:i.NEAREST,[xa]:i.NEAREST_MIPMAP_NEAREST,[gl]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[xh]:i.LINEAR_MIPMAP_NEAREST,[tn]:i.LINEAR_MIPMAP_LINEAR},Ie={[bh]:i.NEVER,[Al]:i.ALWAYS,[Sh]:i.LESS,[wl]:i.LEQUAL,[wh]:i.EQUAL,[Tl]:i.GEQUAL,[Th]:i.GREATER,[Ah]:i.NOTEQUAL};function tt(E,S){let k=S.magFilter,te=S.minFilter;if(S.type===nn&&S.format!==Rn&&S.format!==Un&&e.has("OES_texture_float_linear")===!1&&((k!==et||te!==et&&te!==xa)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=et,te=te!==et&&te!==vt&&S.mipmaps.length>0?xa:et),i.texParameteri(E,i.TEXTURE_WRAP_S,De[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,De[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,De[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,st[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,st[te]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===et||S.minFilter!==gl&&S.minFilter!==tn||S.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function R(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",L),P(S));let te=S.source,j=m.get(te);j===void 0&&(j={},m.set(te,j));let oe=J(S);if(oe!==E.__cacheKey){j[oe]===void 0&&(j[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[oe].usedTimes++;let ue=j[E.__cacheKey];ue!==void 0&&(j[E.__cacheKey].usedTimes--,ue.usedTimes===0&&B(S)),E.__cacheKey=oe,E.__webglTexture=j[oe].texture}return k}function ee(E,S,k){return Math.floor(Math.floor(E/k)/S)}function se(E,S,k,te){let oe=E.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,te,S.data);else{oe.sort((we,I)=>we.start-I.start);let ue=0;for(let we=1;we<oe.length;we++){let I=oe[ue],Z=oe[we],ne=I.start+I.count,re=ee(Z.start,S.width,4),me=ee(I.start,S.width,4);Z.start<=ne+1&&re===me&&ee(Z.start+Z.count-1,S.width,4)===re?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++ue,oe[ue]=Z)}oe.length=ue+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let we=0,I=oe.length;we<I;we++){let Z=oe[we],ne=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),me=ne%S.width,ge=Math.floor(ne/S.width),Ue=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Ue,ie,k,te,S.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function be(E,S,k){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let j=R(E,S),oe=S.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+k);let ue=n.get(oe);if(oe.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ie=je.getPrimaries(je.workingColorSpace),He=S.colorSpace===Kn?null:je.getPrimaries(S.colorSpace),Re=S.colorSpace===Kn||ie===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=x(S.image,!1,s.maxTextureSize);K=Ne(S,K);let le=r.convert(S.format,S.colorSpace),we=r.convert(S.type),I=b(S.internalFormat,le,we,S.normalized,S.colorSpace,S.isVideoTexture);tt(te,S);let Z,ne=S.mipmaps,re=S.isVideoTexture!==!0,me=ue.__version===void 0||j===!0,ge=oe.dataReady,Ue=y(S,K);if(S.isDepthTexture)I=g(S.format===Un,S.type),me&&(re?t.texStorage2D(i.TEXTURE_2D,1,I,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,le,we,null));else if(S.isDataTexture)if(ne.length>0){re&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,I,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)Z=ne[ie],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,le,we,Z.data):t.texImage2D(i.TEXTURE_2D,ie,I,Z.width,Z.height,0,le,we,Z.data);S.generateMipmaps=!1}else re?(me&&t.texStorage2D(i.TEXTURE_2D,Ue,I,K.width,K.height),ge&&se(S,K,le,we)):t.texImage2D(i.TEXTURE_2D,0,I,K.width,K.height,0,le,we,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){re&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,I,ne[0].width,ne[0].height,K.depth);for(let ie=0,He=ne.length;ie<He;ie++)if(Z=ne[ie],S.format!==Mn)if(le!==null)if(re){if(ge)if(S.layerUpdates.size>0){let Re=Nl(Z.width,Z.height,S.format,S.type);for(let ve of S.layerUpdates){let Xe=Z.data.subarray(ve*Re/Z.data.BYTES_PER_ELEMENT,(ve+1)*Re/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ve,Z.width,Z.height,1,le,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,le,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,le,we,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,I,Z.width,Z.height,K.depth,0,le,we,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{re&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,I,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)Z=ne[ie],S.format!==Mn?le!==null?re?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,le,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,I,Z.width,Z.height,0,Z.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,le,we,Z.data):t.texImage2D(i.TEXTURE_2D,ie,I,Z.width,Z.height,0,le,we,Z.data)}else if(S.isDataArrayTexture)if(re){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,I,K.width,K.height,K.depth),ge)if(S.layerUpdates.size>0){let ie=Nl(K.width,K.height,S.format,S.type);for(let He of S.layerUpdates){let Re=K.data.subarray(He*ie/K.data.BYTES_PER_ELEMENT,(He+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,K.width,K.height,1,le,we,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,we,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,le,we,K.data);else if(S.isData3DTexture)re?(me&&t.texStorage3D(i.TEXTURE_3D,Ue,I,K.width,K.height,K.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,we,K.data)):t.texImage3D(i.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,le,we,K.data);else if(S.isFramebufferTexture){if(me)if(re)t.texStorage2D(i.TEXTURE_2D,Ue,I,K.width,K.height);else{let ie=K.width,He=K.height;for(let Re=0;Re<Ue;Re++)t.texImage2D(i.TEXTURE_2D,Re,I,ie,He,0,le,we,null),ie>>=1,He>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),f.add(S),ie.onpaint=Xe=>{let wt=Xe.changedElements;for(let pn of f)wt.includes(pn.image)&&(pn.needsUpdate=!0)},ie.requestPaint();return}let He;try{He=ie.getElementImageDefaultSize(K)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ie.requestPaint();return}let Re=Math.ceil(He.width),ve=Math.ceil(He.height);if(Re===0||ve===0)return;(me||E.__width!==Re||E.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Re,E.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Re,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&me){let ie=Ge(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ue,I,ie.width,ie.height)}for(let ie=0,He=ne.length;ie<He;ie++)Z=ne[ie],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le,we,Z):t.texImage2D(i.TEXTURE_2D,ie,I,le,we,Z);S.generateMipmaps=!1}else if(re){if(me){let ie=Ge(K);t.texStorage2D(i.TEXTURE_2D,Ue,I,ie.width,ie.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,we,K)}else t.texImage2D(i.TEXTURE_2D,0,I,le,we,K);A(S)&&S.mipmapsAutoUpdate===!0&&M(te),ue.__version=oe.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function nt(E,S,k){if(S.image.length!==6)return;let te=R(E,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let oe=n.get(j);if(j.version!==oe.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let ue=je.getPrimaries(je.workingColorSpace),$=S.colorSpace===Kn?null:je.getPrimaries(S.colorSpace),K=S.colorSpace===Kn||ue===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,I=[];for(let ve=0;ve<6;ve++)!le&&!we?I[ve]=x(S.image[ve],!0,s.maxCubemapSize):I[ve]=we?S.image[ve].image:S.image[ve],I[ve]=Ne(S,I[ve]);let Z=I[0],ne=r.convert(S.format,S.colorSpace),re=r.convert(S.type),me=b(S.internalFormat,ne,re,S.normalized,S.colorSpace),ge=S.isVideoTexture!==!0,Ue=oe.__version===void 0||te===!0,ie=j.dataReady,He=y(S,Z);tt(i.TEXTURE_CUBE_MAP,S);let Re;if(S.isDepthTexture){if(me=g(S.format===Un,S.type),Ue)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,Z.width,Z.height,0,ne,re,null)}else if(le){ge&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,Z.width,Z.height);for(let ve=0;ve<6;ve++){Re=I[ve].mipmaps;for(let Xe=0;Xe<Re.length;Xe++){let wt=Re[Xe];S.format!==Mn?ne!==null?ge?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,wt.width,wt.height,0,wt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,wt.width,wt.height,ne,re,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,wt.width,wt.height,0,ne,re,wt.data)}}}else{if(Re=S.mipmaps,ge&&Ue){Re.length>0&&He++;let ve=Ge(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,I[ve].width,I[ve].height,ne,re,I[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,I[ve].width,I[ve].height,0,ne,re,I[ve].data);for(let Xe=0;Xe<Re.length;Xe++){let pn=Re[Xe].image[ve].image;ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,pn.width,pn.height,ne,re,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,pn.width,pn.height,0,ne,re,pn.data)}}else{ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,re,I[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,ne,re,I[ve]);for(let Xe=0;Xe<Re.length;Xe++){let wt=Re[Xe];ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,ne,re,wt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,ne,re,wt.image[ve])}}}A(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),oe.__version=j.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Be(E,S,k,te,j,oe){let ue=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=b(k.internalFormat,ue,$,k.normalized,k.colorSpace),le=n.get(S),we=n.get(k);if(we.__renderTarget=S,!le.__hasExternalTextures){let I=Math.max(1,S.width>>oe),Z=Math.max(1,S.height>>oe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,K,I,Z,S.depth,0,ue,$,null):t.texImage2D(j,oe,K,I,Z,0,ue,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,we.__webglTexture,0,gt(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,we.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(E,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let te=S.depthTexture,j=te&&te.isDepthTexture?te.type:null,oe=g(S.stencilBuffer,j),ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),oe,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,E)}else{let te=S.textures;for(let j=0;j<te.length;j++){let oe=te[j],ue=r.convert(oe.format,oe.colorSpace),$=r.convert(oe.type),K=b(oe.internalFormat,ue,$,oe.normalized,oe.colorSpace);he(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),K,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(E,S,k){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let oe=te?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),te?ae(S.depthTexture,0):ce(S.depthTexture,0);let ue=j.__webglTexture,$=gt(S),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,le=S.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Rn)he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,le,K,ue,0);else if(S.depthTexture.format===Un)he(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,K,ue,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,le,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(E){let S=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=te}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)xt(S.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?xt(S.__webglFramebuffer[0],E,0):xt(S.__webglFramebuffer,E,0);else if(k){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),$e(S.__webglDepthbuffer[te],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,oe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$e(S.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(E,S,k){let te=n.get(E);S!==void 0&&Be(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Mt(E)}function ln(E){let S=E.texture,k=n.get(E),te=n.get(S);E.addEventListener("dispose",F),P(E);let j=E.textures,oe=E.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,a.memory.textures++),oe){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)k.__webglFramebuffer[$][K]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ue)for(let $=0,K=j.length;$<K;$++){let le=n.get(j[$]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&he(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let K=j[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let le=r.convert(K.format,K.colorSpace),we=r.convert(K.type),I=b(K.internalFormat,le,we,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Z=gt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,I,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),tt(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Be(k.__webglFramebuffer[$][K],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Be(k.__webglFramebuffer[$],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,K=j.length;$<K;$++){let le=j[$],we=n.get(le),I=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,we.__webglTexture),tt(I,le),Be(k.__webglFramebuffer,E,le,i.COLOR_ATTACHMENT0+$,I,0),A(le)&&M(I)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),tt($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Be(k.__webglFramebuffer[K],E,S,i.COLOR_ATTACHMENT0,$,K);else Be(k.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,$,0);A(S)?M($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Mt(E)}function U(E){let S=E.textures;for(let k=0,te=S.length;k<te;k++){let j=S[k];if(A(j)&&j.mipmapsAutoUpdate===!0){let oe=w(E),ue=n.get(j).__webglTexture;t.bindTexture(oe,ue),M(oe),t.unbindTexture()}}}let cn=[];function mt(E){if(E.samples>0){if(he(E)===!1){let S=E.textures,k=E.width,te=E.height,j=i.COLOR_BUFFER_BIT,oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(E),$=S.length>1;if($)for(let le=0;le<S.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<S.length;le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(S[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,j,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+le),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&cn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let le=0;le<S.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let we=n.get(S[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(E){return Math.min(s.maxSamples,E.samples)}function he(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Et(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Ne(E,S){let k=E.colorSpace,te=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ls&&k!==Kn&&(je.getTransfer(k)===lt?(te!==Mn||j!==Ot)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",k)),S}function Ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=Q,this.getTextureUnits=pe,this.setTextureUnits=ye,this.setTexture2D=ce,this.setTexture2DArray=Me,this.setTexture3D=Ee,this.setTextureCube=ae,this.rebindTextures=Dt,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=he,this.dispose=H}function w0(i,e){function t(n,s=Kn){let r,a=je.getTransfer(s);if(n===Ot)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vl)return i.BYTE;if(n===xl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Bt)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===zt)return i.HALF_FLOAT;if(n===Ml)return i.ALPHA;if(n===bl)return i.RGB;if(n===Mn)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===ba)return i.RED;if(n===Sa)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Qs||n===er||n===tr||n===nr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===ir||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Pa)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ka||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qa||n===eo||n===sr||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A0=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:T0,fragmentShader:A0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends In{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,v=null,_=typeof XRWebGLBinding<"u",d=new Jl,p={},x=t.getContextAttributes(),A=null,M=null,w=[],b=[],g=new We,y=null,P=null,C=new Nt;C.viewport=new Qe;let L=new Nt;L.viewport=new Qe;let F=[C,L],D=new ga,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=w[J];return ce===void 0&&(ce=new cs,w[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=w[J];return ce===void 0&&(ce=new cs,w[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=w[J];return ce===void 0&&(ce=new cs,w[J]=ce),ce.getHandSpace()};function X(J){let ce=b.indexOf(J.inputSource);if(ce===-1)return;let Me=w[ce];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<w.length;J++){let ce=b[J];ce!==null&&(b[J]=null,w[J].disconnect(ce))}z=null,H=null,d.reset();for(let J in p)delete p[J];if(e.setRenderTarget(A),m=null,u=null,f=null,s=null,M=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ee=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Un:Rn,Ee=x.stencil?Di:Bt);let De={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new _t(u.textureWidth,u.textureHeight,{format:Mn,type:Ot,depthTexture:new Zt(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new _t(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Ot,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(J){for(let ce=0;ce<J.removed.length;ce++){let Me=J.removed[ce],Ee=b.indexOf(Me);Ee>=0&&(b[Ee]=null,w[Ee].disconnect(Me))}for(let ce=0;ce<J.added.length;ce++){let Me=J.added[ce],Ee=b.indexOf(Me);if(Ee===-1){for(let De=0;De<w.length;De++)if(De>=b.length){b.push(Me),Ee=De;break}else if(b[De]===null){b[De]=Me,Ee=De;break}if(Ee===-1)break}let ae=w[Ee];ae&&ae.connect(Me)}}function q(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ce=J.near,Me=J.far;d.texture!==null&&(d.depthNear>0&&(ce=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),D.near=L.near=C.near=ce,D.far=L.far=C.far=Me,(z!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,H=D.far),D.layers.mask=J.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ee=J.parent,ae=D.cameras;q(D,Ee);for(let De=0;De<ae.length;De++)q(ae[De],Ee);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,D,Ee)};function Q(J,ce,Me){Me===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=os*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let pe=null;function ye(J,ce){if(h=ce.getViewerPose(c||a),v=ce,h!==null){let Me=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let Ee=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let Ie=0;Ie<Me.length;Ie++){let tt=Me[Ie],R=null;if(m!==null)R=m.getViewport(tt);else{let se=f.getViewSubImage(u,tt);R=se.viewport,Ie===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let ee=F[Ie];ee===void 0&&(ee=new Nt,ee.layers.enable(Ie),ee.viewport=new Qe,F[Ie]=ee),ee.matrix.fromArray(tt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(tt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(R.x,R.y,R.width,R.height),Ie===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(ee)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ie=f.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&d.init(Ie,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Ie=0;Ie<Me.length;Ie++){let tt=Me[Ie].camera;if(tt){let R=p[tt];R||(R=new Hs,p[tt]=R);let ee=f.getCameraImage(tt);R.sourceTexture=ee}}}}for(let Me=0;Me<w.length;Me++){let Ee=b[Me],ae=w[Me];Ee!==null&&ae!==void 0&&ae.update(Ee,ce,c||a)}pe&&pe(J,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}let ke=new ru;ke.setAnimationLoop(ye),this.setAnimationLoop=function(J){pe=J},this.dispose=function(){}}},E0=new it,mu=new Ve;mu.set(-1,0,0,0,1,0,0,0,1);function C0(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,Pl(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),v(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,x,A):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Ft&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Ft&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let x=e.get(p),A=x.envMap,M=x.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(mu),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,A){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=A*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let x=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R0(i,e,t,n){let s={},r={};function a(x,A){let M=A.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,A){let M=s[x.id];M===void 0&&(v(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",d));let w=A.program;n.updateUBOMapping(x,w);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let A=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(x){let A=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,g=M.length;b<g;b++){let y=M[b];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)h(y[P],b,P,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,A,M,w){if(u(x,A,M,w)===!0){let b=x.__offset,g=x.value;if(Array.isArray(g)){let y=0;for(let P=0;P<g.length;P++){let C=g[P],L=_(C,!0);f(C,x.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function f(x,A,M){typeof x=="number"||typeof x=="boolean"?A[M]=x:x.isMatrix3?(A[M]=x.elements[0],A[M+1]=x.elements[1],A[M+2]=x.elements[2],A[M+3]=0,A[M+4]=x.elements[3],A[M+5]=x.elements[4],A[M+6]=x.elements[5],A[M+7]=0,A[M+8]=x.elements[6],A[M+9]=x.elements[7],A[M+10]=x.elements[8],A[M+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-M),M):x.toArray(A,M)}function u(x,A,M,w){let b=x.value,g=A+"_"+M;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let y=w[g],P=!1;for(let C=0;C<b.length;C++)m(b[C],y,C)===!0&&(P=!0);return P}return m(b,w,g)}function m(x,A,M){if(A[M]===void 0)return typeof x=="number"||typeof x=="boolean"?A[M]=x:ArrayBuffer.isView(x)?A[M]=x.slice():A[M]=x.clone(),!0;{let w=A[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return A[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function v(x){let A=x.uniforms,M=0,w=16;for(let g=0,y=A.length;g<y;g++){let P=Array.isArray(A[g])?A[g]:[A[g]];for(let C=0,L=P.length;C<L;C++){let F=P[C],D=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(A[g])||Array.isArray(F.value),H=M;for(let B=0,Y=D.length;B<Y;B++){let q=D[B],Q=_(q,z),pe=M%w,ye=pe%Q.boundary,ke=pe+ye;M+=ye,ke!==0&&w-ke<Q.storage&&(M+=w-ke),B===0&&(H=M),M+=Q.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let b=M%w;return b>0&&(M+=w-b),x.__size=M,x.__cache={},this}function _(x,A){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){let A=x.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var I0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function P0(){return Bn===null&&(Bn=new ks(I0,16,16,vi,zt),Bn.name="DFG_LUT",Bn.minFilter=vt,Bn.magFilter=vt,Bn.wrapS=En,Bn.wrapT=En,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var oo=class{constructor(e={}){let{canvas:t=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Ot}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let _=m,d=new Set([Ta,wa,Sa]),p=new Set([Ot,Bt,ps,Di,ya,Ma]),x=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,g=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,D=null,z=null,H=null;this._outputColorSpace=Qt;let X=0,B=0,Y=null,q=-1,Q=null,pe=new Qe,ye=new Qe,ke=null,J=new Je(0),ce=0,Me=t.width,Ee=t.height,ae=1,De=null,st=null,Ie=new Qe(0,0,Me,Ee),tt=new Qe(0,0,Me,Ee),R=!1,ee=new Jn,se=new ia,be=!1,nt=!1,Be=new it,$e=new O,xt=new Qe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function ln(){return Y===null?ae:1}let U=n;function cn(T,N){return t.getContext(T,N)}let mt,gt,he,Et,Ne,Ge,E,S,k,te,j,oe,ue,$,K,le,we,I,Z,ne,re,me,ge;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ve,!1),U===null){let N="webgl2";if(U=cn(N,T),U===null)throw cn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe("WebGLRenderer: "+T.message),T}function Ue(){mt=new Gm(U),mt.init(),re=new w0(U,mt),gt=new Pm(U,mt,e,re),he=new b0(U,mt),gt.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),D=U.createFramebuffer(),z=U.createFramebuffer(),H=U.createFramebuffer(),Et=new Xm(U),Ne=new l0,Ge=new S0(U,mt,he,Ne,gt,re,Et),E=new Vm(C),S=new Wf(U),me=new Rm(U,S),k=new Hm(U,S,Et,me),te=new Ym(U,k,S,me,Et),I=new qm(U,gt,Ge),K=new Lm(Ne),j=new o0(C,E,mt,gt,me,K),oe=new C0(C,Ne),ue=new h0,$=new g0(mt),we=new Cm(C,E,he,te,v,l),le=new M0(C,te,gt),ge=new R0(U,Et,gt,he),Z=new Im(U,mt,Et),ne=new Wm(U,mt,Et),Et.programs=j.programs,C.capabilities=gt,C.extensions=mt,C.properties=Ne,C.renderLists=ue,C.shadowMap=le,C.state=he,C.info=Et}_!==Ot&&(P=new Jm(_,t.width,t.height,o,s,r));let ie=new $l(C,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(Me,Ee,!1))},this.getSize=function(T){return T.set(Me,Ee)},this.setSize=function(T,N,W=!0){if(ie.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Ee=N,t.width=Math.floor(T*ae),t.height=Math.floor(N*ae),W===!0&&(t.style.width=T+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Me*ae,Ee*ae).floor()},this.setDrawingBufferSize=function(T,N,W){Me=T,Ee=N,ae=W,t.width=Math.floor(T*W),t.height=Math.floor(N*W),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===Ot){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(pe)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,N,W,V){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,N,W,V),he.viewport(pe.copy(Ie).multiplyScalar(ln()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,N,W,V){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,N,W,V),he.scissor(ye.copy(tt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(T){he.setScissorTest(R=T)},this.setOpaqueSort=function(T){De=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let V=0;if(T){let G=!1;if(Y!==null){let fe=Y.texture.format;G=d.has(fe)}if(G){let fe=Y.texture.type,Te=p.has(fe),de=we.getClearColor(),_e=we.getClearAlpha(),Pe=de.r,ze=de.g,Ke=de.b;Te?(x[0]=Pe,x[1]=ze,x[2]=Ke,x[3]=_e,U.clearBufferuiv(U.COLOR,0,x)):(A[0]=Pe,A[1]=ze,A[2]=Ke,A[3]=_e,U.clearBufferiv(U.COLOR,0,A))}else V|=U.COLOR_BUFFER_BIT}N&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P!==null&&P.dispose(),we.dispose(),ue.dispose(),$.dispose(),Ge.dispose(),Ne.dispose(),E.dispose(),te.dispose(),k.dispose(),me.dispose(),ge.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",uc),ie.removeEventListener("sessionend",fc),yi.stop()};function He(T){T.preventDefault(),Cl("WebGLRenderer: Context Lost."),L=!0}function Re(){Cl("WebGLRenderer: Context Restored."),L=!1;let T=Et.autoReset,N=le.enabled,W=le.autoUpdate,V=le.needsUpdate,G=le.type;Ue(),Et.autoReset=T,le.enabled=N,le.autoUpdate=W,le.needsUpdate=V,le.type=G}function ve(T){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){let N=T.target;N.removeEventListener("dispose",Xe),wt(N)}function wt(T){pn(T),Ne.remove(T)}function pn(T){let N=Ne.get(T).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,V,G,fe){N===null&&(N=Mt);let Te=G.isMesh&&G.matrixWorld.determinantAffine()<0,de=Vu(T,N,W,V,G);he.setMaterial(V,Te);let _e=W.index,Pe=1;if(V.wireframe===!0){if(_e=k.getWireframeAttribute(W),_e===void 0)return;Pe=2}let ze=W.drawRange,Ke=W.attributes.position,Ce=ze.start*Pe,Ye=(ze.start+ze.count)*Pe;fe!==null&&(Ce=Math.max(Ce,fe.start*Pe),Ye=Math.min(Ye,(fe.start+fe.count)*Pe)),_e!==null?(Ce=Math.max(Ce,0),Ye=Math.min(Ye,_e.count)):Ke!=null&&(Ce=Math.max(Ce,0),Ye=Math.min(Ye,Ke.count));let bt=Ye-Ce;if(bt<0||bt===1/0)return;me.setup(G,V,de,W,_e);let ht,ct=Z;if(_e!==null&&(ht=S.get(_e),ct=ne,ct.setIndex(ht)),G.isMesh)V.wireframe===!0?(he.setLineWidth(V.wireframeLinewidth*ln()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(G.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),he.setLineWidth(kt*ln()),G.isLineSegments?ct.setMode(U.LINES):G.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else G.isPoints?ct.setMode(U.POINTS):G.isSprite&&ct.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let kt=G._multiDrawStarts,Ae=G._multiDrawCounts,qt=G._multiDrawCount,at=_e?S.get(_e).bytesPerElement:1,Mi=Ne.get(V).currentProgram.getUniforms();for(let Vt=0;Vt<qt;Vt++)Mi.setValue(U,"_gl_DrawID",Vt),ct.render(kt[Vt]/at,Ae[Vt])}else if(G.isInstancedMesh)ct.renderInstances(Ce,bt,G.count);else if(W.isInstancedBufferGeometry){let kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ae=Math.min(W.instanceCount,kt);ct.renderInstances(Ce,bt,Ae)}else ct.render(Ce,bt)};function hc(T,N,W,V){F!==null&&T.isNodeMaterial&&F.setObject(V,T),be===!0&&K.setState(T,W,!1),T.transparent===!0&&T.side===pt&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,bs(T,N,V),T.side=mi,T.needsUpdate=!0,bs(T,N,V),T.side=pt):bs(T,N,V)}this.compile=function(T,N,W=null){W===null&&(W=T),F!==null&&F.renderStart(T,N,W),b=$.get(W),b.init(N),y.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),nt=this.localClippingEnabled,be=K.init(this.clippingPlanes,nt),be===!0&&K.setGlobalState(this.clippingPlanes,N),F!==null&&le.render(b.state.shadowsArray,W,N);let V=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let de=fe[Te];hc(de,W,N,G),V.add(de)}else hc(fe,W,N,G),V.add(fe)}),b=y.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(T,N,W=null){let V=this.compile(T,N,W);return new Promise(G=>{function fe(){if(V.forEach(function(Te){let _e=Ne.get(Te).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Te)}),V.size===0){G(T);return}setTimeout(fe,10)}mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Eo=null;function zu(T){Eo&&Eo(T)}function uc(){yi.stop()}function fc(){yi.start()}let yi=new ru;yi.setAnimationLoop(zu),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(T){Eo=T,ie.setAnimationLoop(T),T===null?yi.stop():yi.start()},ie.addEventListener("sessionstart",uc),ie.addEventListener("sessionend",fc),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,N);let W=ie.enabled===!0&&ie.isPresenting===!0,V=P!==null&&(Y===null||W)&&P.begin(C,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,Y),b=$.get(T,y.length),b.init(N),b.state.textureUnits=Ge.getTextureUnits(),y.push(b),Be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?se.setFromArrayCamera(N):ee.setFromProjectionMatrix(Be,un,N.reversedDepth),nt=this.localClippingEnabled,be=K.init(this.clippingPlanes,nt),w=ue.get(T,g.length),w.init(),g.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&Co(Te,N,-1/0,C.sortObjects)}Co(T,N,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(De,st),Dt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Dt&&we.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&K.beginShadows();let G=b.state.shadowsArray;if(le.render(G,T,N),be===!0&&K.endShadows(),(V&&P.hasRenderPass())===!1){let Te=w.opaque,de=w.transmissive;if(b.setupLights(),N.isArrayCamera){let _e=N.cameras;if(de.length>0)for(let Pe=0,ze=_e.length;Pe<ze;Pe++){let Ke=_e[Pe];pc(Te,de,T,Ke)}Dt&&we.render(T);for(let Pe=0,ze=_e.length;Pe<ze;Pe++){let Ke=_e[Pe];dc(w,T,Ke,Ke.viewport)}}else de.length>0&&pc(Te,de,T,N),Dt&&we.render(T),dc(w,T,N)}Y!==null&&B===0&&(Ge.updateMultisampleRenderTarget(Y),Ge.updateRenderTargetMipmap(Y)),V&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),me.resetDefaultState(),q=-1,Q=null,y.pop(),y.length>0?(b=y[y.length-1],Ge.setTextureUnits(b.state.textureUnits),be===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,F!==null&&F.renderEnd()};function Co(T,N,W,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Te=N.isArrayCamera?se:ee;if(!T.frustumCulled||T.intersectsFrustum(Te)){V&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Be);let de=te.update(T),_e=T.material;_e.visible&&w.push(T,de,_e,W,xt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=N.isArrayCamera?se:ee;if(!T.frustumCulled||T.intersectsFrustum(Te)){let de=te.update(T),_e=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),xt.copy(de.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(Be)),Array.isArray(_e)){let Pe=de.groups;for(let ze=0,Ke=Pe.length;ze<Ke;ze++){let Ce=Pe[ze],Ye=_e[Ce.materialIndex];Ye&&Ye.visible&&w.push(T,de,Ye,W,xt.z,Ce,N)}}else _e.visible&&w.push(T,de,_e,W,xt.z,null,N)}}}let fe=T.children;for(let Te=0,de=fe.length;Te<de;Te++)Co(fe[Te],N,W,V)}function dc(T,N,W,V){let{opaque:G,transmissive:fe,transparent:Te}=T;b.setupLightsView(W),be===!0&&K.setGlobalState(C.clippingPlanes,W),V&&he.viewport(pe.copy(V)),G.length>0&&fr(G,N,W),fe.length>0&&fr(fe,N,W),Te.length>0&&fr(Te,N,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function pc(T,N,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ce=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new _t(1,1,{generateMipmaps:!0,type:Ce?zt:Ot,minFilter:tn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let fe=b.state.transmissionRenderTarget[V.id],Te=V.viewport||pe;fe.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let de=C.getRenderTarget(),_e=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(fe),C.getClearColor(J),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Dt&&we.render(W);let ze=C.toneMapping;C.toneMapping=Nn;let Ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),be===!0&&K.setGlobalState(C.clippingPlanes,V),fr(T,W,V),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Ye=0,bt=N.length;Ye<bt;Ye++){let ht=N[Ye],{object:ct,geometry:kt,material:Ae,group:qt}=ht;if(Ae.side===pt&&ct.layers.test(V.layers)){let at=Ae.side;Ae.side=Ft,Ae.needsUpdate=!0,mc(ct,W,V,kt,Ae,qt),Ae.side=at,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}C.setRenderTarget(de,_e,Pe),C.setClearColor(J,ce),Ke!==void 0&&(V.viewport=Ke),C.toneMapping=ze}function fr(T,N,W){let V=N.isScene===!0?N.overrideMaterial:null;for(let G=0,fe=T.length;G<fe;G++){let Te=T[G],{object:de,geometry:_e,group:Pe}=Te,ze=Te.material;ze.allowOverride===!0&&V!==null&&(ze=V),de.layers.test(W.layers)&&mc(de,N,W,_e,ze,Pe)}}function mc(T,N,W,V,G,fe){F!==null&&G.isNodeMaterial&&F.setObject(T,G),T.onBeforeRender(C,N,W,V,G,fe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(C,N,W,V,T,fe),G.transparent===!0&&G.side===pt&&G.forceSinglePass===!1?(G.side=Ft,G.needsUpdate=!0,C.renderBufferDirect(W,N,V,G,T,fe),G.side=mi,G.needsUpdate=!0,C.renderBufferDirect(W,N,V,G,T,fe),G.side=pt):C.renderBufferDirect(W,N,V,G,T,fe),T.onAfterRender(C,N,W,V,G,fe)}function gc(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function bs(T,N,W){N.isScene!==!0&&(N=Mt);let V=Ne.get(T),G=b.state.lights,fe=b.state.shadowsArray,Te=G.state.version,de=j.getParameters(T,G.state,fe,N,W,b.state.lightProbeGridArray),_e=j.getProgramCacheKey(de),Pe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=E.get(T.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",Xe),Pe=new Map,V.programs=Pe,V.programVariants=new Map);let Ke=Pe.get(_e);if(Ke!==void 0){if(V.currentProgram===Ke&&V.lightsStateVersion===Te)return xc(T,de),Ke}else de.uniforms=j.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,W,de),T.onBeforeCompile(de,C),Ke=j.acquireProgram(de,_e),Pe.set(_e,Ke),V.uniforms=de.uniforms;let Ce=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=K.uniform),xc(T,de),V.needsLights=Hu(T),V.lightsStateVersion=Te,V.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=gc(b.state.lightProbeGridArray),V.currentProgram=Ke,V.uniformsList=null,Ke}function ku(T,N,W,V,G){let fe=Ne.get(T),Te=fe.currentProgram.id+","+V+","+G,de=fe.programVariants.get(Te);return de===void 0?(de=bs(T,N,W),fe.programVariants.set(Te,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=G),de}function vc(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=gs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function xc(T,N){let W=Ne.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Vu(T,N,W,V,G){N.isScene!==!0&&(N=Mt),Ge.resetTextureUnits();let fe=N.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,de=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:je.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pe=E.get(V.envMap||Te,_e),ze=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ke=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color,ht=Nn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ht=C.toneMapping);let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,kt=ct!==void 0?ct.length:0,Ae=Ne.get(V),qt=b.state.lights;if(be===!0&&(nt===!0||T!==Q)){let ft=T===Q&&V.id===q;K.setState(V,T,ft)}let at=!1,Mi=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==qt.state.version||G.isBatchedMesh&&Ae.batching===!1||!G.isBatchedMesh&&Ae.batching===!0||G.isBatchedMesh&&Ae.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ae.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ae.instancing===!1||!G.isInstancedMesh&&Ae.instancing===!0||G.isSkinnedMesh&&Ae.skinning===!1||!G.isSkinnedMesh&&Ae.skinning===!0||G.isInstancedMesh&&Ae.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ae.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ae.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ae.instancingMorph===!1&&G.morphTexture!==null||Ae.envMap!==Pe||V.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==K.numPlanes||Ae.numIntersection!==K.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==Ke||Ae.morphTargets!==Ce||Ae.morphNormals!==Ye||Ae.morphColors!==bt||Ae.morphTargetsCount!==kt||Ae.numLightProbeGrids!==gc(b.state.lightProbeGridArray)?at=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==ht)&&(Mi=!0):(at=!0,Ae.__version=V.version);let Vt=Ae.currentProgram;(at===!0||Mi===!0)&&(Vt=Mi===!0?ku(V,N,G,de,ht):bs(V,N,G),F&&V.isNodeMaterial&&F.onUpdateProgram(V,Vt,Ae));let dr=!1,ii=!1,bi=!1,rt=Vt.getUniforms(),Pt=Ae.uniforms;if(he.useProgram(Vt.program)&&(dr=!0,ii=!0,bi=!0),V.id!==q&&(q=V.id,ii=!0),dr||Q!==T){he.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),rt.setValue(U,"projectionMatrix",T.projectionMatrix),rt.setValue(U,"viewMatrix",T.matrixWorldInverse);let Ct=rt.map.cameraPosition;Ct!==void 0&&Ct.setValue(U,$e.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&rt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,ii=!0,bi=!0)}if(Ae.needsLights&&(qt.state.sunShadowMap.length>0&&rt.setValue(U,"sunShadowMap",qt.state.sunShadowMap,Ge),qt.state.directionalShadowMap.length>0&&rt.setValue(U,"directionalShadowMap",qt.state.directionalShadowMap,Ge),qt.state.spotShadowMap.length>0&&rt.setValue(U,"spotShadowMap",qt.state.spotShadowMap,Ge),qt.state.pointShadowMap.length>0&&rt.setValue(U,"pointShadowMap",qt.state.pointShadowMap,Ge)),G.isSkinnedMesh){rt.setOptional(U,G,"bindMatrix"),rt.setOptional(U,G,"bindMatrixInverse");let ft=G.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),rt.setValue(U,"boneTexture",ft.boneTexture,Ge))}G.isBatchedMesh&&(rt.setOptional(U,G,"batchingTexture"),rt.setValue(U,"batchingTexture",G._matricesTexture,Ge),rt.setOptional(U,G,"batchingIdTexture"),rt.setValue(U,"batchingIdTexture",G._indirectTexture,Ge),rt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(U,"batchingColorTexture",G._colorsTexture,Ge));let mn=W.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&I.update(G,W,Vt),(ii||Ae.receiveShadow!==G.receiveShadow)&&(Ae.receiveShadow=G.receiveShadow,rt.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Pt.envMapIntensity.value=N.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=P0()),ii){if(rt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Gu(Pt,bi),fe&&V.fog===!0&&oe.refreshFogUniforms(Pt,fe),oe.refreshMaterialUniforms(Pt,V,ae,Ee,b.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let ft=M,Ct=0;for(let wn of b.state.lightProbeGridArray)wn.texture!==null&&(ft.textures[Ct]=wn.texture,ft.min[Ct]=wn.boundingBox.min,ft.max[Ct]=wn.boundingBox.max,ft.resolution[Ct]=wn.resolution,ft.intensity[Ct]=wn.intensity,Ct++);for(let wn in ft)ft[wn].length=Ct;Pt.probesSH.value=ft.textures,Pt.probesMin.value=ft.min,Pt.probesMax.value=ft.max,Pt.probesResolution.value=ft.resolution,Pt.probesIntensity.value=ft.intensity}gs.upload(U,vc(Ae),Pt,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(gs.upload(U,vc(Ae),Pt,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(U,"center",G.center),rt.setValue(U,"modelViewMatrix",G.modelViewMatrix),rt.setValue(U,"normalMatrix",G.normalMatrix),rt.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ft=V.uniformsGroups;for(let Ct=0,wn=ft.length;Ct<wn;Ct++){let yc=ft[Ct];ge.update(yc,Vt),ge.bind(yc,Vt)}}return Vt}function Gu(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Hu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,N,W){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=N,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=Ne.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){Y=T,X=N,B=W;let V=null,G=!1,fe=!1;if(T){let de=Ne.get(T);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),pe.copy(T.viewport),ye.copy(T.scissor),ke=T.scissorTest,he.viewport(pe),he.scissor(ye),he.setScissorTest(ke),q=-1;return}else if(de.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(de.__hasExternalTextures)Ge.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Ne.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Pe=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?V=Pe[N][W]:V=Pe[N],G=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?V=Pe[W]:V=Pe,pe.copy(T.viewport),ye.copy(T.scissor),ke=T.scissorTest}else pe.copy(Ie).multiplyScalar(ae).round(),ye.copy(tt).multiplyScalar(ae).round(),ke=R;if(W!==0&&(V=D),he.bindFramebuffer(U.FRAMEBUFFER,V)&&he.drawBuffers(T,V),he.viewport(pe),he.scissor(ye),he.setScissorTest(ke),G){let de=Ne.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,W)}else if(fe){let de=N;for(let _e=0;_e<T.textures.length;_e++){let Pe=Ne.get(T.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,Pe.__webglTexture,W,de)}}else if(T!==null&&W!==0){let de=Ne.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}q=-1};function _c(T){let N=Ne.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=gt.textureFormatReadable(T.format),N.__typeReadable=gt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,V,G,fe,Te,de=0){if(!(T&&T.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te]),Array.isArray(_e)&&(_e=_e[0]),_e){let Pe=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{let ze=T.textures[de],Ke=ze.format,Ce=ze.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ye=_c(ze);if(Ye.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&W>=0&&W<=T.height-G&&U.readPixels(N,W,V,G,re.convert(Ke),re.convert(Ce),fe)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,V,G,fe,Te,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(_e=_e[Te]),Array.isArray(_e)&&(_e=_e[0]),_e)if(N>=0&&N<=T.width-V&&W>=0&&W<=T.height-G){let Pe=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);let ze=T.textures[de],Ke=ze.format,Ce=ze.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ye=_c(ze);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(N,W,V,G,re.convert(Ke),re.convert(Ce),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,Pe);let ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ih(U,ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(ht),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let V=Math.pow(2,-W),G=Math.floor(T.image.width*V),fe=Math.floor(T.image.height*V),Te=N!==null?N.x:0,de=N!==null?N.y:0;Ge.setTexture2D(T,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Te,de,G,fe),he.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,V=null,G=0,fe=0){let Te,de,_e,Pe,ze,Ke,Ce,Ye,bt,ht=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(W!==null)Te=W.max.x-W.min.x,de=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,ze=W.min.y,Ke=W.isBox3?W.min.z:0;else{let rt=Math.pow(2,-G);Te=Math.floor(T.width*rt),de=Math.floor(T.height*rt),T.isDataArrayTexture?_e=ht.depth:T.isData3DTexture?_e=Math.floor(ht.depth*rt):_e=1,Pe=0,ze=0,Ke=0}V!==null?(Ce=V.x,Ye=V.y,bt=V.z):(Ce=0,Ye=0,bt=0);let ct=re.convert(N.format),kt=re.convert(N.type),Ae;N.isData3DTexture?(Ge.setTexture3D(N,0),Ae=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),Ae=U.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),Ae=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let qt=he.getParameter(U.UNPACK_ROW_LENGTH),at=he.getParameter(U.UNPACK_IMAGE_HEIGHT),Mi=he.getParameter(U.UNPACK_SKIP_PIXELS),Vt=he.getParameter(U.UNPACK_SKIP_ROWS),dr=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,ht.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),he.pixelStorei(U.UNPACK_SKIP_ROWS,ze),he.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let ii=T.isDataArrayTexture||T.isData3DTexture,bi=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let rt=Ne.get(T),Pt=Ne.get(N),mn=Ne.get(rt.__renderTarget),ft=Ne.get(Pt.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ct=0;Ct<_e;Ct++)ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,G,Ke+Ct),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(N).__webglTexture,fe,bt+Ct)),U.blitFramebuffer(Pe,ze,Pe+Te,ze+de,Ce,Ye,Ce+Te,Ye+de,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Ne.has(T)){let rt=Ne.get(T),Pt=Ne.get(N);he.bindFramebuffer(U.READ_FRAMEBUFFER,z),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let mn=0;mn<_e;mn++)ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.__webglTexture,G,Ke+mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,rt.__webglTexture,G),bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,fe,bt+mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,fe),G!==0?U.blitFramebuffer(Pe,ze,Pe+Te,ze+de,Ce,Ye,Ce+Te,Ye+de,U.COLOR_BUFFER_BIT,U.NEAREST):bi?U.copyTexSubImage3D(Ae,fe,Ce,Ye,bt+mn,Pe,ze,Te,de):U.copyTexSubImage2D(Ae,fe,Ce,Ye,Pe,ze,Te,de);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ae,fe,Ce,Ye,bt,Te,de,_e,ct,kt,ht.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,fe,Ce,Ye,bt,ht.width,ht.height,_e,ct,ht.data):U.texSubImage3D(Ae,fe,Ce,Ye,bt,Te,de,_e,ct,kt,ht):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Ce,Ye,Te,de,ct,kt,ht.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Ce,Ye,ht.width,ht.height,ct,ht.data):U.texSubImage2D(U.TEXTURE_2D,fe,Ce,Ye,Te,de,ct,kt,ht);he.pixelStorei(U.UNPACK_ROW_LENGTH,qt),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),he.pixelStorei(U.UNPACK_SKIP_PIXELS,Mi),he.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),he.pixelStorei(U.UNPACK_SKIP_IMAGES,dr),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){X=0,B=0,Y=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var rn=Uint8Array,_s=Uint16Array,L0=Int32Array,gu=new rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vu=new rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),D0=new rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xu=function(i,e){for(var t=new _s(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new L0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},_u=xu(gu,2),yu=_u.b,N0=_u.r;yu[28]=258,N0[258]=28;var Mu=xu(vu,0),U0=Mu.b,x1=Mu.r,Ql=new _s(32768);for(ot=0;ot<32768;++ot)jn=(ot&43690)>>1|(ot&21845)<<1,jn=(jn&52428)>>2|(jn&13107)<<2,jn=(jn&61680)>>4|(jn&3855)<<4,Ql[ot]=((jn&65280)>>8|(jn&255)<<8)>>1;var jn,ot,lr=(function(i,e,t){for(var n=i.length,s=0,r=new _s(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new _s(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new _s(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Ql[f]>>l]=c}else for(o=new _s(n),s=0;s<n;++s)i[s]&&(o[s]=Ql[a[i[s]-1]++]>>15-i[s]);return o}),cr=new rn(288);for(ot=0;ot<144;++ot)cr[ot]=8;var ot;for(ot=144;ot<256;++ot)cr[ot]=9;var ot;for(ot=256;ot<280;++ot)cr[ot]=7;var ot;for(ot=280;ot<288;++ot)cr[ot]=8;var ot,bu=new rn(32);for(ot=0;ot<32;++ot)bu[ot]=5;var ot;var F0=lr(cr,9,1);var O0=lr(bu,5,1),Kl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},jl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},B0=function(i){return(i+7)/8|0},z0=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new rn(i.subarray(e,t))};var k0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Sn=function(i,e,t){var n=new Error(e||k0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Sn),!t)throw n;return n},V0=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,f=e.p||0,u=e.b||0,m=e.l,v=e.d,_=e.m,d=e.n;if(!s||h&&!m)return o?new rn(0):t.subarray(0,e.b||0);o&&(t=new rn(s*3));var p=function(Ie){var tt=t.length;if(Ie>tt){var R=new rn(Math.max(tt*2,Ie));R.set(t),t=R}};do{if(!m){h=bn(i,f,1);var x=bn(i,f+1,3);if(f+=3,x)if(x==1)m=F0,v=O0,_=9,d=5;else if(x==2){var b=bn(i,f,31)+257,g=bn(i,f+10,15)+4,y=b+bn(i,f+5,31)+1;f+=14;for(var P=new rn(y),C=new rn(19),L=0;L<g;++L)C[D0[L]]=bn(i,f+L*3,7);f+=g*3;for(var F=Kl(C),D=(1<<F)-1,z=lr(C,F,1),L=0;L<y;){var H=z[bn(i,f,D)];f+=H&15;var A=H>>4;if(A<16)P[L++]=A;else{var X=0,B=0;for(A==16?(B=3+bn(i,f,3),f+=2,X=P[L-1]):A==17?(B=3+bn(i,f,7),f+=3):A==18&&(B=11+bn(i,f,127),f+=7);B--;)P[L++]=X}}var Y=P.subarray(0,b),q=P.subarray(b);_=Kl(Y),d=Kl(q),m=lr(Y,_,1),v=lr(q,d,1)}else Sn(1);else{var A=B0(f)+4,M=i[A-4]|i[A-3]<<8,w=A+M;if(w>s){l&&Sn(0);break}c&&p(u+M),t.set(i.subarray(A,Math.min(w,A+t.length-u)),u),e.b=u+=M,e.p=f=w*8,e.f=h;continue}if(f>a){l&&Sn(0);break}}c&&p(u+131072);for(var Q=(1<<_)-1,pe=(1<<d)-1,ye=f;;ye=f){var X=m[jl(i,f)&Q],ke=X>>4;if(f+=X&15,f>a){l&&Sn(0);break}if(X||Sn(2),ke<256)t[u++]=ke;else if(ke==256){ye=f,m=null;break}else{var J=ke-254;if(ke>264){var L=ke-257,ce=gu[L];J=bn(i,f,(1<<ce)-1)+yu[L],f+=ce}var Me=v[jl(i,f)&pe],Ee=Me>>4;Me||Sn(3),f+=Me&15;var q=U0[Ee];if(Ee>3){var ce=vu[Ee];q+=jl(i,f)&(1<<ce)-1,f+=ce}if(f>a){l&&Sn(0);break}c&&p(u+131072);var ae=u+J;if(u<q){var De=r-q,st=Math.min(q,ae);for(De+u<0&&Sn(3);u<st;++u)t[u]=n[De+u]}for(;u<ae;++u)t[u]=t[u-q]}}e.l=m,e.p=ye,e.b=u,e.f=h,m&&(h=1,e.m=_,e.d=v,e.n=d)}while(!h&&(c||u<t.length));return u!=t.length&&o?z0(t,0,u):t.subarray(0,u)};var G0=new rn(0);var H0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Sn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},W0=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Su(i,e){var t=H0(i),n=i.length-t-8,s=W0(i);return(n<0||s>n*1032)&&Sn(6,"invalid gzip data"),V0(i.subarray(t,-8),{i:2},e&&e.out||new rn(s),e&&e.dictionary)}var X0=typeof TextDecoder<"u"&&new TextDecoder,q0=0;try{X0.decode(G0,{stream:!0}),q0=1}catch{}var on={};on.supported=!0;on.ready=Promise.resolve();function an(i){if(!i)throw new Error("Assertion failed")}function ho(i){return i>>>1^-(i&1)}on.decodeVertexBuffer=(i,e,t,n,s)=>{an(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),f=r===0?null:n.slice(c+t,c+l),u=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let _=0;_<e;_+=a){let d=Math.min(e-_,a),p=(d+15&-16)>>>4,x=(p+3&-4)>>>2,A=u;u+=r===0?0:t/4,o.fill(0);for(let M=0;M<t;M++){let w=M*d,b=r===0?0:n[A+(M>>>2)]>>>((M&3)<<1)&3;if(b===2)continue;if(b===3){o.set(n.subarray(u,u+d),w),u+=d;continue}let g=u;u+=x;for(let y=0;y<p;y++){let P=n[g+(y>>>2)]>>>((y&3)<<1)&3,C=m[r===0?0:b+1][P],L=w+(y<<4);if(C!==0)if(C===1){let F=u;u+=2;for(let D=0;D<16;D++){let z=D&7,H=n[F+(D>>>3)]>>>z&1;H===1&&(H=n[u++]),o[L+D]=H}}else if(C===2){let F=u;u+=4;for(let D=0;D<16;D++){let z=6-((D&3)<<1),H=n[F+(D>>>2)]>>>z&3;H===3&&(H=n[u++]),o[L+D]=H}}else if(C===4){let F=u;u+=8;for(let D=0;D<16;D++){let z=4-((D&1)<<2),H=n[F+(D>>>1)]>>>z&15;H===15&&(H=n[u++]),o[L+D]=H}}else o.set(n.subarray(u,u+16),L),u+=16}}for(let M=0;M<d;M++){let w=_+M;for(let b=0;b<t;b+=4){let g=r===0?0:f[b>>>2]&3;if(an(g!==3),g===0)for(let y=b;y<b+4;y++){let P=ho(o[y*d+M]),C=h[y]+P&255,L=w*t+y;i[L]=h[y]=C}else if(g===1)for(let y=b;y<b+4;y+=2){let P=ho(o[y*d+M]+(o[(y+1)*d+M]<<8)),C=h[y]+(h[y+1]<<8);C=C+P&65535;let L=w*t+y;i[L]=h[y]=C&255,i[L+1]=h[y+1]=C>>>8}else if(g===2){let y=b,P=o[y*d+M]+(o[(y+1)*d+M]<<8)+(o[(y+2)*d+M]<<16)+(o[(y+3)*d+M]<<24),C=h[y]+(h[y+1]<<8)+(h[y+2]<<16)+(h[y+3]<<24),L=f[b>>>2]>>>4;C=C^(P>>>L|P<<32-L);let F=w*t+y;i[F]=h[y]=C&255,i[F+1]=h[y+1]=C>>>8&255,i[F+2]=h[y+2]=C>>>16&255,i[F+3]=h[y+3]=C>>>24}}}}let v=Math.max(l,r===0?32:24);if(an(u==n.length-v),s==="OCTAHEDRAL"){an(t===4||t===8);let _=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4),d=t===4?127:32767;for(let p=0;p<e*4;p+=4){let x=_[p+0],A=_[p+1],M=_[p+2];x/=M,A/=M;let w=1-Math.abs(x)-Math.abs(A),b=Math.max(-w,0);x-=x>=0?b:-b,A-=A>=0?b:-b;let g=d/Math.sqrt(x*x+A*A+w*w);_[p+0]=Math.round(x*g),_[p+1]=Math.round(A*g),_[p+2]=Math.round(w*g)}}else if(s==="QUATERNION"){an(t===8);let _=new Int16Array(i.buffer,i.byteOffset,e*4);for(let d=0;d<e*4;d+=4){let p=_[d+3],x=p&3,A=Math.SQRT1_2/(p|3),M=_[d+0]*A,w=_[d+1]*A,b=_[d+2]*A,g=Math.sqrt(Math.max(0,1-M*M-w*w-b*b));_[d+(x+1)%4]=Math.round(M*32767),_[d+(x+2)%4]=Math.round(w*32767),_[d+(x+3)%4]=Math.round(b*32767),_[d+(x+0)%4]=Math.round(g*32767)}}else if(s==="EXPONENTIAL"){an((t&3)===0);let _=new Uint32Array(1),d=new Float32Array(_.buffer),p=new Int32Array(i.buffer,i.byteOffset,e*(t/4)),x=new Float32Array(i.buffer,i.byteOffset,e*(t/4));for(let A=0;A<e*(t/4);A++){let M=p[A],w=M>>24,b=M<<8>>8;_[0]=w+127<<23,x[A]=d[0]*b}}else if(s==="COLOR"){an(t===4||t===8);let _=(1<<t*2)-1,d=new(t===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4);for(let x=0;x<e*4;x+=4){let A=d[x+0],M=p[x+1],w=p[x+2],b=d[x+3],y=(1<<31-Math.clz32(b)+1)-1,P=A+M-w,C=A+w,L=A-M-w,F=b&y>>1;F=F<<1|F&1;let D=_/y;d[x+0]=Math.round(P*D),d[x+1]=Math.round(C*D),d[x+2]=Math.round(L*D),d[x+3]=Math.round(F*D)}}};function Fi(i,e){return i[i.offset-1-e&i.length-1]}function At(i,e){let t=i.offset;i[t]=e,i.offset=t+1&i.length-1}on.decodeIndexBuffer=(i,e,t,n)=>{an(n[0]===225),an(e%3===0),an(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let d=0;for(let p=0;;p+=7){let x=n[o++];if(d|=(x&127)<<p,x<128)return d}}let h=0,f=0,u=new Uint32Array(32),m=new Uint32Array(16);u.offset=0,m.offset=0;function v(d){return f+=ho(d)}let _=0;for(let d=0;d<r;d++){let p=n[a++],x=p>>>4,A=p&15;if(x<15){let M=Fi(u,(x<<1)+0),w=Fi(u,(x<<1)+1),b=-1;if(A===0)b=h++,At(m,b);else if(A<13)b=Fi(m,A);else if(A===13)b=--f,At(m,b);else if(A===14)b=++f,At(m,b);else if(A===15){let g=c();b=v(g),At(m,b)}At(u,w),At(u,b),At(u,b),At(u,M),s[_++]=M,s[_++]=w,s[_++]=b}else{let M=-1,w=-1,b=-1;if(A<14){let g=n[l+A],y=g>>>4,P=g&15;M=h++,y===0?w=h++:w=Fi(m,y-1),P===0?b=h++:b=Fi(m,P-1),At(m,M),y===0&&At(m,w),P===0&&At(m,b)}else{let g=n[o++];g===0&&(h=0);let y=g>>>4,P=g&15;A===14?M=h++:M=v(c()),y===0?w=h++:y===15?w=v(c()):w=Fi(m,y-1),P===0?b=h++:P===15?b=v(c()):b=Fi(m,P-1),At(m,M),(y===0||y===15)&&At(m,w),(P===0||P===15)&&At(m,b)}At(u,M),At(u,w),At(u,w),At(u,b),At(u,b),At(u,M),s[_++]=M,s[_++]=w,s[_++]=b}}};on.decodeIndexSequence=(i,e,t,n)=>{an(n[0]===209),an(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=n[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,f=ho(c>>>1);s[l]=o[h]+=f}};on.decodeGltfBuffer=(i,e,t,n,s,r)=>{let a={ATTRIBUTES:on.decodeVertexBuffer,TRIANGLES:on.decodeIndexBuffer,INDICES:on.decodeIndexSequence};an(a[s]!==void 0),a[s](i,e,t,n,r)};on.decodeGltfBufferAsync=(i,e,t,n,s)=>{let r=new Uint8Array(i*e);return on.decodeGltfBuffer(r,i,e,t,n,s),Promise.resolve(r)};var kn=i=>new O(i[0],i[2],-i[1]);var Qn=globalThis.EASTLANDS||null,wu=i=>Qn?.[i]||"./"+i;async function Y0(i){if(Qn&&Qn[i]){let t=atob(Qn[i].split(",")[1]),n=new Uint8Array(t.length);for(let s=0;s<n.length;s++)n[s]=t.charCodeAt(s);return n}let e=await fetch(wu(i));if(!e.ok)throw Error(i+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function ec(i,e=!0,t=8){let n=await new Ys().loadAsync(wu(i));return e&&(n.wrapS=n.wrapT=ss),n.minFilter=tn,n.magFilter=vt,n.anisotropy=t,n.name=i,n}async function Tu(i){let e=await Y0("etihad.stad");i(.4);let t=Su(e),s=4+new DataView(t.buffer,t.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,s)));function a(x,A,M,w){let b=new Uint8Array(x*A);return on.decodeVertexBuffer(b,x,A,t.subarray(s+M,s+M+w)),b}let o=r.indirect?a(r.indirect[0],4,...r.indirect.slice(1)):null,l=0,c=r.flood?a(r.flood[0],4,...r.flood.slice(1)):null,h=[],f=new Map;for(let[x,A,M,w,b,g]of r.meshes){let y=a(M,w,b,g),P=new Int32Array(y.buffer),C=new Uint16Array(y.buffer),L=new Float32Array(M*3),F=new Uint8Array(M*4),D=new Uint16Array(M*2);for(let X=0,B=0;X<M;X++,B+=w){let Y=B>>2;L[3*X]=P[Y]/4096,L[3*X+1]=P[Y+2]/4096,L[3*X+2]=-P[Y+1]/4096,F[4*X]=y[B+12],F[4*X+1]=y[B+13],F[4*X+2]=y[B+14],F[4*X+3]=y[B+15],w===20&&(D[2*X]=C[B/2+8],D[2*X+1]=C[B/2+9])}let z=new $t,H=f.get(M);if(!H){let X=M>65535?new Uint32Array(M*1.5):new Uint16Array(M*1.5);for(let B=0,Y=0;B<M;B+=4,Y+=6)X[Y]=B,X[Y+1]=B+1,X[Y+2]=B+2,X[Y+3]=B,X[Y+4]=B+2,X[Y+5]=B+3;H=new Lt(X,1),f.set(M,H)}z.setIndex(H),z.setAttribute("position",new Lt(L,3)),z.setAttribute("tint",new Lt(F,4,!0)),z.setAttribute("uv",new Lt(D,2,!0)),o&&(x.startsWith("Seat_L")||z.setAttribute("irradiance",new Lt(o.subarray(l,l+4*M),4,!0)),c&&!x.startsWith("Seat_L")&&z.setAttribute("spotsLight",new Lt(c.subarray(l,l+4*M),4,!0)),l+=4*M),z.computeBoundingSphere(),h.push({group:x,material:A,geometry:z})}i(.64);let u=a(r.chairs,24,...r.chairData),m=new DataView(u.buffer),v=[],_=new Map,d=new Map;for(let[x,A]of r.blocks.entries())A.i=x,A.rows=new Map,A.start=A.first,A.end=A.first+A.count,_.set(A.id,A);for(let x=0;x<r.chairs;x++){let A=x*24,M=m.getFloat32(A,!0),w=m.getFloat32(A+8,!0),b=-m.getFloat32(A+4,!0),g=m.getFloat32(A+12,!0),y=m.getUint16(A+16,!0),P=u[A+18],C=u[A+19],L=u[A+20],F=u[A+21],D={x:M,y:w,z:b,a:g,id:y,row:P,no:C,flags:L,side:F,index:x},z=_.get(y);if(!z)throw Error("Missing stand "+y);z.rows.has(P)||z.rows.set(P,[]),z.rows.get(P).push(D),v.push(D),d.set(y*1e4+P*100+C,D)}r.spots.forEach(x=>{x.eye=kn(x.pos),x.target=kn(x.look)});let p=Object.fromEntries(r.spots.map(x=>[x.id,x]));return{...r,geos:h,locations:v,spots:p,parts:_,lookup:d,instanceLight:o?.subarray(l),instanceLights:c?.subarray(l)}}var Oi=()=>new Promise(i=>requestAnimationFrame(i));var Z0=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage"],J0=`
attribute vec4 tint,irradiance,spotsLight;
varying vec4 photometric;
varying vec4 lightField;
varying vec2 st;
varying vec3 wp;
varying vec4 C;
varying vec3 objectPos;
#ifdef TAG
attribute vec4 labelRect;
#endif
void main(){
  st=uv;C=tint;lightField=irradiance;photometric=spotsLight;
  vec4 a=vec4(position,1.);
  objectPos=position;
  #ifdef USE_INSTANCING
  a=instanceMatrix*a;
  #ifdef USE_INSTANCING_COLOR
  C.rgb*=instanceColor;
  #endif
  #ifdef TAG
  st=labelRect.xy+uv*labelRect.zw;
  #endif
  #endif
  vec4 W=modelMatrix*a;
  wp=W.xyz;
  gl_Position=projectionMatrix*viewMatrix*W;
}
`,Au=`
uniform float dusk,night,clockTime,dawn,diffuseSky;
uniform sampler2D skyDay,skyGold,skyCloud;
uniform float hdr,exposure;
uniform vec3 sun;
const float PI=3.141592654;
const float INVTAU=.159154943;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
vec2 skyUV(vec3 D){return vec2(atan(D.z,D.x)*INVTAU+.5,asin(clamp(D.y,-.9999,.9999))/PI+.5);}
vec3 captureRadiance(vec3 D,float blur) {
 // Compose the sun's measured azimuth and altitude with the intended lighting rig.
 vec2 forward=normalize(sun.xz);
 float a=dot(D.xz,forward);
 float b=dot(D.xz,vec2(-forward.y,forward.x));
 float target=mix(.836527,.109728,dusk);
 float source=asin(sun.y);
 // Keep both the solar disc and the horizon fixed while moving the capture to the lighting altitude.
 float elevation=asin(clamp(D.y,-.9999,.9999));
 float low=sat(elevation/source);
 float high=sat((elevation-source)/(PI*.5-source));
 float mapped=target*low+(PI*.5-target)*mix(high,high*high,.47*dusk);
 vec2 dir=normalize(mix(vec2(.5541,.37674),vec2(.7673,.63185),dusk));
 vec2 xz=a*dir+b*vec2(-dir.y,dir.x);
 vec2 uv=vec2(atan(xz.y,xz.x)*INVTAU+.5,mapped/PI+.5);
 if(diffuseSky>.5)uv=skyUV(D);
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 dx*=exp2(blur);dy*=exp2(blur);
 vec3 img;
 if(diffuseSky>.5)img=textureGrad(skyCloud,uv,dx,dy).rgb;
 else if(dusk>.5)img=textureGrad(skyGold,uv,dx,dy).rgb;
 else img=textureGrad(skyDay,uv,dx,dy).rgb;
 vec3 skyHDR=(exp2(5.5*img)-1.)/3.;
 vec3 tint=mix(vec3(1.14,1.06,1.08),mix(vec3(1.4,.91,.60),vec3(1.25,.93,.81),dawn),dusk);
 tint=mix(tint,vec3(1.,1.,.976),diffuseSky);
 skyHDR*=tint;
 float e=sat(dot(D,sun));
 float disk=smoothstep(.999937,.999989,e);
 float shaft=pow(e,6.)*.153+pow(e,37.)*.26+pow(e,897.)*.82+disk*16.;
 vec3 sunTint=mix(vec3(1.,.972,.895),vec3(1.36,.72,.297),dusk);
 skyHDR+=sunTint*shaft*(1.-diffuseSky);
 float horizon=pow(1.-sat(D.y),7.);
 vec3 haze=mix(vec3(.6,.72,.93),vec3(.844,.539,.372),dusk);
 skyHDR=mix(skyHDR,haze,horizon*.536);
 float blue=pow(sat(1.-D.y),4.);
 vec3 ns=vec3(.0017,.0046,.0117)+vec3(.0095,.023,.054)*blue;
 ns+=min(skyHDR,vec3(1.5))*vec3(.002,.004,.008);
 return mix(skyHDR,ns,night);
}
vec3 skySample(vec3 D,float blur){return pow(max(vec3(0.),captureRadiance(D,blur)),vec3(.45455));}
vec3 compressLight(vec3 c){
  vec3 x=max(vec3(.000001),c*exp2(exposure));
  vec3 bloom=max(vec3(0.),x-.49);
  return pow(min(x,vec3(.49))+.51*(1.-exp(-bloom*1.94)),vec3(.454545));
}
`,$0=Au+`
varying vec2 st;
varying vec3 wp;
varying vec4 C;
varying vec3 objectPos;
uniform int matID;
varying vec4 photometric;
uniform float hasFlood;
uniform sampler2D photometry;
varying vec4 lightField;
uniform sampler2D pitchMap,signMap,surfaceA,surfaceN,micro,depthSun,fieldLight;
uniform vec3 boardLight;
uniform mat4 sunMatrix;
uniform float sunSize,detailLevel,closedRoof;
uniform vec3 shadeColor;
uniform vec4 finish;
uniform float seat;
uniform sampler2D localMap;
uniform samplerCube localCube;
uniform mat4 localMatrix;
uniform float nearSize,probeMix,probeMip;
uniform vec3 probeMin,probeMax,probeAt;
float wideSun(vec3 p,vec3 n){
 vec4 q=sunMatrix*vec4(p+n*.035,1.);
 vec3 coord=q.xyz*.5+.5;
 if(coord.z>=1.||coord.z<=0.||min(coord.x,coord.y)<.001||max(coord.x,coord.y)>.999)return 1.;
 float z=coord.z-.000062;
 vec2 xy=coord.xy;
 float stride=1.0/sunSize;
 float bias=min(.00045,.000075/max(.135,dot(sun,n)));
 float s=0.;
 // Small, stable contact shadows near the slab. Long penumbras soften under the roof.
 float gap=0.;float count=0.;
 for(int k=0;k<5;k++){
   float theta=float(k)*2.39996323;
   float t=texture2D(depthSun,xy+vec2(cos(theta),sin(theta))*stride*float(k)*.567).x;
   if(t<z-bias){gap+=z-t;count+=1.;}
 }
 float pen=clamp((gap/max(1.,count))*2.8*sunSize/360.,.0,3.2);
 float angle=hash(floor(p.xz*64.+p.y))*6.283;
 for(int i=0;i<12;i++){
   float a=angle+float(i)*2.39996323;
   vec2 k=vec2(cos(a),sin(a))*sqrt((float(i)+.38)/12.);
   float samp=texture2D(depthSun,xy+stride*k*(1.37+pen)).x;
   s+=smoothstep(-.00012,.000075,samp-z+bias*(1.+.2*pen));
 }
 return s/12.;
}
float sunMask(vec3 p,vec3 n){
 if(nearSize<1.||distance(cameraPosition,p)>18.)return wideSun(p,n);
 float span=24./nearSize;
 float dotNL=max(.085,dot(sun,n));
 vec3 coord=(localMatrix*vec4(p+n*span*.78,1.)).xyz*.5+.5;
 float edge=2.*max(abs(coord.x-.5),abs(coord.y-.5));
 if(edge>=.995||coord.z<.002||coord.z>.998)return wideSun(p,n);
 float bias=(.0015+span*min(1.9,.53/dotNL))/209.;
 float z=coord.z-bias;
 float block=texture2D(localMap,coord.xy).r;
 // Near penumbra from the angular radius of the sun. Use the wide map under the high roof.
 float gap=max(0.,(z-block)*209.);
 if(gap>10.)return wideSun(p,n);
 float radius=clamp(.88+gap*.00465/span,.88,3.45);
 float s=0.;
 float angle=hash(floor(p.xz*171.+p.y*69.))*6.283;
 for(int j=0;j<14;j++){
   float a=angle+float(j)*2.39996323;
   float r=sqrt((float(j)+.21)/14.);
   vec2 off=vec2(cos(a),sin(a))*r*radius;
   float test=texture2D(localMap,coord.xy+off/nearSize).r;
   float f=(test-z)*209.+.32*span*r*(radius-1.);
   s+=smoothstep(-.003,.002,f);
 }
 s/=14.;
 if(edge>.809||gap>6.)s=mix(s,wideSun(p,n),max(smoothstep(.809,.995,edge),smoothstep(6.,10.,gap)));
 return s;
}
vec2 projection(vec3 n,vec3 p){
 vec3 a=abs(n);
 return a.y>max(a.x,a.z)?p.xz:(a.x>a.z?p.zy:p.xy);
}
float grit(vec2 p){return texture2D(micro,p).r-.56;}
vec3 bump(vec3 n,vec2 uv,float scale){
 vec3 nor=texture2D(surfaceN,uv).rgb*2.-1.;
 vec3 du=abs(n.y)>max(abs(n.x),abs(n.z))?vec3(1,0,0):(abs(n.x)>abs(n.z)?vec3(0,0,1):vec3(1,0,0));
 vec3 dv=abs(n.y)>max(abs(n.x),abs(n.z))?vec3(0,0,1):vec3(0,1,0);
 return normalize(n+(du*nor.x+dv*nor.y)*scale);
}
vec3 hue(vec3 a,float v){return mix(vec3(dot(a,vec3(.25,.66,.09))),a,v);}
void main(){
 vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
 vec3 view=cameraPosition-wp;
 float dist=length(view);
 view/=max(.001,dist);
 vec3 base=C.rgb;
 float rough=finish.x,metal=finish.y,alpha=finish.z,glow=finish.w;
 float ao=C.a;
 vec2 xy=projection(n,wp);
 float close=1.-smoothstep(22.,92.,dist);
 bool outside=length(wp.xz*vec2(.0112,.009))>1.;
 float radial=max(abs(wp.x)*.023,abs(wp.z)*.01595);
 float fascia=max(0.,1.-smoothstep(.86,1.43,radial));
 float cover=closedRoof*(1.-smoothstep(34.,42.,wp.y))*smoothstep(.58,1.37,radial);
 if(matID==12){
   vec3 grass=texture2D(pitchMap,st).rgb; 
   float v=grit(wp.xz*.74);
   float small=grit(wp.xz*.258)+grit(wp.xz*3.38)*.7;
   float weather=texture2D(micro,wp.xz*.008).r;
   base=grass*vec3(.971,.851,1.0)*(1.+v*.54+small*.31+(weather-.57)*.062);
   float sheen=1.-.06*abs(view.y)+.035*dot(view,sun);
   base*=sheen;
   if(close>.003){
     vec2 patchUV=wp.xz*1.23;
     vec3 lawn=texture2D(surfaceA,patchUV).rgb;
     float f=dot(lawn-vec3(.268,.359,.160),vec3(.57,1.53,.24));
     vec3 fibres=texture2D(surfaceN,patchUV).rgb*2.-1.;
     base*=1.+f*close*.93;
     n=normalize(n+vec3(fibres.x,.0,fibres.y)*(.47*close));
   }
   ao*=1.-.14*smoothstep(.86,1.,radial);
 }else if(matID==35){
    vec3 ground=texture2D(surfaceA,st).rgb;
    base=ground*(1.+.396*grit(xy*.211)+.15*grit(xy*1.74));
    if(length(wp.xz)<230.){
      float factor=smoothstep(.417,.68,ground.b)*smoothstep(.545,.68,ground.r);
      base*=mix(vec3(1.),.46+texture2D(surfaceN,xy*.21).rgb*.82,factor);
    }
 }else if(matID==36){
    vec2 fp=xy*vec2(.286,.357)+.082;
    float u=fract(fp.x),v=fract(fp.y);
    float w=smoothstep(.23,.26,u)*(1.-smoothstep(.75,.79,u))*smoothstep(.27,.31,v)*(1.-smoothstep(.77,.82,v));
    float a=hash(floor(fp));
    base=mix(base*(.93+.17*a),vec3(.196,.219,.25)*(.71+a*.75),w*step(abs(n.y),.3));
    base+=vec3(.523,.28,.041)*w*(night+dusk*.49)*step(.84,a);
 }else if(matID>=19&&matID<=22||matID==28||matID==29){
   vec4 decal=texture2D(signMap,st);
   if(decal.a<.405)discard;
   base=decal.rgb*C.rgb;
   if(matID==19||matID==20){
      vec2 m=st*vec2(3141.,4189.);
      float x=1.-smoothstep(.13,.56,max(fwidth(m.x),fwidth(m.y)));
      base*=1.-x*.3*(1.-smoothstep(.12,.285,min(fract(m.x),fract(m.y))));
   }
 }else if(matID==38){
   vec2 brickSpace=xy/vec2(.23,.075);
   brickSpace.x+=.5*mod(floor(brickSpace.y),2.);
   vec2 point=abs(fract(brickSpace)-.5);
   float bedding=max(point.x/.476,point.y/.442);
   float c=hash(floor(brickSpace));
   vec2 d=max(fwidth(brickSpace),vec2(.001));
   float sharp=1.-smoothstep(.48,1.2,d.y);
   vec3 gritColor=texture2D(surfaceA,xy*vec2(.43478,.44444)).rgb;
   vec3 body=base*(.81+.34*c+grit(xy*1.23)*.333);
   body=mix(body,gritColor,.33);
   vec3 mortar=vec3(.69,.608,.524)*(.88+.16*grit(xy*.55));
   base=mix(body,mortar,smoothstep(.935,1.011,bedding)*sharp*.71);
   float slope=(smoothstep(.805,.99,bedding)-smoothstep(1.,1.27,bedding))*sharp;
   if(close>.002){
     vec3 u=abs(n.x)>abs(n.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
     n=normalize(n+mix(vec3(0.,sign(fract(brickSpace.y)-.5),0.),u*sign(fract(brickSpace.x)-.5),step(point.y,point.x))*.44*slope);
   }
 }else if(matID==30){
   float ring=sin(xy.y*419.32+grit(xy*.12)*19.);
   base*=1.+ring*.071*(1.-smoothstep(.001,.012,fwidth(xy.y)))+grit(xy*vec2(.37,4.1))*.32;
 }else if(matID==8||matID==9||matID==1||matID==2||matID==7||matID==23||matID==24||matID==26||matID==30){
   float sz=matID==9?.29:(matID==8?.47:(matID==23?.223:(matID==24?.497:.53)));
   vec2 tc=xy*sz;
   vec3 surf=texture2D(surfaceA,tc).rgb;
   if(matID==23||matID==24||matID==30){
      base*=surf*1.17;
   }else{
      float concrete=float(matID==8||matID==9);
      float strength=mix(.31,.76,concrete);
      base*=max(vec3(.47),vec3(1.)+(surf-vec3(.684))*strength);
      rough=clamp(rough+(.72-surf.g)*.41,.06,1.);
      if(close>.001)n=bump(n,tc,.54*close);
   }
   float gr=grit(xy*2.7);
   base*=1.+gr*(matID==1?.088:.18);
   if(matID==2||matID==7){
     float strip=abs(wp.x)*1.25>abs(wp.z)?wp.z:wp.x;
     float t=strip*(matID==7?5.1:2.5);
     float q=1.-smoothstep(.028,.04,abs(fract(t)-.5));
     base*=1.-.112*q*(1.-smoothstep(.22,.9,fwidth(t)));
   }
 }else if(matID==10||matID==11||matID==31||matID==32){
   float v=grit(xy*4.75);
   base*=1.+v*(matID==10?.28:.145);
   rough+=v*.18;
 }else if(matID==3){
   float dust=grit(xy*6.61);
   base*=1.+.067*close*dust;
   rough+=dust*.105;
   // Concave moulded chair backs, satin edges and lowered indirect light at the hinge.
   float rim=smoothstep(.16,.219,abs(objectPos.x));
   n=normalize(n+vec3(sin(objectPos.x*3.3),.16*pow(sat(objectPos.y/.88),4.),0.)*close*.18);
   base*=1.+.045*rim;
 }else if(matID==6){
   base*=.972+.028*sin(12.*(xy.x+xy.y));
 }
 float lit=night>.999||diffuseSky>.5||dot(n,sun)<-.03?0.:sunMask(wp,n);
 vec2 lawnUV=vec2(.5+wp.x/82.,.5-wp.z/121.);
 vec4 season=vec4(.56);
 bool lawn=matID==12||matID==13||(wp.y<.032&&abs(wp.x)<40.99&&abs(wp.z)<60.48);
 if(lawn){
   season=texture2D(fieldLight,lawnUV);
   float visibility=mix(season.r,mix(season.g,season.b,dawn),dusk);
   lit=mix(lit,visibility*(1.-night)*(1.-diffuseSky),closedRoof);
 }
 float direct=sat(dot(n,sun));
 float hemi=sat(.49+.51*n.y);
 float tunnel=(1.-smoothstep(1.88,2.48,abs(wp.z)))*(1.-smoothstep(2.94,3.81,wp.y))*smoothstep(39.2,45.,-wp.x);
 float skyAccess=1.-.52*cover;
 float topCover=smoothstep(17.,34.,wp.y)*float(radial>1.15);
 skyAccess*=1.-closedRoof*.24*topCover;
 if(outside&&wp.y<12.&&radial>2.4)skyAccess=mix(skyAccess,1.,.7);
 skyAccess*=1.-.63*tunnel;
 // Skylight stays cool in the shade. The grass returns green light to the soffit.
 vec3 indirect=mix(vec3(.192,.228,.27),vec3(.474,.582,.743),hemi);
 indirect=mix(indirect,vec3(.29,.324,.445)*(.78+.4*hemi),dusk);
 indirect+=vec3(.048,.085,.036)*sat(-n.y)*fascia;
 vec3 incident=indirect*skyAccess+lit*(.04+.96*direct)*mix(vec3(1.15,1.04,.875),vec3(2.42,1.345,.62),dusk);
 vec4 bake=lightField;
 bool realBake=bake.r>0.003;
 float ambientOcc=realBake?bake.r:1.;
 if(realBake){
   float skyFraction=clamp(bake.g/max(.33,.48+.42*n.y),.0,1.);
   float access=mix(.104+.88*pow(skyFraction,.69),1.,1.-closedRoof);
   float cavity=mix(.26,1.,smoothstep(.03,.9,ambientOcc));
   float terrain=smoothstep(.87,1.16,radial)*(1.-smoothstep(1.75,2.95,radial));
   float depth=1.-skyFraction;
   // Blue light reflected between seats, warm daylight on the concrete and green pitch bounce.
   vec3 returnLight=mix(vec3(.062,.076,.085),vec3(.044,.071,.115),terrain);
   returnLight*=.77+.35*hemi;
   float daylight=mix(bake.b,bake.a,dusk)*(1.-.84*diffuseSky);
   vec3 reflected=mix(vec3(.92,.96,.84),vec3(1.27,.64,.28),dusk)*daylight*.33;
   reflected+=vec3(.018,.052,.014)*sat(-n.y)*fascia;
   vec3 newIndirect=(indirect*access+returnLight*depth+reflected)*cavity;
   incident+=newIndirect-indirect*skyAccess;
   ao*=mix(.51,1.,sqrt(max(.0,ambientOcc)));
 }
 if(seat>.5){
   float foot=pow(sat(objectPos.y*1.38),.68);
   ao*=.48+.52*foot;
   incident+=vec3(.035,.061,.12)*foot*(.44+.56*bake.g)*ambientOcc;
   if(matID==3){
     float crown=smoothstep(.72,.85,objectPos.y);
     float flex=1.-smoothstep(.019,.043,abs(objectPos.y-.625));
     float crestGlint=smoothstep(.734,.846,objectPos.y)*pow(max(0.,1.-5.*abs(objectPos.x)),.6);
     ao*=1.-.22*flex;
     base*=1.+.12*crown+.055*crestGlint;
   }
 }
 incident*=mix(vec3(1.),vec3(1.62,1.58,1.44),diffuseSky);
 if(matID==12){
   float skyFace=mix(.91,season.a,closedRoof);
   vec3 turfSky=mix(vec3(.33,.382,.476),vec3(.298,.303,.394),dusk);
   vec3 turfSun=mix(vec3(1.59,1.326,1.055),vec3(3.31,1.733,.676),dusk);
   float orientation=smoothstep(-.038,.038,sin(3.141593*(wp.x+34.)/5.6666667))-.5;
   float reel=sat(1.-view.y)*orientation*dot(view,vec3(0.,0.,1.));
   float coat=1.+reel*.15+.068*sat(dot(-view,sun));
   incident=turfSky*(skyFace*1.03+.056)*(1.+1.524*diffuseSky)+lit*direct*turfSun*coat;
   float skyCut=1.-smoothstep(.71,1.34,radial);
   incident*=.876+.124*skyCut;
   float striation=sin((wp.x+wp.z*.0023)*13.5+2.*grit(wp.xz*.27));
   base*=mix(vec3(1.133,1.058,.912),vec3(.964,1.021,.948),diffuseSky)*(1.+.019*striation*(1.-smoothstep(.1,.38,fwidth(wp.x))));
 }
 vec3 inward=normalize(vec3(-wp.x,.35,-wp.z)+vec3(.01,.02,.01));
 vec3 flood=normalize(inward+vec3(.0,1.78,.0));
 float matchLight=(.107+.96*sat(dot(n,flood))+.26*sat(dot(n,normalize(-inward+vec3(.0,1.4,.0)))));
 matchLight*=mix(1.,.79,cover);
 matchLight+=pow(max(0.,1.-radial),2.)*.255;
 float campus=smoothstep(1.43,2.22,radial)*smoothstep(.45,.99,length(wp.xz*vec2(.0101,.0081)));
 float apron=length(wp.xz*vec2(.0102,.0082));
 float lampWash=.082+.031*max(n.y,0.);
 float radius=abs(apron-1.111);
 float phi=atan(wp.x,wp.z)*7.639437;
 float lampU=abs(fract(phi)-.5);
 lampWash+=.717*exp(-sq(radius*10.81)-sq(lampU*2.69))*sat((20.-wp.y)*.074)*step(.89,apron);
 float northArea=(1.-smoothstep(16.9,20.74,abs(wp.x)))*smoothstep(121.,130.,-wp.z)*(1.-smoothstep(185.,201.,-wp.z));
 float bays=length(vec2(abs(wp.x)-13.3,(fract((-wp.z-124.)/8.247)-.5)*8.247));
 lampWash+=northArea*(.19+.86*exp(-bays*bays*.053))*(1.-smoothstep(16.,26.,wp.y));
 float hotFront=1.-smoothstep(9.2,20.7,abs(wp.z));
 lampWash+=hotFront*.51*exp(-sq((abs(wp.x)-100.)*.073))*(1.-smoothstep(13.,23.,wp.y));
 vec3 evening=mix(vec3(.995,1.019,1.077)*matchLight,vec3(.64,.805,1.244)*lampWash,campus);
 if(wp.y>34.)evening*=.42;
 if(realBake)evening*=mix(.21,1.12,ambientOcc)*(.53+.47*smoothstep(.015,.247,bake.g));
 if(hasFlood>.5){
    vec4 power=photometric*photometric;
    vec3 emit=power.b*vec3(1.34,1.83,2.67)+power.a*vec3(2.3,1.42,.608);
    // Cooler direct illuminance from the aiming banks, plus a broad green return below the roof.
    vec3 directLamp=vec3(.947,1.,1.082)*power.r*1.521;
    vec3 reflected=vec3(.203,.321,.145)*power.g;
    float localWeight=.65+.35*sat(ambientOcc);
    vec3 local=vec3(.037,.059,.103)*ambientOcc+emit*localWeight;
    vec3 match=directLamp+reflected+vec3(.039,.054,.096)*(.32+.68*ambientOcc);
    if(matID==3)match*=1.21;
    if(matID==7)match+=vec3(.024,.039,.058);
    match*=mix(1.,.60+.72*sat(dot(n,flood)),seat);
    float x=smoothstep(.94,1.085,apron)*smoothstep(1.42,1.97,radial);
    evening=mix(match,evening*.56+local*.64,x)+emit*(1.-.34*x);
    if(lawn){
      float intensity=texture2D(photometry,lawnUV).r;
      evening=vec3(.97,.999,1.044)*(.139+1.33*intensity)*(.91+.09*hemi);
    }else if(matID==14||matID==4||matID==13){
      evening+=vec3(.448,.55,.692);
    }
    // Floodlights begin to contribute as daylight drops. Shelter and lamp orientation are baked.
    incident+=emit*(.117+.487*dusk)+dusk*(directLamp*.221+reflected*.31)*(1.-x);
    if(lawn)incident+=dusk*vec3(.059,.081,.119);
 }else{
    evening+=vec3(.024,.047,.076);
    if(matID==7)evening=vec3(.094,.164,.264);
 }
 incident=mix(incident,evening,night);
 incident+=tunnel*vec3(.545,.655,.958);
 // Low-level colour from the active perimeter and mid-tier ribbon.
 if(abs(wp.x)<76.&&abs(wp.z)<95.){
    float f=abs(abs(wp.x)-40.76+2.78*sq(wp.z*.0186))+.066*max(0.,abs(wp.z)-51.);
    float g=abs(abs(wp.z)-61.15+1.95*sq(wp.x/34.45))+.21*max(0.,abs(wp.x)-34.);
    float splash=exp(-min(f,g)*.98-abs(wp.y-.48)*.911)*step(.01,wp.x+39.+step(16.5,abs(wp.z))*30.);
    incident+=pow(boardLight,vec3(1.6))*(.33+.54*night+.20*dusk)*splash;
    incident+=vec3(.023,.075,.127)*exp(-sq(wp.y-8.56)*.125)*(.41+night+dusk*.22)*smoothstep(1.19,1.54,radial);
 }
 incident+=northArea*(1.-smoothstep(12.,21.,wp.y))*(night+.48*dusk)*vec3(.227,.148,.076);
 float NoV=sat(dot(n,view));
 float fres=pow(1.-NoV,4.);
 float smoothness=1.-rough;
 vec3 h=normalize(view+sun);
 float gloss=pow(sat(dot(n,h)),max(5.,195.*smoothness*smoothness))*step(.05,direct);
 vec3 linearColor=pow(max(base,vec3(.0001)),vec3(2.18));
 linearColor*=incident*pow(ao,1.52);
 linearColor+=mix(vec3(1.07,1.05,.94),vec3(1.55,.84,.43),dusk)*(.45+metal)*lit*gloss*(1.-night)*smoothness*.86;
 if(metal>.05||matID==4||matID==5||matID==3){
   vec3 R=reflect(-view,n);vec3 env=skySample(R,5.*rough);
   if(R.y<0.)env=mix(vec3(.071,.129,.182),env,.26);
   env*=mix(1.-.52*cover,.297+.703*sqrt(bake.g),float(realBake));
   if(realBake)env*=.53+.47*bake.r;
   vec3 ref=pow(max(env,vec3(0)),vec3(2.16));
   bool windowMat=matID==4||matID==5||matID==37;
   float blendProbe=0.;
   if(probeMix>.5){
      // Intersect the reflected ray with the capture volume before sampling its radiance.
      vec3 reach=probeMax-probeMin;
      vec3 anchor=clamp(wp,probeMin+.034,probeMax-.034);
      vec3 delta=(mix(probeMin,probeMax,step(vec3(0.),R))-anchor)/(R+vec3(1.e-7));
      vec3 hit=anchor+R*min(delta.x,min(delta.y,delta.z));
      vec3 dir=normalize(hit-probeAt);
      vec3 fringe=(anchor-wp)/max(vec3(1.4),reach*.176);
      blendProbe=1.-smoothstep(.011,1.,length(fringe));
      float blur=clamp((rough*.92+rough*rough*.17)*probeMip+mix(.45,-.26,close),.03,probeMip-1.);
      vec3 rad=textureLod(localCube,dir,blur).rgb;
      vec3 mantissa=min(rad,vec3(windowMat?4.11:1.92));
      ref=mix(ref,mantissa*(.58+.42*ambientOcc),blendProbe*(windowMat?.966:.85));
   }
   float w=windowMat?(matID==4?.58:matID==37?.365:.324):mix(.041,.305,metal);
   float fresnel=min(.963,(w+(1.-w)*fres)*smoothness);
   if(matID==3)fresnel*=.57;
   if(matID==4||matID==5||matID==37){
      ref*=vec3(.876,.961,1.03);
      linearColor*=.84;
   }
   linearColor=mix(linearColor,ref,fresnel);
   if(matID==3){
      float glint=pow(sat(dot(R,normalize(vec3(-wp.x,54.-wp.y,-wp.z)))),12.);
      glint+=pow(sat(dot(R,normalize(vec3(-wp.x,14.-wp.y,-wp.z)))),18.)*.35;
      float gleam=.11*glint*(.29+.71*close);
      linearColor+=gleam*vec3(.58,.77,1.)*ambientOcc*(.62+bake.g)*ao;
   }
   if(matID==5||matID==37){
     // View-dependent interior depth. Altitude reveals the lintel, sill, and the rear curtains.
     vec3 u=abs(n.x)>abs(n.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);
     bool hospitality=matID==37;
     vec2 worldgrid=vec2(dot(wp,u)*.337,wp.y*.319);
     vec2 uv= hospitality?st:fract(worldgrid);
     vec2 cell= hospitality?floor(vec2(C.r,C.b)*255.+wp.y*.035):floor(worldgrid);
     float occ=hash(cell+vec2(17.7,.645));
     float on=smoothstep(.51,.61,occ);
     float cooler=hash(cell*1.517);
     vec2 depth=uv-.216*vec2(dot(view,u),view.y)/max(.262,dot(n,view));
     float curtainLeft=.11+.387*hash(cell.yx+.641);
     float curtainRight=1.-.192*hash(cell.xy-.941);
     float curtain=1.-smoothstep(curtainLeft-.017,curtainLeft,uv.x)+smoothstep(curtainRight-.05,curtainRight,uv.x);
     curtain*=step(.365,cooler);
     float fold=sin(uv.x*94.8+3.*uv.y);
     float dim=.95+.12*fold*(1.-smoothstep(.009,.056,fwidth(uv.x)));
     vec2 depths=abs(depth-.5);
     float internal=(1.-smoothstep(.451,.464,max(depths.x,depths.y)));
     float lampTop=(1.-smoothstep(.024,.032,abs(depth.y-.821)))*(1.-smoothstep(.211,.255,depths.x));
     float roof=1.-smoothstep(.897,.933,uv.y);
     vec3 room=mix(vec3(.215,.133,.083),vec3(.129,.105,.088),cooler);
     vec3 warmLight=mix(vec3(1.,.631,.3),vec3(1.,.873,.689),cooler);
     vec3 light=room*(.14+.78*internal)+warmLight*lampTop*.99;
     light=mix(light,warmLight*dim*.273,sat(curtain));
     light*=on*(.027+.482*dusk+1.06*night)*roof;
     float midring=(1.-smoothstep(83.,107.,length(wp.xz)))*smoothstep(18.5,24.,wp.y);
     light*=hospitality?1.:.48*(1.-.954*midring);
     if(matID==5&&wp.y>19.&&apron<1.04)light*=.065;
     float oldGlow=hospitality?.26:.102;
     linearColor+=light*(1.-.69*fres)+vec3(.007,.013,.018);
     linearColor+=vec3(.141,.15,.162)*curtain*dim*(1.-night)*oldGlow*(.22+ambientOcc);
   }
 }
 if(matID==6){
   linearColor=mix(vec3(1.07,1.12,1.18),vec3(.30,.418,.625),night);
   alpha=.65;
 }
 if(matID==4)alpha=mix(.189,.681,fres);
 if(glow>0.){
   vec3 unlit=pow(max(base,vec3(.0001)),vec3(2.2));
   linearColor=mix(linearColor,unlit*glow*(1.+night*.29),sat(glow+.13));
 }
 if(matID==14||matID==13)linearColor+=vec3(.066,.067,.062);
 if(matID==12)linearColor*=mix(vec3(.95,1.,.989),vec3(.568,.876,1.153),night);
 if(matID==15)linearColor*=.73+2.27*dusk+9.23*night;
 if(matID==17||matID==18)linearColor*=.86+.55*dusk+1.75*night;
 if(matID==19)linearColor*=.93;
 if(matID==19||matID==20)linearColor*=1.095+.171*night+.165*dusk;
 float fog=1.-exp(-max(0.,dist-26.)*(.000037+.000112*dusk+.000115*night));
 fog=max(fog,smoothstep(180.,990.,dist)*.80);
 float shine=pow(sat(dot(-view,sun)),6.);
 vec3 haze=mix(vec3(.57,.684,.80),vec3(.73,.596,.483)+vec3(1.26,.68,.308)*shine,dusk);
 haze=mix(haze,vec3(.031,.064,.119),night);
 linearColor=mix(linearColor,haze,fog);
 linearColor*=mix(vec3(.99,1.01,1.046),vec3(1.043,.988,.943),dusk);
 if(matID==7&&wp.y>27.)linearColor*=.68;
 if(matID==36&&night>.5){vec2 fp=xy*vec2(.286,.357)+.082;
    vec2 f=abs(fract(fp)-vec2(.48,.55));float w=1.-smoothstep(.203,.237,max(f.x,f.y));
    linearColor+=vec3(.61,.315,.088)*w*step(.786,hash(floor(fp)));}
 linearColor=max(linearColor,vec3(.00001));
 if(hdr>.5){gl_FragColor=vec4(min(linearColor,vec3(27.)),alpha);return;}
 vec3 rgb=compressLight(linearColor);
 rgb=hue(rgb,1.016-.053*dusk);
 rgb+=vec3(hash(gl_FragCoord.xy)-.5)/292.;
 gl_FragColor=vec4(rgb,alpha);
}
`,K0={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.286],glass:[.091,.285,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.71,0,1,.17],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72]},Se=i=>({value:i});function Eu(i,e){let t={};return n=>{if(t[n])return t[n];let s=Z0.indexOf(n);if(s<0)throw Error("unknown surface "+n);let[r=.7,a=0,o=1,l=0]=K0[n],c={grass:"turf",terrain:"terrain",urban:"wall",clinker:"brick",metal:"steel",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"paving",brick:"brick"}[n]||"stone",h=new ut({name:n,vertexShader:J0,fragmentShader:$0,side:pt,transparent:o<1,depthWrite:o>=1,forceSinglePass:!0,defines:n==="number"?{TAG:1}:{},uniforms:{...i,matID:Se(s),finish:Se(new Qe(r,a,o,l)),surfaceA:e[c],surfaceN:n==="terrain"?e.paving:e[c+"N"]||e.stoneN,seat:Se(n==="shell"?1:0)}});return h.defaultAttributeValues.irradiance=[0,0,0,0],h.defaultAttributeValues.spotsLight=[0,0,0,0],h.defaultAttributeValues.uv=[0,0],t[n]=h,h}}function Cu(i){let e=new ut({uniforms:i,side:Ft,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:Au+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new yt(new Xs(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var j0=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,Q0=`
uniform vec4 screenArea,crestArea,goArea,content;
uniform float hdr,exposure,night,dusk,showFeed;
uniform sampler2D atlas,feed,partners;
varying vec2 st;
varying vec3 wp;
vec4 sampleTile(vec4 t,vec2 uv){
 return texture2D(atlas,t.xy+t.zw*clamp(uv,.004,.996));
}
void main(){
 vec2 uv=clamp(st,.0,1.);
 float id=content.x,age=content.w;
 float t=id*8.5+age;
 vec3 original=sampleTile(screenArea,uv).rgb;
 // A small sweep running over the blue presentation slate.
 original+=vec3(.094,.091,.053)*(1.-smoothstep(.041,.166,abs(uv.x+.2*uv.y-fract(t*.181)*2.+.26)));
 float bar=.182;
 vec2 frame=vec2((uv.x-bar)/(1.-bar),uv.y);
 vec3 image=texture2D(feed,clamp(frame,0.,1.)).rgb;
 vec3 left=mix(vec3(.034,.097,.19),vec3(.046,.186,.369),uv.y);
 vec2 co=(uv-vec2(bar*.5,.664))/vec2(.153,.299)+.5;
 vec4 badge=sampleTile(crestArea,co);
 left=mix(left,badge.rgb,badge.a*step(max(abs(co.x-.5),abs(co.y-.5)),.5));
 if(uv.y<.428&&uv.y>.26){
   vec2 go=vec2(uv.x/bar,(uv.y-.26)/.168);
   left=sampleTile(goArea,go).rgb;
 }
 float marker=1.-smoothstep(.001,.008,abs(uv.x-bar));
 vec3 live=mix(left,image,step(bar,uv.x))+vec3(.34,.62,.87)*marker;
 if(uv.y<.121&&uv.x>bar){
   vec2 p=vec2(fract(frame.x*1.56-age*.227),1.-(id+1.-min(.993,.005+8.16*uv.y))/16.);
   vec2 raw=vec2(frame.x*1.56,uv.y*.51);
   live=textureGrad(partners,p,dFdx(raw),dFdy(raw)).rgb;
 }
 float transition=mod(id,4.)<.1?smoothstep(1.22,2.31,age):mod(id,4.)>2.9?1.-smoothstep(7.34,8.5,age):1.;
 float cover=smoothstep(uv.x*.56,uv.x*.56+.44,transition);
 vec3 rgb=mix(original,live,showFeed*cover);
 // At full magnification the roughly 6 mm face resolves into light-emitting packages.
 vec2 led=uv*vec2(2496.,1276.);
 float size=max(fwidth(led.x),fwidth(led.y));
 float dotField=1.-smoothstep(.264,.481,length(fract(led)-.5));
 rgb*=mix(.41+dotField*1.12,1.,smoothstep(.184,1.31,size));
 float reflectance=1.-abs(dot(normalize(cameraPosition-wp),normalize(cross(dFdx(wp),dFdy(wp)))));
 rgb*=1.-reflectance*.226;
 vec3 source=pow(max(rgb,.0001),vec3(2.2))*(1.17+.24*dusk+.42*night);
 gl_FragColor=vec4(hdr>.5?source:rgb*exp2(exposure*.45455),1.);
}
`,uo=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,o,l]=e.data.print[s];return Se(new Qe(r,1-a-l,o,l))},n=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:n.signMap,partners:n.panelMap,feed:Se(null),showFeed:Se(0),hdr:n.hdr,exposure:n.exposure,night:n.night,dusk:n.dusk,content:e.boards.rings[0].content},this.material=new ut({uniforms:this.form,name:"Corner video wall",vertexShader:j0,fragmentShader:Q0,side:pt}),this.camera=new Nt(36,1.6,.31,1096),this.targets=[new O(52.66,23.36,-78.62),new O(-52.66,23.36,-78.62),new O(52.66,23.36,78.62)],this.center=new O}update(){let e=this.w,t=e.camera,n=this.form,{renderer:s,scene:r,quality:a,compact:o}=e,l=a==="high",c=a==="low"||o&&!l,h=t.position,f=n.content.value.x,u=n.content.value.w,m=f*8.5+u,v=t.projectionMatrix.elements[5]*e.canvas.height,_=0;for(let y of this.targets){let P=this.center.copy(y).project(t),C=7.98/Math.max(.31,y.distanceTo(h));Math.abs(P.x)>1+C||Math.abs(P.y)>1+C||P.z>1||P.z<-1||(_=Math.max(_,v*C))}if(n.showFeed.value=+(this.active&&!!this.target),!this.active||_<12||h.y>74||e.inMotion||f%4===0&&u<1.21)return;let d=l?960:c?320:640,p=[f,e.timeOfDay,e.roof,d,e.boards.layoutMode.value].join("/");if(p===this.key&&Math.abs(this.last-m)<(c?1.08:_>324?.11:_>128?.2:.43))return;this.target?.width!==d&&(this.target?.dispose(),this.target=new _t(d,d*.625,{generateMipmaps:!0,minFilter:tn,magFilter:vt}));let x=this.camera,A=f%4,M=u/8.5;A===0&&(x.position.set(-68.7,30.95,0),x.lookAt(6,3,-11+M*16),x.fov=33),A===1&&(x.position.set(-3.65,20.23,91.02),x.lookAt(3-9*M,7,0),x.fov=41-M*9),A===2&&(x.position.set(34.12,1.87,-49.3),x.lookAt(-12.6,6,7+M*16.1),x.fov=46),A===3&&(x.position.set(-43+M*24,3.68,57.5),x.lookAt(5,6,-3),x.fov=37+M*7),x.updateProjectionMatrix(),x.updateMatrixWorld();let w=s.getRenderTarget(),b=n.hdr.value,g=r.children.filter(y=>y.visible&&(y.material===this.material||y.userData?.outside||e.ext.includes(y)&&y.userData.group!=="Cladding"||e.woodland.nodes.includes(y)||e.grass.levels.some(P=>P.o===y)));for(let y of g)y.visible=!1;try{n.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,x)}finally{s.setRenderTarget(w),n.hdr.value=b;for(let y of g)y.visible=!0}n.feed.value=this.target.texture,n.showFeed.value=1,this.last=m,this.key=p,this.takes++}};function Ru(){return{localMap:Se(null),localMatrix:Se(new it),nearSize:Se(0),localCube:Se(null),probeAt:Se(new O),probeMin:Se(new O),probeMax:Se(new O),probeMix:Se(0),probeMip:Se(7)}}var ev={field:[[0,5.85,0],[-53,-.24,-76],[53,32,76]],lowerWest:[[-37.2,2.67,0],[-44.4,-.04,-54],[43,27,54]],club:[[-50.2,1.57,0],[-59.4,-.06,-2.21],[-40.2,3.07,2.21]],arcade:[[0,9.29,-157.2],[-17.91,5.07,-196],[17.91,21.56,-126.4]],hotel:[[2,18.3,-209.3],[-85,4.62,-286],[85,72,-184.01]],gate:[[-124,10.3,0],[-225,4.82,-82],[-94.3,69,82]],east:[[127,12.9,0],[94.3,4.82,-82],[226,69,82]],south:[[0,10.36,143.7],[-104,5.01,110.5],[104,67,225]]};function tv(i){return i.y<4.5&&i.x<-43.52&&i.x>-61&&Math.abs(i.z)<3.4?"club":i.z<-122&&i.y<26&&Math.abs(i.x)<19.5&&i.z>-193?"arcade":i.z<-128?"hotel":i.z>116?"south":i.x<-96?"gate":i.x>96?"east":i.y<12.21&&i.x<-18&&Math.abs(i.z)<50?"lowerWest":"field"}var fo=class{constructor(e){this.world=e,this.cam=new Dn(-12,12,12,-12,.5,209.5),this.center=new O(1e4,1e4,1e4),this.depthMat=new Ln({side:pt}),this.depthMat.colorWrite=!1,this.invalidate()}invalidate(){this.region=null,this.center.setScalar(1e4);let e=this.world.uniforms;e.nearSize.value=0,e.probeMix.value=0}update(e){let{uniforms:t,compact:n,quality:s,inMotion:r,timeOfDay:a,roof:o}=this.world,l=s==="high";if(s==="low"||n&&!l){t.nearSize.value=0,t.probeMix.value=0;return}a==="cloud"||a==="night"||e.y>60||e.lengthSq()>84e3?t.nearSize.value=0:this.center.distanceToSquared(e)>14.44&&!r?this.renderDepth(e,l?3072:2048):this.center.distanceToSquared(e)>162?t.nearSize.value=0:this.near&&(t.nearSize.value=this.near.width);let c=tv(e);this.region!==c?(t.probeMix.value=0,r||this.capture(c,l?256:128)):t.probeMix.value=1}renderDepth(e,t){let{renderer:n,scene:s,uniforms:r,woodland:a,roof:o,masts:l}=this.world,c=this.cam;if(this.near?.width!==t){this.near?.dispose();let d=new Zt(t,t,Bt);d.minFilter=d.magFilter=et,this.near=new _t(t,t,{depthTexture:d,depthBuffer:!0,minFilter:et,magFilter:et,generateMipmaps:!1})}this.center.copy(e);let h=this.center.clone(),f=r.sun.value;c.position.copy(h).addScaledVector(f,145),c.lookAt(h);let u=24/t;for(let d of[new O(1,0,0),new O(0,1,0)]){d.applyQuaternion(c.quaternion);let p=c.position.dot(d);c.position.addScaledVector(d,Math.round(p/u)*u-p)}c.updateMatrixWorld(!0);let m=s.children.map(d=>d.visible),v=n.getRenderTarget(),_=s.overrideMaterial;try{for(let d of s.children){let p=d.userData,x=(p.lvl===0||p.lvl===1)&&d.count>0&&d.name.startsWith("Seat_L");d.visible=x||!!p.group&&(!p.skipShadow||p.style==="net")&&(o||!l.includes(d))}s.overrideMaterial=this.depthMat,n.setRenderTarget(this.near),n.clear(),n.render(s,c),a.outside&&a.drawShadows(c)}finally{s.children.forEach((d,p)=>d.visible=m[p]),s.overrideMaterial=_,n.setRenderTarget(v)}r.localMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.localMap.value=this.near.depthTexture,r.nearSize.value=t}capture(e,t){let{renderer:n,scene:s,uniforms:r,grass:a,lens:o}=this.world,l=r.hdr.value;this.cube?.width!==t&&(this.cube?.dispose(),this.cube=new Ui(t,{type:o.hdr?zt:Ot,minFilter:tn,magFilter:vt,generateMipmaps:!0,depthBuffer:!0}),this.probe=new pi(.227,1342,this.cube));let[c,h,f]=ev[e];this.probe.position.fromArray(c);let u=a.levels.map(m=>m.o.visible);for(let{o:m}of a.levels)m.visible=!1;r.probeMix.value=0,r.localCube.value=null,r.hdr.value=1;try{this.probe.update(n,s)}finally{r.hdr.value=l,a.levels.forEach((m,v)=>m.o.visible=u[v])}r.probeAt.value.fromArray(c),r.probeMin.value.fromArray(h),r.probeMax.value.fromArray(f),r.probeMip.value=Math.log2(t),r.localCube.value=this.cube.texture,r.probeMix.value=1,this.region=e}};var tc=[{id:"etihad",title:"Etihad",bg:"#09233a",accent:"#247090",count:27,speed:1.07},{id:"puma",title:"PUMA",bg:"#080f1c",accent:"#255380",count:26,speed:-1.38},{id:"mcfc",title:"Manchester City",bg:"#2b96ca",accent:"#9de3fc",count:23,speed:.93},{id:"byd",title:"BYD",bg:"#134285",accent:"#258cc9",count:24,speed:1.41},{id:"eand",title:"etisalat and",bg:"#db383a",accent:"#ff7950",count:27,speed:-1.15},{id:"okx",title:"OKX",bg:"#07090d",accent:"#767b7e",count:24,speed:1.2},{id:"air",title:"Etihad",bg:"#d8942a",accent:"#fff2b9",count:27,speed:-1.31},{id:"aux",title:"AUX",bg:"#084fba",accent:"#5cc9ef",count:23,speed:1.21},{id:"betway",title:"Betway",bg:"#111a1f",accent:"#96e543",count:24,speed:-1.03},{id:"rev",title:"Revolut",bg:"#0a1b38",accent:"#297cee",count:28,speed:1.48},{id:"lucozade",title:"Lucozade Sport",bg:"#0756b3",accent:"#ffac31",count:23,speed:-1.4},{id:"asahi",title:"Asahi Super Dry",bg:"#202735",accent:"#abbac8",count:23,speed:1.07},{id:"citylight",title:"Manchester City",bg:"#a9d5ed",accent:"#ffffff",count:23,speed:-1.03},{id:"stand",title:"Etihad Stadium",bg:"#051e36",accent:"#558bbc",count:21,speed:.82},{id:"act",title:"Etihad Airways",bg:"#027bb0",accent:"#94d7f5",count:30,speed:1.49},{id:"city",title:"Manchester City",bg:"#031d3a",accent:"#3982a3",count:23,speed:-.96}];var ic=["tierFront","tierRear","touchLED","ribbonA","ribbonB","risersLED"],iv=`
 varying vec2 pos;
 varying vec3 surface;
 void main(){
    pos=uv;surface=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,sv=`
varying vec2 pos;
varying vec3 surface;
uniform sampler2D graphics;
uniform vec4 content,nextContent;
uniform vec3 colorA,colorB;
uniform float night,dusk,phase,layoutMode,hdr,exposure;
uniform int channel;
float pulse(float u,float w){return 1.-smoothstep(w,w+.035,abs(fract(u)-.5));}
float speed(float t){
  // A steady travel interrupted by a short hold on the wordmark.
  float a=clamp(t/8.5,0.,1.);
  return mix(.179*t,.284*t-1.19*smoothstep(.19,.72,a),.61);
}
float travel(vec4 frame){
  float m=frame.x, t=frame.w;
  float f=speed(t);
  if(m==1.)f=.18*t+.23*smoothstep(1.8,2.6,t)+.34*smoothstep(5.2,6.2,t);
  if(m==3.||m==7.)f=.097*t+.21*sin(t*.547);
  if(m==4.||m==8.)f=.155*t+.118*smoothstep(5.1,6.3,t);
  if(m==5.)f=.066*t+.31*(smoothstep(.5,1.4,t)+smoothstep(2.82,3.7,t)+smoothstep(5.5,6.37,t));
  return frame.z*f;
}
vec3 motif(vec4 frame,vec3 accent){
 bool joined=channel<2&&(layoutMode>1.5||(layoutMode<.5&&cameraPosition.x< -29.&&cameraPosition.y>12.2));
 float stretch=channel==3?1.417:channel==4?1.594:joined?1.:1.973;
 float count=floor(stretch*frame.y+.5);
 float y=!joined?pos.y:channel==0?pos.y*.5:.5+pos.y*.5;
 float offset=travel(frame);
 float u=pos.x*count-offset;
 vec2 st=vec2(fract(u),1.-(frame.x+1.-clamp(y,.007,.993))/16.);
 vec2 raw=vec2(u,y/16.);
 if(channel==5){
    float t=frame.w;
    float v=pos.y+(.015+.024*cos(t*1.141))*sin(1.21*t);
    if(frame.x==15.0)v=fract(pos.y-offset*.52);
    // On edge UV.x reads left to right. Roll the art up the full run of the flight.
    st=vec2(clamp(v,.004,.996),1.-(frame.x+clamp(pos.x,.008,.992))/16.);
    raw=vec2(pos.y,-pos.x/16.);
    u=pos.y;
    y=1.-pos.x;
 }
 vec3 color=textureGrad(graphics,st,dFdx(raw),dFdy(raw)).rgb;
 float time=frame.w;
 float lighting=pulse(u*.5-.30*time-y*.043,.037);
 float v=max(color.r,max(color.g,color.b));
 float matte=1.-smoothstep(.61,.93,v);
 float caps=1.-smoothstep(.013,.032,min(y,1.-y));
 vec3 shimmer=accent*lighting*.108;
 if(frame.x==3.||frame.x==7.||frame.x==9.){
    float s=fract(u*.19+time*.16-y*.072);
    color+=accent*(.096*pulse(s,.082)+.23*pulse(s+.16,.001)+.084*s)*matte;
 }else if(frame.x==5.){
    vec2 tiles=vec2(u*6.,y*3.);
    float stepper=.5+.5*cos(floor(tiles.x)*1.39+floor(tiles.y)*3.13-time*1.77);
    color+=accent*pow(stepper,9.)*.17*matte;
 }else if(frame.x==8.){
    color=mix(color,vec3(.505,.814,.122),pulse(u*.236-time*.121,.112)*matte);
 }else if(frame.x==10.){
    float a=u*.5+y*.053-.358*time;
    color=mix(color,accent,pulse(a,.061)*matte*.91);
 }else if(frame.x==0.||frame.x==6.||frame.x==14.){
    color+=accent*(.051+.067*cos(u*5.435+time*1.21+y*.781))*matte;
 }else if(frame.x==2.||frame.x==12.){
    color+=.079*(pulse(u*1.46-y*.213-time*.25,.07)-.42)*matte;
 }
 color+=shimmer;
 if(channel==3||channel==4)color=mix(color,accent,caps*.73);
 return color;
}
void main(){
 vec3 a=motif(content,colorA);
 vec3 b=motif(nextContent,colorB);
 // A travelling wipe is continuous at each cabinet seam and does not flash to black.
 float t=phase*1.14-.011-.78*fract(pos.x*4.+.356)+.007*sin(pos.x*25.13);
 float f=smoothstep(.0,.071,t);
 vec3 rgb=mix(a,b,f);
 if(channel==5){
    float wave=phase*1.56-.46*pos.y;
    rgb=mix(a,b,smoothstep(.03,.37,wave));
 }
 vec3 V=normalize(cameraPosition-surface);
 vec3 N=normalize(cross(dFdx(surface),dFdy(surface)));
 float grazing=abs(dot(N,V));
 // A black protective grid and separate RGB emitters at close range.
 vec2 raster=pos*vec2(channel==5?172.:channel<3?65680.:channel==3?61946.:69220.,channel==5?492.:channel<3?147.:163.);
 vec2 fw=fwidth(raster);
 vec2 p=fract(raster)-.5;
 float visible=1.-smoothstep(.278,1.37,max(fw.x,fw.y));
 float dots=1.-smoothstep(.283,.502,length(p));
 float subdots=.25+1.23*dots;
 rgb*=mix(1.,subdots,visible*.88);
 vec2 q=fract(raster*vec2(3.,1.))-.5;
 float subpixel=1.-smoothstep(.046,.31,max(fw.x,fw.y));
 vec3 monochrome=vec3(float(p.x<-.166),float(abs(p.x)<.166),float(p.x>.166));
 rgb*=mix(vec3(1.),vec3(.19)+monochrome*2.41,subpixel*.73);
 rgb*=1.-smoothstep(.33,.495,abs(q.x))*.721*subpixel;
 float joint=1.-smoothstep(.002,.007+fwidth(raster.x)*.043,abs(fract(raster.x/84.+.5)-.5));
 rgb*=1.-joint*.296*(1.-smoothstep(.63,2.73,fw.x));
 rgb*=1.-.13*(1.-smoothstep(.07,.58,grazing));
 rgb*=.934+night*.158+dusk*.067;
 rgb+=vec3(.027,.039,.051)*(.71-.47*night);
 rgb+=vec3(.023,.039,.062)*max(0.,1.-grazing)*(1.-night);
 if(channel==5)rgb*=.82;
 vec3 src=pow(max(vec3(.0),rgb),vec3(2.2))*(1.23+night*.74+dusk*.36);
 gl_FragColor=vec4(hdr>.5?src:rgb*exp2(exposure*.45455),1.);
}
`,dn=8.5,Bi=(i,e)=>(i%e+e)%e,ei=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],nc=i=>new O(...new Je(i).convertLinearToSRGB().toArray()),Iu=tc.map(i=>({...i,color:nc(i.accent),tint:nc(i.bg).multiplyScalar(.65).addScaledVector(nc(i.accent),.35)})),po=class{constructor(e){this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=Se(0),this.entries=tc,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:Se(0),colorA:Se(new O),colorB:Se(new O),content:Se(new Qe),nextContent:Se(new Qe)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=ic.indexOf(e),n=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new ut({name:"LED "+e,side:pt,uniforms:{...n,layoutMode:this.layoutMode,channel:Se(t),graphics:t===5?s.stairMap:s.panelMap,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:iv,fragmentShader:sv});return this.channels.set(e,r),r}advance(e){this.active&&this.last&&(this.t=Bi(this.t+Math.min(.22,Math.max(0,(e-this.last)*.001)),dn*ei.length)),this.last=e,this.paint(this.t)}select(e){let t=ei.indexOf(e);t<0||(this.t=t*dn+1.31,this.paint(this.t))}change(e){this.t=Bi(Math.floor(this.t/dn)+e,ei.length)*dn+1.31,this.paint(this.t)}paint(e){this.rings.forEach((t,n)=>{let s=n===2?e+dn*13:n===1?e+dn*.025:e,r=Bi(s,dn),a=r/dn,o=Math.floor(s/dn),l=ei[Bi(o,ei.length)],c=ei[Bi(o+1,ei.length)];n===3&&(l=ei[Bi(o,16)],c=ei[Bi(o+1,16)]);let h=Iu[l],f=Iu[c],u=On.smoothstep(r,dn-1.25,dn);if(t.content.value.set(l,h.count,h.speed,r),t.nextContent.value.set(c,f.count,f.speed,r-dn),t.colorA.value.copy(h.color),t.colorB.value.copy(f.color),t.phase.value=u,n===0){this.world.uniforms.boardLight.value.copy(h.tint).lerp(f.tint,u);let m=u>.5?f.title:h.title,v=u>.5?c:l;this.index!==v&&(this.index=v,this.title=m,this.onchange?.(m,v))}})}};var rv=`
uniform sampler2D source;
uniform float first;
uniform vec2 strideUV;
varying vec2 x;
vec3 tap(vec2 offset){
  vec3 c=texture2D(source,x+offset*strideUV).rgb;
  float hi=max(c.r,max(c.g,c.b));
  float k=max(hi-.661,0.);
  float gain=.038+k/(.421+k);
  return c*mix(1.,gain,first);
}
void main(){
   vec3 a=tap(vec2(.0)) * .24;
   a+=.12*(tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(-1.,1.))+tap(vec2(1.,1.)));
   a+=.07*(tap(vec2(-2.,0.))+tap(vec2(0.,-2.))+tap(vec2(2.,0.))+tap(vec2(0.,2.)));
   gl_FragColor=vec4(a,1.);
}
`,mo=class{constructor(e,t){this.cam=t,this.s=new Zn,this.uniforms={source:Se(null),strideUV:Se(new We),first:Se(1)},this.mat=new ut({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:rv});let n=new yt(e,this.mat);n.frustumCulled=!1,this.s.add(n),this.targets=[]}resize(e,t){for(let n of this.targets)n.dispose();this.targets=[];for(let n of[4,8,16,32]){let s=new _t(Math.max(1,Math.floor(e/n)),Math.max(1,Math.floor(t/n)),{depthBuffer:!1,type:zt,magFilter:vt,minFilter:vt});this.targets.push(s)}}apply(e,t,n){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],o=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=o.texture,s.strideUV.value.set((r?1:1.7)/o.width,(r?1:1.7)/o.height),e.setRenderTarget(a),e.render(this.s,this.cam),n["halo"+r].value=a.texture}}};function av(i){let e=new Ii,t=[],n=[];e.setAttribute("position",new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[a,o]of i.data.lights.entries())t.push(...kn(o).toArray()),n.push(a*23.3%7.05);e.setAttribute("lens",new Ut(new Float32Array(t),3)),e.setAttribute("id",new Ut(new Float32Array(n),1)),e.instanceCount=n.length;let s=new ut({uniforms:i.uniforms,transparent:!0,depthWrite:!1,blending:$s,vertexShader:`
    attribute vec3 lens;
    attribute float id;
    uniform float night,dusk,closedRoof;
    varying vec2 xy;
    varying float gain;
    void main(){
     xy=position.xy;
     vec3 aim=normalize(vec3(-lens.x*.82,-57.,-lens.z*.82));
     vec3 sight=normalize(cameraPosition-lens);
     float alignment=max(0.,dot(aim,sight));
     vec4 mv=viewMatrix*vec4(lens+aim*.26,1.);
     gain=(.67+.145*cos(id))*smoothstep(.15,.86,alignment)*closedRoof;
     gain*=.135+.54*dusk+1.64*night;
     mv.z+=.24;
     mv.xy+=xy*(2.33+night*4.13+dusk*2.16+min(3.22,-mv.z*.0125));
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
   varying vec2 xy;
   varying float gain;
   uniform float night,dusk,hdr;
   void main(){
     float r=length(xy);
     float a=max(0.,1.-r);
     float iris=exp(-43.*r*r)+.32*exp(-9.4*r*r)+.095*a;
     float spikes=pow(a,3.)*(exp(-59.*abs(xy.y))+.53*exp(-76.*abs(xy.x)));
     float core=exp(-610.*r*r);
     vec3 glow=vec3(.455,.714,1.)*iris*.207+vec3(.86,.945,1.)*(core+.163*spikes);
     vec3 veil=vec3(.361,.61,.894)*(.025*exp(-4.6*r*r)+.016*a*a*a);
     vec3 hdrGlow=(glow*1.86+veil)*gain*a;
     gl_FragColor=vec4(hdr>.5?hdrGlow:glow*gain*a,1.);
   }`}),r=new yt(e,s);r.name="LED banks \xB7 lens bloom",r.frustumCulled=!1,r.renderOrder=154,i.scene.add(r)}var ov=`
uniform sampler2D frame,depth,depthSun,halo0,halo1,halo2,halo3;
uniform float hdr,exposure,haloAmount;
uniform mat4 sunMatrix,cam;
uniform vec3 origin,sun;
uniform vec4 params;
uniform vec2 imageSize;
uniform float night,dusk,diffuseSky,focusDist,aperture,aoStrength,closedRoof,haze;
varying vec2 uv0;
float saturate(float a){return clamp(a,.0,1.);}
float linearDepth(vec2 p){
 float dn=texture2D(depth,p).x;
 return params.x*params.y/(params.y-dn*(params.y-params.x));
}
vec3 pos(vec2 uv){
 return vec3((uv*2.-1.)*params.zw,-1.)*linearDepth(uv);
}
float noise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 lightFog(vec3 D,float end,float stochastic){
 // Transmittance is integrated along the viewing ray in the same shadow volume as the pitch.
 float l=min(175.,end);
 vec3 p=(sunMatrix*vec4(origin,1.)).xyz*.5+.5;
 vec3 q=(sunMatrix*vec4(D,0.)).xyz*.5;
 float phase=pow(saturate(dot(D,sun)),5.5);
 float v=0.;
 const float count=21.;
 for(int i=0;i<21;++i){
   float t=(float(i)+stochastic)/count;
   vec3 s=p+q*l*t;
   float dt=texture2D(depthSun,s.xy).x;
   float shadow=step(s.z-.000015,dt);
   float altitude=t*l*D.y+origin.y;
   float mask=1.-smoothstep(31.,51.,altitude);
   v+=shadow*mask*(1.-.59*t);
 }
 v=v/count;
 return mix(vec3(.377,.511,.556),vec3(1.,.572,.235),dusk)*v*(l*.00104)*(.28+2.84*phase)*(.23+1.05*dusk)*haze;
}
float localAmbient(vec3 center,float random){
 vec3 dX=dFdx(center),dY=dFdy(center);
 vec3 N=normalize(cross(dX,dY));
 if(center.z< -218.||center.z>-.18||abs(N.z)>.99995)return 1.;
 float sampleRad=clamp(.0205*(-center.z),.072,1.65);
 float minR=2./imageSize.y;
 float size=clamp((sampleRad/(-center.z))/params.w*.56,minR,.064);
 vec2 k=size*vec2(imageSize.y/imageSize.x,1.);
 float total=0.;
 for(int i=0;i<12;i++){
    float fi=float(i),a=2.39996323*fi+random*6.28;
    vec2 hit=uv0+k*vec2(cos(a),sin(a))*sqrt((fi+.33)/12.);
    vec3 offset=pos(hit)-center;
    float r=length(offset);
    float f=saturate(1.-r*r/(sampleRad*sampleRad));
    float c=max(.0,dot(N,offset)/max(.0001,r)-.138);
    total+=f*c;
 }
 return clamp(1.-aoStrength*total*.24,.55,1.);
}
vec3 dof(vec3 rgb,float z,float phi){
 float rad=min(.0128,aperture*abs(z-focusDist)/max(z,.021));
 if(rad<.75/imageSize.y)return rgb;
 vec2 radius=rad*vec2(imageSize.y/imageSize.x,1.);
 float n=1.;
 for(int i=0;i<32;i++){
    float j=float(i)+.5,t=phi+2.39996323*j;
    vec2 delta=radius*sqrt(j/32.)*vec2(cos(t),sin(t));
    vec2 p=uv0+delta;
    float d=linearDepth(p);
    float w=1.-smoothstep(.009,.178,abs(d-z)/max(.01,z))*.27;
    rgb+=texture2D(frame,p).rgb*w;n+=w;
 }
 return rgb/n;
}
vec3 rolloff(vec3 col){
  vec3 c=max(vec3(.00001),col*exp2(exposure));
  // Preserve hue in the highlight shoulder, desaturating gradually near the white point.
  float L=dot(vec3(.2126,.7152,.0722),c);
  vec3 shoulder=max(vec3(0.),c-.48);
  vec3 r=min(c,vec3(.48))+.52*(1.-exp(-shoulder*1.93));
  float hi=max(c.x,max(c.y,c.z));
  float w=smoothstep(1.82,8.64,L)*.316;
  r=mix(r,vec3(dot(r,vec3(.2126,.7152,.0722))),w);
  r=max(vec3(0.),r-.0013);
  r=pow(r,vec3(.454545));
  return r;
}
void main(){
 vec3 here=pos(uv0);float z=-here.z;
 float rand=noise(gl_FragCoord.xy);
 vec3 color=texture2D(frame,uv0).rgb;
 float scale=localAmbient(here,rand);
 if(aperture>.0)color=dof(color,z,rand*6.28);
 color*=mix(1.,scale,smoothstep(.27,.95,z));
 vec3 ray=normalize(mat3(cam)*here);
 if(haze>.01&&night<.5&&diffuseSky<.5&&origin.y<49.&&closedRoof>.5){
   vec3 scattering=lightFog(ray,length(here),rand);
   color=hdr>.5?color+scattering*.724:1.-(1.-color)*(1.-scattering);
 }
 if(hdr>.5){
   vec3 halo=texture2D(halo0,uv0).rgb*.393+texture2D(halo1,uv0).rgb*.26+texture2D(halo2,uv0).rgb*.186+texture2D(halo3,uv0).rgb*.161;
   color+=halo*haloAmount*(.064+night*.16+.096*dusk);
   color=rolloff(color);
 }
 vec2 v=uv0*2.-1.;
 float corner=dot(v,v);
 float vignette=1.-.065*pow(corner,1.33);
 color*=vignette;
 // Emulate gentle highlight rolloff, a cooler black point and warm late-afternoon exposure.
 vec3 lifted=vec3(.010,.022,.033);
 color=lifted+color*(1.-lifted);
 float brightness=dot(vec3(.2126,.7152,.0722),color);
 float grad=mix(1.052,1.069,dusk)+.031*night;
 color=grad*(color-.39)+.39;
 color=mix(vec3(dot(vec3(.2126,.7152,.0722),color)),color,.919+.069*dusk);
 color+=vec3(.018,.004,-.008)*dusk*smoothstep(.07,.63,brightness);
 color+=(rand-.5)*.0107;
 gl_FragColor=vec4(max(color,vec3(.002,.005,.011)),1.);
}
`,go=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,av(e);let n=new $t;n.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:Se(null),halo1:Se(null),halo2:Se(null),halo3:Se(null),haloAmount:Se(1),frame:Se(null),depth:Se(null),cam:Se(e.camera.matrixWorld),origin:Se(e.camera.position),params:Se(new Qe),imageSize:Se(new We),focusDist:Se(4),aperture:Se(0),aoStrength:Se(1),haze:Se(1)},this.m=new ut({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 uv0;void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:ov}),this.mesh=new yt(n,this.m),this.mesh.frustumCulled=!1,this.finalScene=new Zn,this.finalScene.add(this.mesh),this.camera=new Dn(-1,1,1,-1,0,1),this.halation=new mo(n,this.camera)}resize(e,t,n){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new Zt(e,t,Bt);s.minFilter=et,s.magFilter=et,this.fb=new _t(e,t,{samples:n,type:this.hdr?zt:Ot,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,n=this.renderer,s=this.inputs;if(!this.active||e.quality==="low"||e.compact&&e.quality!=="high")return s.hdr.value=0,n.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[r,a]=n.getDrawingBufferSize(s.imageSize.value).toArray(),o=r*a>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:n.capabilities.maxSamples);(!this.fb||this.fb.width!==r||this.fb.height!==a||this.fb.samples!==o)&&this.resize(r,a,o);let l=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,l*t.aspect,l),s.haze.value=this.haze?1:0;let c=t.position.y<.225&&Math.abs(t.position.x)<41;s.focusDist.value=t.position.y<.086?.184:.742,s.aperture.value=c&&this.bokeh?t.position.y<.086?.0077:.00355:0,n.setRenderTarget(this.fb),n.clear(),n.render(e.scene,t),e.stats={calls:n.info.render.calls,tri:n.info.render.triangles,blades:e.grass.lastCount},this.hdr&&this.halo&&this.halation.apply(n,this.fb,s),n.setRenderTarget(null),n.render(this.finalScene,this.camera),s.hdr.value=0}};var lv=`
attribute vec4 tint;
varying vec4 C;
varying vec3 wp,norm;
varying vec2 st;
varying float height;
uniform float clockTime;
void main(){
 vec4 a=instanceMatrix*vec4(position,1.);
 C=tint;
 C.rgb*=instanceColor;
 st=uv;
 height=position.y;
 norm=normalize(mat3(instanceMatrix)*(position-vec3(0.,4.44,0.)));
 #ifdef LEAVES
 float offset=.25*instanceMatrix[3].x-.17*instanceMatrix[3].z;
 float w=sin(clockTime*1.16+offset)+.24*sin(clockTime*1.77+a.z*1.25);
 float flutter=.00351*sin(a.x*19.11+a.z*7.17+clockTime*4.31);
 a.x+=(w*height*height*.00063+flutter)*smoothstep(3.22,7.8,height);
 a.z+=.0032*w*height;
 #endif
 wp=a.xyz;
 gl_Position=projectionMatrix*viewMatrix*a;
}`,cv=`
varying vec4 C;
varying vec3 wp,norm;
varying vec2 st;
varying float height;
uniform sampler2D leafMap,depthSun,woodland;
uniform vec3 sun;
uniform float night,dusk,dawn,diffuseSky,hdr,exposure,sunSize;
uniform mat4 sunMatrix;
void main(){
 vec3 N=normalize(cross(dFdx(wp),dFdy(wp)));
 vec3 V=cameraPosition-wp;
 float dist=length(V);
 V/=max(.001,dist);
 vec3 hue=C.rgb;
 float edge=1.;
 float transparency=0.;
 vec3 normal=N;
 #ifdef LEAVES
 vec4 sampleColor=texture2D(leafMap,st);
 float cutoff=mix(.46,.21,smoothstep(45.,230.,dist));
 if(sampleColor.a<cutoff)discard;
 hue*=sampleColor.rgb*vec3(1.163,1.162,1.143);
 normal=normalize(norm+.34*N+vec3(.0,.083,.0));
 float k=dot(-V,sun);
 transparency=.27*max(.0,-dot(N,sun))+.53*pow(max(0.,k),4.);
 #else
 vec2 tile=vec2((abs(N.x)>abs(N.z)?wp.z:wp.x),wp.y*.62);
 hue*=texture2D(woodland,tile).rgb*vec3(.91,.90,.883);
 #endif
 vec3 uv=(sunMatrix*vec4(wp+.05*N,1.)).xyz*.5+.5;
 float available=1.;
 if(min(uv.x,uv.y)>.002&&max(uv.x,uv.y)<.998){
   available=.0;
   for(int i=0;i<5;i++){
     float a=float(i)*2.39996323;
     vec2 s=uv.xy+vec2(cos(a),sin(a))*sqrt(float(i))*1.16/sunSize;
     available+=.2*step(uv.z-.00032,texture2D(depthSun,s).r);
   }
 }
 float direct=max(.0,dot(normal,sun)*.71+.29);
 vec3 sky=vec3(.403,.455,.529)*(.39+.77*max(0.,normal.y*.64+.49))*(.57+.51*smoothstep(1.74,7.38,height));
 float exteriorExposure=smoothstep(118.,133.,abs(wp.x))*smoothstep(111.,128.,abs(wp.z));
 if(abs(wp.x)<18.&&wp.z< -120.&&wp.z> -194.)sky*=.54;
 vec3 incident=mix(sky,sky*vec3(.75,.643,.51),dusk)*(1.+.73*diffuseSky);
 incident+=available*(1.-diffuseSky)*mix(vec3(1.36,1.12,.811),vec3(2.03,1.14,.462),dusk)*(direct+transparency);
 vec3 nightLight=vec3(.028,.042,.077)*(.32+.68*max(.0,normal.y));
 nightLight+=(abs(wp.x)<20.&&wp.z< -120.&&wp.z> -193.)?vec3(.342,.244,.161):vec3(.062,.075,.109)*(1.-smoothstep(125.,172.,length(wp.xz)));
 vec3 radiance=pow(hue,vec3(2.2))*mix(incident,nightLight,night)*C.a;
 vec3 air=mix(mix(vec3(.57,.684,.80),vec3(.73,.596,.483),dusk),vec3(.031,.064,.119),night);
 float fog=max(smoothstep(180.,990.,dist)*.80,1.-exp(-max(0.,dist-26.)*(.000037+.000112*dusk+.000115*night)));
 radiance=mix(radiance,air,fog);
 vec3 x=max(vec3(.000001),radiance*exp2(exposure));
 vec3 ldr=pow(min(x,vec3(.49))+.51*(1.-exp(-max(vec3(0.),x-.49)*1.94)),vec3(.454545));
 gl_FragColor=vec4(hdr>.5?radiance:ldr,1.);
}`;function Pu(i,e){i.count=e.length,i.visible=e.length>0;for(let t=0;t<i.count;t++){let n=e[t];i.setMatrixAt(t,n.matrix),i.setColorAt(t,n.tone)}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}var vo=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new O(0,7e3,0),this.outside=!1;let t=e.data.trees||[],n=t.length,s=new Jt;this.instances=t.map(([r,a,o,l,c,h,f,u,m])=>(s.position.set(r,o,-a),s.rotation.y=l,s.scale.set(c,f,h),s.updateMatrix(),{x:r,y:o,z:-a,matrix:s.matrix.clone(),tone:new Je().setRGB(u,m,.79+.21*m)}));for(let{group:r,material:a,geometry:o}of e.data.geos)if(r.startsWith("Tree_L")){let l=+r.slice(-1),c=a==="leaves",h=new ut({name:a,side:pt,defines:c?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:lv,fragmentShader:cv}),f=new hi(o,h,n);if(f.name=r+" "+a,f.frustumCulled=!1,f.instanceMatrix.setUsage(Fn),f.instanceColor=new Ut(new Float32Array(3*n),3),f.userData.lvl=l,f.visible=!1,this.nodes.push(f),e.scene.add(f),l===1){let u=new Ln({side:pt,...c?{map:e.maps.leafMap.value,alphaTest:.39}:{}});u.colorWrite=!1;let m=new hi(o,u,n);Pu(m,this.instances.filter(v=>Math.abs(v.x)<282&&Math.abs(v.z)<280)),m.frustumCulled=!1,m.visible=!1,this.shadows.push(m),e.scene.add(m)}}}setView(e,t,n=!1){let s=this.world;if(!t){this.outside=!1;for(let f of this.nodes)f.visible=!1;return}if(!n&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,o=(r?36:a?10:21)**2,l=(r?136:a?61:96)**2,c=(a?596:1044)**2,h=[[],[],[]];for(let f of this.instances){let u=(f.x-e.x)**2+(f.y+4-e.y)**2+(f.z-e.z)**2;u<c&&h[u<o?0:u<l?1:2].push(f)}for(let f of this.nodes)Pu(f,h[f.userData.lvl])}drawShadows(e){let{renderer:t,scene:n}=this.world;n.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of n.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(n,e),t.autoClear=s}};var hv=`
attribute vec4 blade;
attribute vec4 seed;
attribute vec2 patchOrigin;
uniform vec4 ring;
uniform float clockTime,wind;
uniform sampler2D pitchMap;
uniform mat4 sunMatrix;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor;
varying vec4 param;
varying float painted;
float square(float a){return a*a;}
float rect(vec2 p,vec2 corner){
 vec2 diff=p-corner;
 return abs(min(max(diff.x,diff.y),0.)+length(max(diff,vec2(0.))));
}
float whiteLine(vec2 at){
 vec2 p=abs(at);
 float ds=min(rect(p,vec2(34.,52.5)),abs(length(at)-9.15));
 if(p.x<34.)ds=min(ds,p.y);
 if(p.y<52.5){
   if(p.y>35.)ds=min(ds,rect(vec2(p.x,-p.y),vec2(20.16,-36.)));
   if(p.y>46.)ds=min(ds,rect(vec2(p.x,-p.y),vec2(9.16,-47.)));
   if(p.y<36.)ds=min(ds,abs(length(vec2(p.x,p.y-41.5))-9.15));
   if(p.x<34.)ds=min(ds,abs(length(vec2(p.x-34.,p.y-52.5))-1.));
 }
 ds=min(ds,min(length(at),length(vec2(p.x,p.y-41.5)))-.063);
 return 1.-smoothstep(.044,.068,ds+.009*(seed.y-.5));
}
void main(){
 vec2 root=patchOrigin+position.xz;
 float d=distance(cameraPosition,vec3(root.x,.011,root.y));
 float lod=(1.-smoothstep(ring.z*.761,ring.z,d))*(ring.x<.0001?1.:smoothstep(ring.x,ring.y,d));
 if(lod<.003||abs(root.x)>40.99||abs(root.y)>60.48){
    gl_Position=vec4(3.,3.,3.,1.);return;
 }
 float t=position.y;
 float f=mod(floor((root.x+34.)/5.666667),2.)*2.-1.;
 float g=mod(floor((root.y+52.5)/5.83),2.)*2.-1.;
 float height=.0206+.0058*seed.x;
 height-=.0021*smoothstep(.92,.999,seed.w);
 height+=.00048*(2.*seed.z-1.)*blade.x*t;
 vec2 dir=vec2(blade.z,blade.w);
 vec2 mown=vec2(.17*g,.32*f);
 // Each ribbon bends towards the last mower pass. Width varies with distance only at LOD transitions.
 float breeze=(.72+wind*.28)*sin(dot(root,vec2(1.8,2.7))+clockTime*.93)*.0018;
 vec2 bend=(height*(dir*(.36+.45*seed.y)+mown)*(.27*t+.73*t*t)+vec2(breeze*t*t,0.))*lod;
 float width=blade.y*ring.w*mix(1.,.76,t*t)*lod;
 width*=1.-smoothstep(.66,1.016,t)*(.38+.56*seed.w);
 float twist=(seed.x-.35)*1.31*t;
 dir=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*dir;
 vec2 off=vec2(dir.y,-dir.x)*width*blade.x;
 vec2 leaf=root+bend+off;
 world=vec3(leaf.x,t*height*lod+.00042,leaf.y);
 shadowUv=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
 vec2 uv=vec2(.5+root.x/82.,.5-root.y/121.);
 vec3 c=texture2D(pitchMap,uv).rgb;
 c+=vec3(.026,.02,-.006)*(seed.z-.5);
 c*=mix(vec3(.80,.84,.76),vec3(1.08,1.115,1.07),seed.y);
 c+=vec3(.152,.049,-.015)*smoothstep(.836,.995,seed.z);
 c+=vec3(-.024,-.007,.032)*smoothstep(.841,.956,seed.x);
 c+=vec3(.082,.039,-.041)*smoothstep(.89,1.,t)*smoothstep(.44,.92,seed.w);
 turfColor=c;
 painted=whiteLine(leaf);
 param=vec4(t,seed.w,blade.x,seed.z);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,uv=`
uniform vec3 sun;
uniform float night,dusk,dawn,diffuseSky,closedRoof,hdr,exposure;
uniform sampler2D depthSun,fieldLight,photometry;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor;
varying vec4 param;
varying float painted;
void main(){
 vec3 n=normalize(cross(dFdx(world),dFdy(world)));
 vec3 V=normalize(cameraPosition-world);
 float glow=1.-abs(dot(n,V));
 float lambert=.38+.62*abs(dot(n,sun));
 // Subpixel blades may cover an MSAA sample whose pixel centre is beyond the triangle.
 float t=clamp(param.x,0.,1.);
 float edge=clamp(param.z,-1.,1.);
 float l=texture2D(depthSun,shadowUv.xy).r;
 float light=smoothstep(-.0001,.00012,l-shadowUv.z+.00015);
 vec4 field=texture2D(fieldLight,vec2(.5+world.x/82.,.5-world.z/121.));
 float sunPass=mix(field.r,mix(field.g,field.b,dawn),dusk);
 light=mix(light,sunPass,closedRoof)*(1.-diffuseSky);
 float back=pow(max(0.,dot(-V,sun)),6.);
 float glint=pow(max(0.,dot(n,normalize(V+sun))),14.);
 vec3 sunColor=mix(vec3(1.14,1.086,.84),vec3(2.47,1.27,.49),dusk);
 vec3 diffuse=vec3(.265,.357,.412)*(.093+mix(.96,field.a,closedRoof))*(1.+1.42*diffuseSky)+light*sunColor*sun.y*(.66+lambert*.72);
 float pitchLux=texture2D(photometry,vec2(.5+world.x/82.,.5-world.z/121.)).r;
 diffuse+=dusk*vec3(.057,.073,.109);
 diffuse=mix(diffuse,vec3(.98,1.02,1.081)*(.139+pitchLux*1.33)*(.867+.29*lambert),night);
 vec3 base=mix(clamp(turfColor,vec3(.041),vec3(.84))*vec3(.941,.837,.881),vec3(.86,.907,.87),clamp(painted,0.,1.));
 vec3 rgb=base*sqrt(diffuse);
 rgb*=.265+.704*pow(t,.81)+.038*glow;
 float veins=(.72+.156*cos(22.*edge+.3*sin(t*7.))+.22*exp(-144.*edge*edge));
 rgb*=mix(1.,.88+.186*veins,1.-smoothstep(.1,.57,fwidth(param.z)));
 rgb*=.92+.08*abs(edge);
 rgb+=vec3(.11,.155,.064)*light*t*t*(.17+.73*back)*(1.-night);
 rgb+=vec3(.21,.225,.092)*light*glint*clamp(param.y,0.,1.)*t*(1.-night);
 rgb+=vec3(.034,.054,.025)*t*t*t*t;
 rgb=mix(rgb,vec3(dot(rgb,vec3(.27,.66,.07))),.089);
 rgb+=vec3(.121,.075,.022)*smoothstep(.942,1.,t)*smoothstep(.6,.986,param.w);
 rgb*=mix(vec3(1.),vec3(.824,.961,1.09),night);
 rgb=clamp(rgb,vec3(0.),vec3(1.32));
 gl_FragColor=vec4(hdr>.5?pow(rgb,vec3(2.2)):rgb*exp2(exposure*.45455),1.);
}
`;function fv(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function dv(i,e,t,n){let s=fv(n),r=new Ii,a=[],o=[],l=[],c=[];for(let h=0;h<e;){let f=s()*i,u=s()*i,m=s()*.68,v=s()*.74,_=t>1?2+Math.floor(s()*4):1;for(let d=0;d<_&&h<e;d++,h++){let p=s()*6.28318,x=Math.cos(p),A=Math.sin(p),M=s(),w=38e-5+965e-6*s(),b=m+.32*s(),g=v+.26*s(),y=s(),P=a.length/3;for(let C=0;C<=t;C++){for(let L=0;L<=1;L++)a.push(f+x*.0026,C/t,u+A*.0026),o.push(2*L-1,w,x,A),l.push(b,g,M,y);if(C<t){let L=P+2*C;c.push(L,L+2,L+1,L+2,L+3,L+1)}}}}return r.setIndex(c),r.setAttribute("position",new St(a,3)),r.setAttribute("blade",new St(o,4)),r.setAttribute("seed",new St(l,4)),r.setAttribute("patchOrigin",new Ut(new Float32Array(1024),2).setUsage(Fn)),r}var xo=class{constructor(e){this.w=e,this.levels=[],this.vp=new it,this.frustum=new Jn,this.bounds=new fn,this.wind=Se(.35),this.active=!0,this.lastCount=0}init(){for(let[e,[t,n,s,r,a,o,l]]of[[.25,3580,4,0,0,1.65,1],[.625,2360,2,1.16,1.69,4.85,1.57],[1.65,2030,1,3.54,4.79,13.4,2.33]].entries()){let c=dv(t,n,s,95646+e*8641),h=Se(new Qe(r,a,o,l)),f=new ut({uniforms:{...this.w.uniforms,ring:h,wind:this.wind},vertexShader:hv,fragmentShader:uv,side:pt}),u=new yt(c,f);u.frustumCulled=!1,u.name="Mown ryegrass \xB7 tier "+e,this.w.scene.add(u),this.levels.push({cell:t,count:n,steps:s,min:r,near:a,far:o,thickness:l,g:c,o:u,ring:h})}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let o of this.levels)o.o.visible=!1;return}this.levels.length||this.init();let n=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(n),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let o of this.levels){let{cell:l,count:c,steps:h,min:f,near:u,far:m,thickness:v,g:_,o:d}=o,p=a?.76:1,x=m*p,A=Math.ceil(x/l),M=Math.floor(t.x/l),w=Math.floor(t.z/l),b=_.attributes.patchOrigin,g=0;o.ring.value.set(f*p,u*p,x,v*(a?1.4:1));let y=this.bounds;if(t.y<x)for(let P=-A;P<=A;P++)for(let C=-A;C<=A;C++){let L=(M+P)*l,F=(w+C)*l;if(L>41||L+l<-41||F>60.5||F+l<-60.5)continue;let D=Math.hypot(L+l*.5-t.x,F+l*.5-t.z,t.y);D>x+l*.72||D<f*p-l*.72||(y.min.set(L-.02,-.001,F-.02),y.max.set(L+l+.02,.031,F+l+.02),s.intersectsBox(y)&&b.setXY(g++,L,F))}if(_.instanceCount=g,d.visible=g>0,g){b.clearUpdateRanges(),b.addUpdateRange(0,g*2),b.needsUpdate=!0;let C=Math.floor(c*(r?1:a?.37:.75));_.setDrawRange(0,C*h*6),this.lastCount+=g*C}}}};var pv=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,mv=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,gv=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,K1=new Jt,vv=[[54,160,236],[255,255,252],[29,53,78]];var j1=Math.PI*2;function xv(i){let e=new Float32Array(i.chairs*16),t=new Float32Array(i.chairs*3);for(let n of i.locations){let s=n.index,r=s*16,a=Math.cos(n.a),o=Math.sin(n.a);e[r]=a,e[r+2]=-o,e[r+5]=1,e[r+8]=o,e[r+10]=a,e[r+12]=n.x,e[r+13]=n.y,e[r+14]=n.z,e[r+15]=1;let l=(1+.046*Math.sin(s*43.54)+.017*Math.sin(s*5412.73)+.031*Math.cos(n.id*2.181))/255,c=vv[n.flags&3];for(let h=0;h<3;h++)t[s*3+h]=c[h]*l}return{mat:e,colors:t}}var sc=class{constructor(e){this.world=e,this.nodes=[],this.last=new O(500,500,500);let t=e.data;this.cache=xv(t),this.populations=[[],[],[]];for(let{group:n,material:s,geometry:r}of t.geos)if(n.startsWith("Seat_L")){let a=+n.slice(-1),o=[4100,27e3,t.chairs][a],l=new hi(r,e.paint(s),o);if(l.frustumCulled=!1,l.count=0,l.instanceMatrix.setUsage(Fn),t.instanceLight&&l.geometry.setAttribute("irradiance",new Ut(new Uint8Array(o*4),4,!0).setUsage(Fn)),t.instanceLights&&l.geometry.setAttribute("spotsLight",new Ut(new Uint8Array(o*4),4,!0).setUsage(Fn)),s==="shell"&&(l.instanceColor=new Ut(new Float32Array(o*3),3).setUsage(Fn)),s==="number"){let c=r.attributes.uv,h=t.print.s18;for(let f=0;f<c.count;f++)c.setXY(f,(c.getX(f)-h[0])/h[2]>.5?1:0,(c.getY(f)-(1-h[1]-h[3]))/h[3]>.5?1:0);l.geometry.setAttribute("labelRect",new Ut(new Float32Array(o*4),4))}l.userData.lvl=a,l.userData.skipShadow=!0,l.name=n+" "+s,e.scene.add(l),this.nodes.push(l)}}setView(e,t=!1){if(!t&&this.last.distanceToSquared(e)<1.65)return;this.last.copy(e);let n=this.populations;n.forEach(m=>m.length=0);let{data:s,compact:r,quality:a}=this.world,o=a==="high",l=a==="low"||r&&!o,c=(o?13:l?4.7:8.3)**2,h=(o?65:l?18:38)**2;for(let m of s.locations){if(m.flags&8)continue;let v=e.x-m.x,_=e.y-m.y,d=e.z-m.z,p=v*v+_*_+d*d;n[p<c&&n[0].length<4100?0:p<h&&n[1].length<27e3?1:2].push(m.index)}let{mat:f,colors:u}=this.cache;for(let m of this.nodes){let v=n[m.userData.lvl],_=v.length;if(m.count=_,m.visible=_>0,!_)continue;let d=m.geometry.getAttribute("irradiance"),p=m.geometry.getAttribute("spotsLight"),x=m.instanceMatrix.array,A=m.instanceColor?.array,M=m.geometry.getAttribute("labelRect");for(let w=0;w<_;w++){let b=v[w],g=b*16;for(let y=0;y<16;y++)x[w*16+y]=f[g+y];if(d){let y=s.instanceLight;d.array[w*4]=y[b*4],d.array[w*4+1]=y[b*4+1],d.array[w*4+2]=y[b*4+2],d.array[w*4+3]=y[b*4+3]}if(p){let y=s.instanceLights;for(let P=0;P<4;P++)p.array[4*w+P]=y[4*b+P]}if(A&&(A[w*3]=u[b*3],A[w*3+1]=u[b*3+1],A[w*3+2]=u[b*3+2]),M){let[y,P,C,L]=s.print["s"+s.locations[b].no];M.setXYZW(w,y,1-P-L,C,L)}}for(let w of[m.instanceMatrix,m.instanceColor,M,d,p])w&&(w.clearUpdateRanges(),w.addUpdateRange(0,_*w.itemSize),w.needsUpdate=!0)}}};async function Lu(i,e,t){let n=matchMedia("(max-width: 720px), (pointer:coarse)").matches,s=new oo({canvas:i,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.setClearColor(8106973);let r=s.capabilities.getMaxAnisotropy(),a=Math.min(12,r),o={},l={stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.jpg",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"manchester.jpg"},c=0;await Promise.all(Object.entries(l).map(async([x,A])=>{let M=await ec(A,x!=="signMap"&&x!=="pitchMap",x==="signMap"||x==="pitchMap"?Math.min(r,16):a);o[x]=Se(M),t(.65+.24*++c/Object.keys(l).length)}));let h=new Zn,f=new Nt(56,1,.044,1800),u=new Dn(-180,180,184,-184,4,622),m={...o,...Ru(),hdr:Se(0),exposure:Se(0),boardLight:Se(new O),hasFlood:Se(+!!e.flood),dawn:Se(0),diffuseSky:Se(0),dusk:Se(0),night:Se(0),sun:Se(new O(-.58,1,.23).normalize()),clockTime:Se(0),shadeColor:Se(new O(1,1,1)),closedRoof:Se(1),detailLevel:Se(1),depthSun:Se(null),sunMatrix:Se(new it),sunSize:Se(2048)},v={renderer:s,scene:h,camera:f,canvas:i,data:e,maps:o,uniforms:m,compact:n,quality:"auto",timeOfDay:"day",paint:Eu(m,o),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:n?1.28:1.7,rendered:0};h.add(Cu(m)),v.boards=new po(v),v.wall=new uo(v),v.grass=new xo(v),v.lens=new go(v);for(let{group:x,material:A,geometry:M}of e.geos){if(x.startsWith("Seat_L")||x.startsWith("Tree_L"))continue;let w=new yt(M,A==="score"?v.wall.material:ic.includes(A)?v.boards.material(A):v.paint(A));w.name=x+" / "+A,w.userData.group=x,w.userData.style=A,w.renderOrder=A==="glass"?2:A==="poly"?4:0,pv.test(x)&&v.masts.push(w),mv.test(x)&&v.ext.push(w),gv.test(x)&&["base","concrete"].includes(A)&&v.nav.push(w),w.userData.skipShadow=["glass","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","terrain"].includes(A),h.add(w),v.static.push(w)}v.woodland=new vo(v),v.local=new fo(v),v.seating=new sc(v),v.seating.setView(e.spots.home.eye,!0);let _=new Ln({side:pt});_.colorWrite=!1;let d=new it,p;return v.formShadows=function(){v.local.invalidate();let x=v.quality,A=x==="low"?1536:n&&x!=="high"?2048:x==="high"?Math.min(s.capabilities.maxTextureSize,6144):4096;(!p||p.width!==A)&&(p&&(p.depthTexture.dispose(),p.dispose()),p=new _t(A,A,{minFilter:et,magFilter:et,depthBuffer:!0}),p.depthTexture=new Zt(A,A,Bt),p.depthTexture.minFilter=et,p.depthTexture.magFilter=et),u.position.copy(m.sun.value).multiplyScalar(313),u.lookAt(0,8,0),u.updateMatrixWorld(!0),m.sunMatrix.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),m.sunSize.value=A,h.overrideMaterial=_;let M=h.children.map(w=>w.visible);for(let w of h.children)w.visible=!!w.userData.group&&!w.userData.skipShadow&&(!v.masts.includes(w)||v.roof);s.setRenderTarget(p),s.clear(),s.render(h,u),v.woodland.drawShadows(u),h.children.forEach((w,b)=>w.visible=M[b]),s.setRenderTarget(null),h.overrideMaterial=null,m.depthSun.value=p.depthTexture},v.setTime=function(x){v.timeOfDay=x,v.local.invalidate(),m.dawn.value=+(x==="dawn"),m.night.value=+(x==="night"),m.dusk.value=+(x==="gold"||x==="dawn"),m.diffuseSky.value=+(x==="cloud"),m.sun.value.set(...x==="gold"?[-.992,.532,-.135]:x==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize(),(x!=="night"||!p)&&v.formShadows()},v.setRoof=function(x){v.roof=x,m.closedRoof.value=+x,v.masts.forEach(A=>A.visible=x),v.formShadows()},v.size=function(){let x=i.clientWidth,A=i.clientHeight,M={auto:v.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[v.quality],w=Math.max(.65,Math.min(M,Math.sqrt((v.quality==="high"?95e5:v.compact?195e4:46e5)/(x*A))));f.aspect=x/A,f.updateProjectionMatrix(),s.setPixelRatio(w),s.setSize(x,A,!1)},v.draw=function(){let x=f.position,A=x.y<.24?.019:Math.abs(x.x)<33&&Math.abs(x.z)<50||x.y>15&&f.fov<44?.325:x.y>81?.53:.129;f.near!==A&&(f.near=A,f.updateProjectionMatrix());let M=x.y<32&&Math.abs(x.x)<75&&Math.abs(x.z)<100;v.ext.forEach(w=>w.visible=!M||w.userData.group==="Cladding"),v.woodland.setView(x,!M),v.seating.setView(x),f.updateMatrixWorld(),v.grass.update(f),v.local.update(x),v.wall.update(),v.lens.draw(),v.rendered++},v.setQuality=async function(x){if(v.quality=x,v.size(),v.formShadows(),v.seating.setView(f.position,!0),v.draw(),x==="high"&&!v.enhanced&&!v.enhancing){v.enhancing=!0;try{for(let A of["turf","turfN","stone","stoneN","steel","steelN","wall","wallN"]){let M="hd/"+A+".jpg";if(Qn&&!Qn[M])continue;let w=await ec(M,!0,a),b=o[A].value;o[A].value=w,b.dispose(),v.draw(),await Oi()}v.enhanced=!0}finally{v.enhancing=!1}}},v.size(),v.setTime("day"),t(.94),v}var{sin:ys,cos:zi,min:tM,max:nM,acos:iM,asin:_v,atan2:yv,PI:rc}=Math,Du=rc/180,xi=On.clamp,sM=new O(0,1,0),Mv=(i,e)=>i+Math.atan2(ys(e-i),zi(e-i)),bv=i=>i*i*(3-2*i),_i=(i,e=3)=>String(i).padStart(e,"0"),hr=["\u4E1C\u770B\u53F0","\u4E1C\u5357\u89D2","\u5357\u770B\u53F0","\u897F\u5357\u89D2","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u897F\u5317\u89D2","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0","\u4E1C\u5317\u89D2"],yo=["\u4E0B\u5C42","\u4E2D\u5C42","\u5317\u4FA7\u4E0A\u5C42","\u4E0A\u5C42","\u5357\u4FA7\u4E0A\u5C42"],ur={tv:["\u89D2\u90E8\u5927\u5C4F","\u573A\u5185\u591A\u673A\u4F4D\u8F6C\u64AD","layers"],detail:["\u5EA7\u6905\u8FD1\u666F","\u4E1C\u770B\u53F0 \xB7 \u7FFB\u6298\u5EA7","seat"],east:["\u4E1C\u770B\u53F0","\u4E0B\u5C42\u4E2D\u7EBF","stadium"],gallery:["\u770B\u53F0\u4E0A\u5C42","\u5317\u4FA7 240 \u533A","seat"],flag:["\u89D2\u65D7","\u4E1C\u5357\u89D2 \xB7 \u8FD1\u8DDD\u79BB","pin"],net:["\u95E8\u5185\u89C6\u89D2","\u4ECE\u7403\u7F51\u770B\u5168\u573A","field"],press:["\u5BA2\u961F\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],seats:["\u4E3B\u961F\u5E2D\u8FD1\u666F","\u5EA7\u6905\u4E0E\u5934\u6795","seat"],lounge:["\u96A7\u9053\u4FF1\u4E50\u90E8","\u73BB\u7483\u5899\u540E\u7684\u4F11\u606F\u5BA4","arch"],accessible:["\u65E0\u969C\u788D\u5E73\u53F0","\u5317\u770B\u53F0 \xB7 \u966A\u540C\u5EA7\u4E0E\u8F6E\u6905\u4F4D","seat"],ledSteps:["\u53F0\u9636\u5E7F\u544A","\u4E1C\u770B\u53F0 \xB7 \u7AD6\u5411 LED","layers"],pixel:["\u706F\u7BB1\u5FAE\u8DDD","\u53D1\u5149\u70B9\u4E0E\u5C4F\u4F53\u63A5\u7F1D","layers"],canopywalk:["\u5E7F\u573A\u6811\u4E0B","\u5E97\u94FA\u4E0E\u5EA7\u6905","pin"],plazaview:["\u5317\u4FA7\u8857\u666F","\u7535\u8F66\u7AD9\u5916","arch"],broadcast:["\u7535\u89C6\u8F6C\u64AD\u5E2D","\u53CC\u6392 LED \u62FC\u63A5\u89C6\u89D2","stadium"],led:["\u4E1C\u4FA7\u5E7F\u544A\u5C4F","\u573A\u8FB9\u706F\u7BB1","layers"],ledTV:["\u5E7F\u544A\u5C4F\u957F\u7126","\u8F6C\u64AD\u5E2D \xB7 \u53CC\u6392\u8054\u5C4F","pin"],grass:["\u8349\u53F6\u5FAE\u8DDD","\u4E2D\u7EBF \xB7 \u8D34\u5730 5.8 \u5398\u7C73","field"],post:["\u95E8\u67F1\u4E0B\u65B9","\u7403\u7F51\u4E0E\u95E8\u7EBF","field"],home:["\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u4E2D\u7EBF\u5168\u666F","stadium"],northbox:["\u5317\u770B\u53F0\u5305\u53A2","\u4FEF\u77B0\u6574\u7247\u8349\u576A","seat"],southdeck:["\u5357\u770B\u53F0","\u7403\u95E8\u540E\u65B9","seat"],pitch:["\u4E2D\u5708","\u7403\u5458\u89C6\u7EBF","field"],corner:["\u4E1C\u5357\u89D2\u65D7\u533A","\u8D34\u8FD1\u8FB9\u7EBF","pin"],bench:["\u4E3B\u961F\u6559\u7EC3\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],goal:["\u5357\u7403\u95E8","\u7403\u7F51\u8FD1\u666F","field"],walkout:["\u7403\u5458\u901A\u9053","\u8D70\u5411\u7403\u573A","arch"],aerial:["\u7403\u573A\u5168\u666F","\u81EA\u7531\u73AF\u7ED5","orbit"],overhead:["\u7403\u573A\u5E73\u9762","\u4FEF\u89C6\u770B\u53F0","map"],entry:["\u4E3B\u5165\u53E3","\u897F\u4FA7\u5E7F\u573A","arch"],spiral:["\u87BA\u65CB\u5761\u9053","\u6845\u6746\u4E0E\u62C9\u7D22","layers"],cables:["\u7A7A\u4E2D\u6B65\u9053","\u5C4B\u9876\u7ED3\u6784","layers"],ramp:["\u5761\u9053\u5E73\u53F0","\u4E1C\u770B\u53F0\u5916\u5899","layers"],store:["\u66FC\u57CE\u5546\u5E97","\u5E7F\u573A\u4E1C\u4FA7","arch"],cladding:["\u9152\u5E97\u4E0E\u5E55\u5899","\u6298\u677F\u4E0E\u73BB\u7483","layers"],northair:["\u5317\u4FA7\u822A\u62CD","\u573A\u9986\u4E0E\u5E7F\u573A","orbit"],northwalk:["\u96E8\u68DA\u4E0B\u65B9","\u5317\u4FA7\u6B65\u884C\u5165\u53E3","arch"],square:["\u6885\u5FB7\u6D1B\u514B\u5E7F\u573A","\u5317\u770B\u53F0\u5916\u4FA7","arch"],pedestrian:["\u7403\u573A\u5357\u4FA7","\u5357\u770B\u53F0\u5916\u5899","pin"]};var _o=class{constructor(e,t,n){this.w=e,this.camera=e.camera,this.change=t,this.draw=n,this.eye=new O,this.base=new O(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,n=this.camera.aspect<1?Math.min(1.51,1/this.camera.aspect):1,s=Math.min(100,360/rc*Math.atan(Math.tan(t.fov*rc/360)*n));if(e==="aerial"||e==="overhead"){let r=t.eye.clone().sub(this.base),a=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(r.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(r.normalize(),a),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}return{...t,fov:s,mode:"view"}}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:yv(-t.x,-t.z),tilt:xi(_v(xi(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let n=this.pose(),s=this.aim(e);s.az=Mv(n.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let o=n.eye.distanceTo(s.eye),l=a&&this.seat&&o<3.55;if(l&&(s.az=n.az,s.fov=n.fov,s.tilt=n.tilt),t||this.reduced||o<.003)this.apply(s),this.tween=null;else{let c=this.mode==="orbit"&&r==="orbit",h=this.mode==="view"&&r==="view"&&this.id==="pitch"&&n.eye.y<2.4,f=!l&&!c&&!h;this.tween={start:n,end:s,cut:f,orbit:c,time:performance.now(),duration:f?470:l?280:836}}this.change(),this.draw()}go(e,t=!1){this.tour=!1,this.standing=!1,["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new O(e.x-.07*ys(e.a),e.y+(this.standing?1.705:1.213),e.z-.07*zi(e.a)),n=new O(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:n,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let n=this.seat;if(!n)return!1;let s=this.w.data.parts.get(n.id),r=s.rows.get(n.row);if(t){let o=s.rows.get(n.row+t);if(!o)return!1;let l=o.reduce((c,h)=>Math.abs(c.x-n.x)+Math.abs(c.z-n.z)<Math.abs(h.x-n.x)+Math.abs(h.z-n.z)?c:h);return this.sit(l),!0}let a=r[r.indexOf(n)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*ys(this.az)*zi(this.tilt),-this.radius*ys(this.tilt),this.radius*zi(this.az)*zi(this.tilt)).add(this.base),e.position.copy(this.eye),e.rotation.set(this.tilt,this.az,0,"YXZ"),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let n=xi((e-t.time)/t.duration,0,1),s=bv(n);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*n),1.45),n<.5?(this.apply(t.start),this.fov*=1-.048*(2*n)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*n)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=On.lerp(t.start[r],t.end[r],s)}n===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let n=(this.mode==="orbit"?2.2:this.fov*Du*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*n*(this.mode==="orbit"?-1:1),this.tilt=xi(this.tilt+t*n*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}zoom(e){this.stop(),this.mode==="orbit"?this.radius=xi(this.radius*Math.exp(e),this.w.roof?112:72,Math.max(500,311/this.camera.aspect)):this.fov=xi(this.fov*Math.exp(e),6,103),this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let n=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new O(zi(this.az),0,-ys(this.az)),-e*n),this.base.addScaledVector(new O(ys(this.az),0,zi(this.az)),-t*n),this.base.x=xi(this.base.x,-117,117),this.base.z=xi(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let n=this.w;if(this.tour||this.tween||this.mode==="orbit"&&n.roof||["spiral","square","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk","plazaview","canopywalk"].includes(this.id))return null;let s=n.camera,r=new it().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=n.canvas.clientHeight,o=n.canvas.clientWidth,l=1/0,c=null,h=0,f=n.compact?15:7.5;for(let u of n.data.locations){let m=u.x,v=u.y+(u.flags&8?.03:.611),_=u.z,d=r[3]*m+r[7]*v+r[11]*_+r[15];if(d<.42||d>900)continue;let p=(r[0]*m+r[4]*v+r[8]*_+r[12])/d,x=(r[1]*m+r[5]*v+r[9]*_+r[13])/d;if(Math.abs(p)>1.042||Math.abs(x)>1.047)continue;let A=(1+p)*o*.5,M=(1-x)*a*.5,w=(A-e)**2+(M-t)**2,b=Math.max(f,a*.175/(Math.tan(s.fov*Du*.5)*d)),g=w+Math.min(120,d)*.022;w<b*b&&g<l&&(c={p:u,a:A,b:M},l=g,h=d)}return c}};function Sv(i,e=!1,t=!1){let n=["#6ea5c7","#6090b5","#49759a","#5481a8","#507ba2"],s=([h,f])=>[h,-f];function r([h,f]){return[h.toFixed(2),f.toFixed(2)].join(",")}function a(h,f){return h.map(u=>u*f)}let o="";for(let h of this.blocks){let f=h.edge.map(s),u=h.layer===0?[.83,.83]:h.layer===1?[.972,.954]:h.layer===2?[.997,1.007]:[1.023,1.085],m=f.map((_,d)=>a(_,u[+(d>=2)])),v=i===h.id;if(o+='<polygon data-block="'+h.id+'" points="'+m.map(r).join(" ")+'" fill="'+(v?"#ffda76":e?"#e0f1fb":n[h.layer])+'" stroke="'+(e?"#30455b":"#0c253b")+'" stroke-width="'+(e?1.7:1.13)+'"><title>'+hr[h.zone]+" \xB7 "+_i(h.id)+" \u533A</title></polygon>",!e){let[_,d]=m.reduce(([x,A],M)=>[x+M[0]*.25,A+M[1]*.25],[0,0]);if(h.layer===1&&h.zone%2===1)continue;let p=+h.layer==1?4.02:4.65;o+='<text x="'+_+'" y="'+(d+p*.345)+'" fill="'+(v?"#122438":"#0a2034")+'" text-anchor="middle" font-size="'+p+'" font-weight="700">'+_i(h.id)+"</text>"}}let l="";if(i&&this.parts.has(i)){let h=this.parts.get(i).edge.map(s),[f,u]=h.reduce(([m,v],_)=>[m+_[0]*.25,v+_[1]*.25],[0,0]);e&&(l='<circle r="13" cx="'+f+'" cy="'+u+'" fill="#ffdc6c" stroke="#07182f" stroke-width="4"/>')}let c=e?'transform="rotate(90)"':"";return'<svg role="img" aria-label="\u4E3B\u573A\u5206\u533A\u5E73\u9762\u56FE" viewBox="'+(e?"-140 -105 280 210":"-136 -146 272 292")+'" xmlns="http://www.w3.org/2000/svg" style="font-family:Num,sans-serif"><g '+c+">"+o+'<rect x="-31" y="-47" width="62" height="94" rx="2" fill="#51826b" stroke="#e1efe9" stroke-width="1.5"/><g fill="none" stroke="#e1efe9" stroke-width="1.16"><path d="M-31 0H31M-18 -47V-32H18V-47M-18 47V32H18V47M-7 -47V-42H7V-47M-7 47V42H7V47"/><circle r="8.4"/></g>'+l+"</g>"+(e?"":'<g font-size="8" fill="#d8ecfc" font-family="system-ui,sans-serif" text-anchor="middle"><text y="-135">\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u5317</text><text y="141">\u5357\u770B\u53F0</text><text transform="translate(-117 0) rotate(-90)">\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u897F</text><text transform="translate(117 0) rotate(90)">\u4E1C\u770B\u53F0</text></g>')+"</svg>"}function ac(i){return Sv.bind(i)}var bo=i=>i.flags&8?"\u8F6E\u6905\u4F4D":i.flags&16?"\u966A\u540C\u5EA7":"\u5EA7",Mo=(i,e,t)=>Math.max(e,Math.min(t,i));function wv(i,e){let t=[...i.rows.values()],n=t.flat(),s=n[Math.floor(n.length/2)].a,r=Math.cos(s),a=Math.sin(s),o=d=>(d.z*a-d.x*r)/.509,l=n.map(o),c=Math.min(...l),f=Math.max(...l)-c+5,u=t.length+4,m=1/Math.max(1,Math.round(t.length/10)),v=d=>o(d)-c+2.5,_="";for(let d=0;d<t.length;d++){let p=t[d],x=3+d,A=p[0].row;(Number.isInteger(d*m)||e.row===A)&&(_+='<text x="1.1" y="'+(x+.3)+'" text-anchor="middle" fill="'+(e.row===A?"#ffd970":"#a3c6db")+'" font-size="1">'+A+"</text>");for(let M of p){let w=v(M).toFixed(2),b=M===e,g=!!(M.flags&8);b&&(_+='<circle id="seatDot" fill="none" stroke="#ffe598" stroke-width=".14" cx="'+w+'" cy="'+x+'" r=".61"/>');let y=b?"#ffd35c":g?"#41efcb":M.flags&16?"#ffe3ac":(M.flags&3)==1?"#deeffe":"#7db7de";_+='<circle data-place="'+M.index+'" cx="'+w+'" cy="'+x+'" r="'+(g||b?.435:.372)+'" fill="'+y+'"><title>'+A+" \u6392 \xB7 "+M.no+" "+bo(M)+"</title></circle>"}}return'<svg viewBox="0 0 '+f+" "+u+'" role="img" aria-label="\u6309\u5B9E\u9645\u4F4D\u7F6E\u6392\u5217\u7684\u533A\u5185\u5EA7\u4F4D" style="font-family:Num,sans-serif"><text x="'+f/2+'" y="1.4" text-anchor="middle" fill="#cedfea" font-size="1.17" font-family="system-ui">\u2191\u3000\u7403 \u573A\u3000\u2191</text>'+_+"</svg>"}function Tv(i,e){let[t,n,s]=i.wheelchair,a=i.rows.get(t).filter(o=>o.flags&24).map(o=>'<button class="'+(e===o?"active":"")+'" data-bay="'+o.no+'" aria-pressed="'+(e===o)+'" aria-label="'+o.no+" \u53F7"+bo(o)+'">'+(o.flags&8?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="4" r="2"/><path d="M9 7L10 13H17L20 20H22M10 10H15M6 10A6 6 0 1 0 15 16"/></svg>':"")+o.no+"</button>").join("");return'<div class="bayMap"><div class="bayHead"><span>\u8F6E\u6905\u4F4D\u4E0E\u76F8\u90BB\u966A\u540C\u5EA7</span><span>'+s+' \u7EC4</span></div><div class="bayGrid">'+a+'</div><div class="bayQuick"><span>\u5317\u770B\u53F0\u65B0\u589E\u5E73\u53F0</span>'+[233,240].map(o=>'<button data-bsection="'+o+'" class="'+(i.id===o?"active":"")+'">'+o+" \u533A</button>").join("")+"</div></div>"}function Av(i,e,t){let n=e.querySelector("#mapPlan");if(!n)return;let s=n.querySelector("svg"),r=s.viewBox.baseVal,a={x:r.x,y:r.y,w:r.width,h:r.height},o=i.viewport||{x:r.x+r.width/2,y:r.y+r.height/2,z:1};i.viewport=o;function l(){let _=a.w/o.z,d=a.h/o.z;o.x=Mo(o.x,a.x+_/2,a.x+a.w-_/2),o.y=Mo(o.y,a.y+d/2,a.y+a.h-d/2),s.setAttribute("viewBox",[o.x-_/2,o.y-d/2,_,d].join(" ")),n.classList.toggle("zoomed",o.z>1)}l();let c=(_,d)=>new DOMPoint(_,d).matrixTransform(s.getScreenCTM().inverse()),h=(_,d=o)=>{let p=Mo(o.z*_,1,i.mode===1?8:4.8),x=1-o.z/p;o.x+=(d.x-o.x)*x,o.y+=(d.y-o.y)*x,o.z=p,l()};n.querySelector('[data-zoom="1"]').onclick=()=>{let d=s.querySelector(i.mode===1?"#seatDot":'[data-block="'+i.id+'"]')?.getBBox();h(1.76,d&&o.z===1?{x:d.x+d.width/2,y:d.y+d.height/2}:o)},n.querySelector('[data-zoom="-1"]').onclick=()=>h(1/1.76),s.addEventListener("wheel",_=>{_.preventDefault(),h(Math.exp(Mo(-_.deltaY*.003,-.53,.53)),c(_.clientX,_.clientY))},{passive:!1});let f,u=!1,m=new Map;function v(){let[_,d]=m.values();return{x:(_.x+d.x)/2,y:(_.y+d.y)/2,d:Math.max(1,Math.hypot(_.x-d.x,_.y-d.y))}}s.onpointerdown=_=>{_.button===0&&(s.setPointerCapture(_.pointerId),f={x:_.clientX,y:_.clientY,target:_.target},u=m.size>0,m.set(_.pointerId,f))},s.onpointermove=_=>{let d=m.get(_.pointerId);if(!d||!u&&Math.hypot(f.x-_.clientX,f.y-_.clientY)<4)return;u=!0;let p=m.size===2?v():d,x={x:_.clientX,y:_.clientY};m.set(_.pointerId,x);let A=m.size===2?v():x,M=c(p.x,p.y),w=c(A.x,A.y);A.d&&h(A.d/p.d,M),o.x+=M.x-w.x,o.y+=M.y-w.y,l()},s.onpointercancel=_=>{u=!0,m.delete(_.pointerId)},s.onpointerup=_=>{if(!m.delete(_.pointerId)||u||m.size)return;let d=f.target.closest("[data-block]");if(d){i.setBlock(+d.dataset.block),i.mode=1,t();return}if(i.mode===1){let p=c(_.clientX,_.clientY),x,A=.71;for(let M of s.querySelectorAll("[data-place]")){let w=(M.cx.baseVal.value-p.x)**2+(M.cy.baseVal.value-p.y)**2;w<A&&(x=M,A=w)}if(x){let M=i.data.locations[+x.dataset.place];i.row=M.row,i.place=M.no,t()}}}}var So=class{constructor(e,t){this.data=e,this.show=ac(e),this.onSelect=t,this.id=126,this.row=4,this.place=12,this.mode=0}setBlock(e){this.id=e,this.row=-1,this.place=-1,this.viewport=null}draw(e){e&&(this.id=e.id,this.row=e.row,this.place=e.no,this.viewport=null,this.mode===2&&!(e.flags&24)&&(this.mode=1));let t=this.mode===2;t&&!this.data.parts.get(this.id).wheelchair&&this.setBlock(233);let n=this.data.parts.get(this.id),s=t?[n.wheelchair[0]]:[...n.rows.keys()];s.includes(this.row)||(this.row=s[Math.floor(s.length*.5)]);let r=n.rows.get(this.row).filter(v=>!t||v.flags&24),a=this.selected=r.find(v=>v.no===this.place)||r[t?0:Math.floor(r.length*.5)];this.place=a.no;let o=document.getElementById("panelBody"),l=(v,_,d,p,x=!1)=>"<label>"+v+'<select id="'+_+'">'+d.map(A=>'<option value="'+A+'" '+(A===p?"selected":"")+">"+(x?_i(A):A)+"</option>").join("")+"</select></label>",c='<div class="switcher mapMode">'+["\u5168\u573A\u5206\u533A","\u533A\u5185\u9009\u5EA7","\u65E0\u969C\u788D"].map((v,_)=>'<button class="'+(this.mode===_?"active":"")+'" data-mmode="'+_+'" aria-pressed="'+(this.mode===_)+'">'+v+"</button>").join("")+"</div>",h=t?Tv(n,a):'<div id="mapPlan">'+(this.mode===1?wv(n,a):this.show(n.id))+'<div class="mapMagnify"><button data-zoom="1" aria-label="\u653E\u5927\u5EA7\u4F4D\u56FE">+</button><button data-zoom="-1" aria-label="\u7F29\u5C0F\u5EA7\u4F4D\u56FE">\u2212</button></div></div>',f=[...this.data.parts.keys()].filter(v=>!t||this.data.parts.get(v).wheelchair).sort((v,_)=>v-_),u=t?"\u5E73\u53F0\u4F4D\u7F6E\u53CA\u6392\u5EA7\u53F7\u4E3A\u6A21\u62DF\u503C\uFF0C\u4E0D\u80FD\u7528\u4E8E\u8D2D\u7968\u6216\u73B0\u573A\u5BFC\u822A\u3002":(this.mode===0?"\u70B9\u9009\u5206\u533A\u67E5\u770B\u6BCF\u4E2A\u5EA7\u4F4D\u3002":"\u70B9\u9009\u5EA7\u4F4D\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002")+"\u6392\u5EA7\u53F7\u4E3A\u6A21\u578B\u7F16\u53F7\u3002",m=o.scrollTop;o.innerHTML=c+h+'<div class="standhead"><strong>'+hr[n.zone]+"</strong><span>"+yo[n.layer]+" \xB7 "+_i(n.id)+' \u533A</span></div><div class="fields">'+l("\u533A\u57DF","chooseBlock",f,n.id,!0)+l("\u6392","chooseRow",s,this.row)+l(a.flags&24?bo(a):"\u5EA7","choosePlace",r.map(v=>v.no),this.place)+'</div><button class="primary" id="enterSeat">'+(a.flags&24?"\u4ECE\u8FD9\u4E2A"+bo(a)+"\u770B\u7403":"\u4ECE\u8FD9\u4E2A\u5EA7\u4F4D\u770B\u7403")+'</button><p class="small">'+u+"</p>",o.scrollTop=m,Av(this,o,()=>this.draw());for(let v of o.querySelectorAll("[data-mmode],[data-bay],[data-bsection]"))v.onclick=()=>{let{mmode:_,bay:d,bsection:p}=v.dataset;_!==void 0?(this.viewport=null,this.mode=+_,this.mode===2&&!(a.flags&24)&&(this.row=-1,this.place=-1)):d?this.place=+d:this.setBlock(+p),this.draw(),v.matches(":focus-visible")&&o.querySelector(".mapMode .active")?.focus({preventScroll:!0})};for(let[v,_]of[["chooseBlock","id"],["chooseRow","row"],["choosePlace","place"]]){let d=o.querySelector("#"+v);d.onchange=()=>{_==="id"?this.setBlock(+d.value):(this[_]=+d.value,this.viewport=null),this.draw(),o.querySelector("#"+v).focus({preventScroll:!0})}}o.querySelector("#enterSeat").onclick=()=>this.onSelect(this.selected)}};var Nu=On.lerp,Ev=[["\u5C4B\u9876\u5F27\u7EBF","aerial",11,[-218,-185,138],[-98,-269,169],[0,2,15],[0,9,11],43,47],["\u87BA\u65CB\u5761\u9053","spiral",8,[135,-49,9.6],[134,-19,10.3],[102,-25,13.3],[88,-18,30],63,57],["\u7403\u5458\u901A\u9053","walkout",11,[-54.4,.05,1.63],[-38.3,.03,1.6],[-37,-.08,1.47],[-9,.02,4.18],61,67],["\u4E2D\u7EBF\u8349\u53F6","grass",8,[1.28,-.261,.061],[1.69,-.228,.078],[2.52,1.71,.172],[2.84,2.22,.254],46,55],["\u7403\u95E8\u540E\u65B9","goal",9,[-8.9,-54.5,1.1],[-4.8,-54.08,1.51],[-3.51,-49,1.53],[1.02,-44,3.41],58,64],["\u5357\u770B\u53F0","southdeck",9,[-4.1,-92.9,16.76],[-4.1,-92.9,16.76],[38,17,9.22],[-31,18,8.56],51,48],["\u7403\u573A\u4E2D\u5FC3","pitch",12,[2.41,-5.2,1.49],[-7.3,7.8,1.7],[37,-30,6.32],[29,27,12.88],66,60],["\u9876\u68DA\u6841\u67B6","cables",9,[54.7,-62.2,56],[61,-24.6,49.3],[14,-4.5,21.28],[31,8.34,19.6],58,61],["\u5317\u770B\u53F0\u5168\u666F","northbox",9,[-1.55,117,36.82],[1.49,117,36.82],[-3.1,-13,2.91],[2.91,3.64,1.32],47,38],["\u4E1C\u770B\u53F0","home",9,[-68,0,17.82],[-68,0,17.82],[0,0,11.3],[.01,0,6.7],43,59]],wo=class{constructor(e,t){this.nav=e,this.onChange=t,this.shots=Ev,this.index=0,this.elapsed=0}start(){let e=this.nav;e.stop(),this.index=0,this.elapsed=0,e.w.roof||e.w.setRoof(!0),e.held=!1,e.seat=null,e.tour=!0,e.standing=!1,this.show(0)}show(e){this.index=(e+this.shots.length)%this.shots.length,this.elapsed=0;let t=this.nav,[n,s]=this.shots[this.index];t.mode="view",t.id=s,t.seat=null,t.tween=null,this.shot(),this.onChange(this.index,n),t.change(),t.draw()}shot(){let e=this.nav,[t,n,s,r,a,o,l,c,h]=this.shots[this.index],f=Math.min(1,this.elapsed/s),u=.31*f*f*(3-2*f)+.69*f,m=kn(r).lerp(kn(a),u),v=kn(o).lerp(kn(l),u),_=e.camera.aspect,d=_<1?Math.min(1.68,1/_):1;if(n==="aerial"){let x=Math.atan2(r[0],-r[1]),A=Math.atan2(a[0],-a[1]),M=Nu(x,A,u),w=284*Math.max(1,1.01/_);m.x=Math.sin(M)*w,m.z=Math.cos(M)*w,m.y+=(w-284)*.49}let p=Nu(c,h,u);if(n!=="aerial"&&(p=360/Math.PI*Math.atan(Math.tan(p*Math.PI/360)*d)),e.apply(e.aim({eye:m,target:v,fov:p})),!e.reduced){let x=1-Math.min(1,(s-this.elapsed)/.38)+(1-Math.min(1,this.elapsed/.38));document.getElementById("flash").style.opacity=this.index===0&&this.elapsed<.5?0:Math.min(1,x)}}update(e){!this.nav.tour||this.nav.held||(this.elapsed+=e,this.elapsed>=this.shots[this.index][2]?this.show(this.index+1):this.shot())}stop(e=!0){let t=this.nav;t.tour=!1,t.held=!1,document.getElementById("flash").style.opacity=0,e?t.go(t.id):(t.change(),t.draw())}};var Uu={down:"M5 9l7 7 7-7",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function ki(i){let e=Uu[i]||Uu.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function Fu(i=document){for(let e of i.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",ki(e.dataset.icon))}function Ou(i,e){i?.querySelector(".ico")&&(i.querySelector(".ico").outerHTML=ki(e))}var Le=i=>document.getElementById(i),Cv=i=>document.querySelector(i),oc=i=>[...document.querySelectorAll(i)],ti=On.clamp,Xt=(i,e=2600)=>{Le("notice").textContent=i,Le("notice").classList.add("on"),clearTimeout(Xt.timer),Xt.timer=setTimeout(()=>Le("notice").classList.remove("on"),e)},To=i=>{Le("loadbar").style.transform="scaleX("+Math.max(.03,i)+")",Le("loadText").textContent=i<.39?"\u6B63\u5728\u8F7D\u5165\u7403\u573A":i<.64?"\u6B63\u5728\u642D\u5EFA\u770B\u53F0":i<.91?"\u6B63\u5728\u94FA\u8BBE\u8349\u76AE\u548C\u6750\u8D28":"\u6B63\u5728\u70B9\u4EAE\u7403\u573A"},Vn=()=>{Le("seatHover").hidden=!0,Le("screen").classList.remove("seat")},Rv=async i=>{try{return await navigator.clipboard.writeText(i),!0}catch{let e=document.createElement("textarea");e.value=i,e.style.cssText="position:fixed;left:-10000px;opacity:.01",document.body.append(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return e.remove(),t}},Ao=i=>_i(i.id)+" \u533A \xB7 "+i.row+" \u6392 \xB7 "+i.no+(i.flags&8?" \u53F7\u8F6E\u6905\u4F4D":i.flags&16?" \u53F7\u966A\u540C\u5EA7":" \u5EA7"),Ms=()=>Le("tips").classList.add("faded"),ni=(i,e,t)=>'<button data-act="'+i+'">'+(t?ki(t):"")+e+"</button>",Iv='<p>\u62D6\u52A8\u753B\u9762\u73AF\u987E\uFF0C\u7528\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u70B9\u4E00\u628A\u5EA7\u6905\u5C31\u80FD\u5165\u5EA7\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5F00\u300C\u9009\u5EA7\u300D\u4ECE\u5206\u533A\u56FE\u8FDB\u5165\u3002</p><p>\u300C\u6C89\u6D78\u770B\u53F0\u300D\u4F1A\u6536\u8D77\u754C\u9762\uFF0C\u4FDD\u7559\u6362\u5EA7\u548C\u7AD9\u7ACB\u6309\u94AE\u3002\u9E1F\u77B0\u65F6\u53EF\u8F6C\u52A8\u7403\u573A\uFF0C\u53F3\u952E\u62D6\u52A8\u6216\u53CC\u6307\u5E73\u79FB\uFF0C\u9690\u85CF\u5C4B\u9876\u540E\u53EF\u76F4\u63A5\u70B9\u9009\u770B\u53F0\u3002</p><details><summary>\u952E\u76D8\u63A7\u5236</summary><ul><li>\u65B9\u5411\u952E\u73AF\u987E\uFF0C\u6309 \uFF0B \u6216 \uFF0D \u7F29\u653E</li><li>\u5165\u5EA7\u540E\u7528 A / D \u5DE6\u53F3\u6362\u5EA7\uFF0CW / S \u524D\u540E\u6362\u6392\uFF0C\u7A7A\u683C\u7AD9\u7ACB\u6216\u5750\u4E0B</li><li>R \u56DE\u6B63\uFF0CH \u9690\u85CF\u754C\u9762\uFF0CF \u5168\u5C4F\uFF0CEsc \u8FD4\u56DE</li><li>\u6309 1\u30012\u30013 \u5207\u6362\u65E5\u5149\u3001\u9EC4\u660F\u548C\u591C\u573A\uFF0C4 \u662F\u6668\u5149\uFF0C5 \u662F\u9634\u5929</li></ul></details><details><summary>\u573A\u8FB9 LED \u4E0E\u8F6E\u64AD</summary><p>\u897F\u770B\u53F0\u8F6C\u64AD\u89C6\u7EBF\u53EF\u770B\u5230\u53CC\u6392\u5927\u5C4F\u62FC\u63A5\u3002\u4E5F\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u6682\u505C\u3001\u5207\u6362\u5E7F\u544A\u6216\u5355\u72EC\u67E5\u770B\u4E24\u6392\u5C4F\u5E55\u3002\u4E1C\u4FA7\u697C\u68AF\u7ACB\u9762\u548C\u770B\u53F0\u73AF\u5E26\u4E5F\u4F1A\u8054\u52A8\u3002\u89D2\u90E8\u5927\u5C4F\u8F6E\u64AD\u672C\u6A21\u578B\u7684\u56DB\u8DEF\u865A\u62DF\u673A\u4F4D\uFF0C\u753B\u9762\u8BBE\u7F6E\u91CC\u53EF\u4EE5\u5355\u72EC\u5173\u95ED\u3002</p><p>\u6839\u636E <a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-bournemouth-match-gallery-pl-23-aug-63923072">\u4F2F\u6069\u8305\u65AF\u6BD4\u8D5B\u76F8\u518C</a>\u3001<a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-6-dec-63900622">\u6851\u5FB7\u5170\u6BD4\u8D5B\u76F8\u518C</a>\u3001\u4FF1\u4E50\u90E8\u7684 LED \u516C\u544A\u53CA\u5408\u4F5C\u65B9\u540D\u5F55\u91CD\u5236\u3002\u6BCF\u573A\u7684\u6295\u653E\u54C1\u724C\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u52A8\u6001\u56FE\u5F62\u5747\u4F1A\u53D8\u5316\u3002\u672C\u7248\u4E3A\u72EC\u7ACB\u6A21\u62DF\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u6BD4\u8D5B\u5F55\u50CF\u3002</p><p>\u6839\u636E\u6BD4\u8D5B\u56FE\u96C6\u91CD\u5EFA\u4E86 Etihad\u3001Betway \u548C etisalat and \u7684\u4E3B\u8981\u914D\u8272\u3002\u53E6\u6839\u636E\u4FF1\u4E50\u90E8\u516C\u544A\u52A0\u5165 BYD\u3001AUX \u548C Lucozade\u3002\u5176\u4F59\u7EC4\u5408\u53C2\u8003\u66FC\u57CE\u7684\u5408\u4F5C\u65B9\u548C\u4E3B\u573A\u6807\u8BC6\u8BBE\u8BA1\u3002</p><p>\u5728\u753B\u9762\u8BBE\u7F6E\u4E2D\u70B9\u51FB\u54C1\u724C\u540D\u53EF\u76F4\u63A5\u5207\u6362\uFF0C\u6682\u505C\u540E\u8FD8\u80FD\u5355\u72EC\u6B23\u8D4F\u6BCF\u5757\u5C4F\u5E55\u3002</p></details><details><summary>\u6A21\u578B\u8BF4\u660E</summary><p>\u72EC\u7ACB\u5236\u4F5C\u7684\u7403\u8FF7\u4E09\u7EF4\u5BFC\u89C8\uFF0C\u53C2\u7167 2026/27 \u8D5B\u5B63\u7684\u7403\u573A\u5E03\u5C40\u3002\u6A21\u578B\u6309\u82F1\u8D85\u516C\u5E03\u7684 61,038 \u4E2A\u89C2\u8D5B\u4F4D\u7F6E\u642D\u5EFA\uFF0C\u542B\u6A21\u62DF\u8F6E\u6905\u4F4D\u548C\u966A\u540C\u5EA7\u3002\u65E0\u969C\u788D\u5165\u53E3\u53EF\u5207\u6362\u81F3 233 \u533A\u3001240 \u533A\u7B49\u5E73\u53F0\u3002\u90E8\u5206\u7ED3\u6784\u3001\u5EA7\u4F4D\u5206\u5E03\u548C\u6750\u8D28\u6839\u636E\u516C\u5F00\u8D44\u6599\u4F30\u7B97\u3002\u5206\u533A\u53EF\u7528\u4E8E\u6BD4\u8F83\u89C6\u7EBF\uFF0C\u5177\u4F53\u8D2D\u7968\u8BF7\u4EE5\u4FF1\u4E50\u90E8\u4E3A\u51C6\u3002</p><p>\u4E09\u7EF4\u8349\u53F6\u4F1A\u968F\u89C6\u8DDD\u5206\u5C42\u52A0\u8F7D\uFF0C\u8FDC\u5904\u7528\u8349\u76AE\u6750\u8D28\u4FDD\u7559\u4FEE\u526A\u6761\u7EB9\u3002\u5149\u7EBF\u4E3A\u6A21\u62DF\u6548\u679C\u3002\u5207\u6362\u81F3\u9AD8\u6E05\u6A21\u5F0F\u53EF\u4EE5\u52A0\u8F7D\u9AD8\u5206\u8FA8\u7387\u7EC6\u8282\u3002</p></details><details><summary>\u8D44\u6599\u6765\u6E90\u4E0E\u7F72\u540D</summary><ul>'+[["\u82F1\u8D85\u573A\u9986\u5BB9\u91CF","https://www.premierleague.com/en/news/4725666"],["\u65E0\u969C\u788D\u89C2\u8D5B\u6307\u5357","https://www.mancity.com/meta/media/qjpefmyj/etihad-access-statement-2627.pdf#page=21"],["\u5C4F\u5E55\u8BBE\u5907","https://www.unilumin.com/news/company-news/unilumin-joins-manchester-citys-asia-pre-season-tour-led-solutions-light-up-hong-kongs-kai-tak-sports-park.html"],["\u66FC\u57CE\u5B98\u65B9\u770B\u53F0\u56FE","https://www.mancity.com/meta/media/yevl4oh1/new-desktop-gold-price-map-2627.pdf"],["\u5317\u770B\u53F0\u7167\u7247","https://www.mancity.com/news/mens/north-stand-expansion-test-event-pass-man-city-63914903"],["\u573A\u8FB9\u53CC\u6392\u5C4F","https://www.mancity.com/news/club/manchester-city-has-today-announced-the-renewal-of-its-global-partnership-with-unilumin-63799261"],["\u4E1C\u770B\u53F0\u53F0\u9636\u5C4F","https://www.mancity.com/news/club/stair-media-partnership-man-city-63863540"],["\u66FC\u57CE\u5408\u4F5C\u540D\u5355","https://www.mancity.com/club/partners"],["\u4FF1\u4E50\u90E8\u5E74\u62A5","https://www.mancity.com/meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=61"],["\u66FC\u57CE\u5B98\u65B9\u961F\u5FBD","https://www.mancity.com/dist/images/logos/crest.svg"],["Arup \u7403\u573A\u7ED3\u6784\u8D44\u6599","https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2003-issue-1.pdf#page=27"],["Populous \u5317\u770B\u53F0\u6269\u5EFA","https://populous.com/showcases/etihad-stadium-expansion"],["\u73AF\u5883\u7F72\u6FC0\u5149\u96F7\u8FBE\u8D44\u6599","https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme-licence-info"],["Poly Haven \u5929\u7A7A\u548C\u6750\u8D28 \xB7 CC0","https://polyhaven.com/"],["ambientCG \u8349\u76AE\u5FAE\u8868\u9762 \xB7 CC0","https://ambientcg.com/view?id=Grass001"]].map(([i,e])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+e+'">'+i+"</a></li>").join("")+'</ul><p class="small">Contains Ordnance Survey data \xA9 Crown copyright and database right 2026.<br>\xA9 Environment Agency copyright and/or database right 2022. All rights reserved. <a target="_blank" rel="noopener" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a></p><p class="small">\u6807\u8BC6\u548C\u5546\u6807\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\u3002\u672C\u4F5C\u54C1\u672A\u83B7\u4FF1\u4E50\u90E8\u5B98\u65B9\u80CC\u4E66\u3002\u6A21\u578B\u4F7F\u7528 Blender \u548C Three.js \u5236\u4F5C\u3002</p></details><details><summary>\u6570\u636E\u4E0E\u5F00\u6E90\u8BB8\u53EF</summary><pre id="terms"></pre></details>',Pv=[["\u770B\u53F0",["home","broadcast","northbox","southdeck","accessible","detail","east","gallery"]],["\u573A\u8FB9",["walkout","bench","seats","corner","pitch","goal","post","grass","flag","net","press","lounge"]],["\u52A8\u6001\u5E7F\u544A",["led","ledTV","ledSteps","pixel","tv"]],["\u5EFA\u7B51",["aerial","overhead","cables","entry","spiral","pedestrian","ramp"]],["\u5317\u4FA7\u5E7F\u573A",["northair","square","northwalk","canopywalk","store","cladding","plazaview"]]],Lv=["low","auto","high"],lc=["day","gold","night","dawn","cloud"],Dv=["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"],Nv=()=>new URLSearchParams(location.hash.slice(1)),cc=i=>Math.round(i*1e4)/1e4,Bu=(i,e)=>{i.classList.toggle("active",e),i.setAttribute("aria-pressed",String(e))},Uv=()=>Qn?"":["localhost","127.0.0.1","[::1]"].includes(location.hostname)?"https://eastlands-matchday-3d.fengyankai306.chatgpt.site/":location.href.split("#")[0].split("?")[0];async function Fv(){Fu();let i=Le("screen");Le("retry").onclick=()=>location.reload();let e=R=>{Le("loading").style.opacity="1",Le("loading").hidden=!1,Le("loadText").textContent=R,Le("retry").hidden=!1,Le("loading").querySelector(".rule").hidden=!0};if(i.addEventListener("webglcontextlost",R=>{R.preventDefault(),e("\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u5E76\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F\u3002")}),!i.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})){e("\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge\uFF0C\u5E76\u6253\u5F00\u56FE\u5F62\u52A0\u901F\u3002");return}To(.13),await Oi();let t=await Tu(To);await Oi();let n=await Lu(i,t,To),s,r,a="",o=null,l=!0,c=!1,h=0,f=0,u=null,m=null,v=ac(t),_=new So(t,R=>P(R)),d=Le("panel"),p=Le("panelBody"),x=new Set,A=(R=!1)=>{document.body.classList.toggle("clean",R||c),document.body.classList.toggle("seated",c),Le("seatBar").hidden=!c,Vn()},M=0;n.boards.onchange=(R,ee)=>{let se=Le("programme");se&&document.activeElement!==se&&(se.value=ee);let be=Le("cue");be&&(be.style.backgroundColor=n.boards.entries[ee].bg,be.textContent=String(ee+1).padStart(2,"0"))};function w(){l=!0,clearTimeout(M),h||(h=requestAnimationFrame(b))}function b(R){h=0;let ee=Math.min(.095,Math.max(0,(R-(f||R))*.001));if(f=R,!!s){if(x.size&&!a){let se=+x.has("ArrowRight")-x.has("ArrowLeft"),be=+x.has("ArrowUp")-x.has("ArrowDown");(se||be)&&s.rotate(-se*ee*330,be*ee*320)}if(s.tour&&r&&r.update(ee),(s.tween||l||s.tour&&!s.held)&&(s.update(R),n.boards.advance(R),n.uniforms.clockTime.value=R*.001,n.inMotion=!!s.tween||s.tour&&!s.held,n.draw(),l=!1),s.tween||s.tour&&!s.held||x.size)w();else{f=0;let se=n.camera.position;if(n.boards.active&&!document.hidden&&!s.held&&Math.abs(se.x)<95&&Math.abs(se.z)<128&&se.y<87){let be=n.quality==="low"?12:n.compact?18:30;M=setTimeout(w,Math.max(2,1e3/be-(performance.now()-R)-7))}}}}function g(){if(!s)return;let R=s.seat,ee=s.id,[se,be]=ur[ee]||["\u4F0A\u8482\u54C8\u5FB7\u7403\u573A","\u81EA\u7531\u89C6\u89D2"],nt=!!R,Be=R?.id??{northbox:236,southdeck:115,home:126,detail:5,bench:26,goal:16,walkout:26,corner:11}[ee];if(R){let $e=t.parts.get(R.id);se=hr[$e.zone],be=Ao(R),o=R,Le("seatLabel").textContent=Ao(R)}Le("location").textContent=se,Le("locRow").textContent=be,Le("locTag").textContent=nt?yo[t.parts.get(R.id).layer]+" \xB7 "+(s.standing?"\u7AD9\u7ACB":"\u5C31\u5EA7"):s.tour?"\u7403\u573A\u5BFC\u89C8":"\u5F53\u524D\u89C6\u89D2",Le("miniMap").innerHTML=v(Be,!0);for(let $e of oc("#nav button")){let xt=s.tour?"tour":s.mode==="orbit"?"aerial":nt?"map":ee==="home"?"home":"views";Bu($e,($e.dataset.act||$e.dataset.panel)===(a||xt))}for(let $e of oc("[data-time]"))Bu($e,$e.dataset.time===n.timeOfDay);Le("seatActions").hidden=!nt||s.tour||!!a,Le("tourActions").hidden=!s.tour||!!a,Le("roof").hidden=s.mode!=="orbit"||s.tour||!!a,Le("roof").querySelector("span").textContent=n.roof?"\u9690\u85CF\u5C4B\u9876":"\u663E\u793A\u5C4B\u9876";for(let $e of oc('[data-act="stand"] span'))$e.textContent=s.standing?"\u5750\u4E0B":"\u7AD9\u7ACB";document.body.classList.toggle("viewing",s.tour),Ou(Cv('[data-act="hold"]'),s.held?"play":"pause"),(nt||s.tour||a)&&Ms(),Vn()}s=new _o(n,g,w),r=new wo(s,(R,ee)=>{Le("chapter").textContent=_i(R+1,2)+"\u3000"+ee});function y(){a&&(d.hidden=!0,Le("dimmer").hidden=!0,a="",p.replaceChildren(),m?.isConnected&&m.focus({preventScroll:!0}),m=null,g(),w())}function P(R,ee=!1){y(),s.stop(),s.sit(R,ee)}function C(){c&&(c=!1,A(!1),g())}function L(R){y(),C(),t.spots[R]&&(s.base.set(0,13,0),s.go(R))}function F(R){lc.includes(R)&&(R!==n.timeOfDay&&n.setTime(R),g(),w())}function D(){Vn(),x.clear(),s.pointers.clear()}function z(){if(y(),c){C();return}s.stop();let R=s.seat||o||t.lookup.get(126*1e4+700+10);if(!R){let ee=[...t.parts.get(126).rows.values()][5];R=ee[Math.floor(ee.length*.5)]}c=!0,A(),P(R),g()}function H(R){if(!s.seat)return;let ee={left:[-1,0],right:[1,0],forward:[0,-1],back:[0,1]};s.changePlace(...ee[R])||Xt("\u5DF2\u5230\u672C\u533A\u8FB9\u7F18\uFF0C\u53EF\u7528\u5EA7\u4F4D\u56FE\u5207\u6362\u5206\u533A")}function X(R,ee,se){return'<div class="switcher">'+R.map(([be,nt,Be])=>"<button "+se+'="'+be+'" class="'+(be===ee?"active":"")+'">'+(Be?ki(Be):"")+nt+"</button>").join("")+"</div>"}let B=(R,ee,se)=>'<div class="simple">'+R+'<button data-toggle="'+ee+'" role="switch" aria-checked="'+se+'" class="'+(se?"active":"")+'">'+(se?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED")+"</button></div>";function Y(){let R=n.quality,ee='<div class="cleanline"><h3>\u6E32\u67D3\u753B\u8D28</h3></div>'+X([["low","\u6D41\u7545"],["auto","\u81EA\u52A8"],["high","\u8D85\u6E05"]],R,"data-quality")+'<p class="small">'+(R==="high"?n.enhanced?"\u5DF2\u8F7D\u5165 4K \u6750\u8D28\u4E0E\u7CBE\u7EC6\u9634\u5F71":"\u6B63\u5728\u8F7D\u5165 4K \u8868\u9762\u7EC6\u8282\u2026":R==="low"?"\u51CF\u5C11\u8FDC\u5904\u7EC6\u8282\u548C\u6E32\u67D3\u5F00\u9500\uFF0C\u4FDD\u7559\u7ACB\u4F53\u8349\u53F6\u3002":"\u6839\u636E\u8BBE\u5907\u5206\u8FA8\u7387\u9009\u62E9\u753B\u8D28\u3002\u8D85\u6E05\u6A21\u5F0F\u4F1A\u52A0\u8F7D\u989D\u5916\u7684 4K \u6750\u8D28\u3002")+'</p><div class="line"></div><div class="lightRange"><label for="compensate">\u66DD\u5149\u8865\u507F</label><output id="evReadout">'+n.uniforms.exposure.value.toFixed(1)+' EV</output><input id="compensate" type="range" min="-1.4" max="1.4" step="0.1" value="'+n.uniforms.exposure.value+'"><button class="evReset" data-act="ev0">\u590D\u4F4D</button></div><div class="line"></div>'+B("\u52A8\u6001\u5E7F\u544A\u5C4F","ads",n.boards.active)+'<div class="actRow adControl">'+ni("adBefore","\u4E0A\u4E00\u7EC4","prev")+'<div class="programPicker"><span id="cue" aria-hidden="true" style="background:'+n.boards.entries[n.boards.index].bg+'">'+String(n.boards.index+1).padStart(2,"0")+'</span><select aria-label="\u9009\u62E9\u8F6E\u64AD\u753B\u9762" id="programme">'+n.boards.entries.map((nt,Be)=>'<option value="'+Be+'" '+(Be===n.boards.index?"selected":"")+">"+nt.title+({6:" \xB7 \u91D1",12:" \xB7 \u6D45\u84DD",15:" \xB7 \u961F\u5FBD"}[Be]||"")+"</option>").join("")+"</select>"+ki("down")+"</div>"+ni("adNext","\u4E0B\u4E00\u7EC4","next")+"</div>"+X([["adAuto","\u81EA\u52A8"],["adSingle","\u5206\u6392"],["adDouble","\u62FC\u63A5"]],["adAuto","adSingle","adDouble"][n.boards.layoutMode.value],"data-act")+'<p class="small">\u70B9\u54C1\u724C\u540D\u5207\u6362\u753B\u9762\u3002\u8F6C\u64AD\u5E2D\u53EF\u770B\u53CC\u6392\u62FC\u63A5\uFF0C\u4F4E\u673A\u4F4D\u53EF\u770B\u5206\u6392\u5168\u56FE\u3002\u8F6E\u64AD\u4E3A\u6A21\u62DF\u7F16\u6392\u3002</p><div class="line"></div>'+B("\u89D2\u5C4F \xB7 \u573A\u5185\u8F6C\u64AD","wall",n.wall.active)+B("\u4E09\u7EF4\u8349\u53F6","turf",n.grass.active)+B("\u955C\u5934\u4E0E\u63A5\u89E6\u9634\u5F71","film",n.lens.active)+(n.lens.hdr?B("\u706F\u5149\u8F89\u5149","halo",n.lens.halo):"")+B("\u5FAE\u8DDD\u666F\u6DF1","dof",n.lens.bokeh)+B("\u7A7A\u6C14\u900F\u5149","haze",n.lens.haze)+(s.mode==="orbit"?B("\u5C4B\u9876\u7ED3\u6784","roof",n.roof):"")+'<div class="line"></div><div class="actRow">'+ni("capture","\u62CD\u7167","camera")+ni("share","\u5206\u4EAB","share")+ni("help","\u5E2E\u52A9","info")+'</div><div class="actRow">'+ni("hide","\u9690\u85CF\u754C\u9762","hide")+ni("full","\u5168\u5C4F","full")+"</div>",se=p.scrollTop;p.innerHTML=ee,p.scrollTop=se;let be=Le("programme");be.onchange=()=>{n.boards.select(+be.value),w()},be.onblur=()=>{be.value=n.boards.index}}function q(){let R=new URLSearchParams,ee=s.seat;return R.set("v",s.id),R.set("l",n.timeOfDay),n.uniforms.exposure.value&&R.set("ev",n.uniforms.exposure.value),n.wall.active||R.set("tv","0"),R.set("led",n.boards.t.toFixed(2)),n.boards.active||R.set("pause","1"),n.boards.layoutMode.value&&R.set("bands",n.boards.layoutMode.value),ee&&(R.set("s",[ee.id,ee.row,ee.no].join(".")),s.standing&&R.set("up","1")),s.mode==="orbit"?(R.set("o",[s.radius,s.base.x,s.base.z].map(cc).join(",")),n.roof||R.set("roof","0")):ee||R.set("p",s.eye.toArray().map(cc).join(",")),R.set("a",[s.az,s.tilt,s.fov].map(cc).join(",")),c&&R.set("seat","1"),Uv()+"#"+R.toString().replaceAll("%2C",",")}function Q(){let R=Nv();if(!R.has("v"))return;n.uniforms.exposure.value=ti(+R.get("ev")||0,-1.4,1.4),R.has("led")&&(n.wall.active=R.get("tv")!=="0",n.boards.active=R.get("pause")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,n.boards.t=ti(+R.get("led")||0,0,136),n.boards.last=0,n.boards.paint(n.boards.t),n.boards.layoutMode.value=ti(Math.round(+R.get("bands"))||0,0,2));let ee=R.get("s")?.split(".").map(Number),se=ee?.length===3?t.lookup.get(ee[0]*1e4+ee[1]*100+ee[2]):null;se?(s.standing=R.get("up")==="1",s.sit(se,!0),c=R.get("seat")==="1",A(c)):Object.hasOwn(t.spots,R.get("v"))&&s.go(R.get("v"),!0);function be(xt){let Mt=R.get(xt)?.split(",").map(Number);return Mt?.length===3&&Mt.every(Dt=>Number.isFinite(Dt)&&Math.abs(Dt)<2200)?Mt:null}let nt=be("a"),Be=be("o"),$e=be("p");nt&&(s.az=nt[0],s.tilt=ti(nt[1],-1.57,1.565),s.fov=ti(nt[2],6,103)),s.mode==="orbit"&&Be?(s.radius=ti(Be[0],60,1470),s.base.x=ti(Be[1],-125,125),s.base.z=ti(Be[2],-174,174),n.roof!==(R.get("roof")!=="0")&&n.setRoof(R.get("roof")!=="0")):!se&&$e&&$e[1]>.018&&$e[1]<330&&Math.abs($e[0])<501&&Math.abs($e[2])<501&&s.eye.fromArray($e),F(R.get("l")),g(),w()}function pe(R){if(a===R){y();return}if(a||(m=document.activeElement),s.tour&&!s.held&&(s.held=!0),D(),a=R,d.hidden=!1,Le("dimmer").hidden=!1,d.classList.toggle("right",["settings","help","share","capture"].includes(R)),Le("panelTitle").textContent={map:"\u9009\u62E9\u5EA7\u4F4D",views:"\u5207\u6362\u673A\u4F4D",settings:"\u753B\u9762\u8BBE\u7F6E",help:"\u6E38\u89C8\u6307\u5357",share:"\u5206\u4EAB\u5F53\u524D\u89C6\u89D2",capture:"\u62CD\u6444\u7403\u573A"}[R],p.replaceChildren(),R==="map"&&(!o&&s.id==="northbox"?_.id=236:!o&&s.id==="southdeck"&&(_.id=115),_.draw(s.seat||o)),R==="views"&&(p.innerHTML='<div class="rows">'+Pv.map(([ee,se])=>"<h3>"+ee+"</h3>"+se.filter(be=>t.spots[be]&&ur[be]).map(be=>{let[nt,Be,$e]=ur[be];return'<button class="row '+(s.id===be?"active":"")+'" data-spot="'+be+'">'+ki($e)+"<div><strong>"+nt+"</strong><span>"+Be+"</span></div></button>"}).join("")).join("")+"</div>"),R==="settings"&&Y(),R==="help"&&(p.innerHTML=Iv,Le("terms").textContent=Le("acknowledgments")?.textContent||""),R==="share"){let ee=q(),se=ee.startsWith("http");p.innerHTML="<p>"+(se?"\u590D\u5236\u94FE\u63A5\u540E\uFF0C\u5BF9\u65B9\u5C06\u4ECE\u5F53\u524D\u673A\u4F4D\u548C\u5149\u7167\u8FDB\u5165\u3002":"\u5C06\u8FD9\u4E00\u6BB5\u89C6\u89D2\u7801\u4E0E\u79BB\u7EBF\u7F51\u9875\u4E00\u8D77\u53D1\u9001\u3002\u5BF9\u65B9\u6253\u5F00\u540C\u4E00\u6587\u4EF6\u540E\uFF0C\u53EF\u5728\u6B64\u7C98\u8D34\u89C6\u89D2\u7801\u3002")+'</p><input readonly id="shareField" aria-label="\u5F53\u524D\u89C6\u89D2"><button class="primary" data-act="copy">\u590D\u5236'+(se?"\u94FE\u63A5":"\u89C6\u89D2\u7801")+"</button>"+(se?"":'<h3>\u6253\u5F00\u670B\u53CB\u7684\u89C6\u89D2</h3><input id="shareCode" aria-label="\u8F93\u5165\u89C6\u89D2\u7801"><div class="actRow">'+ni("openCode","\u6253\u5F00\u89C6\u89D2","eye")+"</div>"),Le("shareField").value=ee,Le("shareField").onclick=()=>{Le("shareField").select()}}p.scrollTop=0,g()}async function ye(R){if(Lv.includes(R)&&!(n.quality===R&&R!=="high"))try{let ee=n.setQuality(R);a==="settings"&&Y(),await ee,n.quality===R&&Xt(R==="high"?"4K \u6750\u8D28\u5DF2\u8F7D\u5165":R==="low"?"\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u81EA\u52A8\u753B\u8D28")}catch{console.warn("High detail maps unavailable"),Xt("\u6709\u9AD8\u6E05\u6750\u8D28\u672A\u8F7D\u5165\uFF0C\u6B63\u5728\u4F7F\u7528\u57FA\u7840\u6750\u8D28\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{a==="settings"&&Y(),w()}}function ke(R){R==="roof"?n.setRoof(!n.roof):R==="ads"?(n.boards.active=!n.boards.active,n.boards.last=0):R==="wall"?(n.wall.active=!n.wall.active,n.wall.key=""):R==="turf"?n.grass.active=!n.grass.active:R==="dof"?n.lens.bokeh=!n.lens.bokeh:R==="film"?n.lens.active=!n.lens.active:R==="halo"?n.lens.halo=!n.lens.halo:R==="haze"&&(n.lens.haze=!n.lens.haze),["film","haze","halo","dof"].includes(R)&&n.quality==="low"&&Xt("\u5207\u56DE\u81EA\u52A8\u6216\u8D85\u6E05\u753B\u8D28\u5373\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),["film","haze","halo","dof"].includes(R)&&n.compact&&n.quality==="auto"&&Xt("\u5728\u89E6\u5C4F\u8BBE\u5907\u4E0A\u9009\u62E9\u8D85\u6E05\u753B\u8D28\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),a==="settings"&&Y(),g(),w()}async function J(){y(),s.tour&&(s.held=!0),g(),Xt("\u6B63\u5728\u751F\u6210\u65E0\u754C\u9762\u7167\u7247\u2026"),await Oi();let R=n.renderer,ee=new We;R.getDrawingBufferSize(ee);let se=n.compact?2290:3840;se=Math.min(se,R.capabilities.maxTextureSize);let be=Math.min(3.6,se/Math.max(i.clientWidth,i.clientHeight)),nt=R.getPixelRatio(),Be;try{be>nt&&R.setPixelRatio(be),s.update(performance.now()),n.draw(),Be=await new Promise(Dt=>i.toBlob(Dt,"image/jpeg",.96))}finally{R.setPixelRatio(nt),n.size(),w()}if(!Be){Xt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247");return}u&&URL.revokeObjectURL(u),u=URL.createObjectURL(Be);let xt="Etihad-"+(s.seat?"seat-"+[s.seat.id,s.seat.row,s.seat.no].join("-"):s.id)+"-"+n.timeOfDay+".jpg",Mt=document.createElement("a");Mt.href=u,Mt.download=xt,n.compact?(pe("capture"),p.innerHTML='<img alt="\u5F53\u524D\u7403\u573A\u89C6\u89D2" class="preview"><div class="actRow">'+ni("download","\u4FDD\u5B58\u7167\u7247","camera")+'</div><p class="small">\u4E5F\u53EF\u4EE5\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C\u3002</p>',p.querySelector("img").src=u,p.querySelector("button").onclick=()=>Mt.click()):Mt.click(),Xt("\u5DF2\u62CD\u6444 "+(s.seat?Ao(s.seat):ur[s.id]?.[0]||"\u7403\u573A"))}async function ce(){try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():(A(!0),Xt("\u5DF2\u9690\u85CF\u64CD\u4F5C\u680F\u3002\u70B9\u53F3\u4E0B\u89D2\u53EF\u6062\u590D\u3002"))}catch{A(!0),Xt("\u5DF2\u5207\u6362\u81F3\u65E0\u754C\u9762\u89C6\u56FE")}}function Me(R){if(Ms(),Vn(),R==="close")return y();if(R==="ev0"){n.uniforms.exposure.value=0,Y(),w();return}if(R==="adBefore"||R==="adNext"){n.boards.change(R==="adNext"?1:-1),w();return}if(["adAuto","adSingle","adDouble"].includes(R)){n.boards.layoutMode.value=["adAuto","adSingle","adDouble"].indexOf(R),Y(),w();return}if(R==="help"||R==="share")return pe(R);if(R==="mapSeat")return pe("map");if(R==="copy")return Rv(Le("shareField").value).then(ee=>{ee?Xt("\u89C6\u89D2\u5DF2\u590D\u5236"):(Le("shareField").select(),Xt("\u5DF2\u9009\u4E2D\u89C6\u89D2\uFF0C\u8BF7\u624B\u52A8\u590D\u5236"))});if(R==="openCode"){let ee=Le("shareCode").value.trim();if(!ee.includes("#v=")||ee.length>620){Xt("\u8BF7\u586B\u5165\u5B8C\u6574\u7684\u89C6\u89D2\u7801");return}let se=ee.slice(ee.indexOf("#"));y(),se===location.hash?Q():location.hash=se;return}if(R==="capture")return J().catch(()=>Xt("\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u6D41\u7545\u753B\u8D28"));if(R==="full")return y(),ce();if(R==="hide"){y(),C(),A(!document.body.classList.contains("clean"));return}if(R==="immerse")return z();if(R==="aerial"||R==="home")return L(R);if(R==="tour"){y(),C(),s.tour?r.stop():r.start();return}if(R==="hold"){s.held=!s.held,Le("flash").style.opacity=0,g(),w();return}if(R==="prev"||R==="next"){r.show(r.index+(R==="prev"?-1:1)),Le("flash").style.opacity=0;return}if(R==="in"||R==="out")return s.zoom(R==="in"?-.215:.215);if(R==="reset"){s.reset(),g();return}if(R==="roof")return ke("roof");if(["left","right","forward","back"].includes(R))return H(R);if(R==="stand"&&s.seat){s.standing=!s.standing,s.sit(s.seat),g();return}}p.addEventListener("input",R=>{R.target.id==="compensate"&&(n.uniforms.exposure.value=+R.target.value,Le("evReadout").textContent=(+R.target.value).toFixed(1)+" EV",w())}),document.addEventListener("click",R=>{let ee=R.target.closest("button");if(!ee)return;let se=ee.dataset;if(se.act)return Me(se.act);if(se.panel)return pe(se.panel);if(se.time)return F(se.time);if(se.spot)return L(se.spot);if(se.quality)return ye(se.quality);if(se.toggle)return ke(se.toggle)}),Le("dimmer").onclick=y,i.oncontextmenu=R=>R.preventDefault();let Ee=!1,ae=null,De=0,st=s.pointers;function Ie(){let[R,ee]=[...st.values()];return{x:(R.x+ee.x)/2,y:(R.y+ee.y)/2,d:Math.max(1,Math.hypot(R.x-ee.x,R.y-ee.y))}}function tt(R,ee){if(c||s.tour||document.body.classList.contains("clean")||s.tween||a)return;let se=s.pick(R,ee);if(!se)return Vn();let be=Le("seatHover");if(se.b<55||se.a<72||se.a>innerWidth-72)return Vn();be.hidden=!1,be.style.left=se.a+"px",be.style.top=se.b-18+"px",be.firstElementChild.textContent=Ao(se.p),i.classList.add("seat")}i.addEventListener("pointerdown",R=>{R.button!==0&&R.button!==2||(i.focus({preventScroll:!0}),i.setPointerCapture(R.pointerId),st.size?Ee=!0:(Ee=!1,ae={x:R.clientX,y:R.clientY,t:performance.now()}),Vn(),st.set(R.pointerId,{x:R.clientX,y:R.clientY}))}),i.addEventListener("pointermove",R=>{let ee=R.clientX,se=R.clientY,be=st.get(R.pointerId);if(!be){R.pointerType==="mouse"&&performance.now()-De>48&&(De=performance.now(),tt(ee,se));return}ae&&Math.hypot(ae.x-ee,ae.y-se)>4.5&&(Ee=!0);let nt=st.size===2,Be=nt?Ie():null;if(st.set(R.pointerId,{x:ee,y:se}),!!Ee)if(Ms(),nt){let $e=Ie();s.mode==="orbit"&&s.pan($e.x-Be.x,$e.y-Be.y),s.zoom(Math.log(Be.d/$e.d))}else st.size===1&&(R.buttons&2||R.shiftKey?s.pan(ee-be.x,se-be.y):s.rotate(ee-be.x,se-be.y))}),i.addEventListener("pointerup",R=>{let ee=ae&&!Ee&&st.size===1&&performance.now()-ae.t<520&&R.button===0;if(st.delete(R.pointerId),st.size||(ae=null),ee&&!c&&!s.tour&&!s.tween){let se=s.pick(R.clientX,R.clientY);se&&se.p!==s.seat&&P(se.p)}}),i.addEventListener("pointercancel",D),i.addEventListener("pointerleave",Vn),i.addEventListener("wheel",R=>{R.preventDefault(),Ms(),Vn(),s.zoom(ti(R.deltaY*(R.deltaMode===1?.03:R.ctrlKey?.011:.00119),-.39,.39))},{passive:!1}),addEventListener("keydown",R=>{if(R.key==="Escape"){a?y():c?C():document.body.classList.contains("clean")?A(!1):s.tour?r.stop():s.go("home");return}if(a||R.ctrlKey||R.altKey||R.metaKey||R.target.matches("input,select,textarea"))return;if(Dv.includes(R.key)){R.preventDefault(),x.add(R.key),Ms(),Vn(),w();return}if(R.key===" "&&R.target.matches("button:focus-visible"))return;let ee=R.key.toLowerCase(),se={r:"reset",h:"hide",f:"full","+":"in","=":"in","-":"out",a:"left",d:"right",s:"back",w:"forward"," ":"stand"}[ee];se?(R.preventDefault(),(!R.repeat||["in","out"].includes(se))&&Me(se)):lc[+ee-1]&&F(lc[+ee-1])}),addEventListener("keyup",R=>x.delete(R.key)),addEventListener("blur",D),addEventListener("hashchange",()=>{y(),C(),s.stop(),Q()}),addEventListener("resize",()=>{n.size(),s.mode==="orbit"&&!s.tween&&(s.radius=Math.max(s.radius,213/n.camera.aspect)),g(),w()}),document.addEventListener("visibilitychange",()=>{D(),f=0,n.boards.last=0,clearTimeout(M),document.hidden||w()}),Q(),g(),s.update(performance.now()),n.draw(),To(1),await Oi(),document.body.dataset.ready="yes",Le("loading").style.opacity=0,setTimeout(()=>Le("loading").hidden=!0,375),setTimeout(Ms,7200),w(),globalThis.STADIUM_CHECK&&globalThis.STADIUM_CHECK({w:n,nav:s,tour:r,plan:_,positionURL:q,restore:Q,travel:L,draw:w,refresh:g,enterSeat:P})}Fv().catch(i=>{document.body.dataset.ready="error",Le("loading").hidden=!1,Le("loading").style.opacity="1",Le("loadText").textContent="\u7403\u573A\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u6216\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",Le("retry").hidden=!1,console.error(i?.stack||i?.message||"Loading interrupted")});})();
