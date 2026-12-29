(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sh=0,al=1,rh=2;var er=1,ah=2,vs=3,xi=0,kt=1,ft=2,Ui=0,xs=1,tr=2,ol=3,ll=4,oh=5;var Fi=100,lh=101,ch=102,hh=103,uh=104,fh=200,dh=201,ph=202,mh=203,cl=204,hl=205,gh=206,vh=207,xh=208,yh=209,_h=210,Mh=211,bh=212,Sh=213,wh=214,Zr=0,Jr=1,$r=2,os=3,Kr=4,jr=5,Qr=6,ea=7,ul=0,Th=1,Ah=2,On=0,fl=1,dl=2,pl=3,ml=4,gl=5,vl=6,xl=7;var yl=300,Qn=301,yi=302,nr=303,ir=304,ls=1e3,Dn=1001,ta=1002,tt=1003,ba=1004;var _l=1005;var pt=1006,Eh=1007;var on=1008;var Vt=1009,Ml=1010,bl=1011,ys=1012,Sa=1013,Pt=1014,ln=1015,Gt=1016,wa=1017,Ta=1018,Oi=1020,Sl=35902,wl=35899,Tl=1021,Al=1022,cn=1023,Nn=1026,Bn=1027,_s=1028,Aa=1029,_i=1030,Ea=1031;var Ca=1033,sr=33776,rr=33777,ar=33778,or=33779,Ra=35840,Ia=35841,Pa=35842,Da=35843,La=36196,Na=37492,Ua=37496,Fa=37488,Oa=37489,lr=37490,Ba=37491,za=37808,ka=37809,Va=37810,Ga=37811,Ha=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,$a=37819,Ka=37820,ja=37821,Qa=36492,eo=36494,to=36495,no=36283,io=36284,cr=36285,so=36286;var Os=2300,na=2301,Xr=2302,el=2303,tl=2400,nl=2401,il=2402;var Ch=3200;var El=0,Rh=1,ei="",rn="srgb",Bs="srgb-linear",zs="linear",ct="srgb";var qr=7680;var Ih=519,Ph=512,Dh=513,Lh=514,Cl=515,Nh=516,Uh=517,Rl=518,Il=519,Fh=35044,zn=35048;var Pl="300 es",pn=2e3,ks=2001;function rf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(af.Float16Array=Float16Array);function of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=cs("canvas");return i.style.display="block",i}var Ic={},hs=null;function Dl(...i){let e="THREE."+i.shift();hs?hs("log",e,...i):console.log(e,...i)}function Bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Bh(i);let e="THREE."+i.shift();if(hs)hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=Bh(i);let e="THREE."+i.shift();if(hs)hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ln(...i){let e=i.join(" ");e in Ic||(Ic[e]=!0,Be(...i))}function zh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kh={[Zr]:Zr,[$r]:Qr,[Kr]:Kr,[os]:jr,[Jr]:Jr,[Qr]:$r,[ea]:ea,[jr]:os},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pc=1234567,Us=Math.PI/180,us=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Ll(i,e){return(i%e+e)%e}function lf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cf(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function hf(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function uf(i,e=1){return e-Math.abs(Ll(i,e*2)-e)}function ff(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mf(i,e){return i+Math.random()*(e-i)}function gf(i){return i*(.5-Math.random())}function vf(i){i!==void 0&&(Pc=i);let e=Pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xf(i){return i*Us}function yf(i){return i*us}function _f(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function hr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),g=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*g,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:Us,RAD2DEG:us,generateUUID:Ms,clamp:et,euclideanModulo:Ll,mapLinear:lf,inverseLerp:cf,lerp:Fs,damp:hf,pingpong:uf,smoothstep:ff,smootherstep:df,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:vf,degToRad:xf,radToDeg:yf,isPowerOfTwo:_f,ceilPowerOfTwo:Mf,floorPowerOfTwo:hr,setQuaternionFromProperEuler:bf,normalize:Gh,denormalize:Vh},zl=class zl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zl.prototype.isVector2=!0;var Ge=zl,Fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],g=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==g||h!==m){let f=l*u+c*g+h*m+d*y;f<0&&(u=-u,g=-g,m=-m,y=-y,f=-f);let p=1-o;if(f<.9995){let x=Math.acos(f),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+u*o,c=c*p+g*o,h=h*p+m*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+m*o,d=d*p+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],g=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*g-c*u,e[t+1]=l*m+h*u+c*d-o*g,e[t+2]=c*m+h*g+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*g*m,this._y=c*g*d-u*h*m,this._z=c*h*m+u*g*d,this._w=c*h*d-u*g*m;break;case"YXZ":this._x=u*h*d+c*g*m,this._y=c*g*d-u*h*m,this._z=c*h*m-u*g*d,this._w=c*h*d+u*g*m;break;case"ZXY":this._x=u*h*d-c*g*m,this._y=c*g*d+u*h*m,this._z=c*h*m+u*g*d,this._w=c*h*d-u*g*m;break;case"ZYX":this._x=u*h*d-c*g*m,this._y=c*g*d+u*h*m,this._z=c*h*m-u*g*d,this._w=c*h*d+u*g*m;break;case"YZX":this._x=u*h*d+c*g*m,this._y=c*g*d+u*h*m,this._z=c*h*m-u*g*d,this._w=c*h*d-u*g*m;break;case"XZY":this._x=u*h*d-c*g*m,this._y=c*g*d-u*h*m,this._z=c*h*m+u*g*d,this._w=c*h*d+u*g*m;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kl=class kl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kl.prototype.isVector3=!0;var O=kl,Lo=new O,Dc=new Fn,Vl=class Vl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],g=n[5],m=n[8],y=s[0],f=s[3],p=s[6],x=s[1],w=s[4],M=s[7],S=s[2],b=s[5],v=s[8];return r[0]=a*y+o*x+l*S,r[3]=a*f+o*w+l*b,r[6]=a*p+o*M+l*v,r[1]=c*y+h*x+d*S,r[4]=c*f+h*w+d*b,r[7]=c*p+h*M+d*v,r[2]=u*y+g*x+m*S,r[5]=u*f+g*w+m*b,r[8]=u*p+g*M+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,g=c*r-a*l,m=t*d+n*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(e,t)),this}rotate(e){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-e)),this}translate(e,t){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vl.prototype.isMatrix3=!0;var ke=Vl,No=new ke,Lc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:e,whitePoint:n,transfer:zs,toXYZ:Lc,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Lc,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var it=Sf();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=cs("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wf=0,fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Tf=0,Fo=new O,Kt=class i extends Un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=pt,a=on,o=cn,l=Vt,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ms(),this.name="",this.source=new fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=yl;Kt.DEFAULT_ANISOTROPY=1;var Gl=class Gl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],m=l[9],y=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(g+1)/2,S=(p+1)/2,b=(h+u)/4,v=(d+y)/4,_=(m+f)/4;return w>M&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=_/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-m)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gl.prototype.isVector4=!0;var st=Gl,sa=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xt=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tt,this.minFilter=tt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tt,this.minFilter=tt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ma=class Ma{constructor(e,t,n,s,r,a,o,l,c,h,d,u,g,m,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,g,m,y,f)}set(e,t,n,s,r,a,o,l,c,h,d,u,g,m,y,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=g,p[7]=m,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=g+m*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=m+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*d,m=c*h,y=c*d;t[0]=u+y*o,t[4]=m*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-m,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*d,m=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=m+g*o,t[1]=g+m*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=m*c-g,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=g*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=m*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,g=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=g*d-m,t[2]=m*d-g,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Af,e,Ef)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),oi.crossVectors(n,nn),oi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),oi.crossVectors(n,nn)),oi.normalize(),yr.crossVectors(nn,oi),s[0]=oi.x,s[4]=yr.x,s[8]=nn.x,s[1]=oi.y,s[5]=yr.y,s[9]=nn.y,s[2]=oi.z,s[6]=yr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],g=n[13],m=n[2],y=n[6],f=n[10],p=n[14],x=n[3],w=n[7],M=n[11],S=n[15],b=s[0],v=s[4],_=s[8],P=s[12],E=s[1],R=s[5],F=s[9],L=s[13],B=s[2],G=s[6],Y=s[10],W=s[14],q=s[3],V=s[7],Z=s[11],ce=s[15];return r[0]=a*b+o*E+l*B+c*q,r[4]=a*v+o*R+l*G+c*V,r[8]=a*_+o*F+l*Y+c*Z,r[12]=a*P+o*L+l*W+c*ce,r[1]=h*b+d*E+u*B+g*q,r[5]=h*v+d*R+u*G+g*V,r[9]=h*_+d*F+u*Y+g*Z,r[13]=h*P+d*L+u*W+g*ce,r[2]=m*b+y*E+f*B+p*q,r[6]=m*v+y*R+f*G+p*V,r[10]=m*_+y*F+f*Y+p*Z,r[14]=m*P+y*L+f*W+p*ce,r[3]=x*b+w*E+M*B+S*q,r[7]=x*v+w*R+M*G+S*V,r[11]=x*_+w*F+M*Y+S*Z,r[15]=x*P+w*L+M*W+S*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],g=e[14],m=e[3],y=e[7],f=e[11],p=e[15],x=l*g-c*u,w=o*g-c*d,M=o*u-l*d,S=a*g-c*h,b=a*u-l*h,v=a*d-o*h;return t*(y*x-f*w+p*M)-n*(m*x-f*S+p*b)+s*(m*w-y*S+p*v)-r*(m*M-y*b+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],g=e[11],m=e[12],y=e[13],f=e[14],p=e[15],x=t*o-n*a,w=t*l-s*a,M=t*c-r*a,S=n*l-s*o,b=n*c-r*o,v=s*c-r*l,_=h*y-d*m,P=h*f-u*m,E=h*p-g*m,R=d*f-u*y,F=d*p-g*y,L=u*p-g*f,B=x*L-w*F+M*R+S*E-b*P+v*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=(o*L-l*F+c*R)*G,e[1]=(s*F-n*L-r*R)*G,e[2]=(y*v-f*b+p*S)*G,e[3]=(u*b-d*v-g*S)*G,e[4]=(l*E-a*L-c*P)*G,e[5]=(t*L-s*E+r*P)*G,e[6]=(f*M-m*v-p*w)*G,e[7]=(h*v-u*M+g*w)*G,e[8]=(a*F-o*E+c*_)*G,e[9]=(n*E-t*F-r*_)*G,e[10]=(m*b-y*M+p*x)*G,e[11]=(d*M-h*b-g*x)*G,e[12]=(o*P-a*R-l*_)*G,e[13]=(t*R-n*P+s*_)*G,e[14]=(y*w-m*S-f*x)*G,e[15]=(h*S-d*w+u*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,g=r*h,m=r*d,y=a*h,f=a*d,p=o*d,x=l*c,w=l*h,M=l*d,S=n.x,b=n.y,v=n.z;return s[0]=(1-(y+p))*S,s[1]=(g+M)*S,s[2]=(m-w)*S,s[3]=0,s[4]=(g-M)*b,s[5]=(1-(u+p))*b,s[6]=(f+x)*b,s[7]=0,s[8]=(m+w)*v,s[9]=(f-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,d=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===pn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ks)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===pn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ks)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ma.prototype.isMatrix4=!0;var Ze=Ma,qi=new O,Mn=new Ze,Af=new O(0,0,0),Ef=new O(1,1,1),oi=new O,yr=new O,nn=new O,Uc=new Ze,Fc=new Fn,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cf=0,Oc=new O,Yi=new Fn,qn=new Ze,_r=new O,Rs=new O,Rf=new O,If=new Fn,Bc=new O(1,0,0),zc=new O(0,1,0),kc=new O(0,0,1),Vc={type:"added"},Pf={type:"removed"},Zi={type:"childadded",child:null},Oo={type:"childremoved",child:null},Bo=!0,zo=!0,jt=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ui,n=new Fn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ke}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Bo,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Rs,_r,this.up):qn.lookAt(_r,Rs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(qn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vc),Zi.child=e,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,If,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),g=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=e}};jt.DEFAULT_UP=new O(0,1,0);var Pi=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),p=this._getHandJoint(c,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,m=.005;c.inputState.pinching&&u>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ll(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ko(a,r,e+1/3),this.g=ko(a,r,e),this.b=ko(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return it.workingToColorSpace(Yt.copy(this),e),Math.round(et(Yt.r*255,0,255))*65536+Math.round(et(Yt.g*255,0,255))*256+Math.round(et(Yt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=rn){it.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(Ai),bn.s===0&&(bn.h=Ai.h),Ai.s===0&&(Ai.h=bn.h);let n=Fs(bn.h,Ai.h,t),s=Fs(bn.s,Ai.s,t),r=Fs(bn.l,Ai.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Je;Je.NAMES=Hh;var An=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new O,Yn=new O,Vo=new O,Zn=new O,Ji=new O,$i=new O,Gc=new O,Go=new O,Ho=new O,Wo=new O,Xo=new st,qo=new st,Yo=new st,Hs=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),Yn.subVectors(n,t),Vo.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Yn),l=Sn.dot(Vo),c=Yn.dot(Yn),h=Yn.dot(Vo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-g-m,m,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),Yn.subVectors(e,t),Sn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ji.subVectors(s,n),$i.subVectors(r,n),Go.subVectors(e,n);let l=Ji.dot(Go),c=$i.dot(Go);if(l<=0&&c<=0)return t.copy(n);Ho.subVectors(e,s);let h=Ji.dot(Ho),d=$i.dot(Ho);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ji,a);Wo.subVectors(e,r);let g=Ji.dot(Wo),m=$i.dot(Wo);if(m>=0&&g<=m)return t.copy(r);let y=g*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector($i,o);let f=h*m-g*d;if(f<=0&&d-h>=0&&g-m>=0)return Gc.subVectors(r,s),o=(d-h)/(d-h+(g-m)),t.copy(s).addScaledVector(Gc,o);let p=1/(f+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Ji,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Is),br.subVectors(this.max,Is),Ki.subVectors(e.a,Is),ji.subVectors(e.b,Is),Qi.subVectors(e.c,Is),!Zo(Lf,Ki,ji,Qi,br)))return!1;li.subVectors(ji,Ki),ci.subVectors(Qi,ji),Ei.subVectors(Ki,Qi);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,li.z,0,-li.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return Zo(t,Ki,ji,Qi,br)?(Sr.crossVectors(li,ci),t=[Sr.x,Sr.y,Sr.z],Zo(t,Ki,ji,Qi,br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,Mr=new mn,Ki=new O,ji=new O,Qi=new O,li=new O,ci=new O,Ei=new O,Is=new O,br=new O,Sr=new O,Ci=new O,Lf=[1,0,0,0,1,0,0,0,1];function Zo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tt=new O,wr=new Ge,Nf=0,It=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fh,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gh(e,this.array)}};var Ws=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xs=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uf=new mn,Ps=new O,Jo=new O,fi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);let t=Ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(Jo)),this.expandByPoint(Ps.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ff=0,dn=new Ze,$o=new jt,es=new O,sn=new mn,Ds=new mn,In=new O,Tr=new O,Ar=new O,Qt=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tr.addVectors(this.boundingBox.min,sn.min),Ar.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Tr),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Tr.addVectors(sn.min,Ds.min),Ar.addVectors(sn.max,Ds.max),sn.expandByPoint(Tr),sn.expandByPoint(Ar)):(sn.expandByPoint(Ds.min),sn.expandByPoint(Ds.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(e,c),In.add(es)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;let h=new O,d=new O,u=new O,g=new Ge,m=new Ge,y=new Ge,f=new O,p=new O;function x(P,E,R){c[P]=c[E]=c[R]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),g.fromBufferAttribute(r,P),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,R),d.sub(h),u.sub(h),m.sub(g),y.sub(g);let F=1/(m.x*y.y-y.x*m.y);isFinite(F)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(F),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(F),o[P].add(f),o[E].add(f),o[R].add(f),l[P].add(p),l[E].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,E=w.length;P<E;++P){let R=w[P],F=R.start,L=R.count;for(let B=F,G=Math.min(e.count,F+L);B<G;B+=3)x(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new O,S=new O,b=new O,v=new O;function _(P){b.fromBufferAttribute(s,P),v.copy(b);let E=o[P];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,E);let F=S.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,F)}for(let P=0,E=n.count;P<E;++P)c[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,g=e.count;u<g;u+=3){let m=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),g=0,m=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let p=0;p<h;p++)u[m++]=c[g++]}return new It(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let g=c[d];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ko=new O,Of=new O,Bf=new ke,Tn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bf.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zf=0,Di=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=xs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new O,jo=new O,Er=new O,Cr=new O,aa=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jo.copy(e).add(t).multiplyScalar(.5),Er.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Er),o=Cr.dot(this.direction),l=-Cr.dot(Er),c=Cr.lengthSq(),h=Math.abs(1-a*a),d,u,g,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,g=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jo).addScaledVector(Er,u),g}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,g=e.z-a.z,m=t.x-a.x,y=t.y-a.y,f=t.z-a.z,p=n.x-a.x,x=n.y-a.y,w=n.z-a.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,_,P,E,R,F,L,B,G,Y,W,q;if(M>=S&&M>=b?(P=l,F=d,G=m,q=p,l>=0?(v=c,_=h,E=u,R=g,L=y,B=f,Y=x,W=w):(v=h,_=c,E=g,R=u,L=f,B=y,Y=w,W=x)):S>=b?(P=c,F=u,G=y,q=x,c>=0?(v=h,_=l,E=g,R=d,L=f,B=m,Y=w,W=p):(v=l,_=h,E=d,R=g,L=m,B=f,Y=p,W=w)):(P=h,F=g,G=f,q=w,h>=0?(v=l,_=c,E=d,R=u,L=m,B=y,Y=p,W=x):(v=c,_=l,E=u,R=d,L=y,B=m,Y=x,W=p)),P===0)return null;let V=v/P,Z=_/P,ce=1/P,Me=E-V*F,Le=R-Z*F,$=L-V*G,le=B-Z*G,be=Y-V*q,Re=W-Z*q,pe=be*le-Re*$,Ne=Me*Re-Le*be,ht=$*Le-le*Me;if(s){if(pe<0||Ne<0||ht<0)return null}else if((pe<0||Ne<0||ht<0)&&(pe>0||Ne>0||ht>0))return null;let Ae=pe+Ne+ht;if(Ae===0)return null;let rt=ce*(pe*F+Ne*G+ht*q);return(Ae>0?rt<0:rt>0)?null:this.at(rt/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hc=new Ze,Ri=new aa,Rr=new fi,Wc=new O,Ir=new O,Pr=new O,Dr=new O,Xc=new O,qc=new O,Yc=new O,Lr=new Ge,Nr=new Ge,Ur=new Ge,Qo=new st,Fr=new st,Zc=new O,Or=new O,yt=class extends jt{constructor(e=new Qt,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Fr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Qo.fromBufferAttribute(a[c],t),o?Fr.addScaledVector(Qo,d):Fr.addScaledVector(Qo.sub(n),d))}n.add(Fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Rr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Rr,Wc)===null||Ri.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Hc.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let f=u[m],p=a[f.materialIndex],x=Math.max(f.start,g.start),w=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let M=x,S=w;M<S;M+=3){let b=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);s=Br(this,p,e,n,c,h,d,b,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let f=m,p=y;f<p;f+=3){let x=o.getX(f),w=o.getX(f+1),M=o.getX(f+2);s=Br(this,a,e,n,c,h,d,x,w,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let f=u[m],p=a[f.materialIndex],x=Math.max(f.start,g.start),w=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let M=x,S=w;M<S;M+=3){let b=M,v=M+1,_=M+2;s=Br(this,p,e,n,c,h,d,b,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let f=m,p=y;f<p;f+=3){let x=f,w=f+1,M=f+2;s=Br(this,a,e,n,c,h,d,x,w,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function kf(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===xi,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:i}}function Br(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ir),i.getVertexAttribute("position",l,Pr),i.getVertexAttribute("position",c,Dr);let h=kf(i,e,t,n,Ir,Pr,Dr,Zc);if(h){let d=new O;Hs.getBarycoord(Zc,Ir,Pr,Dr,d),s&&(i.getVertexAttribute("uv",o,Lr),i.getVertexAttribute("uv",l,Nr),i.getVertexAttribute("uv",c,Ur),h.uv=new Ge().addScaledVector(Lr,d.x).addScaledVector(Nr,d.y).addScaledVector(Ur,d.z)),r&&(i.getVertexAttribute("uv1",o,Lr),i.getVertexAttribute("uv1",l,Nr),i.getVertexAttribute("uv1",c,Ur),h.uv1=new Ge().addScaledVector(Lr,d.x).addScaledVector(Nr,d.y).addScaledVector(Ur,d.z)),a&&(i.getVertexAttribute("normal",o,Xc),i.getVertexAttribute("normal",l,qc),i.getVertexAttribute("normal",c,Yc),h.normal=new O().addScaledVector(Xc,d.x).addScaledVector(qc,d.y).addScaledVector(Yc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Hs.getNormal(Ir,Pr,Dr,u.normal),h.face=u,h.barycoord=d}return h}var qs=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tt,h=tt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new Ze,Jc=new Ze,zr=[],$c=new mn,Vf=new Ze,Ls=new yt,Ns=new fi,di=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),$c.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union($c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ns.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),Jc.multiplyMatrices(n,ts),Ls.matrixWorld=Jc,Ls.raycast(e,zr);for(let a=0,o=zr.length;a<o;a++){let l=zr[a];l.instanceId=r,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,_s,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ii=new fi,Gf=new Ge(.5,.5),kr=new O,jn=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],g=r[7],m=r[8],y=r[9],f=r[10],p=r[11],x=r[12],w=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,g-h,p-m,S-x).normalize(),s[1].setComponents(c+a,g+h,p+m,S+x).normalize(),s[2].setComponents(c+o,g+d,p+y,S+w).normalize(),s[3].setComponents(c-o,g-d,p-y,S-w).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,g-u,p-f,S-M).normalize();else if(s[4].setComponents(c-l,g-u,p-f,S-M).normalize(),t===pn)s[5].setComponents(c+l,g+u,p+f,S+M).normalize();else if(t===ks)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Gf.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(kr.x=s.normal.x>0?e.max.x:e.min.x,kr.y=s.normal.y>0?e.max.y:e.min.y,kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kc=new Ze,oa=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new jn),n[s].setFromProjectionMatrix(Kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new jn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends Kt{constructor(e=[],t=Qn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zt=class extends Kt{constructor(e,t,n=Pt,s,r,a,o=tt,l=tt,c,h=Nn,d=1){if(h!==Nn&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zs=class extends zt{constructor(e,t=Pt,n=Qn,s,r,a=tt,o=tt,l,c=Nn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Js=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ms=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,g=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(d,2));function m(y,f,p,x,w,M,S,b,v,_,P){let E=M/v,R=S/_,F=M/2,L=S/2,B=b/2,G=v+1,Y=_+1,W=0,q=0,V=new O;for(let Z=0;Z<Y;Z++){let ce=Z*R-L;for(let Me=0;Me<G;Me++){let Le=Me*E-F;V[y]=Le*x,V[f]=ce*w,V[p]=B,c.push(V.x,V.y,V.z),V[y]=0,V[f]=0,V[p]=b>0?1:-1,h.push(V.x,V.y,V.z),d.push(Me/v),d.push(1-Z/_),W+=1}}for(let Z=0;Z<_;Z++)for(let ce=0;ce<v;ce++){let Me=u+ce+G*Z,Le=u+ce+G*(Z+1),$=u+(ce+1)+G*(Z+1),le=u+(ce+1)+G*Z;l.push(Me,Le,le),l.push(Le,$,le),q+=6}o.addGroup(g,q,P),g+=q,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Li=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,g=[],m=[],y=[],f=[];for(let p=0;p<h;p++){let x=p*u-a;for(let w=0;w<c;w++){let M=w*d-r;m.push(M,-x,0),y.push(0,0,1),f.push(w/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let w=x+c*p,M=x+c*(p+1),S=x+1+c*(p+1),b=x+1+c*p;g.push(w,M,b),g.push(M,S,b)}this.setIndex(g),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $s=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,g=[],m=[],y=[],f=[];for(let p=0;p<=n;p++){let x=[],w=p/n,M=a+w*o,S=e*Math.cos(M),b=Math.sqrt(e*e-S*S),v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let P=_/t,E=s+P*r;d.x=-b*Math.cos(E),d.y=S,d.z=b*Math.sin(E),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),f.push(P+v,1-w),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let w=h[p][x+1],M=h[p][x],S=h[p+1][x],b=h[p+1][x+1];(p!==0||a>0)&&g.push(w,M,b),(p!==n-1||l<Math.PI)&&g.push(M,S,b)}this.setIndex(g),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Bi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jc(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Bi(i[t]);for(let s in n)e[s]=n[s]}return e}function jc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ul(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Wh={clone:Bi,merge:Zt},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bi(e.uniforms),this.uniformsGroups=Hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new st().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},la=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gn=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=e,o=2*t-n;break;case il:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=e,l=2*n-t;break;case il:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,m=(n-t)/(s-t),y=m*m,f=y*m,p=-u*f+2*u*y-u*m,x=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*m+1,w=(-1-g)*f+(1.5+g)*y+.5*m,M=g*f-g*y;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+x*a[c+S]+w*a[l+S]+M*a[d+S];return r}},ua=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},fa=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),y=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*m;return r}let u=o*2,g=e-1;for(let m=0;m!==o;++m){let y=a[c+m],f=a[l+m],p=g*u+m*2,x=d[p],w=d[p+1],M=e*u+m*2,S=h[M],b=h[M+1],v=Yf(n,t,x,S,s);r[m]=Xh(v,y,w,b,f)}return r}};function Xh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Vr(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case Xr:t=this.InterpolantFactoryMethodSmooth;break;case el:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Vr(this.settings)&&(Qc(this.settings.inTangents,e),Qc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Vr(this.settings)&&(eh(this.settings.inTangents,e),eh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&of(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,g=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[g+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function eh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=na;var mi=class extends an{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Os;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ks=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends an{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Os;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="vector";var Yr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(th(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function th(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let g=c[d],m=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qh=new xa,gs=class{constructor(e){this.manager=e!==void 0?e:qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=new WeakMap,ya=class extends gs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Yr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=is.get(a);d===void 0&&(d=[],is.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=cs("img");function l(){h(),t&&t(this);let d=is.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onLoad&&g.onLoad(this)}is.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Yr.remove(`image:${e}`);let u=is.get(this)||[];for(let g=0;g<u.length;g++){let m=u[g];m.onError&&m.onError(d)}is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var js=class extends gs{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new ya(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Gr=new O,Hr=new Fn,Pn=new O,Qs=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gr,Hr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Gr,Hr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hi=new O,nh=new Ge,ih=new Ge,Ot=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,nh,ih),t.subVectors(ih,nh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var vn=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ni=class extends Qt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ss=-90,rs=1,vi=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Ot(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_a=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fl="\\[\\]\\.:\\/",Zf=new RegExp("["+Fl+"]","g"),Ol="[^"+Fl+"]",Jf="[^"+Fl.replace("\\.","")+"]",$f=/((?:WC+[\/:])*)/.source.replace("WC",Ol),Kf=/(WCOD+)?/.source.replace("WCOD",Jf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),ed=new RegExp("^"+$f+Kf+jf+Qf+"$"),td=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],sl=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zf,"")}static parseTrackName(e){let t=ed.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);td.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(t.objectIndex)||Wr.includes(s)||Wr.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=sl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sx=new Float32Array(1);var Hl=class Hl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hl.prototype.isMatrix2=!0;var rl=Hl;function Bl(i,e,t,n){let s=nd(n);switch(t){case Tl:return i*e;case _s:return i*e/s.components*s.byteLength;case Aa:return i*e/s.components*s.byteLength;case _i:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Al:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Ca:return i*e*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ar:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case La:case Na:case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case lr:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cr:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nd(i){switch(i){case Vt:case Ml:return{byteLength:1,components:1};case ys:case bl:case Gt:return{byteLength:2,components:1};case wa:case Ta:return{byteLength:2,components:4};case Pt:case Sa:case ln:return{byteLength:4,components:1};case Sl:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sd(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let m=1;m<u.length;m++){let y=u[g],f=u[m];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++g,u[g]=f)}u.length=g+1;for(let m=0,y=u.length;m<y;m++){let f=u[m];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$d=`#ifdef USE_ANISOTROPY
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`uniform sampler2D dfgLUT;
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pp=`#if defined( USE_POINTS_UV )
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
#endif`,mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform float backgroundBlurriness;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:rd,alphahash_pars_fragment:ad,alphamap_fragment:od,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:fd,batching_pars_vertex:dd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:vd,iridescence_fragment:xd,bumpmap_pars_fragment:yd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Sd,color_fragment:wd,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Ed,common:Cd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Id,displacementmap_vertex:Pd,emissivemap_fragment:Dd,emissivemap_pars_fragment:Ld,colorspace_fragment:Nd,colorspace_pars_fragment:Ud,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:$d,envmap_vertex:kd,fog_vertex:Vd,fog_pars_vertex:Gd,fog_fragment:Hd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Jd,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,lightprobes_pars_fragment:ap,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:lp,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:hp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:dp,map_particle_pars_fragment:pp,metalnessmap_fragment:mp,metalnessmap_pars_fragment:gp,morphinstance_vertex:vp,morphcolor_vertex:xp,morphnormal_vertex:yp,morphtarget_pars_vertex:_p,morphtarget_vertex:Mp,normal_fragment_begin:bp,normal_fragment_maps:Sp,normal_pars_fragment:wp,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Pp,opaque_fragment:Dp,packing:Lp,premultiplied_alpha_fragment:Np,project_vertex:Up,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Hp,skinbase_vertex:Wp,skinning_pars_vertex:Xp,skinning_vertex:qp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:Kp,transmission_fragment:jp,transmission_pars_fragment:Qp,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:am,backgroundCube_frag:om,cube_vert:lm,cube_frag:cm,depth_vert:hm,depth_frag:um,distance_vert:fm,distance_frag:dm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:vm,meshbasic_vert:xm,meshbasic_frag:ym,meshlambert_vert:_m,meshlambert_frag:Mm,meshmatcap_vert:bm,meshmatcap_frag:Sm,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Em,meshphysical_vert:Cm,meshphysical_frag:Rm,meshtoon_vert:Im,meshtoon_frag:Pm,points_vert:Dm,points_frag:Lm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Om},zi=class extends xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Ui});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===on&&(t.minFilter=pt),new vi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},oo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vi(1,10,null),this._boxMesh=new yt(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qn||e.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lo(i,e,t){return new zi(i,{minFilter:on,generateMipmaps:e,type:Gt,colorSpace:Bs,depthBuffer:t})}function Ss(i,e,t){return new ut({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:kt,blending:Ui,depthTest:!1,depthWrite:!1})}function Yh(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zh(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bm=256,Jh=256,zm=512,ql=class{constructor(e){this._cubeMapGenerator=new oo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hr(6/r),16),Bm),o=Math.min(2*a,Jh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lo(a,!1,!1),n.texture.minFilter=pt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=km());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qn||e.mapping===yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hr(s),Jh),zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function km(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Gn={basic:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Zt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Zt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Zt([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Zt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Zt([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Zt([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Zt([ye.common,ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Zt([ye.lights,ye.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Gn.physical={uniforms:Zt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var ro={r:0,b:0,g:0},Vm=new Ze,mu=new ke;mu.set(-1,0,0,0,1,0,0,0,1);function Gm(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,m=null;function y(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Qn||v===yi||v===nr||v===ir)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(S):b=e.get(b)}return b}function f(S){let b=S.background,v=g.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(S,v));let _=S.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==_){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new ql(i)),v.renderTarget=m.fromTexture(b,_,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function p(S){let b=!1,v=y(S);v===null?w(a,o):v&&v.isColor&&(w(v,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,b){let v=y(b);v&&v.isCubeTexture?(c===void 0&&(c=new yt(new ms(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Bi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mu),c.material.toneMapped=it.getTransfer(v.colorSpace)!==ct,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new yt(new Li(2,2),new ut({name:"BackgroundMaterial",uniforms:Bi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=it.getTransfer(v.colorSpace)!==ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function w(S,b){S.getRGB(ro,Ul(i)),t.buffers.color.setClear(ro.r,ro.g,ro.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,w(a,o)},render:p,addToRenderList:x,dispose:M}}function Hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,F,L,B,G){let Y=!1,W=d(R,B,L,F);r!==W&&(r=W,c(r.object)),Y=g(R,B,L,G),Y&&m(R,B,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(R,F,L,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,F,L,B){let G=B.wireframe===!0,Y=n[F.id];Y===void 0&&(Y={},n[F.id]=Y);let W=R.isInstancedMesh===!0?R.id:0,q=Y[W];q===void 0&&(q={},Y[W]=q);let V=q[L.id];V===void 0&&(V={},q[L.id]=V);let Z=V[G];return Z===void 0&&(Z=u(l()),V[G]=Z),Z}function u(R){let F=[],L=[],B=[];for(let G=0;G<t;G++)F[G]=0,L[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:B,object:R,attributes:{},index:null}}function g(R,F,L,B){let G=r.attributes,Y=F.attributes,W=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let ce=G[V],Me=Y[V];if(Me===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Me=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Me=R.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(R,F,L,B){let G={},Y=F.attributes,W=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let ce=Y[V];ce===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),G[V]=Me,W++}r.attributes=G,r.attributesNum=W,r.index=B}function y(){let R=r.newAttributes;for(let F=0,L=R.length;F<L;F++)R[F]=0}function f(R){p(R,0)}function p(R,F){let L=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;L[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),G[R]!==F&&(i.vertexAttribDivisor(R,F),G[R]=F)}function x(){let R=r.newAttributes,F=r.enabledAttributes;for(let L=0,B=F.length;L<B;L++)F[L]!==R[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function w(R,F,L,B,G,Y,W){W===!0?i.vertexAttribIPointer(R,F,L,G,Y):i.vertexAttribPointer(R,F,L,B,G,Y)}function M(R,F,L,B){y();let G=B.attributes,Y=L.getAttributes(),W=F.defaultAttributeValues;for(let q in Y){let V=Y[q];if(V.location>=0){let Z=G[q];if(Z===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){let ce=Z.normalized,Me=Z.itemSize,Le=e.get(Z);if(Le===void 0)continue;let $=Le.buffer,le=Le.type,be=Le.bytesPerElement,Re=le===i.INT||le===i.UNSIGNED_INT||Z.gpuType===Sa;if(Z.isInterleavedBufferAttribute){let pe=Z.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ht=Z.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ae=0;Ae<V.locationSize;Ae++)p(V.location+Ae,pe.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)f(V.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ae=0;Ae<V.locationSize;Ae++)w(V.location+Ae,Me/V.locationSize,le,ce,Ne*be,(ht+Me/V.locationSize*Ae)*be,Re)}else{if(Z.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe,Z.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let pe=0;pe<V.locationSize;pe++)f(V.location+pe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let pe=0;pe<V.locationSize;pe++)w(V.location+pe,Me/V.locationSize,le,ce,Me*be,Me/V.locationSize*pe*be,Re)}}else if(W!==void 0){let ce=W[q];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(V.location,ce);break;case 3:i.vertexAttrib3fv(V.location,ce);break;case 4:i.vertexAttrib4fv(V.location,ce);break;default:i.vertexAttrib1fv(V.location,ce)}}}}x()}function S(){P();for(let R in n){let F=n[R];for(let L in F){let B=F[L];for(let G in B){let Y=B[G];for(let W in Y)h(Y[W].object),delete Y[W];delete B[G]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let L in F){let B=F[L];for(let G in B){let Y=B[G];for(let W in Y)h(Y[W].object),delete Y[W];delete B[G]}}delete n[R.id]}function v(R){for(let F in n){let L=n[F];for(let B in L){let G=L[B];if(G[R.id]===void 0)continue;let Y=G[R.id];for(let W in Y)h(Y[W].object),delete Y[W];delete G[R.id]}}}function _(R){for(let F in n){let L=n[F],B=R.isInstancedMesh===!0?R.id:0,G=L[B];if(G!==void 0){for(let Y in G){let W=G[Y];for(let q in W)h(W[q].object),delete W[q];delete G[Y]}delete L[B],Object.keys(L).length===0&&delete n[F]}}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:x}}function Wm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==cn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Vt&&v!==ln&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:b}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||n!==0||s;return s=u,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,g){let m=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,w=x*4,M=p.clippingState||null;l.value=M,M=h(m,u,w,g);for(let S=0;S!==w;++S)M[S]=t[S];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,g,m){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,m!==!0||f===null){let p=g+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,M=g;w!==y;++w,M+=4)a.copy(d[w]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var $h=256,Ym=3,Zm=20,gu=256,vu=16,Jm=3,$m=new O,Km=new Je,co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$m}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Km));let f=new vi(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($h,hr(e))}_fromTexture(e,t){e.mapping===Qn||e.mapping===yi?this._setSize(e.image.length===0?$h:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lo(e,!1,!1),n=Math.log2(e)-Ym;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=Qm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function jm(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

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
	`)}function Qm(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vu}},`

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
	`)}function eg(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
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
	`)}function tg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===nr||g===ir)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new zi(m.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,m=g===nr||g===ir,y=g===Qn||g===yi;if(m||y){let f=t.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new co(i)),f=m?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let x=u.image;return m&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new co(i)),f=m?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,g){return g===nr?u.mapping=Qn:g===ir&&(u.mapping=yi),u}function l(u){let g=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&g++;return g===m}function c(u){let g=u.target;g.removeEventListener("dispose",c);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ng(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(m){let y=m.index,f=m.attributes.position,p=0;if(f===void 0)return;let x=y!==null?y.count:f.count-1,w=f.count>=65535?Xs:Ws,M=new w(Math.ceil(x/3)*6,1),S=M.array;if(y!==null){let v=y.array;p=y.version;for(let _=0,P=0;_<x;_+=3){let E=v[_+0],R=v[_+1],F=v[_+2];S[P++]=E,S[P++]=R,S[P++]=R,S[P++]=F,S[P++]=F,S[P++]=E}}else{p=f.version;for(let v=0,_=0;v<x;v+=3){let P=v+0,E=v+1,R=v+2;S[_++]=P,S[_++]=E,S[_++]=E,S[_++]=R,S[_++]=R,S[_++]=P}}M.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function u(m){let y=r.get(m);if(y){let f=m.index;f!==null&&y.version<f.version&&d(m)}else d(m);return r.get(m)}function g(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function sg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*a,g),t.update(u,n,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let y=0;for(let f=0;f<g;f++)y+=u[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){let n=new WeakMap,s=new st;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;g===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*S*4*d),v=new Vs(b,M,S,d);v.type=ln,v.needsUpdate=!0;let _=w*4;for(let E=0;E<d;E++){let R=f[E],F=p[E],L=x[E],B=M*S*4*E;for(let G=0;G<R.count;G++){let Y=G*_;g===!0&&(s.fromBufferAttribute(R,G),b[B+Y+0]=s.x,b[B+Y+1]=s.y,b[B+Y+2]=s.z,b[B+Y+3]=0),m===!0&&(s.fromBufferAttribute(F,G),b[B+Y+4]=s.x,b[B+Y+5]=s.y,b[B+Y+6]=s.z,b[B+Y+7]=0),y===!0&&(s.fromBufferAttribute(L,G),b[B+Y+8]=s.x,b[B+Y+9]=s.y,b[B+Y+10]=s.z,b[B+Y+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Ge(M,S)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function og(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var lg={[fl]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function cg(i,e,t,n,s,r){let a=new xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qt;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,d),g=new vn(-1,1,1,-1,0,1),m=null,y=null,f=!1,p,x=null,w=[],M=!1,S=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let _=0;_<w.length;_++){let P=w[_];P.setSize&&P.setSize(b,v)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let v=a.width,_=a.height;w.length>0&&o===null&&(o=new xt(v,_,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),l=new xt(v,_,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(E=>E.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new zt(v,_),r===!0&&(c.format=Bn,c.type=Oi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<w.length;E++){let R=w[E];R.setSize&&R.setSize(v,_),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,v){if(f||b.toneMapping===On&&w.length===0)return!1;if(x=v,v!==null){let _=v.width,P=v.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=On,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=p,f=!0;let v=performance.now(),_=(v-S)/1e3;S=v;let P=a,E=o;for(let R=0;R<w.length;R++){let F=w[R];F.enabled!==!1&&(F.render(b,E,P,_),F.needsSwap!==!1&&(P=E,E=E===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,d.defines={},it.getTransfer(m)===ct&&(d.defines.SRGB_TRANSFER="");let R=lg[y];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(x),b.render(u,g),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var xu=new Kt,yu=new zt(1,1),_u=new Zs(1),Mu=new Vs,bu=new ra,Su=new Ys,Kh=[],jh=[],Qh=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);function ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uo(i,e){let t=jh[e];t===void 0&&(t=new Int32Array(e),jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;tu.set(n),i.uniformMatrix2fv(this.addr,!1,tu),Lt(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),Lt(t,n)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Qh.set(n),i.uniformMatrix4fv(this.addr,!1,Qh),Lt(t,n)}}function vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function fo(i){return i.version===0&&(i.compareFunction=Il,i.needsUpdate=!0),i}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fo(yu):r=xu,t.setTexture2D(e||r,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bu,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fo(_u):r=Su,t.setTextureCube(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mu,s)}function Rg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return _g;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Pg(i,e){let t=ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Dg(i,e){let t=ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Ng(i,e){let t=ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){let t=ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){let t=ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Og(i,e){i.uniform1iv(this.addr,e)}function Bg(i,e){i.uniform2iv(this.addr,e)}function zg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Gg(i,e){i.uniform2uiv(this.addr,e)}function Hg(i,e){i.uniform3uiv(this.addr,e)}function Wg(i,e){i.uniform4uiv(this.addr,e)}function Xg(i,e,t){let n=this.cache,s=e.length,r=uo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fo(yu):a=xu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=uo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bu,r[a])}function Yg(i,e,t){let n=this.cache,s=e.length,r=uo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fo(_u):a=Su;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Zg(i,e,t){let n=this.cache,s=e.length,r=uo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mu,r[a])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Pg;case 35665:return Dg;case 35666:return Lg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Vg;case 36294:return Gg;case 36295:return Hg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}},Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jg(t.type)}},Jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function nu(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),a=Wl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nu(t,c===void 0?new Yl(o,i,e):new Zl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Jl(o),nu(t,d)),t=d}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$g(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function iu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kg=37297,jg=0;function Qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var su=new ke;function e0(i){it._getMatrix(su,it.workingColorSpace,i);let e=`mat3( ${su.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case zs:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ru(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(e),o)}else return r}function t0(i,e){let t=e0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n0={[fl]:"Linear",[dl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[vl]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function i0(i,e){let t=n0[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ao=new O;function s0(){it.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function a0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function fr(i){return i!==""}function au(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(l0,c0)}function c0(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $l(t)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(h0,u0)}function u0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var f0={[er]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function d0(i){return f0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p0={[yi]:"ENVMAP_MODE_REFRACTION"};function m0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g0={[ul]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function v0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g0[i.combine]||"ENVMAP_BLENDING_NONE"}function x0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=d0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m0(t),d=v0(t),u=r0(t),g=a0(r),m=s.createProgram(),y,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fr).join(`
`),f.length>0&&(f+=`
`)):(y=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),f=[cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?qe.tonemapping_pars_fragment:"",t.toneMapping!==On?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,t0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),a=$l(a),a=au(a,t),a=ou(a,t),o=$l(o),o=au(o,t),o=ou(o,t),a=lu(a),o=lu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=p+y+a,w=p+f+o,M=iu(s,s.VERTEX_SHADER,x),S=iu(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(S)||"",B=R.trim(),G=F.trim(),Y=L.trim(),W=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let V=ru(s,M,"vertex"),Z=ru(s,S,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+V+`
`+Z)}else B!==""?Be("WebGLProgram: Program Info Log:",B):(G===""||Y==="")&&(q=!1);q&&(E.diagnostics={runnable:W,programLog:B,vertexShader:{log:G,prefix:y},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(M),s.deleteShader(S),v=new bs(s,m),_=o0(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Kg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var y0=0,Kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jl(e),t.set(e,n)),n}},jl=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function _0(i){return i===_i||i===lr||i===cr}function M0(i,e,t,n,s,r){let a=new Gs,o=new Kl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,P,E,R,F){let L=E.fog,B=R.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||G,Y),q=u[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=Z!==void 0?Z.length:0,Me=0;B.morphAttributes.position!==void 0&&(Me=1),B.morphAttributes.normal!==void 0&&(Me=2),B.morphAttributes.color!==void 0&&(Me=3);let Le,$,le,be;if(q){let ve=Gn[q];Le=ve.vertexShader,$=ve.fragmentShader}else{Le=v.vertexShader,$=v.fragmentShader;let ve=o.getVertexShaderStage(v),Xe=o.getFragmentShaderStage(v);o.update(v,ve,Xe),le=ve.id,be=Xe.id}let Re=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,ht=R.isBatchedMesh===!0,Ae=!!v.map,rt=!!v.matcap,$e=!!W,Ye=$e&&W.isPMREMTexture===!0,Et=!!v.aoMap,I=!!v.lightMap,se=!!v.bumpMap&&v.wireframe===!1,ie=!!v.normalMap,Ie=!!v.displacementMap,We=!!v.emissiveMap,je=!!v.metalnessMap,Qe=!!v.roughnessMap,Nt=v.anisotropy>0,U=v.clearcoat>0,Ft=v.diffuseRoughness>0,_t=v.dispersion>0,Mt=v.retroreflectivity>0,he=v.iridescence>0,Ct=v.sheen>0,Ue=v.transmission>0,Ve=Nt&&!!v.anisotropyMap,C=U&&!!v.clearcoatMap,T=U&&!!v.clearcoatNormalMap,z=U&&!!v.clearcoatRoughnessMap,ee=Ft&&!!v.diffuseRoughnessMap,Q=he&&!!v.iridescenceMap,ae=he&&!!v.iridescenceThicknessMap,ue=Ct&&!!v.sheenColorMap,K=Ct&&!!v.sheenRoughnessMap,j=!!v.specularMap,oe=!!v.specularColorMap,Se=!!v.specularIntensityMap,D=Ue&&!!v.transmissionMap,J=Ue&&!!v.thicknessMap,te=!!v.gradientMap,re=!!v.alphaMap,me=v.alphaTest>0,ge=!!v.alphaHash,Fe=!!v.extensions,ne=On;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ne=i.toneMapping);let He=Ye?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ce={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:$,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:ht,batchingColor:ht&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ae,matcap:rt,envMap:$e,envMapMode:$e&&W.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:Et,lightMap:I,bumpMap:se,normalMap:ie,displacementMap:Ie,emissiveMap:We,normalMapObjectSpace:ie&&v.normalMapType===Rh,normalMapTangentSpace:ie&&v.normalMapType===El,packedNormalMap:ie&&v.normalMapType===El&&_0(v.normalMap.format),metalnessMap:je,roughnessMap:Qe,anisotropy:Nt,anisotropyMap:Ve,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:z,diffuseRoughness:Ft,diffuseRoughnessMap:ee,dispersion:_t,retroreflection:Mt,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Ct,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:j,specularColorMap:oe,specularIntensityMap:Se,transmission:Ue,transmissionMap:D,thicknessMap:J,gradientMap:te,opaque:v.transparent===!1&&v.blending===xs&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:ge,combine:v.combine,mapUv:Ae&&g(v.map.channel),aoMapUv:Et&&g(v.aoMap.channel),lightMapUv:I&&g(v.lightMap.channel),bumpMapUv:se&&g(v.bumpMap.channel),normalMapUv:ie&&g(v.normalMap.channel),displacementMapUv:Ie&&g(v.displacementMap.channel),emissiveMapUv:We&&g(v.emissiveMap.channel),metalnessMapUv:je&&g(v.metalnessMap.channel),roughnessMapUv:Qe&&g(v.roughnessMap.channel),anisotropyMapUv:Ve&&g(v.anisotropyMap.channel),clearcoatMapUv:C&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(v.sheenRoughnessMap.channel),specularMapUv:j&&g(v.specularMap.channel),specularColorMapUv:oe&&g(v.specularColorMap.channel),specularIntensityMapUv:Se&&g(v.specularIntensityMap.channel),transmissionMapUv:D&&g(v.transmissionMap.channel),thicknessMapUv:J&&g(v.thicknessMap.channel),alphaMapUv:re&&g(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||Nt),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!B.attributes.uv&&(Ae||re),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&ie===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ft,flipSided:v.side===kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)_.push(P),_.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(_,v),p(_,v)),_.push(v.customProgramCacheKey),_.join()}function f(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function p(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let _=u[v.type],P;if(_){let E=Gn[_];P=Wh.clone(E.uniforms)}else P=v.uniforms;return P}function w(v,_){let P=h.get(_);return P!==void 0?++P.usedTimes:(P=new x0(i,_,v,s),c.push(P),h.set(_,P)),P}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function b0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,m,y,f,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:g,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=g,x.material=m,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=f,x.group=p),e++,x}function l(u,g,m,y,f,p,x){x.reversedDepth===!0&&(f=-f);let w=o(u,g,m,y,f,p);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(u,g,m,y,f,p){let x=o(u,g,m,y,f,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,g){t.length>1&&t.sort(u||S0),n.length>1&&n.sort(g||hu),s.length>1&&s.sort(g||hu)}function d(){for(let u=e,g=i.length;u<g;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function w0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new uu,i.set(n,[a])):s>=r.length?(a=new uu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function T0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function A0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E0=0;function C0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R0(i){let e=new T0,t=A0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ze,a=new Ze;function o(c){let h=0,d=0,u=0,g=0,m=0,y=0,f=0,p=0,x=0,w=0,M=0,S=0,b=0,v=0,_=0,P=0;c.sort(C0);for(let R=0,F=c.length;R<F;R++){let L=c[R],B=L.color,G=L.intensity,Y=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_i?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*G,d+=B.g*G,u+=B.b*G;else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Z=t.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=W;let ce=V.getViewportCount();for(let Me=0;Me<ce;Me++)n.sunShadowMatrix[y+Me]=V.getMatrix(Me),n.sunShadowCascade[y+Me]=V._cascadeData[Me];y+=ce,m++}n.sun[g]=q,g++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Z=t.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=q,f++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(B).multiplyScalar(G),q.distance=Y,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let V=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,V.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=V.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=W,v++}x++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(B).multiplyScalar(G),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=q,w++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let V=L.shadow,Z=t.get(L);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=L.shadow.matrix,b++}n.point[p]=q,p++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(G),q.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[M]=q,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==g||E.directionalLength!==f||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==w||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==S||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==_)&&(n.sun.length=g,n.directional.length=f,n.spot.length=x,n.rectArea.length=w,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,E.sunLength=g,E.directionalLength=f,E.pointLength=p,E.spotLength=x,E.rectAreaLength=w,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=S,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=_,n.version=E0++)}function l(c,h){let d=0,u=0,g=0,m=0,y=0,f=0,p=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let M=c[x];if(M.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let S=n.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let S=n.hemi[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function fu(i){let e=new R0(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fu(i),e.set(s,[o])):r>=a.length?(o=new fu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`,L0=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],N0=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],du=new Ze,ur=new O,Xl=new O;function U0(i,e,t){let n=new jn,s=new Ge,r=new Ge,a=new st,o=new gn,l=new ca,c={},h=t.maxTextureSize,d={[xi]:kt,[kt]:xi,[ft]:ft},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:P0,fragmentShader:D0}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let m=new Qt;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(b,v,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===ah&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=p!==this.type;L&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=b.length;B<G;B++){let Y=b[B],W=Y.shadow;if(W===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let q=W.getFrameExtents();s.multiply(q),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===vs){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new xt(s.x,s.y,{format:_i,type:Gt,minFilter:pt,magFilter:pt,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new zt(s.x,s.y,ln),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Nn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tt,W.map.depthTexture.magFilter=tt}else Y.isPointLight?(W.map=new zi(s.x),W.map.depthTexture=new Zs(s.x,Pt)):(W.map=new xt(s.x,s.y),W.map.depthTexture=new zt(s.x,s.y,Pt)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Nn,this.type===er?(W.map.depthTexture.compareFunction=V?Rl:Cl,W.map.depthTexture.minFilter=pt,W.map.depthTexture.magFilter=pt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tt,W.map.depthTexture.magFilter=tt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Z=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,_);let ce=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:_.layers;for(let Me=0;Me<Z;Me++){let Le=W.getCamera(Me);if(Y.isPointLight){let $=W.camera,le=W.matrix,be=Y.distance||$.far;be!==$.far&&($.far=be,$.updateProjectionMatrix()),ur.setFromMatrixPosition(Y.matrixWorld),$.position.copy(ur),Xl.copy($.position),Xl.add(L0[Me]),$.up.copy(N0[Me]),$.lookAt(Xl),$.updateMatrixWorld(),le.makeTranslation(-ur.x,-ur.y,-ur.z),du.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(du,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(Me);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=W.getFrustum(Me),M(v,_,Le,Y,ce,this.type)}W.isPointLightShadow!==!0&&this.type===vs&&x(W,_),W.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(P,E,R)};function x(b,v){let _=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new xt(s.x,s.y,{format:_i,type:Gt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,_,g,y,null)}function w(b,v,_,P){let E=null,R=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)E=R;else if(E=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=E.uuid,L=v.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let G=B[L];G===void 0&&(G=E.clone(),B[L]=G,v.addEventListener("dispose",S)),E=G}if(E.visible=v.visible,E.wireframe=v.wireframe,P===vs?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=_}return E}function M(b,v,_,P,E,R){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let B=e.update(b),G=b.material;if(Array.isArray(G)){let Y=B.groups;for(let W=0,q=Y.length;W<q;W++){let V=Y[W],Z=G[V.materialIndex];if(Z&&Z.visible){let ce=w(b,Z,P,R);b.onBeforeShadow(i,b,v,_,B,ce,V),i.renderBufferDirect(_,null,B,ce,b,V),b.onAfterShadow(i,b,v,_,B,ce,V)}}}else if(G.visible){let Y=w(b,G,P,R);b.onBeforeShadow(i,b,v,_,B,Y,null),i.renderBufferDirect(_,null,B,Y,b,null),b.onAfterShadow(i,b,v,_,B,Y,null)}}let L=b.children;for(let B=0,G=L.length;B<G;B++)M(L[B],v,_,P,E,R)}function S(b){b.target.removeEventListener("dispose",S);for(let _ in c){let P=c[_],E=b.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function F0(i,e){function t(){let D=!1,J=new st,te=null,re=new st(0,0,0,0);return{setMask:function(me){te!==me&&!D&&(i.colorMask(me,me,me,me),te=me)},setLocked:function(me){D=me},setClear:function(me,ge,Fe,ne,He){He===!0&&(me*=ne,ge*=ne,Fe*=ne),J.set(me,ge,Fe,ne),re.equals(J)===!1&&(i.clearColor(me,ge,Fe,ne),re.copy(J))},reset:function(){D=!1,te=null,re.set(-1,0,0,0)}}}function n(){let D=!1,J=!1,te=null,re=null,me=null;return{setReversed:function(ge){if(J!==ge){let Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),J=ge;let ne=me;me=null,this.setClear(ne)}},getReversed:function(){return J},setTest:function(ge){ge?pe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ge){te!==ge&&!D&&(i.depthMask(ge),te=ge)},setFunc:function(ge){if(J&&(ge=kh[ge]),re!==ge){switch(ge){case Zr:i.depthFunc(i.NEVER);break;case Jr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Kr:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case Qr:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=ge}},setLocked:function(ge){D=ge},setClear:function(ge){me!==ge&&(me=ge,J&&(ge=1-ge),i.clearDepth(ge))},reset:function(){D=!1,te=null,re=null,me=null,J=!1}}}function s(){let D=!1,J=null,te=null,re=null,me=null,ge=null,Fe=null,ne=null,He=null;return{setTest:function(Ce){D||(Ce?pe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!D&&(i.stencilMask(Ce),J=Ce)},setFunc:function(Ce,ve,Xe){(te!==Ce||re!==ve||me!==Xe)&&(i.stencilFunc(Ce,ve,Xe),te=Ce,re=ve,me=Xe)},setOp:function(Ce,ve,Xe){(ge!==Ce||Fe!==ve||ne!==Xe)&&(i.stencilOp(Ce,ve,Xe),ge=Ce,Fe=ve,ne=Xe)},setLocked:function(Ce){D=Ce},setClear:function(Ce){He!==Ce&&(i.clearStencil(Ce),He=Ce)},reset:function(){D=!1,J=null,te=null,re=null,me=null,ge=null,Fe=null,ne=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,m=[],y=null,f=!1,p=null,x=null,w=null,M=null,S=null,b=null,v=null,_=new Je(0,0,0),P=0,E=!1,R=null,F=null,L=null,B=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=q>=2);let Z=null,ce={},Me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),$=new st().fromArray(Me),le=new st().fromArray(Le);function be(D,J,te,re){let me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(D,ge),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<te;Fe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(J+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ge}let Re={};Re[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(os),ie(!1),Ie(al),pe(i.CULL_FACE),I(Ui);function pe(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ne(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ht(D,J){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===J&&u[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),u[i.DRAW_FRAMEBUFFER]=J,u[i.READ_FRAMEBUFFER]=J,!0):u[D]===J?!1:(i.bindFramebuffer(D,J),u[D]=J,!0)}function Ae(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function rt(D,J){let te=m,re=!1;if(D){te=g.get(J),te===void 0&&(te=[],g.set(J,te));let me=D.textures;if(te.length!==me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Fe=me.length;ge<Fe;ge++)te[ge]=i.COLOR_ATTACHMENT0+ge;te.length=me.length,re=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,re=!0);re&&i.drawBuffers(te)}function $e(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Ye={[Fi]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};Ye[hh]=i.MIN,Ye[uh]=i.MAX;let Et={[fh]:i.ZERO,[dh]:i.ONE,[ph]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,J,te,re,me,ge,Fe,ne,He,Ce){if(D===Ui){f===!0&&(Ne(i.BLEND),f=!1);return}if(f===!1&&(pe(i.BLEND),f=!0),D!==oh){if(D!==p||Ce!==E){if((x!==Fi||S!==Fi)&&(i.blendEquation(i.FUNC_ADD),x=Fi,S=Fi),Ce)switch(D){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}w=null,M=null,b=null,v=null,_.set(0,0,0),P=0,p=D,E=Ce}return}me=me||J,ge=ge||te,Fe=Fe||re,(J!==x||me!==S)&&(i.blendEquationSeparate(Ye[J],Ye[me]),x=J,S=me),(te!==w||re!==M||ge!==b||Fe!==v)&&(i.blendFuncSeparate(Et[te],Et[re],Et[ge],Et[Fe]),w=te,M=re,b=ge,v=Fe),(ne.equals(_)===!1||He!==P)&&(i.blendColor(ne.r,ne.g,ne.b,He),_.copy(ne),P=He),p=D,E=!1}function se(D,J){D.side===ft?Ne(i.CULL_FACE):pe(i.CULL_FACE);let te=D.side===kt;J&&(te=!te),ie(te),D.blending===xs&&D.transparent===!1?I(Ui):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let re=D.stencilWrite;o.setTest(re),re&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function Ie(D){D!==sh?(pe(i.CULL_FACE),D!==F&&(D===al?i.cullFace(i.BACK):D===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),F=D}function We(D){D!==L&&(W&&i.lineWidth(D),L=D)}function je(D,J,te){D?(pe(i.POLYGON_OFFSET_FILL),(B!==J||G!==te)&&(B=J,G=te,a.getReversed()&&(J=-J,te=-te),i.polygonOffset(J,te))):Ne(i.POLYGON_OFFSET_FILL)}function Qe(D){D?pe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Nt(D){D===void 0&&(D=i.TEXTURE0+Y-1),Z!==D&&(i.activeTexture(D),Z=D)}function U(D,J,te){te===void 0&&(Z===null?te=i.TEXTURE0+Y-1:te=Z);let re=ce[te];re===void 0&&(re={type:void 0,texture:void 0},ce[te]=re),(re.type!==D||re.texture!==J)&&(Z!==te&&(i.activeTexture(te),Z=te),i.bindTexture(D,J||Re[D]),re.type=D,re.texture=J)}function Ft(){let D=ce[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function he(){try{i.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function z(){try{i.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ee(){try{i.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Q(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function ae(D,J){d[D]!==J&&(i.pixelStorei(D,J),d[D]=J)}function ue(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function K(D){le.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function j(D,J){let te=c.get(J);te===void 0&&(te=new WeakMap,c.set(J,te));let re=te.get(D);re===void 0&&(re=i.getUniformBlockIndex(J,D.name),i.uniformBlockBinding(J,re,re),te.set(D,re))}function oe(D,J,te){let me=c.get(J).get(D);l[me]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,te),l[me]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,ce={},u={},l={},g=new WeakMap,m=[],y=null,f=!1,p=null,x=null,w=null,M=null,S=null,b=null,v=null,_=new Je(0,0,0),P=0,E=!1,R=null,F=null,L=null,B=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:ht,getBoundFramebuffer:Ae,drawBuffers:rt,useProgram:$e,setBlending:I,setMaterial:se,setFlipSided:ie,setCullFace:Ie,setLineWidth:We,setPolygonOffset:je,setScissorTest:Qe,activeTexture:Nt,bindTexture:U,unbindTexture:Ft,compressedTexImage2D:_t,compressedTexImage3D:Mt,texImage2D:z,texImage3D:ee,pixelStorei:ae,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:oe,texStorage2D:C,texStorage3D:T,texSubImage2D:he,texSubImage3D:Ct,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:ue,viewport:K,reset:Se}}function O0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,d=new Set,u,g=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return f?new OffscreenCanvas(C,T):cs("canvas")}function x(C,T,z){let ee=1,Q=Ve(C);if((Q.width>z||Q.height>z)&&(ee=z/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(ee*Q.width),ue=Math.floor(ee*Q.height);u===void 0&&(u=p(ae,ue));let K=T?p(ae,ue):u;return K.width=ae,K.height=ue,K.getContext("2d").drawImage(C,0,0,ae,ue),Be("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+ue+")."),K}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function w(C){return C.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,T,z,ee,Q,ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),z===i.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),T===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),z===i.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),z===i.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let j=ae?zs:it.getTransfer(Q);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=j===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),z===i.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(C,T){let z;return C?T===null||T===Pt||T===Oi?z=i.DEPTH24_STENCIL8:T===ln?z=i.DEPTH32F_STENCIL8:T===ys&&(z=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pt||T===Oi?z=i.DEPTH_COMPONENT24:T===ln?z=i.DEPTH_COMPONENT32F:T===ys&&(z=i.DEPTH_COMPONENT16),z}function _(C,T){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==tt&&C.minFilter!==pt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),y.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function R(C){L(C.target)}function F(C){B(C.target)}function L(C){C.removeEventListener("dispose",R),E(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function B(C){C.removeEventListener("dispose",F),E(C),q(C)}function G(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}m.clear(),d.clear()}function Y(C){let T=n.get(C);if(T.__webglInit===void 0)return;let z=C.source,ee=g.get(z);if(ee){let Q=ee[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&W(C),Object.keys(ee).length===0&&g.delete(z)}n.remove(C)}function W(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let z=C.source,ee=g.get(z);delete ee[T.__cacheKey],a.memory.textures--}function q(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&L(z),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ae=0;ae<T.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=C.textures;for(let Q=0,ae=ee.length;Q<ae;Q++){let ue=n.get(ee[Q]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ee[Q])}n.remove(C)}let V=0;function Z(){V=0}function ce(){return V}function Me(C){V=C}function Le(){let C=V;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function le(C,T){let z=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let ee=C.image;if(ee===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{I(z,C,T);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function be(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){I(z,C,T);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function Re(C,T){let z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){I(z,C,T);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function pe(C,T){let z=n.get(C);if(C.version>0&&z.__version!==C.version){se(z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let Ne={[ls]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},ht={[tt]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[_l]:i.NEAREST_MIPMAP_LINEAR,[pt]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},Ae={[Ph]:i.NEVER,[Il]:i.ALWAYS,[Dh]:i.LESS,[Cl]:i.LEQUAL,[Lh]:i.EQUAL,[Rl]:i.GEQUAL,[Nh]:i.GREATER,[Uh]:i.NOTEQUAL};function rt(C,T){let z=T.magFilter,ee=T.minFilter;if(T.type===ln&&T.format!==Nn&&T.format!==Bn&&e.has("OES_texture_float_linear")===!1&&((z!==tt||ee!==tt&&ee!==ba)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=tt,ee=ee!==tt&&ee!==pt&&T.mipmaps.length>0?ba:tt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ne[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ne[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ne[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[ee]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tt||T.minFilter!==_l&&T.minFilter!==on||T.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $e(C,T){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",R),P(T));let ee=T.source,Q=g.get(ee);Q===void 0&&(Q={},g.set(ee,Q));let ae=$(T);if(ae!==C.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[ae].usedTimes++;let ue=Q[C.__cacheKey];ue!==void 0&&(Q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&W(T)),C.__cacheKey=ae,C.__webglTexture=Q[ae].texture}return z}function Ye(C,T,z){return Math.floor(Math.floor(C/z)/T)}function Et(C,T,z,ee){let ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,ee,T.data);else{ae.sort((Se,D)=>Se.start-D.start);let ue=0;for(let Se=1;Se<ae.length;Se++){let D=ae[ue],J=ae[Se],te=D.start+D.count,re=Ye(J.start,T.width,4),me=Ye(D.start,T.width,4);J.start<=te+1&&re===me&&Ye(J.start+J.count-1,T.width,4)===re?D.count=Math.max(D.count,J.start+J.count-D.start):(++ue,ae[ue]=J)}ae.length=ue+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Se=0,D=ae.length;Se<D;Se++){let J=ae[Se],te=Math.floor(J.start/4),re=Math.ceil(J.count/4),me=te%T.width,ge=Math.floor(te/T.width),Fe=re,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,me,ge,Fe,ne,z,ee,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function I(C,T,z){let ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=i.TEXTURE_3D);let Q=$e(C,T),ae=T.source;t.bindTexture(ee,C.__webglTexture,i.TEXTURE0+z);let ue=n.get(ae);if(ae.version!==ue.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=it.getPrimaries(it.workingColorSpace),He=T.colorSpace===ei?null:it.getPrimaries(T.colorSpace),Ce=T.colorSpace===ei||ne===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=x(T.image,!1,s.maxTextureSize);j=Ue(T,j);let oe=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),D=b(T.internalFormat,oe,Se,T.normalized,T.colorSpace,T.isVideoTexture);rt(ee,T);let J,te=T.mipmaps,re=T.isVideoTexture!==!0,me=ue.__version===void 0||Q===!0,ge=ae.dataReady,Fe=_(T,j);if(T.isDepthTexture)D=v(T.format===Bn,T.type),me&&(re?t.texStorage2D(i.TEXTURE_2D,1,D,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,oe,Se,null));else if(T.isDataTexture)if(te.length>0){re&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)J=te[ne],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,oe,Se,J.data):t.texImage2D(i.TEXTURE_2D,ne,D,J.width,J.height,0,oe,Se,J.data);T.generateMipmaps=!1}else re?(me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,j.width,j.height),ge&&Et(T,j,oe,Se)):t.texImage2D(i.TEXTURE_2D,0,D,j.width,j.height,0,oe,Se,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,te[0].width,te[0].height,j.depth);for(let ne=0,He=te.length;ne<He;ne++)if(J=te[ne],T.format!==cn)if(oe!==null)if(re){if(ge)if(T.layerUpdates.size>0){let Ce=Bl(J.width,J.height,T.format,T.type);for(let ve of T.layerUpdates){let Xe=J.data.subarray(ve*Ce/J.data.BYTES_PER_ELEMENT,(ve+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,ve,J.width,J.height,1,oe,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,J.width,J.height,j.depth,oe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,D,J.width,J.height,j.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,J.width,J.height,j.depth,oe,Se,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,D,J.width,J.height,j.depth,0,oe,Se,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&me&&t.texStorage2D(i.TEXTURE_2D,Fe,D,te[0].width,te[0].height);for(let ne=0,He=te.length;ne<He;ne++)J=te[ne],T.format!==cn?oe!==null?re?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,oe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,D,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,J.width,J.height,oe,Se,J.data):t.texImage2D(i.TEXTURE_2D,ne,D,J.width,J.height,0,oe,Se,J.data)}else if(T.isDataArrayTexture)if(re){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,D,j.width,j.height,j.depth),ge)if(T.layerUpdates.size>0){let ne=Bl(j.width,j.height,T.format,T.type);for(let He of T.layerUpdates){let Ce=j.data.subarray(He*ne/j.data.BYTES_PER_ELEMENT,(He+1)*ne/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,j.width,j.height,1,oe,Se,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,oe,Se,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,oe,Se,j.data);else if(T.isData3DTexture)re?(me&&t.texStorage3D(i.TEXTURE_3D,Fe,D,j.width,j.height,j.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,oe,Se,j.data)):t.texImage3D(i.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,oe,Se,j.data);else if(T.isFramebufferTexture){if(me)if(re)t.texStorage2D(i.TEXTURE_2D,Fe,D,j.width,j.height);else{let ne=j.width,He=j.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,D,ne,He,0,oe,Se,null),ne>>=1,He>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ne=i.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ne){ne.appendChild(j),d.add(T),ne.onpaint=Xe=>{let wt=Xe.changedElements;for(let yn of d)wt.includes(yn.image)&&(yn.needsUpdate=!0)},ne.requestPaint();return}let He;try{He=ne.getElementImageDefaultSize(j)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ne.requestPaint();return}let Ce=Math.ceil(He.width),ve=Math.ceil(He.height);if(Ce===0||ve===0)return;(me||C.__width!==Ce||C.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ce,C.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ce,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(re&&me){let ne=Ve(te[0]);t.texStorage2D(i.TEXTURE_2D,Fe,D,ne.width,ne.height)}for(let ne=0,He=te.length;ne<He;ne++)J=te[ne],re?ge&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,Se,J):t.texImage2D(i.TEXTURE_2D,ne,D,oe,Se,J);T.generateMipmaps=!1}else if(re){if(me){let ne=Ve(j);t.texStorage2D(i.TEXTURE_2D,Fe,D,ne.width,ne.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Se,j)}else t.texImage2D(i.TEXTURE_2D,0,D,oe,Se,j);w(T)&&T.mipmapsAutoUpdate===!0&&M(ee),ue.__version=ae.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function se(C,T,z){if(T.image.length!==6)return;let ee=$e(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+z);let ae=n.get(Q);if(Q.version!==ae.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let ue=it.getPrimaries(it.workingColorSpace),K=T.colorSpace===ei?null:it.getPrimaries(T.colorSpace),j=T.colorSpace===ei||ue===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let oe=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ve=0;ve<6;ve++)!oe&&!Se?D[ve]=x(T.image[ve],!0,s.maxCubemapSize):D[ve]=Se?T.image[ve].image:T.image[ve],D[ve]=Ue(T,D[ve]);let J=D[0],te=r.convert(T.format,T.colorSpace),re=r.convert(T.type),me=b(T.internalFormat,te,re,T.normalized,T.colorSpace),ge=T.isVideoTexture!==!0,Fe=ae.__version===void 0||ee===!0,ne=Q.dataReady,He=_(T,J);rt(i.TEXTURE_CUBE_MAP,T);let Ce;if(T.isDepthTexture){if(me=v(T.format===Bn,T.type),Fe)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,J.width,J.height,0,te,re,null)}else if(oe){ge&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,J.width,J.height);for(let ve=0;ve<6;ve++){Ce=D[ve].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let wt=Ce[Xe];T.format!==cn?te!==null?ge?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,wt.width,wt.height,te,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,wt.width,wt.height,0,wt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,wt.width,wt.height,te,re,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,wt.width,wt.height,0,te,re,wt.data)}}}else{if(Ce=T.mipmaps,ge&&Fe){Ce.length>0&&He++;let ve=Ve(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Se){ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,D[ve].width,D[ve].height,te,re,D[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,D[ve].width,D[ve].height,0,te,re,D[ve].data);for(let Xe=0;Xe<Ce.length;Xe++){let yn=Ce[Xe].image[ve].image;ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,yn.width,yn.height,te,re,yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,yn.width,yn.height,0,te,re,yn.data)}}else{ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te,re,D[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,te,re,D[ve]);for(let Xe=0;Xe<Ce.length;Xe++){let wt=Ce[Xe];ge?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,te,re,wt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,te,re,wt.image[ve])}}}w(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ie(C,T,z,ee,Q,ae){let ue=r.convert(z.format,z.colorSpace),K=r.convert(z.type),j=b(z.internalFormat,ue,K,z.normalized,z.colorSpace),oe=n.get(T),Se=n.get(z);if(Se.__renderTarget=T,!oe.__hasExternalTextures){let D=Math.max(1,T.width>>ae),J=Math.max(1,T.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,j,D,J,T.depth,0,ue,K,null):t.texImage2D(Q,ae,j,D,J,0,ue,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Q,Se.__webglTexture,0,Mt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Q,Se.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ee=T.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,ae=v(T.stencilBuffer,Q),ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),ae,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let ee=T.textures;for(let Q=0;Q<ee.length;Q++){let ae=ee[Q],ue=r.convert(ae.format,ae.colorSpace),K=r.convert(ae.type),j=b(ae.internalFormat,ue,K,ae.normalized,ae.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt(T),j,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(C,T,z){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ae=ee?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),ee?pe(T.depthTexture,0):le(T.depthTexture,0);let ue=Q.__webglTexture,K=Mt(T),j=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,oe=T.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Nn)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,ue,0);else if(T.depthTexture.format===Bn)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(C){let T=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)We(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],C,0):We(T.__webglFramebuffer,C,0);else if(z){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ie(T.__webglDepthbuffer[ee],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ie(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,T,z){let ee=n.get(C);T!==void 0&&ie(ee.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&je(C)}function Nt(C){let T=C.texture,z=n.get(C),ee=n.get(T);C.addEventListener("dispose",F),P(C);let Q=C.textures,ae=C.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=T.version,a.memory.textures++),ae){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let j=0;j<T.mipmaps.length;j++)z.__webglFramebuffer[K][j]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ue)for(let K=0,j=Q.length;K<j;K++){let oe=n.get(Q[K]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&he(C)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let oe=r.convert(j.format,j.colorSpace),Se=r.convert(j.type),D=b(j.internalFormat,oe,Se,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),J=Mt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ie(z.__webglFramebuffer[K][j],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ie(z.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,j=Q.length;K<j;K++){let oe=Q[K],Se=n.get(oe),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Se.__webglTexture),rt(D,oe),ie(z.__webglFramebuffer,C,oe,i.COLOR_ATTACHMENT0+K,D,0),w(oe)&&M(D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ee.__webglTexture),rt(K,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)ie(z.__webglFramebuffer[j],C,T,i.COLOR_ATTACHMENT0,K,j);else ie(z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,K,0);w(T)?M(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&je(C)}function U(C){let T=C.textures;for(let z=0,ee=T.length;z<ee;z++){let Q=T[z];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let ae=S(C),ue=n.get(Q).__webglTexture;t.bindTexture(ae,ue),M(ae),t.unbindTexture()}}}let Ft=[];function _t(C){if(C.samples>0){if(he(C)===!1){let T=C.textures,z=C.width,ee=C.height,Q=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),K=T.length>1;if(K)for(let oe=0;oe<T.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let oe=0;oe<T.length;oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let Se=n.get(T[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,z,ee,0,0,z,ee,Q,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ft.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let oe=0;oe<T.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let Se=n.get(T[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function he(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ue(C,T){let z=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Bs&&z!==ei&&(it.getTransfer(z)===ct?(ee!==cn||Q!==Vt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",z)),T}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Z,this.getTextureUnits=ce,this.setTextureUnits=Me,this.setTexture2D=le,this.setTexture2DArray=be,this.setTexture3D=Re,this.setTextureCube=pe,this.rebindTextures=Qe,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=he,this.dispose=G}function B0(i,e){function t(n,s=ei){let r,a=it.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===bl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===Pt)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Gt)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Al)return i.RGB;if(n===cn)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===_s)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ia||n===Pa||n===Da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Na||n===Ua||n===Fa||n===Oa||n===lr||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Na)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fa)return r.COMPRESSED_R11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lr)return r.COMPRESSED_RG11_EAC;if(n===Ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===eo||n===to)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===cr||n===so)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:z0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends Un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,m=null,y=typeof XRWebGLBinding<"u",f=new Ql,p={},x=t.getContextAttributes(),w=null,M=null,S=[],b=[],v=new Ge,_=null,P=null,E=new Ot;E.viewport=new st;let R=new Ot;R.viewport=new st;let F=[E,R],L=new _a,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=S[$];return le===void 0&&(le=new ds,S[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=S[$];return le===void 0&&(le=new ds,S[$]=le),le.getGripSpace()},this.getHand=function($){let le=S[$];return le===void 0&&(le=new ds,S[$]=le),le.getHandSpace()};function Y($){let le=b.indexOf($.inputSource);if(le===-1)return;let be=S[le];be!==void 0&&(be.update($.inputSource,$.frame,c||a),be.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let $=0;$<S.length;$++){let le=b[$];le!==null&&(b[$]=null,S[$].disconnect(le))}B=null,G=null,f.reset();for(let $ in p)delete p[$];if(e.setRenderTarget(w),g=null,u=null,d=null,s=null,M=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Re=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?Bn:Nn,Re=x.stencil?Oi:Pt);let Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new xt(u.textureWidth,u.textureHeight,{format:cn,type:Vt,depthTexture:new zt(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new xt(g.framebufferWidth,g.framebufferHeight,{format:cn,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q($){for(let le=0;le<$.removed.length;le++){let be=$.removed[le],Re=b.indexOf(be);Re>=0&&(b[Re]=null,S[Re].disconnect(be))}for(let le=0;le<$.added.length;le++){let be=$.added[le],Re=b.indexOf(be);if(Re===-1){for(let Ne=0;Ne<S.length;Ne++)if(Ne>=b.length){b.push(be),Re=Ne;break}else if(b[Ne]===null){b[Ne]=be,Re=Ne;break}if(Re===-1)break}let pe=S[Re];pe&&pe.connect(be)}}function V($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let le=$.near,be=$.far;f.texture!==null&&(f.depthNear>0&&(le=f.depthNear),f.depthFar>0&&(be=f.depthFar)),L.near=R.near=E.near=le,L.far=R.far=E.far=be,(B!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,G=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Re=$.parent,pe=L.cameras;V(L,Re);for(let Ne=0;Ne<pe.length;Ne++)V(pe[Ne],Re);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Z($,L,Re)};function Z($,le,be){be===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=us*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function($){return p[$]};let ce=null;function Me($,le){if(h=le.getViewerPose(c||a),m=le,h!==null){let be=h.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Re=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Re=!0);for(let Ae=0;Ae<be.length;Ae++){let rt=be[Ae],$e=null;if(g!==null)$e=g.getViewport(rt);else{let Et=d.getViewSubImage(u,rt);$e=Et.viewport,Ae===0&&(e.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(M))}let Ye=F[Ae];Ye===void 0&&(Ye=new Ot,Ye.layers.enable(Ae),Ye.viewport=new st,F[Ae]=Ye),Ye.matrix.fromArray(rt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(rt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set($e.x,$e.y,$e.width,$e.height),Ae===0&&(L.matrix.copy(Ye.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Re===!0&&L.cameras.push(Ye)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ae=d.getDepthInformation(be[0]);Ae&&Ae.isValid&&Ae.texture&&f.init(Ae,s.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<be.length;Ae++){let rt=be[Ae].camera;if(rt){let $e=p[rt];$e||($e=new Js,p[rt]=$e);let Ye=d.getCameraImage(rt);$e.sourceTexture=Ye}}}}for(let be=0;be<S.length;be++){let Re=b[be],pe=S[be];Re!==null&&pe!==void 0&&pe.update(Re,le,c||a)}ce&&ce($,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Le=new pu;Le.setAnimationLoop(Me),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},V0=new Ze,wu=new ke;wu.set(-1,0,0,0,1,0,0,0,1);function G0(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ul(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,x,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,M)):p.isMeshMatcapMaterial?(r(f,p),m(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,x,w):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===kt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===kt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let x=e.get(p),w=x.envMap,M=x.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,x,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*x,f.scale.value=w*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,x){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let x=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H0(i,e,t,n){let s={},r={};function a(x,w){let M=w.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,w){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let S=w.program;n.updateUBOMapping(x,S);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let w=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],M=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,v=M.length;b<v;b++){let _=M[b];if(Array.isArray(_))for(let P=0,E=_.length;P<E;P++)h(_[P],b,P,S);else h(_,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,w,M,S){if(u(x,w,M,S)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let _=0;for(let P=0;P<v.length;P++){let E=v[P],R=y(E,!0);d(E,x.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function d(x,w,M){typeof x=="number"||typeof x=="boolean"?w[M]=x:x.isMatrix3?(w[M]=x.elements[0],w[M+1]=x.elements[1],w[M+2]=x.elements[2],w[M+3]=0,w[M+4]=x.elements[3],w[M+5]=x.elements[4],w[M+6]=x.elements[5],w[M+7]=0,w[M+8]=x.elements[6],w[M+9]=x.elements[7],w[M+10]=x.elements[8],w[M+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-M),M):x.toArray(w,M)}function u(x,w,M,S){let b=x.value,v=w+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let _=S[v],P=!1;for(let E=0;E<b.length;E++)g(b[E],_,E)===!0&&(P=!0);return P}return g(b,S,v)}function g(x,w,M){if(w[M]===void 0)return typeof x=="number"||typeof x=="boolean"?w[M]=x:ArrayBuffer.isView(x)?w[M]=x.slice():w[M]=x.clone(),!0;{let S=w[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return w[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let w=x.uniforms,M=0,S=16;for(let v=0,_=w.length;v<_;v++){let P=Array.isArray(w[v])?w[v]:[w[v]];for(let E=0,R=P.length;E<R;E++){let F=P[E],L=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(w[v])||Array.isArray(F.value),G=M;for(let W=0,q=L.length;W<q;W++){let V=L[W],Z=y(V,B),ce=M%S,Me=ce%Z.boundary,Le=ce+Me;M+=Me,Le!==0&&S-Le<Z.storage&&(M+=S-Le),W===0&&(G=M),M+=Z.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let b=M%S;return b>0&&(M+=S-b),x.__size=M,x.__cache={},this}function y(x,w){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let w=x.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var W0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function X0(){return Vn===null&&(Vn=new qs(W0,16,16,_i,Gt),Vn.name="DFG_LUT",Vn.minFilter=pt,Vn.magFilter=pt,Vn.wrapS=Dn,Vn.wrapT=Dn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var ho=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Vt}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=g,f=new Set([Ca,Ea,Aa]),p=new Set([Vt,Pt,ys,Oi,wa,Ta]),x=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,v=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,F=null,L=null,B=null,G=null;this._outputColorSpace=rn;let Y=0,W=0,q=null,V=-1,Z=null,ce=new st,Me=new st,Le=null,$=new Je(0),le=0,be=t.width,Re=t.height,pe=1,Ne=null,ht=null,Ae=new st(0,0,be,Re),rt=new st(0,0,be,Re),$e=!1,Ye=new jn,Et=new oa,I=!1,se=!1,ie=new Ze,Ie=new O,We=new st,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Nt(){return q===null?pe:1}let U=n;function Ft(A,N){return t.getContext(A,N)}let _t,Mt,he,Ct,Ue,Ve,C,T,z,ee,Q,ae,ue,K,j,oe,Se,D,J,te,re,me,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ve,!1),U===null){let N="webgl2";if(U=Ft(N,A),U===null)throw Ft(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(A){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Oe("WebGLRenderer: "+A.message),A}function Fe(){_t=new ng(U),_t.init(),re=new B0(U,_t),Mt=new Xm(U,_t,e,re),he=new F0(U,_t),Mt.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),L=U.createFramebuffer(),B=U.createFramebuffer(),G=U.createFramebuffer(),Ct=new rg(U),Ue=new b0,Ve=new O0(U,_t,he,Ue,Mt,re,Ct),C=new tg(E),T=new sd(U),me=new Hm(U,T),z=new ig(U,T,Ct,me),ee=new og(U,z,T,me,Ct),D=new ag(U,Mt,Ve),j=new qm(Ue),Q=new M0(E,C,_t,Mt,me,j),ae=new G0(E,Ue),ue=new w0,K=new I0(_t),Se=new Gm(E,C,he,ee,m,l),oe=new U0(E,ee,Mt),ge=new H0(U,Ct,Mt,he),J=new Wm(U,_t,Ct),te=new sg(U,_t,Ct),Ct.programs=Q.programs,E.capabilities=Mt,E.extensions=_t,E.properties=Ue,E.renderLists=ue,E.shadowMap=oe,E.state=he,E.info=Ct}y!==Vt&&(P=new cg(y,t.width,t.height,o,s,r));let ne=new ec(E,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A===void 0||A===pe||(pe=A,this.setSize(be,Re,!1))},this.getSize=function(A){return A.set(be,Re)},this.setSize=function(A,N,X=!0){if(ne.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,Re=N,t.width=Math.floor(A*pe),t.height=Math.floor(N*pe),X===!0&&(t.style.width=A+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(be*pe,Re*pe).floor()},this.setDrawingBufferSize=function(A,N,X){be=A,Re=N,pe=X,t.width=Math.floor(A*X),t.height=Math.floor(N*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(y===Vt){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ce)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,N,X,k){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,N,X,k),he.viewport(ce.copy(Ae).multiplyScalar(Nt()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,N,X,k){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,N,X,k),he.scissor(Me.copy(rt).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){he.setScissorTest($e=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,X=!0){let k=0;if(A){let H=!1;if(q!==null){let fe=q.texture.format;H=f.has(fe)}if(H){let fe=q.texture.type,we=p.has(fe),de=Se.getClearColor(),_e=Se.getClearAlpha(),De=de.r,ze=de.g,nt=de.b;we?(x[0]=De,x[1]=ze,x[2]=nt,x[3]=_e,U.clearBufferuiv(U.COLOR,0,x)):(w[0]=De,w[1]=ze,w[2]=nt,w[3]=_e,U.clearBufferiv(U.COLOR,0,w))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P!==null&&P.dispose(),Se.dispose(),ue.dispose(),K.dispose(),Ve.dispose(),Ue.dispose(),C.dispose(),ee.dispose(),z.dispose(),me.dispose(),ge.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",_c),ne.removeEventListener("sessionend",Mc),Si.stop()};function He(A){A.preventDefault(),Dl("WebGLRenderer: Context Lost."),R=!0}function Ce(){Dl("WebGLRenderer: Context Restored."),R=!1;let A=Ct.autoReset,N=oe.enabled,X=oe.autoUpdate,k=oe.needsUpdate,H=oe.type;Fe(),Ct.autoReset=A,oe.enabled=N,oe.autoUpdate=X,oe.needsUpdate=k,oe.type=H}function ve(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let N=A.target;N.removeEventListener("dispose",Xe),wt(N)}function wt(A){yn(A),Ue.remove(A)}function yn(A){let N=Ue.get(A).programs;N!==void 0&&(N.forEach(function(X){Q.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,X,k,H,fe){N===null&&(N=je);let we=H.isMesh&&H.matrixWorld.determinantAffine()<0,de=tf(A,N,X,k,H);he.setMaterial(k,we);let _e=X.index,De=1;if(k.wireframe===!0){if(_e=z.getWireframeAttribute(X),_e===void 0)return;De=2}let ze=X.drawRange,nt=X.attributes.position,Ee=ze.start*De,Ke=(ze.start+ze.count)*De;fe!==null&&(Ee=Math.max(Ee,fe.start*De),Ke=Math.min(Ke,(fe.start+fe.count)*De)),_e!==null?(Ee=Math.max(Ee,0),Ke=Math.min(Ke,_e.count)):nt!=null&&(Ee=Math.max(Ee,0),Ke=Math.min(Ke,nt.count));let bt=Ke-Ee;if(bt<0||bt===1/0)return;me.setup(H,k,de,X,_e);let mt,dt=J;if(_e!==null&&(mt=T.get(_e),dt=te,dt.setIndex(mt)),H.isMesh)k.wireframe===!0?(he.setLineWidth(k.wireframeLinewidth*Nt()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(H.isLine){let Wt=k.linewidth;Wt===void 0&&(Wt=1),he.setLineWidth(Wt*Nt()),H.isLineSegments?dt.setMode(U.LINES):H.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else H.isPoints?dt.setMode(U.POINTS):H.isSprite&&dt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Wt=H._multiDrawStarts,Te=H._multiDrawCounts,$t=H._multiDrawCount,ot=_e?T.get(_e).bytesPerElement:1,wi=Ue.get(k).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)wi.setValue(U,"_gl_DrawID",Xt),dt.render(Wt[Xt]/ot,Te[Xt])}else if(H.isInstancedMesh)dt.renderInstances(Ee,bt,H.count);else if(X.isInstancedBufferGeometry){let Wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Wt);dt.renderInstances(Ee,bt,Te)}else dt.render(Ee,bt)};function yc(A,N,X,k){F!==null&&A.isNodeMaterial&&F.setObject(k,A),I===!0&&j.setState(A,X,!1),A.transparent===!0&&A.side===ft&&A.forceSinglePass===!1?(A.side=kt,A.needsUpdate=!0,Cs(A,N,k),A.side=xi,A.needsUpdate=!0,Cs(A,N,k),A.side=ft):Cs(A,N,k)}this.compile=function(A,N,X=null){X===null&&(X=A),F!==null&&F.renderStart(A,N,X),b=K.get(X),b.init(N),_.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),se=this.localClippingEnabled,I=j.init(this.clippingPlanes,se),I===!0&&j.setGlobalState(this.clippingPlanes,N),F!==null&&oe.render(b.state.shadowsArray,X,N);let k=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let de=fe[we];yc(de,X,N,H),k.add(de)}else yc(fe,X,N,H),k.add(fe)}),b=_.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(A,N,X=null){let k=this.compile(A,N,X);return new Promise(H=>{function fe(){if(k.forEach(function(we){let _e=Ue.get(we).currentProgram;(_e===void 0||_e.isReady())&&k.delete(we)}),k.size===0){H(A);return}setTimeout(fe,10)}_t.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Po=null;function Qu(A){Po&&Po(A)}function _c(){Si.stop()}function Mc(){Si.start()}let Si=new pu;Si.setAnimationLoop(Qu),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(A){Po=A,ne.setAnimationLoop(A),A===null?Si.stop():Si.start()},ne.addEventListener("sessionstart",_c),ne.addEventListener("sessionend",Mc),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;F!==null&&F.renderStart(A,N);let X=ne.enabled===!0&&ne.isPresenting===!0,k=P!==null&&(q===null||X)&&P.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,N,q),b=K.get(A,_.length),b.init(N),b.state.textureUnits=Ve.getTextureUnits(),_.push(b),ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Et.setFromArrayCamera(N):Ye.setFromProjectionMatrix(ie,pn,N.reversedDepth),se=this.localClippingEnabled,I=j.init(this.clippingPlanes,se),S=ue.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let we=E.xr.getDepthSensingMesh();we!==null&&Do(we,N,-1/0,E.sortObjects)}Do(A,N,0,E.sortObjects),S.finish(),F!==null&&F.updateLights(b.state.lightsArray),E.sortObjects===!0&&S.sort(Ne,ht),Qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Qe&&Se.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),I===!0&&j.beginShadows();let H=b.state.shadowsArray;if(oe.render(H,A,N),I===!0&&j.endShadows(),(k&&P.hasRenderPass())===!1){let we=S.opaque,de=S.transmissive;if(b.setupLights(),N.isArrayCamera){let _e=N.cameras;if(de.length>0)for(let De=0,ze=_e.length;De<ze;De++){let nt=_e[De];Sc(we,de,A,nt)}Qe&&Se.render(A);for(let De=0,ze=_e.length;De<ze;De++){let nt=_e[De];bc(S,A,nt,nt.viewport)}}else de.length>0&&Sc(we,de,A,N),Qe&&Se.render(A),bc(S,A,N)}q!==null&&W===0&&(Ve.updateMultisampleRenderTarget(q),Ve.updateRenderTargetMipmap(q)),k&&P.end(E),A.isScene===!0&&A.onAfterRender(E,A,N),me.resetDefaultState(),V=-1,Z=null,_.pop(),_.length>0?(b=_[_.length-1],Ve.setTextureUnits(b.state.textureUnits),I===!0&&j.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,F!==null&&F.renderEnd()};function Do(A,N,X,k){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let we=N.isArrayCamera?Et:Ye;if(!A.frustumCulled||A.intersectsFrustum(we)){k&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ie);let de=ee.update(A),_e=A.material;_e.visible&&S.push(A,de,_e,X,We.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let we=N.isArrayCamera?Et:Ye;if(!A.frustumCulled||A.intersectsFrustum(we)){let de=ee.update(A),_e=A.material;if(k&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),We.copy(de.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(ie)),Array.isArray(_e)){let De=de.groups;for(let ze=0,nt=De.length;ze<nt;ze++){let Ee=De[ze],Ke=_e[Ee.materialIndex];Ke&&Ke.visible&&S.push(A,de,Ke,X,We.z,Ee,N)}}else _e.visible&&S.push(A,de,_e,X,We.z,null,N)}}}let fe=A.children;for(let we=0,de=fe.length;we<de;we++)Do(fe[we],N,X,k)}function bc(A,N,X,k){let{opaque:H,transmissive:fe,transparent:we}=A;b.setupLightsView(X),I===!0&&j.setGlobalState(E.clippingPlanes,X),k&&he.viewport(ce.copy(k)),H.length>0&&vr(H,N,X),fe.length>0&&vr(fe,N,X),we.length>0&&vr(we,N,X),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Sc(A,N,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Ee=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new xt(1,1,{generateMipmaps:!0,type:Ee?Gt:Vt,minFilter:on,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let fe=b.state.transmissionRenderTarget[k.id],we=k.viewport||ce;fe.setSize(we.z*E.transmissionResolutionScale,we.w*E.transmissionResolutionScale);let de=E.getRenderTarget(),_e=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(fe),E.getClearColor($),le=E.getClearAlpha(),le<1&&E.setClearColor(16777215,.5),E.clear(),Qe&&Se.render(X);let ze=E.toneMapping;E.toneMapping=On;let nt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),I===!0&&j.setGlobalState(E.clippingPlanes,k),vr(A,X,k),Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ke=0,bt=N.length;Ke<bt;Ke++){let mt=N[Ke],{object:dt,geometry:Wt,material:Te,group:$t}=mt;if(Te.side===ft&&dt.layers.test(k.layers)){let ot=Te.side;Te.side=kt,Te.needsUpdate=!0,wc(dt,X,k,Wt,Te,$t),Te.side=ot,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe))}E.setRenderTarget(de,_e,De),E.setClearColor($,le),nt!==void 0&&(k.viewport=nt),E.toneMapping=ze}function vr(A,N,X){let k=N.isScene===!0?N.overrideMaterial:null;for(let H=0,fe=A.length;H<fe;H++){let we=A[H],{object:de,geometry:_e,group:De}=we,ze=we.material;ze.allowOverride===!0&&k!==null&&(ze=k),de.layers.test(X.layers)&&wc(de,N,X,_e,ze,De)}}function wc(A,N,X,k,H,fe){F!==null&&H.isNodeMaterial&&F.setObject(A,H),A.onBeforeRender(E,N,X,k,H,fe),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(E,N,X,k,A,fe),H.transparent===!0&&H.side===ft&&H.forceSinglePass===!1?(H.side=kt,H.needsUpdate=!0,E.renderBufferDirect(X,N,k,H,A,fe),H.side=xi,H.needsUpdate=!0,E.renderBufferDirect(X,N,k,H,A,fe),H.side=ft):E.renderBufferDirect(X,N,k,H,A,fe),A.onAfterRender(E,N,X,k,H,fe)}function Tc(A){let N=0;for(let X of A)X.texture!==null&&N++;return N}function Cs(A,N,X){N.isScene!==!0&&(N=je);let k=Ue.get(A),H=b.state.lights,fe=b.state.shadowsArray,we=H.state.version,de=Q.getParameters(A,H.state,fe,N,X,b.state.lightProbeGridArray),_e=Q.getProgramCacheKey(de),De=k.programs;k.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;k.envMap=C.get(A.envMap||k.environment,ze),k.envMapRotation=k.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Xe),De=new Map,k.programs=De,k.programVariants=new Map);let nt=De.get(_e);if(nt!==void 0){if(k.currentProgram===nt&&k.lightsStateVersion===we)return Ec(A,de),nt}else de.uniforms=Q.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,X,de),A.onBeforeCompile(de,E),nt=Q.acquireProgram(de,_e),De.set(_e,nt),k.uniforms=de.uniforms;let Ee=k.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Ec(A,de),k.needsLights=sf(A),k.lightsStateVersion=we,k.needsLights&&(Ee.ambientLightColor.value=H.state.ambient,Ee.sunLights.value=H.state.sun,Ee.sunLightShadows.value=H.state.sunShadow,Ee.directionalLights.value=H.state.directional,Ee.directionalLightShadows.value=H.state.directionalShadow,Ee.spotLights.value=H.state.spot,Ee.spotLightShadows.value=H.state.spotShadow,Ee.rectAreaLights.value=H.state.rectArea,Ee.ltc_1.value=H.state.rectAreaLTC1,Ee.ltc_2.value=H.state.rectAreaLTC2,Ee.pointLights.value=H.state.point,Ee.pointLightShadows.value=H.state.pointShadow,Ee.hemisphereLights.value=H.state.hemi,Ee.sunShadowMatrix.value=H.state.sunShadowMatrix,Ee.sunShadowCascade.value=H.state.sunShadowCascade,Ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ee.spotLightMatrix.value=H.state.spotLightMatrix,Ee.spotLightMap.value=H.state.spotLightMap,Ee.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=Tc(b.state.lightProbeGridArray),k.currentProgram=nt,k.uniformsList=null,nt}function ef(A,N,X,k,H){let fe=Ue.get(A),we=fe.currentProgram.id+","+k+","+H,de=fe.programVariants.get(we);return de===void 0?(de=Cs(A,N,X),fe.programVariants.set(we,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=k,fe.toneMapping=H),de}function Ac(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=bs.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Ec(A,N){let X=Ue.get(A);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function tf(A,N,X,k,H){N.isScene!==!0&&(N=je),Ve.resetTextureUnits();let fe=N.fog,we=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,de=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:it.workingColorSpace,_e=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,De=C.get(k.envMap||we,_e),ze=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,nt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color,mt=On;k.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(mt=E.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Wt=dt!==void 0?dt.length:0,Te=Ue.get(k),$t=b.state.lights;if(I===!0&&(se===!0||A!==Z)){let gt=A===Z&&k.id===V;j.setState(k,A,gt)}let ot=!1,wi=!1;k.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==$t.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==De||k.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==j.numPlanes||Te.numIntersection!==j.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==nt||Te.morphTargets!==Ee||Te.morphNormals!==Ke||Te.morphColors!==bt||Te.morphTargetsCount!==Wt||Te.numLightProbeGrids!==Tc(b.state.lightProbeGridArray)?ot=!0:(Te.outputColorSpace!==de||Te.toneMapping!==mt)&&(wi=!0):(ot=!0,Te.__version=k.version);let Xt=Te.currentProgram;(ot===!0||wi===!0)&&(Xt=wi===!0?ef(k,N,H,de,mt):Cs(k,N,H),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Xt,Te));let xr=!1,ai=!1,Ti=!1,at=Xt.getUniforms(),Ut=Te.uniforms;if(he.useProgram(Xt.program)&&(xr=!0,ai=!0,Ti=!0),k.id!==V&&(V=k.id,ai=!0),xr||Z!==A){he.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),at.setValue(U,"projectionMatrix",A.projectionMatrix),at.setValue(U,"viewMatrix",A.matrixWorldInverse);let Rt=at.map.cameraPosition;Rt!==void 0&&Rt.setValue(U,Ie.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&at.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&at.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,ai=!0,Ti=!0)}if(Te.needsLights&&($t.state.sunShadowMap.length>0&&at.setValue(U,"sunShadowMap",$t.state.sunShadowMap,Ve),$t.state.directionalShadowMap.length>0&&at.setValue(U,"directionalShadowMap",$t.state.directionalShadowMap,Ve),$t.state.spotShadowMap.length>0&&at.setValue(U,"spotShadowMap",$t.state.spotShadowMap,Ve),$t.state.pointShadowMap.length>0&&at.setValue(U,"pointShadowMap",$t.state.pointShadowMap,Ve)),H.isSkinnedMesh){at.setOptional(U,H,"bindMatrix"),at.setOptional(U,H,"bindMatrixInverse");let gt=H.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),at.setValue(U,"boneTexture",gt.boneTexture,Ve))}H.isBatchedMesh&&(at.setOptional(U,H,"batchingTexture"),at.setValue(U,"batchingTexture",H._matricesTexture,Ve),at.setOptional(U,H,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",H._indirectTexture,Ve),at.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&at.setValue(U,"batchingColorTexture",H._colorsTexture,Ve));let _n=X.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&D.update(H,X,Xt),(ai||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,at.setValue(U,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Ut.envMapIntensity.value=N.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=X0()),ai){if(at.setValue(U,"toneMappingExposure",E.toneMappingExposure),Te.needsLights&&nf(Ut,Ti),fe&&k.fog===!0&&ae.refreshFogUniforms(Ut,fe),ae.refreshMaterialUniforms(Ut,k,pe,Re,b.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let gt=M,Rt=0;for(let Rn of b.state.lightProbeGridArray)Rn.texture!==null&&(gt.textures[Rt]=Rn.texture,gt.min[Rt]=Rn.boundingBox.min,gt.max[Rt]=Rn.boundingBox.max,gt.resolution[Rt]=Rn.resolution,gt.intensity[Rt]=Rn.intensity,Rt++);for(let Rn in gt)gt[Rn].length=Rt;Ut.probesSH.value=gt.textures,Ut.probesMin.value=gt.min,Ut.probesMax.value=gt.max,Ut.probesResolution.value=gt.resolution,Ut.probesIntensity.value=gt.intensity}bs.upload(U,Ac(Te),Ut,Ve)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(bs.upload(U,Ac(Te),Ut,Ve),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&at.setValue(U,"center",H.center),at.setValue(U,"modelViewMatrix",H.modelViewMatrix),at.setValue(U,"normalMatrix",H.normalMatrix),at.setValue(U,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){let gt=k.uniformsGroups;for(let Rt=0,Rn=gt.length;Rt<Rn;Rt++){let Rc=gt[Rt];ge.update(Rc,Xt),ge.bind(Rc,Xt)}}return Xt}function nf(A,N){A.ambientLightColor.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function sf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,N,X){let k=Ue.get(A);k.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=N,Ue.get(A.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let X=Ue.get(A);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,X=0){q=A,Y=N,W=X;let k=null,H=!1,fe=!1;if(A){let de=Ue.get(A);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),ce.copy(A.viewport),Me.copy(A.scissor),Le=A.scissorTest,he.viewport(ce),he.scissor(Me),he.setScissorTest(Le),V=-1;return}else if(de.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(de.__hasExternalTextures)Ve.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(de.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let _e=A.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let De=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[N])?k=De[N][X]:k=De[N],H=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?k=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?k=De[X]:k=De,ce.copy(A.viewport),Me.copy(A.scissor),Le=A.scissorTest}else ce.copy(Ae).multiplyScalar(pe).round(),Me.copy(rt).multiplyScalar(pe).round(),Le=$e;if(X!==0&&(k=L),he.bindFramebuffer(U.FRAMEBUFFER,k)&&he.drawBuffers(A,k),he.viewport(ce),he.scissor(Me),he.setScissorTest(Le),H){let de=Ue.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,X)}else if(fe){let de=N;for(let _e=0;_e<A.textures.length;_e++){let De=Ue.get(A.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,De.__webglTexture,X,de)}}else if(A!==null&&X!==0){let de=Ue.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,X)}V=-1};function Cc(A){let N=Ue.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=Mt.textureFormatReadable(A.format),N.__typeReadable=Mt.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,X,k,H,fe,we,de=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we]),Array.isArray(_e)&&(_e=_e[0]),_e){let De=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);try{let ze=A.textures[de],nt=ze.format,Ee=ze.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ke=Cc(ze);if(Ke.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-k&&X>=0&&X<=A.height-H&&U.readPixels(N,X,k,H,re.convert(nt),re.convert(Ee),fe)}finally{he.bindFramebuffer(U.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,N,X,k,H,fe,we,de=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we]),Array.isArray(_e)&&(_e=_e[0]),_e)if(N>=0&&N<=A.width-k&&X>=0&&X<=A.height-H){let De=he.getBoundFramebuffer(U.READ_FRAMEBUFFER);he.bindFramebuffer(U.READ_FRAMEBUFFER,_e);let ze=A.textures[de],nt=ze.format,Ee=ze.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Ke=Cc(ze);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(N,X,k,H,re.convert(nt),re.convert(Ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(U.READ_FRAMEBUFFER,De);let mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zh(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(bt),U.deleteSync(mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,X=0){let k=Math.pow(2,-X),H=Math.floor(A.image.width*k),fe=Math.floor(A.image.height*k),we=N!==null?N.x:0,de=N!==null?N.y:0;Ve.setTexture2D(A,0),he.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,we,de,H,fe),he.unbindTexture()},this.copyTextureToTexture=function(A,N,X=null,k=null,H=0,fe=0){let we,de,_e,De,ze,nt,Ee,Ke,bt,mt=A.isCompressedTexture?A.mipmaps[fe]:A.image;if(X!==null)we=X.max.x-X.min.x,de=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,ze=X.min.y,nt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-H);we=Math.floor(A.width*at),de=Math.floor(A.height*at),A.isDataArrayTexture?_e=mt.depth:A.isData3DTexture?_e=Math.floor(mt.depth*at):_e=1,De=0,ze=0,nt=0}k!==null?(Ee=k.x,Ke=k.y,bt=k.z):(Ee=0,Ke=0,bt=0);let dt=re.convert(N.format),Wt=re.convert(N.type),Te;N.isData3DTexture?(Ve.setTexture3D(N,0),Te=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),Te=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),Te=U.TEXTURE_2D),he.activeTexture(U.TEXTURE0),he.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),he.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),he.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let $t=he.getParameter(U.UNPACK_ROW_LENGTH),ot=he.getParameter(U.UNPACK_IMAGE_HEIGHT),wi=he.getParameter(U.UNPACK_SKIP_PIXELS),Xt=he.getParameter(U.UNPACK_SKIP_ROWS),xr=he.getParameter(U.UNPACK_SKIP_IMAGES);he.pixelStorei(U.UNPACK_ROW_LENGTH,mt.width),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,mt.height),he.pixelStorei(U.UNPACK_SKIP_PIXELS,De),he.pixelStorei(U.UNPACK_SKIP_ROWS,ze),he.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let ai=A.isDataArrayTexture||A.isData3DTexture,Ti=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let at=Ue.get(A),Ut=Ue.get(N),_n=Ue.get(at.__renderTarget),gt=Ue.get(Ut.__renderTarget);he.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<_e;Rt++)ai&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,H,nt+Rt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,fe,bt+Rt)),U.blitFramebuffer(De,ze,De+we,ze+de,Ee,Ke,Ee+we,Ke+de,U.DEPTH_BUFFER_BIT,U.NEAREST);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Ue.has(A)){let at=Ue.get(A),Ut=Ue.get(N);he.bindFramebuffer(U.READ_FRAMEBUFFER,B),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let _n=0;_n<_e;_n++)ai?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.__webglTexture,H,nt+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,at.__webglTexture,H),Ti?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,fe,bt+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,fe),H!==0?U.blitFramebuffer(De,ze,De+we,ze+de,Ee,Ke,Ee+we,Ke+de,U.COLOR_BUFFER_BIT,U.NEAREST):Ti?U.copyTexSubImage3D(Te,fe,Ee,Ke,bt+_n,De,ze,we,de):U.copyTexSubImage2D(Te,fe,Ee,Ke,De,ze,we,de);he.bindFramebuffer(U.READ_FRAMEBUFFER,null),he.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ti?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Te,fe,Ee,Ke,bt,we,de,_e,dt,Wt,mt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,fe,Ee,Ke,bt,mt.width,mt.height,_e,dt,mt.data):U.texSubImage3D(Te,fe,Ee,Ke,bt,we,de,_e,dt,Wt,mt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Ee,Ke,we,de,dt,Wt,mt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Ee,Ke,mt.width,mt.height,dt,mt.data):U.texSubImage2D(U.TEXTURE_2D,fe,Ee,Ke,we,de,dt,Wt,mt);he.pixelStorei(U.UNPACK_ROW_LENGTH,$t),he.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),he.pixelStorei(U.UNPACK_SKIP_PIXELS,wi),he.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),he.pixelStorei(U.UNPACK_SKIP_IMAGES,xr),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),he.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){Y=0,W=0,q=null,he.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var hn=Uint8Array,Ts=Uint16Array,q0=Int32Array,Tu=new hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Au=new hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Y0=new hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Eu=function(i,e){for(var t=new Ts(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new q0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Cu=Eu(Tu,2),Ru=Cu.b,Z0=Cu.r;Ru[28]=258,Z0[258]=28;var Iu=Eu(Au,0),J0=Iu.b,z1=Iu.r,ic=new Ts(32768);for(lt=0;lt<32768;++lt)ti=(lt&43690)>>1|(lt&21845)<<1,ti=(ti&52428)>>2|(ti&13107)<<2,ti=(ti&61680)>>4|(ti&3855)<<4,ic[lt]=((ti&65280)>>8|(ti&255)<<8)>>1;var ti,lt,dr=(function(i,e,t){for(var n=i.length,s=0,r=new Ts(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ts(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ts(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],d=a[i[s]-1]++<<h,u=d|(1<<h)-1;d<=u;++d)o[ic[d]>>l]=c}else for(o=new Ts(n),s=0;s<n;++s)i[s]&&(o[s]=ic[a[i[s]-1]++]>>15-i[s]);return o}),pr=new hn(288);for(lt=0;lt<144;++lt)pr[lt]=8;var lt;for(lt=144;lt<256;++lt)pr[lt]=9;var lt;for(lt=256;lt<280;++lt)pr[lt]=7;var lt;for(lt=280;lt<288;++lt)pr[lt]=8;var lt,Pu=new hn(32);for(lt=0;lt<32;++lt)Pu[lt]=5;var lt;var $0=dr(pr,9,1);var K0=dr(Pu,5,1),tc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},En=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},nc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},j0=function(i){return(i+7)/8|0},Q0=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new hn(i.subarray(e,t))};var ev=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Cn=function(i,e,t){var n=new Error(e||ev[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Cn),!t)throw n;return n},tv=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,d=e.p||0,u=e.b||0,g=e.l,m=e.d,y=e.m,f=e.n;if(!s||h&&!g)return o?new hn(0):t.subarray(0,e.b||0);o&&(t=new hn(s*3));var p=function(Ae){var rt=t.length;if(Ae>rt){var $e=new hn(Math.max(rt*2,Ae));$e.set(t),t=$e}};do{if(!g){h=En(i,d,1);var x=En(i,d+1,3);if(d+=3,x)if(x==1)g=$0,m=K0,y=9,f=5;else if(x==2){var b=En(i,d,31)+257,v=En(i,d+10,15)+4,_=b+En(i,d+5,31)+1;d+=14;for(var P=new hn(_),E=new hn(19),R=0;R<v;++R)E[Y0[R]]=En(i,d+R*3,7);d+=v*3;for(var F=tc(E),L=(1<<F)-1,B=dr(E,F,1),R=0;R<_;){var G=B[En(i,d,L)];d+=G&15;var w=G>>4;if(w<16)P[R++]=w;else{var Y=0,W=0;for(w==16?(W=3+En(i,d,3),d+=2,Y=P[R-1]):w==17?(W=3+En(i,d,7),d+=3):w==18&&(W=11+En(i,d,127),d+=7);W--;)P[R++]=Y}}var q=P.subarray(0,b),V=P.subarray(b);y=tc(q),f=tc(V),g=dr(q,y,1),m=dr(V,f,1)}else Cn(1);else{var w=j0(d)+4,M=i[w-4]|i[w-3]<<8,S=w+M;if(S>s){l&&Cn(0);break}c&&p(u+M),t.set(i.subarray(w,Math.min(S,w+t.length-u)),u),e.b=u+=M,e.p=d=S*8,e.f=h;continue}if(d>a){l&&Cn(0);break}}c&&p(u+131072);for(var Z=(1<<y)-1,ce=(1<<f)-1,Me=d;;Me=d){var Y=g[nc(i,d)&Z],Le=Y>>4;if(d+=Y&15,d>a){l&&Cn(0);break}if(Y||Cn(2),Le<256)t[u++]=Le;else if(Le==256){Me=d,g=null;break}else{var $=Le-254;if(Le>264){var R=Le-257,le=Tu[R];$=En(i,d,(1<<le)-1)+Ru[R],d+=le}var be=m[nc(i,d)&ce],Re=be>>4;be||Cn(3),d+=be&15;var V=J0[Re];if(Re>3){var le=Au[Re];V+=nc(i,d)&(1<<le)-1,d+=le}if(d>a){l&&Cn(0);break}c&&p(u+131072);var pe=u+$;if(u<V){var Ne=r-V,ht=Math.min(V,pe);for(Ne+u<0&&Cn(3);u<ht;++u)t[u]=n[Ne+u]}for(;u<pe;++u)t[u]=t[u-V]}}e.l=g,e.p=Me,e.b=u,e.f=h,g&&(h=1,e.m=y,e.d=m,e.n=f)}while(!h&&(c||u<t.length));return u!=t.length&&o?Q0(t,0,u):t.subarray(0,u)};var nv=new hn(0);var iv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Cn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},sv=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Du(i,e){var t=iv(i),n=i.length-t-8,s=sv(i);return(n<0||s>n*1032)&&Cn(6,"invalid gzip data"),tv(i.subarray(t,-8),{i:2},e&&e.out||new hn(s),e&&e.dictionary)}var rv=typeof TextDecoder<"u"&&new TextDecoder,av=0;try{rv.decode(nv,{stream:!0}),av=1}catch{}var fn={};fn.supported=!0;fn.ready=Promise.resolve();function un(i){if(!i)throw new Error("Assertion failed")}function po(i){return i>>>1^-(i&1)}fn.decodeVertexBuffer=(i,e,t,n,s)=>{un(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),d=r===0?null:n.slice(c+t,c+l),u=1,g=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let y=0;y<e;y+=a){let f=Math.min(e-y,a),p=(f+15&-16)>>>4,x=(p+3&-4)>>>2,w=u;u+=r===0?0:t/4,o.fill(0);for(let M=0;M<t;M++){let S=M*f,b=r===0?0:n[w+(M>>>2)]>>>((M&3)<<1)&3;if(b===2)continue;if(b===3){o.set(n.subarray(u,u+f),S),u+=f;continue}let v=u;u+=x;for(let _=0;_<p;_++){let P=n[v+(_>>>2)]>>>((_&3)<<1)&3,E=g[r===0?0:b+1][P],R=S+(_<<4);if(E!==0)if(E===1){let F=u;u+=2;for(let L=0;L<16;L++){let B=L&7,G=n[F+(L>>>3)]>>>B&1;G===1&&(G=n[u++]),o[R+L]=G}}else if(E===2){let F=u;u+=4;for(let L=0;L<16;L++){let B=6-((L&3)<<1),G=n[F+(L>>>2)]>>>B&3;G===3&&(G=n[u++]),o[R+L]=G}}else if(E===4){let F=u;u+=8;for(let L=0;L<16;L++){let B=4-((L&1)<<2),G=n[F+(L>>>1)]>>>B&15;G===15&&(G=n[u++]),o[R+L]=G}}else o.set(n.subarray(u,u+16),R),u+=16}}for(let M=0;M<f;M++){let S=y+M;for(let b=0;b<t;b+=4){let v=r===0?0:d[b>>>2]&3;if(un(v!==3),v===0)for(let _=b;_<b+4;_++){let P=po(o[_*f+M]),E=h[_]+P&255,R=S*t+_;i[R]=h[_]=E}else if(v===1)for(let _=b;_<b+4;_+=2){let P=po(o[_*f+M]+(o[(_+1)*f+M]<<8)),E=h[_]+(h[_+1]<<8);E=E+P&65535;let R=S*t+_;i[R]=h[_]=E&255,i[R+1]=h[_+1]=E>>>8}else if(v===2){let _=b,P=o[_*f+M]+(o[(_+1)*f+M]<<8)+(o[(_+2)*f+M]<<16)+(o[(_+3)*f+M]<<24),E=h[_]+(h[_+1]<<8)+(h[_+2]<<16)+(h[_+3]<<24),R=d[b>>>2]>>>4;E=E^(P>>>R|P<<32-R);let F=S*t+_;i[F]=h[_]=E&255,i[F+1]=h[_+1]=E>>>8&255,i[F+2]=h[_+2]=E>>>16&255,i[F+3]=h[_+3]=E>>>24}}}}let m=Math.max(l,r===0?32:24);if(un(u==n.length-m),s==="OCTAHEDRAL"){un(t===4||t===8);let y=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4),f=t===4?127:32767;for(let p=0;p<e*4;p+=4){let x=y[p+0],w=y[p+1],M=y[p+2];x/=M,w/=M;let S=1-Math.abs(x)-Math.abs(w),b=Math.max(-S,0);x-=x>=0?b:-b,w-=w>=0?b:-b;let v=f/Math.sqrt(x*x+w*w+S*S);y[p+0]=Math.round(x*v),y[p+1]=Math.round(w*v),y[p+2]=Math.round(S*v)}}else if(s==="QUATERNION"){un(t===8);let y=new Int16Array(i.buffer,i.byteOffset,e*4);for(let f=0;f<e*4;f+=4){let p=y[f+3],x=p&3,w=Math.SQRT1_2/(p|3),M=y[f+0]*w,S=y[f+1]*w,b=y[f+2]*w,v=Math.sqrt(Math.max(0,1-M*M-S*S-b*b));y[f+(x+1)%4]=Math.round(M*32767),y[f+(x+2)%4]=Math.round(S*32767),y[f+(x+3)%4]=Math.round(b*32767),y[f+(x+0)%4]=Math.round(v*32767)}}else if(s==="EXPONENTIAL"){un((t&3)===0);let y=new Uint32Array(1),f=new Float32Array(y.buffer),p=new Int32Array(i.buffer,i.byteOffset,e*(t/4)),x=new Float32Array(i.buffer,i.byteOffset,e*(t/4));for(let w=0;w<e*(t/4);w++){let M=p[w],S=M>>24,b=M<<8>>8;y[0]=S+127<<23,x[w]=f[0]*b}}else if(s==="COLOR"){un(t===4||t===8);let y=(1<<t*2)-1,f=new(t===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4);for(let x=0;x<e*4;x+=4){let w=f[x+0],M=p[x+1],S=p[x+2],b=f[x+3],_=(1<<31-Math.clz32(b)+1)-1,P=w+M-S,E=w+S,R=w-M-S,F=b&_>>1;F=F<<1|F&1;let L=y/_;f[x+0]=Math.round(P*L),f[x+1]=Math.round(E*L),f[x+2]=Math.round(R*L),f[x+3]=Math.round(F*L)}}};function ki(i,e){return i[i.offset-1-e&i.length-1]}function At(i,e){let t=i.offset;i[t]=e,i.offset=t+1&i.length-1}fn.decodeIndexBuffer=(i,e,t,n)=>{un(n[0]===225),un(e%3===0),un(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let f=0;for(let p=0;;p+=7){let x=n[o++];if(f|=(x&127)<<p,x<128)return f}}let h=0,d=0,u=new Uint32Array(32),g=new Uint32Array(16);u.offset=0,g.offset=0;function m(f){return d+=po(f)}let y=0;for(let f=0;f<r;f++){let p=n[a++],x=p>>>4,w=p&15;if(x<15){let M=ki(u,(x<<1)+0),S=ki(u,(x<<1)+1),b=-1;if(w===0)b=h++,At(g,b);else if(w<13)b=ki(g,w);else if(w===13)b=--d,At(g,b);else if(w===14)b=++d,At(g,b);else if(w===15){let v=c();b=m(v),At(g,b)}At(u,S),At(u,b),At(u,b),At(u,M),s[y++]=M,s[y++]=S,s[y++]=b}else{let M=-1,S=-1,b=-1;if(w<14){let v=n[l+w],_=v>>>4,P=v&15;M=h++,_===0?S=h++:S=ki(g,_-1),P===0?b=h++:b=ki(g,P-1),At(g,M),_===0&&At(g,S),P===0&&At(g,b)}else{let v=n[o++];v===0&&(h=0);let _=v>>>4,P=v&15;w===14?M=h++:M=m(c()),_===0?S=h++:_===15?S=m(c()):S=ki(g,_-1),P===0?b=h++:P===15?b=m(c()):b=ki(g,P-1),At(g,M),(_===0||_===15)&&At(g,S),(P===0||P===15)&&At(g,b)}At(u,M),At(u,S),At(u,S),At(u,b),At(u,b),At(u,M),s[y++]=M,s[y++]=S,s[y++]=b}}};fn.decodeIndexSequence=(i,e,t,n)=>{un(n[0]===209),un(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=n[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,d=po(c>>>1);s[l]=o[h]+=d}};fn.decodeGltfBuffer=(i,e,t,n,s,r)=>{let a={ATTRIBUTES:fn.decodeVertexBuffer,TRIANGLES:fn.decodeIndexBuffer,INDICES:fn.decodeIndexSequence};un(a[s]!==void 0),a[s](i,e,t,n,r)};fn.decodeGltfBufferAsync=(i,e,t,n,s)=>{let r=new Uint8Array(i*e);return fn.decodeGltfBuffer(r,i,e,t,n,s),Promise.resolve(r)};var Hn=i=>new O(i[0],i[2],-i[1]);var ni=globalThis.EASTLANDS||null,Lu=i=>ni?.[i]||"./"+i;async function ov(i){if(ni&&ni[i]){let t=atob(ni[i].split(",")[1]),n=new Uint8Array(t.length);for(let s=0;s<n.length;s++)n[s]=t.charCodeAt(s);return n}let e=await fetch(Lu(i));if(!e.ok)throw Error(i+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function sc(i,e=!0,t=8){let n=await new js().loadAsync(Lu(i));return e&&(n.wrapS=n.wrapT=ls),n.minFilter=on,n.magFilter=pt,n.anisotropy=t,n.name=i,n}async function Nu(i){let e=await ov("etihad.stad");i(.4);let t=Du(e),s=4+new DataView(t.buffer,t.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,s)));function a(x,w,M,S){let b=new Uint8Array(x*w);return fn.decodeVertexBuffer(b,x,w,t.subarray(s+M,s+M+S)),b}let o=r.indirect?a(r.indirect[0],4,...r.indirect.slice(1)):null,l=0,c=r.flood?a(r.flood[0],4,...r.flood.slice(1)):null,h=[],d=new Map;for(let[x,w,M,S,b,v,_,P]of r.meshes){let E=a(M,S,b,v),R=new Int32Array(E.buffer),F=new Uint16Array(E.buffer),L=new Float32Array(M*3),B=new Uint8Array(M*4),G=new Uint16Array(M*2);for(let q=0,V=0;q<M;q++,V+=S){let Z=V>>2;L[3*q]=R[Z]/4096,L[3*q+1]=R[Z+2]/4096,L[3*q+2]=-R[Z+1]/4096,B[4*q]=E[V+12],B[4*q+1]=E[V+13],B[4*q+2]=E[V+14],B[4*q+3]=E[V+15],S===20&&(G[2*q]=F[V/2+8],G[2*q+1]=F[V/2+9])}let Y=new Qt,W=d.get(M);if(!W){let q=M>65535?new Uint32Array(M*1.5):new Uint16Array(M*1.5);for(let V=0,Z=0;V<M;V+=4,Z+=6)q[Z]=V,q[Z+1]=V+1,q[Z+2]=V+2,q[Z+3]=V,q[Z+4]=V+2,q[Z+5]=V+3;W=new It(q,1),d.set(M,W)}if(Y.setIndex(W),P){let q=a(M,4,_,P);Y.setAttribute("polish",new It(new Int8Array(q.buffer,q.byteOffset,q.byteLength),4,!0))}Y.setAttribute("position",new It(L,3)),Y.setAttribute("tint",new It(B,4,!0)),Y.setAttribute("uv",new It(G,2,!0)),o&&(x.startsWith("Seat_L")||Y.setAttribute("irradiance",new It(o.subarray(l,l+4*M),4,!0)),c&&!x.startsWith("Seat_L")&&Y.setAttribute("spotsLight",new It(c.subarray(l,l+4*M),4,!0)),l+=4*M),Y.computeBoundingSphere(),h.push({group:x,material:w,geometry:Y})}i(.64);let u=a(r.chairs,24,...r.chairData),g=new DataView(u.buffer),m=[],y=new Map,f=new Map;for(let[x,w]of r.blocks.entries())w.i=x,w.rows=new Map,w.start=w.first,w.end=w.first+w.count,y.set(w.id,w);for(let x=0;x<r.chairs;x++){let w=x*24,M=g.getFloat32(w,!0),S=g.getFloat32(w+8,!0),b=-g.getFloat32(w+4,!0),v=g.getFloat32(w+12,!0),_=g.getUint16(w+16,!0),P=u[w+18],E=u[w+19],R=u[w+20],F=u[w+21],L={x:M,y:S,z:b,a:v,id:_,row:P,no:E,flags:R,side:F,index:x},B=y.get(_);if(!B)throw Error("Missing stand "+_);B.rows.has(P)||B.rows.set(P,[]),B.rows.get(P).push(L),m.push(L),f.set(_*1e4+P*100+E,L)}r.spots.forEach(x=>{x.eye=Hn(x.pos),x.target=Hn(x.look)});let p=Object.fromEntries(r.spots.map(x=>[x.id,x]));return{...r,geos:h,locations:m,spots:p,parts:y,lookup:f,instanceLight:o?.subarray(l),instanceLights:c?.subarray(l)}}var Vi=()=>new Promise(i=>requestAnimationFrame(i));var rc={latitude:53.48314102,longitude:-2.20038462,axis:-10.141257},oc="2026-08-23",{sin:Ht,cos:Wn,tan:ac,asin:Uu,atan2:lv,PI:cv,round:hv,min:Bu,max:lc}=Math,tn=cv/180,Fu=i=>Bu(1,lc(0,i));var uv=i=>!/^202[67]-\d\d-\d\d$/.test(i)||!Number.isFinite(Date.parse(i))?oc:new Date(i).toISOString().slice(0,10)===i&&i>="2026-07-01"&&i<="2027-06-30"?i:oc;function Ou(i,e){let t=new Date(Date.UTC(i,e,0));return t.getTime()-t.getUTCDay()*864e5}function fv(i,e){let t=i+432e5,n=new Date(i).getUTCFullYear(),s=t>=Ou(n,3)&&t<Ou(n,10);return{utc:i+6e4*(e-(s?60:0)),bst:s}}function zu(i=oc,e=900){let t=uv(i),n=Date.parse(t);e=Number.isFinite(e)?Bu(1439,lc(0,hv(e))):900;let{utc:s,bst:r}=fv(n,e),a=(s/864e5+24405875e-1-2451545)/36525,o=(280.46646+a*(36000.76983+3032e-7*a))%360*tn,l=(357.52911+a*(35999.05029-1537e-7*a))*tn,c=.016708634-a*(42037e-9+1267e-10*a),h=tn*(125.04-1934.136*a),d=tn*(23+(26+(21.448-a*(46.815+a*(59e-5-a*.001813)))/60)/60+.00256*Wn(h)),u=tn*((1.914602-a*(.004817+14e-6*a))*Ht(l)+(.019993-101e-6*a)*Ht(2*l)+289e-6*Ht(3*l)),g=o+u-tn*(.00569+.00478*Ht(h)),m=Uu(Ht(d)*Ht(g)),y=ac(d/2)**2,f=4/tn*(y*Ht(2*o)-2*c*Ht(l)+4*c*y*Ht(l)*Wn(2*o)-.5*y*y*Ht(4*o)-1.25*c*c*Ht(2*l)),p=720-4*rc.longitude-f+(r?60:0),x=(e-p)*.25*tn,w=rc.latitude*tn,M=Ht(w)*Ht(m)+Wn(w)*Wn(m)*Wn(x),S=Uu(M)/tn,b=(180+lv(Ht(x),Wn(x)*Ht(w)-ac(m)*Wn(w))/tn+360)%360,v=ac(S*tn),_=S>85?0:S>5?(58.1/v-.07/v**3+86e-6/v**5)/3600:S>-.575?(1735+S*(-518.2+S*(103.4+S*(-12.79+S*.711))))/3600:-20.772/v/3600,P=S+_,E=tn*(b-rc.axis),R=tn*lc(.3,P),F=[Ht(E)*Wn(R),Ht(R),-Wn(E)*Wn(R)],L=Fu((P-6)/24),B=1-L*L*(3-2*L),G=Fu((3-P)/8);return{sun:F,altitude:P,azimuth:b,date:t,minutes:e,solarNoon:p,bst:r,dusk:B,night:G*G*(3-2*G),dawn:e<p?B:0}}var dv=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage"],pv=`
attribute vec4 tint,irradiance,spotsLight,polish;
varying vec3 mNorm;
varying vec4 photometric;
varying vec4 lightField;
varying vec2 st;
varying vec3 wp;
varying vec4 C;
varying vec3 objectPos;
#ifdef PENNANT
uniform float clockTime;
#endif
#ifdef TAG
attribute vec4 labelRect;
#endif
void main(){
  st=uv;C=tint;lightField=irradiance;photometric=spotsLight;
  vec4 a=vec4(position,1.);
  objectPos=position;mNorm=polish.xyz;
  #ifdef PENNANT
    float sqUV=uv.x*uv.x,flutter=3.79*clockTime-7.9*uv.x+uv.y*.69;
    float breeze=sin(1.37*clockTime-.024*position.z)*.59+.51;
    float wave=.032*sin(flutter)+.047*breeze+.007*sin(2.47*flutter+uv.y);
    a.z+=uv.x*wave;
    a.y+=sqUV*(.017*breeze+.009*sin(1.217*flutter));
    a.x-=.0017*sqUV*(.83+sin(flutter));
    mNorm.x+=.34*uv.x*cos(flutter)*mNorm.z;
  #endif
  #ifdef USE_INSTANCING
  a=instanceMatrix*a;
  mNorm=mat3(instanceMatrix)*mNorm;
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
`,ku=`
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
 vec3 tint=mix(vec3(1.025,1.102,1.079),mix(vec3(1.4,.91,.60),vec3(1.25,.93,.81),dawn),dusk);
 tint=mix(tint,vec3(1.,1.,.976),diffuseSky);
 skyHDR*=tint;
 float gap=1.-smoothstep(.17,.956,skyHDR.r);
 if(diffuseSky>.5){
   // Cool sky openings between bright banks of cloud.
   vec3 breakSky=mix(vec3(.184,.493,.864),vec3(.583,.789,1.058),sat(1.-D.y));
   skyHDR=skyHDR*vec3(1.055,1.072,1.082);
   skyHDR=mix(skyHDR,breakSky,gap*.358);
 }else if(dusk<.5){
   float clear=sat((skyHDR.b-skyHDR.r)*1.65);
   skyHDR*=mix(vec3(1.),vec3(.52,1.144,1.128),clear);
 }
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
`,mv=ku+`
varying vec2 st;
varying vec3 wp;
varying vec4 C;
varying vec3 objectPos;
uniform int matID;
varying vec4 photometric;
uniform float hasFlood;
varying vec3 mNorm;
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
 if(dot(mNorm,mNorm)>.027){
   vec3 ns=normalize(mNorm);
   n=mix(n,ns*sign(dot(n,ns)),1.-smoothstep(38.,126.,dist));
   n=normalize(n);
 }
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
     base*=1.+f*close*.746;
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
   vec4 decal=matID==28?texture2D(surfaceA,clamp(st,.0001,.9999)):texture2D(signMap,st);
   if(decal.a<.405)discard;
   base=decal.rgb*C.rgb;
   if(matID==28){
     float warp=sin(2706.*st.x)*cos(2300.*st.y);
     float visible=1.-smoothstep(.0003,.0019,max(fwidth(st.x),fwidth(st.y)));
     base*=1.+.142*warp*visible+.121*grit(st*4.);
     float edge=min(min(st.x,st.y),1.-max(st.x,st.y));
     n=normalize(n+vec3(.17*cos(200.*edge),.061*sin(150.*edge),0.)*(1.-smoothstep(.015,.038,edge)));
   }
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
 }else if(matID==14){
   // Braided synthetic filaments, attenuated before the weave becomes subpixel.
   float strand=dot(wp,vec3(2529.3,1979.4,3162.2));
   float cord=sin(strand+2.2*dot(n,vec3(1,-1,.7)))*(1.-smoothstep(1.72,4.22,fwidth(strand)));
   base*=.97+.056*cord;
   rough=.704+.112*cord;
 }else if(matID==10||matID==11||matID==31||matID==32){
   float v=grit(xy*4.75);
   base*=1.+v*(matID==10?.28:.145);
   if(matID==11){
     // Surface-projected leather grain. Tangent components and relative value share a texture.
     vec3 hides=texture2D(surfaceA,xy*1.612).rgb;
     float hide=hides.b-.5;
     vec2 pore=hides.rg*2.-vec2(.991,.982);
     vec3 norm=abs(n);
     vec3 pattern=norm.y>max(norm.x,norm.z)?vec3(pore.x,0.,pore.y):(norm.x>norm.z?vec3(0.,pore.y,pore.x):vec3(pore,0.));
     base*=1.119+.568*hide;
     rough=clamp(rough-hide*.224+v*.041,.26,.66);
     n=normalize(n+.456*close*pattern);
   }
   if(matID==10&&wp.x< -46.62&&wp.x> -71.9&&abs(wp.z)<2.17&&wp.y<2.61){
     // Short cut-pile ribs, lengthwise tufts and irregular blue longitudinal fibres.
     float k=145.*wp.z+.028*sin(17.*wp.x+5.*wp.z);
     float stp=hash(vec2(floor(k),floor(wp.x*2.24)));
     float thread=1.-smoothstep(.23,1.76,fwidth(k));
     float fleck=hash(vec2(floor(wp.z*31.+.002*sin(wp.x)),floor(.741*wp.x)));
     float rib=.5+.5*cos(6.2831853*k);
     base=mix(vec3(.068,.094,.138),vec3(.136,.19,.286),fleck)*(.84+.34*grit(xy*3.24)+thread*(.238*rib+.33*stp));
     base+=vec3(.014,.071,.146)*smoothstep(.916,.974,hash(vec2(floor(k*.39),floor(1.12*wp.x))))*(.26+.74*thread);
     rough=.846;
   }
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
 float tunnel=(1.-smoothstep(1.88,2.48,abs(wp.z)))*(1.-smoothstep(2.94,3.81,wp.y))*smoothstep(39.2,45.,-wp.x)*(1.-smoothstep(69.,73.,-wp.x));
 float restaurant=step(-64.36,wp.x)*(1.-step(-52.98,wp.x))*step(2.011,abs(wp.z))*(1.-step(10.74,abs(wp.z)))*(1.-smoothstep(2.992,3.126,wp.y));
 bool oneWay=matID==4&&abs(abs(wp.z)-2.01)<.018&&wp.x< -51.86&&wp.x> -64.32&&wp.y<3.03;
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
     float flex=1.-smoothstep(.0062,.058,abs(objectPos.y-.625));
     float crestGlint=smoothstep(.734,.846,objectPos.y)*pow(max(0.,1.-5.*abs(objectPos.x)),.6);
     ao*=1.-.086*flex;
     base*=1.+.095*crown+.031*crestGlint;
     if(C.b>C.r*1.48&&C.b>.515){base*=mix(vec3(.93,1.038,1.013),vec3(.728,1.147,1.093),diffuseSky);}
   }
 }
 incident*=mix(vec3(1.),vec3(1.62,1.58,1.44),diffuseSky);
 if(matID==12){
   float skyFace=mix(.91,season.a,closedRoof);
   vec3 turfSky=mix(vec3(.353,.402,.473),vec3(.333,.359,.438),dusk);
   vec3 turfSun=mix(vec3(1.59,1.326,1.055),vec3(3.31,1.733,.676),dusk);
   float orientation=smoothstep(-.038,.038,sin(3.141593*(wp.x+34.)/5.6666667))-.5;
   float reel=sat(1.-view.y)*orientation*dot(view,vec3(0.,0.,1.));
   float border=1.-smoothstep(.0,.231,max(abs(wp.x)-34.,abs(wp.z)-52.5));
   float cutDist=52.5-abs(wp.z);
   float rows=cutDist<16.5?cutDist/5.5:3.+(cutDist-16.5)/6.;
   float lane=(.5-.5*sign(wp.z)*smoothstep(-.019,.019,sin(3.14159265*rows))*2.+.5*sign(wp.z));
   float direction=(lane-.5)*2.;
   // The sheen of the combed sward is anisotropic. A stripe recedes or brightens as the camera moves.
   float side=sat(abs(view.x)*1.16)*border;
   float shape=mix(.017,.098,diffuseSky)*side*(1.-.69*view.y);
   base*=1.+shape*direction;
   base=mix(base,base*vec3(.702,.938,.838)*(1.-.142*smoothstep(.085,.791,view.y)*close),diffuseSky);
   base+=vec3(.031,.012,.05)*max(0.,direction)*side*diffuseSky;
   base+=vec3(.029,.037,.037)*(1.-smoothstep(.019,.211,view.y))*diffuseSky;
   base*=mix(1.,1.-.113*orientation,diffuseSky*side);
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
    incident+=emit*(.4*tunnel+.757*restaurant)*(1.-dusk*.531);
 }else{
    evening+=vec3(.024,.047,.076);
    if(matID==7)evening=vec3(.094,.164,.264);
 }
 incident=mix(incident,evening,night);
 if(matID==11&&wp.x> -49.&&wp.x< -40.){
    incident+=vec3(.116,.146,.199)*(.62+hemi*.47);
 }
 incident+=tunnel*vec3(.214,.263,.338);
 if(tunnel>.001){
   float cove=abs(abs(wp.z)-1.752);
   float bright=exp(-cove*cove*.94-sq(2.924-wp.y)*.23);
   float beam=pow(abs(sin((wp.x+46.9)*1.401)),9.)*exp(-sq(wp.z)*1.53);
   incident+=tunnel*vec3(.514,.526,.565)*(.41*bright+.551*beam)*(.62+.38*hemi);
 }
 if(restaurant>.001){
    float back=length(vec2(wp.x+60.29,abs(wp.z)-8.933));
    float bar=exp(-sq((back-2.536)*.686)-sq(2.796-wp.y)*.25);
    float run=exp(-sq((abs(wp.z)-3.65)*.91))*pow(max(0.,cos((wp.x+58.81)*1.663)),5.);
    incident+=vec3(.169,.128,.085)+(.282*bar+.889*run)*vec3(1.,.741,.47);
 }
 float innerEye=smoothstep(39.,50.,-cameraPosition.x)*(1.-smoothstep(3.,5.,cameraPosition.y))*(1.-smoothstep(10.93,13.14,abs(cameraPosition.z)))*(1.-smoothstep(69.,76.,-cameraPosition.x));
 incident*=1.+innerEye*.678;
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
 if(matID==11){
   vec3 rm=reflect(-view,n);
   float flare=pow(sat(dot(rm,normalize(vec3(1.,1.61,-.12)))),9.);
   float band=exp(-sq((rm.y-.456)*4.7))*max(0.,rm.x);
   vec3 leatherShine=vec3(.589,.732,.932)*(.057*flare+.037*band+.047*fres);
   linearColor+=leatherShine*(.4+.74*ambientOcc)*ao*ao;
 }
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
   float outsideRoof=smoothstep(.0,.911,-view.y+.02);
   vec3 skyward=captureRadiance(-view,1.117);
   vec3 through=mix(vec3(.593,.69,.798),min(skyward,vec3(1.4)),outsideRoof*.368);
   linearColor=mix(through,vec3(.057,.101,.163),night);
   alpha=.816;
 }
 if(matID==4)alpha=mix(.189,.681,fres);
 if(matID==4&&wp.y>23.2&&abs(wp.x)>62.&&abs(wp.z)<88.&&cameraPosition.y<37.){
    float bright=smoothstep(20.,32.,wp.y);
    vec3 daylight=(.263+.432*bright)*mix(vec3(.893,.973,1.094),vec3(1.63,.991,.591),dusk);
    linearColor=mix(daylight,vec3(.008,.028,.065),night);
    alpha=.571;
 }
 if(oneWay){
    bool fromTunnel=cameraPosition.z*sign(wp.z)<2.01;
    alpha=fromTunnel?mix(.724,.922,fres):mix(.134,.519,fres);
    linearColor*=fromTunnel?vec3(.486,.567,.671):vec3(.63,.86,.927);
 }
 if(glow>0.){
   vec3 unlit=pow(max(base,vec3(.0001)),vec3(2.2));
   linearColor=mix(linearColor,unlit*glow*(1.+night*.29),sat(glow+.13));
 }
 if(matID==28){
    float through=sat(dot(-n,sun))*(1.-night)*(1.-diffuseSky);
    linearColor+=pow(base,vec3(2.18))*(.064+through*.231);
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
 if(matID==7&&wp.y>27.)linearColor*=mix(vec3(.58,.646,.698),vec3(.402,.592,.666),diffuseSky);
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
`,gv={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.286],glass:[.091,.285,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.771,0,1,.052],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72]},xe=i=>({value:i});function Vu(i,e){let t={};return n=>{if(t[n])return t[n];let s=dv.indexOf(n);if(s<0)throw Error("unknown surface "+n);let[r=.7,a=0,o=1,l=0]=gv[n],c={leather:"hide",fabricMark:"flagCloth",grass:"turf",terrain:"terrain",urban:"wall",clinker:"brick",metal:"steel",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"paving",brick:"brick"}[n]||"stone",h=new ut({name:n,vertexShader:pv,fragmentShader:mv,side:ft,transparent:o<1,depthWrite:o>=1,forceSinglePass:!0,defines:n==="number"?{TAG:1}:n==="fabricMark"?{PENNANT:1}:{},uniforms:{...i,matID:xe(s),finish:xe(new st(r,a,o,l)),surfaceA:e[c],surfaceN:n==="terrain"?e.paving:e[c+"N"]||e.stoneN,seat:xe(n==="shell"?1:0)}});return h.defaultAttributeValues.irradiance=[0,0,0,0],h.defaultAttributeValues.spotsLight=[0,0,0,0],h.defaultAttributeValues.uv=[0,0],h.defaultAttributeValues.polish=[0,0,0,0],t[n]=h,h}}function Gu(i){let e=new ut({uniforms:i,side:kt,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:ku+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new yt(new $s(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var vv=`varying vec2 uv0;
 void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,xv=`
 varying vec2 uv0;
 uniform mat4 sunVP;
 uniform vec2 inverseSpan;
 uniform sampler2D occluders,glazing,source;
 uniform vec2 pitch;
 uniform float depthScale,spacing;
 float hit(vec2 uv,float dz){
   return (dz-texture2D(occluders,uv).r)*depthScale;
 }
 float hash(vec2 uv){
   return fract(52.9829189*fract(dot(uv,vec2(.06711056,.00583715))));
 }
 void main(){
   vec3 p=vec3((uv0.x-.5)*82.,.026,(.5-uv0.y)*121.);
   vec3 s=(sunVP*vec4(p,1.)).xyz*.5+.5;
   float height=s.z;
   float sum=0.,weight=0.;
   float region=hash(floor(uv0*pitch*2.))*6.283185;
   vec2 offset=vec2(cos(region),sin(region));
   mat2 advance=mat2(-.73736888,.67549029,-.67549029,-.73736888);
   for(int j=0;j<7;j++){
     vec2 f=s.xy+offset*inverseSpan*(.056*float(j));
     float g=hit(f,height);
     if(g>.012){sum+=g;weight+=1.;}
     offset=advance*offset;
   }
   float separation=weight>0.?sum/weight:46.;
   float radius=clamp(separation*.00465,spacing*.81,1.31);
   float trans=0.;
   for(int j=0;j<TAPS;j++){
     float r=sqrt((float(j)+.51)/float(TAPS));
     vec2 f=s.xy+offset*inverseSpan*r*radius;
     float gap=hit(f,height);
     float light=1.-smoothstep(-.001,.016,gap);
     float q=texture2D(glazing,f).r;
     trans+=light*mix(.567,1.,q);
     offset=advance*offset;
   }
   float value=trans/float(TAPS);
   gl_FragColor=vec4(value,value,value,texture2D(source,uv0).a);
 }`;function cc(i,e,t=!1,n=!1){let s=new xt(i,e,{format:n?_s:cn,minFilter:pt,magFilter:pt,generateMipmaps:!1,depthBuffer:t});return t&&(s.depthTexture=new zt(i,e,Pt),s.depthTexture.minFilter=s.depthTexture.magFilter=tt),s}var mo=class{constructor(e){this.world=e,this.src=e.uniforms.fieldLight.value,this.camera=new vn(-1,1,1,-1,1,487),this.opaque=new gn({side:ft}),this.opaque.colorWrite=!1,this.frost=new ps({side:ft,color:0,depthWrite:!1,depthTest:!1}),this.kernel=new ut({uniforms:{sunVP:xe(new Ze),inverseSpan:xe(new Ge),occluders:xe(null),glazing:xe(null),source:xe(this.src),pitch:xe(new Ge),depthScale:xe(486),spacing:xe(.04)},vertexShader:vv,fragmentShader:xv,defines:{TAPS:24},depthTest:!1,depthWrite:!1}),this.pass=new An;let t=new yt(new Li(2,2),this.kernel);t.frustumCulled=!1,this.pass.add(t),this.last=null,this.updates=0}reset(){this.world.uniforms.fieldLight.value=this.src,this.last=null;for(let e of["opaqueRT","glassRT","fieldRT"])this[e]&&(this[e].dispose(),this[e]=null)}update(e=!1){let t=this.world,{scene:n,renderer:s,uniforms:r,compact:a,quality:o}=t;if(!t.observation){this.last&&this.reset();return}let l=e?0:o==="low"||a&&o!=="high"?1:o==="high"?3:2,c=[t.observation.date,t.observation.minutes,t.roof,l].join("/");if(this.last===c)return;let h=s.capabilities.maxTextureSize,d=Math.min(h,[1024,1536,3072,4096][l]),u=[4,7,13,19][l],g=[10,16,31,49][l],m=u*82,y=u*121,f=r.sun.value,p=Math.max(.01,Math.hypot(f.x,f.z)),x=41*Math.abs(f.z)/p+60.5*Math.abs(f.x)/p+1.82,w=Math.max(4,f.y*(41*Math.abs(f.x)+60.5*Math.abs(f.z))/p+1.89),M=this.camera;M.left=-x,M.right=x,M.top=w,M.bottom=-w,M.position.copy(f).multiplyScalar(247),M.position.y+=.026,M.lookAt(0,.026,0),M.updateProjectionMatrix(),M.updateMatrixWorld(!0);let S=this.kernel.uniforms;if(S.sunVP.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),S.inverseSpan.value.set(1/(2*x),1/(2*w)),!this.fieldRT||this.fieldRT.width!==m){this.reset();let R=Math.round(d*.75);this.opaqueRT=cc(d,R,!0,!0),this.glassRT=cc(d/2,R/2,!1,!0),this.fieldRT=cc(m,y),S.occluders.value=this.opaqueRT.depthTexture,S.glazing.value=this.glassRT.texture,S.pitch.value.set(m,y),this.kernel.defines.TAPS=g,this.kernel.needsUpdate=!0}S.spacing.value=Math.max(.044,2*x/d,2*w/this.opaqueRT.height);let b=n.children.map(R=>R.visible),v=n.overrideMaterial,_=s.getRenderTarget(),P=s.getClearColor(new Je),E=s.getClearAlpha();try{let R=t.roof;for(let F of n.children){let L=F.userData;F.visible=!!(L.group&&!L.skipShadow&&(R||!t.masts.includes(F))&&!/^(Pitch surrounds|Piazza |Campus |Neighbourhood|Tree |Tram |Grass|Medlock |Drainage)/.test(L.group))}n.overrideMaterial=this.opaque,s.setClearColor(16777215,1),s.setRenderTarget(this.opaqueRT),s.clear(),s.render(n,M);for(let F of n.children)F.visible=R&&F.userData.style==="poly";n.overrideMaterial=this.frost,s.setRenderTarget(this.glassRT),s.clear(),s.render(n,M),s.setRenderTarget(this.fieldRT),s.clear(),s.render(this.pass,M),r.fieldLight.value=this.fieldRT.texture,this.last=c,this.updates++}finally{s.setRenderTarget(_),s.setClearColor(P,E),n.overrideMaterial=v,n.children.forEach((R,F)=>R.visible=b[F])}}};var yv=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,_v=`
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
`,go=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,o,l]=e.data.print[s];return xe(new st(r,1-a-l,o,l))},n=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:n.signMap,partners:n.panelMap,feed:xe(null),showFeed:xe(0),hdr:n.hdr,exposure:n.exposure,night:n.night,dusk:n.dusk,content:e.boards.rings[0].content},this.material=new ut({uniforms:this.form,name:"Corner video wall",vertexShader:yv,fragmentShader:_v,side:ft}),this.camera=new Ot(36,1.6,.31,1096),this.targets=[new O(52.66,23.36,-78.62),new O(-52.66,23.36,-78.62),new O(52.66,23.36,78.62)],this.center=new O}update(){let e=this.w,t=e.camera,n=this.form,{renderer:s,scene:r,quality:a,compact:o}=e,l=a==="high",c=a==="low"||o&&!l,h=t.position,d=n.content.value.x,u=n.content.value.w,g=d*8.5+u,m=t.projectionMatrix.elements[5]*e.canvas.height,y=0;for(let _ of this.targets){let P=this.center.copy(_).project(t),E=7.98/Math.max(.31,_.distanceTo(h));Math.abs(P.x)>1+E||Math.abs(P.y)>1+E||P.z>1||P.z<-1||(y=Math.max(y,m*E))}if(n.showFeed.value=+(this.active&&!!this.target),!this.active||y<12||h.y>74||e.inMotion||d%4===0&&u<1.21)return;let f=l?960:c?320:640,p=[d,e.timeOfDay,e.roof,f,e.boards.layoutMode.value].join("/");if(p===this.key&&Math.abs(this.last-g)<(c?1.08:y>324?.11:y>128?.2:.43))return;this.target?.width!==f&&(this.target?.dispose(),this.target=new xt(f,f*.625,{generateMipmaps:!0,minFilter:on,magFilter:pt}));let x=this.camera,w=d%4,M=u/8.5;w===0&&(x.position.set(-68.7,30.95,0),x.lookAt(6,3,-11+M*16),x.fov=33),w===1&&(x.position.set(-3.65,20.23,91.02),x.lookAt(3-9*M,7,0),x.fov=41-M*9),w===2&&(x.position.set(34.12,1.87,-49.3),x.lookAt(-12.6,6,7+M*16.1),x.fov=46),w===3&&(x.position.set(-43+M*24,3.68,57.5),x.lookAt(5,6,-3),x.fov=37+M*7),x.updateProjectionMatrix(),x.updateMatrixWorld();let S=s.getRenderTarget(),b=n.hdr.value,v=r.children.filter(_=>_.visible&&(_.material===this.material||_.userData?.outside||e.ext.includes(_)&&_.userData.group!=="Cladding"||e.woodland.nodes.includes(_)||e.grass.levels.some(P=>P.o===_)));for(let _ of v)_.visible=!1;try{n.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,x)}finally{s.setRenderTarget(S),n.hdr.value=b;for(let _ of v)_.visible=!0}n.feed.value=this.target.texture,n.showFeed.value=1,this.last=g,this.key=p,this.takes++}};function Hu(){return{localMap:xe(null),localMatrix:xe(new Ze),nearSize:xe(0),localCube:xe(null),probeAt:xe(new O),probeMin:xe(new O),probeMax:xe(new O),probeMix:xe(0),probeMip:xe(7)}}var Mv={field:[[0,5.85,0],[-53,-.24,-76],[53,32,76]],lowerWest:[[-37.2,2.67,0],[-44.4,-.04,-54],[43,27,54]],club:[[-57.4,1.57,0],[-65.13,0,-2.04],[-43.2,3.07,2.04]],lounge:[[-60.1,1.55,-5.88],[-64.26,.05,-10.62],[-53.28,3.05,-2.03]],arcade:[[0,9.29,-157.2],[-17.91,5.07,-196],[17.91,21.56,-126.4]],hotel:[[2,18.3,-209.3],[-85,4.62,-286],[85,72,-184.01]],gate:[[-124,10.3,0],[-225,4.82,-82],[-94.3,69,82]],east:[[127,12.9,0],[94.3,4.82,-82],[226,69,82]],south:[[0,10.36,143.7],[-104,5.01,110.5],[104,67,225]]};function bv(i){return i.y<3.49&&i.x<-52.65&&i.x>-65&&i.z<-2.03&&i.z>-10.68?"lounge":i.y<4.5&&i.x<-43.52&&i.x>-71&&Math.abs(i.z)<3.4?"club":i.z<-122&&i.y<26&&Math.abs(i.x)<19.5&&i.z>-193?"arcade":i.z<-128?"hotel":i.z>116?"south":i.x<-96?"gate":i.x>96?"east":i.y<12.21&&i.x<-18&&Math.abs(i.z)<50?"lowerWest":"field"}var vo=class{constructor(e){this.world=e,this.cam=new vn(-12,12,12,-12,.5,209.5),this.center=new O(1e4,1e4,1e4),this.depthMat=new gn({side:ft}),this.depthMat.colorWrite=!1,this.invalidate()}invalidate(){this.region=null,this.center.setScalar(1e4);let e=this.world.uniforms;e.nearSize.value=0,e.probeMix.value=0}update(e){let{uniforms:t,compact:n,quality:s,inMotion:r,timeOfDay:a,roof:o}=this.world,l=s==="high";if(s==="low"||n&&!l||this.world.scrubbing){t.nearSize.value=0,t.probeMix.value=0;return}a==="cloud"||a==="night"||e.y>60||e.lengthSq()>84e3?t.nearSize.value=0:this.center.distanceToSquared(e)>14.44&&!r?this.renderDepth(e,l?3072:2048):this.center.distanceToSquared(e)>162?t.nearSize.value=0:this.near&&(t.nearSize.value=this.near.width);let c=bv(e);this.region!==c?(t.probeMix.value=0,r||this.capture(c,l?256:128)):t.probeMix.value=1}renderDepth(e,t){let{renderer:n,scene:s,uniforms:r,woodland:a,roof:o,masts:l}=this.world,c=this.cam;if(this.near?.width!==t){this.near?.dispose();let f=new zt(t,t,Pt);f.minFilter=f.magFilter=tt,this.near=new xt(t,t,{depthTexture:f,depthBuffer:!0,minFilter:tt,magFilter:tt,generateMipmaps:!1})}this.center.copy(e);let h=this.center.clone(),d=r.sun.value;c.position.copy(h).addScaledVector(d,145),c.lookAt(h);let u=24/t;for(let f of[new O(1,0,0),new O(0,1,0)]){f.applyQuaternion(c.quaternion);let p=c.position.dot(f);c.position.addScaledVector(f,Math.round(p/u)*u-p)}c.updateMatrixWorld(!0);let g=s.children.map(f=>f.visible),m=n.getRenderTarget(),y=s.overrideMaterial;try{for(let f of s.children){let p=f.userData,x=(p.lvl===0||p.lvl===1)&&f.count>0&&f.name.startsWith("Seat_L");f.visible=x||!!p.group&&(!p.skipShadow||p.style==="net"&&f.visible)&&(o||!l.includes(f))}s.overrideMaterial=this.depthMat,n.setRenderTarget(this.near),n.clear(),n.render(s,c),a.outside&&a.drawShadows(c)}finally{s.children.forEach((f,p)=>f.visible=g[p]),s.overrideMaterial=y,n.setRenderTarget(m)}r.localMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r.localMap.value=this.near.depthTexture,r.nearSize.value=t}capture(e,t){let{renderer:n,scene:s,uniforms:r,grass:a,lens:o}=this.world,l=r.hdr.value;this.cube?.width!==t&&(this.cube?.dispose(),this.cube=new zi(t,{type:o.hdr?Gt:Vt,minFilter:on,magFilter:pt,generateMipmaps:!0,depthBuffer:!0}),this.probe=new vi(.227,1342,this.cube));let[c,h,d]=Mv[e];this.probe.position.fromArray(c);let u=a.levels.map(g=>g.o.visible);for(let{o:g}of a.levels)g.visible=!1;r.probeMix.value=0,r.localCube.value=null,r.hdr.value=1;try{this.probe.update(n,s)}finally{r.hdr.value=l,a.levels.forEach((g,m)=>g.o.visible=u[m])}r.probeAt.value.fromArray(c),r.probeMin.value.fromArray(h),r.probeMax.value.fromArray(d),r.probeMip.value=Math.log2(t),r.localCube.value=this.cube.texture,r.probeMix.value=1,this.region=e}};var hc=[{id:"etihad",title:"Etihad",bg:"#09233a",accent:"#247090",count:27,speed:1.07},{id:"puma",title:"PUMA",bg:"#080f1c",accent:"#255380",count:26,speed:-1.38},{id:"mcfc",title:"Manchester City",bg:"#2b96ca",accent:"#9de3fc",count:23,speed:.93},{id:"byd",title:"BYD",bg:"#134285",accent:"#258cc9",count:24,speed:1.41},{id:"eand",title:"etisalat and",bg:"#db383a",accent:"#ff7950",count:27,speed:-1.15},{id:"okx",title:"OKX",bg:"#07090d",accent:"#767b7e",count:24,speed:1.2},{id:"air",title:"Etihad",bg:"#d8942a",accent:"#fff2b9",count:27,speed:-1.31},{id:"aux",title:"AUX",bg:"#084fba",accent:"#5cc9ef",count:23,speed:1.21},{id:"betway",title:"Betway",bg:"#111a1f",accent:"#96e543",count:24,speed:-1.03},{id:"rev",title:"Revolut",bg:"#0a1b38",accent:"#297cee",count:28,speed:1.48},{id:"lucozade",title:"Lucozade Sport",bg:"#0756b3",accent:"#ffac31",count:23,speed:-1.4},{id:"asahi",title:"Asahi Super Dry",bg:"#202735",accent:"#abbac8",count:23,speed:1.07},{id:"citylight",title:"Manchester City",bg:"#a9d5ed",accent:"#ffffff",count:23,speed:-1.03},{id:"stand",title:"Etihad Stadium",bg:"#051e36",accent:"#558bbc",count:21,speed:.82},{id:"act",title:"Etihad Airways",bg:"#027bb0",accent:"#94d7f5",count:30,speed:1.49},{id:"city",title:"Manchester City",bg:"#031d3a",accent:"#3982a3",count:23,speed:-.96}];var fc=["tierFront","tierRear","touchLED","ribbonA","ribbonB","risersLED"],wv=`
 varying vec2 pos;
 varying vec3 surface;
 void main(){
    pos=uv;surface=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,Tv=`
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
`,xn=8.5,Gi=(i,e)=>(i%e+e)%e,ii=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],uc=i=>new O(...new Je(i).convertLinearToSRGB().toArray()),Wu=hc.map(i=>({...i,color:uc(i.accent),tint:uc(i.bg).multiplyScalar(.65).addScaledVector(uc(i.accent),.35)})),xo=class{constructor(e){this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=xe(0),this.entries=hc,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:xe(0),colorA:xe(new O),colorB:xe(new O),content:xe(new st),nextContent:xe(new st)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=fc.indexOf(e),n=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new ut({name:"LED "+e,side:ft,uniforms:{...n,layoutMode:this.layoutMode,channel:xe(t),graphics:t===5?s.stairMap:s.panelMap,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:wv,fragmentShader:Tv});return this.channels.set(e,r),r}advance(e){this.active&&this.last&&(this.t=Gi(this.t+Math.min(.22,Math.max(0,(e-this.last)*.001)),xn*ii.length)),this.last=e,this.paint(this.t)}select(e){let t=ii.indexOf(e);t<0||(this.t=t*xn+1.31,this.paint(this.t))}change(e){this.t=Gi(Math.floor(this.t/xn)+e,ii.length)*xn+1.31,this.paint(this.t)}paint(e){this.rings.forEach((t,n)=>{let s=n===2?e+xn*13:n===1?e+xn*.025:e,r=Gi(s,xn),a=r/xn,o=Math.floor(s/xn),l=ii[Gi(o,ii.length)],c=ii[Gi(o+1,ii.length)];n===3&&(l=ii[Gi(o,16)],c=ii[Gi(o+1,16)]);let h=Wu[l],d=Wu[c],u=kn.smoothstep(r,xn-1.25,xn);if(t.content.value.set(l,h.count,h.speed,r),t.nextContent.value.set(c,d.count,d.speed,r-xn),t.colorA.value.copy(h.color),t.colorB.value.copy(d.color),t.phase.value=u,n===0){this.world.uniforms.boardLight.value.copy(h.tint).lerp(d.tint,u);let g=u>.5?d.title:h.title,m=u>.5?c:l;this.index!==m&&(this.index=m,this.title=g,this.onchange?.(g,m))}})}};var Av=`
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
`,yo=class{constructor(e,t){this.cam=t,this.s=new An,this.uniforms={source:xe(null),strideUV:xe(new Ge),first:xe(1)},this.mat=new ut({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:Av});let n=new yt(e,this.mat);n.frustumCulled=!1,this.s.add(n),this.targets=[]}resize(e,t){for(let n of this.targets)n.dispose();this.targets=[];for(let n of[4,8,16,32]){let s=new xt(Math.max(1,Math.floor(e/n)),Math.max(1,Math.floor(t/n)),{depthBuffer:!1,type:Gt,magFilter:pt,minFilter:pt});this.targets.push(s)}}apply(e,t,n){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],o=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=o.texture,s.strideUV.value.set((r?1:1.7)/o.width,(r?1:1.7)/o.height),e.setRenderTarget(a),e.render(this.s,this.cam),n["halo"+r].value=a.texture}}};function Ev(i){let e=new Ni,t=[],n=[];e.setAttribute("position",new St([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[a,o]of i.data.lights.entries())t.push(...Hn(o).toArray()),n.push(a*23.3%7.05);e.setAttribute("lens",new Bt(new Float32Array(t),3)),e.setAttribute("id",new Bt(new Float32Array(n),1)),e.instanceCount=n.length;let s=new ut({uniforms:i.uniforms,transparent:!0,depthWrite:!1,blending:tr,vertexShader:`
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
   }`}),r=new yt(e,s);r.name="LED banks \xB7 lens bloom",r.frustumCulled=!1,r.renderOrder=154,i.scene.add(r)}var Cv=`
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
 vec3 lifted=mix(vec3(.007,.014,.024),vec3(.004,.011,.014),diffuseSky);
 color=lifted+color*(1.-lifted);
 float brightness=dot(vec3(.2126,.7152,.0722),color);
 float grad=mix(1.046,1.062,dusk)+.025*night+.048*diffuseSky;
 color=grad*(color-.39)+.39;
 color=mix(vec3(dot(vec3(.2126,.7152,.0722),color)),color,.991+.012*dusk+.168*diffuseSky);
 color+=vec3(.018,.004,-.008)*dusk*smoothstep(.07,.63,brightness);
 color+=(rand-.5)*.0107;
 gl_FragColor=vec4(max(color,vec3(.002,.005,.011)),1.);
}
`,_o=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,Ev(e);let n=new Qt;n.setAttribute("position",new St([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:xe(null),halo1:xe(null),halo2:xe(null),halo3:xe(null),haloAmount:xe(1),frame:xe(null),depth:xe(null),cam:xe(e.camera.matrixWorld),origin:xe(e.camera.position),params:xe(new st),imageSize:xe(new Ge),focusDist:xe(4),aperture:xe(0),aoStrength:xe(1),haze:xe(1)},this.m=new ut({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 uv0;void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:Cv}),this.mesh=new yt(n,this.m),this.mesh.frustumCulled=!1,this.finalScene=new An,this.finalScene.add(this.mesh),this.camera=new vn(-1,1,1,-1,0,1),this.halation=new yo(n,this.camera)}resize(e,t,n){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new zt(e,t,Pt);s.minFilter=tt,s.magFilter=tt,this.fb=new xt(e,t,{samples:n,type:this.hdr?Gt:Vt,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,n=this.renderer,s=this.inputs;if(!this.active||e.quality==="low"||e.compact&&e.quality!=="high")return s.hdr.value=0,n.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[r,a]=n.getDrawingBufferSize(s.imageSize.value).toArray(),o=r*a>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:n.capabilities.maxSamples);(!this.fb||this.fb.width!==r||this.fb.height!==a||this.fb.samples!==o)&&this.resize(r,a,o);let l=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,l*t.aspect,l),s.haze.value=this.haze?1:0;let c=t.position.y<.225&&Math.abs(t.position.x)<41;s.focusDist.value=t.position.y<.086?.184:.742,s.aperture.value=c&&this.bokeh?t.position.y<.086?.0077:.00355:0,n.setRenderTarget(this.fb),n.clear(),n.render(e.scene,t),e.stats={calls:n.info.render.calls,tri:n.info.render.triangles,blades:e.grass.lastCount},this.hdr&&this.halo&&this.halation.apply(n,this.fb,s),n.setRenderTarget(null),n.render(this.finalScene,this.camera),s.hdr.value=0}};var Rv=`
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
}`,Iv=`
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
}`;function Xu(i,e){i.count=e.length,i.visible=e.length>0;for(let t=0;t<i.count;t++){let n=e[t];i.setMatrixAt(t,n.matrix),i.setColorAt(t,n.tone)}i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}var Mo=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new O(0,7e3,0),this.outside=!1;let t=e.data.trees||[],n=t.length,s=new jt;this.instances=t.map(([r,a,o,l,c,h,d,u,g])=>(s.position.set(r,o,-a),s.rotation.y=l,s.scale.set(c,d,h),s.updateMatrix(),{x:r,y:o,z:-a,matrix:s.matrix.clone(),tone:new Je().setRGB(u,g,.79+.21*g)}));for(let{group:r,material:a,geometry:o}of e.data.geos)if(r.startsWith("Tree_L")){let l=+r.slice(-1),c=a==="leaves",h=new ut({name:a,side:ft,defines:c?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:Rv,fragmentShader:Iv}),d=new di(o,h,n);if(d.name=r+" "+a,d.frustumCulled=!1,d.instanceMatrix.setUsage(zn),d.instanceColor=new Bt(new Float32Array(3*n),3),d.userData.lvl=l,d.visible=!1,this.nodes.push(d),e.scene.add(d),l===1){let u=new gn({side:ft,...c?{map:e.maps.leafMap.value,alphaTest:.39}:{}});u.colorWrite=!1;let g=new di(o,u,n);Xu(g,this.instances.filter(m=>Math.abs(m.x)<282&&Math.abs(m.z)<280)),g.frustumCulled=!1,g.visible=!1,this.shadows.push(g),e.scene.add(g)}}}setView(e,t,n=!1){let s=this.world;if(!t){this.outside=!1;for(let d of this.nodes)d.visible=!1;return}if(!n&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,o=(r?36:a?10:21)**2,l=(r?136:a?61:96)**2,c=(a?596:1044)**2,h=[[],[],[]];for(let d of this.instances){let u=(d.x-e.x)**2+(d.y+4-e.y)**2+(d.z-e.z)**2;u<c&&h[u<o?0:u<l?1:2].push(d)}for(let d of this.nodes)Xu(d,h[d.userData.lvl])}drawShadows(e){let{renderer:t,scene:n}=this.world;n.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of n.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(n,e),t.autoClear=s}};var Pv=`
attribute vec4 blade;
attribute vec4 seed;
attribute vec2 patchOrigin;
uniform vec4 ring;
uniform float clockTime,wind,cellSize;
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
 vec2 v=fract((patchOrigin+.113)*vec2(.1031,.103));
 float random=fract((v.x+v.y)*dot(v+31.312,v.yx+.088)*13.);
 vec2 flip=mix(vec2(1.),vec2(-1.),step(vec2(.5),fract(random*vec2(5.2,17.7))));
 vec2 local=position.xz-cellSize*.5;
 vec2 root=patchOrigin+(random>.5?local.yx:local)*flip+cellSize*.5;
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
 vec2 dir=(random>.5?blade.wz:blade.zw)*flip;
 float clutch=.84+.27*seed.x+.093*sin(root.x*52.181+root.y*34.);
 vec2 mown=vec2(.213*g,.314*f)*clutch;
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
 c+=vec3(.117,.041,-.01)*smoothstep(.836,.995,seed.z);
 c+=vec3(-.024,-.007,.032)*smoothstep(.841,.956,seed.x);
 c+=vec3(.082,.039,-.041)*smoothstep(.89,1.,t)*smoothstep(.44,.92,seed.w);
 turfColor=c;
 painted=whiteLine(leaf);
 param=vec4(t,seed.w,blade.x,seed.z);
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,Dv=`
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
 float radius=distance(world,cameraPosition);
 float detail=1.-smoothstep(.147,.99,radius);
 float tuft=mix(.841+.116*t,.306+.665*pow(t,.86),detail*.704+.296);
 rgb*=tuft+.032*glow;
 float veins=(.72+.156*cos(22.*edge+.3*sin(t*7.))+.22*exp(-144.*edge*edge));
 rgb*=mix(1.,.88+.186*veins,1.-smoothstep(.1,.57,fwidth(param.z)));
 rgb*=.92+.08*abs(edge);
 rgb+=vec3(.11,.155,.064)*light*t*t*(.17+.73*back)*(1.-night);
 rgb+=vec3(.21,.225,.092)*light*glint*clamp(param.y,0.,1.)*t*(1.-night);
 rgb+=vec3(.034,.054,.025)*t*t*t*t;
 rgb=mix(rgb,vec3(dot(rgb,vec3(.27,.66,.07))),.052);
 rgb+=vec3(.121,.075,.022)*smoothstep(.942,1.,t)*smoothstep(.6,.986,param.w);
 rgb*=mix(vec3(1.),vec3(.824,.961,1.09),night);
 float distanceToLine=52.5-abs(world.z);
 float rows=distanceToLine<16.5?distanceToLine/5.5:3.+(distanceToLine-16.5)/6.;
 float m=sign(world.z)*(1.-2.*smoothstep(-.024,.024,sin(3.14159265*rows)));
 float bare=1.-clamp(painted,0.,1.);
 float side=min(1.,abs(V.x)*1.16)*(1.-.69*V.y);
 float down=smoothstep(.055,.686,V.y);
 rgb*=mix(vec3(1.),vec3(.684,.993,.769)*(1.+.083*m*side)*(1.-.14*down),diffuseSky*bare);
 rgb+=vec3(.026,.008,.043)*max(0.,m)*side*diffuseSky*bare;
 // Translucent leaf tips pick up a cool glint at grazing angles.
 rgb+=bare*diffuseSky*vec3(.033,.022,.042)*(1.-smoothstep(.024,.296,V.y));
 rgb*=1.-.057*bare*(1.-night);
 rgb=clamp(rgb,vec3(0.),vec3(1.32));
 gl_FragColor=vec4(hdr>.5?pow(rgb,vec3(2.2)):rgb*exp2(exposure*.45455),1.);
}
`;function Lv(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Nv(i,e,t,n){let s=Lv(n),r=new Ni,a=[],o=[],l=[],c=[];for(let h=0;h<e;){let d=s()*i,u=s()*i,g=s()*.68,m=s()*.74,y=t>1?2+Math.floor(s()*4):1;for(let f=0;f<y&&h<e;f++,h++){let p=s()*6.28318,x=Math.cos(p),w=Math.sin(p),M=s(),S=38e-5+965e-6*s(),b=g+.32*s(),v=m+.26*s(),_=s(),P=a.length/3;for(let E=0;E<=t;E++){for(let R=0;R<=1;R++)a.push(d+x*.0026,E/t,u+w*.0026),o.push(2*R-1,S,x,w),l.push(b,v,M,_);if(E<t){let R=P+2*E;c.push(R,R+2,R+1,R+2,R+3,R+1)}}}}return r.setIndex(c),r.setAttribute("position",new St(a,3)),r.setAttribute("blade",new St(o,4)),r.setAttribute("seed",new St(l,4)),r.setAttribute("patchOrigin",new Bt(new Float32Array(1024),2).setUsage(zn)),r}var bo=class{constructor(e){this.w=e,this.levels=[],this.vp=new Ze,this.frustum=new jn,this.bounds=new mn,this.wind=xe(.35),this.active=!0,this.lastCount=0}init(){for(let[e,[t,n,s,r,a,o,l]]of[[.25,3580,4,0,0,1.65,1],[.625,2360,2,1.16,1.69,4.85,1.57],[1.65,2030,1,3.54,4.79,13.4,2.33]].entries()){let c=Nv(t,n,s,95646+e*8641),h=xe(new st(r,a,o,l)),d=new ut({uniforms:{...this.w.uniforms,ring:h,wind:this.wind,cellSize:xe(t)},vertexShader:Pv,fragmentShader:Dv,side:ft}),u=new yt(c,d);u.frustumCulled=!1,u.name="Mown ryegrass \xB7 tier "+e,this.w.scene.add(u),this.levels.push({cell:t,count:n,steps:s,min:r,near:a,far:o,thickness:l,g:c,o:u,ring:h})}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let o of this.levels)o.o.visible=!1;return}this.levels.length||this.init();let n=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(n),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let o of this.levels){let{cell:l,count:c,steps:h,min:d,near:u,far:g,thickness:m,g:y,o:f}=o,p=a?.76:1,x=g*p,w=Math.ceil(x/l),M=Math.floor(t.x/l),S=Math.floor(t.z/l),b=y.attributes.patchOrigin,v=0;o.ring.value.set(d*p,u*p,x,m*(a?1.4:1));let _=this.bounds;if(t.y<x)for(let P=-w;P<=w;P++)for(let E=-w;E<=w;E++){let R=(M+P)*l,F=(S+E)*l;if(R>41||R+l<-41||F>60.5||F+l<-60.5)continue;let L=Math.hypot(R+l*.5-t.x,F+l*.5-t.z,t.y);L>x+l*.72||L<d*p-l*.72||(_.min.set(R-.02,-.001,F-.02),_.max.set(R+l+.02,.031,F+l+.02),s.intersectsBox(_)&&b.setXY(v++,R,F))}if(y.instanceCount=v,f.visible=v>0,v){b.clearUpdateRanges(),b.addUpdateRange(0,v*2),b.needsUpdate=!0;let E=Math.floor(c*(r?1:a?.37:.75));y.setDrawRange(0,E*h*6),this.lastCount+=v*E}}}};var Uv=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,Fv=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,Ov=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,SM=new jt,Bv=[[54,160,236],[255,255,252],[29,53,78]];var wM=Math.PI*2;function zv(i){let e=new Float32Array(i.chairs*16),t=new Float32Array(i.chairs*3);for(let n of i.locations){let s=n.index,r=s*16,a=Math.cos(n.a),o=Math.sin(n.a);e[r]=a,e[r+2]=-o,e[r+5]=1,e[r+8]=o,e[r+10]=a,e[r+12]=n.x,e[r+13]=n.y,e[r+14]=n.z,e[r+15]=1;let l=(1+.046*Math.sin(s*43.54)+.017*Math.sin(s*5412.73)+.031*Math.cos(n.id*2.181))/255,c=Bv[n.flags&3];for(let h=0;h<3;h++)t[s*3+h]=c[h]*l}return{mat:e,colors:t}}var dc=class{constructor(e){this.world=e,this.nodes=[],this.last=new O(500,500,500);let t=e.data;this.cache=zv(t),this.populations=[[],[],[],[]],this.unfold=new Map,this.chosen=-1,this.needsPose=!1,this.hinge=new Ze,this.turn=new Ze,this.anchor=new Ze;for(let{group:n,material:s,geometry:r}of t.geos)if(n.startsWith("Seat_L")){let a=+n.slice(-1),o=n.includes("Club"),l=o?1580:[4100,27e3,t.chairs][a],c=new di(r,e.paint(s),l);if(c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(zn),t.instanceLight&&c.geometry.setAttribute("irradiance",new Bt(new Uint8Array(l*4),4,!0).setUsage(zn)),t.instanceLights&&c.geometry.setAttribute("spotsLight",new Bt(new Uint8Array(l*4),4,!0).setUsage(zn)),s==="shell"&&(c.instanceColor=new Bt(new Float32Array(l*3),3).setUsage(zn)),s==="number"){let h=r.attributes.uv,d=t.print.s18;for(let u=0;u<h.count;u++)h.setXY(u,(h.getX(u)-d[0])/d[2]>.5?1:0,(h.getY(u)-(1-d[1]-d[3]))/d[3]>.5?1:0);c.geometry.setAttribute("labelRect",new Bt(new Float32Array(l*4),4))}c.userData.pan=n.includes("Pan"),c.userData.club=o,c.userData.lvl=a,c.userData.skipShadow=!0,c.name=n+" "+s,e.scene.add(c),this.nodes.push(c)}}pose(e=-1,t=.016,n=!1){let s=this.chosen;this.chosen=e,e>=0&&!this.unfold.has(e)&&this.unfold.set(e,0),this.needsPose=!1;for(let[r,a]of this.unfold){let o=e===r?n?1:Math.min(1,a+t*1.89):n?0:Math.max(0,a-t*2.27);this.needsPose||(this.needsPose=o>0&&o<1),(a!==o||s!==e)&&this.applyOne(r,o),!o&&e!==r?this.unfold.delete(r):this.unfold.set(r,o)}}applyOne(e,t){let n=this.turn.makeRotationX(1.415*(t*t*(3-2*t)));this.hinge.makeTranslation(0,.359,0).multiply(n),this.hinge.multiply(this.anchor.makeTranslation(0,-.359,0)),this.anchor.fromArray(this.cache.mat,e*16).multiply(this.hinge);for(let s of this.nodes){if(!s.userData.pan||!s.count||!s.lookup)continue;let r=s.lookup.indexOf(e);r<0||(s.setMatrixAt(r,this.anchor),s.instanceMatrix.addUpdateRange(r*16,16),s.instanceMatrix.needsUpdate=!0)}}setView(e,t=!1){if(!t&&this.last.distanceToSquared(e)<1.65)return;this.last.copy(e);let n=this.populations;n.forEach(g=>g.length=0);let{data:s,compact:r,quality:a}=this.world,o=a==="high",l=a==="low"||r&&!o,c=(o?13:l?4.7:8.3)**2,h=(o?65:l?18:38)**2;for(let g of s.locations){if(g.flags&8)continue;let m=e.x-g.x,y=e.y-g.y,f=e.z-g.z,p=m*m+y*y+f*f;n[p<c&&n[0].length<4100?g.flags%4===2?3:0:p<h&&n[1].length<27e3?1:2].push(g.index)}let{mat:d,colors:u}=this.cache;for(let g of this.nodes){let m=n[g.userData.club?3:g.userData.lvl],y=m.length;if(g.lookup=m,g.count=y,g.visible=y>0,!y)continue;let f=g.geometry.getAttribute("irradiance"),p=g.geometry.getAttribute("spotsLight"),x=g.instanceMatrix.array,w=g.instanceColor?.array,M=g.geometry.getAttribute("labelRect");for(let S=0;S<y;S++){let b=m[S],v=b*16;for(let _=0;_<16;_++)x[S*16+_]=d[v+_];if(f){let _=s.instanceLight;f.array[S*4]=_[b*4],f.array[S*4+1]=_[b*4+1],f.array[S*4+2]=_[b*4+2],f.array[S*4+3]=_[b*4+3]}if(p){let _=s.instanceLights;for(let P=0;P<4;P++)p.array[4*S+P]=_[4*b+P]}if(w&&(w[S*3]=u[b*3],w[S*3+1]=u[b*3+1],w[S*3+2]=u[b*3+2]),M){let[_,P,E,R]=s.print["s"+s.locations[b].no];M.setXYZW(S,_,1-P-R,E,R)}}for(let S of[g.instanceMatrix,g.instanceColor,M,f,p])S&&(S.clearUpdateRanges(),S.addUpdateRange(0,y*S.itemSize),S.needsUpdate=!0)}for(let[g,m]of this.unfold)this.applyOne(g,m)}};async function qu(i,e,t){let n=matchMedia("(max-width: 720px), (pointer:coarse)").matches,s=new ho({canvas:i,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.setClearColor(8106973);let r=s.capabilities.getMaxAnisotropy(),a=Math.min(12,r),o={},l={hide:"hide.jpg",flagCloth:"pennant.png",stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.jpg",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"manchester.jpg"},c=0;await Promise.all(Object.entries(l).map(async([x,w])=>{let M=await sc(w,x!=="signMap"&&x!=="pitchMap"&&x!=="flagCloth",x==="signMap"||x==="pitchMap"?Math.min(r,16):a);o[x]=xe(M),t(.65+.24*++c/Object.keys(l).length)}));let h=new An,d=new Ot(56,1,.044,1800),u=new vn(-180,180,184,-184,4,622),g={...o,...Hu(),hdr:xe(0),exposure:xe(0),boardLight:xe(new O),hasFlood:xe(+!!e.flood),dawn:xe(0),diffuseSky:xe(0),dusk:xe(0),night:xe(0),sun:xe(new O(-.58,1,.23).normalize()),clockTime:xe(0),shadeColor:xe(new O(1,1,1)),closedRoof:xe(1),detailLevel:xe(1),depthSun:xe(null),sunMatrix:xe(new Ze),sunSize:xe(2048)},m={renderer:s,scene:h,camera:d,canvas:i,data:e,maps:o,uniforms:g,compact:n,quality:"auto",timeOfDay:"day",paint:Vu(g,o),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:n?1.28:1.7,rendered:0};h.add(Gu(g)),m.boards=new xo(m),m.solar=new mo(m),m.observation=null,m.scrubbing=!1,m.wall=new go(m),m.nets=[],m.grass=new bo(m),m.lens=new _o(m);for(let{group:x,material:w,geometry:M}of e.geos){if(x.startsWith("Seat_L")||x.startsWith("Tree_L"))continue;let S=new yt(M,w==="score"?m.wall.material:fc.includes(w)?m.boards.material(w):m.paint(w));if(S.name=x+" / "+w,S.userData.group=x,S.userData.style=w,S.renderOrder=w==="glass"?2:w==="poly"?4:0,Uv.test(x)&&m.masts.push(S),Fv.test(x)&&m.ext.push(S),Ov.test(x)&&["base","concrete"].includes(w)&&m.nav.push(S),S.userData.skipShadow=["glass","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","terrain"].includes(w),h.add(S),m.static.push(S),x.startsWith("Net \u2022 ")){let b=S.clone();b.rotation.y=Math.PI,h.add(b),m.static.push(b),m.nets.push({obj:S,twin:b,detail:x.endsWith("match")})}}m.woodland=new Mo(m),m.local=new vo(m),m.seating=new dc(m),m.seating.setView(e.spots.home.eye,!0);let y=new gn({side:ft});y.colorWrite=!1;let f=new Ze,p;return m.formShadows=function(){m.local.invalidate();let x=m.quality,w=m.scrubbing?Math.min(2048,n?1024:2048):x==="low"?1536:n&&x!=="high"?2048:x==="high"?Math.min(s.capabilities.maxTextureSize,6144):4096;(!p||p.width!==w)&&(p&&(p.depthTexture.dispose(),p.dispose()),p=new xt(w,w,{minFilter:tt,magFilter:tt,depthBuffer:!0}),p.depthTexture=new zt(w,w,Pt),p.depthTexture.minFilter=tt,p.depthTexture.magFilter=tt),u.position.copy(g.sun.value).multiplyScalar(313),u.position.y+=8,u.lookAt(0,8,0),u.updateMatrixWorld(!0),g.sunMatrix.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),g.sunSize.value=w,h.overrideMaterial=y;let M=h.children.map(S=>S.visible);for(let S of h.children)S.visible=!!S.userData.group&&!S.userData.skipShadow&&(!m.masts.includes(S)||m.roof);s.setRenderTarget(p),s.clear(),s.render(h,u),m.woodland.drawShadows(u),h.children.forEach((S,b)=>S.visible=M[b]),s.setRenderTarget(null),h.overrideMaterial=null,g.depthSun.value=p.depthTexture,m.solar.update(m.scrubbing)},m.setObservation=function(x,w,M=!1){let S=zu(x,w);return m.observation=S,m.scrubbing=M,m.timeOfDay="solar",g.sun.value.fromArray(S.sun),g.dusk.value=S.dusk,g.dawn.value=S.dawn,g.night.value=S.night,g.diffuseSky.value=0,m.formShadows(),S},m.setTime=function(x){m.observation&&m.solar.reset(),m.observation=null,m.scrubbing=!1,m.timeOfDay=x,m.local.invalidate(),g.dawn.value=+(x==="dawn"),g.night.value=+(x==="night"),g.dusk.value=+(x==="gold"||x==="dawn"),g.diffuseSky.value=+(x==="cloud"),g.sun.value.set(...x==="gold"?[-.992,.532,-.135]:x==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize(),(x!=="night"||!p)&&m.formShadows()},m.setRoof=function(x){m.roof=x,g.closedRoof.value=+x,m.masts.forEach(w=>w.visible=x),m.formShadows()},m.size=function(){let x=i.clientWidth,w=i.clientHeight,M={auto:m.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[m.quality],S=Math.max(.65,Math.min(M,Math.sqrt((m.quality==="high"?95e5:m.compact?195e4:46e5)/(x*w))));d.aspect=x/w,d.updateProjectionMatrix(),s.setPixelRatio(S),s.setSize(x,w,!1)},m.draw=function(){let x=d.position,w=x.y<.24?.019:Math.abs(x.x)<33&&Math.abs(x.z)<50||x.y>15&&d.fov<44?.325:x.y>81?.53:.129;d.near!==w&&(d.near=w,d.updateProjectionMatrix());let M=x.y<32&&Math.abs(x.x)<75&&Math.abs(x.z)<100;m.ext.forEach(_=>_.visible=!M||_.userData.group==="Cladding");let S=Math.tan(d.fov*Math.PI/360),b=m.quality==="high"?18:n?8.4:12.5,v=_=>Math.hypot(Math.max(0,Math.abs(x.x)-3.75),x.y-1.26,x.z-_)*S<b;for(let{obj:_,twin:P,detail:E}of m.nets)_.visible=E===v(53.69),P.visible=E===v(-53.69);m.woodland.setView(x,!M),m.seating.setView(x),d.updateMatrixWorld(),m.grass.update(d),m.local.update(x),m.wall.update(),m.lens.draw(),m.rendered++},m.setQuality=async function(x){if(m.quality=x,m.size(),m.formShadows(),m.seating.setView(d.position,!0),m.draw(),x==="high"&&!m.enhanced&&!m.enhancing){m.enhancing=!0;try{for(let w of["turf","turfN","hide","stone","stoneN","steel","steelN","wall","wallN"]){let M="hd/"+w+".jpg";if(ni&&!ni[M])continue;let S=await sc(M,!0,a),b=o[w].value;o[w].value=S,b.dispose(),m.draw(),await Vi()}m.enhanced=!0}finally{m.enhancing=!1}}},m.size(),m.setTime("day"),t(.94),m}var{sin:As,cos:Hi,min:EM,max:CM,acos:RM,asin:kv,atan2:Vv,PI:pc}=Math,Yu=pc/180,Mi=kn.clamp,IM=new O(0,1,0),Gv=(i,e)=>i+Math.atan2(As(e-i),Hi(e-i)),Hv=i=>i*i*(3-2*i),bi=(i,e=3)=>String(i).padStart(e,"0"),mr=["\u4E1C\u770B\u53F0","\u4E1C\u5357\u89D2","\u5357\u770B\u53F0","\u897F\u5357\u89D2","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u897F\u5317\u89D2","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0","\u4E1C\u5317\u89D2"],wo=["\u4E0B\u5C42","\u4E2D\u5C42","\u5317\u4FA7\u4E0A\u5C42","\u4E0A\u5C42","\u5357\u4FA7\u4E0A\u5C42"],gr={lineup:["\u73BB\u7483\u901A\u9053","\u4ECE\u7403\u5458\u5165\u53E3\u671B\u5411\u7403\u573A","arch"],stairwell:["\u5BA4\u5185\u9636\u68AF","\u4ECE\u901A\u9053\u56DE\u770B\u697C\u68AF","layers"],mouth:["\u51FA\u573A\u53E3","\u95E8\u6963\u548C\u4F38\u7F29\u68DA","arch"],tunnelGlass:["\u5355\u5411\u73BB\u7483","\u8D35\u5BBE\u5E2D\u770B\u901A\u9053","layers"],tv:["\u89D2\u90E8\u5927\u5C4F","\u573A\u5185\u591A\u673A\u4F4D\u8F6C\u64AD","layers"],detail:["\u5EA7\u6905\u8FD1\u666F","\u4E1C\u770B\u53F0 \xB7 \u7FFB\u6298\u5EA7","seat"],east:["\u4E1C\u770B\u53F0","\u4E0B\u5C42\u4E2D\u7EBF","stadium"],gallery:["\u770B\u53F0\u4E0A\u5C42","\u5317\u4FA7 240 \u533A","seat"],clubSeat:["\u5305\u53A2\u5EA7\u6905","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u8F6F\u5305\u5EA7\u6905","seat"],flag:["\u89D2\u65D7","\u4E1C\u5357\u89D2 \xB7 \u8FD1\u8DDD\u79BB","pin"],knot:["\u7403\u7F51\u7279\u5199","\u7F51\u7ED3\u4E0E\u56FA\u5B9A\u69FD","field"],net:["\u95E8\u5185\u89C6\u89D2","\u4ECE\u7403\u7F51\u770B\u5168\u573A","field"],press:["\u5BA2\u961F\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],headrest:["\u66FF\u8865\u5E2D\u5934\u6795","BYD \u523A\u7EE3\u548C\u76AE\u9769","seat"],seats:["\u4E3B\u961F\u5E2D\u8FD1\u666F","\u5EA7\u6905\u4E0E\u5934\u6795","seat"],lounge:["\u96A7\u9053\u4FF1\u4E50\u90E8","\u73BB\u7483\u5899\u540E\u7684\u4F11\u606F\u5BA4","arch"],accessible:["\u65E0\u969C\u788D\u5E73\u53F0","\u5317\u770B\u53F0 \xB7 \u966A\u540C\u5EA7\u4E0E\u8F6E\u6905\u4F4D","seat"],ledSteps:["\u53F0\u9636\u5E7F\u544A","\u4E1C\u770B\u53F0 \xB7 \u7AD6\u5411 LED","layers"],pixel:["\u706F\u7BB1\u5FAE\u8DDD","\u53D1\u5149\u70B9\u4E0E\u5C4F\u4F53\u63A5\u7F1D","layers"],canopywalk:["\u5E7F\u573A\u6811\u4E0B","\u5E97\u94FA\u4E0E\u5EA7\u6905","pin"],plazaview:["\u5317\u4FA7\u8857\u666F","\u7535\u8F66\u7AD9\u5916","arch"],broadcast:["\u7535\u89C6\u8F6C\u64AD\u5E2D","\u53CC\u6392 LED \u62FC\u63A5\u89C6\u89D2","stadium"],led:["\u4E1C\u4FA7\u5E7F\u544A\u5C4F","\u573A\u8FB9\u706F\u7BB1","layers"],ledTV:["\u5E7F\u544A\u5C4F\u957F\u7126","\u8F6C\u64AD\u5E2D \xB7 \u53CC\u6392\u8054\u5C4F","pin"],grass:["\u8349\u53F6\u5FAE\u8DDD","\u4E2D\u7EBF \xB7 \u8D34\u5730 5.8 \u5398\u7C73","field"],post:["\u95E8\u67F1\u4E0B\u65B9","\u7403\u7F51\u4E0E\u95E8\u7EBF","field"],home:["\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u4E2D\u7EBF\u5168\u666F","stadium"],northbox:["\u5317\u770B\u53F0\u5305\u53A2","\u4FEF\u77B0\u6574\u7247\u8349\u576A","seat"],southdeck:["\u5357\u770B\u53F0","\u7403\u95E8\u540E\u65B9","seat"],pitch:["\u4E2D\u5708","\u7403\u5458\u89C6\u7EBF","field"],corner:["\u4E1C\u5357\u89D2\u65D7\u533A","\u8D34\u8FD1\u8FB9\u7EBF","pin"],bench:["\u4E3B\u961F\u6559\u7EC3\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],goal:["\u5357\u7403\u95E8","\u7403\u7F51\u8FD1\u666F","field"],walkout:["\u7403\u5458\u901A\u9053","\u8D70\u5411\u7403\u573A","arch"],aerial:["\u7403\u573A\u5168\u666F","\u81EA\u7531\u73AF\u7ED5","orbit"],overhead:["\u7403\u573A\u5E73\u9762","\u4FEF\u89C6\u770B\u53F0","map"],entry:["\u4E3B\u5165\u53E3","\u897F\u4FA7\u5E7F\u573A","arch"],spiral:["\u87BA\u65CB\u5761\u9053","\u6845\u6746\u4E0E\u62C9\u7D22","layers"],cables:["\u7A7A\u4E2D\u6B65\u9053","\u5C4B\u9876\u7ED3\u6784","layers"],ramp:["\u5761\u9053\u5E73\u53F0","\u4E1C\u770B\u53F0\u5916\u5899","layers"],store:["\u66FC\u57CE\u5546\u5E97","\u5E7F\u573A\u4E1C\u4FA7","arch"],cladding:["\u9152\u5E97\u4E0E\u5E55\u5899","\u6298\u677F\u4E0E\u73BB\u7483","layers"],northair:["\u5317\u4FA7\u822A\u62CD","\u573A\u9986\u4E0E\u5E7F\u573A","orbit"],northwalk:["\u96E8\u68DA\u4E0B\u65B9","\u5317\u4FA7\u6B65\u884C\u5165\u53E3","arch"],square:["\u6885\u5FB7\u6D1B\u514B\u5E7F\u573A","\u5317\u770B\u53F0\u5916\u4FA7","arch"],pedestrian:["\u7403\u573A\u5357\u4FA7","\u5357\u770B\u53F0\u5916\u5899","pin"]};var So=class{constructor(e,t,n){this.w=e,this.camera=e.camera,this.change=t,this.draw=n,this.eye=new O,this.base=new O(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,n=this.camera.aspect<1?Math.min(1.51,1/this.camera.aspect):1,s=Math.min(100,360/pc*Math.atan(Math.tan(t.fov*pc/360)*n));if(e==="aerial"||e==="overhead"){let r=t.eye.clone().sub(this.base),a=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(r.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(r.normalize(),a),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}return{...t,seat:null,fov:s,mode:"view"}}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:Vv(-t.x,-t.z),tilt:Mi(kv(Mi(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let n=this.pose(),s=this.aim(e);s.az=Gv(n.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let o=n.eye.distanceTo(s.eye),l=a&&this.seat&&o<3.55;if(l&&(s.az=n.az,s.fov=n.fov,s.tilt=n.tilt),t||this.reduced||o<.003)this.apply(s),this.tween=null;else{let c=this.mode==="orbit"&&r==="orbit",h=this.mode==="view"&&r==="view"&&this.id==="pitch"&&n.eye.y<2.4,d=!l&&!c&&!h;this.tween={start:n,end:s,cut:d,orbit:c,time:performance.now(),duration:d?470:l?280:836}}this.change(),this.draw()}go(e,t=!1){this.tour=!1,this.standing=!1,["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new O(e.x-.07*As(e.a),e.y+(this.standing?1.705:1.213),e.z-.07*Hi(e.a)),n=new O(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:n,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let n=this.seat;if(!n)return!1;let s=this.w.data.parts.get(n.id),r=s.rows.get(n.row);if(t){let o=s.rows.get(n.row+t);if(!o)return!1;let l=o.reduce((c,h)=>Math.abs(c.x-n.x)+Math.abs(c.z-n.z)<Math.abs(h.x-n.x)+Math.abs(h.z-n.z)?c:h);return this.sit(l),!0}let a=r[r.indexOf(n)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*As(this.az)*Hi(this.tilt),-this.radius*As(this.tilt),this.radius*Hi(this.az)*Hi(this.tilt)).add(this.base),e.position.copy(this.eye),e.rotation.set(this.tilt,this.az,0,"YXZ"),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let n=Mi((e-t.time)/t.duration,0,1),s=Hv(n);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*n),1.45),n<.5?(this.apply(t.start),this.fov*=1-.048*(2*n)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*n)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=kn.lerp(t.start[r],t.end[r],s)}n===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let n=(this.mode==="orbit"?2.2:this.fov*Yu*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*n*(this.mode==="orbit"?-1:1),this.tilt=Mi(this.tilt+t*n*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}zoom(e){this.stop(),this.mode==="orbit"?this.radius=Mi(this.radius*Math.exp(e),this.w.roof?112:72,Math.max(500,311/this.camera.aspect)):this.fov=Mi(this.fov*Math.exp(e),6,103),this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let n=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new O(Hi(this.az),0,-As(this.az)),-e*n),this.base.addScaledVector(new O(As(this.az),0,Hi(this.az)),-t*n),this.base.x=Mi(this.base.x,-117,117),this.base.z=Mi(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let n=this.w;if(this.tour||this.tween||this.mode==="orbit"&&n.roof||["spiral","square","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk","plazaview","canopywalk"].includes(this.id))return null;let s=n.camera,r=new Ze().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=n.canvas.clientHeight,o=n.canvas.clientWidth,l=1/0,c=null,h=0,d=n.compact?15:7.5;for(let u of n.data.locations){let g=u.x,m=u.y+(u.flags&8?.03:.611),y=u.z,f=r[3]*g+r[7]*m+r[11]*y+r[15];if(f<.42||f>900)continue;let p=(r[0]*g+r[4]*m+r[8]*y+r[12])/f,x=(r[1]*g+r[5]*m+r[9]*y+r[13])/f;if(Math.abs(p)>1.042||Math.abs(x)>1.047)continue;let w=(1+p)*o*.5,M=(1-x)*a*.5,S=(w-e)**2+(M-t)**2,b=Math.max(d,a*.175/(Math.tan(s.fov*Yu*.5)*f)),v=S+Math.min(120,f)*.022;S<b*b&&v<l&&(c={p:u,a:w,b:M},l=v,h=f)}return c}};function Wv(i,e=!1,t=!1){let n=["#6ea5c7","#6090b5","#49759a","#5481a8","#507ba2"],s=([h,d])=>[h,-d];function r([h,d]){return[h.toFixed(2),d.toFixed(2)].join(",")}function a(h,d){return h.map(u=>u*d)}let o="";for(let h of this.blocks){let d=h.edge.map(s),u=h.layer===0?[.83,.83]:h.layer===1?[.972,.954]:h.layer===2?[.997,1.007]:[1.023,1.085],g=d.map((y,f)=>a(y,u[+(f>=2)])),m=i===h.id;if(o+='<polygon data-block="'+h.id+'" points="'+g.map(r).join(" ")+'" fill="'+(m?"#ffda76":e?"#e0f1fb":n[h.layer])+'" stroke="'+(e?"#30455b":"#0c253b")+'" stroke-width="'+(e?1.7:1.13)+'"><title>'+mr[h.zone]+" \xB7 "+bi(h.id)+" \u533A</title></polygon>",!e){let[y,f]=g.reduce(([x,w],M)=>[x+M[0]*.25,w+M[1]*.25],[0,0]);if(h.layer===1&&h.zone%2===1)continue;let p=+h.layer==1?4.02:4.65;o+='<text x="'+y+'" y="'+(f+p*.345)+'" fill="'+(m?"#122438":"#0a2034")+'" text-anchor="middle" font-size="'+p+'" font-weight="700">'+bi(h.id)+"</text>"}}let l="";if(i&&this.parts.has(i)){let h=this.parts.get(i).edge.map(s),[d,u]=h.reduce(([g,m],y)=>[g+y[0]*.25,m+y[1]*.25],[0,0]);e&&(l='<circle r="13" cx="'+d+'" cy="'+u+'" fill="#ffdc6c" stroke="#07182f" stroke-width="4"/>')}let c=e?'transform="rotate(90)"':"";return'<svg role="img" aria-label="\u4E3B\u573A\u5206\u533A\u5E73\u9762\u56FE" viewBox="'+(e?"-140 -105 280 210":"-136 -146 272 292")+'" xmlns="http://www.w3.org/2000/svg" style="font-family:Num,sans-serif"><g '+c+">"+o+'<rect x="-31" y="-47" width="62" height="94" rx="2" fill="#51826b" stroke="#e1efe9" stroke-width="1.5"/><g fill="none" stroke="#e1efe9" stroke-width="1.16"><path d="M-31 0H31M-18 -47V-32H18V-47M-18 47V32H18V47M-7 -47V-42H7V-47M-7 47V42H7V47"/><circle r="8.4"/></g>'+l+"</g>"+(e?"":'<g font-size="8" fill="#d8ecfc" font-family="system-ui,sans-serif" text-anchor="middle"><text y="-135">\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u5317</text><text y="141">\u5357\u770B\u53F0</text><text transform="translate(-117 0) rotate(-90)">\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u897F</text><text transform="translate(117 0) rotate(90)">\u4E1C\u770B\u53F0</text></g>')+"</svg>"}function mc(i){return Wv.bind(i)}var Ao=i=>i.flags&8?"\u8F6E\u6905\u4F4D":i.flags&16?"\u966A\u540C\u5EA7":"\u5EA7",To=(i,e,t)=>Math.max(e,Math.min(t,i));function Xv(i,e){let t=[...i.rows.values()],n=t.flat(),s=n[Math.floor(n.length/2)].a,r=Math.cos(s),a=Math.sin(s),o=f=>(f.z*a-f.x*r)/.509,l=n.map(o),c=Math.min(...l),d=Math.max(...l)-c+5,u=t.length+4,g=1/Math.max(1,Math.round(t.length/10)),m=f=>o(f)-c+2.5,y="";for(let f=0;f<t.length;f++){let p=t[f],x=3+f,w=p[0].row;(Number.isInteger(f*g)||e.row===w)&&(y+='<text x="1.1" y="'+(x+.3)+'" text-anchor="middle" fill="'+(e.row===w?"#ffd970":"#a3c6db")+'" font-size="1">'+w+"</text>");for(let M of p){let S=m(M).toFixed(2),b=M===e,v=!!(M.flags&8);b&&(y+='<circle id="seatDot" fill="none" stroke="#ffe598" stroke-width=".14" cx="'+S+'" cy="'+x+'" r=".61"/>');let _=b?"#ffd35c":v?"#41efcb":M.flags&16?"#ffe3ac":(M.flags&3)==1?"#deeffe":"#7db7de";y+='<circle data-place="'+M.index+'" cx="'+S+'" cy="'+x+'" r="'+(v||b?.435:.372)+'" fill="'+_+'"><title>'+w+" \u6392 \xB7 "+M.no+" "+Ao(M)+"</title></circle>"}}return'<svg viewBox="0 0 '+d+" "+u+'" role="img" aria-label="\u6309\u5B9E\u9645\u4F4D\u7F6E\u6392\u5217\u7684\u533A\u5185\u5EA7\u4F4D" style="font-family:Num,sans-serif"><text x="'+d/2+'" y="1.4" text-anchor="middle" fill="#cedfea" font-size="1.17" font-family="system-ui">\u2191\u3000\u7403 \u573A\u3000\u2191</text>'+y+"</svg>"}function qv(i,e){let[t,n,s]=i.wheelchair,a=i.rows.get(t).filter(o=>o.flags&24).map(o=>'<button class="'+(e===o?"active":"")+'" data-bay="'+o.no+'" aria-pressed="'+(e===o)+'" aria-label="'+o.no+" \u53F7"+Ao(o)+'">'+(o.flags&8?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="4" r="2"/><path d="M9 7L10 13H17L20 20H22M10 10H15M6 10A6 6 0 1 0 15 16"/></svg>':"")+o.no+"</button>").join("");return'<div class="bayMap"><div class="bayHead"><span>\u8F6E\u6905\u4F4D\u4E0E\u76F8\u90BB\u966A\u540C\u5EA7</span><span>'+s+' \u7EC4</span></div><div class="bayGrid">'+a+'</div><div class="bayQuick"><span>\u5317\u770B\u53F0\u65B0\u589E\u5E73\u53F0</span>'+[233,240].map(o=>'<button data-bsection="'+o+'" class="'+(i.id===o?"active":"")+'">'+o+" \u533A</button>").join("")+"</div></div>"}function Yv(i,e,t){let n=e.querySelector("#mapPlan");if(!n)return;let s=n.querySelector("svg"),r=s.viewBox.baseVal,a={x:r.x,y:r.y,w:r.width,h:r.height},o=i.viewport||{x:r.x+r.width/2,y:r.y+r.height/2,z:1};i.viewport=o;function l(){let y=a.w/o.z,f=a.h/o.z;o.x=To(o.x,a.x+y/2,a.x+a.w-y/2),o.y=To(o.y,a.y+f/2,a.y+a.h-f/2),s.setAttribute("viewBox",[o.x-y/2,o.y-f/2,y,f].join(" ")),n.classList.toggle("zoomed",o.z>1)}l();let c=(y,f)=>new DOMPoint(y,f).matrixTransform(s.getScreenCTM().inverse()),h=(y,f=o)=>{let p=To(o.z*y,1,i.mode===1?8:4.8),x=1-o.z/p;o.x+=(f.x-o.x)*x,o.y+=(f.y-o.y)*x,o.z=p,l()};n.querySelector('[data-zoom="1"]').onclick=()=>{let f=s.querySelector(i.mode===1?"#seatDot":'[data-block="'+i.id+'"]')?.getBBox();h(1.76,f&&o.z===1?{x:f.x+f.width/2,y:f.y+f.height/2}:o)},n.querySelector('[data-zoom="-1"]').onclick=()=>h(1/1.76),s.addEventListener("wheel",y=>{y.preventDefault(),h(Math.exp(To(-y.deltaY*.003,-.53,.53)),c(y.clientX,y.clientY))},{passive:!1});let d,u=!1,g=new Map;function m(){let[y,f]=g.values();return{x:(y.x+f.x)/2,y:(y.y+f.y)/2,d:Math.max(1,Math.hypot(y.x-f.x,y.y-f.y))}}s.onpointerdown=y=>{y.button===0&&(s.setPointerCapture(y.pointerId),d={x:y.clientX,y:y.clientY,target:y.target},u=g.size>0,g.set(y.pointerId,d))},s.onpointermove=y=>{let f=g.get(y.pointerId);if(!f||!u&&Math.hypot(d.x-y.clientX,d.y-y.clientY)<4)return;u=!0;let p=g.size===2?m():f,x={x:y.clientX,y:y.clientY};g.set(y.pointerId,x);let w=g.size===2?m():x,M=c(p.x,p.y),S=c(w.x,w.y);w.d&&h(w.d/p.d,M),o.x+=M.x-S.x,o.y+=M.y-S.y,l()},s.onpointercancel=y=>{u=!0,g.delete(y.pointerId)},s.onpointerup=y=>{if(!g.delete(y.pointerId)||u||g.size)return;let f=d.target.closest("[data-block]");if(f){i.setBlock(+f.dataset.block),i.mode=1,t();return}if(i.mode===1){let p=c(y.clientX,y.clientY),x,w=.71;for(let M of s.querySelectorAll("[data-place]")){let S=(M.cx.baseVal.value-p.x)**2+(M.cy.baseVal.value-p.y)**2;S<w&&(x=M,w=S)}if(x){let M=i.data.locations[+x.dataset.place];i.row=M.row,i.place=M.no,t()}}}}var Eo=class{constructor(e,t){this.data=e,this.show=mc(e),this.onSelect=t,this.id=126,this.row=4,this.place=12,this.mode=0}setBlock(e){this.id=e,this.row=-1,this.place=-1,this.viewport=null}draw(e){e&&(this.id=e.id,this.row=e.row,this.place=e.no,this.viewport=null,this.mode===2&&!(e.flags&24)&&(this.mode=1));let t=this.mode===2;t&&!this.data.parts.get(this.id).wheelchair&&this.setBlock(233);let n=this.data.parts.get(this.id),s=t?[n.wheelchair[0]]:[...n.rows.keys()];s.includes(this.row)||(this.row=s[Math.floor(s.length*.5)]);let r=n.rows.get(this.row).filter(m=>!t||m.flags&24),a=this.selected=r.find(m=>m.no===this.place)||r[t?0:Math.floor(r.length*.5)];this.place=a.no;let o=document.getElementById("panelBody"),l=(m,y,f,p,x=!1)=>"<label>"+m+'<select id="'+y+'">'+f.map(w=>'<option value="'+w+'" '+(w===p?"selected":"")+">"+(x?bi(w):w)+"</option>").join("")+"</select></label>",c='<div class="switcher mapMode">'+["\u5168\u573A\u5206\u533A","\u533A\u5185\u9009\u5EA7","\u65E0\u969C\u788D"].map((m,y)=>'<button class="'+(this.mode===y?"active":"")+'" data-mmode="'+y+'" aria-pressed="'+(this.mode===y)+'">'+m+"</button>").join("")+"</div>",h=t?qv(n,a):'<div id="mapPlan">'+(this.mode===1?Xv(n,a):this.show(n.id))+'<div class="mapMagnify"><button data-zoom="1" aria-label="\u653E\u5927\u5EA7\u4F4D\u56FE">+</button><button data-zoom="-1" aria-label="\u7F29\u5C0F\u5EA7\u4F4D\u56FE">\u2212</button></div></div>',d=[...this.data.parts.keys()].filter(m=>!t||this.data.parts.get(m).wheelchair).sort((m,y)=>m-y),u=t?"\u5E73\u53F0\u4F4D\u7F6E\u53CA\u6392\u5EA7\u53F7\u4E3A\u6A21\u62DF\u503C\uFF0C\u4E0D\u80FD\u7528\u4E8E\u8D2D\u7968\u6216\u73B0\u573A\u5BFC\u822A\u3002":(this.mode===0?"\u70B9\u9009\u5206\u533A\u67E5\u770B\u6BCF\u4E2A\u5EA7\u4F4D\u3002":"\u70B9\u9009\u5EA7\u4F4D\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002")+"\u6392\u5EA7\u53F7\u4E3A\u6A21\u578B\u7F16\u53F7\u3002",g=o.scrollTop;o.innerHTML=c+h+'<div class="standhead"><strong>'+mr[n.zone]+"</strong><span>"+wo[n.layer]+" \xB7 "+bi(n.id)+' \u533A</span></div><div class="fields">'+l("\u533A\u57DF","chooseBlock",d,n.id,!0)+l("\u6392","chooseRow",s,this.row)+l(a.flags&24?Ao(a):"\u5EA7","choosePlace",r.map(m=>m.no),this.place)+'</div><button class="primary" id="enterSeat">'+(a.flags&24?"\u4ECE\u8FD9\u4E2A"+Ao(a)+"\u770B\u7403":"\u4ECE\u8FD9\u4E2A\u5EA7\u4F4D\u770B\u7403")+'</button><p class="small">'+u+"</p>",o.scrollTop=g,Yv(this,o,()=>this.draw());for(let m of o.querySelectorAll("[data-mmode],[data-bay],[data-bsection]"))m.onclick=()=>{let{mmode:y,bay:f,bsection:p}=m.dataset;y!==void 0?(this.viewport=null,this.mode=+y,this.mode===2&&!(a.flags&24)&&(this.row=-1,this.place=-1)):f?this.place=+f:this.setBlock(+p),this.draw(),m.matches(":focus-visible")&&o.querySelector(".mapMode .active")?.focus({preventScroll:!0})};for(let[m,y]of[["chooseBlock","id"],["chooseRow","row"],["choosePlace","place"]]){let f=o.querySelector("#"+m);f.onchange=()=>{y==="id"?this.setBlock(+f.value):(this[y]=+f.value,this.viewport=null),this.draw(),o.querySelector("#"+m).focus({preventScroll:!0})}}o.querySelector("#enterSeat").onclick=()=>this.onSelect(this.selected)}};var Zu=kn.lerp,Zv=[["\u5C4B\u9876\u5F27\u7EBF","aerial",11,[-218,-185,138],[-98,-269,169],[0,2,15],[0,9,11],43,47],["\u87BA\u65CB\u5761\u9053","spiral",8,[135,-49,9.6],[134,-19,10.3],[102,-25,13.3],[88,-18,30],63,57],["\u7403\u5458\u901A\u9053","walkout",11,[-54.4,.05,1.63],[-38.3,.03,1.6],[-37,-.08,1.47],[-9,.02,4.18],61,67],["\u4E2D\u7EBF\u8349\u53F6","grass",8,[1.28,-.261,.061],[1.69,-.228,.078],[2.52,1.71,.172],[2.84,2.22,.254],46,55],["\u7403\u95E8\u540E\u65B9","goal",9,[-8.9,-54.5,1.1],[-4.8,-54.08,1.51],[-3.51,-49,1.53],[1.02,-44,3.41],58,64],["\u5357\u770B\u53F0","southdeck",9,[-4.1,-92.9,16.76],[-4.1,-92.9,16.76],[38,17,9.22],[-31,18,8.56],51,48],["\u7403\u573A\u4E2D\u5FC3","pitch",12,[2.41,-5.2,1.49],[-7.3,7.8,1.7],[37,-30,6.32],[29,27,12.88],66,60],["\u9876\u68DA\u6841\u67B6","cables",9,[54.7,-62.2,56],[61,-24.6,49.3],[14,-4.5,21.28],[31,8.34,19.6],58,61],["\u5317\u770B\u53F0\u5168\u666F","northbox",9,[-1.55,117,36.82],[1.49,117,36.82],[-3.1,-13,2.91],[2.91,3.64,1.32],47,38],["\u4E1C\u770B\u53F0","home",9,[-68,0,17.82],[-68,0,17.82],[0,0,11.3],[.01,0,6.7],43,59]],Co=class{constructor(e,t){this.nav=e,this.onChange=t,this.shots=Zv,this.index=0,this.elapsed=0}start(){let e=this.nav;e.stop(),this.index=0,this.elapsed=0,e.w.roof||e.w.setRoof(!0),e.held=!1,e.seat=null,e.tour=!0,e.standing=!1,this.show(0)}show(e){this.index=(e+this.shots.length)%this.shots.length,this.elapsed=0;let t=this.nav,[n,s]=this.shots[this.index];t.mode="view",t.id=s,t.seat=null,t.tween=null,this.shot(),this.onChange(this.index,n),t.change(),t.draw()}shot(){let e=this.nav,[t,n,s,r,a,o,l,c,h]=this.shots[this.index],d=Math.min(1,this.elapsed/s),u=.31*d*d*(3-2*d)+.69*d,g=Hn(r).lerp(Hn(a),u),m=Hn(o).lerp(Hn(l),u),y=e.camera.aspect,f=y<1?Math.min(1.68,1/y):1;if(n==="aerial"){let x=Math.atan2(r[0],-r[1]),w=Math.atan2(a[0],-a[1]),M=Zu(x,w,u),S=284*Math.max(1,1.01/y);g.x=Math.sin(M)*S,g.z=Math.cos(M)*S,g.y+=(S-284)*.49}let p=Zu(c,h,u);if(n!=="aerial"&&(p=360/Math.PI*Math.atan(Math.tan(p*Math.PI/360)*f)),e.apply(e.aim({eye:g,target:m,fov:p})),!e.reduced){let x=1-Math.min(1,(s-this.elapsed)/.38)+(1-Math.min(1,this.elapsed/.38));document.getElementById("flash").style.opacity=this.index===0&&this.elapsed<.5?0:Math.min(1,x)}}update(e){!this.nav.tour||this.nav.held||(this.elapsed+=e,this.elapsed>=this.shots[this.index][2]?this.show(this.index+1):this.shot())}stop(e=!0){let t=this.nav;t.tour=!1,t.held=!1,document.getElementById("flash").style.opacity=0,e?t.go(t.id):(t.change(),t.draw())}};var Ju={down:"M5 9l7 7 7-7",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function Wi(i){let e=Ju[i]||Ju.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function $u(i=document){for(let e of i.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",Wi(e.dataset.icon))}function Ku(i,e){i?.querySelector(".ico")&&(i.querySelector(".ico").outerHTML=Wi(e))}var Pe=i=>document.getElementById(i),Jv=i=>document.querySelector(i),gc=i=>[...document.querySelectorAll(i)],si=kn.clamp,Jt=(i,e=2600)=>{Pe("notice").textContent=i,Pe("notice").classList.add("on"),clearTimeout(Jt.timer),Jt.timer=setTimeout(()=>Pe("notice").classList.remove("on"),e)},Ro=i=>{Pe("loadbar").style.transform="scaleX("+Math.max(.03,i)+")",Pe("loadText").textContent=i<.39?"\u6B63\u5728\u8F7D\u5165\u7403\u573A":i<.64?"\u6B63\u5728\u642D\u5EFA\u770B\u53F0":i<.91?"\u6B63\u5728\u94FA\u8BBE\u8349\u76AE\u548C\u6750\u8D28":"\u6B63\u5728\u70B9\u4EAE\u7403\u573A"},Xn=()=>{Pe("seatHover").hidden=!0,Pe("screen").classList.remove("seat")},$v=async i=>{try{return await navigator.clipboard.writeText(i),!0}catch{let e=document.createElement("textarea");e.value=i,e.style.cssText="position:fixed;left:-10000px;opacity:.01",document.body.append(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return e.remove(),t}},Io=i=>bi(i.id)+" \u533A \xB7 "+i.row+" \u6392 \xB7 "+i.no+(i.flags&8?" \u53F7\u8F6E\u6905\u4F4D":i.flags&16?" \u53F7\u966A\u540C\u5EA7":" \u5EA7"),Es=()=>Pe("tips").classList.add("faded"),ri=(i,e,t)=>'<button data-act="'+i+'">'+(t?Wi(t):"")+e+"</button>",Kv='<p>\u62D6\u52A8\u753B\u9762\u73AF\u987E\uFF0C\u7528\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u70B9\u4E00\u628A\u5EA7\u6905\u5C31\u80FD\u5165\u5EA7\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5F00\u300C\u9009\u5EA7\u300D\u4ECE\u5206\u533A\u56FE\u8FDB\u5165\u3002</p><p>\u300C\u6C89\u6D78\u770B\u53F0\u300D\u4F1A\u6536\u8D77\u754C\u9762\uFF0C\u4FDD\u7559\u6362\u5EA7\u548C\u7AD9\u7ACB\u6309\u94AE\u3002\u9E1F\u77B0\u65F6\u53EF\u8F6C\u52A8\u7403\u573A\uFF0C\u53F3\u952E\u62D6\u52A8\u6216\u53CC\u6307\u5E73\u79FB\uFF0C\u9690\u85CF\u5C4B\u9876\u540E\u53EF\u76F4\u63A5\u70B9\u9009\u770B\u53F0\u3002</p><details><summary>\u952E\u76D8\u63A7\u5236</summary><ul><li>\u65B9\u5411\u952E\u73AF\u987E\uFF0C\u6309 \uFF0B \u6216 \uFF0D \u7F29\u653E</li><li>\u5165\u5EA7\u540E\u7528 A / D \u5DE6\u53F3\u6362\u5EA7\uFF0CW / S \u524D\u540E\u6362\u6392\uFF0C\u7A7A\u683C\u7AD9\u7ACB\u6216\u5750\u4E0B</li><li>R \u56DE\u6B63\uFF0CH \u9690\u85CF\u754C\u9762\uFF0CF \u5168\u5C4F\uFF0CEsc \u8FD4\u56DE</li><li>\u6309 1\u30012\u30013 \u5207\u6362\u65E5\u5149\u3001\u9EC4\u660F\u548C\u591C\u573A\uFF0C4 \u662F\u6668\u5149\uFF0C5 \u662F\u9634\u5929</li></ul></details><details><summary>\u573A\u8FB9 LED \u4E0E\u8F6E\u64AD</summary><p>\u897F\u770B\u53F0\u8F6C\u64AD\u89C6\u7EBF\u53EF\u770B\u5230\u53CC\u6392\u5927\u5C4F\u62FC\u63A5\u3002\u4E5F\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u6682\u505C\u3001\u5207\u6362\u5E7F\u544A\u6216\u5355\u72EC\u67E5\u770B\u4E24\u6392\u5C4F\u5E55\u3002\u4E1C\u4FA7\u697C\u68AF\u7ACB\u9762\u548C\u770B\u53F0\u73AF\u5E26\u4E5F\u4F1A\u8054\u52A8\u3002\u89D2\u90E8\u5927\u5C4F\u8F6E\u64AD\u672C\u6A21\u578B\u7684\u56DB\u8DEF\u865A\u62DF\u673A\u4F4D\uFF0C\u753B\u9762\u8BBE\u7F6E\u91CC\u53EF\u4EE5\u5355\u72EC\u5173\u95ED\u3002</p><p>\u6839\u636E <a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-bournemouth-match-gallery-pl-23-aug-63923072">\u4F2F\u6069\u8305\u65AF\u6BD4\u8D5B\u76F8\u518C</a>\u3001<a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-6-dec-63900622">\u6851\u5FB7\u5170\u6BD4\u8D5B\u76F8\u518C</a>\u3001\u4FF1\u4E50\u90E8\u7684 LED \u516C\u544A\u53CA\u5408\u4F5C\u65B9\u540D\u5F55\u91CD\u5236\u3002\u6BCF\u573A\u7684\u6295\u653E\u54C1\u724C\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u52A8\u6001\u56FE\u5F62\u5747\u4F1A\u53D8\u5316\u3002\u672C\u7248\u4E3A\u72EC\u7ACB\u6A21\u62DF\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u6BD4\u8D5B\u5F55\u50CF\u3002</p><p>\u6839\u636E\u6BD4\u8D5B\u56FE\u96C6\u91CD\u5EFA\u4E86 Etihad\u3001Betway \u548C etisalat and \u7684\u4E3B\u8981\u914D\u8272\u3002\u53E6\u6839\u636E\u4FF1\u4E50\u90E8\u516C\u544A\u52A0\u5165 BYD\u3001AUX \u548C Lucozade\u3002\u5176\u4F59\u7EC4\u5408\u53C2\u8003\u66FC\u57CE\u7684\u5408\u4F5C\u65B9\u548C\u4E3B\u573A\u6807\u8BC6\u8BBE\u8BA1\u3002</p><p>\u5728\u753B\u9762\u8BBE\u7F6E\u4E2D\u70B9\u51FB\u54C1\u724C\u540D\u53EF\u76F4\u63A5\u5207\u6362\uFF0C\u6682\u505C\u540E\u8FD8\u80FD\u5355\u72EC\u6B23\u8D4F\u6BCF\u5757\u5C4F\u5E55\u3002</p></details><details><summary>\u6A21\u578B\u8BF4\u660E</summary><p>\u72EC\u7ACB\u5236\u4F5C\u7684\u7403\u8FF7\u4E09\u7EF4\u5BFC\u89C8\uFF0C\u53C2\u7167 2026/27 \u8D5B\u5B63\u7684\u7403\u573A\u5E03\u5C40\u3002\u6A21\u578B\u6309\u82F1\u8D85\u516C\u5E03\u7684 61,038 \u4E2A\u89C2\u8D5B\u4F4D\u7F6E\u642D\u5EFA\uFF0C\u542B\u6A21\u62DF\u8F6E\u6905\u4F4D\u548C\u966A\u540C\u5EA7\u3002\u65E0\u969C\u788D\u5165\u53E3\u53EF\u5207\u6362\u81F3 233 \u533A\u3001240 \u533A\u7B49\u5E73\u53F0\u3002\u90E8\u5206\u7ED3\u6784\u3001\u5EA7\u4F4D\u5206\u5E03\u548C\u6750\u8D28\u6839\u636E\u516C\u5F00\u8D44\u6599\u4F30\u7B97\u3002\u5206\u533A\u53EF\u7528\u4E8E\u6BD4\u8F83\u89C6\u7EBF\uFF0C\u5177\u4F53\u8D2D\u7968\u8BF7\u4EE5\u4FF1\u4E50\u90E8\u4E3A\u51C6\u3002</p><p>\u5728\u5EA7\u6905\u8FD1\u666F\u3001\u5305\u53A2\u5EA7\u6905\u8FD9\u4E24\u4E2A\u673A\u4F4D\uFF0C\u53F3\u4E0B\u89D2\u53EF\u4EE5\u653E\u4E0B\u548C\u6536\u8D77\u5EA7\u57AB\u3002\u5305\u53A2\u5EA7\u6905\u9020\u578B\u53C2\u8003 <a href="https://evertaut.co.uk/case-studies-details/manchester-city-football-club/" rel="noopener" target="_blank">\u66FC\u57CE\u9AD8\u80CC\u5EA7\u6905\u6848\u4F8B</a>\uFF0C\u5177\u4F53\u6392\u5E03\u4E3A\u4F30\u7B97\u3002</p><p>\u4E09\u7EF4\u8349\u53F6\u4F1A\u968F\u89C6\u8DDD\u5206\u5C42\u52A0\u8F7D\uFF0C\u8FDC\u5904\u7528\u8349\u76AE\u6750\u8D28\u4FDD\u7559\u4FEE\u526A\u6761\u7EB9\u3002\u5149\u7EBF\u4E3A\u6A21\u62DF\u6548\u679C\u3002\u5207\u6362\u81F3\u9AD8\u6E05\u6A21\u5F0F\u53EF\u4EE5\u52A0\u8F7D\u9AD8\u5206\u8FA8\u7387\u7EC6\u8282\u3002</p></details><details><summary>\u8D44\u6599\u6765\u6E90\u4E0E\u7F72\u540D</summary><ul>'+[["\u82F1\u8D85\u573A\u9986\u5BB9\u91CF","https://www.premierleague.com/en/news/4725666"],["\u65E0\u969C\u788D\u89C2\u8D5B\u6307\u5357","https://www.mancity.com/meta/media/qjpefmyj/etihad-access-statement-2627.pdf#page=21"],["\u5C4F\u5E55\u8BBE\u5907","https://www.unilumin.com/news/company-news/unilumin-joins-manchester-citys-asia-pre-season-tour-led-solutions-light-up-hong-kongs-kai-tak-sports-park.html"],["\u66FC\u57CE\u5B98\u65B9\u770B\u53F0\u56FE","https://www.mancity.com/meta/media/yevl4oh1/new-desktop-gold-price-map-2627.pdf"],["\u5317\u770B\u53F0\u7167\u7247","https://www.mancity.com/news/mens/north-stand-expansion-test-event-pass-man-city-63914903"],["\u573A\u8FB9\u53CC\u6392\u5C4F","https://www.mancity.com/news/club/manchester-city-has-today-announced-the-renewal-of-its-global-partnership-with-unilumin-63799261"],["\u4E1C\u770B\u53F0\u53F0\u9636\u5C4F","https://www.mancity.com/news/club/stair-media-partnership-man-city-63863540"],["\u66FC\u57CE\u5408\u4F5C\u540D\u5355","https://www.mancity.com/club/partners"],["\u4FF1\u4E50\u90E8\u5E74\u62A5","https://www.mancity.com/meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=61"],["\u66FC\u57CE\u5B98\u65B9\u961F\u5FBD","https://www.mancity.com/dist/images/logos/crest.svg"],["Arup \u7403\u573A\u7ED3\u6784\u8D44\u6599","https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2003-issue-1.pdf#page=27"],["Populous \u5317\u770B\u53F0\u6269\u5EFA","https://populous.com/showcases/etihad-stadium-expansion"],["\u73AF\u5883\u7F72\u6FC0\u5149\u96F7\u8FBE\u8D44\u6599","https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme-licence-info"],["Poly Haven \u5929\u7A7A\u548C\u6750\u8D28 \xB7 CC0","https://polyhaven.com/"],["ambientCG \u8349\u76AE\u5FAE\u8868\u9762 \xB7 CC0","https://ambientcg.com/view?id=Grass001"]].map(([i,e])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+e+'">'+i+"</a></li>").join("")+'</ul><p class="small">Contains Ordnance Survey data \xA9 Crown copyright and database right 2026.<br>\xA9 Environment Agency copyright and/or database right 2022. All rights reserved. <a target="_blank" rel="noopener" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a></p><p class="small">\u6807\u8BC6\u548C\u5546\u6807\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\u3002\u672C\u4F5C\u54C1\u672A\u83B7\u4FF1\u4E50\u90E8\u5B98\u65B9\u80CC\u4E66\u3002\u6A21\u578B\u4F7F\u7528 Blender \u548C Three.js \u5236\u4F5C\u3002</p></details><details><summary>\u6570\u636E\u4E0E\u5F00\u6E90\u8BB8\u53EF</summary><pre id="terms"></pre></details>',jv=[["\u770B\u53F0",["home","broadcast","northbox","southdeck","accessible","detail","clubSeat","east","gallery"]],["\u573A\u8FB9",["bench","seats","headrest","corner","pitch","goal","post","grass","flag","net","knot","press"]],["\u96A7\u9053\u4FF1\u4E50\u90E8",["mouth","walkout","lineup","stairwell","lounge","tunnelGlass"]],["\u52A8\u6001\u5E7F\u544A",["led","ledTV","ledSteps","pixel","tv"]],["\u5EFA\u7B51",["aerial","overhead","cables","entry","spiral","pedestrian","ramp"]],["\u5317\u4FA7\u5E7F\u573A",["northair","square","northwalk","canopywalk","store","cladding","plazaview"]]],Qv=["low","auto","high"],vc=["day","gold","night","dawn","cloud"],ex=["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"],tx=()=>new URLSearchParams(location.hash.slice(1)),xc=i=>Math.round(i*1e4)/1e4,ju=(i,e)=>{i.classList.toggle("active",e),i.setAttribute("aria-pressed",String(e))},nx=()=>ni?"":["localhost","127.0.0.1","[::1]"].includes(location.hostname)?"https://fengyankai509-maker.github.io/etihad-stadium-3d/":location.href.split("#")[0].split("?")[0];async function ix(){$u();let i=Pe("screen");Pe("retry").onclick=()=>location.reload();let e=I=>{Pe("loading").style.opacity="1",Pe("loading").hidden=!1,Pe("loadText").textContent=I,Pe("retry").hidden=!1,Pe("loading").querySelector(".rule").hidden=!0};if(i.addEventListener("webglcontextlost",I=>{I.preventDefault(),e("\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u5E76\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F\u3002")}),!i.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})){e("\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge\uFF0C\u5E76\u6253\u5F00\u56FE\u5F62\u52A0\u901F\u3002");return}Ro(.13),await Vi();let t=await Nu(Ro);await Vi();let n=await qu(i,t,Ro),s,r,a="",o=null,l=!0,c=!1,h=0,d=0,u=null,g=null,m=mc(t),y=new Eo(t,I=>F(I)),f=Pe("panel"),p=Pe("panelBody"),x=new Set,w=(I=!1)=>{document.body.classList.toggle("clean",I||c),document.body.classList.toggle("seated",c),Pe("seatBar").hidden=!c,Xn()},M=0;n.boards.onchange=(I,se)=>{let ie=Pe("programme");ie&&document.activeElement!==ie&&(ie.value=se);let Ie=Pe("cue");Ie&&(Ie.style.backgroundColor=n.boards.entries[se].bg,Ie.textContent=String(se+1).padStart(2,"0"))};let S=!1;function b(){let I=t.spots[s.id]?.seat;return Array.isArray(I)&&!s.tour?t.lookup.get(I[0]*1e4+I[1]*100+I[2]):null}function v(){let I=s.seat?s.standing?null:s.seat:S?b():null;return I&&!(I.flags&8)?I.index:-1}function _(){l=!0,clearTimeout(M),h||(h=requestAnimationFrame(P))}function P(I){h=0;let se=Math.min(.095,Math.max(0,(I-(d||I))*.001));if(d=I,!!s){if(x.size&&!a){let ie=+x.has("ArrowRight")-x.has("ArrowLeft"),Ie=+x.has("ArrowUp")-x.has("ArrowDown");(ie||Ie)&&s.rotate(-ie*se*330,Ie*se*320)}if(s.tour&&r&&r.update(se),(s.tween||l||s.tour&&!s.held)&&(s.update(I),n.boards.advance(I),n.uniforms.clockTime.value=I*.001,n.seating.pose(v(),Math.max(.012,se),s.reduced),n.inMotion=!!s.tween||n.seating.needsPose,n.draw(),l=!1),s.tween||s.tour&&!s.held||x.size||n.seating.needsPose)_();else{d=0;let ie=n.camera.position;if(n.boards.active&&!document.hidden&&!s.held&&Math.abs(ie.x)<95&&Math.abs(ie.z)<128&&ie.y<87){let Ie=n.quality==="low"?12:n.compact?18:30;M=setTimeout(_,Math.max(2,1e3/Ie-(performance.now()-I)-7))}}}}function E(){if(!s)return;let I=s.seat,se=s.id,[ie,Ie]=gr[se]||["\u4F0A\u8482\u54C8\u5FB7\u7403\u573A","\u81EA\u7531\u89C6\u89D2"],We=!!I,je=I?.id??{northbox:236,southdeck:115,home:126,detail:6,clubSeat:126,bench:26,goal:16,walkout:26,corner:11}[se];if(I){let Qe=t.parts.get(I.id);ie=mr[Qe.zone],Ie=Io(I),o=I,Pe("seatLabel").textContent=Io(I)}Pe("location").textContent=ie,Pe("locRow").textContent=Ie,Pe("locTag").textContent=We?wo[t.parts.get(I.id).layer]+" \xB7 "+(s.standing?"\u7AD9\u7ACB":"\u5C31\u5EA7"):s.tour?"\u7403\u573A\u5BFC\u89C8":"\u5F53\u524D\u89C6\u89D2",Pe("miniMap").innerHTML=m(je,!0);for(let Qe of gc("#nav button")){let Nt=s.tour?"tour":s.mode==="orbit"?"aerial":We?"map":se==="home"?"home":"views";ju(Qe,(Qe.dataset.act||Qe.dataset.panel)===(a||Nt))}for(let Qe of gc("[data-time]"))ju(Qe,Qe.dataset.time===n.timeOfDay);Pe("seatActions").hidden=!We||s.tour||!!a,Pe("tourActions").hidden=!s.tour||!!a,Pe("fold").hidden=!b()||!!a||We,Pe("fold").querySelector("span").textContent=S?"\u6536\u8D77\u5EA7\u57AB":"\u653E\u4E0B\u5EA7\u57AB",Pe("fold").setAttribute("aria-pressed",String(S)),Pe("roof").hidden=s.mode!=="orbit"||s.tour||!!a,Pe("roof").querySelector("span").textContent=n.roof?"\u9690\u85CF\u5C4B\u9876":"\u663E\u793A\u5C4B\u9876";for(let Qe of gc('[data-act="stand"] span'))Qe.textContent=s.standing?"\u5750\u4E0B":"\u7AD9\u7ACB";document.body.classList.toggle("viewing",s.tour),Ku(Jv('[data-act="hold"]'),s.held?"play":"pause"),(We||s.tour||a)&&Es(),Xn()}s=new So(n,E,_),r=new Co(s,(I,se)=>{Pe("chapter").textContent=bi(I+1,2)+"\u3000"+se});function R(){a&&(f.hidden=!0,Pe("dimmer").hidden=!0,a="",p.replaceChildren(),g?.isConnected&&g.focus({preventScroll:!0}),g=null,E(),_())}function F(I,se=!1){R(),s.stop(),s.sit(I,se)}function L(){c&&(c=!1,w(!1),E())}function B(I){S=!1,R(),L(),t.spots[I]&&(s.base.set(0,13,0),s.go(I))}function G(I){vc.includes(I)&&(I!==n.timeOfDay&&n.setTime(I),E(),_())}function Y(){Xn(),x.clear(),s.pointers.clear()}function W(){if(R(),c){L();return}s.stop();let I=s.seat||o||t.lookup.get(126*1e4+700+10);if(!I){let se=[...t.parts.get(126).rows.values()][5];I=se[Math.floor(se.length*.5)]}c=!0,w(),F(I),E()}function q(I){if(!s.seat)return;let se={left:[-1,0],right:[1,0],forward:[0,-1],back:[0,1]};s.changePlace(...se[I])||Jt("\u5DF2\u5230\u672C\u533A\u8FB9\u7F18\uFF0C\u53EF\u7528\u5EA7\u4F4D\u56FE\u5207\u6362\u5206\u533A")}function V(I,se,ie){return'<div class="switcher">'+I.map(([Ie,We,je])=>"<button "+ie+'="'+Ie+'" class="'+(Ie===se?"active":"")+'">'+(je?Wi(je):"")+We+"</button>").join("")+"</div>"}let Z=(I,se,ie)=>'<div class="simple">'+I+'<button data-toggle="'+se+'" role="switch" aria-checked="'+ie+'" class="'+(ie?"active":"")+'">'+(ie?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED")+"</button></div>";function ce(){let I=n.quality,se='<div class="cleanline"><h3>\u6E32\u67D3\u753B\u8D28</h3></div>'+V([["low","\u6D41\u7545"],["auto","\u81EA\u52A8"],["high","\u8D85\u6E05"]],I,"data-quality")+'<p class="small">'+(I==="high"?n.enhanced?"\u5DF2\u8F7D\u5165 4K \u6750\u8D28\u4E0E\u7CBE\u7EC6\u9634\u5F71":"\u6B63\u5728\u8F7D\u5165 4K \u8868\u9762\u7EC6\u8282\u2026":I==="low"?"\u51CF\u5C11\u8FDC\u5904\u7EC6\u8282\u548C\u6E32\u67D3\u5F00\u9500\uFF0C\u4FDD\u7559\u7ACB\u4F53\u8349\u53F6\u3002":"\u6839\u636E\u8BBE\u5907\u5206\u8FA8\u7387\u9009\u62E9\u753B\u8D28\u3002\u8D85\u6E05\u6A21\u5F0F\u4F1A\u52A0\u8F7D\u989D\u5916\u7684 4K \u6750\u8D28\u3002")+'</p><div class="line"></div><div class="lightRange"><label for="compensate">\u66DD\u5149\u8865\u507F</label><output id="evReadout">'+n.uniforms.exposure.value.toFixed(1)+' EV</output><input id="compensate" type="range" min="-1.4" max="1.4" step="0.1" value="'+n.uniforms.exposure.value+'"><button class="evReset" data-act="ev0">\u590D\u4F4D</button></div><div class="line"></div>'+Z("\u52A8\u6001\u5E7F\u544A\u5C4F","ads",n.boards.active)+'<div class="actRow adControl">'+ri("adBefore","\u4E0A\u4E00\u7EC4","prev")+'<div class="programPicker"><span id="cue" aria-hidden="true" style="background:'+n.boards.entries[n.boards.index].bg+'">'+String(n.boards.index+1).padStart(2,"0")+'</span><select aria-label="\u9009\u62E9\u8F6E\u64AD\u753B\u9762" id="programme">'+n.boards.entries.map((We,je)=>'<option value="'+je+'" '+(je===n.boards.index?"selected":"")+">"+We.title+({6:" \xB7 \u91D1",12:" \xB7 \u6D45\u84DD",15:" \xB7 \u961F\u5FBD"}[je]||"")+"</option>").join("")+"</select>"+Wi("down")+"</div>"+ri("adNext","\u4E0B\u4E00\u7EC4","next")+"</div>"+V([["adAuto","\u81EA\u52A8"],["adSingle","\u5206\u6392"],["adDouble","\u62FC\u63A5"]],["adAuto","adSingle","adDouble"][n.boards.layoutMode.value],"data-act")+'<p class="small">\u70B9\u54C1\u724C\u540D\u5207\u6362\u753B\u9762\u3002\u8F6C\u64AD\u5E2D\u53EF\u770B\u53CC\u6392\u62FC\u63A5\uFF0C\u4F4E\u673A\u4F4D\u53EF\u770B\u5206\u6392\u5168\u56FE\u3002\u8F6E\u64AD\u4E3A\u6A21\u62DF\u7F16\u6392\u3002</p><div class="line"></div>'+Z("\u89D2\u5C4F \xB7 \u573A\u5185\u8F6C\u64AD","wall",n.wall.active)+Z("\u4E09\u7EF4\u8349\u53F6","turf",n.grass.active)+Z("\u955C\u5934\u4E0E\u63A5\u89E6\u9634\u5F71","film",n.lens.active)+(n.lens.hdr?Z("\u706F\u5149\u8F89\u5149","halo",n.lens.halo):"")+Z("\u5FAE\u8DDD\u666F\u6DF1","dof",n.lens.bokeh)+Z("\u7A7A\u6C14\u900F\u5149","haze",n.lens.haze)+(s.mode==="orbit"?Z("\u5C4B\u9876\u7ED3\u6784","roof",n.roof):"")+'<div class="line"></div><div class="actRow">'+ri("capture","\u62CD\u7167","camera")+ri("share","\u5206\u4EAB","share")+ri("help","\u5E2E\u52A9","info")+'</div><div class="actRow">'+ri("hide","\u9690\u85CF\u754C\u9762","hide")+ri("full","\u5168\u5C4F","full")+"</div>",ie=p.scrollTop;p.innerHTML=se,p.scrollTop=ie;let Ie=Pe("programme");Ie.onchange=()=>{n.boards.select(+Ie.value),_()},Ie.onblur=()=>{Ie.value=n.boards.index}}function Me(){let I=new URLSearchParams,se=s.seat;return S&&b()&&I.set("fold","1"),I.set("v",s.id),I.set("l",n.timeOfDay),n.uniforms.exposure.value&&I.set("ev",n.uniforms.exposure.value),n.wall.active||I.set("tv","0"),I.set("led",n.boards.t.toFixed(2)),n.boards.active||I.set("pause","1"),n.boards.layoutMode.value&&I.set("bands",n.boards.layoutMode.value),se&&(I.set("s",[se.id,se.row,se.no].join(".")),s.standing&&I.set("up","1")),s.mode==="orbit"?(I.set("o",[s.radius,s.base.x,s.base.z].map(xc).join(",")),n.roof||I.set("roof","0")):se||I.set("p",s.eye.toArray().map(xc).join(",")),I.set("a",[s.az,s.tilt,s.fov].map(xc).join(",")),c&&I.set("seat","1"),nx()+"#"+I.toString().replaceAll("%2C",",")}function Le(){let I=tx();if(!I.has("v"))return;S=I.get("fold")==="1",n.uniforms.exposure.value=si(+I.get("ev")||0,-1.4,1.4),I.has("led")&&(n.wall.active=I.get("tv")!=="0",n.boards.active=I.get("pause")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,n.boards.t=si(+I.get("led")||0,0,136),n.boards.last=0,n.boards.paint(n.boards.t),n.boards.layoutMode.value=si(Math.round(+I.get("bands"))||0,0,2));let se=I.get("s")?.split(".").map(Number),ie=se?.length===3?t.lookup.get(se[0]*1e4+se[1]*100+se[2]):null;ie?(s.standing=I.get("up")==="1",s.sit(ie,!0),c=I.get("seat")==="1",w(c)):Object.hasOwn(t.spots,I.get("v"))&&s.go(I.get("v"),!0);function Ie(Nt){let U=I.get(Nt)?.split(",").map(Number);return U?.length===3&&U.every(Ft=>Number.isFinite(Ft)&&Math.abs(Ft)<2200)?U:null}let We=Ie("a"),je=Ie("o"),Qe=Ie("p");We&&(s.az=We[0],s.tilt=si(We[1],-1.57,1.565),s.fov=si(We[2],6,103)),s.mode==="orbit"&&je?(s.radius=si(je[0],60,1470),s.base.x=si(je[1],-125,125),s.base.z=si(je[2],-174,174),n.roof!==(I.get("roof")!=="0")&&n.setRoof(I.get("roof")!=="0")):!ie&&Qe&&Qe[1]>.018&&Qe[1]<330&&Math.abs(Qe[0])<501&&Math.abs(Qe[2])<501&&s.eye.fromArray(Qe),G(I.get("l")),E(),_()}function $(I){if(a===I){R();return}if(a||(g=document.activeElement),s.tour&&!s.held&&(s.held=!0),Y(),a=I,f.hidden=!1,Pe("dimmer").hidden=!1,f.classList.toggle("right",["settings","help","share","capture"].includes(I)),Pe("panelTitle").textContent={map:"\u9009\u62E9\u5EA7\u4F4D",views:"\u5207\u6362\u673A\u4F4D",settings:"\u753B\u9762\u8BBE\u7F6E",help:"\u6E38\u89C8\u6307\u5357",share:"\u5206\u4EAB\u5F53\u524D\u89C6\u89D2",capture:"\u62CD\u6444\u7403\u573A"}[I],p.replaceChildren(),I==="map"&&(!o&&s.id==="northbox"?y.id=236:!o&&s.id==="southdeck"&&(y.id=115),y.draw(s.seat||o)),I==="views"&&(p.innerHTML='<div class="rows">'+jv.map(([se,ie])=>"<h3>"+se+"</h3>"+ie.filter(Ie=>t.spots[Ie]&&gr[Ie]).map(Ie=>{let[We,je,Qe]=gr[Ie];return'<button class="row '+(s.id===Ie?"active":"")+'" data-spot="'+Ie+'">'+Wi(Qe)+"<div><strong>"+We+"</strong><span>"+je+"</span></div></button>"}).join("")).join("")+"</div>"),I==="settings"&&ce(),I==="help"&&(p.innerHTML=Kv,Pe("terms").textContent=Pe("acknowledgments")?.textContent||""),I==="share"){let se=Me(),ie=se.startsWith("http");p.innerHTML="<p>"+(ie?"\u590D\u5236\u94FE\u63A5\u540E\uFF0C\u5BF9\u65B9\u5C06\u4ECE\u5F53\u524D\u673A\u4F4D\u548C\u5149\u7167\u8FDB\u5165\u3002":"\u5C06\u8FD9\u4E00\u6BB5\u89C6\u89D2\u7801\u4E0E\u79BB\u7EBF\u7F51\u9875\u4E00\u8D77\u53D1\u9001\u3002\u5BF9\u65B9\u6253\u5F00\u540C\u4E00\u6587\u4EF6\u540E\uFF0C\u53EF\u5728\u6B64\u7C98\u8D34\u89C6\u89D2\u7801\u3002")+'</p><input readonly id="shareField" aria-label="\u5F53\u524D\u89C6\u89D2"><button class="primary" data-act="copy">\u590D\u5236'+(ie?"\u94FE\u63A5":"\u89C6\u89D2\u7801")+"</button>"+(ie?"":'<h3>\u6253\u5F00\u670B\u53CB\u7684\u89C6\u89D2</h3><input id="shareCode" aria-label="\u8F93\u5165\u89C6\u89D2\u7801"><div class="actRow">'+ri("openCode","\u6253\u5F00\u89C6\u89D2","eye")+"</div>"),Pe("shareField").value=se,Pe("shareField").onclick=()=>{Pe("shareField").select()}}p.scrollTop=0,E()}async function le(I){if(Qv.includes(I)&&!(n.quality===I&&I!=="high"))try{let se=n.setQuality(I);a==="settings"&&ce(),await se,n.quality===I&&Jt(I==="high"?"4K \u6750\u8D28\u5DF2\u8F7D\u5165":I==="low"?"\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u81EA\u52A8\u753B\u8D28")}catch{console.warn("High detail maps unavailable"),Jt("\u6709\u9AD8\u6E05\u6750\u8D28\u672A\u8F7D\u5165\uFF0C\u6B63\u5728\u4F7F\u7528\u57FA\u7840\u6750\u8D28\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{a==="settings"&&ce(),_()}}function be(I){I==="roof"?n.setRoof(!n.roof):I==="ads"?(n.boards.active=!n.boards.active,n.boards.last=0):I==="wall"?(n.wall.active=!n.wall.active,n.wall.key=""):I==="turf"?n.grass.active=!n.grass.active:I==="dof"?n.lens.bokeh=!n.lens.bokeh:I==="film"?n.lens.active=!n.lens.active:I==="halo"?n.lens.halo=!n.lens.halo:I==="haze"&&(n.lens.haze=!n.lens.haze),["film","haze","halo","dof"].includes(I)&&n.quality==="low"&&Jt("\u5207\u56DE\u81EA\u52A8\u6216\u8D85\u6E05\u753B\u8D28\u5373\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),["film","haze","halo","dof"].includes(I)&&n.compact&&n.quality==="auto"&&Jt("\u5728\u89E6\u5C4F\u8BBE\u5907\u4E0A\u9009\u62E9\u8D85\u6E05\u753B\u8D28\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),a==="settings"&&ce(),E(),_()}async function Re(){R(),s.tour&&(s.held=!0),E(),Jt("\u6B63\u5728\u751F\u6210\u65E0\u754C\u9762\u7167\u7247\u2026"),await Vi();let I=n.renderer,se=new Ge;I.getDrawingBufferSize(se);let ie=n.compact?2290:3840;ie=Math.min(ie,I.capabilities.maxTextureSize);let Ie=Math.min(3.6,ie/Math.max(i.clientWidth,i.clientHeight)),We=I.getPixelRatio(),je;try{Ie>We&&I.setPixelRatio(Ie),s.update(performance.now()),n.draw(),je=await new Promise(Ft=>i.toBlob(Ft,"image/jpeg",.96))}finally{I.setPixelRatio(We),n.size(),_()}if(!je){Jt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247");return}u&&URL.revokeObjectURL(u),u=URL.createObjectURL(je);let Nt="Etihad-"+(s.seat?"seat-"+[s.seat.id,s.seat.row,s.seat.no].join("-"):s.id)+"-"+n.timeOfDay+".jpg",U=document.createElement("a");U.href=u,U.download=Nt,n.compact?($("capture"),p.innerHTML='<img alt="\u5F53\u524D\u7403\u573A\u89C6\u89D2" class="preview"><div class="actRow">'+ri("download","\u4FDD\u5B58\u7167\u7247","camera")+'</div><p class="small">\u4E5F\u53EF\u4EE5\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C\u3002</p>',p.querySelector("img").src=u,p.querySelector("button").onclick=()=>U.click()):U.click(),Jt("\u5DF2\u62CD\u6444 "+(s.seat?Io(s.seat):gr[s.id]?.[0]||"\u7403\u573A"))}async function pe(){try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():(w(!0),Jt("\u5DF2\u9690\u85CF\u64CD\u4F5C\u680F\u3002\u70B9\u53F3\u4E0B\u89D2\u53EF\u6062\u590D\u3002"))}catch{w(!0),Jt("\u5DF2\u5207\u6362\u81F3\u65E0\u754C\u9762\u89C6\u56FE")}}function Ne(I){if(Es(),Xn(),I==="fold"&&b()){S=!S,E(),_();return}if(I==="close")return R();if(I==="ev0"){n.uniforms.exposure.value=0,ce(),_();return}if(I==="adBefore"||I==="adNext"){n.boards.change(I==="adNext"?1:-1),_();return}if(["adAuto","adSingle","adDouble"].includes(I)){n.boards.layoutMode.value=["adAuto","adSingle","adDouble"].indexOf(I),ce(),_();return}if(I==="help"||I==="share")return $(I);if(I==="mapSeat")return $("map");if(I==="copy")return $v(Pe("shareField").value).then(se=>{se?Jt("\u89C6\u89D2\u5DF2\u590D\u5236"):(Pe("shareField").select(),Jt("\u5DF2\u9009\u4E2D\u89C6\u89D2\uFF0C\u8BF7\u624B\u52A8\u590D\u5236"))});if(I==="openCode"){let se=Pe("shareCode").value.trim();if(!se.includes("#v=")||se.length>620){Jt("\u8BF7\u586B\u5165\u5B8C\u6574\u7684\u89C6\u89D2\u7801");return}let ie=se.slice(se.indexOf("#"));R(),ie===location.hash?Le():location.hash=ie;return}if(I==="capture")return Re().catch(()=>Jt("\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u6D41\u7545\u753B\u8D28"));if(I==="full")return R(),pe();if(I==="hide"){R(),L(),w(!document.body.classList.contains("clean"));return}if(I==="immerse")return W();if(I==="aerial"||I==="home")return B(I);if(I==="tour"){R(),L(),s.tour?r.stop():r.start();return}if(I==="hold"){s.held=!s.held,Pe("flash").style.opacity=0,E(),_();return}if(I==="prev"||I==="next"){r.show(r.index+(I==="prev"?-1:1)),Pe("flash").style.opacity=0;return}if(I==="in"||I==="out")return s.zoom(I==="in"?-.215:.215);if(I==="reset"){s.reset(),E();return}if(I==="roof")return be("roof");if(["left","right","forward","back"].includes(I))return q(I);if(I==="stand"&&s.seat){s.standing=!s.standing,s.sit(s.seat),E();return}}p.addEventListener("input",I=>{I.target.id==="compensate"&&(n.uniforms.exposure.value=+I.target.value,Pe("evReadout").textContent=(+I.target.value).toFixed(1)+" EV",_())}),document.addEventListener("click",I=>{let se=I.target.closest("button");if(!se)return;let ie=se.dataset;if(ie.act)return Ne(ie.act);if(ie.panel)return $(ie.panel);if(ie.time)return G(ie.time);if(ie.spot)return B(ie.spot);if(ie.quality)return le(ie.quality);if(ie.toggle)return be(ie.toggle)}),Pe("dimmer").onclick=R,i.oncontextmenu=I=>I.preventDefault();let ht=!1,Ae=null,rt=0,$e=s.pointers;function Ye(){let[I,se]=[...$e.values()];return{x:(I.x+se.x)/2,y:(I.y+se.y)/2,d:Math.max(1,Math.hypot(I.x-se.x,I.y-se.y))}}function Et(I,se){if(c||s.tour||document.body.classList.contains("clean")||s.tween||a)return;let ie=s.pick(I,se);if(!ie)return Xn();let Ie=Pe("seatHover");if(ie.b<55||ie.a<72||ie.a>innerWidth-72)return Xn();Ie.hidden=!1,Ie.style.left=ie.a+"px",Ie.style.top=ie.b-18+"px",Ie.firstElementChild.textContent=Io(ie.p),i.classList.add("seat")}i.addEventListener("pointerdown",I=>{I.button!==0&&I.button!==2||(i.focus({preventScroll:!0}),i.setPointerCapture(I.pointerId),$e.size?ht=!0:(ht=!1,Ae={x:I.clientX,y:I.clientY,t:performance.now()}),Xn(),$e.set(I.pointerId,{x:I.clientX,y:I.clientY}))}),i.addEventListener("pointermove",I=>{let se=I.clientX,ie=I.clientY,Ie=$e.get(I.pointerId);if(!Ie){I.pointerType==="mouse"&&performance.now()-rt>48&&(rt=performance.now(),Et(se,ie));return}Ae&&Math.hypot(Ae.x-se,Ae.y-ie)>4.5&&(ht=!0);let We=$e.size===2,je=We?Ye():null;if($e.set(I.pointerId,{x:se,y:ie}),!!ht)if(Es(),We){let Qe=Ye();s.mode==="orbit"&&s.pan(Qe.x-je.x,Qe.y-je.y),s.zoom(Math.log(je.d/Qe.d))}else $e.size===1&&(I.buttons&2||I.shiftKey?s.pan(se-Ie.x,ie-Ie.y):s.rotate(se-Ie.x,ie-Ie.y))}),i.addEventListener("pointerup",I=>{let se=Ae&&!ht&&$e.size===1&&performance.now()-Ae.t<520&&I.button===0;if($e.delete(I.pointerId),$e.size||(Ae=null),se&&!c&&!s.tour&&!s.tween){let ie=s.pick(I.clientX,I.clientY);ie&&ie.p!==s.seat&&F(ie.p)}}),i.addEventListener("pointercancel",Y),i.addEventListener("pointerleave",Xn),i.addEventListener("wheel",I=>{I.preventDefault(),Es(),Xn(),s.zoom(si(I.deltaY*(I.deltaMode===1?.03:I.ctrlKey?.011:.00119),-.39,.39))},{passive:!1}),addEventListener("keydown",I=>{if(I.key==="Escape"){a?R():c?L():document.body.classList.contains("clean")?w(!1):s.tour?r.stop():s.go("home");return}if(a||I.ctrlKey||I.altKey||I.metaKey||I.target.matches("input,select,textarea"))return;if(ex.includes(I.key)){I.preventDefault(),x.add(I.key),Es(),Xn(),_();return}if(I.key===" "&&I.target.matches("button:focus-visible"))return;let se=I.key.toLowerCase(),ie={r:"reset",h:"hide",f:"full","+":"in","=":"in","-":"out",a:"left",d:"right",s:"back",w:"forward"," ":"stand"}[se];ie?(I.preventDefault(),(!I.repeat||["in","out"].includes(ie))&&Ne(ie)):vc[+se-1]&&G(vc[+se-1])}),addEventListener("keyup",I=>x.delete(I.key)),addEventListener("blur",Y),addEventListener("hashchange",()=>{R(),L(),s.stop(),Le()}),addEventListener("resize",()=>{n.size(),s.mode==="orbit"&&!s.tween&&(s.radius=Math.max(s.radius,213/n.camera.aspect)),E(),_()}),document.addEventListener("visibilitychange",()=>{Y(),d=0,n.boards.last=0,clearTimeout(M),document.hidden||_()}),Le(),E(),s.update(performance.now()),n.draw(),Ro(1),await Vi(),document.body.dataset.ready="yes",Pe("loading").style.opacity=0,setTimeout(()=>Pe("loading").hidden=!0,375),setTimeout(Es,7200),_(),globalThis.STADIUM_CHECK&&globalThis.STADIUM_CHECK({w:n,nav:s,tour:r,plan:y,positionURL:Me,restore:Le,travel:B,draw:_,refresh:E,enterSeat:F})}ix().catch(i=>{document.body.dataset.ready="error",Pe("loading").hidden=!1,Pe("loading").style.opacity="1",Pe("loadText").textContent="\u7403\u573A\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u6216\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",Pe("retry").hidden=!1,console.error(i?.stack||i?.message||"Loading interrupted")});})();
