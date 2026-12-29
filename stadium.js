(()=>{var Ze={"breaks-log.jpg":"3da11a66334c","sky-log.jpg":"99c3e6c12dd1","gold-log.jpg":"4da3dd65170e","overcast-log.jpg":"e712bc2cffe4","perimeter.png":"fb823c644b6b","fieldlight.png":"7eda1eb4c95a","flood.png":"88bf30854e36","atlas.png":"7a8dab542b56","pitch.jpg":"c46bad5faa41","badge.png":"3b63790bc4f5","paving.jpg":"3bde80423f61","fibres.jpg":"45b2464de529","brick.jpg":"f0f8aa1c378e","stone.jpg":"3e080933e023","stoneN.jpg":"01101f23c2ad","steel.jpg":"fb76b4907e6c","steelN.jpg":"193f2d0927b7","wall.jpg":"af0f04590772","wallN.jpg":"0b34182f74ea","turf.jpg":"9552b5832d19","turfN.jpg":"5ec030a10e70","manchester.jpg":"3d2959dc5f31","premier.png":"d3e63a0835b9","fixture.png":"99f1de2ef0e9","apron.png":"86be10b5b3d2","match.jpg":"05ed1cdf25ba","europe.png":"c8ee37496a32","oak.jpg":"46f939c25de0","touchline.png":"1c62650584ef","frontage.png":"5ac3a17c3024","hide.jpg":"00b820f657a7","stairs.png":"c99d1ff3419a","pennant.png":"0e17cb05cf0b","foliage.webp":"0668a050c6e7","woodland.jpg":"8e6cd68dabaa","vantage.webp":"454b1ba49962","hd/hide.jpg":"6383920b43d9","hd/oak.jpg":"e129d1f75d5b","hd/steel.jpg":"cfcecef446ce","hd/steelN.jpg":"281025b62c19","hd/stone.jpg":"42f69604dd5c","hd/stoneN.jpg":"2f101686cc7b","hd/turf.jpg":"94eba8512691","hd/turfN.jpg":"bd483ededddc","hd/wall.jpg":"6ec90373d102","hd/wallN.jpg":"8a1d6c7e29aa","s-manchester.jpg":"793c61cdd9e6","s-breaks-log.jpg":"ce1be1deb08a","s-sky-log.jpg":"257a8d852ce0","s-gold-log.jpg":"739e966ac876","s-overcast-log.jpg":"ef166d10f34a","s-pitch.jpg":"4a874012f5cd","s-perimeter.png":"74870fe7b09e","s-atlas.png":"92e110af2521","s-frontage.png":"301bd2cd8be9","s-pennant.png":"3f90afdc33e2","s-stairs.png":"7b5e9aaddce8","s-touchline.png":"3982c9733edd","s-foliage.webp":"f93093ee71c3","s-premier.png":"5f5f7c394c7a","s-fixture.png":"79f765012e4c","s-apron.png":"5bd623bf6d67","s-europe.png":"97d74c773a35","s-match.jpg":"a00e9473410f","s-fieldlight.png":"1768774209bb","etihad.stad":"18747dccadda"};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var su=0,jl=1,ru=2;var yr=1,au=2,As=3,Sn=0,qt=1,it=2,Wn=0,Es=1,_r=2,Jl=3,$l=4,ou=5;var qn=100,lu=101,cu=102,hu=103,uu=104,du=200,fu=201,pu=202,mu=203,Kl=204,Ql=205,gu=206,vu=207,xu=208,yu=209,_u=210,bu=211,Mu=212,wu=213,Su=214,ba=0,Ma=1,wa=2,gs=3,Sa=4,Ta=5,Aa=6,Ea=7,ec=0,Tu=1,Au=2,Yi=0,tc=1,ic=2,nc=3,sc=4,rc=5,ac=6,oc=7;var lc=300,cn=301,Tn=302,br=303,Mr=304,vs=1e3,Gi=1001,Ca=1002,Xe=1003,Za=1004;var cc=1005;var pt=1006,Eu=1007;var ni=1008;var zt=1009,hc=1010,uc=1011,Cs=1012,ja=1013,Ct=1014,si=1015,Xt=1016,Ja=1017,$a=1018,Xn=1020,dc=35902,fc=35899,pc=1021,mc=1022,ri=1023,Wi=1026,Zi=1027,Rs=1028,Ka=1029,An=1030,Qa=1031;var eo=1033,wr=33776,Sr=33777,Tr=33778,Ar=33779,to=35840,io=35841,no=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Er=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,vo=37813,xo=37814,yo=37815,_o=37816,bo=37817,Mo=37818,wo=37819,So=37820,To=37821,Ao=36492,Eo=36494,Co=36495,Ro=36283,Io=36284,Cr=36285,Po=36286;var nr=2300,Ra=2301,xa=2302,Hl=2303,Wl=2400,ql=2401,Xl=2402;var Cu=3200;var gc=0,Ru=1,hn="",mi="srgb",sr="srgb-linear",rr="linear",ft="srgb";var ya=7680;var Iu=519,Pu=512,Du=513,Lu=514,vc=515,Nu=516,Uu=517,xc=518,yc=519,Fu=35044,ai=35048;var _c="300 es",bi=2e3,ar=2001;function Nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uf.Float16Array=Float16Array);function Ff(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ou(){let n=xs("canvas");return n.style.display="block",n}var Ih={},ys=null;function bc(...n){let e="THREE."+n.shift();ys?ys("log",e,...n):console.log(e,...n)}function zu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=zu(n);let e="THREE."+n.shift();if(ys)ys("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=zu(n);let e="THREE."+n.shift();if(ys)ys("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){let e=n.join(" ");e in Ih||(Ih[e]=!0,Be(...n))}function ku(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bu={[ba]:ba,[wa]:Aa,[Sa]:Sa,[gs]:Ta,[Ma]:Ma,[Aa]:wa,[Ea]:Ea,[Ta]:gs},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,tr=Math.PI/180,_s=180/Math.PI;function Is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Mc(n,e){return(n%e+e)%e}function Of(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zf(n,e,t){return n!==e?(t-n)/(e-n):0}function ir(n,e,t){return(1-t)*n+t*e}function kf(n,e,t,i){return ir(n,e,1-Math.exp(-t*i))}function Bf(n,e=1){return e-Math.abs(Mc(n,e*2)-e)}function Vf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wf(n,e){return n+Math.random()*(e-n)}function qf(n){return n*(.5-Math.random())}function Xf(n){n!==void 0&&(Ph=n);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yf(n){return n*tr}function Zf(n){return n*_s}function jf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Jf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Rr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $f(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),m=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*v,c*m,o*l);break;case"YXY":n.set(c*m,o*u,c*v,o*l);break;case"ZYZ":n.set(c*v,c*m,o*u,o*l);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Si={DEG2RAD:tr,RAD2DEG:_s,generateUUID:Is,clamp:st,euclideanModulo:Mc,mapLinear:Of,inverseLerp:zf,lerp:ir,damp:kf,pingpong:Bf,smoothstep:Vf,smootherstep:Gf,randInt:Hf,randFloat:Wf,randFloatSpread:qf,seededRandom:Xf,degToRad:Yf,radToDeg:Zf,isPowerOfTwo:jf,ceilPowerOfTwo:Jf,floorPowerOfTwo:Rr,setQuaternionFromProperEuler:$f,normalize:Gu,denormalize:Vu},Cc=class Cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var Ve=Cc,Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],m=r[a+1],v=r[a+2],x=r[a+3];if(f!==x||c!==h||l!==m||u!==v){let d=c*h+l*m+u*v+f*x;d<0&&(h=-h,m=-m,v=-v,x=-x,d=-d);let p=1-o;if(d<.9995){let _=Math.acos(d),b=Math.sin(_);p=Math.sin(p*_)/b,o=Math.sin(o*_)/b,c=c*p+h*o,l=l*p+m*o,u=u*p+v*o,f=f*p+x*o}else{c=c*p+h*o,l=l*p+m*o,u=u*p+v*o,f=f*p+x*o;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[a],h=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*f+c*m-l*h,e[t+1]=c*v+u*h+l*f-o*m,e[t+2]=l*v+u*m+o*h-c*f,e[t+3]=u*v-o*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),f=o(r/2),h=c(i/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*m*v,this._y=l*m*f-h*u*v,this._z=l*u*v+h*m*f,this._w=l*u*f-h*m*v;break;case"YXZ":this._x=h*u*f+l*m*v,this._y=l*m*f-h*u*v,this._z=l*u*v-h*m*f,this._w=l*u*f+h*m*v;break;case"ZXY":this._x=h*u*f-l*m*v,this._y=l*m*f+h*u*v,this._z=l*u*v+h*m*f,this._w=l*u*f-h*m*v;break;case"ZYX":this._x=h*u*f-l*m*v,this._y=l*m*f+h*u*v,this._z=l*u*v-h*m*f,this._w=l*u*f+h*m*v;break;case"YZX":this._x=h*u*f+l*m*v,this._y=l*m*f+h*u*v,this._z=l*u*v-h*m*f,this._w=l*u*f-h*m*v;break;case"XZY":this._x=h*u*f-l*m*v,this._y=l*m*f-h*u*v,this._z=l*u*v+h*m*f,this._w=l*u*f+h*m*v;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rc=class Rc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*u,this.y=i+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;var k=Rc,Ml=new k,Dh=new Xi,Ic=class Ic{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],m=i[5],v=i[8],x=s[0],d=s[3],p=s[6],_=s[1],b=s[4],y=s[7],T=s[2],M=s[5],g=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*d+o*b+c*M,r[6]=a*p+o*y+c*g,r[1]=l*x+u*_+f*T,r[4]=l*d+u*b+f*M,r[7]=l*p+u*y+f*g,r[2]=h*x+m*_+v*T,r[5]=h*d+m*b+v*M,r[8]=h*p+m*y+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,m=l*r-a*c,v=t*f+i*h+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ic.prototype.isMatrix3=!0;var We=Ic,wl=new We,Lh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kf(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=an(s.r),s.g=an(s.g),s.b=an(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:rr,toXYZ:Lh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Lh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),n}var at=Kf();function an(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var es,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{es===void 0&&(es=xs("canvas")),es.width=e.width,es.height=e.height;let s=es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=an(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(an(t[i]/255)*255):t[i]=an(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qf=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var ep=0,Tl=new k,ti=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=pt,a=ni,o=ri,c=zt,l=n.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Is(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=lc;ti.DEFAULT_ANISOTROPY=1;var Pc=class Pc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],v=c[9],x=c[2],d=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(v-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(v+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(m+1)/2,T=(p+1)/2,M=(u+h)/4,g=(f+x)/4,w=(v+d)/4;return b>y&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=g/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((d-v)*(d-v)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(d-v)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;var et=Pc,Pa=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mt=class extends Pa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},or=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends ti{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ya=class Ya{constructor(e,t,i,s,r,a,o,c,l,u,f,h,m,v,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,f,h,m,v,x,d)}set(e,t,i,s,r,a,o,c,l,u,f,h,m,v,x,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=v,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ts.setFromMatrixColumn(e,0).length(),r=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*f,v=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+v*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,m=c*f,v=l*u,x=l*f;t[0]=h+x*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,m=c*f,v=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,m=a*f,v=o*u,x=o*f;t[0]=c*u,t[4]=v*l-m,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*l,v=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=v*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*f+v,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,m=a*l,v=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,ip)}lookAt(e,t,i){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),mn.crossVectors(i,fi),mn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),mn.crossVectors(i,fi)),mn.normalize(),Xr.crossVectors(fi,mn),s[0]=mn.x,s[4]=Xr.x,s[8]=fi.x,s[1]=mn.y,s[5]=Xr.y,s[9]=fi.y,s[2]=mn.z,s[6]=Xr.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],m=i[13],v=i[2],x=i[6],d=i[10],p=i[14],_=i[3],b=i[7],y=i[11],T=i[15],M=s[0],g=s[4],w=s[8],D=s[12],R=s[1],L=s[5],U=s[9],I=s[13],O=s[2],B=s[6],Y=s[10],G=s[14],W=s[3],z=s[7],q=s[11],ee=s[15];return r[0]=a*M+o*R+c*O+l*W,r[4]=a*g+o*L+c*B+l*z,r[8]=a*w+o*U+c*Y+l*q,r[12]=a*D+o*I+c*G+l*ee,r[1]=u*M+f*R+h*O+m*W,r[5]=u*g+f*L+h*B+m*z,r[9]=u*w+f*U+h*Y+m*q,r[13]=u*D+f*I+h*G+m*ee,r[2]=v*M+x*R+d*O+p*W,r[6]=v*g+x*L+d*B+p*z,r[10]=v*w+x*U+d*Y+p*q,r[14]=v*D+x*I+d*G+p*ee,r[3]=_*M+b*R+y*O+T*W,r[7]=_*g+b*L+y*B+T*z,r[11]=_*w+b*U+y*Y+T*q,r[15]=_*D+b*I+y*G+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],v=e[3],x=e[7],d=e[11],p=e[15],_=c*m-l*h,b=o*m-l*f,y=o*h-c*f,T=a*m-l*u,M=a*h-c*u,g=a*f-o*u;return t*(x*_-d*b+p*y)-i*(v*_-d*T+p*M)+s*(v*b-x*T+p*g)-r*(v*y-x*M+d*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],v=e[12],x=e[13],d=e[14],p=e[15],_=t*o-i*a,b=t*c-s*a,y=t*l-r*a,T=i*c-s*o,M=i*l-r*o,g=s*l-r*c,w=u*x-f*v,D=u*d-h*v,R=u*p-m*v,L=f*d-h*x,U=f*p-m*x,I=h*p-m*d,O=_*I-b*U+y*L+T*R-M*D+g*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(o*I-c*U+l*L)*B,e[1]=(s*U-i*I-r*L)*B,e[2]=(x*g-d*M+p*T)*B,e[3]=(h*M-f*g-m*T)*B,e[4]=(c*R-a*I-l*D)*B,e[5]=(t*I-s*R+r*D)*B,e[6]=(d*y-v*g-p*b)*B,e[7]=(u*g-h*y+m*b)*B,e[8]=(a*U-o*R+l*w)*B,e[9]=(i*R-t*U-r*w)*B,e[10]=(v*M-x*y+p*_)*B,e[11]=(f*y-u*M-m*_)*B,e[12]=(o*D-a*L-c*w)*B,e[13]=(t*L-i*D+s*w)*B,e[14]=(x*b-v*T-d*_)*B,e[15]=(u*T-f*b+h*_)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,m=r*u,v=r*f,x=a*u,d=a*f,p=o*f,_=c*l,b=c*u,y=c*f,T=i.x,M=i.y,g=i.z;return s[0]=(1-(x+p))*T,s[1]=(m+y)*T,s[2]=(v-b)*T,s[3]=0,s[4]=(m-y)*M,s[5]=(1-(h+p))*M,s[6]=(d+_)*M,s[7]=0,s[8]=(v+b)*g,s[9]=(d-_)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),c=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let l=1/a,u=1/o,f=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=bi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),v,x;if(c)v=r/(a-r),x=a*r/(a-r);else if(o===bi)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ar)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=bi,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),v,x;if(c)v=1/(a-r),x=a/(a-r);else if(o===bi)v=-2/(a-r),x=-(a+r)/(a-r);else if(o===ar)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ya.prototype.isMatrix4=!0;var qe=Ya,ts=new k,Ii=new qe,tp=new k(0,0,0),ip=new k(1,1,1),mn=new k,Xr=new k,fi=new k,Uh=new qe,Fh=new Xi,Ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},np=0,Oh=new k,is=new Xi,en=new qe,Yr=new k,js=new k,sp=new k,rp=new Xi,zh=new k(1,0,0),kh=new k(0,1,0),Bh=new k(0,0,1),Vh={type:"added"},ap={type:"removed"},ns={type:"childadded",child:null},Al={type:"childremoved",child:null},El=!0,Cl=!0,Gt=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Ui,i=new Xi,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new We}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Cl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(zh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(js,Yr,this.up):en.lookAt(Yr,js,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),is.setFromRotationMatrix(en),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),ns.child=e,this.dispatchEvent(ns),ns.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),en.multiply(e.parent.matrixWorld)),e.applyMatrix4(en),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cl=e}};Gt.DEFAULT_UP=new k(0,1,0);var Bn=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,i),p=this._getHandJoint(l,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&h>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Un={h:0,s:0,l:0};function Rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Mc(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Rl(a,r,e+1/3),this.g=Rl(a,r,e),this.b=Rl(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=mi){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let i=Hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=an(e.r),this.g=an(e.g),this.b=an(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return at.workingToColorSpace($t.copy(this),e),Math.round(st($t.r*255,0,255))*65536+Math.round(st($t.g*255,0,255))*256+Math.round(st($t.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=mi){at.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Un),Pi.s===0&&(Pi.h=Un.h),Un.s===0&&(Un.h=Pi.h);let i=ir(Pi.h,Un.h,t),s=ir(Pi.s,Un.s,t),r=ir(Pi.l,Un.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new tt;tt.NAMES=Hu;var ii=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new k,tn=new k,Il=new k,nn=new k,ss=new k,rs=new k,Gh=new k,Pl=new k,Dl=new k,Ll=new k,Nl=new et,Ul=new et,Fl=new et,cr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Di.subVectors(s,t),tn.subVectors(i,t),Il.subVectors(e,t);let a=Di.dot(Di),o=Di.dot(tn),c=Di.dot(Il),l=tn.dot(tn),u=tn.dot(Il),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(l*c-o*u)*h,v=(a*u-o*c)*h;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,nn.x),c.addScaledVector(a,nn.y),c.addScaledVector(o,nn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Nl.setScalar(0),Ul.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Ul,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(e,t,i,s){return Di.subVectors(i,t),tn.subVectors(e,t),Di.cross(tn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),Di.cross(tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,i),rs.subVectors(r,i),Pl.subVectors(e,i);let c=ss.dot(Pl),l=rs.dot(Pl);if(c<=0&&l<=0)return t.copy(i);Dl.subVectors(e,s);let u=ss.dot(Dl),f=rs.dot(Dl);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(ss,a);Ll.subVectors(e,r);let m=ss.dot(Ll),v=rs.dot(Ll);if(v>=0&&m<=v)return t.copy(r);let x=m*l-c*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(rs,o);let d=u*v-m*f;if(d<=0&&f-u>=0&&m-v>=0)return Gh.subVectors(r,s),o=(f-u)/(f-u+(m-v)),t.copy(s).addScaledVector(Gh,o);let p=1/(d+x+h);return a=x*p,o=h*p,t.copy(i).addScaledVector(ss,a).addScaledVector(rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),jr.subVectors(this.max,Js),as.subVectors(e.a,Js),os.subVectors(e.b,Js),ls.subVectors(e.c,Js),!Ol(lp,as,os,ls,jr)))return!1;gn.subVectors(os,as),vn.subVectors(ls,os),Fn.subVectors(as,ls);let t=[0,-gn.z,gn.y,0,-vn.z,vn.y,0,-Fn.z,Fn.y,gn.z,0,-gn.x,vn.z,0,-vn.x,Fn.z,0,-Fn.x,-gn.y,gn.x,0,-vn.y,vn.x,0,-Fn.y,Fn.x,0];return Ol(t,as,os,ls,jr)?(Jr.crossVectors(gn,vn),t=[Jr.x,Jr.y,Jr.z],Ol(t,as,os,ls,jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sn=[new k,new k,new k,new k,new k,new k,new k,new k],Li=new k,Zr=new li,as=new k,os=new k,ls=new k,gn=new k,vn=new k,Fn=new k,Js=new k,jr=new k,Jr=new k,On=new k,lp=[1,0,0,0,1,0,0,0,1];function Ol(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){On.fromArray(n,r);let o=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),c=e.dot(On),l=t.dot(On),u=i.dot(On);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Dt=new k,$r=new Ve,cp=0,Ft=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gu(e,this.array)}};var hr=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ur=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},hp=new li,$s=new k,zl=new k,yn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($s,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(zl)),this.expandByPoint($s.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},up=0,_i=new qe,kl=new Gt,cs=new k,pi=new li,Ks=new li,Bi=new k,Kr=new k,Qr=new k,ci=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?ur:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return kl.lookAt(e),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,pi.min),Qr.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Kr.addVectors(pi.min,Ks.min),Qr.addVectors(pi.max,Ks.max),pi.expandByPoint(Kr),pi.expandByPoint(Qr)):(pi.expandByPoint(Ks.min),pi.expandByPoint(Ks.max))}pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Bi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bi.fromBufferAttribute(o,l),c&&(cs.fromBufferAttribute(e,l),Bi.add(cs)),s=Math.max(s,i.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,c[D]=new k;let u=new k,f=new k,h=new k,m=new Ve,v=new Ve,x=new Ve,d=new k,p=new k;function _(D,R,L){l[D]=l[R]=l[L]=1,u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),m.fromBufferAttribute(r,D),v.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),f.sub(u),h.sub(u),v.sub(m),x.sub(m);let U=1/(v.x*x.y-x.x*v.y);isFinite(U)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(h,-v.y).multiplyScalar(U),p.copy(h).multiplyScalar(v.x).addScaledVector(f,-x.x).multiplyScalar(U),o[D].add(d),o[R].add(d),o[L].add(d),c[D].add(p),c[R].add(p),c[L].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,R=b.length;D<R;++D){let L=b[D],U=L.start,I=L.count;for(let O=U,B=Math.min(e.count,U+I);O<B;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new k,T=new k,M=new k,g=new k;function w(D){M.fromBufferAttribute(s,D),g.copy(M);let R=o[D];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,R);let U=T.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,U)}for(let D=0,R=i.count;D<R;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),x=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,d),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),m=0,v=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*u;for(let p=0;p<u;p++)h[v++]=l[m++]}return new Ft(h,u,f)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],m=e(h,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new k,dp=new k,fp=new We,Ni=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bl.subVectors(i,t).cross(dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fp.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pp=0,Vn=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Es,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rn=new k,Vl=new k,ea=new k,ta=new k,Gn=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rn.copy(this.origin).addScaledVector(this.direction,t),rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(Vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=ta.dot(this.direction),c=-ta.dot(ea),l=ta.lengthSq(),u=Math.abs(1-a*a),f,h,m,v;if(u>0)if(f=a*c-o,h=a*o-c,v=r*u,f>=0)if(h>=-v)if(h<=v){let x=1/u;f*=x,h*=x,m=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h<=-v?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=v?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vl).addScaledVector(ea,h),m}intersectSphere(e,t){if(e.radius<0)return null;rn.subVectors(e.center,this.origin);let i=rn.dot(this.direction),s=rn.dot(rn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,m=e.z-a.z,v=t.x-a.x,x=t.y-a.y,d=t.z-a.z,p=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(c),T=Math.abs(l),M=Math.abs(u),g,w,D,R,L,U,I,O,B,Y,G,W;if(y>=T&&y>=M?(D=c,U=f,B=v,W=p,c>=0?(g=l,w=u,R=h,L=m,I=x,O=d,Y=_,G=b):(g=u,w=l,R=m,L=h,I=d,O=x,Y=b,G=_)):T>=M?(D=l,U=h,B=x,W=_,l>=0?(g=u,w=c,R=m,L=f,I=d,O=v,Y=b,G=p):(g=c,w=u,R=f,L=m,I=v,O=d,Y=p,G=b)):(D=u,U=m,B=d,W=b,u>=0?(g=c,w=l,R=f,L=h,I=v,O=x,Y=p,G=_):(g=l,w=c,R=h,L=f,I=x,O=v,Y=_,G=p)),D===0)return null;let z=g/D,q=w/D,ee=1/D,ue=R-z*U,Pe=L-q*U,j=I-z*B,ae=O-q*B,xe=Y-z*W,ce=G-q*W,oe=xe*ae-ce*j,De=ue*ce-Pe*xe,Oe=j*Pe-ae*ue;if(s){if(oe<0||De<0||Oe<0)return null}else if((oe<0||De<0||Oe<0)&&(oe>0||De>0||Oe>0))return null;let we=oe+De+Oe;if(we===0)return null;let Ye=ee*(oe*U+De*B+Oe*W);return(we>0?Ye<0:Ye>0)?null:this.at(Ye/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hh=new qe,zn=new Gn,ia=new yn,Wh=new k,na=new k,sa=new k,ra=new k,qh=new k,Xh=new k,Yh=new k,aa=new Ve,oa=new Ve,la=new Ve,Gl=new et,ca=new et,Zh=new k,ha=new k,lt=class extends Gt{constructor(e=new ci,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ca.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=c[l];f!==0&&(Gl.fromBufferAttribute(a[l],t),o?ca.addScaledVector(Gl,f):ca.addScaledVector(Gl.sub(i),f))}i.add(ca)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),zn.copy(e.ray).recast(e.near),!(ia.containsPoint(zn.origin)===!1&&(zn.intersectSphere(ia,Wh)===null||zn.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),zn.copy(e.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let d=h[v],p=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let y=_,T=b;y<T;y+=3){let M=o.getX(y),g=o.getX(y+1),w=o.getX(y+2);s=ua(this,p,e,i,l,u,f,M,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=v,p=x;d<p;d+=3){let _=o.getX(d),b=o.getX(d+1),y=o.getX(d+2);s=ua(this,a,e,i,l,u,f,_,b,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let d=h[v],p=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let y=_,T=b;y<T;y+=3){let M=y,g=y+1,w=y+2;s=ua(this,p,e,i,l,u,f,M,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=v,p=x;d<p;d+=3){let _=d,b=d+1,y=d+2;s=ua(this,a,e,i,l,u,f,_,b,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function mp(n,e,t,i,s,r,a,o){let c;if(e.side===qt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Sn,o),c===null)return null;ha.copy(o),ha.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:n}}function ua(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,na),n.getVertexAttribute("position",c,sa),n.getVertexAttribute("position",l,ra);let u=mp(n,e,t,i,na,sa,ra,Zh);if(u){let f=new k;cr.getBarycoord(Zh,na,sa,ra,f),s&&(n.getVertexAttribute("uv",o,aa),n.getVertexAttribute("uv",c,oa),n.getVertexAttribute("uv",l,la),u.uv=new Ve().addScaledVector(aa,f.x).addScaledVector(oa,f.y).addScaledVector(la,f.z)),r&&(n.getVertexAttribute("uv1",o,aa),n.getVertexAttribute("uv1",c,oa),n.getVertexAttribute("uv1",l,la),u.uv1=new Ve().addScaledVector(aa,f.x).addScaledVector(oa,f.y).addScaledVector(la,f.z)),a&&(n.getVertexAttribute("normal",o,qh),n.getVertexAttribute("normal",c,Xh),n.getVertexAttribute("normal",l,Yh),u.normal=new k().addScaledVector(qh,f.x).addScaledVector(Xh,f.y).addScaledVector(Yh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new k,materialIndex:0};cr.getNormal(na,sa,ra,h.normal),u.face=h,u.barycoord=f}return u}var Hn=class extends ti{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Xe,u=Xe,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new qe,jh=new qe,da=[],Jh=new li,gp=new qe,Qs=new lt,er=new yn,Mi=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wt(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),Jh.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,hs),er.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),jh.multiplyMatrices(i,hs),Qs.matrixWorld=jh,Qs.raycast(e,da);for(let a=0,o=da.length;a<o;a++){let c=da[a];c.instanceId=r,c.object=this,t.push(c)}da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Rs,si));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kn=new yn,vp=new Ve(.5,.5),fa=new k,on=class{constructor(e=new Ni,t=new Ni,i=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],m=r[7],v=r[8],x=r[9],d=r[10],p=r[11],_=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,m-u,p-v,T-_).normalize(),s[1].setComponents(l+a,m+u,p+v,T+_).normalize(),s[2].setComponents(l+o,m+f,p+x,T+b).normalize(),s[3].setComponents(l-o,m-f,p-x,T-b).normalize(),i)s[4].setComponents(c,h,d,y).normalize(),s[5].setComponents(l-c,m-h,p-d,T-y).normalize();else if(s[4].setComponents(l-c,m-h,p-d,T-y).normalize(),t===bi)s[5].setComponents(l+c,m+h,p+d,T+y).normalize();else if(t===ar)s[5].setComponents(c,h,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(e){kn.center.set(0,0,0);let t=vp.distanceTo(e.center);return kn.radius=.7071067811865476+t,kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new qe,La=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new on),i[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new on),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var dr=class extends ti{constructor(e=[],t=cn,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ot=class extends ti{constructor(e,t,i=Ct,s,r,a,o=Xe,c=Xe,l,u=Wi,f=1){if(u!==Wi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends Ot{constructor(e,t=Ct,i=cn,s,r,a=Xe,o=Xe,c,l=Wi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class n extends ci{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2));function v(x,d,p,_,b,y,T,M,g,w,D){let R=y/g,L=T/w,U=y/2,I=T/2,O=M/2,B=g+1,Y=w+1,G=0,W=0,z=new k;for(let q=0;q<Y;q++){let ee=q*L-I;for(let ue=0;ue<B;ue++){let Pe=ue*R-U;z[x]=Pe*_,z[d]=ee*b,z[p]=O,l.push(z.x,z.y,z.z),z[x]=0,z[d]=0,z[p]=M>0?1:-1,u.push(z.x,z.y,z.z),f.push(ue/g),f.push(1-q/w),G+=1}}for(let q=0;q<w;q++)for(let ee=0;ee<g;ee++){let ue=h+ee+B*q,Pe=h+ee+B*(q+1),j=h+(ee+1)+B*(q+1),ae=h+(ee+1)+B*q;c.push(ue,Pe,ae),c.push(Pe,j,ae),W+=6}o.addGroup(m,W,D),m+=W,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ln=class n extends ci{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,m=[],v=[],x=[],d=[];for(let p=0;p<u;p++){let _=p*h-a;for(let b=0;b<l;b++){let y=b*f-r;v.push(y,-_,0),x.push(0,0,1),d.push(b/o),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let b=_+l*p,y=_+l*(p+1),T=_+1+l*(p+1),M=_+1+l*p;m.push(b,y,M),m.push(y,T,M)}this.setIndex(m),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var mr=class n extends ci{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new k,h=new k,m=[],v=[],x=[],d=[];for(let p=0;p<=i;p++){let _=[],b=p/i,y=a+b*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T),g=0;p===0&&a===0?g=.5/t:p===i&&c===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let D=w/t,R=s+D*r;f.x=-M*Math.cos(R),f.y=T,f.z=M*Math.sin(R),v.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),d.push(D+g,1-b),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let b=u[p][_+1],y=u[p][_],T=u[p+1][_],M=u[p+1][_+1];(p!==0||a>0)&&m.push(b,y,M),(p!==i-1||c<Math.PI)&&m.push(y,T,M)}this.setIndex(m),this.setAttribute("position",new yt(v,3)),this.setAttribute("normal",new yt(x,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Yn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Kh(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=Yn(n[t]);for(let s in i)e[s]=i[s]}return e}function Kh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Wu={clone:Yn,merge:Kt},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yn(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends $e{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wi=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _n=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends _n{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=e,o=2*t-i;break;case Xl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:a=e,c=2*i-t;break;case Xl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),x=v*v,d=x*v,p=-h*d+2*h*x-h*v,_=(1+h)*d+(-1.5-2*h)*x+(-.5+h)*v+1,b=(-1-m)*d+(1.5+m)*x+.5*v,y=m*d-m*x;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+_*a[l+T]+b*a[c+T]+y*a[f+T];return r}},Oa=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},za=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends _n{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(i-t)/(s-t),x=1-v;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*v;return r}let h=o*2,m=e-1;for(let v=0;v!==o;++v){let x=a[l+v],d=a[c+v],p=m*h+v*2,_=f[p],b=f[p+1],y=e*h+v*2,T=u[y],M=u[y+1],g=Mp(i,t,_,T,s);r[v]=qu(g,x,b,M,d)}return r}};function qu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function bp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Mp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=qu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=bp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var gi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),pa(e.settings)&&(i.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Ra:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Hl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Be("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;pa(this.settings)&&(Qh(this.settings.inTangents,e),Qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;pa(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ff(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,h=f-i,m=f+i;for(let v=0;v!==i;++v){let x=t[f+v];if(x!==t[h+v]||x!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function eu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ra;var bn=class extends gi{constructor(e,t,i){super(e,t,i)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=nr;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Ba.prototype.ValueTypeName="color";var Va=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Xi.slerpFlat(r,0,a,l-o,a,l,c);return r}},gr=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends gi{constructor(e,t,i){super(e,t,i)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=nr;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Ha.prototype.ValueTypeName="vector";var _a={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(tu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!tu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function tu(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new Wa,Ts=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds=new WeakMap,qa=class extends Ts{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_a.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ds.get(a);f===void 0&&(f=[],ds.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=xs("img");function c(){u(),t&&t(this);let f=ds.get(this)||[];for(let h=0;h<f.length;h++){let m=f[h];m.onLoad&&m.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),_a.remove(`image:${e}`);let h=ds.get(this)||[];for(let m=0;m<h.length;m++){let v=h[m];v.onError&&v.onError(f)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vr=class extends Ts{constructor(e){super(e)}load(e,t,i,s){let r=new ti,a=new qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ma=new k,ga=new Xi,Vi=new k,xr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ma,ga,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xn=new k,iu=new Ve,nu=new Ve,Wt=class extends xr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xn.x,xn.y).multiplyScalar(-e/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xn.x,xn.y).multiplyScalar(-e/xn.z)}getViewSize(e,t){return this.getViewBounds(e,iu,nu),t.subVectors(nu,iu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hi=class extends xr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ui=class extends ci{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fs=-90,ps=1,wn=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new Wt(fs,ps,e,t);r.layers=this.layers,this.add(r);let a=new Wt(fs,ps,e,t);a.layers=this.layers,this.add(a);let o=new Wt(fs,ps,e,t);o.layers=this.layers,this.add(o);let c=new Wt(fs,ps,e,t);c.layers=this.layers,this.add(c);let l=new Wt(fs,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Xa=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tc="\\[\\]\\.:\\/",wp=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",Sp="[^"+Tc.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Ap=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Rp=new RegExp("^"+Tp+Ap+Ep+Cp+"$"),Ip=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Yl=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(i)||va.includes(t.objectIndex)||va.includes(s)||va.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Yl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var Dc=class Dc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Dc.prototype.isMatrix2=!0;var Zl=Dc;function Ec(n,e,t,i){let s=Pp(i);switch(t){case pc:return n*e;case Rs:return n*e/s.components*s.byteLength;case Ka:return n*e/s.components*s.byteLength;case An:return n*e*2/s.components*s.byteLength;case Qa:return n*e*2/s.components*s.byteLength;case mc:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case eo:return n*e*4/s.components*s.byteLength;case wr:case Sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case io:case so:return Math.max(n,16)*Math.max(e,8)/4;case to:case no:return Math.max(n,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case Er:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ao:case Eo:case Co:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ro:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cr:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(n){switch(n){case zt:case hc:return{byteLength:1,components:1};case Cs:case uc:case Xt:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ct:case ja:case si:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lp(n){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=n.HALF_FLOAT;else if(u instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let f=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let m=0;for(let v=1;v<h.length;v++){let x=h[m],d=h[v];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,h[m]=d)}h.length=m+1;for(let v=0,x=h.length;v<x;v++){let d=h[v];n.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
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
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Dm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,a0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,d0=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:kp,aomap_fragment:Bp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:qp,bsdfs:Xp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:im,common:nm,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:dm,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:vm,fog_fragment:xm,fog_pars_fragment:ym,gradientmap_pars_fragment:_m,lightmap_pars_fragment:bm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:wm,lights_pars_begin:Sm,lights_toon_fragment:Am,lights_toon_pars_fragment:Em,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Dm,lights_fragment_maps:Lm,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:km,map_fragment:Bm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Xm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:jm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:vg,shadowmask_pars_fragment:xg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:bg,skinnormal_vertex:Mg,specularmap_fragment:wg,specularmap_pars_fragment:Sg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Eg,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Dg,background_vert:Lg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:zg,depth_vert:kg,depth_frag:Bg,distance_vert:Vg,distance_frag:Gg,equirect_vert:Hg,equirect_frag:Wg,linedashed_vert:qg,linedashed_frag:Xg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:jg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:i0,meshphysical_vert:n0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:d0},Zn=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Wn});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=pt),new wn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},No=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wn(1,10,null),this._boxMesh=new lt(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===cn||e.mapping===Tn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uo(n,e,t){return new Zn(n,{minFilter:ni,generateMipmaps:e,type:Xt,colorSpace:sr,depthBuffer:t})}function Ds(n,e,t){return new $e({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:qt,blending:Wn,depthTest:!1,depthWrite:!1})}function Yu(n){return Ds(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(n){return Ds(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f0=256,ju=256,p0=512,Uc=class{constructor(e){this._cubeMapGenerator=new No(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rr(6/r),16),f0),o=Math.min(2*a,ju),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Uo(a,!1,!1),i.texture.minFilter=pt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m0());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===cn||e.mapping===Tn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Rr(s),ju),p0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function m0(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ji={basic:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Kt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Kt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Kt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new tt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Kt([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Kt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Kt([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Kt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Kt([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Kt([be.common,be.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Kt([be.lights,be.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ji.physical={uniforms:Kt([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Do={r:0,b:0,g:0},g0=new qe,md=new We;md.set(-1,0,0,0,1,0,0,0,1);function v0(n,e,t,i,s,r){let a=new tt(0),o=s===!0?0:1,c,l,u=null,f=0,h=null,m=new WeakMap,v=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let g=M.mapping;(g===cn||g===Tn||g===br||g===Mr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(T):M=e.get(M)}return M}function d(T){let M=T.background,g=m.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(T,g));let w=T.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new Uc(n)),g.renderTarget=v.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function p(T){let M=!1,g=x(T);g===null?b(a,o):g&&g.isColor&&(b(g,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(T,M){let g=x(M);g&&g.isCubeTexture?(l===void 0&&(l=new lt(new Ss(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Yn(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(md),l.material.toneMapped=at.getTransfer(g.colorSpace)!==ft,(u!==g||f!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new lt(new ln(2,2),new $e({name:"BackgroundMaterial",uniforms:Yn(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=at.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function b(T,M){T.getRGB(Do,Sc(n)),t.buffers.color.setClear(Do.r,Do.g,Do.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:p,addToRenderList:_,dispose:y}}function x0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,U,I,O,B){let Y=!1,G=f(L,O,I,U);r!==G&&(r=G,l(r.object)),Y=m(L,O,I,B),Y&&v(L,O,I,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(L,U,I,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,U,I,O){let B=O.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let G=L.isInstancedMesh===!0?L.id:0,W=Y[G];W===void 0&&(W={},Y[G]=W);let z=W[I.id];z===void 0&&(z={},W[I.id]=z);let q=z[B];return q===void 0&&(q=h(c()),z[B]=q),q}function h(L){let U=[],I=[],O=[];for(let B=0;B<t;B++)U[B]=0,I[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,U,I,O){let B=r.attributes,Y=U.attributes,G=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let ee=B[z],ue=Y[z];if(ue===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),ee===void 0||ee.attribute!==ue||ue&&ee.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function v(L,U,I,O){let B={},Y=U.attributes,G=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let ee=Y[z];ee===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let ue={};ue.attribute=ee,ee&&ee.data&&(ue.data=ee.data),B[z]=ue,G++}r.attributes=B,r.attributesNum=G,r.index=O}function x(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function d(L){p(L,0)}function p(L,U){let I=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;I[L]=1,O[L]===0&&(n.enableVertexAttribArray(L),O[L]=1),B[L]!==U&&(n.vertexAttribDivisor(L,U),B[L]=U)}function _(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,O=U.length;I<O;I++)U[I]!==L[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function b(L,U,I,O,B,Y,G){G===!0?n.vertexAttribIPointer(L,U,I,B,Y):n.vertexAttribPointer(L,U,I,O,B,Y)}function y(L,U,I,O){x();let B=O.attributes,Y=I.getAttributes(),G=U.defaultAttributeValues;for(let W in Y){let z=Y[W];if(z.location>=0){let q=B[W];if(q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ee=q.normalized,ue=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;let j=Pe.buffer,ae=Pe.type,xe=Pe.bytesPerElement,ce=ae===n.INT||ae===n.UNSIGNED_INT||q.gpuType===ja;if(q.isInterleavedBufferAttribute){let oe=q.data,De=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Oe=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let we=0;we<z.locationSize;we++)p(z.location+we,oe.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<z.locationSize;we++)d(z.location+we);n.bindBuffer(n.ARRAY_BUFFER,j);for(let we=0;we<z.locationSize;we++)b(z.location+we,ue/z.locationSize,ae,ee,De*xe,(Oe+ue/z.locationSize*we)*xe,ce)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<z.locationSize;oe++)p(z.location+oe,q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<z.locationSize;oe++)d(z.location+oe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let oe=0;oe<z.locationSize;oe++)b(z.location+oe,ue/z.locationSize,ae,ee,ue*xe,ue/z.locationSize*oe*xe,ce)}}else if(G!==void 0){let ee=G[W];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(z.location,ee);break;case 3:n.vertexAttrib3fv(z.location,ee);break;case 4:n.vertexAttrib4fv(z.location,ee);break;default:n.vertexAttrib1fv(z.location,ee)}}}}_()}function T(){D();for(let L in i){let U=i[L];for(let I in U){let O=U[I];for(let B in O){let Y=O[B];for(let G in Y)u(Y[G].object),delete Y[G];delete O[B]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let I in U){let O=U[I];for(let B in O){let Y=O[B];for(let G in Y)u(Y[G].object),delete Y[G];delete O[B]}}delete i[L.id]}function g(L){for(let U in i){let I=i[U];for(let O in I){let B=I[O];if(B[L.id]===void 0)continue;let Y=B[L.id];for(let G in Y)u(Y[G].object),delete Y[G];delete B[L.id]}}}function w(L){for(let U in i){let I=i[U],O=L.isInstancedMesh===!0?L.id:0,B=I[O];if(B!==void 0){for(let Y in B){let G=B[Y];for(let W in G)u(G[W].object),delete G[W];delete B[Y]}delete I[O],Object.keys(I).length===0&&delete i[U]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function y0(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ri&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==zt&&g!==si&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Be("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:M}}function b0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ni,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||i!==0||s;return s=h,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){let v=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=n.get(f);if(!s||v===null||v.length===0||r&&!d)r?u(null):l();else{let _=r?0:i,b=_*4,y=p.clippingState||null;c.value=y,y=u(v,h,b,m);for(let T=0;T!==b;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,m,v){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=c.value,v!==!0||d===null){let p=m+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let b=0,y=m;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(d,y),d[y+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}var Ju=256,M0=3,w0=20,gd=256,vd=16,S0=3,T0=new k,A0=new tt,Fo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new No(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=T0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(A0));let d=new wn(i,s,u);return d.position.copy(o),d.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=v,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ju,Rr(e))}_fromTexture(e,t){e.mapping===cn||e.mapping===Tn?this._setSize(e.image.length===0?Ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Uo(e,!1,!1),i=Math.log2(e)-M0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=C0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-S0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function E0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function C0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function R0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function I0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===br||m===Mr)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let x=new Zn(v.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===br||m===Mr,x=m===cn||m===Tn;if(v||x){let d=t.get(h),p=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Fo(n)),d=v?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let _=h.image;return v&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Fo(n)),d=v?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,m){return m===br?h.mapping=cn:m===Mr&&(h.mapping=Tn),h}function c(h){let m=0,v=6;for(let x=0;x<v;x++)h[x]!==void 0&&m++;return m===v}function l(h){let m=h.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function P0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function D0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let d in v.attributes)e.remove(v.attributes[d]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(v){let x=v.attributes;for(let d in x)e.update(x[d],n.ARRAY_BUFFER)}function f(v){let x=v.index,d=v.attributes.position,p=0;if(d===void 0)return;let _=x!==null?x.count:d.count-1,b=d.count>=65535?ur:hr,y=new b(Math.ceil(_/3)*6,1),T=y.array;if(x!==null){let g=x.array;p=x.version;for(let w=0,D=0;w<_;w+=3){let R=g[w+0],L=g[w+1],U=g[w+2];T[D++]=R,T[D++]=L,T[D++]=L,T[D++]=U,T[D++]=U,T[D++]=R}}else{p=d.version;for(let g=0,w=0;g<_;g+=3){let D=g+0,R=g+1,L=g+2;T[w++]=D,T[w++]=R,T[w++]=R,T[w++]=L,T[w++]=L,T[w++]=D}}y.version=p;let M=r.get(v);M&&e.remove(M),r.set(v,y)}function h(v){let x=r.get(v);if(x){let d=v.index;d!==null&&x.version<d.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let x=s[v].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function L0(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,f*a,m),t.update(h,i,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=h[d];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function N0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function U0(n,e,t){let i=new WeakMap,s=new et;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*T*4*f),g=new or(M,y,T,f);g.type=si,g.needsUpdate=!0;let w=b*4;for(let R=0;R<f;R++){let L=d[R],U=p[R],I=_[R],O=y*T*4*R;for(let B=0;B<L.count;B++){let Y=B*w;m===!0&&(s.fromBufferAttribute(L,B),M[O+Y+0]=s.x,M[O+Y+1]=s.y,M[O+Y+2]=s.z,M[O+Y+3]=0),v===!0&&(s.fromBufferAttribute(U,B),M[O+Y+4]=s.x,M[O+Y+5]=s.y,M[O+Y+6]=s.z,M[O+Y+7]=0),x===!0&&(s.fromBufferAttribute(I,B),M[O+Y+8]=s.x,M[O+Y+9]=s.y,M[O+Y+10]=s.z,M[O+Y+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Ve(y,T)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function F0(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var O0={[tc]:"LINEAR_TONE_MAPPING",[ic]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function z0(n,e,t,i,s,r){let a=new mt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ci;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new lt(u,f),m=new hi(-1,1,1,-1,0,1),v=null,x=null,d=!1,p,_=null,b=[],y=!1,T=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),c!==null&&c.setSize(M,g);for(let w=0;w<b.length;w++){let D=b[w];D.setSize&&D.setSize(M,g)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let g=a.width,w=a.height;b.length>0&&o===null&&(o=new mt(g,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),c=new mt(g,w,{type:Xt,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&b.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new Ot(g,w),r===!0&&(l.format=Zi,l.type=Xn)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(g,w),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,g){if(d||M.toneMapping===Yi&&b.length===0)return!1;if(_=g,g!==null){let w=g.width,D=g.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return y===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Yi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,d=!0;let g=performance.now(),w=(g-T)/1e3;T=g;let D=a,R=o;for(let L=0;L<b.length;L++){let U=b[L];U.enabled!==!1&&(U.render(M,R,D,w),U.needsSwap!==!1&&(D=R,R=R===o?c:o))}if(v!==M.outputColorSpace||x!==M.toneMapping){v=M.outputColorSpace,x=M.toneMapping,f.defines={},at.getTransfer(v)===ft&&(f.defines.SRGB_TRANSFER="");let L=O0[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(_),M.render(h,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var xd=new ti,yd=new Ot(1,1),_d=new fr(1),bd=new or,Md=new Da,wd=new dr,$u=[],Ku=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Ls(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zo(n,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function k0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Bt(t,i)}}function W0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Bt(t,i)}}function q0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),Bt(t,i)}}function X0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function J0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function ko(n){return n.version===0&&(n.compareFunction=yc,n.needsUpdate=!0),n}function ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ko(yd):r=xd,t.setTexture2D(e||r,s)}function tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Md,s)}function iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ko(_d):r=wd,t.setTextureCube(e||r,s)}function nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bd,s)}function sv(n){switch(n){case 5126:return k0;case 35664:return B0;case 35665:return V0;case 35666:return G0;case 35674:return H0;case 35675:return W0;case 35676:return q0;case 5124:case 35670:return X0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return j0;case 5125:return J0;case 36294:return $0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return nv}}function rv(n,e){n.uniform1fv(this.addr,e)}function av(n,e){let t=Ls(e,this.size,2);n.uniform2fv(this.addr,t)}function ov(n,e){let t=Ls(e,this.size,3);n.uniform3fv(this.addr,t)}function lv(n,e){let t=Ls(e,this.size,4);n.uniform4fv(this.addr,t)}function cv(n,e){let t=Ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hv(n,e){let t=Ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uv(n,e){let t=Ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dv(n,e){n.uniform1iv(this.addr,e)}function fv(n,e){n.uniform2iv(this.addr,e)}function pv(n,e){n.uniform3iv(this.addr,e)}function mv(n,e){n.uniform4iv(this.addr,e)}function gv(n,e){n.uniform1uiv(this.addr,e)}function vv(n,e){n.uniform2uiv(this.addr,e)}function xv(n,e){n.uniform3uiv(this.addr,e)}function yv(n,e){n.uniform4uiv(this.addr,e)}function _v(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ko(yd):a=xd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function bv(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Md,r[a])}function Mv(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ko(_d):a=wd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wv(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bd,r[a])}function Sv(n){switch(n){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return wv}}var Fc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},Oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function id(n,e){n.seq.push(e),n.map[e.id]=e}function Tv(n,e,t){let i=n.name,s=i.length;for(Lc.lastIndex=0;;){let r=Lc.exec(i),a=Lc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){id(t,l===void 0?new Fc(o,n,e):new Oc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new zc(o),id(t,f)),t=f}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Tv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function nd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Av=37297,Ev=0;function Cv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sd=new We;function Rv(n){at._getMatrix(sd,at.workingColorSpace,n);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case rr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cv(n.getShaderSource(e),o)}else return r}function Iv(n,e){let t=Rv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[tc]:"Linear",[ic]:"Reinhard",[nc]:"Cineon",[sc]:"ACESFilmic",[ac]:"AgX",[oc]:"Neutral",[rc]:"Custom"};function Dv(n,e){let t=Pv[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lo=new k;function Lv(){at.getLuminanceCoefficients(Lo);let n=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Uv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pr(n){return n!==""}function ad(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(Ov,zv)}function zv(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kc(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(kv,Bv)}function Bv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vv={[yr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function Gv(n){return Vv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[Tn]:"ENVMAP_MODE_REFRACTION"};function Wv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[ec]:"ENVMAP_BLENDING_MULTIPLY",[Tu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function Xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qv[n.combine]||"ENVMAP_BLENDING_NONE"}function Yv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Gv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Wv(t),f=Xv(t),h=Nv(t),m=Uv(r),v=s.createProgram(),x,d,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Pr).join(`
`),d.length>0&&(d+=`
`)):(x=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),d=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=kc(a),a=ad(a,t),a=od(a,t),o=kc(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=p+x+a,b=p+d+o,y=nd(s,s.VERTEX_SHADER,_),T=nd(s,s.FRAGMENT_SHADER,b);s.attachShader(v,y),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(T)||"",O=L.trim(),B=U.trim(),Y=I.trim(),G=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,y,T);else{let z=rd(s,y,"vertex"),q=rd(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+z+`
`+q)}else O!==""?Be("WebGLProgram: Program Info Log:",O):(B===""||Y==="")&&(W=!1);W&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:B,prefix:x},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(y),s.deleteShader(T),g=new Ps(s,v),w=Fv(s,v)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,Av)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=T,this}var Zv=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vc(e),t.set(e,i)),i}},Vc=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function jv(n){return n===An||n===Er||n===Cr}function Jv(n,e,t,i,s,r){let a=new lr,o=new Bc,c=new Set,l=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function v(g,w,D,R,L,U){let I=R.fog,O=L.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||B,Y),W=h[g.type],z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=q!==void 0?q.length:0,ue=0;O.morphAttributes.position!==void 0&&(ue=1),O.morphAttributes.normal!==void 0&&(ue=2),O.morphAttributes.color!==void 0&&(ue=3);let Pe,j,ae,xe;if(W){let _e=Ji[W];Pe=_e.vertexShader,j=_e.fragmentShader}else{Pe=g.vertexShader,j=g.fragmentShader;let _e=o.getVertexShaderStage(g),Ke=o.getFragmentShaderStage(g);o.update(g,_e,Ke),ae=_e.id,xe=Ke.id}let ce=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,we=!!g.map,Ye=!!g.matcap,ot=!!G,je=ot&&G.isPMREMTexture===!0,St=!!g.aoMap,dt=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,gt=!!g.normalMap,Tt=!!g.displacementMap,It=!!g.emissiveMap,Qt=!!g.metalnessMap,E=!!g.roughnessMap,le=g.anisotropy>0,P=g.clearcoat>0,Ne=g.diffuseRoughness>0,Ge=g.dispersion>0,Fe=g.retroreflectivity>0,ne=g.iridescence>0,vt=g.sheen>0,Ie=g.transmission>0,Ue=le&&!!g.anisotropyMap,C=P&&!!g.clearcoatMap,S=P&&!!g.clearcoatNormalMap,V=P&&!!g.clearcoatRoughnessMap,te=Ne&&!!g.diffuseRoughnessMap,Q=ne&&!!g.iridescenceMap,de=ne&&!!g.iridescenceThicknessMap,pe=vt&&!!g.sheenColorMap,$=vt&&!!g.sheenRoughnessMap,K=!!g.specularMap,fe=!!g.specularColorMap,Se=!!g.specularIntensityMap,N=Ie&&!!g.transmissionMap,J=Ie&&!!g.thicknessMap,se=!!g.gradientMap,he=!!g.alphaMap,ve=g.alphaTest>0,ye=!!g.alphaHash,ze=!!g.extensions,re=Yi;g.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(re=n.toneMapping);let Je=je?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ce={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:Pe,fragmentShader:j,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:we,matcap:Ye,envMap:ot,envMapMode:ot&&G.mapping,envMapPMREM:je,envMapMaxLod:je?Je.length-1:null,envMapSize:je?Je[0].width:null,aoMap:St,lightMap:dt,bumpMap:Rt,normalMap:gt,displacementMap:Tt,emissiveMap:It,normalMapObjectSpace:gt&&g.normalMapType===Ru,normalMapTangentSpace:gt&&g.normalMapType===gc,packedNormalMap:gt&&g.normalMapType===gc&&jv(g.normalMap.format),metalnessMap:Qt,roughnessMap:E,anisotropy:le,anisotropyMap:Ue,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Ne,diffuseRoughnessMap:te,dispersion:Ge,retroreflection:Fe,iridescence:ne,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:vt,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:K,specularColorMap:fe,specularIntensityMap:Se,transmission:Ie,transmissionMap:N,thicknessMap:J,gradientMap:se,opaque:g.transparent===!1&&g.blending===Es&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:ye,combine:g.combine,mapUv:we&&m(g.map.channel),aoMapUv:St&&m(g.aoMap.channel),lightMapUv:dt&&m(g.lightMap.channel),bumpMapUv:Rt&&m(g.bumpMap.channel),normalMapUv:gt&&m(g.normalMap.channel),displacementMapUv:Tt&&m(g.displacementMap.channel),emissiveMapUv:It&&m(g.emissiveMap.channel),metalnessMapUv:Qt&&m(g.metalnessMap.channel),roughnessMapUv:E&&m(g.roughnessMap.channel),anisotropyMapUv:Ue&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(g.sheenRoughnessMap.channel),specularMapUv:K&&m(g.specularMap.channel),specularColorMapUv:fe&&m(g.specularColorMap.channel),specularIntensityMapUv:Se&&m(g.specularIntensityMap.channel),transmissionMapUv:N&&m(g.transmissionMap.channel),thicknessMapUv:J&&m(g.thicknessMap.channel),alphaMapUv:he&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||le),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(we||he),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&gt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:we&&g.map.isVideoTexture===!0&&at.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&at.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===it,flipSided:g.side===qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)w.push(D),w.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(w,g),p(w,g)),w.push(g.customProgramCacheKey),w.join()}function d(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function p(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=h[g.type],D;if(w){let R=Ji[w];D=Wu.clone(R.uniforms)}else D=g.uniforms;return D}function b(g,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new Yv(n,w,g,s),l.push(D),u.set(w,D)),D}function y(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:M}}function $v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Kv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ud(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,x,d,p){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:p},n[e]=_):(_.id=h.id,_.object=h,_.geometry=m,_.material=v,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=d,_.group=p),e++,_}function c(h,m,v,x,d,p,_){_.reversedDepth===!0&&(d=-d);let b=o(h,m,v,x,d,p);v.transmission>0?i.push(b):v.transparent===!0?s.push(b):t.push(b)}function l(h,m,v,x,d,p){let _=o(h,m,v,x,d,p);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,m){t.length>1&&t.sort(h||Kv),i.length>1&&i.sort(m||hd),s.length>1&&s.sort(m||hd)}function f(){for(let h=e,m=n.length;h<m;h++){let v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Qv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ud,n.set(i,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new tt};break;case"SpotLight":t={position:new k,direction:new k,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function tx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ix=0;function nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sx(n){let e=new ex,t=tx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new qe,a=new qe;function o(l){let u=0,f=0,h=0,m=0,v=0,x=0,d=0,p=0,_=0,b=0,y=0,T=0,M=0,g=0,w=0,D=0;l.sort(nx);for(let L=0,U=l.length;L<U;L++){let I=l[L],O=I.color,B=I.intensity,Y=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===An?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*B,f+=O.g*B,h+=O.b*B;else if(I.isSunLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[v]=q,i.sunShadowMap[v]=G;let ee=z.getViewportCount();for(let ue=0;ue<ee;ue++)i.sunShadowMatrix[x+ue]=z.getMatrix(ue),i.sunShadowCascade[x+ue]=z._cascadeData[ue];x+=ee,v++}i.sun[m]=W,m++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=I.shadow.matrix,T++}i.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(O).multiplyScalar(B),W.distance=Y,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[_]=W;let z=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[_]=z.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=G,g++}_++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(O).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=W,b++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let z=I.shadow,q=t.get(I);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=I.shadow.matrix,M++}i.point[p]=W,p++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=W,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.sunLength!==m||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==v||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(i.sun.length=m,i.directional.length=d,i.spot.length=_,i.rectArea.length=b,i.point.length=p,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,R.sunLength=m,R.directionalLength=d,R.pointLength=p,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=v,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=w,i.version=ix++)}function c(l,u){let f=0,h=0,m=0,v=0,x=0,d=0,p=u.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(y.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),v++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let T=i.hemi[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),d++}}}return{setup:o,setupView:c,state:i}}function dd(n){let e=new sx(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dd(n),e.set(s,[o])):r>=a.length?(o=new dd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`,lx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],cx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],fd=new qe,Ir=new k,Nc=new k;function hx(n,e,t){let i=new on,s=new Ve,r=new Ve,a=new et,o=new wi,c=new Ua,l={},u=t.maxTextureSize,f={[Sn]:qt,[qt]:Sn,[it]:it},h=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:ax,fragmentShader:ox}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new ci;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(v,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let p=this.type;this.render=function(M,g,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===au&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Wn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==this.type;I&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(B=>B.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,B=M.length;O<B;O++){let Y=M[O],G=Y.shadow;if(G===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let W=G.getFrameExtents();s.multiply(W),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,G.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===As){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new mt(s.x,s.y,{format:An,type:Xt,minFilter:pt,magFilter:pt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Ot(s.x,s.y,si),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xe,G.map.depthTexture.magFilter=Xe}else Y.isPointLight?(G.map=new Zn(s.x),G.map.depthTexture=new fr(s.x,Ct)):(G.map=new mt(s.x,s.y),G.map.depthTexture=new Ot(s.x,s.y,Ct)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Wi,this.type===yr?(G.map.depthTexture.compareFunction=z?xc:vc,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Xe,G.map.depthTexture.magFilter=Xe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,w);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let ue=0;ue<q;ue++){let Pe=G.getCamera(ue);if(Y.isPointLight){let j=G.camera,ae=G.matrix,xe=Y.distance||j.far;xe!==j.far&&(j.far=xe,j.updateProjectionMatrix()),Ir.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Ir),Nc.copy(j.position),Nc.add(lx[ue]),j.up.copy(cx[ue]),j.lookAt(Nc),j.updateMatrixWorld(),ae.makeTranslation(-Ir.x,-Ir.y,-Ir.z),fd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(fd,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(G.map),n.clear());let j=G.getViewport(ue);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}i=G.getFrustum(ue),y(g,w,Pe,Y,ee,this.type)}G.isPointLightShadow!==!0&&this.type===As&&_(G,w),G.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(D,R,L)};function _(M,g){let w=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new mt(s.x,s.y,{format:An,type:Xt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,w,h,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,w,m,x,null)}function b(M,g,w,D){let R=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=R.uuid,I=g.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let B=O[I];B===void 0&&(B=R.clone(),O[I]=B,g.addEventListener("dispose",T)),R=B}if(R.visible=g.visible,R.wireframe=g.wireframe,D===As?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=w}return R}function y(M,g,w,D,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===As)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let O=e.update(M),B=M.material;if(Array.isArray(B)){let Y=O.groups;for(let G=0,W=Y.length;G<W;G++){let z=Y[G],q=B[z.materialIndex];if(q&&q.visible){let ee=b(M,q,D,L);M.onBeforeShadow(n,M,g,w,O,ee,z),n.renderBufferDirect(w,null,O,ee,M,z),M.onAfterShadow(n,M,g,w,O,ee,z)}}}else if(B.visible){let Y=b(M,B,D,L);M.onBeforeShadow(n,M,g,w,O,Y,null),n.renderBufferDirect(w,null,O,Y,M,null),M.onAfterShadow(n,M,g,w,O,Y,null)}}let I=M.children;for(let O=0,B=I.length;O<B;O++)y(I[O],g,w,D,R,L)}function T(M){M.target.removeEventListener("dispose",T);for(let w in l){let D=l[w],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function ux(n,e){function t(){let N=!1,J=new et,se=null,he=new et(0,0,0,0);return{setMask:function(ve){se!==ve&&!N&&(n.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){N=ve},setClear:function(ve,ye,ze,re,Je){Je===!0&&(ve*=re,ye*=re,ze*=re),J.set(ve,ye,ze,re),he.equals(J)===!1&&(n.clearColor(ve,ye,ze,re),he.copy(J))},reset:function(){N=!1,se=null,he.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,se=null,he=null,ve=null;return{setReversed:function(ye){if(J!==ye){let ze=e.get("EXT_clip_control");ye?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),J=ye;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(ye){ye?oe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!N&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(J&&(ye=Bu[ye]),he!==ye){switch(ye){case ba:n.depthFunc(n.NEVER);break;case Ma:n.depthFunc(n.ALWAYS);break;case wa:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case Sa:n.depthFunc(n.EQUAL);break;case Ta:n.depthFunc(n.GEQUAL);break;case Aa:n.depthFunc(n.GREATER);break;case Ea:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ye}},setLocked:function(ye){N=ye},setClear:function(ye){ve!==ye&&(ve=ye,J&&(ye=1-ye),n.clearDepth(ye))},reset:function(){N=!1,se=null,he=null,ve=null,J=!1}}}function s(){let N=!1,J=null,se=null,he=null,ve=null,ye=null,ze=null,re=null,Je=null;return{setTest:function(Ce){N||(Ce?oe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!N&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,_e,Ke){(se!==Ce||he!==_e||ve!==Ke)&&(n.stencilFunc(Ce,_e,Ke),se=Ce,he=_e,ve=Ke)},setOp:function(Ce,_e,Ke){(ye!==Ce||ze!==_e||re!==Ke)&&(n.stencilOp(Ce,_e,Ke),ye=Ce,ze=_e,re=Ke)},setLocked:function(Ce){N=Ce},setClear:function(Ce){Je!==Ce&&(n.clearStencil(Ce),Je=Ce)},reset:function(){N=!1,J=null,se=null,he=null,ve=null,ye=null,ze=null,re=null,Je=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},f={},h={},m=new WeakMap,v=[],x=null,d=!1,p=null,_=null,b=null,y=null,T=null,M=null,g=null,w=new tt(0,0,0),D=0,R=!1,L=null,U=null,I=null,O=null,B=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,W=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=W>=2);let q=null,ee={},ue=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),j=new et().fromArray(ue),ae=new et().fromArray(Pe);function xe(N,J,se,he){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(N,ye),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<se;ze++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(J+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let ce={};ce[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(gs),gt(!1),Tt(jl),oe(n.CULL_FACE),dt(Wn);function oe(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function De(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Oe(N,J){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[N]===J?!1:(n.bindFramebuffer(N,J),h[N]=J,!0)}function we(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Ye(N,J){let se=v,he=!1;if(N){se=m.get(J),se===void 0&&(se=[],m.set(J,se));let ve=N.textures;if(se.length!==ve.length||se[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,ze=ve.length;ye<ze;ye++)se[ye]=n.COLOR_ATTACHMENT0+ye;se.length=ve.length,he=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,he=!0);he&&n.drawBuffers(se)}function ot(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let je={[qn]:n.FUNC_ADD,[lu]:n.FUNC_SUBTRACT,[cu]:n.FUNC_REVERSE_SUBTRACT};je[hu]=n.MIN,je[uu]=n.MAX;let St={[du]:n.ZERO,[fu]:n.ONE,[pu]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[_u]:n.SRC_ALPHA_SATURATE,[xu]:n.DST_COLOR,[gu]:n.DST_ALPHA,[mu]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[yu]:n.ONE_MINUS_DST_COLOR,[vu]:n.ONE_MINUS_DST_ALPHA,[bu]:n.CONSTANT_COLOR,[Mu]:n.ONE_MINUS_CONSTANT_COLOR,[wu]:n.CONSTANT_ALPHA,[Su]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(N,J,se,he,ve,ye,ze,re,Je,Ce){if(N===Wn){d===!0&&(De(n.BLEND),d=!1);return}if(d===!1&&(oe(n.BLEND),d=!0),N!==ou){if(N!==p||Ce!==R){if((_!==qn||T!==qn)&&(n.blendEquation(n.FUNC_ADD),_=qn,T=qn),Ce)switch(N){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFunc(n.ONE,n.ONE);break;case Jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $l:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",N);break}else switch(N){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jl:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",N);break}b=null,y=null,M=null,g=null,w.set(0,0,0),D=0,p=N,R=Ce}return}ve=ve||J,ye=ye||se,ze=ze||he,(J!==_||ve!==T)&&(n.blendEquationSeparate(je[J],je[ve]),_=J,T=ve),(se!==b||he!==y||ye!==M||ze!==g)&&(n.blendFuncSeparate(St[se],St[he],St[ye],St[ze]),b=se,y=he,M=ye,g=ze),(re.equals(w)===!1||Je!==D)&&(n.blendColor(re.r,re.g,re.b,Je),w.copy(re),D=Je),p=N,R=!1}function Rt(N,J){N.side===it?De(n.CULL_FACE):oe(n.CULL_FACE);let se=N.side===qt;J&&(se=!se),gt(se),N.blending===Es&&N.transparent===!1?dt(Wn):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Tt(N){N!==su?(oe(n.CULL_FACE),N!==U&&(N===jl?n.cullFace(n.BACK):N===ru?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),U=N}function It(N){N!==I&&(G&&n.lineWidth(N),I=N)}function Qt(N,J,se){N?(oe(n.POLYGON_OFFSET_FILL),(O!==J||B!==se)&&(O=J,B=se,a.getReversed()&&(J=-J,se=-se),n.polygonOffset(J,se))):De(n.POLYGON_OFFSET_FILL)}function E(N){N?oe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function le(N){N===void 0&&(N=n.TEXTURE0+Y-1),q!==N&&(n.activeTexture(N),q=N)}function P(N,J,se){se===void 0&&(q===null?se=n.TEXTURE0+Y-1:se=q);let he=ee[se];he===void 0&&(he={type:void 0,texture:void 0},ee[se]=he),(he.type!==N||he.texture!==J)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(N,J||ce[N]),he.type=N,he.texture=J)}function Ne(){let N=ee[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ge(){try{n.compressedTexImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function Fe(){try{n.compressedTexImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function ne(){try{n.texSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function vt(){try{n.texSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function S(){try{n.texStorage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function V(){try{n.texImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function te(){try{n.texImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Q(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function de(N,J){f[N]!==J&&(n.pixelStorei(N,J),f[N]=J)}function pe(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function $(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function K(N,J){let se=l.get(J);se===void 0&&(se=new WeakMap,l.set(J,se));let he=se.get(N);he===void 0&&(he=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,he,he),se.set(N,he))}function fe(N,J,se){let ve=l.get(J).get(N);c[ve]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,se),c[ve]=se)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,ee={},h={},c={},m=new WeakMap,v=[],x=null,d=!1,p=null,_=null,b=null,y=null,T=null,M=null,g=null,w=new tt(0,0,0),D=0,R=!1,L=null,U=null,I=null,O=null,B=null,j.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:De,bindFramebuffer:Oe,getBoundFramebuffer:we,drawBuffers:Ye,useProgram:ot,setBlending:dt,setMaterial:Rt,setFlipSided:gt,setCullFace:Tt,setLineWidth:It,setPolygonOffset:Qt,setScissorTest:E,activeTexture:le,bindTexture:P,unbindTexture:Ne,compressedTexImage2D:Ge,compressedTexImage3D:Fe,texImage2D:V,texImage3D:te,pixelStorei:de,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:S,texSubImage2D:ne,texSubImage3D:vt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:pe,viewport:$,reset:Se}}function dx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,u=new WeakMap,f=new Set,h,m=new WeakMap,v=new Set,x=new FinalizationRegistry(C=>v.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return d?new OffscreenCanvas(C,S):xs("canvas")}function _(C,S,V){let te=1,Q=Ue(C);if((Q.width>V||Q.height>V)&&(te=V/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(te*Q.width),pe=Math.floor(te*Q.height);h===void 0&&(h=p(de,pe));let $=S?p(de,pe):h;return $.width=de,$.height=pe,$.getContext("2d").drawImage(C,0,0,de,pe),Be("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+pe+")."),$}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function b(C){return C.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,S,V,te,Q,de=!1){if(C!==null){if(n[C]!==void 0)return n[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;te&&(pe=e.get("EXT_texture_norm16"),pe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),V===n.SHORT&&pe&&($=pe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),S===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),V===n.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),V===n.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let K=de?rr:at.getTransfer(Q);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=K===ft?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),V===n.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(C,S){let V;return C?S===null||S===Ct||S===Xn?V=n.DEPTH24_STENCIL8:S===si?V=n.DEPTH32F_STENCIL8:S===Cs&&(V=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ct||S===Xn?V=n.DEPTH_COMPONENT24:S===si?V=n.DEPTH_COMPONENT32F:S===Cs&&(V=n.DEPTH_COMPONENT16),V}function w(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==pt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function D(C){let S=new WeakRef(C);i.get(C).__ref=S,v.add(S),x.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(v.delete(S),x.unregister(S))}function L(C){I(C.target)}function U(C){O(C.target)}function I(C){C.removeEventListener("dispose",L),R(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function O(C){C.removeEventListener("dispose",U),R(C),W(C)}function B(){for(let C of v){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):I(S))}v.clear(),f.clear()}function Y(C){let S=i.get(C);if(S.__webglInit===void 0)return;let V=C.source,te=m.get(V);if(te){let Q=te[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(C),Object.keys(te).length===0&&m.delete(V)}i.remove(C)}function G(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let V=C.source,te=m.get(V);delete te[S.__cacheKey],a.memory.textures--}function W(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&I(V),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let de=0;de<S.__webglFramebuffer[Q].length;de++)n.deleteFramebuffer(S.__webglFramebuffer[Q][de]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=C.textures;for(let Q=0,de=te.length;Q<de;Q++){let pe=i.get(te[Q]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(C)}let z=0;function q(){z=0}function ee(){return z}function ue(C){z=C}function Pe(){let C=z;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function j(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ae(C,S){let V=i.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let te=C.image;if(te===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function xe(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){dt(V,C,S);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function ce(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){dt(V,C,S);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function oe(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){Rt(V,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let De={[vs]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Ca]:n.MIRRORED_REPEAT},Oe={[Xe]:n.NEAREST,[Za]:n.NEAREST_MIPMAP_NEAREST,[cc]:n.NEAREST_MIPMAP_LINEAR,[pt]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},we={[Pu]:n.NEVER,[yc]:n.ALWAYS,[Du]:n.LESS,[vc]:n.LEQUAL,[Lu]:n.EQUAL,[xc]:n.GEQUAL,[Nu]:n.GREATER,[Uu]:n.NOTEQUAL};function Ye(C,S){let V=S.magFilter,te=S.minFilter;if(S.type===si&&S.format!==Wi&&S.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((V!==Xe||te!==Xe&&te!==Za)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Xe,te=te!==Xe&&te!==pt&&S.mipmaps.length>0?Za:Xe),n.texParameteri(C,n.TEXTURE_WRAP_S,De[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,De[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,De[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Oe[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Oe[te]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xe||S.minFilter!==cc&&S.minFilter!==ni||S.type===si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ot(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),D(S));let te=S.source,Q=m.get(te);Q===void 0&&(Q={},m.set(te,Q));let de=j(S);if(de!==C.__cacheKey){Q[de]===void 0&&(Q[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[de].usedTimes++;let pe=Q[C.__cacheKey];pe!==void 0&&(Q[C.__cacheKey].usedTimes--,pe.usedTimes===0&&G(S)),C.__cacheKey=de,C.__webglTexture=Q[de].texture}return V}function je(C,S,V){return Math.floor(Math.floor(C/V)/S)}function St(C,S,V,te){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,te,S.data);else{de.sort((Se,N)=>Se.start-N.start);let pe=0;for(let Se=1;Se<de.length;Se++){let N=de[pe],J=de[Se],se=N.start+N.count,he=je(J.start,S.width,4),ve=je(N.start,S.width,4);J.start<=se+1&&he===ve&&je(J.start+J.count-1,S.width,4)===he?N.count=Math.max(N.count,J.start+J.count-N.start):(++pe,de[pe]=J)}de.length=pe+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Se=0,N=de.length;Se<N;Se++){let J=de[Se],se=Math.floor(J.start/4),he=Math.ceil(J.count/4),ve=se%S.width,ye=Math.floor(se/S.width),ze=he,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ve,ye,ze,re,V,te,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function dt(C,S,V){let te=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=n.TEXTURE_3D);let Q=ot(C,S),de=S.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+V);let pe=i.get(de);if(de.version!==pe.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let re=at.getPrimaries(at.workingColorSpace),Je=S.colorSpace===hn?null:at.getPrimaries(S.colorSpace),Ce=S.colorSpace===hn||re===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let K=_(S.image,!1,s.maxTextureSize);K=Ie(S,K);let fe=r.convert(S.format,S.colorSpace),Se=r.convert(S.type),N=M(S.internalFormat,fe,Se,S.normalized,S.colorSpace,S.isVideoTexture);Ye(te,S);let J,se=S.mipmaps,he=S.isVideoTexture!==!0,ve=pe.__version===void 0||Q===!0,ye=de.dataReady,ze=w(S,K);if(S.isDepthTexture)N=g(S.format===Zi,S.type),ve&&(he?t.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,fe,Se,null));else if(S.isDataTexture)if(se.length>0){he&&ve&&t.texStorage2D(n.TEXTURE_2D,ze,N,se[0].width,se[0].height);for(let re=0,Je=se.length;re<Je;re++)J=se[re],he?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,fe,Se,J.data):t.texImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,fe,Se,J.data);S.generateMipmaps=!1}else he?(ve&&t.texStorage2D(n.TEXTURE_2D,ze,N,K.width,K.height),ye&&St(S,K,fe,Se)):t.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,fe,Se,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,N,se[0].width,se[0].height,K.depth);for(let re=0,Je=se.length;re<Je;re++)if(J=se[re],S.format!==ri)if(fe!==null)if(he){if(ye)if(S.layerUpdates.size>0){let Ce=Ec(J.width,J.height,S.format,S.type);for(let _e of S.layerUpdates){let Ke=J.data.subarray(_e*Ce/J.data.BYTES_PER_ELEMENT,(_e+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,_e,J.width,J.height,1,fe,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,K.depth,fe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,N,J.width,J.height,K.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,K.depth,fe,Se,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,N,J.width,J.height,K.depth,0,fe,Se,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&ve&&t.texStorage2D(n.TEXTURE_2D,ze,N,se[0].width,se[0].height);for(let re=0,Je=se.length;re<Je;re++)J=se[re],S.format!==ri?fe!==null?he?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,fe,Se,J.data):t.texImage2D(n.TEXTURE_2D,re,N,J.width,J.height,0,fe,Se,J.data)}else if(S.isDataArrayTexture)if(he){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,N,K.width,K.height,K.depth),ye)if(S.layerUpdates.size>0){let re=Ec(K.width,K.height,S.format,S.type);for(let Je of S.layerUpdates){let Ce=K.data.subarray(Je*re/K.data.BYTES_PER_ELEMENT,(Je+1)*re/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,fe,Se,Ce)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,Se,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,fe,Se,K.data);else if(S.isData3DTexture)he?(ve&&t.texStorage3D(n.TEXTURE_3D,ze,N,K.width,K.height,K.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,Se,K.data)):t.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,fe,Se,K.data);else if(S.isFramebufferTexture){if(ve)if(he)t.texStorage2D(n.TEXTURE_2D,ze,N,K.width,K.height);else{let re=K.width,Je=K.height;for(let Ce=0;Ce<ze;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,N,re,Je,0,fe,Se,null),re>>=1,Je>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==re){re.appendChild(K),f.add(S),re.onpaint=Ke=>{let Pt=Ke.changedElements;for(let Ci of f)Pt.includes(Ci.image)&&(Ci.needsUpdate=!0)},re.requestPaint();return}let Je;try{Je=re.getElementImageDefaultSize(K)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;re.requestPaint();return}let Ce=Math.ceil(Je.width),_e=Math.ceil(Je.height);if(Ce===0||_e===0)return;(ve||C.__width!==Ce||C.__height!==_e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ce,_e,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ce,C.__height=_e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ce,height:_e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&ve){let re=Ue(se[0]);t.texStorage2D(n.TEXTURE_2D,ze,N,re.width,re.height)}for(let re=0,Je=se.length;re<Je;re++)J=se[re],he?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe,Se,J):t.texImage2D(n.TEXTURE_2D,re,N,fe,Se,J);S.generateMipmaps=!1}else if(he){if(ve){let re=Ue(K);t.texStorage2D(n.TEXTURE_2D,ze,N,re.width,re.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Se,K)}else t.texImage2D(n.TEXTURE_2D,0,N,fe,Se,K);b(S)&&S.mipmapsAutoUpdate===!0&&y(te),pe.__version=de.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Rt(C,S,V){if(S.image.length!==6)return;let te=ot(C,S),Q=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let de=i.get(Q);if(Q.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+V);let pe=at.getPrimaries(at.workingColorSpace),$=S.colorSpace===hn?null:at.getPrimaries(S.colorSpace),K=S.colorSpace===hn||pe===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Se=S.image[0]&&S.image[0].isDataTexture,N=[];for(let _e=0;_e<6;_e++)!fe&&!Se?N[_e]=_(S.image[_e],!0,s.maxCubemapSize):N[_e]=Se?S.image[_e].image:S.image[_e],N[_e]=Ie(S,N[_e]);let J=N[0],se=r.convert(S.format,S.colorSpace),he=r.convert(S.type),ve=M(S.internalFormat,se,he,S.normalized,S.colorSpace),ye=S.isVideoTexture!==!0,ze=de.__version===void 0||te===!0,re=Q.dataReady,Je=w(S,J);Ye(n.TEXTURE_CUBE_MAP,S);let Ce;if(S.isDepthTexture){if(ve=g(S.format===Zi,S.type),ze)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,J.width,J.height,0,se,he,null)}else if(fe){ye&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ve,J.width,J.height);for(let _e=0;_e<6;_e++){Ce=N[_e].mipmaps;for(let Ke=0;Ke<Ce.length;Ke++){let Pt=Ce[Ke];S.format!==ri?se!==null?ye?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,Pt.width,Pt.height,se,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,ve,Pt.width,Pt.height,0,Pt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,Pt.width,Pt.height,se,he,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,ve,Pt.width,Pt.height,0,se,he,Pt.data)}}}else{if(Ce=S.mipmaps,ye&&ze){Ce.length>0&&Je++;let _e=Ue(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Se){ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,N[_e].width,N[_e].height,se,he,N[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,N[_e].width,N[_e].height,0,se,he,N[_e].data);for(let Ke=0;Ke<Ce.length;Ke++){let Ci=Ce[Ke].image[_e].image;ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,Ci.width,Ci.height,se,he,Ci.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,ve,Ci.width,Ci.height,0,se,he,Ci.data)}}else{ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,se,he,N[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,se,he,N[_e]);for(let Ke=0;Ke<Ce.length;Ke++){let Pt=Ce[Ke];ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,se,he,Pt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,ve,se,he,Pt.image[_e])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),de.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function gt(C,S,V,te,Q,de){let pe=r.convert(V.format,V.colorSpace),$=r.convert(V.type),K=M(V.internalFormat,pe,$,V.normalized,V.colorSpace),fe=i.get(S),Se=i.get(V);if(Se.__renderTarget=S,!fe.__hasExternalTextures){let N=Math.max(1,S.width>>de),J=Math.max(1,S.height>>de);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,K,N,J,S.depth,0,pe,$,null):t.texImage2D(Q,de,K,N,J,0,pe,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ne(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,Se.__webglTexture,0,Fe(S)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,Se.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(C,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let te=S.depthTexture,Q=te&&te.isDepthTexture?te.type:null,de=g(S.stencilBuffer,Q),pe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ne(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(S),de,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(S),de,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,de,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,C)}else{let te=S.textures;for(let Q=0;Q<te.length;Q++){let de=te[Q],pe=r.convert(de.format,de.colorSpace),$=r.convert(de.type),K=M(de.internalFormat,pe,$,de.normalized,de.colorSpace);ne(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(S),K,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(S),K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(C,S,V){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(S.depthTexture);Q.__renderTarget=S;let de=te?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),te?oe(S.depthTexture,0):ae(S.depthTexture,0);let pe=Q.__webglTexture,$=Fe(S),K=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,fe=S.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Wi)ne(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,pe,0);else if(S.depthTexture.format===Zi)ne(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,K,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,fe,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(C){let S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=te}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let te=0;te<6;te++)It(S.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?It(S.__webglFramebuffer[0],C,0):It(S.__webglFramebuffer,C,0);else if(V){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=n.createRenderbuffer(),Tt(S.__webglDepthbuffer[te],C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Tt(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function E(C,S,V){let te=i.get(C);S!==void 0&&gt(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Qt(C)}function le(C){let S=C.texture,V=i.get(C),te=i.get(S);C.addEventListener("dispose",U),D(C);let Q=C.textures,de=C.isWebGLCubeRenderTarget===!0,pe=Q.length>1;if(pe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=S.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)V.__webglFramebuffer[$][K]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(pe)for(let $=0,K=Q.length;$<K;$++){let fe=i.get(Q[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ne(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let fe=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),N=M(K.internalFormat,fe,Se,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),J=Fe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)gt(V.__webglFramebuffer[$][K],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else gt(V.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,K=Q.length;$<K;$++){let fe=Q[$],Se=i.get(fe),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Se.__webglTexture),Ye(N,fe),gt(V.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+$,N,0),b(fe)&&y(N)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),Ye($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)gt(V.__webglFramebuffer[K],C,S,n.COLOR_ATTACHMENT0,$,K);else gt(V.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,$,0);b(S)?y($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qt(C)}function P(C){let S=C.textures;for(let V=0,te=S.length;V<te;V++){let Q=S[V];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let de=T(C),pe=i.get(Q).__webglTexture;t.bindTexture(de,pe),y(de),t.unbindTexture()}}}let Ne=[];function Ge(C){if(C.samples>0){if(ne(C)===!1){let S=C.textures,V=C.width,te=C.height,Q=n.COLOR_BUFFER_BIT,de=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),$=S.length>1;if($)for(let fe=0;fe<S.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Se=i.get(S[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,V,te,0,0,V,te,Q,n.NEAREST),c===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ne.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<S.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Se=i.get(S[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Fe(C){return Math.min(s.maxSamples,C.samples)}function ne(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Ie(C,S){let V=C.colorSpace,te=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==sr&&V!==hn&&(at.getTransfer(V)===ft?(te!==ri||Q!==zt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",V)),S}function Ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=q,this.getTextureUnits=ee,this.setTextureUnits=ue,this.setTexture2D=ae,this.setTexture2DArray=xe,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=E,this.setupRenderTarget=le,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ne,this.dispose=B}function fx(n,e){function t(i,s=hn){let r,a=at.getTransfer(s);if(i===zt)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hc)return n.BYTE;if(i===uc)return n.SHORT;if(i===Cs)return n.UNSIGNED_SHORT;if(i===ja)return n.INT;if(i===Ct)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Xt)return n.HALF_FLOAT;if(i===pc)return n.ALPHA;if(i===mc)return n.RGB;if(i===ri)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===Rs)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===An)return n.RG;if(i===Qa)return n.RG_INTEGER;if(i===eo)return n.RGBA_INTEGER;if(i===wr||i===Sr||i===Tr||i===Ar)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===to||i===io||i===no||i===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo||i===lo||i===co||i===Er||i===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lo)return r.COMPRESSED_R11_EAC;if(i===co)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Er)return r.COMPRESSED_RG11_EAC;if(i===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===yo||i===_o||i===bo||i===Mo||i===wo||i===So||i===To)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===To)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ao||i===Eo||i===Co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ao)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ro||i===Io||i===Cr||i===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $e({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,v=null,x=typeof XRWebGLBinding<"u",d=new Gc,p={},_=t.getContextAttributes(),b=null,y=null,T=[],M=[],g=new Ve,w=null,D=null,R=new Wt;R.viewport=new et;let L=new Wt;L.viewport=new et;let U=[R,L],I=new Xa,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=T[j];return ae===void 0&&(ae=new Ms,T[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=T[j];return ae===void 0&&(ae=new Ms,T[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=T[j];return ae===void 0&&(ae=new Ms,T[j]=ae),ae.getHandSpace()};function Y(j){let ae=M.indexOf(j.inputSource);if(ae===-1)return;let xe=T[ae];xe!==void 0&&(xe.update(j.inputSource,j.frame,l||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let j=0;j<T.length;j++){let ae=M[j];ae!==null&&(M[j]=null,T[j].disconnect(ae))}O=null,B=null,d.reset();for(let j in p)delete p[j];if(e.setRenderTarget(b),m=null,h=null,f=null,s=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ce=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?Zi:Wi,ce=_.stencil?Xn:Ct);let De={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(De),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new mt(h.textureWidth,h.textureHeight,{format:ri,type:zt,depthTexture:new Ot(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new mt(m.framebufferWidth,m.framebufferHeight,{format:ri,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(j){for(let ae=0;ae<j.removed.length;ae++){let xe=j.removed[ae],ce=M.indexOf(xe);ce>=0&&(M[ce]=null,T[ce].disconnect(xe))}for(let ae=0;ae<j.added.length;ae++){let xe=j.added[ae],ce=M.indexOf(xe);if(ce===-1){for(let De=0;De<T.length;De++)if(De>=M.length){M.push(xe),ce=De;break}else if(M[De]===null){M[De]=xe,ce=De;break}if(ce===-1)break}let oe=T[ce];oe&&oe.connect(xe)}}function z(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ae=j.near,xe=j.far;d.texture!==null&&(d.depthNear>0&&(ae=d.depthNear),d.depthFar>0&&(xe=d.depthFar)),I.near=L.near=R.near=ae,I.far=L.far=R.far=xe,(O!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,B=I.far),I.layers.mask=j.layers.mask|6,R.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let ce=j.parent,oe=I.cameras;z(I,ce);for(let De=0;De<oe.length;De++)z(oe[De],ce);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),q(j,I,ce)};function q(j,ae,xe){xe===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_s*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(j){c=j,h!==null&&(h.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let ee=null;function ue(j,ae){if(u=ae.getViewerPose(l||a),v=ae,u!==null){let xe=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ce=!1;xe.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let we=0;we<xe.length;we++){let Ye=xe[we],ot=null;if(m!==null)ot=m.getViewport(Ye);else{let St=f.getViewSubImage(h,Ye);ot=St.viewport,we===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let je=U[we];je===void 0&&(je=new Wt,je.layers.enable(we),je.viewport=new et,U[we]=je),je.matrix.fromArray(Ye.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ye.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ot.x,ot.y,ot.width,ot.height),we===0&&(I.matrix.copy(je.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(je)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let we=f.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&d.init(we,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let we=0;we<xe.length;we++){let Ye=xe[we].camera;if(Ye){let ot=p[Ye];ot||(ot=new pr,p[Ye]=ot);let je=f.getCameraImage(Ye);ot.sourceTexture=je}}}}for(let xe=0;xe<T.length;xe++){let ce=M[xe],oe=T[xe];ce!==null&&oe!==void 0&&oe.update(ce,ae,l||a)}ee&&ee(j,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}let Pe=new pd;Pe.setAnimationLoop(ue),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}},gx=new qe,Sd=new We;Sd.set(-1,0,0,0,1,0,0,0,1);function vx(n,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Sc(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,y)):p.isMeshMatcapMaterial?(r(d,p),v(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?c(d,p,_,b):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===qt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===qt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,y=_.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Sd),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,_,b){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=b*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let _=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xx(n,e,t,i){let s={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(v(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",d));let T=b.program;i.updateUBOMapping(_,T);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let b=n.createBuffer(),y=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,g=y.length;M<g;M++){let w=y[M];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)u(w[D],M,D,T);else u(w,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,y,T){if(h(_,b,y,T)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let D=0;D<g.length;D++){let R=g[D],L=x(R,!0);f(R,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function h(_,b,y,T){let M=_.value,g=b+"_"+y;if(Array.isArray(M)){T[g]===void 0&&(T[g]=[]);let w=T[g],D=!1;for(let R=0;R<M.length;R++)m(M[R],w,R)===!0&&(D=!0);return D}return m(M,T,g)}function m(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let T=b[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function v(_){let b=_.uniforms,y=0,T=16;for(let g=0,w=b.length;g<w;g++){let D=Array.isArray(b[g])?b[g]:[b[g]];for(let R=0,L=D.length;R<L;R++){let U=D[R],I=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(b[g])||Array.isArray(U.value),B=y;for(let G=0,W=I.length;G<W;G++){let z=I[G],q=x(z,O),ee=y%T,ue=ee%q.boundary,Pe=ee+ue;y+=ue,Pe!==0&&T-Pe<q.storage&&(y+=T-Pe),G===0&&(B=y),y+=q.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let M=y%T;return M>0&&(y+=T-M),_.__size=y,_.__cache={},this}function x(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(_){let b=_.target;b.removeEventListener("dispose",d),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function _x(){return ji===null&&(ji=new Hn(yx,16,16,An,Xt),ji.name="DFG_LUT",ji.minFilter=pt,ji.magFilter=pt,ji.wrapS=Gi,ji.wrapT=Gi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Oo=class{constructor(e={}){let{canvas:t=Ou(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=zt}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let x=m,d=new Set([eo,Qa,Ka]),p=new Set([zt,Ct,Cs,Xn,Ja,$a]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,g=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,I=null,O=null,B=null;this._outputColorSpace=mi;let Y=0,G=0,W=null,z=-1,q=null,ee=new et,ue=new et,Pe=null,j=new tt(0),ae=0,xe=t.width,ce=t.height,oe=1,De=null,Oe=null,we=new et(0,0,xe,ce),Ye=new et(0,0,xe,ce),ot=!1,je=new on,St=new La,dt=!1,Rt=!1,gt=new qe,Tt=new k,It=new et,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function le(){return W===null?oe:1}let P=i;function Ne(A,F){return t.getContext(A,F)}let Ge,Fe,ne,vt,Ie,Ue,C,S,V,te,Q,de,pe,$,K,fe,Se,N,J,se,he,ve,ye;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){let F="webgl2";if(P=Ne(F,A),P===null)throw Ne(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke("WebGLRenderer: "+A.message),A}function ze(){Ge=new P0(P),Ge.init(),he=new fx(P,Ge),Fe=new _0(P,Ge,e,he),ne=new ux(P,Ge),Fe.reversedDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),I=P.createFramebuffer(),O=P.createFramebuffer(),B=P.createFramebuffer(),vt=new N0(P),Ie=new $v,Ue=new dx(P,Ge,ne,Ie,Fe,he,vt),C=new I0(R),S=new Lp(P),ve=new x0(P,S),V=new D0(P,S,vt,ve),te=new F0(P,V,S,ve,vt),N=new U0(P,Fe,Ue),K=new b0(Ie),Q=new Jv(R,C,Ge,Fe,ve,K),de=new vx(R,Ie),pe=new Qv,$=new rx(Ge),Se=new v0(R,C,ne,te,v,c),fe=new hx(R,te,Fe),ye=new xx(P,vt,Fe,ne),J=new y0(P,Ge,vt),se=new L0(P,Ge,vt),vt.programs=Q.programs,R.capabilities=Fe,R.extensions=Ge,R.properties=Ie,R.renderLists=pe,R.shadowMap=fe,R.state=ne,R.info=vt}x!==zt&&(D=new z0(x,t.width,t.height,o,s,r));let re=new Hc(R,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(A){A===void 0||A===oe||(oe=A,this.setSize(xe,ce,!1))},this.getSize=function(A){return A.set(xe,ce)},this.setSize=function(A,F,Z=!0){if(re.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=A,ce=F,t.width=Math.floor(A*oe),t.height=Math.floor(F*oe),Z===!0&&(t.style.width=A+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(xe*oe,ce*oe).floor()},this.setDrawingBufferSize=function(A,F,Z){xe=A,ce=F,oe=Z,t.width=Math.floor(A*Z),t.height=Math.floor(F*Z),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===zt){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,F,Z,H){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,F,Z,H),ne.viewport(ee.copy(we).multiplyScalar(le()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,F,Z,H){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,F,Z,H),ne.scissor(ue.copy(Ye).multiplyScalar(le()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){ne.setScissorTest(ot=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let H=0;if(A){let X=!1;if(W!==null){let me=W.texture.format;X=d.has(me)}if(X){let me=W.texture.type,Te=p.has(me),ge=Se.getClearColor(),Me=Se.getClearAlpha(),Le=ge.r,He=ge.g,rt=ge.b;Te?(_[0]=Le,_[1]=He,_[2]=rt,_[3]=Me,P.clearBufferuiv(P.COLOR,0,_)):(b[0]=Le,b[1]=He,b[2]=rt,b[3]=Me,P.clearBufferiv(P.COLOR,0,b))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D!==null&&D.dispose(),Se.dispose(),pe.dispose(),$.dispose(),Ue.dispose(),Ie.dispose(),C.dispose(),te.dispose(),V.dispose(),ve.dispose(),ye.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",_h),re.removeEventListener("sessionend",bh),Dn.stop()};function Je(A){A.preventDefault(),bc("WebGLRenderer: Context Lost."),L=!0}function Ce(){bc("WebGLRenderer: Context Restored."),L=!1;let A=vt.autoReset,F=fe.enabled,Z=fe.autoUpdate,H=fe.needsUpdate,X=fe.type;ze(),vt.autoReset=A,fe.enabled=F,fe.autoUpdate=Z,fe.needsUpdate=H,fe.type=X}function _e(A){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let F=A.target;F.removeEventListener("dispose",Ke),Pt(F)}function Pt(A){Ci(A),Ie.remove(A)}function Ci(A){let F=Ie.get(A).programs;F!==void 0&&(F.forEach(function(Z){Q.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,H,X,me){F===null&&(F=Qt);let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,ge=If(A,F,Z,H,X);ne.setMaterial(H,Te);let Me=Z.index,Le=1;if(H.wireframe===!0){if(Me=V.getWireframeAttribute(Z),Me===void 0)return;Le=2}let He=Z.drawRange,rt=Z.attributes.position,Ee=He.start*Le,nt=(He.start+He.count)*Le;me!==null&&(Ee=Math.max(Ee,me.start*Le),nt=Math.min(nt,(me.start+me.count)*Le)),Me!==null?(Ee=Math.max(Ee,0),nt=Math.min(nt,Me.count)):rt!=null&&(Ee=Math.max(Ee,0),nt=Math.min(nt,rt.count));let At=nt-Ee;if(At<0||At===1/0)return;ve.setup(X,H,ge,Z,Me);let _t,xt=J;if(Me!==null&&(_t=S.get(Me),xt=se,xt.setIndex(_t)),X.isMesh)H.wireframe===!0?(ne.setLineWidth(H.wireframeLinewidth*le()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(X.isLine){let Zt=H.linewidth;Zt===void 0&&(Zt=1),ne.setLineWidth(Zt*le()),X.isLineSegments?xt.setMode(P.LINES):X.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else X.isPoints?xt.setMode(P.POINTS):X.isSprite&&xt.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Zt=X._multiDrawStarts,Ae=X._multiDrawCounts,ei=X._multiDrawCount,ht=Me?S.get(Me).bytesPerElement:1,Ln=Ie.get(H).currentProgram.getUniforms();for(let jt=0;jt<ei;jt++)Ln.setValue(P,"_gl_DrawID",jt),xt.render(Zt[jt]/ht,Ae[jt])}else if(X.isInstancedMesh)xt.renderInstances(Ee,At,X.count);else if(Z.isInstancedBufferGeometry){let Zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,Zt);xt.renderInstances(Ee,At,Ae)}else xt.render(Ee,At)};function yh(A,F,Z,H){U!==null&&A.isNodeMaterial&&U.setObject(H,A),dt===!0&&K.setState(A,Z,!1),A.transparent===!0&&A.side===it&&A.forceSinglePass===!1?(A.side=qt,A.needsUpdate=!0,Zs(A,F,H),A.side=Sn,A.needsUpdate=!0,Zs(A,F,H),A.side=it):Zs(A,F,H)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),U!==null&&U.renderStart(A,F,Z),M=$.get(Z),M.init(F),w.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Rt),dt===!0&&K.setGlobalState(this.clippingPlanes,F),U!==null&&fe.render(M.state.shadowsArray,Z,F);let H=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];yh(ge,Z,F,X),H.add(ge)}else yh(me,Z,F,X),H.add(me)}),M=w.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(A,F,Z=null){let H=this.compile(A,F,Z);return new Promise(X=>{function me(){if(H.forEach(function(Te){let Me=Ie.get(Te).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Te)}),H.size===0){X(A);return}setTimeout(me,10)}Ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let _l=null;function Cf(A){_l&&_l(A)}function _h(){Dn.stop()}function bh(){Dn.start()}let Dn=new pd;Dn.setAnimationLoop(Cf),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(A){_l=A,re.setAnimationLoop(A),A===null?Dn.stop():Dn.start()},re.addEventListener("sessionstart",_h),re.addEventListener("sessionend",bh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,F);let Z=re.enabled===!0&&re.isPresenting===!0,H=D!==null&&(W===null||Z)&&D.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,W),M=$.get(A,w.length),M.init(F),M.state.textureUnits=Ue.getTextureUnits(),w.push(M),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):je.setFromProjectionMatrix(gt,bi,F.reversedDepth),Rt=this.localClippingEnabled,dt=K.init(this.clippingPlanes,Rt),T=pe.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&bl(Te,F,-1/0,R.sortObjects)}bl(A,F,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(De,Oe),E=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,E&&Se.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&K.beginShadows();let X=M.state.shadowsArray;if(fe.render(X,A,F),dt===!0&&K.endShadows(),(H&&D.hasRenderPass())===!1){let Te=T.opaque,ge=T.transmissive;if(M.setupLights(),F.isArrayCamera){let Me=F.cameras;if(ge.length>0)for(let Le=0,He=Me.length;Le<He;Le++){let rt=Me[Le];wh(Te,ge,A,rt)}E&&Se.render(A);for(let Le=0,He=Me.length;Le<He;Le++){let rt=Me[Le];Mh(T,A,rt,rt.viewport)}}else ge.length>0&&wh(Te,ge,A,F),E&&Se.render(A),Mh(T,A,F)}W!==null&&G===0&&(Ue.updateMultisampleRenderTarget(W),Ue.updateRenderTargetMipmap(W)),H&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ve.resetDefaultState(),z=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],Ue.setTextureUnits(M.state.textureUnits),dt===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,U!==null&&U.renderEnd()};function bl(A,F,Z,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Te=F.isArrayCamera?St:je;if(!A.frustumCulled||A.intersectsFrustum(Te)){H&&It.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);let ge=te.update(A),Me=A.material;Me.visible&&T.push(A,ge,Me,Z,It.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=F.isArrayCamera?St:je;if(!A.frustumCulled||A.intersectsFrustum(Te)){let ge=te.update(A),Me=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),It.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),It.copy(ge.boundingSphere.center)),It.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let Le=ge.groups;for(let He=0,rt=Le.length;He<rt;He++){let Ee=Le[He],nt=Me[Ee.materialIndex];nt&&nt.visible&&T.push(A,ge,nt,Z,It.z,Ee,F)}}else Me.visible&&T.push(A,ge,Me,Z,It.z,null,F)}}}let me=A.children;for(let Te=0,ge=me.length;Te<ge;Te++)bl(me[Te],F,Z,H)}function Mh(A,F,Z,H){let{opaque:X,transmissive:me,transparent:Te}=A;M.setupLightsView(Z),dt===!0&&K.setGlobalState(R.clippingPlanes,Z),H&&ne.viewport(ee.copy(H)),X.length>0&&Wr(X,F,Z),me.length>0&&Wr(me,F,Z),Te.length>0&&Wr(Te,F,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function wh(A,F,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ee=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new mt(1,1,{generateMipmaps:!0,type:Ee?Xt:zt,minFilter:ni,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let me=M.state.transmissionRenderTarget[H.id],Te=H.viewport||ee;me.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(j),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),E&&Se.render(Z);let He=R.toneMapping;R.toneMapping=Yi;let rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),dt===!0&&K.setGlobalState(R.clippingPlanes,H),Wr(A,Z,H),Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let nt=0,At=F.length;nt<At;nt++){let _t=F[nt],{object:xt,geometry:Zt,material:Ae,group:ei}=_t;if(Ae.side===it&&xt.layers.test(H.layers)){let ht=Ae.side;Ae.side=qt,Ae.needsUpdate=!0,Sh(xt,Z,H,Zt,Ae,ei),Ae.side=ht,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ue.updateMultisampleRenderTarget(me),Ue.updateRenderTargetMipmap(me))}R.setRenderTarget(ge,Me,Le),R.setClearColor(j,ae),rt!==void 0&&(H.viewport=rt),R.toneMapping=He}function Wr(A,F,Z){let H=F.isScene===!0?F.overrideMaterial:null;for(let X=0,me=A.length;X<me;X++){let Te=A[X],{object:ge,geometry:Me,group:Le}=Te,He=Te.material;He.allowOverride===!0&&H!==null&&(He=H),ge.layers.test(Z.layers)&&Sh(ge,F,Z,Me,He,Le)}}function Sh(A,F,Z,H,X,me){U!==null&&X.isNodeMaterial&&U.setObject(A,X),A.onBeforeRender(R,F,Z,H,X,me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,F,Z,H,A,me),X.transparent===!0&&X.side===it&&X.forceSinglePass===!1?(X.side=qt,X.needsUpdate=!0,R.renderBufferDirect(Z,F,H,X,A,me),X.side=Sn,X.needsUpdate=!0,R.renderBufferDirect(Z,F,H,X,A,me),X.side=it):R.renderBufferDirect(Z,F,H,X,A,me),A.onAfterRender(R,F,Z,H,X,me)}function Th(A){let F=0;for(let Z of A)Z.texture!==null&&F++;return F}function Zs(A,F,Z){F.isScene!==!0&&(F=Qt);let H=Ie.get(A),X=M.state.lights,me=M.state.shadowsArray,Te=X.state.version,ge=Q.getParameters(A,X.state,me,F,Z,M.state.lightProbeGridArray),Me=Q.getProgramCacheKey(ge),Le=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=C.get(A.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Ke),Le=new Map,H.programs=Le,H.programVariants=new Map);let rt=Le.get(Me);if(rt!==void 0){if(H.currentProgram===rt&&H.lightsStateVersion===Te)return Eh(A,ge),rt}else ge.uniforms=Q.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Z,ge),A.onBeforeCompile(ge,R),rt=Q.acquireProgram(ge,Me),Le.set(Me,rt),H.uniforms=ge.uniforms;let Ee=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=K.uniform),Eh(A,ge),H.needsLights=Df(A),H.lightsStateVersion=Te,H.needsLights&&(Ee.ambientLightColor.value=X.state.ambient,Ee.sunLights.value=X.state.sun,Ee.sunLightShadows.value=X.state.sunShadow,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.sunShadowMatrix.value=X.state.sunShadowMatrix,Ee.sunShadowCascade.value=X.state.sunShadowCascade,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=Th(M.state.lightProbeGridArray),H.currentProgram=rt,H.uniformsList=null,rt}function Rf(A,F,Z,H,X){let me=Ie.get(A),Te=me.currentProgram.id+","+H+","+X,ge=me.programVariants.get(Te);return ge===void 0?(ge=Zs(A,F,Z),me.programVariants.set(Te,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=X),ge}function Ah(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Eh(A,F){let Z=Ie.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function If(A,F,Z,H,X){F.isScene!==!0&&(F=Qt),Ue.resetTextureUnits();let me=F.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,ge=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:at.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=C.get(H.envMap||Te,Me),He=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,rt=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,At=!!Z.morphAttributes.color,_t=Yi;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(_t=R.toneMapping);let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Zt=xt!==void 0?xt.length:0,Ae=Ie.get(H),ei=M.state.lights;if(dt===!0&&(Rt===!0||A!==q)){let bt=A===q&&H.id===z;K.setState(H,A,bt)}let ht=!1,Ln=!1;H.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==ei.state.version||X.isBatchedMesh&&Ae.batching===!1||!X.isBatchedMesh&&Ae.batching===!0||X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ae.instancing===!1||!X.isInstancedMesh&&Ae.instancing===!0||X.isSkinnedMesh&&Ae.skinning===!1||!X.isSkinnedMesh&&Ae.skinning===!0||X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null||Ae.envMap!==Le||H.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==K.numPlanes||Ae.numIntersection!==K.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==rt||Ae.morphTargets!==Ee||Ae.morphNormals!==nt||Ae.morphColors!==At||Ae.morphTargetsCount!==Zt||Ae.numLightProbeGrids!==Th(M.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==ge||Ae.toneMapping!==_t)&&(Ln=!0):(ht=!0,Ae.__version=H.version);let jt=Ae.currentProgram;(ht===!0||Ln===!0)&&(jt=Ln===!0?Rf(H,F,X,ge,_t):Zs(H,F,X),U&&H.isNodeMaterial&&U.onUpdateProgram(H,jt,Ae));let qr=!1,pn=!1,Nn=!1,ct=jt.getUniforms(),Vt=Ae.uniforms;if(ne.useProgram(jt.program)&&(qr=!0,pn=!0,Nn=!0),H.id!==z&&(z=H.id,pn=!0),qr||q!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ct.setValue(P,"projectionMatrix",A.projectionMatrix),ct.setValue(P,"viewMatrix",A.matrixWorldInverse);let Ut=ct.map.cameraPosition;Ut!==void 0&&Ut.setValue(P,Tt.setFromMatrixPosition(A.matrixWorld)),Fe.logarithmicDepthBuffer&&ct.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ct.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,pn=!0,Nn=!0)}if(Ae.needsLights&&(ei.state.sunShadowMap.length>0&&ct.setValue(P,"sunShadowMap",ei.state.sunShadowMap,Ue),ei.state.directionalShadowMap.length>0&&ct.setValue(P,"directionalShadowMap",ei.state.directionalShadowMap,Ue),ei.state.spotShadowMap.length>0&&ct.setValue(P,"spotShadowMap",ei.state.spotShadowMap,Ue),ei.state.pointShadowMap.length>0&&ct.setValue(P,"pointShadowMap",ei.state.pointShadowMap,Ue)),X.isSkinnedMesh){ct.setOptional(P,X,"bindMatrix"),ct.setOptional(P,X,"bindMatrixInverse");let bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ct.setValue(P,"boneTexture",bt.boneTexture,Ue))}X.isBatchedMesh&&(ct.setOptional(P,X,"batchingTexture"),ct.setValue(P,"batchingTexture",X._matricesTexture,Ue),ct.setOptional(P,X,"batchingIdTexture"),ct.setValue(P,"batchingIdTexture",X._indirectTexture,Ue),ct.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(P,"batchingColorTexture",X._colorsTexture,Ue));let Ri=Z.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&N.update(X,Z,jt),(pn||Ae.receiveShadow!==X.receiveShadow)&&(Ae.receiveShadow=X.receiveShadow,ct.setValue(P,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Vt.envMapIntensity.value=F.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=_x()),pn){if(ct.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&Pf(Vt,Nn),me&&H.fog===!0&&de.refreshFogUniforms(Vt,me),de.refreshMaterialUniforms(Vt,H,oe,ce,M.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let bt=y,Ut=0;for(let ki of M.state.lightProbeGridArray)ki.texture!==null&&(bt.textures[Ut]=ki.texture,bt.min[Ut]=ki.boundingBox.min,bt.max[Ut]=ki.boundingBox.max,bt.resolution[Ut]=ki.resolution,bt.intensity[Ut]=ki.intensity,Ut++);for(let ki in bt)bt[ki].length=Ut;Vt.probesSH.value=bt.textures,Vt.probesMin.value=bt.min,Vt.probesMax.value=bt.max,Vt.probesResolution.value=bt.resolution,Vt.probesIntensity.value=bt.intensity}Ps.upload(P,Ah(Ae),Vt,Ue)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ps.upload(P,Ah(Ae),Vt,Ue),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ct.setValue(P,"center",X.center),ct.setValue(P,"modelViewMatrix",X.modelViewMatrix),ct.setValue(P,"normalMatrix",X.normalMatrix),ct.setValue(P,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let bt=H.uniformsGroups;for(let Ut=0,ki=bt.length;Ut<ki;Ut++){let Rh=bt[Ut];ye.update(Rh,jt),ye.bind(Rh,jt)}}return jt}function Pf(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Df(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,F,Z){let H=Ie.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ie.get(A.texture).__webglTexture=F,Ie.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Z=Ie.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){W=A,Y=F,G=Z;let H=null,X=!1,me=!1;if(A){let ge=Ie.get(A);if(ge.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(P.FRAMEBUFFER,ge.__webglFramebuffer),ee.copy(A.viewport),ue.copy(A.scissor),Pe=A.scissorTest,ne.viewport(ee),ne.scissor(ue),ne.setScissorTest(Pe),z=-1;return}else if(ge.__webglFramebuffer===void 0)Ue.setupRenderTarget(A);else if(ge.__hasExternalTextures)Ue.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&Ie.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Le=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?H=Le[F][Z]:H=Le[F],X=!0):A.samples>0&&Ue.useMultisampledRTT(A)===!1?H=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[Z]:H=Le,ee.copy(A.viewport),ue.copy(A.scissor),Pe=A.scissorTest}else ee.copy(we).multiplyScalar(oe).round(),ue.copy(Ye).multiplyScalar(oe).round(),Pe=ot;if(Z!==0&&(H=I),ne.bindFramebuffer(P.FRAMEBUFFER,H)&&ne.drawBuffers(A,H),ne.viewport(ee),ne.scissor(ue),ne.setScissorTest(Pe),X){let ge=Ie.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,Z)}else if(me){let ge=F;for(let Me=0;Me<A.textures.length;Me++){let Le=Ie.get(A.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Le.__webglTexture,Z,ge)}}else if(A!==null&&Z!==0){let ge=Ie.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,Z)}z=-1};function Ch(A){let F=Ie.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Fe.textureFormatReadable(A.format),F.__typeReadable=Fe.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,H,X,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Le=ne.getBoundFramebuffer(P.READ_FRAMEBUFFER);ne.bindFramebuffer(P.READ_FRAMEBUFFER,Me);try{let He=A.textures[ge],rt=He.format,Ee=He.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge);let nt=Ch(He);if(nt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&Z>=0&&Z<=A.height-X&&P.readPixels(F,Z,H,X,he.convert(rt),he.convert(Ee),me)}finally{ne.bindFramebuffer(P.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,H,X,me,Te,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(F>=0&&F<=A.width-H&&Z>=0&&Z<=A.height-X){let Le=ne.getBoundFramebuffer(P.READ_FRAMEBUFFER);ne.bindFramebuffer(P.READ_FRAMEBUFFER,Me);let He=A.textures[ge],rt=He.format,Ee=He.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge);let nt=Ch(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.bufferData(P.PIXEL_PACK_BUFFER,me.byteLength,P.STREAM_READ),P.readPixels(F,Z,H,X,he.convert(rt),he.convert(Ee),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ne.bindFramebuffer(P.READ_FRAMEBUFFER,Le);let _t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ku(P,_t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,me),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(At),P.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){let H=Math.pow(2,-Z),X=Math.floor(A.image.width*H),me=Math.floor(A.image.height*H),Te=F!==null?F.x:0,ge=F!==null?F.y:0;Ue.setTexture2D(A,0),ne.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Te,ge,X,me),ne.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,H=null,X=0,me=0){let Te,ge,Me,Le,He,rt,Ee,nt,At,_t=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Z!==null)Te=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,He=Z.min.y,rt=Z.isBox3?Z.min.z:0;else{let ct=Math.pow(2,-X);Te=Math.floor(A.width*ct),ge=Math.floor(A.height*ct),A.isDataArrayTexture?Me=_t.depth:A.isData3DTexture?Me=Math.floor(_t.depth*ct):Me=1,Le=0,He=0,rt=0}H!==null?(Ee=H.x,nt=H.y,At=H.z):(Ee=0,nt=0,At=0);let xt=he.convert(F.format),Zt=he.convert(F.type),Ae;F.isData3DTexture?(Ue.setTexture3D(F,0),Ae=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),Ae=P.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),Ae=P.TEXTURE_2D),ne.activeTexture(P.TEXTURE0),ne.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),ne.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ne.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ei=ne.getParameter(P.UNPACK_ROW_LENGTH),ht=ne.getParameter(P.UNPACK_IMAGE_HEIGHT),Ln=ne.getParameter(P.UNPACK_SKIP_PIXELS),jt=ne.getParameter(P.UNPACK_SKIP_ROWS),qr=ne.getParameter(P.UNPACK_SKIP_IMAGES);ne.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),ne.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),ne.pixelStorei(P.UNPACK_SKIP_PIXELS,Le),ne.pixelStorei(P.UNPACK_SKIP_ROWS,He),ne.pixelStorei(P.UNPACK_SKIP_IMAGES,rt);let pn=A.isDataArrayTexture||A.isData3DTexture,Nn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ct=Ie.get(A),Vt=Ie.get(F),Ri=Ie.get(ct.__renderTarget),bt=Ie.get(Vt.__renderTarget);ne.bindFramebuffer(P.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ut=0;Ut<Me;Ut++)pn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,X,rt+Ut),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,me,At+Ut)),P.blitFramebuffer(Le,He,Le+Te,He+ge,Ee,nt,Ee+Te,nt+ge,P.DEPTH_BUFFER_BIT,P.NEAREST);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ie.has(A)){let ct=Ie.get(A),Vt=Ie.get(F);ne.bindFramebuffer(P.READ_FRAMEBUFFER,O),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let Ri=0;Ri<Me;Ri++)pn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ct.__webglTexture,X,rt+Ri):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ct.__webglTexture,X),Nn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,me,At+Ri):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,me),X!==0?P.blitFramebuffer(Le,He,Le+Te,He+ge,Ee,nt,Ee+Te,nt+ge,P.COLOR_BUFFER_BIT,P.NEAREST):Nn?P.copyTexSubImage3D(Ae,me,Ee,nt,At+Ri,Le,He,Te,ge):P.copyTexSubImage2D(Ae,me,Ee,nt,Le,He,Te,ge);ne.bindFramebuffer(P.READ_FRAMEBUFFER,null),ne.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Nn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ae,me,Ee,nt,At,Te,ge,Me,xt,Zt,_t.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ae,me,Ee,nt,At,_t.width,_t.height,Me,xt,_t.data):P.texSubImage3D(Ae,me,Ee,nt,At,Te,ge,Me,xt,Zt,_t):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,me,Ee,nt,Te,ge,xt,Zt,_t.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,me,Ee,nt,_t.width,_t.height,xt,_t.data):P.texSubImage2D(P.TEXTURE_2D,me,Ee,nt,Te,ge,xt,Zt,_t);ne.pixelStorei(P.UNPACK_ROW_LENGTH,ei),ne.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht),ne.pixelStorei(P.UNPACK_SKIP_PIXELS,Ln),ne.pixelStorei(P.UNPACK_SKIP_ROWS,jt),ne.pixelStorei(P.UNPACK_SKIP_IMAGES,qr),me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&P.generateMipmap(Ae),ne.unbindTexture()},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&Ue.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ue.setTextureCube(A,0):A.isData3DTexture?Ue.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ue.setTexture2DArray(A,0):Ue.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){Y=0,G=0,W=null,ne.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Lr=()=>new k,Bo=Lr(),Td=Lr(),Wc=Lr(),Ad=Lr(),qc=Lr(),Xc=new qe,Yc=new Gn,Ns=new Gn,jn=new li,Dr=288;function Ed(n,e,t,i,s,r=!1){let a=!1;for(let o=t;o<i;o+=12)if(Bo.fromArray(e,o),Td.fromArray(e,o+3),Wc.fromArray(e,o+6),Ad.fromArray(e,o+9),n.intersectTriangle(Bo,Td,Wc,!1,qc)||n.intersectTriangle(Bo,Wc,Ad,!1,qc)){let c=n.origin.distanceTo(qc);if(c>.048&&c<s&&(s=c,a=!0,r))break}return a?s:1/0}function bx(n){let e=n.geometry.attributes.position.array,t=new Float32Array(Math.ceil(e.length/Dr)*6);for(let i=0,s=0;i<e.length;i+=Dr,s+=6){jn.makeEmpty();for(let r=i,a=Math.min(i+Dr,e.length);r<a;r+=3)jn.expandByPoint(Bo.fromArray(e,r));jn.min.toArray(t,s),jn.max.toArray(t,s+3)}return n.geometry.boundingBox||n.geometry.computeBoundingBox(),{o:n,packed:t,arr:e}}var Vo=class{constructor(e){this.w=e,this.parts=e.seating.populations.map(()=>[]);for(let t of e.seating.nodes){let{lvl:i,club:s,skySeat:r}=t.userData;this.parts[s?(r?4:3)+2*i:i].push(t),t.geometry.computeBoundingBox()}this.arch=e.static.filter(t=>!/^(Net |Campus|Neighbourhood|Tram|Piazza|Medlock|Tree|Field markings|Grass|Standing seams)/.test(t.userData.group)&&!["glass","poly","paint","net","sign","poster","graphic","domprint","leaf","terrain"].includes(t.userData.style)).map(bx)}blocked(e){let t=e-.005;for(let{o:i,packed:s,arr:r}of this.arch)if(!(!i.visible||!Ns.intersectsBox(i.geometry.boundingBox))){for(let a=0,o=0;a<s.length;a+=6,o+=Dr)if(jn.min.fromArray(s,a),jn.max.fromArray(s,a+3),Ns.intersectsBox(jn)&&Ed(Ns,r,o,Math.min(o+Dr,r.length),t,!0)<t)return!0}return!1}find(e,t,i){Ns.set(t.position,e);let s=Ns.origin,r=1/0,a=null,o=this.w.seating.populations,c=this.w.data.locations;for(let l=0;l<o.length;l++){let u=o[l];for(let f=0;f<u.length;f++){let h=c[u[f]],m=h.x-s.x,v=h.y+.524-s.y,x=h.z-s.z,d=m*e.x+v*e.y+x*e.z;if(!(d<-.26||d>r+.768||h===i||m*m+v*v+x*x-d*d>.59))for(let p of this.parts[l]){if(!p.visible||f>=p.count)continue;p.getMatrixAt(f,Xc),Xc.invert(),Yc.copy(Ns).applyMatrix4(Xc);let _=p.geometry;if(!Yc.intersectsBox(_.boundingBox))continue;let b=_.attributes.position.array,y=Ed(Yc,b,0,b.length,r);y>=r||y<t.near||(r=y,a=h)}}}return this.distance=r,a}};var vi=Uint8Array,Us=Uint16Array,Mx=Int32Array,Cd=new vi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Rd=new vi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wx=new vi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Id=function(n,e){for(var t=new Us(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Mx(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},Pd=Id(Cd,2),Dd=Pd.b,Sx=Pd.r;Dd[28]=258,Sx[258]=28;var Ld=Id(Rd,0),Tx=Ld.b,BM=Ld.r,Jc=new Us(32768);for(ut=0;ut<32768;++ut)un=(ut&43690)>>1|(ut&21845)<<1,un=(un&52428)>>2|(un&13107)<<2,un=(un&61680)>>4|(un&3855)<<4,Jc[ut]=((un&65280)>>8|(un&255)<<8)>>1;var un,ut,Nr=(function(n,e,t){for(var i=n.length,s=0,r=new Us(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Us(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Us(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],f=a[n[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Jc[f]>>c]=l}else for(o=new Us(i),s=0;s<i;++s)n[s]&&(o[s]=Jc[a[n[s]-1]++]>>15-n[s]);return o}),Ur=new vi(288);for(ut=0;ut<144;++ut)Ur[ut]=8;var ut;for(ut=144;ut<256;++ut)Ur[ut]=9;var ut;for(ut=256;ut<280;++ut)Ur[ut]=7;var ut;for(ut=280;ut<288;++ut)Ur[ut]=8;var ut,Nd=new vi(32);for(ut=0;ut<32;++ut)Nd[ut]=5;var ut;var Ax=Nr(Ur,9,1);var Ex=Nr(Nd,5,1),Zc=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Fi=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},jc=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Cx=function(n){return(n+7)/8|0},Rx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new vi(n.subarray(e,t))};var Ix=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Oi=function(n,e,t){var i=new Error(e||Ix[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Oi),!t)throw i;return i},Px=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,o=!t,c=e.i,l=o||c!=2,u=e.f||0,f=e.p||0,h=e.b||0,m=e.l,v=e.d,x=e.m,d=e.n;if(!s||u&&!m)return o?new vi(0):t.subarray(0,e.b||0);o&&(t=new vi(s*3));var p=function(we){var Ye=t.length;if(we>Ye){var ot=new vi(Math.max(Ye*2,we));ot.set(t),t=ot}};do{if(!m){u=Fi(n,f,1);var _=Fi(n,f+1,3);if(f+=3,_)if(_==1)m=Ax,v=Ex,x=9,d=5;else if(_==2){var M=Fi(n,f,31)+257,g=Fi(n,f+10,15)+4,w=M+Fi(n,f+5,31)+1;f+=14;for(var D=new vi(w),R=new vi(19),L=0;L<g;++L)R[wx[L]]=Fi(n,f+L*3,7);f+=g*3;for(var U=Zc(R),I=(1<<U)-1,O=Nr(R,U,1),L=0;L<w;){var B=O[Fi(n,f,I)];f+=B&15;var b=B>>4;if(b<16)D[L++]=b;else{var Y=0,G=0;for(b==16?(G=3+Fi(n,f,3),f+=2,Y=D[L-1]):b==17?(G=3+Fi(n,f,7),f+=3):b==18&&(G=11+Fi(n,f,127),f+=7);G--;)D[L++]=Y}}var W=D.subarray(0,M),z=D.subarray(M);x=Zc(W),d=Zc(z),m=Nr(W,x,1),v=Nr(z,d,1)}else Oi(1);else{var b=Cx(f)+4,y=n[b-4]|n[b-3]<<8,T=b+y;if(T>s){c&&Oi(0);break}l&&p(h+y),t.set(n.subarray(b,Math.min(T,b+t.length-h)),h),e.b=h+=y,e.p=f=T*8,e.f=u;continue}if(f>a){c&&Oi(0);break}}l&&p(h+131072);for(var q=(1<<x)-1,ee=(1<<d)-1,ue=f;;ue=f){var Y=m[jc(n,f)&q],Pe=Y>>4;if(f+=Y&15,f>a){c&&Oi(0);break}if(Y||Oi(2),Pe<256)t[h++]=Pe;else if(Pe==256){ue=f,m=null;break}else{var j=Pe-254;if(Pe>264){var L=Pe-257,ae=Cd[L];j=Fi(n,f,(1<<ae)-1)+Dd[L],f+=ae}var xe=v[jc(n,f)&ee],ce=xe>>4;xe||Oi(3),f+=xe&15;var z=Tx[ce];if(ce>3){var ae=Rd[ce];z+=jc(n,f)&(1<<ae)-1,f+=ae}if(f>a){c&&Oi(0);break}l&&p(h+131072);var oe=h+j;if(h<z){var De=r-z,Oe=Math.min(z,oe);for(De+h<0&&Oi(3);h<Oe;++h)t[h]=i[De+h]}for(;h<oe;++h)t[h]=t[h-z]}}e.l=m,e.p=ue,e.b=h,e.f=u,m&&(u=1,e.m=x,e.d=v,e.n=d)}while(!u&&(l||h<t.length));return h!=t.length&&o?Rx(t,0,h):t.subarray(0,h)};var Dx=new vi(0);var Lx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Oi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},Nx=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Ud(n,e){var t=Lx(n),i=n.length-t-8,s=Nx(n);return(i<0||s>i*1032)&&Oi(6,"invalid gzip data"),Px(n.subarray(t,-8),{i:2},e&&e.out||new vi(s),e&&e.dictionary)}var Ux=typeof TextDecoder<"u"&&new TextDecoder,Fx=0;try{Ux.decode(Dx,{stream:!0}),Fx=1}catch{}var yi={};yi.supported=!0;yi.ready=Promise.resolve();function xi(n){if(!n)throw new Error("Assertion failed")}function Go(n){return n>>>1^-(n&1)}yi.decodeVertexBuffer=(n,e,t,i,s)=>{xi(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),c=r===0?t:t+t/4,l=i.length-c,u=i.slice(l,l+t),f=r===0?null:i.slice(l+t,l+c),h=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=a){let d=Math.min(e-x,a),p=(d+15&-16)>>>4,_=(p+3&-4)>>>2,b=h;h+=r===0?0:t/4,o.fill(0);for(let y=0;y<t;y++){let T=y*d,M=r===0?0:i[b+(y>>>2)]>>>((y&3)<<1)&3;if(M===2)continue;if(M===3){o.set(i.subarray(h,h+d),T),h+=d;continue}let g=h;h+=_;for(let w=0;w<p;w++){let D=i[g+(w>>>2)]>>>((w&3)<<1)&3,R=m[r===0?0:M+1][D],L=T+(w<<4);if(R!==0)if(R===1){let U=h;h+=2;for(let I=0;I<16;I++){let O=I&7,B=i[U+(I>>>3)]>>>O&1;B===1&&(B=i[h++]),o[L+I]=B}}else if(R===2){let U=h;h+=4;for(let I=0;I<16;I++){let O=6-((I&3)<<1),B=i[U+(I>>>2)]>>>O&3;B===3&&(B=i[h++]),o[L+I]=B}}else if(R===4){let U=h;h+=8;for(let I=0;I<16;I++){let O=4-((I&1)<<2),B=i[U+(I>>>1)]>>>O&15;B===15&&(B=i[h++]),o[L+I]=B}}else o.set(i.subarray(h,h+16),L),h+=16}}for(let y=0;y<d;y++){let T=x+y;for(let M=0;M<t;M+=4){let g=r===0?0:f[M>>>2]&3;if(xi(g!==3),g===0)for(let w=M;w<M+4;w++){let D=Go(o[w*d+y]),R=u[w]+D&255,L=T*t+w;n[L]=u[w]=R}else if(g===1)for(let w=M;w<M+4;w+=2){let D=Go(o[w*d+y]+(o[(w+1)*d+y]<<8)),R=u[w]+(u[w+1]<<8);R=R+D&65535;let L=T*t+w;n[L]=u[w]=R&255,n[L+1]=u[w+1]=R>>>8}else if(g===2){let w=M,D=o[w*d+y]+(o[(w+1)*d+y]<<8)+(o[(w+2)*d+y]<<16)+(o[(w+3)*d+y]<<24),R=u[w]+(u[w+1]<<8)+(u[w+2]<<16)+(u[w+3]<<24),L=f[M>>>2]>>>4;R=R^(D>>>L|D<<32-L);let U=T*t+w;n[U]=u[w]=R&255,n[U+1]=u[w+1]=R>>>8&255,n[U+2]=u[w+2]=R>>>16&255,n[U+3]=u[w+3]=R>>>24}}}}let v=Math.max(c,r===0?32:24);if(xi(h==i.length-v),s==="OCTAHEDRAL"){xi(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4),d=t===4?127:32767;for(let p=0;p<e*4;p+=4){let _=x[p+0],b=x[p+1],y=x[p+2];_/=y,b/=y;let T=1-Math.abs(_)-Math.abs(b),M=Math.max(-T,0);_-=_>=0?M:-M,b-=b>=0?M:-M;let g=d/Math.sqrt(_*_+b*b+T*T);x[p+0]=Math.round(_*g),x[p+1]=Math.round(b*g),x[p+2]=Math.round(T*g)}}else if(s==="QUATERNION"){xi(t===8);let x=new Int16Array(n.buffer,n.byteOffset,e*4);for(let d=0;d<e*4;d+=4){let p=x[d+3],_=p&3,b=Math.SQRT1_2/(p|3),y=x[d+0]*b,T=x[d+1]*b,M=x[d+2]*b,g=Math.sqrt(Math.max(0,1-y*y-T*T-M*M));x[d+(_+1)%4]=Math.round(y*32767),x[d+(_+2)%4]=Math.round(T*32767),x[d+(_+3)%4]=Math.round(M*32767),x[d+(_+0)%4]=Math.round(g*32767)}}else if(s==="EXPONENTIAL"){xi((t&3)===0);let x=new Uint32Array(1),d=new Float32Array(x.buffer),p=new Int32Array(n.buffer,n.byteOffset,e*(t/4)),_=new Float32Array(n.buffer,n.byteOffset,e*(t/4));for(let b=0;b<e*(t/4);b++){let y=p[b],T=y>>24,M=y<<8>>8;x[0]=T+127<<23,_[b]=d[0]*M}}else if(s==="COLOR"){xi(t===4||t===8);let x=(1<<t*2)-1,d=new(t===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4);for(let _=0;_<e*4;_+=4){let b=d[_+0],y=p[_+1],T=p[_+2],M=d[_+3],w=(1<<31-Math.clz32(M)+1)-1,D=b+y-T,R=b+T,L=b-y-T,U=M&w>>1;U=U<<1|U&1;let I=x/w;d[_+0]=Math.round(D*I),d[_+1]=Math.round(R*I),d[_+2]=Math.round(L*I),d[_+3]=Math.round(U*I)}}};function Jn(n,e){return n[n.offset-1-e&n.length-1]}function Nt(n,e){let t=n.offset;n[t]=e,n.offset=t+1&n.length-1}yi.decodeIndexBuffer=(n,e,t,i)=>{xi(i[0]===225),xi(e%3===0),xi(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=e/3,a=1,o=a+r,c=i.length-16;function l(){let d=0;for(let p=0;;p+=7){let _=i[o++];if(d|=(_&127)<<p,_<128)return d}}let u=0,f=0,h=new Uint32Array(32),m=new Uint32Array(16);h.offset=0,m.offset=0;function v(d){return f+=Go(d)}let x=0;for(let d=0;d<r;d++){let p=i[a++],_=p>>>4,b=p&15;if(_<15){let y=Jn(h,(_<<1)+0),T=Jn(h,(_<<1)+1),M=-1;if(b===0)M=u++,Nt(m,M);else if(b<13)M=Jn(m,b);else if(b===13)M=--f,Nt(m,M);else if(b===14)M=++f,Nt(m,M);else if(b===15){let g=l();M=v(g),Nt(m,M)}Nt(h,T),Nt(h,M),Nt(h,M),Nt(h,y),s[x++]=y,s[x++]=T,s[x++]=M}else{let y=-1,T=-1,M=-1;if(b<14){let g=i[c+b],w=g>>>4,D=g&15;y=u++,w===0?T=u++:T=Jn(m,w-1),D===0?M=u++:M=Jn(m,D-1),Nt(m,y),w===0&&Nt(m,T),D===0&&Nt(m,M)}else{let g=i[o++];g===0&&(u=0);let w=g>>>4,D=g&15;b===14?y=u++:y=v(l()),w===0?T=u++:w===15?T=v(l()):T=Jn(m,w-1),D===0?M=u++:D===15?M=v(l()):M=Jn(m,D-1),Nt(m,y),(w===0||w===15)&&Nt(m,T),(D===0||D===15)&&Nt(m,M)}Nt(h,y),Nt(h,T),Nt(h,T),Nt(h,M),Nt(h,M),Nt(h,y),s[x++]=y,s[x++]=T,s[x++]=M}}};yi.decodeIndexSequence=(n,e,t,i)=>{xi(i[0]===209),xi(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let u=i[r++];if(c|=(u&127)<<l,u<128)return c}}let o=new Uint32Array(2);for(let c=0;c<e;c++){let l=a(),u=l&1,f=Go(l>>>1);s[c]=o[u]+=f}};yi.decodeGltfBuffer=(n,e,t,i,s,r)=>{let a={ATTRIBUTES:yi.decodeVertexBuffer,TRIANGLES:yi.decodeIndexBuffer,INDICES:yi.decodeIndexSequence};xi(a[s]!==void 0),a[s](n,e,t,i,r)};yi.decodeGltfBufferAsync=(n,e,t,i,s)=>{let r=new Uint8Array(n*e);return yi.decodeGltfBuffer(r,n,e,t,i,s),Promise.resolve(r)};var oi=n=>new k(n[0],n[2],-n[1]);var dn=globalThis.EASTLANDS||null,Fd=typeof Ze>"u"?{}:Ze,Ho=n=>dn?.[n]||"./"+n+(Fd[n]?"?v="+Fd[n]:"");async function Ox(n){if(dn&&dn[n]){let t=atob(dn[n].split(",")[1]),i=new Uint8Array(t.length);for(let s=0;s<i.length;s++)i[s]=t.charCodeAt(s);return i}let e=await fetch(Ho(n),{priority:"high"});if(!e.ok)throw Error(n+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function Od(n,e=!0,t=8){let i=await new vr().loadAsync(Ho(n));return e&&(i.wrapS=i.wrapT=vs),i.minFilter=ni,i.magFilter=pt,i.anisotropy=t,i.name=n,i}async function zd(n){let e=await Ox("etihad.stad");n(.4);let t;if(typeof DecompressionStream=="function")try{let b=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));t=new Uint8Array(await new Response(b).arrayBuffer())}catch{}t??(t=Ud(e)),e=null;let s=4+new DataView(t.buffer,t.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,s)));function a(b,y,T,M){let g=new Uint8Array(b*y);return yi.decodeVertexBuffer(g,b,y,t.subarray(s+T,s+T+M)),g}let o=r.indirect?a(r.indirect[0],4,...r.indirect.slice(1)):null,c=0,l=r.reverse?a(r.reverse[0],4,...r.reverse.slice(1)):null,u=r.flood?a(r.flood[0],4,...r.flood.slice(1)):null,f=[],h=new Map;for(let[b,y,T,M,g,w,D,R]of r.meshes){let L=a(T,M,g,w),U=new Int32Array(L.buffer),I=new Uint16Array(L.buffer),O=new Float32Array(T*3),B=new Uint8Array(T*4),Y=new Uint16Array(T*2);for(let z=0,q=0;z<T;z++,q+=M){let ee=q>>2;O[3*z]=U[ee]/4096,O[3*z+1]=U[ee+2]/4096,O[3*z+2]=-U[ee+1]/4096,B[4*z]=L[q+12],B[4*z+1]=L[q+13],B[4*z+2]=L[q+14],B[4*z+3]=L[q+15],M===20&&(Y[2*z]=I[q/2+8],Y[2*z+1]=I[q/2+9])}let G=new ci,W=h.get(T);if(!W){let z=T>65535?new Uint32Array(T*1.5):new Uint16Array(T*1.5);for(let q=0,ee=0;q<T;q+=4,ee+=6)z[ee]=q,z[ee+1]=q+1,z[ee+2]=q+2,z[ee+3]=q,z[ee+4]=q+2,z[ee+5]=q+3;W=new Ft(z,1),h.set(T,W)}if(G.setIndex(W),R){let z=a(T,4,D,R);G.setAttribute("polish",new Ft(new Int8Array(z.buffer,z.byteOffset,z.byteLength),4,!0))}G.setAttribute("position",new Ft(O,3)),G.setAttribute("tint",new Ft(B,4,!0)),G.setAttribute("uv",new Ft(Y,2,!0)),o&&(b.startsWith("Seat_L")||G.setAttribute("irradiance",new Ft(o.subarray(c,c+4*T),4,!0)),u&&!b.startsWith("Seat_L")&&G.setAttribute("spotsLight",new Ft(u.subarray(c,c+4*T),4,!0)),c+=4*T),G.computeBoundingSphere(),f.push({group:b,material:y,geometry:G})}n(.64);let m=a(r.chairs,24,...r.chairData),v=new DataView(m.buffer),x=[],d=new Map,p=new Map;for(let[b,y]of r.blocks.entries())y.i=b,y.rows=new Map,y.start=y.first,y.end=y.first+y.count,d.set(y.id,y);for(let b=0;b<r.chairs;b++){let y=b*24,T=v.getFloat32(y,!0),M=v.getFloat32(y+8,!0),g=-v.getFloat32(y+4,!0),w=v.getFloat32(y+12,!0),D=v.getUint16(y+16,!0),R=m[y+18],L=m[y+19],U=m[y+20],I=m[y+21],O={x:T,y:M,z:g,a:w,id:D,row:R,no:L,flags:U,side:I,index:b},B=d.get(D);if(!B)throw Error("Missing stand "+D);B.rows.has(R)||B.rows.set(R,[]),B.rows.get(R).push(O),x.push(O),p.set(D*1e4+R*100+L,O)}r.spots.forEach(b=>{b.eye=oi(b.pos),b.target=oi(b.look)});let _=Object.fromEntries(r.spots.map(b=>[b.id,b]));return{...r,geos:f,locations:x,spots:_,parts:d,lookup:p,backLight:l,instanceLight:o?.subarray(c),instanceLights:u?.subarray(c)}}var Fr=()=>new Promise(n=>requestAnimationFrame(n));var{sin:$n,cos:En,min:$M,max:KM,acos:QM,asin:kd,atan2:Wo,PI:Fs}=Math,Or=Fs/180,Ti=Si.clamp,zx=new k(0,1,0),qo=(n,e)=>n+Math.atan2($n(e-n),En(e-n)),kx=n=>n*n*(3-2*n),Cn=(n,e=3)=>String(n).padStart(e,"0"),zr=["\u4E1C\u770B\u53F0","\u4E1C\u5357\u89D2","\u5357\u770B\u53F0","\u897F\u5357\u89D2","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u897F\u5317\u89D2","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0","\u4E1C\u5317\u89D2"],Yo=["\u4E0B\u5C42","\u4E2D\u5C42","\u5317\u4FA7\u4E0A\u5C42","\u4E0A\u5C42","\u5357\u4FA7\u4E0A\u5C42"],Os={lightSlot:["\u900F\u5149\u9AD8\u7A97","\u4E1C\u4FA7 \xB7 \u7ACB\u9762\u659C\u6491\u4E0E\u767E\u53F6","layers"],louvres:["\u672B\u6392\u767E\u53F6","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u9876\u90E8\u8D70\u9053","layers"],topStep:["\u6700\u9AD8\u4E00\u6392","\u4E1C\u770B\u53F0 \xB7 305 \u533A\u672B\u6392","stadium"],cityMosaic:["\u767D\u8272 CITY \u6392\u5B57","\u6B63\u5BF9\u4E1C\u770B\u53F0 \xB7 \u4E09\u5C42\u5EA7\u4F4D","stadium"],eastCloth:["\u7403\u8FF7\u6A2A\u5E45","\u4E1C\u770B\u53F0 \xB7 \u5E03\u5E45\u4E0E\u5EA7\u5E2D","layers"],westCloth:["\u897F\u4FA7\u6A2A\u5E45","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u7EA2\u84DD\u5E03\u5E45","layers"],fanBanner:["\u6A2A\u5E45\u8FD1\u666F","\u4E0A\u5C42 \xB7 \u7F1D\u8FB9\u4E0E\u91D1\u5C5E\u6263","layers"],upperExit:["316 \u533A\u5165\u53E3","\u5357\u770B\u53F0\u4E0A\u5C42 \xB7 \u5206\u6D41\u697C\u68AF","arch"],upperWalk:["\u8D70\u51FA\u901A\u9053","316 \u533A \xB7 \u671B\u5411\u5317\u770B\u53F0","stadium"],upperDoor:["\u697C\u68AF\u95F4","316 \u533A \xB7 \u51FA\u53E3\u5185\u4FA7","arch"],upperReturn:["\u4E1C\u770B\u53F0\u4E0A\u5C42","305 \u533A \xB7 \u901A\u9053\u4E0A\u65B9","seat"],southName:["\u5357\u770B\u53F0\u5B57\u724C","\u4E0A\u5C42 \xB7 ETIHAD STADIUM","layers"],letterSide:["\u5B57\u724C\u4FA7\u9762","\u94DD\u5236\u5305\u8FB9\u4E0E\u706F\u7BB1\u5B57","layers"],southUpper:["\u5357\u770B\u53F0\u6B63\u9762","\u5854\u697C\u3001\u5305\u53A2\u4E0E\u4E09\u5C42\u770B\u53F0","stadium"],southMark:["PUMA \u8DC3\u732B","\u5357\u770B\u53F0 \xB7 \u8D5E\u52A9\u6807\u5FD7","layers"],southGlass:["\u5357\u7ACB\u9762","\u73BB\u7483\u5E55\u5899\u4E0E\u961F\u5FBD","arch"],southCat:["\u5357\u770B\u53F0\u5916\u5899","\u73BB\u7483\u5E55\u5899 \xB7 \u84DD\u8272\u8DC3\u732B","layers"],southDusk:["\u5357\u4FA7\u5916\u5899","\u4ECE\u4E1C\u5357\u89D2\u671B\u5411\u961F\u5FBD","arch"],gateLetters:["\u897F\u4FA7\u7403\u573A\u540D","\u63A5\u5F85\u5927\u5385\u5916\u5899 \xB7 \u7ACB\u4F53\u5B57","arch"],eaves:["\u900F\u5149\u5C4B\u6A90","\u897F\u770B\u53F0 \xB7 \u6AA9\u6761\u4E0E\u5DE5\u5B57\u6881","layers"],northTip:["\u5317\u770B\u53F0\u6881\u7AEF","\u5916\u6311\u77ED\u6881 \xB7 \u8FDE\u63A5\u677F","layers"],lineArray:["\u60AC\u540A\u97F3\u7BB1","\u4E1C\u770B\u53F0 \xB7 \u5F27\u5F62\u7EBF\u9635\u5217","layers"],september:["\u897F\u5317\u89D2\u8D5B\u524D","\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170 \xB7 \u5B9E\u62CD\u673A\u4F4D","stadium"],fixture:["\u5BF9\u9635\u5927\u5C4F","\u8054\u8D5B\u8D5B\u524D \xB7 \u4E24\u961F\u961F\u5FBD","layers"],ohana:["\u70ED\u8EAB\u73AF\u5C4F","Yas Residences \xB7 \u4E1C\u770B\u53F0","layers"],mandarin:["\u6BD4\u8D5B\u73AF\u5C4F","\u6587\u534E\u4E1C\u65B9 \xB7 \u5357\u770B\u53F0","layers"],celebration:["\u8FDB\u7403\u73AF\u5C4F","\u8FDE\u7EED\u7FFB\u52A8\u7684 GOAL","layers"],runoff:["\u89D2\u65D7\u8FB9\u7684\u5C0F\u724C","\u897F\u5317\u89D2 \xB7 \u4E09\u5757\u5370\u5237\u677F","pin"],railGate:["\u901A\u5F80\u573A\u5730","032 \u533A \xB7 \u62A4\u680F\u4E0E\u901A\u9053\u95E8","pin"],switchBox:["\u573A\u8FB9\u8BBE\u5907\u67DC","\u897F\u5317\u89D2 \xB7 \u6563\u70ED\u5B54\u4E0E\u642D\u6263","layers"],academy:["\u79FB\u52A8\u7403\u95E8","\u5317\u4FA7\u70ED\u8EAB\u533A \xB7 \u9632\u98DE\u7403\u7F51","field"],bollards:["\u573A\u8FB9\u9694\u79BB\u7EF3","\u6280\u672F\u533A \xB7 \u9540\u94EC\u7ACB\u67F1","pin"],sponsorPaint:["\u8FB9\u7EBF\u5B57\u6807","\u6280\u672F\u533A\u8349\u9762 \xB7 \u4FEF\u89C6","field"],dew:["\u53F6\u5C16\u6C34\u73E0","\u6E7F\u8349 \xB7 \u8D34\u5730 3.8 \u5398\u7C73","drop"],spray:["\u9006\u5149\u6C34\u96FE","\u897F\u4FA7\u8349\u576A \xB7 \u8D5B\u524D\u6D12\u6C34","drop"],watering:["\u5168\u573A\u55B7\u704C","\u897F\u4FA7\u8FB9\u7EBF \xB7 \u6C34\u5F27","field"],jet:["\u65CB\u8F6C\u55B7\u5934","\u55B7\u5634 \xB7 \u5347\u964D\u7B52\u4E0E\u5BC6\u5C01\u73AF","layers"],droplets:["\u6C34\u6EF4\u8FD1\u666F","\u8349\u5C16\u9AD8\u5EA6 \xB7 \u55B7\u704C\u6C34\u67F1","drop"],dining:["\u7A97\u8FB9\u9910\u5E2D","\u96A7\u9053\u4FF1\u4E50\u90E8 \xB7 \u9910\u5385","layers"],brass:["\u5427\u53F0\u8FD1\u666F","\u62C9\u4E1D\u91D1\u5C5E\u4E0E\u9152\u67B6","layers"],lineup:["\u73BB\u7483\u901A\u9053","\u4ECE\u7403\u5458\u5165\u53E3\u671B\u5411\u7403\u573A","arch"],stairwell:["\u5BA4\u5185\u9636\u68AF","\u4ECE\u901A\u9053\u56DE\u770B\u697C\u68AF","layers"],mouth:["\u51FA\u573A\u53E3","\u95E8\u6963\u548C\u4F38\u7F29\u68DA","arch"],tunnelGlass:["\u5355\u5411\u73BB\u7483","\u8D35\u5BBE\u5E2D\u770B\u901A\u9053","layers"],tv:["\u89D2\u90E8\u5927\u5C4F","\u573A\u5185\u591A\u673A\u4F4D\u8F6C\u64AD","layers"],detail:["\u5EA7\u6905\u8FD1\u666F","\u4E1C\u770B\u53F0 \xB7 \u7FFB\u6298\u5EA7","seat"],east:["\u4E1C\u770B\u53F0","\u4E0B\u5C42\u4E2D\u7EBF","stadium"],gallery:["\u770B\u53F0\u4E0A\u5C42","\u5317\u4FA7 240 \u533A","seat"],longLens:["\u5BF9\u9762\u770B\u53F0\u7279\u5199","6 \u533A \xB7 \u4ECE\u897F\u770B\u53F0\u653E\u5927","seat"],skySeat:["\u5317\u770B\u53F0\u8F6F\u5305\u5EA7","136 \u533A \xB7 \u5929\u84DD\u8272\u7FFB\u6298\u5EA7","seat"],skyRows:["\u8F6F\u5305\u5EA7\u5E2D","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u4E2D\u5C42","layers"],northLine:["\u6CBF\u6392\u770B\u53F0","135 \u533A \xB7 \u671B\u5411\u4E1C\u770B\u53F0","seat"],skylineRow:["\u770B\u53F0\u8F6C\u89D2","132 \u533A \xB7 \u6905\u80CC\u4E0E\u9636\u68AF","seat"],clubSeat:["\u5305\u53A2\u5EA7\u6905","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u8F6F\u5305\u5EA7\u6905","seat"],flag:["\u89D2\u65D7","\u4E1C\u5357\u89D2 \xB7 \u8FD1\u8DDD\u79BB","pin"],knot:["\u7403\u7F51\u7279\u5199","\u7F51\u7ED3\u4E0E\u56FA\u5B9A\u69FD","field"],net:["\u95E8\u5185\u89C6\u89D2","\u4ECE\u7403\u7F51\u770B\u5168\u573A","field"],press:["\u5BA2\u961F\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],headrest:["\u66FF\u8865\u5E2D\u5934\u6795","BYD \u523A\u7EE3\u548C\u76AE\u9769","seat"],seats:["\u4E3B\u961F\u5E2D\u8FD1\u666F","\u5EA7\u6905\u4E0E\u5934\u6795","seat"],lounge:["\u96A7\u9053\u4FF1\u4E50\u90E8","\u73BB\u7483\u5899\u540E\u7684\u4F11\u606F\u5BA4","arch"],accessible:["\u65E0\u969C\u788D\u5E73\u53F0","\u5317\u770B\u53F0 \xB7 \u966A\u540C\u5EA7\u4E0E\u8F6E\u6905\u4F4D","seat"],ledGlow:["\u8349\u9762\u53CD\u5149","\u4E1C\u4FA7\u591C\u666F \xB7 \u6E7F\u8349\u4E0E\u5C4F\u5E55","field"],ledTest:["\u5C4F\u5E55\u8054\u8C03","\u6D32\u660E\u4F53\u80B2 \xB7 \u73B0\u573A\u6D4B\u8BD5\u753B\u9762","layers"],cabinetFace:["\u53D1\u5149\u6A21\u7EC4","6.25 \u6BEB\u7C73\u95F4\u8DDD \xB7 \u8FD1\u8DDD\u79BB","layers"],cabinetBack:["\u5C4F\u5E55\u540E\u65B9","\u7BB1\u4F53\u80CC\u677F \xB7 \u4E1C\u4FA7\u53CC\u6392\u5C4F\u4E4B\u95F4","layers"],cabinetLatch:["\u5FEB\u62C6\u65CB\u6263","\u6A21\u7EC4\u63A5\u5934\u4E0E\u6CE8\u5851\u7B4B","layers"],cabinetJack:["\u652F\u811A\u4E0E\u62C9\u6746","\u6298\u53E0\u811A\u67B6 \xB7 \u4E1C\u4FA7\u5C4F\u4F53","layers"],cabinetGate:["\u6D3B\u52A8\u95E8\u677F","\u5B9A\u5236\u80CC\u67B6\u4E0E\u95E8\u94F0\u94FE","layers"],ledSteps:["\u53F0\u9636\u5E7F\u544A","\u4E1C\u770B\u53F0 \xB7 \u7AD6\u5411 LED","layers"],pixel:["\u706F\u7BB1\u5FAE\u8DDD","\u53D1\u5149\u70B9\u4E0E\u5C4F\u4F53\u63A5\u7F1D","layers"],canopywalk:["\u5E7F\u573A\u6811\u4E0B","\u5E97\u94FA\u4E0E\u5EA7\u6905","pin"],plazaview:["\u5317\u4FA7\u8857\u666F","\u7535\u8F66\u7AD9\u5916","arch"],europe:["\u6B27\u51A0\u4E4B\u591C","\u66FC\u57CE\u5BF9\u96C5\u5178 AEK \xB7 \u8D5B\u524D","field"],slate:["\u6B27\u51A0\u5BF9\u9635\u5C4F","\u4E1C\u5317\u89D2 \xB7 \u53CC\u961F\u5FBD","layers"],league:["\u6B27\u51A0\u73AF\u5C4F","\u4E1C\u770B\u53F0 \xB7 \u52A8\u6001\u5F69\u5E26","layers"],kickoff:["\u4E2D\u7EBF\u8D34\u5730","\u4E1C\u770B\u53F0 \xB7 \u591C\u573A\u706F\u5149","field"],projectors:["\u9876\u68DA\u706F\u9635","\u53CC\u5C42\u6295\u5149\u706F\u67B6","layers"],broadcast:["\u7535\u89C6\u8F6C\u64AD\u5E2D","\u53CC\u6392 LED \u62FC\u63A5\u89C6\u89D2","stadium"],led:["\u4E1C\u4FA7\u5E7F\u544A\u5C4F","\u573A\u8FB9\u706F\u7BB1","layers"],ledTV:["\u5E7F\u544A\u5C4F\u957F\u7126","\u8F6C\u64AD\u5E2D \xB7 \u53CC\u6392\u8054\u5C4F","pin"],grass:["\u8349\u53F6\u5FAE\u8DDD","\u4E2D\u7EBF \xB7 \u8D34\u5730 5.8 \u5398\u7C73","field"],post:["\u95E8\u67F1\u4E0B\u65B9","\u7403\u7F51\u4E0E\u95E8\u7EBF","field"],home:["\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u4E2D\u7EBF\u5168\u666F","stadium"],northbox:["\u5317\u770B\u53F0\u5305\u53A2","\u4FEF\u77B0\u6574\u7247\u8349\u576A","seat"],southdeck:["\u5357\u770B\u53F0","\u7403\u95E8\u540E\u65B9","seat"],pitch:["\u4E2D\u5708","\u7403\u5458\u89C6\u7EBF","field"],corner:["\u4E1C\u5357\u89D2\u65D7\u533A","\u8D34\u8FD1\u8FB9\u7EBF","pin"],bench:["\u4E3B\u961F\u6559\u7EC3\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],goal:["\u5357\u7403\u95E8","\u7403\u7F51\u8FD1\u666F","field"],walkout:["\u7403\u5458\u901A\u9053","\u8D70\u5411\u7403\u573A","arch"],aerial:["\u7403\u573A\u5168\u666F","\u81EA\u7531\u73AF\u7ED5","orbit"],overhead:["\u7403\u573A\u5E73\u9762","\u4FEF\u89C6\u770B\u53F0","map"],westDoor:["\u897F\u63A5\u5F85\u5904","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u73BB\u7483\u96E8\u68DA","arch"],teamWalk:["\u84DD\u6BEF\u533A","\u897F\u5165\u53E3 \xB7 \u7403\u961F\u62B5\u8FBE\u8DEF\u7EBF","pin"],westFeed:["\u84DD\u6BEF\u5927\u5C4F","\u897F\u5165\u53E3 \xB7 \u6237\u5916\u8F6C\u64AD","tv"],eastGate:["\u4E1C\u63A5\u5F85\u5904","\u4E1C\u770B\u53F0 \xB7 \u73BB\u7483\u95E8\u5385","arch"],entry:["\u4E3B\u5165\u53E3","\u897F\u4FA7\u5E7F\u573A","arch"],spiral:["\u87BA\u65CB\u5761\u9053","\u6845\u6746\u4E0E\u62C9\u7D22","layers"],cables:["\u7A7A\u4E2D\u6B65\u9053","\u5C4B\u9876\u7ED3\u6784","layers"],ramp:["\u5761\u9053\u5E73\u53F0","\u4E1C\u770B\u53F0\u5916\u5899","layers"],store:["\u66FC\u57CE\u5546\u5E97","\u5E7F\u573A\u4E1C\u4FA7","arch"],cladding:["\u9152\u5E97\u4E0E\u5E55\u5899","\u6298\u677F\u4E0E\u73BB\u7483","layers"],northair:["\u5317\u4FA7\u822A\u62CD","\u573A\u9986\u4E0E\u5E7F\u573A","orbit"],northwalk:["\u96E8\u68DA\u4E0B\u65B9","\u5317\u4FA7\u6B65\u884C\u5165\u53E3","arch"],square:["\u6885\u5FB7\u6D1B\u514B\u5E7F\u573A","\u5317\u770B\u53F0\u5916\u4FA7","arch"],pedestrian:["\u7403\u573A\u5357\u4FA7","\u5357\u770B\u53F0\u5916\u5899","pin"]};var Xo=class{constructor(e,t,i){this.w=e,this.camera=e.camera,this.change=t,this.draw=i,this.eye=new k,this.base=new k(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,i=this.camera.aspect<1,s=["slate","fixture","tv","westFeed"].includes(e),r=i?Math.min(s?3.84:1.51,(s?1.15:1)/this.camera.aspect):1;e==="september"&&!i&&(r=Math.max(1,Math.min(1.224,16/9/this.camera.aspect)));let a=Math.min(100,360/Fs*Math.atan(Math.tan(t.fov*Fs/360)*r));if(e==="aerial"||e==="overhead"){let c=t.eye.clone().sub(this.base),l=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(c.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(c.normalize(),l),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}let o={...t,seat:null,fov:a,mode:"view"};if(["southName","southGlass","southDusk","southMark","southCat"].includes(e)){let c={southName:.434,southGlass:.394,southDusk:.494,southMark:.148,southCat:.339}[e];o.fov=Math.max(a,Math.min(100,360/Fs*Math.atan(c/this.camera.aspect)))}if(i&&["southName","southGlass","southDusk","gateLetters"].includes(e)){let c=o.target.clone().sub(o.eye),l=c.clone().cross(zx).normalize(),u=e==="gateLetters"?1.94:e==="southName"?1.167:1.116;o.eye=o.eye.clone().addScaledVector(c,1-u),e==="gateLetters"&&(o.fov=89);let f=2*u*c.length()*this.camera.aspect*Math.tan(o.fov*Fs/360);o.target=o.target.clone().addScaledVector(l,f*.064)}return i&&e==="louvres"&&(o.fov=76),i&&e==="cityMosaic"&&(o.fov=97),i&&e==="letterSide"&&(o.fov=Math.min(98,a*1.53)),i&&e==="longLens"&&(o.fov=2.06),i&&e==="europe"&&(o.target=oi([54.31,77.85,13.665])),i&&(e==="fixture"||e==="slate")&&(o.target=oi([53.54,77.89,21.16])),i&&e==="droplets"&&(o.target=oi([-11.488,-10.546,.162])),i&&e==="spray"&&(o.target=oi([-14.65,-9.54,1.954])),i&&["cabinetBack","cabinetGate"].includes(e)&&(o.fov=Math.min(99,a+17)),i&&e==="mandarin"&&(o.fov=Math.min(97,a*1.64)),i&&e==="lineArray"&&(o.fov=Math.min(96,a+6)),o}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:Wo(-t.x,-t.z),tilt:Ti(kd(Ti(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let i=this.pose(),s=this.aim(e);s.az=qo(i.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let o=i.eye.distanceTo(s.eye),c=a&&this.seat&&o<3.55;if(c&&(s.az=i.az,s.fov=i.fov,s.tilt=i.tilt),t||this.reduced||o<.003)this.apply(s),this.tween=null;else{let l=this.mode==="orbit"&&r==="orbit",u=this.mode==="view"&&r==="view"&&this.id==="pitch"&&i.eye.y<2.4,f=!c&&!l&&!u;this.tween={start:i,end:s,cut:f,orbit:l,time:performance.now(),duration:f?470:c?280:836}}this.change(),this.draw()}go(e,t=!1){this.tour=!1,this.standing=!1,["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new k(e.x-.07*$n(e.a),e.y+(this.standing?1.705:1.213),e.z-.07*En(e.a)),i=new k(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:i,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let i=this.seat;if(!i)return!1;let s=this.w.data.parts.get(i.id),r=s.rows.get(i.row);if(t){let o=s.rows.get(i.row+t);if(!o)return!1;let c=o.reduce((l,u)=>Math.abs(l.x-i.x)+Math.abs(l.z-i.z)<Math.abs(u.x-i.x)+Math.abs(u.z-i.z)?l:u);return this.sit(c),!0}let a=r[r.indexOf(i)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*$n(this.az)*En(this.tilt),-this.radius*$n(this.tilt),this.radius*En(this.az)*En(this.tilt)).add(this.base),e.position.copy(this.eye),e.userData.newsLens=this.id==="september",e.rotation.set(this.tilt,this.az,e.userData.newsLens?.834597*Or:0,"YXZ"),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let i=Ti((e-t.time)/t.duration,0,1),s=kx(i);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*i),1.45),i<.5?(this.apply(t.start),this.fov*=1-.048*(2*i)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*i)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=Si.lerp(t.start[r],t.end[r],s)}i===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let i=(this.mode==="orbit"?2.2:this.fov*Or*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*i*(this.mode==="orbit"?-1:1),this.tilt=Ti(this.tilt+t*i*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}sight(e,t){let i=this.w,s=this.camera,r=Math.tan(t*Or*.5),a=r*s.aspect,o=(2*e.x/i.canvas.clientWidth-1)*a,c=(1-2*e.y/i.canvas.clientHeight)*r,u=this.id==="september"&&i.lens.active&&i.quality!=="low"&&(!i.compact||i.quality==="high")?Math.min(.020748,.056/Math.max(.01,a*a+r*r))*(o*o+c*c):0,f=1;if(u)for(let m=0;m<4;m++)f=1-u/(f*f);let h=new k(o/f,c/f,-1).normalize();return this.id==="september"&&h.applyAxisAngle(new k(0,0,1),.834597*Or),h}zoom(e,t=null,i=t){if(this.stop(),this.mode==="orbit")this.radius=Ti(this.radius*Math.exp(e),this.w.roof?112:72,Math.max(500,311/this.camera.aspect));else{let s=Ti(this.fov*Math.exp(e),1.5,103);if(t&&i){let r=this.sight(t,this.fov).applyEuler(new Ui(this.tilt,this.az,0,"YXZ")),a=this.sight(i,s),o=Wo(a.y,-a.z),c=kd(Ti(r.y/Math.hypot(a.y,a.z),-1,1)),l=qo(this.tilt,c-o),u=qo(this.tilt,Fs-c-o);this.tilt=Ti(Math.abs(u-this.tilt)<Math.abs(l-this.tilt)?u:l,-1.569,1.56);let f=a.y*$n(this.tilt)+a.z*En(this.tilt);Math.hypot(r.x,r.z)>2e-4&&(this.az=qo(this.az,Wo(r.x,r.z)-Wo(a.x,f)))}this.fov=s}this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let i=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new k(En(this.az),0,-$n(this.az)),-e*i),this.base.addScaledVector(new k($n(this.az),0,En(this.az)),-t*i),this.base.x=Ti(this.base.x,-117,117),this.base.z=Ti(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let i=this.w;if(this.tour||this.tween||this.mode==="orbit"&&i.roof||["spiral","square","southDusk","southGlass","southCat","gateLetters","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk","plazaview","canopywalk"].includes(this.id))return null;let s=i.camera,r=new qe().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=i.canvas.clientHeight,o=i.canvas.clientWidth;this.picker??(this.picker=new Vo(i));let c=this.sight({x:e,y:t},s.fov).applyEuler(new Ui(this.tilt,this.az,0,"YXZ")),l=this.picker.find(c,s,this.seat);if(l&&this.picker.blocked(this.picker.distance))return null;let u=1/0,f=null,h=0,m=i.compact?15:7.5;for(let v of l?[l]:i.data.locations){if(v===this.seat)continue;let x=v.x,d=v.y+(v.flags&8?.03:.611),p=v.z,_=r[3]*x+r[7]*d+r[11]*p+r[15];if(_<.42||_>900){if(l)return{p:v,a:e,b:t};continue}let b=(r[0]*x+r[4]*d+r[8]*p+r[12])/_,y=(r[1]*x+r[5]*d+r[9]*p+r[13])/_;if(!l&&(Math.abs(b)>1.042||Math.abs(y)>1.047))continue;let T=1;if(s.userData.radial){let L=b/s.projectionMatrix.elements[0],U=y/s.projectionMatrix.elements[5];T=(1-s.userData.radial*(L*L+U*U))/s.zoom}let M=(1+b*T)*o*.5,g=(1-y*T)*a*.5;if(l)return{p:v,a:Ti(M,e-32,e+32),b:Ti(g,t-25,t+25)};let w=(M-e)**2+(g-t)**2,D=v.flags&8?Math.max(m,a*.175/(Math.tan(s.fov*Or*.5)*_)):m,R=w+Math.min(120,_)*.022;w<D*D&&R<u&&(f={p:v,a:M,b:g},u=R,h=_)}return f&&this.picker.blocked(h-.38)?null:f}};var zs={ledGlow:"pumaBlue",ledTest:"unilumin"},kr=["spray","watering","jet","droplets"],Rn={september:1.31,fixture:1.31,ohana:9.81,mandarin:18.31,celebration:27.61,runoff:1.31,academy:1.31,bollards:9.81,sponsorPaint:1.31,railGate:1.31,switchBox:1.31},Br=[["\u770B\u53F0",["home","broadcast","northbox","southdeck","accessible","detail","longLens","clubSeat","skySeat","skyRows","northLine","skylineRow","east","gallery"]],["\u4E0A\u5C42\u770B\u53F0",["upperWalk","upperExit","upperDoor","upperReturn","southUpper","southName","letterSide","southMark","cityMosaic","eastCloth","fanBanner","westCloth","topStep","louvres","lightSlot"]],["\u573A\u8FB9",["bench","seats","headrest","corner","pitch","goal","post","grass","kickoff","flag","net","knot","press"]],["\u8D5B\u524D\u6D12\u6C34",[...kr,"dew"]],["\u96A7\u9053\u4FF1\u4E50\u90E8",["mouth","walkout","lineup","stairwell","lounge","dining","brass","tunnelGlass"]],["\u82F1\u8D85 \xB7 \u5BF9\u6851\u5FB7\u5170",Object.keys(Rn)],["\u6B27\u51A0\u4E4B\u591C",["europe","slate","league"]],["\u52A8\u6001\u5E7F\u544A",["led","ledTV","ledSteps","ledGlow","ledTest","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetJack","cabinetGate","tv"]],["\u5EFA\u7B51",["aerial","overhead","cables","projectors","eaves","northTip","lineArray","southGlass","southDusk","southCat","entry","gateLetters","teamWalk","westDoor","westFeed","eastGate","spiral","pedestrian","ramp"]],["\u5317\u4FA7\u5E7F\u573A",["northair","square","northwalk","canopywalk","store","cladding","plazaview"]]];var Bd={check:"M4 12.5 9 18 20 6.5",search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16 16 5 5"/>',drop:"M12 2.1C10.3 5.6 4.5 11 4.5 14.6a7.5 7.5 0 0 0 15 0C19.5 11 13.7 5.6 12 2.1Zm-4 12.6a4 4 0 0 0 3.9 4",clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4v5.8l3.54 2.1"/>',down:"M5 9l7 7 7-7",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",loop:"M17 2.5 20.5 6 17 9.5M20.5 6H8.3A5.3 5.3 0 0 0 3 11.3M7 21.5 3.5 18 7 14.5M3.5 18h12.2a5.3 5.3 0 0 0 5.3-5.3",prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',breaks:"M6.2 20a4.17 4.17 0 0 1 .12-8.34A5.5 5.5 0 0 1 17 13.1a3.49 3.49 0 1 1 1 6.9ZM12 7.4a4.31 4.31 0 0 1 8.1 2.1M15 1v2M8.5 3.9l1.3 1.4M21.8 4.1l-1.4 1.3M22.7 9.4h-1.1",cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function $i(n){let e=Bd[n]||Bd.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function Vd(n=document){for(let e of n.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",$i(e.dataset.icon))}function Kn(n,e){n?.querySelector(".ico")&&(n.querySelector(".ico").outerHTML=$i(e))}var Bx={grass:"\u8349\u576A \u8349\u5730 3d turf blades",dew:"\u8349\u576A \u8349\u53F6 \u8349\u5730 \u6C34\u6EF4",spray:"\u8349\u576A \u6C34 \u96FE",lit:"\u5C04\u706F",southName:"\u4F0A\u8482\u54C8\u5FB7 \u7403\u573A\u540D \u7ACB\u4F53\u5B57 logo",gateLetters:"\u4F0A\u8482\u54C8\u5FB7 etihad stadium logo",letterSide:"etihad stadium logo",southCat:"PUMA \u7F8E\u6D32\u72EE logo",southMark:"PUMA \u7F8E\u6D32\u72EE logo",skySeat:"\u5EA7\u6905 \u8F6F\u5EA7 \u5305\u53A2",longLens:"006 15\u6392 13\u5EA7 \u5EA7\u6905",cabinetFace:"LED \u706F\u73E0 usport x",cabinetBack:"LED \u7BB1\u4F53",ledGlow:"PUMA LED",ledTest:"Unilumin LED",league:"UEFA Champions League UCL",slate:"UEFA Champions League UCL",europe:"UEFA Champions League UCL",cityMosaic:"city \u4E1C\u770B\u53F0 \u5B57\u6BCD",fixture:"Sunderland \u4E3B\u573A \u8D5B\u524D",louvres:"\u9AD8\u7A97 \u767E\u53F6\u7A97 \u5915\u9633",westDoor:"\u5165\u53E3 \u897F\u770B\u53F0",eastGate:"\u5165\u53E3 \u4E1C\u770B\u53F0",accessible:"\u8F6E\u6905 \u65E0\u969C\u788D \u966A\u540C",jet:"\u6C34 \u6D12\u6C34 \u8349\u5730"},Gd=n=>n.normalize("NFKC").toLowerCase().replace(/[\s·•\-]/g,""),Wd=Br.flatMap(([,n])=>n),Vr=10,Hd=Math.ceil(Wd.length/Vr),Vx=["\u770B\u53F0","\u4E0A\u5C42","\u573A\u8FB9","\u6D12\u6C34","\u4FF1\u4E50\u90E8","\u82F1\u8D85","\u6B27\u51A0","\u5E7F\u544A","\u5EFA\u7B51","\u5E7F\u573A"];function qd(n,e,t){let i=document.createElement("div");i.className="viewTools",i.innerHTML='<label class="filterSearch">'+$i("search")+'<input id="findView" type="search" placeholder="\u641C\u7D22\u673A\u4F4D" aria-label="\u641C\u7D22\u673A\u4F4D" autocomplete="off" enterkeyhint="go" autocapitalize="none" spellcheck="false"></label><label class="filterGroup"><select aria-label="\u9009\u62E9\u673A\u4F4D\u5206\u7C7B" id="viewGroup"><option value="">\u5168\u90E8\u5206\u7C7B</option>'+Br.map(([f],h)=>'<option value="'+h+'">'+(Vx[h]||f)+"</option>").join("")+"</select>"+$i("down")+"</label>",n.before(i);let s=i.querySelector("input"),r=i.querySelector("select"),a=document.createElement("div");a.className="rows finder",a.style.setProperty("--vantage",'url("'+Ho("vantage.webp")+'")'),a.style.setProperty("--stills",Vr*100+"% "+Hd*100+"%"),n.appendChild(a);let o=[];for(let f=0;f<Br.length;f++){let[h,m]=Br[f],v=document.createElement("h3"),x=document.createElement("section");v.textContent=h,x.appendChild(v),a.appendChild(x);for(let d of m){if(!Os[d]||!e.spots[d])continue;let[p,_]=Os[d],b=Wd.indexOf(d),y=document.createElement("button"),T=b%Vr/(Vr-1)*100+"% "+Math.floor(b/Vr)/(Hd-1)*100+"%";y.className="row",y.dataset.spot=d,y.setAttribute("aria-pressed",String(d===t)),y.innerHTML='<i aria-hidden="true" style="background-position:'+T+'"></i><div><strong>'+p+"</strong><span>"+_+"</span></div>"+(t===d?$i("check"):""),x.appendChild(y);let M=Gd(d+p+_+h+(Bx[d]||"")+(h==="\u52A8\u6001\u5E7F\u544A"?"LED":""));o.push({query:M,i:f,el:y,section:x})}}let c=document.createElement("p");c.className="viewEmpty",c.textContent="\u6CA1\u6709\u5339\u914D\u7684\u673A\u4F4D\u3002\u8BD5\u8BD5\u201C\u8349\u53F6\u201D\u201C316\u201D\u6216\u201C\u5E7F\u544A\u201D\u3002",c.hidden=!0,a.appendChild(c);let l=document.createElement("span");l.className="viewCount",l.setAttribute("role","status"),document.querySelector("#panelTitle").appendChild(l);function u(){let f=s.value.trim().split(/\s+/).map(Gd),h=r.value,m=new Set,v=0;for(let x of o)x.el.hidden=h!==""&&+h!==x.i||!f.every(d=>x.query.includes(d)),x.el.hidden||(m.add(x.i),v++);for(let x of o)x.section.hidden=!m.has(x.i);l.textContent=v+" \u4E2A",c.hidden=v!==0,n.scrollTop=0}s.oninput=r.onchange=u,s.onkeydown=f=>{if(!f.isComposing)if(f.key==="Enter"||f.key==="ArrowDown"){let h=o.find(m=>!m.el.hidden);h&&(f.preventDefault(),f.stopPropagation(),f.key==="Enter"?h.el.click():h.el.focus())}else f.key==="Escape"&&s.value&&(f.preventDefault(),f.stopPropagation(),s.value="",u())},u()}var ks="https://www.mancity.com/",$c=ks+"news/club/",Bs=ks+"news/mens/",Xd=ks+"club/partners",Yd=Bs+"city-v-sunderland-match-gallery-6-dec-63900622",Zd=Bs+"city-v-bournemouth-match-gallery-pl-23-aug-63923072",jd=Bs+"city-v-hull-match-gallery-pl-19-dec-63933283",Gx=Bs+"city-v-bradford-gallery-carabao-cup-15-dec-63932947",Kc=ks+"meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=31",Hx=Bs+"city-v-leeds-match-gallery-pl-2-dec-63931813",Wx={unilumin:["\u6D32\u660E\u4F53\u80B2 \xB7 \u573A\u5185\u6D4B\u8BD5\u7167\u7247","https://unilumin.de/assets/images/0/Manchester_City-c67e0954.jpg"],pumaBlue:["\u84DD\u8272\u7248\u9762 \xB7 \u53CC\u6392\u5C4F\u9879\u76EE\u7167\u7247","https://unilumin.de/manchester-city.html"],etihad:["\u4E3B\u573A\u7167\u7247 \xB7 Etihad",Yd],air:["\u4E3B\u573A\u7167\u7247 \xB7 \u91D1\u8272\u6807\u8BC6",Yd],puma:["\u53CC\u5C42\u5C4F\u6295\u653E\u6848\u4F8B","https://www.isportconnect.com/manchester-city-installs-supersized-led-to-drive-media-value/"],byd:["\u573A\u8FB9\u6295\u653E\u516C\u544A",$c+"official-automotive-partner-announced-63906355"],eand:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",Zd],betway:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",Zd],okx:["\u5408\u4F5C\u65B9\u793A\u610F \xB7 \u5730\u9762\u89C1\u5E74\u62A5",Kc],aux:["\u573A\u8FB9\u6295\u653E\u8BF4\u660E",Xd+"/aux"],rev:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",jd],lucozade:["\u573A\u8FB9\u6295\u653E\u516C\u544A",$c+"lucozade-partnership-63905645"],asahi:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",jd],publicis:["\u573A\u8FB9\u6295\u653E\u516C\u544A",$c+"man-city-publicis-sapient-partnership-announcement-63875679"],qnet:["\u573A\u8FB9\u7167\u7247 \xB7 \u5E74\u62A5\u7B2C 31 \u9875",Kc],joie:["\u70ED\u8EAB\u7167\u7247 \xB7 \u5E03\u62C9\u5FB7\u798F\u5FB7",Gx],act:["\u5408\u4F5C\u65B9\u793A\u610F",Xd],stand:["\u573A\u9986\u6807\u8BC6 \xB7 \u5229\u5179\u8054",Hx]},qx="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf",Xx=Bs+"city-v-aek-athens-match-gallery-ucl-20-oct-63928096",Yx=new Set(["ucl","hyundai","qatar","heineken","fedex","mastercard","crypto","bet365"]),Zo=ks+"meta/media/",Zx={abu:["\u8D5B\u524D\u573A\u8FB9\u5C4F \xB7 \u5168\u666F\u539F\u56FE",Zo+"rproprrk/etihad.png"],ohana:["\u70ED\u8EAB\u73AF\u5C4F \xB7 \u539F\u56FE",Zo+"33iawdiv/warm-up.png"],mo:["\u6BD4\u8D5B\u73AF\u5C4F \xB7 \u539F\u56FE",Zo+"2jnbmu21/1-0-enzo.png"],goal:["\u8FDB\u7403\u73AF\u5C4F \xB7 \u539F\u56FE",Zo+"fkkhhjyk/4-2-semenyo.png"]};function Qc(n){let{id:e}=n.entries[n.index],[t,i]=n.domestic?Zx[e]:n.match?Yx.has(e)?["\u6B27\u51A0\u73AF\u5C4F \xB7 \u6BD4\u8D5B\u76F8\u518C",Xx]:["\u8D5B\u4E8B\u4F19\u4F34 \xB7 \u5B98\u65B9\u540D\u5355\u9875",qx]:n.archive?["\u5E74\u62A5\u7B2C 31 \u9875 \xB7 2024/25",Kc]:Wx[e]||["\u4FF1\u4E50\u90E8\u56FE\u5F62\u793A\u610F",ks],s=n.archive?'<button data-act="club">\u8FD4\u56DE\u8F6E\u64AD</button>':'<button data-toggle="lock" class="'+(n.pinned?"active":"")+'" aria-pressed="'+n.pinned+'" title="\u4FDD\u7559\u8FD9\u4E00\u7EC4\u753B\u9762\u548C\u6EDA\u52A8\u6548\u679C">'+(n.pinned?"\u89E3\u9664\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF")+"</button>";return'<a href="'+i+'" target="_blank" rel="noopener noreferrer" title="\u6253\u5F00\u6295\u653E\u53C2\u8003\u8D44\u6599">'+t+" \u2197</a>"+s}var jx=new Set(["ledGlow","ledTest","led","ledTV","ledSteps","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetGate","cabinetJack","tv","league","slate","fixture","ohana","mandarin","celebration","sponsorPaint","westFeed"]),Vs=n=>document.getElementById(n);function Jd(n,e,t,i){let s=Vs("pitchPlayer"),r=Vs("cueName"),a=Vs("cueLine"),o=Vs("cueLock"),c=Vs("cuePlay"),l=n.boards,u=!1,f="",h=!1;function m(){if(s.hidden||u)return;let _=l.pinned||l.archive,b=Math.round(1e3*(_?l.t%8.5:l.t)),y=_?8500:Math.round(l.duration*1e3);a.max=y,a.value=Math.min(y,b),a.style.setProperty("--ad-f",(100*b/y).toFixed(2)+"%");let T=Math.floor(b/1e3),M=l.title+T+"-"+y;f!==M&&(a.setAttribute("aria-valuetext",l.title+" \xB7 "+T+" \u79D2\uFF0C\u5171 "+y/1e3+" \u79D2"),f=M)}function v(){if(s.hidden)return;let _=l.entries[l.index];if(!_)return;let b=l.archive?"QNET \xB7 Midea":l.title,y=_.id==="unilumin"?"Unilumin \xB7 \u8054\u8C03":b;r.querySelector("span").textContent=y,r.title=b+" \xB7 \u67E5\u770B\u6295\u653E\u53C2\u8003\u53CA\u5E7F\u544A\u5217\u8868",r.setAttribute("aria-label",r.title),r.querySelector("i").style.background=_.bg;let T=h&&l.active?"\u6682\u505C\u573A\u8FB9\u5E7F\u544A":"\u64AD\u653E\u573A\u8FB9\u5E7F\u544A";Kn(c,l.active?"pause":"play"),c.title=T,c.setAttribute("aria-label",T),o.disabled=l.archive,o.setAttribute("aria-pressed",String(l.pinned||l.archive)),o.classList.toggle("active",l.pinned||l.archive),o.title=l.archive?"\u5E74\u62A5\u573A\u666F":l.pinned?"\u89E3\u9664\u5355\u6761\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF",o.setAttribute("aria-label",o.title),m()}function x(){u&&(u=!1,l.last=0,v(),e())}function d(_,b){h=jx.has(_.id)&&!_.seat&&!_.tour&&!b,s.hidden=!h,h||x(),v()}function p(_){_==="play"?t("ads"):_==="pin"?t("lock"):_==="title"?(i("settings"),requestAnimationFrame(()=>Vs("programme")?.scrollIntoView({block:"center",behavior:"instant"}))):l.change(_==="next"?1:-1),v(),e()}a.addEventListener("pointerdown",_=>{_.button===0&&(u=!0,a.setPointerCapture(_.pointerId))});for(let _ of["pointerup","pointercancel","lostpointercapture","blur"])a.addEventListener(_,x);return a.addEventListener("input",()=>{let _=Math.min(+a.max-1,+a.value)/1e3,b=l.pinned||l.archive?Math.floor(l.t/8.5)*8.5:0;l.t=b+_,l.elapsed=l.t,l.last=0,l.paint(l.t),a.style.setProperty("--ad-f",(100*_*1e3/+a.max).toFixed(2)+"%"),a.setAttribute("aria-valuetext",l.title+" \xB7 "+_.toFixed(1)+" \u79D2"),f="",e()}),{show:d,tick:m,sync:v,action:p,get dragging(){return u}}}var eh={latitude:53.48314102,longitude:-2.20038462,axis:-10.141257},Gs="2026-08-23",{sin:Yt,cos:Ki,tan:th,asin:$d,atan2:Jx,PI:$x,round:Kx,min:ef,max:ih}=Math,di=$x/180,Kd=n=>ef(1,ih(0,n)),jo=n=>[Math.floor(n/60),n%60].map(e=>("0"+e).slice(-2)).join(":"),Jo=n=>!/^202[67]-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))?Gs:new Date(n).toISOString().slice(0,10)===n&&n>="2026-07-01"&&n<="2027-06-30"?n:Gs;function Qd(n,e){let t=new Date(Date.UTC(n,e,0));return t.getTime()-t.getUTCDay()*864e5}function Qx(n,e){let t=n+432e5,i=new Date(n).getUTCFullYear(),s=t>=Qd(i,3)&&t<Qd(i,10);return{utc:n+6e4*(e-(s?60:0)),bst:s}}function Gr(n=Gs,e=900){let t=Jo(n),i=Date.parse(t);e=Number.isFinite(e)?ef(1439,ih(0,Kx(e))):900;let{utc:s,bst:r}=Qx(i,e),a=(s/864e5+24405875e-1-2451545)/36525,o=(280.46646+a*(36000.76983+3032e-7*a))%360*di,c=(357.52911+a*(35999.05029-1537e-7*a))*di,l=.016708634-a*(42037e-9+1267e-10*a),u=di*(125.04-1934.136*a),f=di*(23+(26+(21.448-a*(46.815+a*(59e-5-a*.001813)))/60)/60+.00256*Ki(u)),h=di*((1.914602-a*(.004817+14e-6*a))*Yt(c)+(.019993-101e-6*a)*Yt(2*c)+289e-6*Yt(3*c)),m=o+h-di*(.00569+.00478*Yt(u)),v=$d(Yt(f)*Yt(m)),x=th(f/2)**2,d=4/di*(x*Yt(2*o)-2*l*Yt(c)+4*l*x*Yt(c)*Ki(2*o)-.5*x*x*Yt(4*o)-1.25*l*l*Yt(2*c)),p=720-4*eh.longitude-d+(r?60:0),_=(e-p)*.25*di,b=eh.latitude*di,y=Yt(b)*Yt(v)+Ki(b)*Ki(v)*Ki(_),T=$d(y)/di,M=(180+Jx(Yt(_),Ki(_)*Yt(b)-th(v)*Ki(b))/di+360)%360,g=th(T*di),w=T>85?0:T>5?(58.1/g-.07/g**3+86e-6/g**5)/3600:T>-.575?(1735+T*(-518.2+T*(103.4+T*(-12.79+T*.711))))/3600:-20.772/g/3600,D=T+w,R=di*(M-eh.axis),L=di*ih(.3,D),U=[Yt(R)*Ki(L),Yt(L),-Ki(R)*Ki(L)],I=Kd((D-6)/24),O=1-I*I*(3-2*I),B=Kd((3-D)/8);return{sun:U,altitude:D,azimuth:M,date:t,minutes:e,solarNoon:p,bst:r,dusk:O,night:B*B*(3-2*B),dawn:e<p?O:0}}function tf(n){let e=Jo(n),t=715,i=725;for(;t>1&&Gr(e,t-5).altitude>=1;)t-=5;for(;i<1438&&Gr(e,i+5).altitude>=1;)i+=5;return{date:e,min:t,max:i}}var Ai=n=>document.getElementById(n),$o=class{constructor(e,t){this.w=e,this.redraw=t,this.shown=!1,this.playing=!1,this.mins=900,this.slot=Ai("solarTime"),this.field=Ai("solarDate"),this.frame=Ai("sunDial"),this.playBtn=Ai("solarPlay"),this.launch=Ai("solarToggle"),this.range(Gs),this.field.addEventListener("change",()=>{this.field.value&&(this.stop(!1),this.range(this.field.value),this.set(this.mins))}),this.slot.oninput=()=>{this.stop(!1),this.goal=+this.slot.value,this.slide||(this.slide=requestAnimationFrame(()=>{this.slide=0,this.set(this.goal,!0)}))},this.slot.onchange=()=>{cancelAnimationFrame(this.slide),this.slide=0,this.set(+this.slot.value)},this.playBtn.onclick=()=>this.playing?this.stop():this.play(),Ai("solarClose").onclick=()=>{this.close(),this.launch.focus({preventScroll:!0})},document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.stop()})}range(e){this.period=tf(Jo(e));let{date:t,min:i,max:s}=this.period;this.slot.min=i,this.slot.max=s,this.field.value=t,Ai("solarFrom").textContent=jo(i),Ai("solarUntil").textContent=jo(s)}set(e,t=!1){let{min:i,max:s,date:r}=this.period;this.mins=Math.min(s,Math.max(i,Math.round(e)))||900;let a=this.w.setObservation(r,this.mins,t);this.slot.value=this.mins;let o=jo(this.mins),c=a.bst?"BST":"GMT";Ai("solarStamp").textContent=o,Ai("solarButtonLabel").textContent=o,this.launch.title="\u66FC\u5F7B\u65AF\u7279\u65E5\u7167 \xB7 "+o+" "+c,this.slot.setAttribute("aria-valuetext",o+" "+c),Ai("solarZone").textContent=c,Ai("solarAngle").textContent="\u592A\u9633\u9AD8\u5EA6 "+a.altitude.toFixed(1)+"\xB0\u3000\u65B9\u4F4D "+Math.round(a.azimuth)+"\xB0",this.slot.style.setProperty("--pct",100*(this.mins-i)/(s-i)+"%"),this.redraw()}sync(e=!1){!this.w.observation&&this.shown&&this.close(!1),this.frame.hidden=e||!this.shown,this.launch.setAttribute("aria-expanded",String(!this.frame.hidden)),this.launch.setAttribute("aria-pressed",String(!!this.w.observation)),this.launch.classList.toggle("active",!!this.w.observation),this.w.observation||(this.launch.title="\u6309\u65E5\u671F\u548C\u65F6\u95F4\u67E5\u770B\u65E5\u7167")}open(){this.w.observation||this.set(this.mins),this.shown=!0,this.sync()}stop(e=!0){this.playing=!1,clearTimeout(this.timer),cancelAnimationFrame(this.slide),this.slide=0,this.playBtn.title="\u64AD\u653E\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title),Kn(this.playBtn,"play"),e&&this.w.observation&&this.w.scrubbing&&this.set(this.mins)}play(){this.playing=!0,Kn(this.playBtn,"pause"),this.playBtn.title="\u6682\u505C\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title);let{min:e,max:t}=this.period,i=this.mins>=t-2?e:this.mins,s=performance.now(),r=()=>{if(!this.playing)return;let a=i+Math.floor((performance.now()-s)*(t-e)/48500);if(a>=t){this.set(t),this.stop(!1);return}this.set(a,!0),this.timer=setTimeout(r,this.w.compact?154:99)};r()}close(e=!0){this.stop(e),this.shown=!1,this.frame.hidden=!0,this.launch.setAttribute("aria-expanded","false")}restore(e){this.close(!1),this.range(e.get("date")||Gs),this.set(+e.get("minute")||900)}encode(e){this.w.observation&&(e.set("date",this.period.date),e.set("minute",String(this.mins)))}};var In=432,Qn=576,Hs=4,e1=8;function t1(n,e,t,i){let s=e.image.data,r=t;r.fill(1/0),s.fill(0);for(let{group:a,material:o,geometry:c}of n){let l=o==="tierFront"?0:o==="tierRear"?1:o==="touchLED"?2:-1;if(l<0||i.domestic&&(l===2||a==="UEFA \u2022 NW access"||a==="Sideline \u2022 NW returns")||a.startsWith("UEFA")&&!i.match&&!i.domestic)continue;let u=c.attributes.position.array,f=c.attributes.uv.array;for(let h=0,m=0;h<u.length;h+=12,m+=8){let v=u[h],x=u[h+2],d=u[h+3]-v,p=u[h+5]-x,_=Math.hypot(d,p);if(_<1e-4)continue;let b=f[m]/65535,y=f[m+2]/65535,T=d/_,M=p/_,g=b-(T*v+M*x)*(y-b)/_,w=e1+.35,D=Math.max(0,Math.floor(In/2+Hs*(v+Math.min(d,0)+Math.min(-w*M,0)-1.17))),R=Math.min(In,Math.ceil(In/2+Hs*(v+Math.max(d,0)+Math.max(-w*M,0)+1.17))),L=Math.max(0,Math.floor(Qn/2+Hs*(x+Math.min(p,0)+Math.min(w*T,0)-1.17))),U=Math.min(Qn,Math.ceil(Qn/2+Hs*(x+Math.max(p,0)+Math.max(w*T,0)+1.17)));for(let I=L;I<U;I++)for(let O=D;O<R;O++){let B=(O+.5-In/2)/Hs-v,Y=(I+.5-Qn/2)/Hs-x,G=-M*B+T*Y;if(G<-.105||G>w)continue;let W=T*B+M*Y,z=Math.max(-W,W-_,0);if(z>1.1)continue;let q=G*G+z*z*2,ee=O+In*I;if(r[ee]<=q)continue;r[ee]=q;let ue=ee*4;s[ue]=g+2+4*l,s[ue+1]=x*T-v*M,s[ue+2]=T*(y-b)/_,s[ue+3]=M*(y-b)/_}}}e.needsUpdate=!0}var Ko=class{constructor(e,t){this.w=e,this.metrics=new Float32Array(In*Qn);let i=this.planes=new Hn(new Float32Array(In*Qn*4),In,Qn,ri,si);i.magFilter=i.minFilter=Xe,i.generateMipmaps=!1;let s=this.rt=new mt(e.compact?1024:2048,64,{generateMipmaps:!0,minFilter:ni,magFilter:pt,type:zt,depthBuffer:!1,stencilBuffer:!1});this.scene=new ii,this.uniforms={...e.boards.material("tierFront").uniforms};let r=new $e({name:"Pitch perimeter \xB7 moving irradiance",depthTest:!1,depthWrite:!1,uniforms:this.uniforms,defines:{LIGHT_STRIP:1},vertexShader:`
      varying vec2 flux;
      void main(){
         flux=uv*vec2(1.,4.);
         gl_Position=vec4(position.xy,0.,1.);
      }
      `,fragmentShader:t}),a=new lt(new ln(2,2),r);a.frustumCulled=!1,this.scene.add(a);let o=e.uniforms;o.panelPlane={value:i},o.panelFlux={value:s.texture},o.fluxResolution={value:s.width},this.frames=0}update(){let e=this.w,t=e.boards,i=e.renderer,s=2*+t.match+ +t.domestic,r=e.camera,a=r.position,o=a.x<-29&&a.y>12.2,c=[s,t.archive,t.pinned,t.layoutMode.value,o,t.clock.value,t.t].join("/");if(this.key===c)return;this.layout!==s&&(t1(e.data.geos,this.planes,this.metrics,t),this.layout=s),this.key=c;let l=i.getRenderTarget();i.setRenderTarget(this.rt),i.render(this.scene,r),i.setRenderTarget(l),this.frames++}},Qo=`
uniform sampler2D panelPlane,panelFlux;
uniform float fluxResolution;
// Each row covers one display bank, integrated vertically over the luminous
// height. A second, direction-dependent lobe follows the observer on wet grass.
vec3 panelBounce(vec3 point,vec3 normal,vec3 eye,float wet,float gloss,out vec3 specular){
    specular=vec3(.0);
    if(point.y>3.36||point.y<-.26||abs(point.x)>49.||abs(point.z)>68.||max(abs(point.x)/27.6,abs(point.z)/48.8)<1.)return vec3(.0);
    vec4 link=texture2D(panelPlane,point.xz/vec2(108.,144.)+.5);
    if(link.x<.44)return vec3(.0);
    float bank=floor(link.x*.25);
    vec2 along=normalize(link.zw);
    vec2 face=vec2(-along.y,along.x);
    float d=dot(face,point.xz)-link.y;
    if(d<=.004||d>=8.)return vec3(.0);
    float origin=link.x-4.*bank-2.+dot(point.xz,link.zw);
    float h=.486-point.y;
    float lift=h+.45,low=h-.45;
    float len=sqrt(d*d+h*h+.003);
    vec3 toLamp=vec3(-face.x*d,h,-face.y*d)/len;
    float inc=clamp(dot(normal,toLamp),0.,1.);
    float amt=.5*(lift/sqrt(d*d+lift*lift+.003)-low/sqrt(d*d+low*low+.003));
    float size=fluxResolution*length(link.zw);
    float radius=clamp(log2(max(1.,size*len*.85)),.0,3.82);
    vec2 coord=vec2(origin,(bank+.50)*.25);
    vec3 light=textureLod(panelFlux,coord,radius).rgb;
    light*=.46;
    vec2 blur=vec2(.63*len*length(link.zw),.061*max(.0,1.-radius*.31));
    light+=.27*(textureLod(panelFlux,coord+blur,radius).rgb+textureLod(panelFlux,coord-blur,radius).rgb);
    float cone=smoothstep(.001,.128,d)*(1.-smoothstep(5.5,8.,d));
    vec3 color=light*amt*cone*(.12+.88*inc);
    if(wet+gloss>.08){
       vec3 axis=reflect(-eye,normal);
       float reach=-dot(axis.xz,face);
       float span=d/max(reach,.18);
       float ht=(point.y+span*axis.y-.036)/.9;
       float margin=.052+span*mix(.337,.115,gloss);
       float cover=1.-smoothstep(.36,.5+margin,abs(ht-.5));
       cover*=smoothstep(.11,.46,reach)*(1.-smoothstep(4.,8.,span));
       float u=origin+dot(axis.xz,link.zw)*span;
       vec2 mirror=vec2(u,(bank+clamp(ht,.238,.762))*.25);
       float level=clamp(log2(max(1.,size*span*(.412-.251*gloss))),0.,2.77);
       vec3 streak=textureLod(panelFlux,mirror,level).rgb;
       float fresnel=pow(clamp(1.-dot(eye,normal),0.,1.),3.);
       specular=streak*cover*cone*(.21+.79*fresnel)*(.079*wet+.116*gloss*gloss)/(1.+span*.52);
    }
    return color;
}
`;var el=`
float inkSeg(vec2 p,vec2 a,vec2 b,float halfWidth){
 vec2 d=b-a;
 vec2 v=p-a-d*clamp(dot(p-a,d)/dot(d,d),.0,1.);
 return length(v)-halfWidth;
}
float matchLine(vec2 at){
 vec2 p=abs(at);
 float ds=abs(length(p)-9.15)-.06;
 ds=min(ds,inkSeg(p,vec2(0),vec2(34.,0.),.06));
 ds=min(ds,inkSeg(p,vec2(34.,0.),vec2(34.,52.5),.06));
 ds=min(ds,inkSeg(p,vec2(0.,52.5),vec2(34.,52.5),.06));
 if(p.y>29.){
   ds=min(ds,inkSeg(p,vec2(20.16,52.5),vec2(20.16,36.),.06));
   ds=min(ds,inkSeg(p,vec2(0.,36.),vec2(20.16,36.),.06));
   ds=min(ds,inkSeg(p,vec2(9.16,52.5),vec2(9.16,47.),.06));
   ds=min(ds,inkSeg(p,vec2(0.,47.),vec2(9.16,47.),.06));
   float arc=abs(length(p-vec2(0.,41.5))-9.15)-.06;
   ds=min(ds,max(arc,p.y-36.));
   float corner=abs(length(p-vec2(34.,52.5))-1.)-.06;
   ds=min(ds,max(corner,max(p.x-34.,p.y-52.5)));
   ds=min(ds,inkSeg(p,vec2(34.1,42.35),vec2(34.43,42.35),.05));
   ds=min(ds,inkSeg(p,vec2(23.85,52.63),vec2(23.85,52.95),.05));
 }
 ds=min(ds,min(length(p),length(p-vec2(0.,41.5)))-.128);
 if(at.x< -33.7&&p.y<19.){
    float k=3.45+.78*clamp(floor((p.y-3.45+.18)/.78),0.,18.);
    float x=35.+.72*clamp(floor((p.x-35.+.18)/.72),0.,6.);
    ds=min(ds,inkSeg(p,vec2(35.,k),vec2(35.,k+.41),.044));
    ds=min(ds,inkSeg(p,vec2(39.9,k),vec2(39.9,k+.41),.044));
    ds=min(ds,inkSeg(p,vec2(x,3.45),vec2(x+.36,3.45),.0425));
    ds=min(ds,inkSeg(p,vec2(x,17.9),vec2(x+.36,17.9),.0425));
    ds=min(ds,inkSeg(p,vec2(35.1,1.05),vec2(39.78,1.05),.036));
 }
 return ds;
}
`,nf=`
float coverage(float d,float w,float t){
 return clamp(.5-d/w,.0,1.)-clamp(.5-(d+2.*t)/w,.0,1.);
}
float paintAt(vec2 p,float variance){
 float d=matchLine(p);
 vec2 fx=dFdx(p),fy=dFdy(p);
 float width=max(length(fx),length(fy));
 float t=p.x< -34.55&&abs(p.y)<19.?.043:.06;
 if(d>width+.012)return 0.;
 float pixel;
 if(width<.058){
   pixel=coverage(d+variance*.019,max(.014,.86*width),t);
 }else{
   vec2 diagonal=fx+fy,other=fx-fy;
   float a=matchLine(p+diagonal*.31);
   float b=matchLine(p-diagonal*.31);
   float c=matchLine(p+other*.31);
   float e=matchLine(p-other*.31);
   float m=max(max(a,b),max(c,e))-d;
   float spread=max(.027,1.68*max(max(abs(a-b),abs(c-e))*.5,m*.803));
   pixel=.25*(coverage(a,spread,t)+coverage(b,spread,t)+coverage(c,spread,t)+coverage(e,spread,t));
 }
 return pixel;
}
`;var Ws=`
uniform float breaks,skyClock;
vec2 windShift(){
  float t=skyClock;
  return vec2(t*1.467+2.1*sin(.209*t),t*.712-3.71*sin(.152*t));
}
float cloudGap(vec2 p){
  vec2 r=p-windShift();
  // Wind carries the gaps across the pitch. Two crossing scales keep
  // the front edge broader than the small, isolated patches behind it.
  vec2 q=r+vec2(18.45,12.51);
  float u=q.x+.09*q.y+2.4*sin(q.y*.086);
  float v=q.y-.14*q.x+3.2*sin(q.x*.092);
  vec2 dunes=sin(vec2(u,v)*vec2(.023,.0196));
  float cell=dot(dunes,dunes*vec2(1.374,1.041));
  float edge=.065*sin(v*.217+1.41*cos(u*.132))+.052*cos(u*.263-v*.086);
  float bank=1.-smoothstep(.014,1.16,cell+edge);
  float scatter=.041+.071*cos(v*.088-u*.071)+.024*sin(v*.251-u*.121)*sin(u*.204+v*.0123);
  return clamp(.916*bank+scatter,.0,1.);
}
float castLight(vec3 p,vec3 source){
  if(breaks<.5)return 1.;
  return .12+.88*cloudGap(p.xz-p.y*source.xz/max(.16,source.y));
}
`;var tl=`
vec2 touchline(vec2 p){
 if(historical>1.5){
   if(abs(p.y)>40.)return vec2(.5+(p.y-sign(p.y)*49.07)/6.14,(p.x+36.968)/5.193);
   return vec2(.5+(p.y-sign(p.y)*20.51)/29.01,((p.x+38.629)/3.54+(p.y<0.?2.:1.))/3.);
 }
 vec2 t=vec2((abs(p.y)-3.872)/13.71,(p.x+39.721)/4.557);
 float north=1.-step(0.,p.y);
 return vec2(mix(t.x,1.-t.x,north),(t.y+north)*.5);
}
bool inMark(vec2 p){
 if(historical>1.5){
   float y=abs(p.y);
   return (p.x> -38.629&&p.x< -35.089&&y>6.005&&y<35.015)||
          (p.x> -36.968&&p.x< -35.237&&y>46.&&y<52.14);
 }
 return p.x< -35.164&&p.x> -39.721&&abs(p.y)>3.872&&abs(p.y)<17.582;
}
`;var i1=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage"],n1=`
attribute vec4 tint,irradiance,spotsLight,polish;
#ifdef USE_INSTANCING_COLOR
attribute vec4 reverseLight;
#endif
varying vec3 mNorm;
varying vec4 photometric;
varying vec4 lightField;
varying vec4 seatReverse;
varying vec3 seatAxis;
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
  seatAxis=vec3(0.);seatReverse=irradiance;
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
  seatAxis=instanceMatrix[2].xyz;
  seatReverse=reverseLight;
  #endif
  #ifdef TAG
  st=labelRect.xy+uv*labelRect.zw;
  #endif
  #endif
  vec4 W=modelMatrix*a;
  wp=W.xyz;
  gl_Position=projectionMatrix*viewMatrix*W;
}
`,sf=`
uniform float dusk,night,clockTime,dawn,diffuseSky;
uniform sampler2D skyDay,skyGold,skyCloud,skyBreaks;
${Ws}
uniform float hdr,exposure;
uniform vec3 sun;
const float PI=3.141592654;
const float INVTAU=.159154943;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
vec2 skyUV(vec3 D){return vec2(atan(D.z,D.x)*INVTAU+.5,asin(clamp(D.y,-.9999,.9999))/PI+.5);}
vec2 orientCapture(vec3 D,float source,float t){
 vec2 forward=normalize(sun.xz);
 float a=dot(D.xz,forward);
 float b=dot(D.xz,vec2(-forward.y,forward.x));
 float target=mix(.836527,.109728,t);
 float ele=asin(clamp(D.y,-.9999,.9999));
 // Preserve the horizon at low winter elevations. Anchor the disc in each source panorama.
 float lo=sat(ele/max(source,.003));
 lo=mix(lo,smoothstep(0.,1.,lo),.31);
 float hi=sat((ele-source)/(PI*.5-source));
 float mapped=target*lo+(PI*.5-target)*mix(hi,hi*hi,.47*t);
 vec2 dir=normalize(mix(vec2(.5541,.37674),vec2(.7673,.63185),t));
 vec2 xz=a*dir+b*vec2(-dir.y,dir.x);
 return vec2(atan(xz.y,xz.x)*INVTAU+.5,mapped/PI+.5);
}
vec3 fromSky(sampler2D channel,vec2 uv,float blur){
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 vec3 img=textureGrad(channel,uv,dx*exp2(blur),dy*exp2(blur)).rgb;
 return (exp2(5.5*img)-1.)/3.;
}
vec3 captureRadiance(vec3 D,float blur) {
 // Align both textured skies before cross-fading in linear light.
 float source=asin(clamp(sun.y,.001,.9999));
 vec3 skyHDR;
 if(breaks>.5){
    // Set the panorama's brightest bank over the sun, then move the cloud sheet
    // past the opening without changing the buildings, horizon or solar position.
    vec2 f=normalize(sun.xz);
    vec2 shift=.048*vec2(sin(skyClock*.059),sin(skyClock*.033));
    vec3 a=normalize(D-vec3(shift.x,0.,shift.y)*max(0.,D.y));
    vec2 r=vec2(dot(a.xz,f),dot(a.xz,vec2(-f.y,f.x)));
    vec2 axis=normalize(vec2(.5164158,.3918837));
    vec2 plane=r.x*axis-r.y*vec2(-axis.y,axis.x);
    float e=asin(clamp(a.y,-.99999,.99999));
    float elev=e+(0.865486-source)*min(1.,e/source)*smoothstep(0.,.64,PI*.5-e);
    vec2 tx=vec2(atan(plane.y,plane.x)*INVTAU+.5,elev/PI+.5);
    vec3 rad=fromSky(skyBreaks,tx,blur);
    float peak=max(max(rad.r,rad.g),rad.b);
    skyHDR=rad/(.587+peak*.523)*vec3(1.004,.994,1.04);
 }else if(diffuseSky>.5)skyHDR=fromSky(skyCloud,skyUV(D),blur);
 else if(dusk<.001)skyHDR=fromSky(skyDay,orientCapture(D,source,0.),blur);
 else if(dusk>.999)skyHDR=fromSky(skyGold,orientCapture(D,source,1.),blur);
 else {
   vec3 bright=fromSky(skyDay,orientCapture(D,source,0.),blur);
   vec3 amber=fromSky(skyGold,orientCapture(D,source,1.),blur);
   float blend=smoothstep(.055,.945,dusk);
   skyHDR=mix(bright,amber,blend);
 }
 vec3 tint=mix(vec3(1.025,1.102,1.079),mix(vec3(1.4,.91,.60),vec3(1.25,.93,.81),dawn),dusk);
 tint=mix(tint,vec3(1.,1.,.976),diffuseSky);
 skyHDR*=tint;
 float gap=1.-smoothstep(.17,.956,skyHDR.r);
 if(breaks>.5){
   skyHDR*=vec3(1.309,1.252,1.257);
 }else if(diffuseSky>.5){
   // Cool sky openings between bright banks of cloud.
   vec3 breakSky=mix(vec3(.184,.493,.864),vec3(.583,.789,1.058),sat(1.-D.y));
   skyHDR=skyHDR*vec3(1.055,1.072,1.082);
   skyHDR=mix(skyHDR,breakSky,gap*.358);
 }else{
   float clear=sat((skyHDR.b-skyHDR.r)*1.65)*(1.-smoothstep(.1,.93,dusk));
   skyHDR*=mix(vec3(1.),vec3(.52,1.144,1.128),clear);
 }
 float e=sat(dot(D,sun));
 float disk=smoothstep(.999937,.999989,e);
 float shaft=pow(e,6.)*.153+pow(e,37.)*.26+pow(e,897.)*.82+disk*16.;
 vec3 sunTint=mix(vec3(1.,.972,.895),vec3(1.36,.72,.297),dusk);
 skyHDR+=sunTint*shaft*(1.-diffuseSky)*(1.-.956*breaks);
 float horizon=pow(1.-sat(D.y),7.);
 vec3 haze=mix(vec3(.6,.72,.93),vec3(.844,.539,.372),dusk);
 skyHDR=mix(skyHDR,haze,horizon*.536);
 float blue=pow(sat(1.-D.y),4.);
 vec3 ns=vec3(.00091,.0023,.00461)+vec3(.0047,.022,.041)*blue;
 ns+=min(skyHDR,vec3(1.5))*vec3(.0007,.0014,.0025);
 return mix(skyHDR,ns,night);
}
vec3 skySample(vec3 D,float blur){return pow(max(vec3(0.),captureRadiance(D,blur)),vec3(.45455));}
vec3 compressLight(vec3 c){
  vec3 x=max(vec3(.000001),c*exp2(exposure));
  vec3 bloom=max(vec3(0.),x-.49);
  return pow(min(x,vec3(.49))+.51*(1.-exp(-bloom*1.94)),vec3(.454545));
}
`,s1=sf+`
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
varying vec4 seatReverse;
varying vec3 seatAxis;
uniform sampler2D pitchMap,signMap,surfaceA,surfaceN,micro,depthSun,fieldLight;
uniform vec3 boardLight;
${Qo}
uniform float historical,damp;
${tl}
${el}
${nf}
uniform mat4 sunMatrix,projectionMatrix;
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
 // Surface detail follows the projected scale, attenuation follows the physical range.
 float apparent=dist*min(1.,1.79/projectionMatrix[1][1]);
 if(dot(mNorm,mNorm)>.027){
   vec3 ns=normalize(mNorm);
   n=mix(n,ns*sign(dot(n,ns)),1.-smoothstep(38.,126.,apparent));
   n=normalize(n);
 }
 vec3 base=C.rgb;
 float rough=finish.x,metal=finish.y,alpha=finish.z,glow=finish.w;
 float ao=C.a;
 vec2 xy=projection(n,wp);
 float close=1.-smoothstep(22.,92.,apparent);
 bool outside=length(wp.xz*vec2(.0112,.009))>1.;
 float radial=max(abs(wp.x)*.023,abs(wp.z)*.01595);
 float fascia=max(0.,1.-smoothstep(.86,1.43,radial));
 float cover=closedRoof*(1.-smoothstep(34.,42.,wp.y))*smoothstep(.58,1.37,radial);
 vec3 grass=vec3(0.);
 if(matID==12){
   grass=texture2D(pitchMap,st).rgb; 
   float v=grit(wp.xz*.74);
   float small=grit(wp.xz*.258)+grit(wp.xz*3.38)*.7;
   float weather=texture2D(micro,wp.xz*.008).r;
   base=grass*vec3(.971,.851,1.0)*(1.+v*.54+small*.31+(weather-.57)*.062);
   float sheen=1.-.06*abs(view.y)+.035*dot(view,sun);
   base*=sheen;
   if(historical>.5&&inMark(wp.xz)){
      vec4 mark=texture2D(signMap,touchline(wp.xz));
      base=mix(base,mark.rgb*(.892+.453*v+.218*small),mark.a*.871);
   }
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
   if(matID==21&&wp.y>17.16&&wp.y<18.172&&abs(wp.x)>55.&&abs(wp.x)<73.&&abs(wp.z)<64.1){
      float texel=(1.-smoothstep(.00018,.0017,max(fwidth(st.x),fwidth(st.y))));
      float yarn=.5+.5*sin(st.x*6855.)*sin(st.y*6571.+st.x*541.);
      float weave=grit(wp.zy*7.15);
      base*=1.+texel*(.105*(yarn-.5)+.127*weave);
      n=normalize(n+vec3(.047*sin(51.*wp.z+wp.y),.041*sin(wp.z*125.+wp.y*5.),.027*cos(wp.z*75.))*texel);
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
   bool floorboard=abs(n.y)>.93&&wp.y<.1&&wp.x< -52.98&&wp.x> -64.313;
   vec2 grainUV=xy;
   bool sideways=abs(n.y)<.71;
   if(floorboard){
      vec2 grid=vec2(wp.x+64.207,abs(wp.z)-2.042)/.153;
      vec2 id=floor(grid);
      float j=mod(id.x-id.y,8.);
      sideways=j>=4.;
      vec2 key=sideways?id-vec2(0.,7.-j):id-vec2(j,0.);
      grainUV=(grid-key)*.193+vec2(hash(key*.127),hash(key.yx+312.432));
      float head=sideways?mod(grid.y-key.y,4.):mod(grid.x-key.x,4.);
      float edge=fract(sideways?grid.x:grid.y);
      float inset=min(min(head,4.-head),min(edge,1.-edge));
      base*=mix(.72,1.,smoothstep(.0,.021,inset));
   }
   vec2 axis=sideways?grainUV.yx:grainUV;
   vec3 oak=texture2D(surfaceA,axis*vec2(.819,.927)).rgb;
   float fiber=oak.b-.498;
   base*=.976+fiber*.691+grit(axis*vec2(.45,3.18))*.21;
   rough=clamp((floorboard?.359:.441)-fiber*.398,.23,.59);
   vec2 v=(sideways?oak.gr:oak.rg)-vec2(.50196);
   vec3 dns=abs(n.y)>.71?vec3(v.x,0.,v.y):abs(n.x)>abs(n.z)?vec3(0.,v.y,v.x):vec3(v,0.);
   n=normalize(n+.739*dns*close);
 }else if(matID==8||matID==9||matID==1||matID==2||matID==7||matID==23||matID==24||matID==26){
   float sz=matID==9?.29:(matID==8?.47:(matID==23?.223:(matID==24?.497:.53)));
   vec2 tc=xy*sz;
   vec3 surf=texture2D(surfaceA,tc).rgb;
   if(matID==23||matID==24){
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
   vec2 local=objectPos.xy+vec2(.13,.46)*objectPos.z;
   float gritFine=grit(local*5.28),dust=grit(xy*.67);
   vec3 seatSide=vec3(seatAxis.z,0.,-seatAxis.x);
   float a2=abs(dot(n,seatAxis));
   float rim=smoothstep(.145,.212,abs(objectPos.x));
   float emboss=1.-smoothstep(.002,.024,max(fwidth(local.x),fwidth(local.y)));
   float curl=smoothstep(.791,.86,objectPos.y);
   float contour=1.-smoothstep(.02,.174,abs(objectPos.y-.741));
   float hand=smoothstep(.61,.98,a2)*sign(dot(n,seatAxis));
   // Derive the warped normal in the seat's own frame for all instance headings.
   vec3 bend=-seatSide*(objectPos.x*(.361+rim*.303+1.17*smoothstep(14.,57.,apparent)));
   bend.y=.092*contour+.41*curl-.052*rim;
   bend+=vec3(0.,gritFine,0.)*emboss*.095+seatSide*emboss*grit(local*5.28+.373)*.116;
   n=normalize(n+hand*bend);
   base*=1.+.038*rim+.083*emboss*gritFine+.044*close*dust;
   rough=clamp(rough+.056*dust+.194*emboss*gritFine-.063*rim-.061*curl,.092,.46);
 }else if(matID==6){
   base*=.962+.038*grit(wp.xz*.538);
 }
 #ifdef CABINET
    vec2 enamel=objectPos.xy;
    vec2 tile=mod(enamel+vec2(.198,.0),vec2(.396,.3))-vec2(.198,.15);
    tile.x=mod(enamel.x,.396)-.198;
    vec2 t=wp.xy+wp.z*vec2(.683,.026);
    float stipple=grit(t*3.76)*.82+.37*grit(t*8.336);
    float scuff=grit(t*vec2(.67,3.81));
    float dust=grit(t*.431);
    float finishMask=1.-smoothstep(.204,.45,base.r);
    base*=1.+(.49*stipple+.273*dust+.187*scuff)*(.53+.47*finishMask);
    rough=clamp(rough+stipple*.212+scuff*.177,.154,.88);
    if(matID==0)n=bump(n,xy*2.88,.119+.065*stipple);
    float thickness=abs(objectPos.z);
    float plate=float(thickness>.094&&thickness<.1012);
    float dc=length(vec2(tile.x,abs(tile.y)-.112));
    float lockShade=.25*(1.-smoothstep(.0,.014,max(0.,dc-.014)));
    float borders=.19*(1.-smoothstep(.0,.021,min(.197-abs(tile.x),.147-abs(tile.y))));
    float post=.28*(1.-smoothstep(.0,.032,max(0.,abs(abs(enamel.x)-.4)-.079)));
    ao*=1.-plate*(lockShade+borders+post);
    ao*=.819+.181*smoothstep(.013,.173,enamel.y);
 #endif
 float lit=night>.999||diffuseSky>.99||dot(n,sun)<-.03?0.:sunMask(wp,n);
 vec2 lawnUV=vec2(.5+wp.x/82.,.5-wp.z/121.);
 vec4 season=vec4(.56);
 bool lawn=matID==12||matID==13||(wp.y<.032&&abs(wp.x)<40.99&&abs(wp.z)<60.48);
 if(lawn){
   season=texture2D(fieldLight,lawnUV);
   float visibility=mix(season.r,mix(season.g,season.b,dawn),dusk);
   // Resolve short, movable occluders from the live cascades in front of the technical lane.
   float apronEdge=max(smoothstep(35.6,38.4,abs(wp.x)),smoothstep(55.3,58.,abs(wp.z)));
   if(apronEdge>.0)visibility*=mix(1.,lit,apronEdge*(1.-smoothstep(.99,1.,diffuseSky)));
   lit=mix(lit,visibility*(1.-night)*(1.-diffuseSky),closedRoof);
 }
 float gapSun=castLight(wp,sun);
 if(breaks>.5)lit*=gapSun*(lawn?2.138:.492);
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
 float seatBack=matID==3?smoothstep(-.61,.2,-dot(seatAxis,n))*(1.-smoothstep(.32,.96,n.y)):0.;
 vec4 bake=mix(lightField,seatReverse,seatBack);
 bool realBake=bake.r>0.003;
 float ambientOcc=realBake?bake.r:1.;
 if(realBake){
   float skyFraction=clamp(bake.g/max(.33,.48+.42*n.y),.0,1.);
   float access=mix(.104+.88*pow(skyFraction,.69),1.,1.-closedRoof);
   float cavity=mix(.26,1.,smoothstep(.03,.9,ambientOcc));
   float terrain=smoothstep(.87,1.16,radial)*(1.-smoothstep(1.75,2.95,radial));
   float depth=1.-skyFraction;
   // Blue light reflected between seats, warm daylight on the concrete and green pitch bounce.
   vec3 returnLight=mix(vec3(.062,.076,.085),vec3(.054,.082,.126),terrain);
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
     float returnSky=1.-smoothstep(.052,.382,bake.g);
     float shade=closedRoof*returnSky*(1.-.81*direct*lit);
     incident*=1.-shade*(.078+.219*seatBack);
     incident*=1.-.24*seatBack;
     if(C.b>C.r*1.48&&C.b>.515){
       base*=mix(vec3(.93,1.,1.014),vec3(.833,.997,1.021),diffuseSky);
       base*=mix(vec3(1.),vec3(.82,.937,.964),shade);
       base*=mix(vec3(1.),vec3(.776,.847,1.226),seatBack);
       float diffuseReturn=1.-.69*seatBack;
       base*=mix(vec3(1.),vec3(.914,1.124,1.113),diffuseReturn);
       incident+=vec3(.013,.033,.058)*diffuseReturn*foot;
       incident+=vec3(.0018,.008,.027)*seatBack*(.45+.55*crown)*ambientOcc;
       float skyShade=breaks*smoothstep(.81,1.26,radial)*smoothstep(.3,4.9,wp.y);
       base*=mix(vec3(1.),vec3(.702,.93,.99),skyShade*(1.-seatBack));
     }else{
       incident+=vec3(.034,.049,.066)*foot;
     }
   }
 }
 if(matID==8&&wp.y>.14&&wp.y<38.&&radial>.91&&radial<2.03){
    float landing=smoothstep(.234,.89,n.y);
    incident+=vec3(.041,.047,.061)*landing*(.52+.48*ambientOcc);
    // Exposed strips of concrete catch the sky through the gaps in the roof.
    incident*=1.+(.274+.243*diffuseSky)*landing*ambientOcc;
    // The pale anti-slip finish of the steps picks up the whole sky vault.
    float steps=landing*smoothstep(.85,.907,C.r)*smoothstep(.794,.849,C.g);
    float returns=.49+.51*smoothstep(.18,.79,ambientOcc);
    incident+=vec3(.737,.681,.602)*steps*returns*(1.+.088*diffuseSky);
    ao=mix(ao,max(ao,.826),.96*steps);
    // Sand-coloured riser inserts receive reflected light from the broad
    // horizontal anti-slip surface even when the edge of the roof is dark.
    float riser=smoothstep(.83,.865,C.r)*smoothstep(.784,.801,C.g)*(1.-smoothstep(.719,.755,C.b))*(1.-smoothstep(.24,.612,abs(n.y)));
    incident+=vec3(.427,.358,.255)*riser*(.72+ambientOcc*.42)*(1.+.41*diffuseSky);
    ao=mix(ao,max(ao,.846),.966*riser);
    if(wp.y>=9.291&&wp.y<9.852&&C.b>C.r&&C.b<.78&&C.r>.606&&abs(n.y)<.48){
       // Satin finish on the high side of the club balcony parapet.
       float edge=smoothstep(9.32,9.77,wp.y);
       float streak=grit(xy*vec2(.224,.05))+.27*grit(xy*vec2(1.43,.225));
       ao=max(ao,.565+.389*edge);
       incident+=vec3(.103,.182,.273)*(.542+.553*edge+.641*streak);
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
   base=mix(base,base*vec3(.934,.964,.897)*(1.-.142*smoothstep(.085,.791,view.y)*close),diffuseSky);
   base+=vec3(.021,.009,.041)*max(0.,direction)*side*diffuseSky;

   base+=vec3(.029,.037,.037)*(1.-smoothstep(.019,.211,view.y))*diffuseSky;
   base*=mix(1.,1.-.113*orientation,diffuseSky*side);
   float coat=1.+reel*.15+.068*sat(dot(-view,sun));
   incident=turfSky*(skyFace*1.03+.056)*(1.+1.524*diffuseSky)+lit*direct*turfSun*coat;
   float skyCut=1.-smoothstep(.71,1.34,radial);
   incident*=.876+.124*skyCut;
   // A thinner, worn, lighter-coloured sward on the technical side.
   float worn=smoothstep(34.74,35.82,-wp.x)*(1.-smoothstep(53.,56.,abs(wp.z)));
   float wash=1.-smoothstep(37.9,41.1,-wp.x);
   float paths=grit(wp.xz*vec2(1.67,.138));
   incident+=worn*vec3(.358,.352,.314)*(.75+.25*wash+.42*paths)*(1.+.65*diffuseSky);
   base=mix(base,base*vec3(.874,.904,1.139)+vec3(.072,.031,.118),worn*(.564+.42*wash+.17*paths));
   if(breaks>.5){
     // A grazing view catches diffuse blue light on the cut ends. Blend away
     // the broad mowing tint in the albedo before applying this extra sheen.
     float meadow=border*(1.-worn);
     float longitudinal=-orientation*2.;
     float b=sat((1.-view.y)*1.24);
     float facing=direction*(.19+.81*abs(view.z));
     float crosswise=longitudinal*(.19+.81*abs(view.x));
     vec3 tint=vec3(1.086,.992,.765);
     tint+=b*(vec3(.124,.053,.306)*crosswise+vec3(.142,.079,.363)*facing);
     tint.b+=.174*(1.-gapSun)+.267*(1.-smoothstep(.095,.249,view.y))-.078*smoothstep(.215,.396,view.y);
     float grain=.164*orientation+.08*direction*mix(.31,.99,sat(abs(wp.x)/28.));
     vec3 leaf=grass*vec3(.963,.841,1.)*tint/max(.727,1.+grain);
     base=mix(base,leaf*(.94+.1*(1.-view.y)+.16*grit(wp.xz*.224)),meadow);
     incident*=mix(vec3(1.065+.23*worn),mix(vec3(.202,.457,.978),vec3(1.221,1.132,1.16),gapSun),meadow);
   }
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
    vec3 match=directLamp+reflected+vec3(.031,.042,.066)*(.28+.72*ambientOcc);
    if(matID==3)match*=vec3(1.018,1.149,1.129);
    // Lighting falls off quickly behind the two tiers. Amber boxes and blue coves remain visible.
    float shadowBowl=smoothstep(4.5,29.1,wp.y)*smoothstep(.968,1.29,radial);
    match*=1.-shadowBowl*.53;
    if(matID==7)match+=vec3(.004,.011,.019);
    if(wp.y>24.&&wp.y<51.)match*=mix(vec3(1.),vec3(.356,.451,.408),smoothstep(24.,34.,wp.y));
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
    float portal=smoothstep(17.8,19.2,wp.y)*(1.-smoothstep(22.31,23.42,wp.y));
    incident+=emit*(.4*tunnel+.471*restaurant+.494*portal)*(1.-dusk*.531);
    if(matID==8&&wp.y>15.2&&C.r>.837&&C.g>.786)evening+=vec3(.083,.079,.069)*ambientOcc;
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
    float vignette=exp(-sq((wp.x+58.442)*.224)-sq((abs(wp.z)-6.183)*.228));
    incident*=vec3(.71,.779,.847)*(.88+.121*vignette);
    incident+=vec3(.084,.067,.049)+(.192*bar+.713*run)*vec3(1.,.751,.523);
    float down=exp(-sq(wp.y-.681)*.94);
    float fromBar=1.-smoothstep(.05,.66,abs(back-2.19));
    incident+=down*fromBar*vec3(.09,.047,.024);
    if(wp.y<.57){
       float kick=exp(-sq((back-2.329)/.154));
       float skirting=exp(-sq((abs(wp.z)-4.56)/.432))*step(wp.x,-53.98);
       incident*=1.-sat((.64*kick+.57*skirting)*(.8-wp.y));
    }
 }
 float innerEye=smoothstep(39.,50.,-cameraPosition.x)*(1.-smoothstep(3.,5.,cameraPosition.y))*(1.-smoothstep(10.93,13.14,abs(cameraPosition.z)))*(1.-smoothstep(69.,76.,-cameraPosition.x));
 incident*=1.+innerEye*.678;
 // Finite luminous strip. The frame and the radiance lookup share the same time.
 vec3 panelReflection;
 float specMask=smoothstep(.31,.81,1.-rough);
 float pitchWater=(matID==12||matID==10||matID==13||lawn)?damp:0.;
 float fluxScale=.674+.753*night+.268*dusk;
 vec3 reflected=panelBounce(wp,n,view,pitchWater,specMask,panelReflection);
 incident+=reflected*fluxScale;
 if(wp.y>3.34&&wp.y<16.91&&abs(wp.x)<76.&&abs(wp.z)<95.){
    float posRing=atan(wp.x,-wp.z)/6.2831853+.5;
    vec3 message=textureLod(panelFlux,vec2(posRing,.875),3.9).rgb;
    incident+=(vec3(.023,.051,.087)+.157*message)*exp(-sq(wp.y-8.56)*.125)*(.41+night+dusk*.22)*smoothstep(1.19,1.54,radial);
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
 if(restaurant>.001&&rough<.7){
    vec3 axis=reflect(-view,n);
    vec3 top=wp+axis*((2.824-wp.y)/max(.049,axis.y));
    vec2 pt=vec2(top.x+60.29,abs(top.z)-8.97);
    float cove=abs(length(pt)-2.655);
    float a=.011+.233*rough+.018*dist;
    float streak=exp(-sq(cove/a))+.49*exp(-sq((cove+.01)/(a*3.088)));
    float glint=exp(-sq((abs(top.z)-3.64)/(.38+a)))*pow(max(0.,cos((top.x+58.813)*3.331)),8.);
    linearColor+=vec3(1.,.711,.45)*(.153*streak+.24*glint)*smoothness*smoothness*smoothstep(.02,.37,axis.y)*(.59+metal*2.3);
 }
 if(matID==11){
   if(C.b>.635&&C.r<.29){
      vec3 skyReturn=vec3(.003,.022,.034)*(.68+.58*hemi);
      linearColor+=skyReturn*(.41+.67*ambientOcc)*(.81+.19*sat(n.y))*(1.-.45*night);
   }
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
   if(matID==3)fresnel*=.73;
   if(matID==4||matID==5||matID==37){
      ref*=vec3(.876,.961,1.03);
      linearColor*=.84;
   }
   linearColor=mix(linearColor,ref,fresnel);
   if(matID==3){
      // Reflect the roof opening, its glazed transition and the upper row of floodlights.
      float height=max(2.,38.79-wp.y);
      vec2 aperture=wp.xz+R.xz*height/max(.028,R.y);
      vec2 box=abs(aperture)/vec2(42.2,62.9);
      float d=length(box*.53)+max(box.x,box.y)*.394;
      float beam=smoothstep(.082,.25,R.y);
      float roofEye=beam*(1.-smoothstep(.81,1.168,d));
      float rail=beam*exp(-sq((d-1.028)*11.67));
      float gleam=mix(.022,.101,pow(fres,.43))*roofEye;
      gleam+=(.091*rail+.034*roofEye)*max(.0, .97-rough*2.);
      float crown=smoothstep(.808,.854,objectPos.y)*smoothstep(.14,.581,n.y);
      float scuff=mix(.85,1.097,grit(objectPos.xy*1.851)+.5);
      gleam+=crown*(.047+.153*roofEye+.229*rail)*scuff;
      gleam*=.26+.74*close;
      vec3 edgeLight=vec3(.724,.873,1.06)*gleam*ambientOcc*(.88+.55*bake.g)*ao;
      linearColor+=edgeLight*(1.-.57*night);
      linearColor+=vec3(.068,.084,.124)*night*rail*ao;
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
   // Multiwall roof sheets. Integrate fine channels as they approach a pixel.
   vec3 skyward=captureRadiance(-view,1.629);
   float transmitted=sat(dot(-view,sun));
   float milky=pow(transmitted,3.3)*(.347+.653*gapSun);
   float incidence=sat(abs(n.y)*.46+.54*abs(dot(n,sun)));
   float side=1.-smoothstep(0.,.71,view.y);
   vec3 shade=mix(vec3(.183,.309,.463),vec3(.638,.717,.822),incidence);
   vec3 air=mix(shade,min(skyward,vec3(1.44)),.379);
   vec3 sunlight=mix(vec3(1.014,.994,.916),vec3(1.67,.932,.348),dusk);
   vec3 tint=mix(vec3(.743,.834,.912),vec3(.963,.991,1.037),direct);
   vec3 through=(air*.688+shade*.23)*tint;
   through+=sunlight*milky*(.873-.363*diffuseSky);
   vec2 panel=vec2(st.x*4.,st.y*2.);
   float d=min(fract(panel.x),1.-fract(panel.x));
   float seam=(1.-smoothstep(.001,.014+fwidth(panel.x),d))*(1.-smoothstep(.08,.22,fwidth(panel.x)));
   float span=st.x*112.;
   float ribs=.5+.5*cos(6.2831853*span);
   float trace=pow(ribs,4.)*(1.-smoothstep(.367,1.015,fwidth(span)));
   float dirt=grit(wp.xz*.508)+.5*grit(wp.xz*1.784);
   float glaze=(.966-.143*seam-.124*trace+.142*dirt+.089*grit(panel*vec2(.312,.011)));
   float joint=1.-smoothstep(.003,.067,d);
   glaze-=joint*.084;
   linearColor=mix(through*glaze,vec3(.0039,.0098,.0175)*glaze,night);
   linearColor*=mix(.982,1.1,side);
   alpha=clamp(.787+seam*.18+trace*.065+fres*.163,.67,.99);
 }
 if(matID==10&&wp.y>22.&&C.b>C.r&&st.x>0.){
    // Powder-coated grille with staggered perforations and a shadowed horn.
    vec2 m=st*vec2(169.,37.);
    float lod=1.-smoothstep(.278,1.043,max(fwidth(m.x),fwidth(m.y)));
    m.x+=.5*mod(floor(m.y),2.);
    float hole=1.-smoothstep(.232,.418,length(fract(m)-.5));
    vec2 driver=vec2(fract(st.x*4.)-.5,st.y-.5);
    float horn=1.-smoothstep(.213,.47,length(driver));
    float shade=(.906-.331*horn)*(.77+(.308-.737*hole)*lod);
    linearColor=shade*(linearColor*2.08+vec3(.0047,.0064,.0097)*(.97+fres*1.4)*(1.-.65*night));
 }
 if(matID==4)alpha=mix(.189,.681,fres);
 if(matID==4&&st.x>.021&&st.x<.978&&wp.y>21.8){
    // Broad reflections on the oblique PC sheets, die marks at the folded edge.
    float band=smoothstep(.0,.094,min(st.y,1.-st.y));
    float edge=fract(st.x*2.);
    float joint=smoothstep(.06,.091,min(edge,1.-edge));
    float louvre=step(.5,st.x);
    float scale=grit(wp.xz*vec2(.74,1.13))+.21*grit(wp.xy*8.);
    linearColor*=vec3(.673,.85,.989)*(.823+.23*band+.051*scale);
    linearColor+=vec3(.007,.016,.026)*(.76+fres)*(1.-.89*night);
    float insideView=1.-smoothstep(87.,102.,abs(cameraPosition.x));
    float opacity=.315+.334*fres+.13*louvre+.179*insideView;
    alpha=clamp(opacity+.106*(1.-band*joint)-.03*scale,.242,.916);
 }
 else if(matID==4&&wp.y>23.2&&abs(wp.x)>62.&&abs(wp.z)<88.&&cameraPosition.y<37.){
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
 if(matID==14||matID==13)linearColor+=vec3(.066,.067,.062)*smoothstep(.2,.83,base.r);
 if(matID==8&&wp.y<.08&&radial<1.19){
    linearColor+=pow(base,vec3(2.14))*vec3(.26,.24,.21)*(1.-night)*(.5+.52*diffuseSky);
 }
 if(matID==12){
    linearColor*=mix(vec3(.95,1.,.989),vec3(.704,.958,.852),night);
    float v=grit(wp.xz*2.4);
    float ink=paintAt(wp.xz,v);
    vec3 pigment=(incident*vec3(.741,.786,.783)+vec3(.054,.071,.064))*(.941+.221*v);
    float fade=.928-.246*smoothstep(25.,92.,dist);
    linearColor=mix(linearColor,pigment,ink*fade);
 }
 if(damp>.001&&(matID==12||matID==13)){
    // Water films reduce diffuse return, increase grazing reflection, and catch the floodlight rails.
    vec3 reflection=reflect(-view,n);
    float height=sat(abs(view.y));
    float moisture=sat(.83+.72*grit(wp.xz*.35)+.223*grit(wp.xz*1.09))*damp;
    float blades=matID==12?1.:.39;
    float grazing=pow(1.-height,4.2);
    float vertical=smoothstep(-.027,.316,reflection.y);
    float lobe=pow(sat(dot(reflection,sun)),23.);
    float halfangle=pow(sat(dot(reflection,sun)),4.81);
    float nightRail=pow(1.-min(1.,abs(reflection.y-.405)),19.);
    float sparkle=sat(.67+grit(wp.xz*2.7)*2.23+.638*grit(wp.xz*31.));
    linearColor*=mix(vec3(1.),vec3(.672,.694,.724),moisture*blades);
    vec3 lights=mix(vec3(.921,1.,1.13),vec3(1.37,.72,.248),dusk);
    vec3 glints=lights*(lobe*.224+halfangle*.044)*lit*(1.-night);
    glints+=vec3(.786,.88,1.)*(.034*nightRail+.005)*night;
    vec3 skyReturn=mix(vec3(.029,.038,.049),vec3(.016,.024,.036),night);
    linearColor+=moisture*blades*(glints*(.23+.77*vertical)*(.35+.87*sparkle)+skyReturn*(.17+.346*vertical+.89*grazing));
 }
 #ifdef ROTOR
    // Glossy wet rubber and ribbed ABS. The grooves retain water below the nozzle lip.
    vec3 r=reflect(-view,n);
    float rotorRadius=length(objectPos.xz);
    float footing=smoothstep(.02,.12,objectPos.y);
    float wetSky=smoothstep(.24,.92,r.y);
    float bank=pow(max(0.,1.-abs(r.y-.462)),18.)*(.68+.32*cos(atan(r.x,r.z)*36.));
    float glint=pow(sat(dot(r,sun)),65.);
    float mould=grit(objectPos.xz*978.+objectPos.y*534.);
    float rock=smoothstep(.022,.064,rotorRadius)*(1.-metal*.74);
    linearColor*=.68+.39*footing+mould*.38;
    linearColor+=rock*(.007+.023*wetSky+.048*fres+.021*bank)*vec3(.76,.887,1.);
    linearColor+=vec3(.245,.305,.324)*glint*lit*(1.-diffuseSky)*(1.-night)*(1.+mould);
    linearColor+=vec3(.143,.203,.298)*bank*(.34+.66*night)*(.72+mould);
    linearColor*=.54+.46*smoothstep(.030,.043,rotorRadius)+.24*footing;
 #endif
 #ifdef CABINET
    vec3 axis=reflect(-view,n);
    float reflection=pow(sat(.46+.54*axis.y),2.14);
    float trim=smoothstep(.21,.526,C.r);
    float softbox=pow(max(0.,1.-abs(axis.y-.279)),12.);
    float clearcoat=.0027+.0046*reflection+.0037*softbox+.009*fres;
    float highlight=(.035+.129*trim)*softbox+trim*.068*pow(.5+.5*n.y,2.);
    float casing=smoothstep(.068,.178,base.r);
    linearColor*=mix(vec3(1.23,1.147,1.006),vec3(.861,.814,.756),trim);
    linearColor*=1.+.183*stipple;
    linearColor+=pow(ao,2.)*(.65+.71*stipple+.54*dust)*(clearcoat*(.23+.77*casing)+highlight)*vec3(.88,.941,1.)*(1.-.49*night);
    linearColor+=pow(boardLight,vec3(2.1))*(.009+.016*softbox)*fres;
    linearColor+=trim*.104*pow(1.-NoV,3.)*vec3(.923,.984,1.);
 #endif
 if(matID==15){
    float inclination=abs(dot(view,n));
    float beam=pow(inclination,26.);
    float scatter=.091+5.32*beam+3.818*pow(inclination,63.);
    linearColor*=.489+1.67*dusk+scatter*night;
    linearColor+=vec3(1.53,1.204,.694)*breaks*pow(inclination,1.84);
 }
 if(matID==17||matID==18)linearColor*=.86+.55*dusk+2.54*night;
 if(matID==5&&wp.y>12.1&&wp.y<25.&&night>.15){
    float dark=smoothstep(1.25,1.642,radial);
    linearColor*=vec3(.33,.368,.425)+.47*dark;
 }
 if(matID==19)linearColor*=.93;
 if(matID==19||matID==20)linearColor*=1.095+.171*night+.165*dusk;
 float fog=1.-exp(-max(0.,dist-26.)*(.000037+.000112*dusk+.000115*night));
 fog=max(fog,smoothstep(180.,990.,dist)*.80);
 float shine=pow(sat(dot(-view,sun)),6.);
 vec3 haze=mix(vec3(.57,.684,.80),vec3(.73,.596,.483)+vec3(1.26,.68,.308)*shine,dusk);
 haze=mix(haze,vec3(.026,.052,.093),night);
 linearColor=mix(linearColor,haze,fog);
 linearColor*=mix(vec3(.99,1.01,1.046),vec3(1.043,.988,.943),dusk);
 if(matID==7&&wp.y>27.)linearColor*=mix(vec3(.58,.646,.698),vec3(.402,.592,.666),diffuseSky);
 if(wp.y>22.&&breaks>.5&&(matID==7||matID==2||matID==1||matID==0)){
    float under=smoothstep(22.,34.,wp.y)*(1.-smoothstep(.218,.87,n.y));
    linearColor*=mix(vec3(1.),vec3(.506,.886,1.184),under);
 }
 if(matID==36&&night>.5){vec2 fp=xy*vec2(.286,.357)+.082;
    vec2 f=abs(fract(fp)-vec2(.48,.55));float w=1.-smoothstep(.203,.237,max(f.x,f.y));
    linearColor+=vec3(.61,.315,.088)*w*step(.786,hash(floor(fp)));}
 linearColor+=panelReflection*fluxScale;
 linearColor=max(linearColor,vec3(.00001));
 if(hdr>.5){gl_FragColor=vec4(min(linearColor,vec3(27.)),alpha);return;}
 vec3 rgb=compressLight(linearColor);
 rgb=hue(rgb,1.016-.053*dusk);
 rgb+=vec3(hash(gl_FragCoord.xy)-.5)/292.;
 gl_FragColor=vec4(rgb,alpha);
}
`,r1={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.286],glass:[.091,.285,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.771,0,1,.052],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72]},ie=n=>({value:n});function rf(n,e){let t={};return i=>{if(t[i])return t[i];let s=i1.indexOf(i==="domprint"||i==="graphic"?"poster":i);if(s<0)throw Error("unknown surface "+i);let[r=.7,a=0,o=1,c=0]=i==="domprint"?[.69,0,1,0]:i==="graphic"?[.59,0,1,.11]:r1[i],l={wood:"oak",leather:"hide",fabricMark:"flagCloth",grass:"turf",terrain:"terrain",urban:"wall",clinker:"brick",metal:"steel",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"paving",brick:"brick"}[i]||"stone",u=new $e({name:i,vertexShader:n1,fragmentShader:s1,side:it,transparent:o<1,depthWrite:o>=1,forceSinglePass:!0,defines:i==="number"?{TAG:1}:i==="fabricMark"?{PENNANT:1}:{},uniforms:{...n,signMap:i==="domprint"?e.premierMap:i==="graphic"?e.frontageMap:i==="grass"?n.activeStencil:e.signMap,matID:ie(s),finish:ie(new et(r,a,o,c)),surfaceA:e[l],surfaceN:i==="terrain"?e.paving:e[l+"N"]||e.stoneN,seat:ie(i==="shell"?1:0)}});return u.defaultAttributeValues.reverseLight=[0,0,0,0],u.defaultAttributeValues.irradiance=[0,0,0,0],u.defaultAttributeValues.spotsLight=[0,0,0,0],u.defaultAttributeValues.uv=[0,0],u.defaultAttributeValues.polish=[0,0,0,0],t[i]=u,u}}function af(n){let e=new $e({uniforms:n,side:qt,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:sf+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new lt(new mr(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var a1=`varying vec2 uv0;
 void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,o1=`
 varying vec2 uv0;
 uniform mat4 sunVP;
 uniform vec2 inverseSpan;
 uniform sampler2D occluders,glazing,source;
 uniform vec2 pitch;
 uniform float depthScale,spacing,penumbra;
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
   float radius=clamp(separation*penumbra,spacing*.81,5.96);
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
 }`;function nh(n,e,t=!1,i=!1){let s=new mt(n,e,{format:i?Rs:ri,minFilter:pt,magFilter:pt,generateMipmaps:!1,depthBuffer:t});return t&&(s.depthTexture=new Ot(n,e,Ct),s.depthTexture.minFilter=s.depthTexture.magFilter=Xe),s}var il=class{constructor(e){this.world=e,this.src=e.uniforms.fieldLight.value,this.camera=new hi(-1,1,1,-1,1,487),this.opaque=new wi({side:it}),this.opaque.colorWrite=!1,this.frost=new ws({side:it,color:0,depthWrite:!1,depthTest:!1}),this.kernel=new $e({uniforms:{sunVP:ie(new qe),inverseSpan:ie(new Ve),occluders:ie(null),glazing:ie(null),source:ie(this.src),pitch:ie(new Ve),depthScale:ie(486),spacing:ie(.04),penumbra:ie(.00465)},vertexShader:a1,fragmentShader:o1,defines:{TAPS:24},depthTest:!1,depthWrite:!1}),this.pass=new ii;let t=new lt(new ln(2,2),this.kernel);t.frustumCulled=!1,this.pass.add(t),this.last=null,this.updates=0}reset(){this.world.uniforms.fieldLight.value=this.src,this.last=null;for(let e of["opaqueRT","glassRT","fieldRT"])this[e]&&(this[e].dispose(),this[e]=null)}update(e=!1){let t=this.world,{scene:i,renderer:s,uniforms:r,compact:a,quality:o}=t,c=r.breaks.value>.5;if(!c&&!t.observation&&(!t.boards.warm||r.night.value>.99||r.diffuseSky.value>.99)){this.last&&this.reset();return}let l=e?0:o==="low"||a&&o!=="high"?1:o==="high"?3:2,u=[t.timeOfDay,t.observation?.date,t.observation?.minutes,t.roof,t.boards.warm,t.boards.match,t.boards.domestic,l].join("/");if(this.last===u)return;let f=s.capabilities.maxTextureSize,h=Math.min(f,[1024,1536,3072,4096][l]),m=c?[4,6,10,14][l]:[4,7,13,19][l],v=c?[17,28,48,72][l]:[10,16,31,49][l],x=m*82,d=m*121,p=r.sun.value,_=Math.max(.01,Math.hypot(p.x,p.z)),b=41*Math.abs(p.z)/_+60.5*Math.abs(p.x)/_+1.82,y=Math.max(4,p.y*(41*Math.abs(p.x)+60.5*Math.abs(p.z))/_+1.89),T=this.camera;T.left=-b,T.right=b,T.top=y,T.bottom=-y,T.position.copy(p).multiplyScalar(247),T.position.y+=.026,T.lookAt(0,.026,0),T.updateProjectionMatrix(),T.updateMatrixWorld(!0);let M=this.kernel.uniforms;if(M.sunVP.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),M.inverseSpan.value.set(1/(2*b),1/(2*y)),!this.fieldRT||this.fieldRT.width!==x){this.reset();let U=Math.round(h*.75);this.opaqueRT=nh(h,U,!0,!0),this.glassRT=nh(h/2,U/2,!1,!0),this.fieldRT=nh(x,d),M.occluders.value=this.opaqueRT.depthTexture,M.glazing.value=this.glassRT.texture,M.pitch.value.set(x,d),this.kernel.defines.TAPS=v,this.kernel.needsUpdate=!0}M.penumbra.value=c?.047:.00465,M.spacing.value=Math.max(.044,2*b/h,2*y/this.opaqueRT.height);let g=i.children.map(U=>U.visible),w=i.overrideMaterial,D=s.getRenderTarget(),R=s.getClearColor(new tt),L=s.getClearAlpha();try{let U=t.roof;for(let I of i.children){let O=I.userData;I.visible=!!(O.group&&(!O.event||I.visible)&&!O.skipShadow&&(U||!t.masts.includes(I))&&!/^(Pitch surrounds|Piazza |Campus |Neighbourhood|Tree |Tram |Grass|Medlock |Drainage)/.test(O.group))}i.overrideMaterial=this.opaque,s.setClearColor(16777215,1),s.setRenderTarget(this.opaqueRT),s.clear(),s.render(i,T);for(let I of i.children)I.visible=U&&I.userData.style==="poly";i.overrideMaterial=this.frost,s.setRenderTarget(this.glassRT),s.clear(),s.render(i,T),s.setRenderTarget(this.fieldRT),s.clear(),s.render(this.pass,T),r.fieldLight.value=this.fieldRT.texture,this.last=u,this.updates++}finally{s.setRenderTarget(D),s.setClearColor(R,L),i.overrideMaterial=w,i.children.forEach((U,I)=>U.visible=g[I])}}};var l1=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,c1=`
uniform vec4 screenArea,crestArea,goArea,content;
uniform float hdr,exposure,night,dusk,showFeed;
uniform sampler2D atlas,feed,partners,slate,fixture;
uniform float domestic;
uniform float continental,rows,seconds;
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
 bool cup=continental>.5;
 float aspect=wp.y>17.?1.955:1.60;
 if(cup){
   vec2 pos=vec2((uv.x-.5)*max(1.,aspect/1.7778)+.5,(uv.y-.5)*max(1.,1.7778/aspect)+.5);
   original=texture2D(slate,clamp(pos,.001,.999)).rgb;
   float sweep=.5+.5*cos(seconds*.71+uv.x*4.318+uv.y*2.01);
   original+=vec3(.18,.067,.086)*sweep*(.14+.86*uv.x)*(1.-original.r);
 }
 if(domestic>.5){
   vec2 p=vec2(uv.x,.5+(uv.y-.5)*1.9394/aspect);
   original=texture2D(fixture,clamp(p,.001,.999)).rgb;
   original+=vec3(.027,.031,.052)*(.5+.5*cos(seconds*.634+uv.x*3.12-uv.y*1.1))*(1.-original.r);
 }
 float bar=.182;
 vec2 frame=vec2((uv.x-bar)/(1.-bar),uv.y);
 vec2 crop=(frame-.5)*vec2(min(1.,aspect/1.954),1.)+.5;
 vec3 image=texture2D(feed,clamp(crop,0.,1.)).rgb;
 vec3 left=mix(vec3(.034,.097,.19),vec3(.046,.186,.369),uv.y);
 vec2 co=(uv-vec2(bar*.5,.664))/vec2(.153,.299)+.5;
 vec4 badge=sampleTile(crestArea,co);
 left=mix(left,badge.rgb,badge.a*step(max(abs(co.x-.5),abs(co.y-.5)),.5));
 if(uv.y<.428&&uv.y>.26){
   vec2 go=vec2(uv.x/bar,(uv.y-.26)/.168);
   left=sampleTile(goArea,go).rgb;
 }
 if(cup){
   bool home=uv.y>.5;
   vec2 q=vec2(uv.x/bar,(uv.y-(home?.725:.275))/.374);
   q.x=(q.x-.5)*.212+(home?.229:.77);q.y+=.5;
   vec3 badges=texture2D(slate,clamp(q,.001,.999)).rgb;
   left=mix(vec3(.026,.148,.605),badges,smoothstep(.01,.088,min(q.y,1.-q.y)));
 }
 if(domestic>.5){
   bool home=uv.y>.5;
   vec2 q=vec2(uv.x/bar-.5,(uv.y-(home?.75:.25))/.42);
   q.x=q.x*.401+(home?.232:.764);q.y=q.y+.5;
   left=texture2D(fixture,clamp(q,.001,.999)).rgb;
 }
 float marker=1.-smoothstep(.001,.008,abs(uv.x-bar));
 vec3 live=mix(left,image,step(bar,uv.x))+vec3(.34,.62,.87)*marker;
 if(uv.y<.121&&uv.x>bar){
   vec2 p=vec2(fract(frame.x*1.56-age*.227),1.-(id+1.-min(.993,.005+8.16*uv.y))/rows);
   vec2 raw=vec2(frame.x*1.56,uv.y*.51);
   live=textureGrad(partners,p,dFdx(raw),dFdy(raw)).rgb;
 }
 float transition=mod(id,4.)<.1?smoothstep(1.22,2.31,age):mod(id,4.)>2.9?1.-smoothstep(7.34,8.5,age):1.;
 if(cup){
   transition=mod(id,3.)<.1?.0:smoothstep(.49,1.61,age)*(1.-smoothstep(7.48,8.48,age));
 }
 if(domestic>.5)transition=id==.0?.0:smoothstep(.38,1.62,age)*(1.-smoothstep(7.31,8.5,age));
 float cover=smoothstep(uv.x*.56,uv.x*.56+.44,transition);
 vec3 rgb=mix(original,live,showFeed*cover);
 // At full magnification the roughly 6 mm face resolves into light-emitting packages.
 vec2 led=uv*vec2(2340.,1170.);
 float size=max(fwidth(led.x),fwidth(led.y));
 float dotField=1.-smoothstep(.264,.481,length(fract(led)-.5));
 rgb*=mix(.41+dotField*1.12,1.,smoothstep(.184,1.31,size));
 float reflectance=1.-abs(dot(normalize(cameraPosition-wp),normalize(cross(dFdx(wp),dFdy(wp)))));
 rgb*=1.-reflectance*.226;
 vec3 source=pow(max(rgb,.0001),vec3(2.2))*(1.17+.24*dusk+.42*night);
 gl_FragColor=vec4(hdr>.5?source:rgb*exp2(exposure*.45455),1.);
}
`,nl=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,o,c]=e.data.print[s];return ie(new et(r,1-a-c,o,c))},i=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:i.signMap,partners:e.boards.panel,slate:i.matchMap,fixture:i.fixtureMap,domestic:e.boards.domesticFlag,continental:e.boards.continental,rows:e.boards.rows,seconds:e.boards.clock,feed:ie(null),showFeed:ie(0),hdr:i.hdr,exposure:i.exposure,night:i.night,dusk:i.dusk,content:e.boards.rings[0].content},this.material=new $e({uniforms:this.form,name:"Corner video wall",vertexShader:l1,fragmentShader:c1,side:it}),this.camera=new Wt(36,1.6,.31,1096),this.targets=[new k(53.85,21.16,-78.29),new k(-53.85,21.16,-78.29),new k(53.85,21.16,78.29),new k(-115.184,10.209,-9.418),new k(-115.184,10.209,9.418),new k(-56.735,1.493,-10.16),new k(-56.735,1.493,10.16)],this.center=new k}update(){let e=this.w,t=e.camera,i=this.form,{renderer:s,scene:r,quality:a,compact:o}=e,c=a==="high",l=a==="low"||o&&!c,u=t.position,f=i.content.value.x,h=i.content.value.w,m=f*8.5+h,v=t.projectionMatrix.elements[5]*e.canvas.height,x=0;for(let w of this.targets){if(w.x<-108!=(u.x<-95&&u.y<45))continue;let D=w.y<2;if(D&&(u.y>3.6||u.x<-65||u.x>-52||u.z*w.z<0))continue;let R=this.center.copy(w).project(t),L=(D?.869:w.x<-108?3.3:7.98)/Math.max(.31,w.distanceTo(u));Math.abs(R.x)>1+L||Math.abs(R.y)>1+L||R.z>1||R.z<-1||(x=Math.max(x,v*L))}if(i.showFeed.value=+(this.active&&!!this.target),e.boards.domestic&&(f===0||h<.35)||e.boards.match&&(f%3===0||h<.444)||!this.active||x<12||u.y>74||e.inMotion||f%4===0&&h<1.21)return;let d=c?960:l?320:640,p=[f,e.boards.match,e.boards.domestic,e.timeOfDay,e.roof,d,e.boards.layoutMode.value].join("/");if(p===this.key&&Math.abs(this.last-m)<(l?1.08:x>324?.11:x>128?.2:.43))return;this.target?.width!==d&&(this.target?.dispose(),this.target=new mt(d,d*.625,{generateMipmaps:!0,minFilter:ni,magFilter:pt}));let _=this.camera,b=f%4,y=h/8.5;b===0&&(_.position.set(-68.7,30.95,0),_.lookAt(6,3,-11+y*16),_.fov=33),b===1&&(_.position.set(-3.65,20.23,91.02),_.lookAt(3-9*y,7,0),_.fov=41-y*9),b===2&&(_.position.set(34.12,1.87,-49.3),_.lookAt(-12.6,6,7+y*16.1),_.fov=46),b===3&&(_.position.set(-43+y*24,3.68,57.5),_.lookAt(5,6,-3),_.fov=37+y*7),_.updateProjectionMatrix(),_.updateMatrixWorld();let T=s.getRenderTarget(),M=i.hdr.value,g=r.children.filter(w=>w.visible&&(w.material===this.material||w.userData?.outside||e.ext.includes(w)&&w.userData.group!=="Cladding"||e.woodland.nodes.includes(w)||e.grass.levels.some(D=>D.o===w)));for(let w of g)w.visible=!1;try{i.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,_)}finally{s.setRenderTarget(T),i.hdr.value=M;for(let w of g)w.visible=!0}i.feed.value=this.target.texture,i.showFeed.value=1,this.last=m,this.key=p,this.takes++}};function of(){return{localMap:ie(null),localMatrix:ie(new qe),nearSize:ie(0),localCube:ie(null),probeAt:ie(new k),probeMin:ie(new k),probeMax:ie(new k),probeMix:ie(0),probeMip:ie(7)}}var h1={field:[[0,5.85,0],[-53,-.24,-76],[53,32,76]],lowerWest:[[-37.2,2.67,0],[-44.4,-.04,-54],[43,27,54]],club:[[-57.4,1.57,0],[-65.13,0,-2.04],[-43.2,3.07,2.04]],lounge:[[-60.1,1.55,-5.88],[-64.26,.05,-10.62],[-53.28,3.05,-2.03]],arcade:[[0,9.29,-157.2],[-17.91,5.07,-196],[17.91,21.56,-126.4]],hotel:[[2,18.3,-209.3],[-85,4.62,-286],[85,72,-184.01]],gate:[[-124,10.3,0],[-225,4.82,-82],[-94.3,69,82]],east:[[127,12.9,0],[94.3,4.82,-82],[226,69,82]],south:[[0,10.36,143.7],[-104,5.01,110.5],[104,67,225]]};function u1(n){return n.y<3.49&&n.x<-52.65&&n.x>-65&&n.z<-2.03&&n.z>-10.68?"lounge":n.y<4.5&&n.x<-43.52&&n.x>-71&&Math.abs(n.z)<3.4?"club":n.z<-122&&n.y<26&&Math.abs(n.x)<19.5&&n.z>-193?"arcade":n.z<-128?"hotel":n.z>116?"south":n.x<-96?"gate":n.x>96?"east":n.y<12.21&&n.x<-18&&Math.abs(n.z)<50?"lowerWest":"field"}var sl=class{constructor(e){this.world=e,this.cam=new hi(-12,12,12,-12,.5,209.5),this.center=new k(1e4,1e4,1e4),this.depthMat=new wi({side:it}),this.depthMat.colorWrite=!1,this.invalidate()}invalidate(){this.region=null,this.center.setScalar(1e4);let e=this.world.uniforms;e.nearSize.value=0,e.probeMix.value=0}update(e){let{uniforms:t,compact:i,quality:s,inMotion:r,timeOfDay:a,roof:o}=this.world,c=s==="high";if(s==="low"||i&&!c||this.world.scrubbing){t.nearSize.value=0,t.probeMix.value=0;return}a==="cloud"||a==="night"||e.y>60||e.lengthSq()>84e3?t.nearSize.value=0:this.center.distanceToSquared(e)>14.44&&!r?this.renderDepth(e,c?3072:2048):this.center.distanceToSquared(e)>162?t.nearSize.value=0:this.near&&(t.nearSize.value=this.near.width);let l=u1(e);this.region!==l?(t.probeMix.value=0,r||this.capture(l,c?256:128)):t.probeMix.value=1}renderDepth(e,t){let{renderer:i,scene:s,uniforms:r,woodland:a,roof:o,masts:c}=this.world,l=this.cam;if(this.near?.width!==t){this.near?.dispose();let d=new Ot(t,t,Ct);d.minFilter=d.magFilter=Xe,this.near=new mt(t,t,{depthTexture:d,depthBuffer:!0,minFilter:Xe,magFilter:Xe,generateMipmaps:!1})}this.center.copy(e);let u=this.center.clone(),f=r.sun.value;l.position.copy(u).addScaledVector(f,145),l.lookAt(u);let h=24/t;for(let d of[new k(1,0,0),new k(0,1,0)]){d.applyQuaternion(l.quaternion);let p=l.position.dot(d);l.position.addScaledVector(d,Math.round(p/h)*h-p)}l.updateMatrixWorld(!0);let m=s.children.map(d=>d.visible),v=i.getRenderTarget(),x=s.overrideMaterial;try{for(let d of s.children){let p=d.userData,_=(p.lvl===0||p.lvl===1)&&d.count>0&&d.name.startsWith("Seat_L");d.visible=_||!!p.group&&(!p.event||d.visible)&&(!p.skipShadow||p.style==="net"&&d.visible)&&(o||!c.includes(d))}s.overrideMaterial=this.depthMat,i.setRenderTarget(this.near),i.clear(),i.render(s,l),a.outside&&a.drawShadows(l)}finally{s.children.forEach((d,p)=>d.visible=m[p]),s.overrideMaterial=x,i.setRenderTarget(v)}r.localMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r.localMap.value=this.near.depthTexture,r.nearSize.value=t}capture(e,t){let{renderer:i,scene:s,uniforms:r,grass:a,lens:o}=this.world,c=r.hdr.value;this.cube?.width!==t&&(this.cube?.dispose(),this.cube=new Zn(t,{type:o.hdr?Xt:zt,minFilter:ni,magFilter:pt,generateMipmaps:!0,depthBuffer:!0}),this.probe=new wn(.227,1342,this.cube));let[l,u,f]=h1[e];this.probe.position.fromArray(l);let h=a.levels.map(m=>m.o.visible);for(let{o:m}of a.levels)m.visible=!1;r.probeMix.value=0,r.localCube.value=null,r.hdr.value=1;try{this.probe.update(i,s)}finally{r.hdr.value=c,a.levels.forEach((m,v)=>m.o.visible=h[v])}r.probeAt.value.fromArray(l),r.probeMin.value.fromArray(u),r.probeMax.value.fromArray(f),r.probeMip.value=Math.log2(t),r.localCube.value=this.cube.texture,r.probeMix.value=1,this.region=e}};var sh=[{id:"abu",title:"\u8D5B\u524D \xB7 Experience Abu Dhabi",bg:"#0051c5",accent:"#15baf7",count:25,speed:1.04},{id:"ohana",title:"\u70ED\u8EAB \xB7 Yas Residences",bg:"#525660",accent:"#a6cde3",count:19,speed:-.73},{id:"mo",title:"\u73AF\u5C4F \xB7 Mandarin Oriental",bg:"#032939",accent:"#ffffff",count:27,speed:.97},{id:"goal",title:"\u8FDB\u7403 \xB7 GOAL",bg:"#002675",accent:"#14c1dd",count:26,speed:-1.1}];var lf=`
mat2 spin(float a){
 float s=sin(a),c=cos(a);
 return mat2(c,s,-s,c);
}
vec3 panelBall(vec3 rgb,vec2 v,float clock){
 float r=dot(v,v);
 float aa=min(.21,.012+fwidth(r)*.48);
 vec3 n=vec3(v,sqrt(max(.0,1.-r)));
 vec3 obj=n;
 obj.xy=spin(-.26)*obj.xy;
 obj.xz=spin(clock*1.82)*obj.xz;
 obj.yz=spin(.81+clock*.28)*obj.yz;
 obj=abs(obj);
 const float phi=1.61803399;
 vec3 a=obj+obj.yzx*phi;
 vec3 b=obj*phi+obj.yzx/phi;
 float pentagon=max(max(a.x,a.y),a.z)*.644504;
 float opp=obj.x+obj.y+obj.z;
 float hexagon=max(max(b.x,b.y),max(b.z,opp))*.726543;
 float edge=pentagon-hexagon;
 float h=(opp-max(max(b.x,b.y),b.z))*.726543;
 float blur=min(.021,.001+fwidth(edge)*.65);
 float ink=smoothstep(-blur,blur,edge);
 float seam=1.-smoothstep(.0005,.004+blur,min(abs(edge),max(abs(h),edge)));
 vec3 skin=mix(vec3(.957,.977,1.),vec3(.053,.067,.088),ink);
 vec3 lamp=normalize(vec3(-.44,.53,.78));
 float lambert=max(.0,dot(n,lamp));
 skin*=.44+.579*lambert;
 skin*=1.-.48*seam;
 skin+=vec3(.33)*pow(max(.0,dot(n,normalize(lamp+vec3(0.,0.,1.)))),20.);
 skin+=vec3(.08,.092,.145)*pow(1.-n.z,4.);
 return mix(rgb,skin,1.-smoothstep(.93-aa,1.+aa,r));
}
vec3 supplierBand(vec3 color,float x,float y,float t){
 vec2 v=vec2((fract(x)-.93408)*8.,y-.5);
 float tail=sin(x*3.4-t*1.43);
 float arc=.029+.125*tail+.034*sin(14.*x-t*2.04);
 vec3 light=mix(vec3(.077,.296,.902),vec3(.999,.019,.377),.5+.5*cos(5.*x-.86*t));
 float width=.115+.085*cos(x*3.81+t*2.);
 float ray=exp2(-2.84*abs(y-arc)/width);
 float crown=exp2(-4.39*abs(y-arc-.055));
 vec3 dark=vec3(.066,.063,.148)+light*(.38*crown+.55*ray);
 dark+=light*exp2(-49.*abs(y-arc-.06))*.671;
 dark+=.185*light*exp2(-26.*abs(y-arc-.11));
 // Keep the stationary wordmark and text. Replace the still ball at the right.
 float keep=smoothstep(.427,.871,color.g);
 if(channel!=5)keep*=1.-step(.892,fract(x));
 vec3 final=mix(dark,vec3(.964,.978,1.),keep);
 return channel==5?final:panelBall(final,v*2.9583,t);
}
vec3 bluePass(vec3 original,float x,float y,float sec){
 float instant=sec*.377;
 float light=pulse(x*.51-instant-y*.112,.114);
 vec3 sky=mix(vec3(.041,.438,.709),vec3(.118,.733,.818),y);
 float flare=.046*sin(5.37*x-y*.483+instant*1.7)+.089*light;
 float thread=pulse(x*2.-y*.114+instant,.005);
 float accent=smoothstep(.61,.77,original.r)*(1.-smoothstep(.49,.774,original.b));
 vec3 graphic=mix(sky+vec3(flare*.53,flare*.74,flare)+vec3(.056,.112,.121)*thread,vec3(.777,.972,.211),accent);
 return mix(graphic,vec3(1.),smoothstep(.275,.976,original.r)*smoothstep(.4,.78,original.b));
}
`;var cf=`
uniform float domestic;
vec3 fasciaArt(float line,vec2 p,vec2 raw){
 vec2 coord=vec2(fract(p.x),1.-(line+1.-clamp(p.y,.0078,.9922))/16.);
 vec2 grad=raw*vec2(1.,.0625);
 return textureGrad(graphics,coord,dFdx(grad),dFdy(grad)).rgb;
}
// Three adjoining words, each containing four independently rolling apertures.
// Roll one glyph past the LED mask at a time rather than shearing a still word.
vec3 goalCelebration(float time){
 float u=pos.x*39.;
 float word=fract(u)*4.52;
 float digit=fract(word)*4.;
 float shift=time*1.34-.20*floor(digit)-.50*floor(word)-floor(u)*.103;
 float turn=smoothstep(.08,.81,fract(shift*.31));
 float raw=pos.y-turn;
 vec2 q=vec2(fract(word),fract(raw));
 vec3 t=fasciaArt(7.,q,vec2(u*4.52,pos.y));
 vec3 duskBlue=vec3(.014,.115,.364),turquoise=vec3(.014,.493,.583);
 vec3 sky=mix(duskBlue,turquoise,.5+.5*sin(pos.x*37.699-time*.94));
 float pass=1.-smoothstep(.03,.164,abs(fract(u*.3333-.152*time+.49)-.5));
 sky+=vec3(.014,.062,.116)*pass;
 return mix(sky,vec3(.774,.934,1.),t.r*(1.-step(3.,word)));
}
vec3 domesticArt(vec4 f,bool joined){
 float i=f.x;
 float sec=pinned>.5?programTime:f.w;
 float y=!joined?pos.y:channel==0?pos.y*.5:.5+pos.y*.5;
 float posX=pos.x;
 float scroll=pinned>.5?sign(f.z)*(f.w/8.5-.075*sin(f.w*6.283185/8.5)):f.z*(.064*f.w+.11*smoothstep(.5,2.3,f.w)+.30*smoothstep(4.94,6.76,f.w));
 if(channel==3&&i==3.)return goalCelebration(sec);
 float line=i;
 float reps=joined?f.y:floor(f.y*1.95+.5);
 if(channel==3){
   line+=4.;
   reps=i==2.?17.:i==1.?26.:23.;
   scroll=pinned>.5?scroll:scroll*.49;
 }
 if(channel==4){
   line+=8.;reps=i==3.?53.:29.;
   scroll=-scroll;
 }
 float u=posX*reps-scroll;
 if(channel==5){
   // Stair-media ads run up each riser, with a small alternative pan for the shorter formats.
   u=clamp(pos.y+.014*sin(sec*1.9),.003,.997);
   y=1.-pos.x;
 }
 vec3 col=fasciaArt(line,vec2(u,y),vec2(u,y));
 if(channel==3&&i==2.){
   // The white Mandarin Oriental wordmark is separated by warm illuminated facade panels.
   float x=fract(u);
   vec2 window=vec2(x*159.,y*5.02);
   vec2 panes=fract(window);
   float roof=.53+.15*step(.5,sin(x*262.))+.083*sin(x*96.);
   float glass=step(.236,panes.x)*step(.217,panes.y);
   vec3 facade=mix(vec3(.967,.756,.667),vec3(.793,.386,.308),step(y,roof));
   facade=mix(facade,vec3(.274,.202,.268),glass*step(y,roof)*.83);
   facade+=vec3(.207,.102,.06)*pulse(u-.16*sec,.031);
   col=mix(col,facade,step(.857,x));
 }
 if(channel==3&&i==0.)col*=vec3(.793,.809,.784);
 float glint=pulse(u*.25+.014*y-sec*.137,.019);
 float dark=1.-smoothstep(.52,.97,max(col.r,max(col.b,col.g)));
 col+=vec3(.032,.086,.14)*glint*dark;
 if(i==0.&&channel<2){
   float bands=sin(sec*1.04+posX*138.23+.41*y);
   col+=dark*vec3(.022,.05,.03)*bands;
 }
 if(i==3.&&channel!=3)col+=vec3(.01,.22,.19)*(.5+.5*cos(posX*37.699-sec*.94))*dark;
 return col;
}
`;var hf=[{id:"ucl",title:"UEFA Champions League",bg:"#0824a3",accent:"#05b8f6",count:23,speed:1.04},{id:"heineken",title:"Heineken",bg:"#007439",accent:"#40c76d",count:22,speed:-.86},{id:"ps5",title:"PlayStation 5",bg:"#0041bb",accent:"#23aafa",count:25,speed:1.16},{id:"lays",title:"Lay\u2019s",bg:"#ffd024",accent:"#ed2028",count:20,speed:-.89},{id:"fedex",title:"FedEx",bg:"#f9fafa",accent:"#fa6a21",count:27,speed:.87},{id:"mastercard",title:"Mastercard",bg:"#100f10",accent:"#ff4317",count:23,speed:-.97},{id:"crypto",title:"Crypto.com",bg:"#072751",accent:"#2874ce",count:22,speed:1.03},{id:"bet365",title:"bet365",bg:"#027b5b",accent:"#ffde1d",count:27,speed:-.94},{id:"hyundai",title:"Hyundai",bg:"#002c5f",accent:"#4a9beb",count:21,speed:.91},{id:"qatar",title:"Qatar Airways",bg:"#5c0632",accent:"#a25780",count:25,speed:-.93}];var uf=`
float fieldPhase(float v){
 return smoothstep(8.8,11.63,v)*(1.-smoothstep(81.41,84.92,v));
}
vec3 uefaRing(){
 float seconds=mod(programTime,85.);
 float dim=fieldPhase(seconds);
 float slide=smoothstep(.29,.7,fract(programTime/17.));
 float index=floor(programTime/17.)+slide;
 // Fixed positions through the presentation, then a short eased slide to the next partner.
 float x=pos.x*(channel==3?36.:48.)-.74-index;
 float m=mod(floor(x),12.);
 float lane=(mod(m,2.)+.5)*.5;
 float row=10.5+floor(m*.5);
 vec2 tex=vec2(lane+clamp((fract(x)-.5)*.662,-.249,.249),1.-(row-(pos.y-.5)*.5)/16.);
 vec2 raw=vec2(x*.662,pos.y/32.);
 float mark=textureGrad(graphics,tex,dFdx(raw),dFdy(raw)).r;
 float gap=fract(x+.5)-.5;
 float phase=sin(3.14159*2.*(programTime/8.5+x*.03));
 float stripe=gap*48.+(pos.y-.5)*(1.91+phase*.89)+sin(3.19*pos.y+phase*1.2);
 float fw=fwidth(stripe);
 float core=1.-smoothstep(.105,.23,abs(fract(stripe)-.5));
 float band=mix(core,.35,smoothstep(.086,.93,fw));
 band*=1.-smoothstep(.102,.134,abs(gap+(pos.y-.5)*.037));
 vec3 rays=.5+.5*cos(6.283185*(.6*pos.y+gap*2.35+vec3(.03,-.19,-.47)-programTime*.11));
 vec3 pre=vec3(.008,.161,.646)+vec3(.01,.074,.16)*(.51+.49*sin(2.*x-2.228*programTime+pos.y));
 vec3 base=mix(pre,vec3(.018,.025,.041),dim);
 vec3 accent=mix(vec3(.848,.762,1.),vec3(.106,.118,.316)+rays*.865,.44+dim*.56);
 base+=band*accent*.85;
 return mix(base,vec3(.94,.926,1.),mark);
}
vec3 uefaArt(vec3 color,vec4 frame,float u,float y,vec3 accent){
 float k=frame.x,t=frame.w;
 float white=max(color.r,max(color.g,color.b));
 float a=pulse(u*.54-y*.091-programTime*.174,.034);
 float g=1.-smoothstep(.49,.913,white);
 float phase=6.283185*(u*.24+programTime/8.5);
 if(k==0.||k==2.||k==6.||k==8.||k==9.){
    float v=sin(phase+y*.71);
    color+=accent*g*(.12*a+.157*(.56+.44*v));
    if(k==0.)color+=g*vec3(.109,.145,.123)*pulse(u*1.51-y*.166-t*.33,.012);
 }else if(k==1.){
    float halfTone=pow(max(.0,.51+.49*cos(phase+y*4.)),3.);
    color+=vec3(.022,.15,.035)*halfTone*(1.-smoothstep(.1,.63,color.r));
 }else if(k==3.){
    color+=vec3(.0,.119,.072)*smoothstep(.47,.92,color.g)*a;
 }else if(k==4.){
    color=mix(color,vec3(.439,.158,.655),a*smoothstep(.71,.99,color.g)*.79);
 }else if(k==5.){
    float b=length(vec2((fract(u)-.5)*2.44,y-.5));
    color+=vec3(.85,.21,.018)*.29*g*pulse(b-.172*programTime,.084);
 }else if(k==7.){
    color+=vec3(.0,.151,.086)*g*a;
 }
 return color;
}
`;var fn=[{id:"etihad",title:"Etihad",bg:"#09233a",accent:"#247090",count:27,speed:1.07},{id:"puma",title:"PUMA",bg:"#080f1c",accent:"#255380",count:26,speed:-1.38},{id:"mcfc",title:"Manchester City",bg:"#2b96ca",accent:"#9de3fc",count:23,speed:.93},{id:"byd",title:"BYD",bg:"#134285",accent:"#258cc9",count:24,speed:1.41},{id:"eand",title:"etisalat and",bg:"#db383a",accent:"#ff7950",count:27,speed:-1.15},{id:"okx",title:"OKX",bg:"#07090d",accent:"#767b7e",count:24,speed:1.2},{id:"air",title:"Etihad",bg:"#d8942a",accent:"#fff2b9",count:27,speed:-1.31},{id:"aux",title:"AUX",bg:"#084fba",accent:"#5cc9ef",count:23,speed:1.21},{id:"betway",title:"Betway",bg:"#111a1f",accent:"#96e543",count:24,speed:-1.03},{id:"rev",title:"Revolut",bg:"#0a1b38",accent:"#297cee",count:28,speed:1.48},{id:"lucozade",title:"Lucozade Sport",bg:"#0756b3",accent:"#ffac31",count:23,speed:-1.4},{id:"asahi",title:"Asahi Super Dry",bg:"#c7d1dd",accent:"#69788a",count:23,speed:1.07},{id:"citylight",title:"Manchester City",bg:"#a9d5ed",accent:"#ffffff",count:23,speed:-1.03},{id:"stand",title:"Etihad Stadium",bg:"#051e36",accent:"#558bbc",count:21,speed:.82},{id:"act",title:"Etihad Airways",bg:"#027bb0",accent:"#94d7f5",count:30,speed:1.49},{id:"city",title:"Manchester City",bg:"#031d3a",accent:"#3982a3",count:23,speed:-.96},{id:"publicis",title:"Publicis Sapient",bg:"#f9f9f8",accent:"#fe414d",count:21,speed:1.3},{id:"qnet",title:"QNET",bg:"#ff792c",accent:"#fbb661",count:23,speed:1.21},{id:"joie",title:"Joie",bg:"#fa8a31",accent:"#ffb240",count:23,speed:-.96},{id:"unilumin",title:"Unilumin Sports",bg:"#15152f",accent:"#883094",count:21,speed:1.04},{id:"pumaBlue",title:"PUMA \xB7 \u84DD\u8272\u6A2A\u7248",bg:"#10b3cd",accent:"#dbff48",count:24,speed:-1.17},{id:"midea",title:"Midea",bg:"#01a2d4",accent:"#41ddff",count:31,speed:-1.14,archiveOnly:!0}];var oh=["tierFront","tierRear","touchLED","ribbonA","ribbonB","risersLED"],df=`
 attribute vec4 tint;
 uniform int channel;
 varying vec2 matrixLocal;
 varying vec2 pos;
 varying vec3 surface;
 void main(){
    float address=dot(tint.rg,vec2(256.,1.))/257.;
    matrixLocal=vec2(address*(256.-(channel==1?3.:4.)*tint.b),144.*uv.y);
    pos=uv;surface=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }
`,lh=`
#ifdef LIGHT_STRIP
 varying vec2 flux;
 #define pos vec2(flux.x,fract(flux.y))
 #define channel int(floor(flux.y))
#else
uniform int channel;
varying vec2 matrixLocal;
varying vec2 pos;
varying vec3 surface;
#endif
uniform sampler2D graphics;
uniform vec4 content,nextContent;
uniform vec3 colorA,colorB;
uniform float night,dusk,phase,layoutMode,hdr,exposure;
uniform float continental,rows,programTime,pinned;
float pulse(float u,float w){return 1.-smoothstep(w,w+.035,abs(fract(u)-.5));}
${uf}
${cf}
${lf}
float speed(float t){
  // A steady travel interrupted by a short hold on the wordmark.
  float a=clamp(t/8.5,0.,1.);
  return mix(.179*t,.284*t-1.19*smoothstep(.19,.72,a),.61);
}
float travel(vec4 frame){
  float m=frame.x, t=frame.w;
  if(pinned>.5)return sign(frame.z)*(t/8.5-.071*sin(t*6.283185/8.5));
  if(continental>.5)return frame.z*(t*.084+.247*smoothstep(.53,1.44,t)+.428*smoothstep(5.71,6.96,t));
  float f=speed(t);
  if(m==1.)f=.18*t+.23*smoothstep(1.8,2.6,t)+.34*smoothstep(5.2,6.2,t);
  if(m==3.||m==7.)f=.097*t+.21*sin(t*.547);
  if(m==4.||m==8.)f=.155*t+.118*smoothstep(5.1,6.3,t);
  if(m==16.)f=.087*t+.32*smoothstep(.6,1.7,t)+.3*smoothstep(4.4,5.86,t);
  if(m==17.)f=.124*t+.17*sin(.75*t);
  if(m==19.)f=.136*t+.128*sin(.531*t);
  if(m==20.)f=.173*t+.18*smoothstep(.84,1.53,t)+.39*smoothstep(3.72,4.57,t);
  if(m==18.)f=.137*t+.25*smoothstep(1.3,2.1,t)+.5*smoothstep(5.3,6.21,t);
  if(m==5.)f=.066*t+.31*(smoothstep(.5,1.4,t)+smoothstep(2.82,3.7,t)+smoothstep(5.5,6.37,t));
  return frame.z*f;
}
vec3 motif(vec4 frame,vec3 accent){
 bool joined=channel<2&&(layoutMode>1.5||(layoutMode<.5&&cameraPosition.x< -29.&&cameraPosition.y>12.2));
 if(domestic>.5)return domesticArt(frame,joined);
 float stretch=channel==3?1.417:channel==4?1.594:joined?1.:1.973;
 // UV metres are different on each bank. Preserve the original vector proportions
 // and the old half-way-line phase while allowing the open-ended runs to end on any column.
 float middle=.5*floor(stretch*frame.y+.5);
 float count=channel==3?48.:channel==4?89.:joined?26.7988:channel==1?54.40125:52.81736;
 float y=!joined?pos.y:channel==0?pos.y*.507386:.507386+pos.y*.492614;
 float offset=travel(frame);
 float u=(pos.x-.5)*count+middle-offset;
 vec2 st=vec2(fract(u),1.-(frame.x+1.-clamp(y,.007,.993))/rows);
 vec2 raw=vec2(u,y/rows);
 if(channel==5){
    float t=frame.w;
    float v=pos.y+(.015+.024*cos(t*1.141))*sin(1.21*t);
    if(frame.x==15.0)v=fract(pos.y-offset*.52);
    // On edge UV.x reads left to right. Roll the art up the full run of the flight.
    st=vec2(clamp(v,.004,.996),1.-(frame.x+clamp(pos.x,.008,.992))/rows);
    raw=vec2(pos.y,-pos.x/rows);
    u=pos.y;
    y=1.-pos.x;
 }
 vec3 color=textureGrad(graphics,st,dFdx(raw),dFdy(raw)).rgb;
 if(continental>.5)return uefaArt(color,frame,u,y,accent);
 float time=pinned>.5?programTime:frame.w;
 float lighting=pulse(u*.5-.30*time-y*.043,.037);
 float v=max(color.r,max(color.g,color.b));
 float matte=1.-smoothstep(.61,.93,v);
 float caps=1.-smoothstep(.013,.032,min(y,1.-y));
 vec3 shimmer=accent*lighting*.108;
 if(frame.x==19.)return supplierBand(color,u,y,time);
 if(frame.x==20.)return bluePass(color,u,y,time);
 if(frame.x==3.||frame.x==7.||frame.x==9.){
    float s=fract(u*.19+time*.16-y*.072);
    color+=accent*(.096*pulse(s,.082)+.23*pulse(s+.16,.001)+.084*s)*matte;
 }else if(frame.x==18.){
    float flip=pulse(pos.x*4.-time*.143-y*.0038,.138);
    float white=smoothstep(.3,.931,color.b);
    vec3 orange=mix(vec3(.982,.528,.167),vec3(1.,.679,.288),.74*y);
    color=mix(orange,vec3(.974,.972,1.),mix(white,1.-white,flip));
    shimmer*=.148;
 }else if(frame.x==16.){
    float gap=abs(fract(u*3.+.5)-.5);
    float circle=length(vec2(gap*2.85,y-.5));
    float radius=.038+.044*(.5+.5*sin(time*2.622+floor(u*3.+.5)));
    if(channel!=5)color=mix(color,accent,(1.-smoothstep(radius,radius+.01,circle))*(1.-matte));
    shimmer*=.18;
 }else if(frame.x==17.){
    float ripple=pulse(u*.396+.273*time-y*.132,.104);
    color=mix(color,accent,.52*ripple*smoothstep(.61,.98,color.r));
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
 if((channel==3||channel==4)&&frame.x!=18.)color=mix(color,accent,caps*.73);
 return color;
}
void main(){
 vec3 a=motif(content,colorA);
 vec3 b=motif(nextContent,colorB);
 // A travelling wipe is continuous at each cabinet seam and does not flash to black.
 float t=phase*1.14-.011-.78*fract(pos.x*4.+.356)+.007*sin(pos.x*25.13);
 float f=smoothstep(.0,.071,t);
 vec3 rgb=mix(a,b,f);
 if(continental>.5&&(channel==3||channel==4))rgb=uefaRing();
 if(channel==5){
    float wave=phase*1.56-.46*pos.y;
    rgb=mix(a,b,smoothstep(.03,.37,wave));
 }
 #ifdef LIGHT_STRIP
 gl_FragColor=vec4(pow(clamp(rgb,0.,1.),vec3(2.2)),1.);
 #else
 vec3 V=normalize(cameraPosition-surface);
 vec3 N=normalize(cross(dFdx(surface),dFdy(surface)));
 float grazing=abs(dot(N,V));
 // Physical 6.25 mm SMD pitch on the two registered rows. Fascias and
 // stair strips keep their separate, finer-pitch raster.
 vec2 raster=channel<3?matrixLocal:pos*vec2(channel==5?172.:channel==3?61946.:69220.,channel==5?492.:163.);
 vec2 fw=fwidth(raster);
 float detail=max(fw.x,fw.y);
 vec2 p=fract(raster)-.5;
 // Roll off the raster at the Nyquist limit of the actual projected sample spacing.
 float visible=1.-smoothstep(.157,.557,detail);
 float subpixel=1.-smoothstep(.054,.23,detail);
 // One RGB emitter under a tinted rounded-square lens. As distance increases
 // the effective brightness is conserved by resolving the coloured dies together.
 float radius=length(max(abs(p)-.177,vec2(0.)))+.177;
 float aa=clamp(detail*.549,.008,.143);
 float lens=1.-smoothstep(.313-aa,.326+aa,radius);
 float dome=1.-smoothstep(.0,.411,length(p));
 vec2 center=p*vec2(1.,.838);
 vec3 tri=vec3(distance(center,vec2(-.144,-.072)),distance(center,vec2(0.,.134)),distance(center,vec2(.144,-.072)));
 vec3 dies=vec3(1.)-smoothstep(vec3(.071-aa),vec3(.123+aa),tri);
 float louvre=1.-smoothstep(.042,.078+aa,abs(p.y-.401));
 float trench=1.-smoothstep(.004,.033+aa,min(.5-abs(p.x),.5-abs(p.y)));
 float spec=exp(-185.*dot(p+vec2(.148,-.181),p+vec2(.148,-.181)));
 vec3 pack=vec3(.118,.121,.123)*(.73+.33*grazing)*(1.-.78*night);
 pack*=1.-.88*trench;
 pack=mix(pack,vec3(.066,.069,.072)*(.87-.78*night),louvre);
 vec3 emission=rgb*(1.458+.252*dome);
 emission*=mix(vec3(1.),vec3(.76)+.94*dies,subpixel);
 // Average irradiance in linear space so white text does not dim as it recedes.
 vec3 litDie=emission+spec*.14*subpixel;
 vec3 zoom=mix(pack*pack,litDie*litDie,lens);
 rgb=sqrt(mix(rgb*rgb,zoom,visible));
 // Within a cabinet the four columns of three 400 x 300 modules have their
 // own gaskets. Keep the rolling campaign aligned across all those slits.
 vec2 modules=channel<3?vec2(64.,48.):vec2(84.,56.);
 vec2 seam=abs(fract(raster/modules+.5)-.5)*modules;
 vec2 fillet=1.-smoothstep(vec2(.023),vec2(.139)+fw*.407,seam);
 float joint=max(fillet.x,fillet.y)/(1.+.96*detail);
 rgb*=1.-joint*.669*(1.-smoothstep(.54,2.821,detail));
 if(channel<3){
    vec2 edge=min(raster,vec2(256.,144.)-raster);
    float lack=1.-smoothstep(.077,.242+detail*.49,min(edge.x,edge.y));
    rgb*=1.-lack*.67*(1.-smoothstep(.747,3.15,detail));
 }
 rgb*=1.-.13*(1.-smoothstep(.07,.58,grazing));
 rgb*=.934+night*.158+dusk*.067;
 rgb+=vec3(.027,.039,.051)*(.71-.47*night);
 rgb+=vec3(.023,.039,.062)*max(0.,1.-grazing)*(1.-night);
 if(channel==5)rgb*=.82;
 // The boxes above the LED ribbon are much darker than the perimeter. A narrow blue strip reads at night.
 if(channel==4&&continental>.5)rgb*=.35;
 if(channel==4&&continental<.5)rgb=mix(vec3(.036,.062,.117),rgb*vec3(.77,.877,1.),.434-.121*night);
 vec3 src=pow(max(vec3(.0),rgb),vec3(2.2))*(1.23+night*.74+dusk*.36);
 gl_FragColor=vec4(hdr>.5?src:rgb*exp2(exposure*.45455),1.);
 #endif
}
`,Et=8.5,Pn=(n,e)=>(n%e+e)%e,qs=fn.map((n,e)=>e).filter(n=>!fn[n].archiveOnly),ff=fn.findIndex(n=>n.id==="qnet"),m1=fn.findIndex(n=>n.id==="midea"),rh=n=>new k(...new tt(n).convertLinearToSRGB().toArray()),ch=n=>n.map(e=>({...e,color:rh(e.accent),tint:rh(e.bg).multiplyScalar(.65).addScaledVector(rh(e.accent),.35)})),g1=ch(sh),v1=sh.map((n,e)=>e),ah=ch(fn),pf=ch(hf),x1=pf.map((n,e)=>e),rl=class{constructor(e){this.clock=ie(0),this.elapsed=0,this.sequence=qs,this.palette=ah,this.match=!1,this.domestic=!1,this.domesticFlag=ie(0),this.props=[],this.warm=null,this.continental=ie(0),this.rows=ie(fn.length),this.pinned=!1,this.isPinned=ie(0),this.panels=[],this.panel=ie(e.uniforms.panelMap.value),this.steps=ie(e.uniforms.stairMap.value),this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=ie(0),this.entries=qs.map(t=>fn[t]),this.duration=qs.length*Et,this.archive=!1,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:ie(0),colorA:ie(new k),colorB:ie(new k),content:ie(new et),nextContent:ie(new et)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=oh.indexOf(e),i=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new $e({name:"LED "+e,side:it,uniforms:{...i,layoutMode:this.layoutMode,channel:ie(t),graphics:t===5?this.steps:this.panel,programTime:this.clock,domestic:this.domesticFlag,continental:this.continental,pinned:this.isPinned,rows:this.rows,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:df,fragmentShader:lh});return this.channels.set(e,r),r}advance(e){if(this.active&&this.last){let t=Math.min(.287,Math.max(0,(e-this.last)*.001));this.pinned||this.archive?(this.t=Math.floor(this.t/Et)*Et+Pn(this.t+t,Et),this.elapsed+=t):this.t=Pn(this.t+t,this.duration)}this.last=e,this.paint(this.t)}competition(e,t=!1){let i=this.world.uniforms;this.match=!!e,this.continental.value=+this.match,this.domestic=!e&&!!t,this.domesticFlag.value=+this.domestic,this.sequence=this.match?x1:this.domestic?v1:qs,this.palette=this.match?pf:this.domestic?g1:ah,this.rows.value=this.match||this.domestic?16:fn.length,this.entries=this.sequence.map(s=>this.palette[s]),this.duration=this.entries.length*Et,this.archive=!1,i.historical.value=this.domestic?2:0,i.activeStencil.value=this.domestic?i.apronMap.value:i.touchlineMap.value,this.panel.value=this.match?i.euroMap.value:this.domestic?i.premierMap.value:i.panelMap.value,this.steps.value=this.match?i.euroMap.value:this.domestic?i.premierMap.value:i.stairMap.value,this.pinned=!1,this.isPinned.value=0;for(let[s,r,a]of this.panels)s.visible=this.domestic?a:r===this.match||s.userData.group.startsWith("Sideline \u2022");this.warm=null,this.index=-1,this.last=0,this.t=1.31,this.elapsed=this.t,this.paint(this.t),this.world.local?.invalidate(),this.world.timeOfDay!=="night"&&this.world.formShadows?.()}lock(e){let t=!!e&&!this.archive;t!==this.pinned&&(this.t=this.sequence.indexOf(this.index)*Et+Pn(this.t,Et),Pn(this.t,Et)>Et-1.25&&(this.t=Math.floor(this.t/Et)*Et+.06)),this.pinned=t,this.isPinned.value=+t,this.elapsed=this.t,this.last=0,this.paint(this.t)}report(e){e&&(this.match||this.domestic)&&this.competition(!1),this.archive=!!e,this.world.uniforms.historical.value=this.domestic?2:+this.archive,this.archive&&(this.pinned=!1,this.isPinned.value=0,this.t=qs.indexOf(ff)*Et+1.31),this.elapsed=this.t,this.index=-1,this.paint(this.t)}defaultCue(e){return qs.findIndex(t=>ah[t].id===e)*Et+1.31}select(e){this.archive&&this.report(!1);let t=this.sequence.indexOf(e);t<0||(this.t=t*Et+1.31,this.elapsed=this.t,this.paint(this.t))}change(e){this.archive&&this.report(!1),this.select(this.sequence[Pn(this.sequence.indexOf(this.index)+e,this.sequence.length)])}medlock(){if(this.marquee)return this.marquee;let e=this.world.uniforms,t=s=>{let[r,a,o,c]=this.world.data.print[s];return ie(new et(r,1-a-c,o,c))},i={med0:t("med0"),med1:t("med1"),seal:t("crest"),atlas:e.signMap,seconds:this.clock,hdr:e.hdr,exposure:e.exposure,night:e.night};return this.marquee=new $e({name:"Medlock Square LED",uniforms:i,side:it,vertexShader:df,fragmentShader:`
     uniform vec4 med0,med1,seal;
     uniform float seconds,hdr,exposure,night;
     uniform sampler2D atlas;
     varying vec2 pos;
     varying vec3 surface;
     vec4 grab(vec4 coords,vec2 xy){return texture2D(atlas,coords.xy+coords.zw*clamp(xy,.005,.995));}
     void main(){
       bool west=surface.x<.0;
       vec4 rect=west?med1:med0;
       vec2 uv=(pos-rect.xy)/rect.zw;
       float phase=mod(seconds,32.3);
       float diag=(west?uv.x:1.-uv.x)*.743+uv.y*.54;
       float t=phase-diag+.638;
       float swap=smoothstep(6.81,7.18,t)-smoothstep(15.2,15.66,t);
       float toCity=smoothstep(22.5,22.89,t)-smoothstep(30.,30.28,t);
       float size=1.+.052*sin(phase*.389);
       vec2 xy=(uv-.5)*size+.5;
       vec3 base=mix(grab(rect,xy).rgb,grab(west?med0:med1,xy).rgb,swap);
       vec2 c=(uv-.5)*(1.71+cos(t*.38)*.178)+.5;
       vec4 badge=grab(seal,c);
       vec3 sky=mix(vec3(.018,.127,.244),vec3(.327,.672,.857),smoothstep(.24,1.5,uv.y+uv.x*.326));
       sky+=.081*sin((uv.x*.68+uv.y*.43-phase*.097)*7.);
       vec3 rgb=mix(base,mix(sky,badge.rgb,badge.a),toCity);
       vec2 grid=uv*vec2(1814.,1781.);
       float visible=1.-smoothstep(.51,1.56,max(fwidth(grid.x),fwidth(grid.y)));
       rgb*=1.-visible*.37*smoothstep(.32,.61,length(fract(grid)-.5));
       float frame=1.-smoothstep(.012,.024+fwidth(uv.x)*25.,min(fract(grid.x/60.),fract(grid.y/60.)));
       rgb*=1.-frame*.086;
       vec3 src=pow(max(rgb,vec3(0.)),vec3(2.2))*(.836+.496*night);
       gl_FragColor=vec4(hdr>.5?src:rgb*exp2(exposure*.4545),1.);
     }
   `}),this.marquee}paint(e){let t=this.sequence,i=this.palette;this.clock.value=this.pinned||this.archive?this.elapsed:e,this.rings.forEach((s,r)=>{let a=this.pinned||this.match||this.domestic?e:r===2?e+Et*13:r===1?e+Et*.025:e,o=Pn(a,Et),c=o/Et,l=Math.floor(a/Et),u=t[Pn(l,t.length)],f=t[Pn(l+1,t.length)];this.archive&&(u=f=r===1||r===2?m1:ff),this.pinned&&(f=u);let h=i[u],m=i[f],v=this.archive||this.pinned?0:Si.smoothstep(o,Et-1.25,Et);if(s.content.value.set(u,h.count,h.speed,o),s.nextContent.value.set(f,m.count,m.speed,o-Et),s.colorA.value.copy(h.color),s.colorB.value.copy(m.color),s.phase.value=v,r===0){this.world.uniforms.boardLight.value.copy(h.tint).lerp(m.tint,v);let x=v>.5?m.title:h.title,d=v>.5?f:u;if(this.index!==d){let p=this.domestic&&d<2;if(p!==this.warm){for(let[_,b]of this.props)_.visible=b?p:this.domestic;this.warm!==null&&this.world.local&&(this.world.timeOfDay==="night"?this.world.local.invalidate():this.world.formShadows()),this.warm=p}this.index=d,this.title=x,this.onchange?.(x,d)}}})}};var y1=`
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
`,al=class{constructor(e,t){this.cam=t,this.s=new ii,this.uniforms={source:ie(null),strideUV:ie(new Ve),first:ie(1)},this.mat=new $e({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:y1});let i=new lt(e,this.mat);i.frustumCulled=!1,this.s.add(i),this.targets=[]}resize(e,t){for(let i of this.targets)i.dispose();this.targets=[];for(let i of[4,8,16,32]){let s=new mt(Math.max(1,Math.floor(e/i)),Math.max(1,Math.floor(t/i)),{depthBuffer:!1,type:Xt,magFilter:pt,minFilter:pt});this.targets.push(s)}}apply(e,t,i){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],o=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=o.texture,s.strideUV.value.set((r?1:1.7)/o.width,(r?1:1.7)/o.height),e.setRenderTarget(a),e.render(this.s,this.cam),i["halo"+r].value=a.texture}}};function _1(n){let e=new ui,t=[],i=[],s=[];e.setAttribute("position",new yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[o,c]of n.data.lights.entries()){t.push(...oi(c).toArray()),i.push(o*23.3%7.05);let l=n.data.beams?.[o]||[-c[0]*.01,-c[1]*.01,-.723,.9,0];s.push(...oi(l).normalize().toArray(),l[3])}e.setAttribute("lens",new wt(new Float32Array(t),3)),e.setAttribute("id",new wt(new Float32Array(i),1)),e.setAttribute("axisAndEnergy",new wt(new Float32Array(s),4)),e.instanceCount=i.length;let r=new $e({uniforms:n.uniforms,transparent:!0,depthWrite:!1,blending:_r,vertexShader:`
    attribute vec3 lens;
    attribute float id;
    attribute vec4 axisAndEnergy;
    uniform float night,dusk,closedRoof;
    varying vec2 xy;
    varying float gain;
    varying vec3 scatter;
    varying vec2 spectral;
    void main(){
     xy=position.xy;
     vec3 aim=axisAndEnergy.xyz;
     vec3 sight=normalize(cameraPosition-lens);
     float alignment=max(0.,dot(aim,sight));
     vec4 mv=viewMatrix*vec4(lens+aim*.26,1.);
     float power=(.635+.242*cos(id))*min(2.34,axisAndEnergy.w);
     gain=(.048+power*(.19+.81*pow(alignment,10.)))*smoothstep(.27,.81,alignment)*closedRoof;
     // Lens visibility follows the beam, with a small halo possible off-axis.
     float direct=pow(alignment,36.);
     float nearBeam=pow(alignment,6.)*clamp(1.93+mv.z*.012,.33,1.);
     float hot=clamp((.12+power)*(.043+.96*direct+.45*nearBeam),0.,2.7);
     gain*=.051+.422*dusk+night*(.082+hot*1.21);
     vec2 centre=mv.xy/max(1.,-mv.z);
     vec2 sourcePos=centre*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
     float edge=abs(centre.x);
     float crossLight=smoothstep(.275,.946,edge)*(1.-smoothstep(45.,115.,-mv.z));
     gain+=closedRoof*night*pow(smoothstep(.173,.864,alignment),2.)*power*(.165+2.26*crossLight*crossLight);
     gain*=1.-smoothstep(1.029,1.251,max(abs(sourcePos.x),abs(sourcePos.y)));
     scatter=vec3(nearBeam,direct,clamp(.27+edge*1.57,.27,1.92));
     spectral=vec2(clamp(1.-(-mv.z-27.)/77.,.0,1.),id);
     mv.z+=.24;
     float extent=2.11+night*5.62+dusk*2.26+min(4.42,-mv.z*.0215);
     mv.xy+=xy*vec2(1.+1.89*night*scatter.z,1.18)*extent;
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
   varying vec2 xy;
   varying float gain;
   varying vec3 scatter;
   varying vec2 spectral;
   uniform float night,dusk,hdr;
   void main(){
     vec2 p=xy*vec2(1.+1.89*night*scatter.z,1.18);
     float r=length(p);
     float a=max(0.,1.-r);
     float iris=exp(-62.*r*r)+.135*exp(-12.4*r*r)+.057*a;
     float spikes=a*a*(exp(-97.*abs(p.y))+.23*exp(-115.*abs(p.x)));
     spikes+=.13*pow(a,3.)*(exp(-112.*abs(p.y+1.32*p.x))+exp(-121.*abs(p.y-1.32*p.x)));
     float core=exp(-863.*r*r);
     vec3 emission=mix(vec3(.84,.902,1.),vec3(1.,.969,.926),.38+.37*cos(spectral.y));
     vec3 glow=vec3(.505,.697,1.)*iris*.222+emission*(core*1.58+.106*spikes);
     vec3 veil=vec3(.164,.506,.898)*(.031*exp(-5.7*r*r)+.013*a*a*a);
     float line=exp(-abs(xy.y+.044*xy.x)*146.)+.18*exp(-abs(xy.y-.053+.053*xy.x)*181.);
     float halo=exp(-length(xy*vec2(3.81,6.3)))*(1.-smoothstep(.43,.954,length(xy)));
     float graze=exp(-abs(xy.x)*3.)*pow(max(0.,1.-abs(xy.x)),2.);
     vec3 streak=vec3(.44,.678,1.)*(.221*graze*line+.039*halo)*night*scatter.z;
     streak*=(.27+1.17*spectral.x)*(1.-smoothstep(.58,.993,max(abs(xy.x),abs(xy.y))));
     streak*=mix(vec3(.72,.93,1.08),vec3(.94,1.,1.),spectral.x);
     vec3 hdrGlow=(glow*1.86+veil)*a+streak;
     gl_FragColor=vec4(hdr>.5?hdrGlow*gain:hdrGlow*gain*.64,1.);
   }`}),a=new lt(e,r);a.name="LED banks \xB7 lens bloom",a.frustumCulled=!1,a.renderOrder=154,n.scene.add(a)}var b1=`
uniform sampler2D frame,depth,depthSun,halo0,halo1,halo2,halo3;
uniform float hdr,exposure,haloAmount;
uniform mat4 sunMatrix,cam;
uniform vec3 origin,sun;
uniform vec4 params;
uniform vec2 imageSize;
uniform float night,dusk,diffuseSky,breaks,focusDist,aperture,aoStrength,closedRoof,haze;
uniform vec2 barrel;
varying vec2 screenUV;
vec2 uv0;
float saturate(float a){return clamp(a,.0,1.);}
float linearDepth(vec2 p){
 float dn=texture2D(depth,p).x;
 return params.x/((1.-dn)+dn*(params.x/params.y));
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
 float z=-center.z;
 if(z>218.||z<.18||aoStrength<.001)return 1.;
 float sampleRad=clamp(.0205*z,.072,1.65);
 float size=clamp((sampleRad/z)/params.w*.56,2./imageSize.y,.064);
 vec2 k=size*vec2(imageSize.y/imageSize.x,1.);
 // At 1.5 degrees on the opposite stand a depth bin can be larger than a pixel.
 // Recover the normal over a wider span and stay on this surface at silhouettes.
 float stepZ=z*z*5.960465e-8/params.x;
 float pixelSize=z*(2.*params.w)/imageSize.y;
 if(stepZ>.075*pixelSize||max(abs(dX.z),abs(dY.z))>4.*pixelSize){
    vec2 stride=ceil(clamp(7.*stepZ/pixelSize,1.,min(14.,max(1.,size*imageSize.y*.28))))/imageSize;
    vec3 a=pos(uv0+vec2(stride.x,0.))-center,b=center-pos(uv0-vec2(stride.x,0.));
    vec3 c=pos(uv0+vec2(0.,stride.y))-center,d=center-pos(uv0-vec2(0.,stride.y));
    dX=abs(a.z)<abs(b.z)?a:b;
    dY=abs(c.z)<abs(d.z)?c:d;
    if(max(abs(dX.z),abs(dY.z))>sampleRad*.7)return 1.;
 }
 vec3 N=normalize(cross(dX,dY));
 float total=0.;
 for(int i=0;i<12;i++){
    float fi=float(i),a=2.39996323*fi+random*6.28;
    vec2 hit=uv0+k*vec2(cos(a),sin(a))*sqrt((fi+.33)/12.);
    vec3 offset=pos(hit)-center;
    float r=length(offset);
    float f=saturate(1.-r*r/(sampleRad*sampleRad));
    float c=max(.0,(dot(N,offset)-1.44*stepZ)/max(.0001,r)-.138);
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
 uv0=screenUV;
 if(barrel.y>0.){
    vec2 t=screenUV-.5;
    vec2 v=2.*t*barrel.x*params.zw;
    float q=barrel.y*dot(v,v),g=1.;
    for(int i=0;i<4;i++)g=1.-q/(g*g);
    uv0=.5+t*(barrel.x/g);
 }
 vec3 here=pos(uv0);float z=-here.z;
 float rand=noise(gl_FragCoord.xy);
 vec3 color=texture2D(frame,uv0).rgb;
 float scale=localAmbient(here,rand);
 if(aperture>.0)color=dof(color,z,rand*6.28);
 color*=mix(1.,scale,smoothstep(.27,.95,z));
 vec3 ray=normalize(mat3(cam)*here);
 if(haze>.01&&night<.5&&diffuseSky<.99&&origin.y<49.&&closedRoof>.5){
   vec3 scattering=lightFog(ray,length(here),rand);
   color=hdr>.5?color+scattering*mix(.724,.29,breaks):1.-(1.-color)*(1.-scattering);
 }
 if(hdr>.5){
   vec3 halo=texture2D(halo0,uv0).rgb*.393+texture2D(halo1,uv0).rgb*.26+texture2D(halo2,uv0).rgb*.186+texture2D(halo3,uv0).rgb*.161;
   color+=halo*haloAmount*(.064+night*.071+.096*dusk);
   if(haze>.5&&night>.01){
      vec3 air=texture2D(halo3,uv0).rgb*.61;
      air+=(texture2D(halo3,uv0+.033*vec2(.766,.617)).rgb+texture2D(halo3,uv0-.033*vec2(.766,.617)).rgb)*.195;
      color+=min(air,vec3(3.))*vec3(.046,.093,.142)*night*smoothstep(-.07,.331,ray.y);
   }
   color=rolloff(color);
 }
 vec2 v=screenUV*2.-1.;
 float corner=dot(v,v);
 float vignette=1.-.065*pow(corner,1.33);
 color*=vignette;
 // Emulate gentle highlight rolloff, a cooler black point and warm late-afternoon exposure.
 vec3 lifted=mix(vec3(.007,.014,.024),vec3(.004,.011,.014),diffuseSky);
 color=lifted+color*(1.-lifted);
 float brightness=dot(vec3(.2126,.7152,.0722),color);
 float grad=mix(1.046,1.062,dusk)+.025*night+.048*diffuseSky;
 color=grad*(color-.39)+.39;
 color=mix(vec3(dot(vec3(.2126,.7152,.0722),color)),color,.991+.012*dusk+.095*diffuseSky-.047*breaks);
 color+=vec3(.018,.004,-.008)*dusk*smoothstep(.07,.63,brightness);
 color+=(rand-.5)*.0107;
 gl_FragColor=vec4(max(color,vec3(.002,.005,.011)),1.);
}
`,ol=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,_1(e);let i=new ci;i.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:ie(null),halo1:ie(null),halo2:ie(null),halo3:ie(null),haloAmount:ie(1),frame:ie(null),depth:ie(null),cam:ie(e.camera.matrixWorld),origin:ie(e.camera.position),barrel:ie(new Ve),params:ie(new et),imageSize:ie(new Ve),focusDist:ie(4),aperture:ie(0),aoStrength:ie(1),haze:ie(1)},this.m=new $e({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 screenUV;void main(){screenUV=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:b1}),this.mesh=new lt(i,this.m),this.mesh.frustumCulled=!1,this.finalScene=new ii,this.finalScene.add(this.mesh),this.camera=new hi(-1,1,1,-1,0,1),this.halation=new al(i,this.camera)}resize(e,t,i){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new Ot(e,t,Ct);s.minFilter=Xe,s.magFilter=Xe,this.fb=new mt(e,t,{samples:i,type:this.hdr?Xt:zt,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,i=this.renderer,s=this.inputs;if(!this.active||e.quality==="low"||e.compact&&e.quality!=="high")return s.hdr.value=0,i.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[r,a]=i.getDrawingBufferSize(s.imageSize.value).toArray(),o=r*a>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:i.capabilities.maxSamples);(!this.fb||this.fb.width!==r||this.fb.height!==a||this.fb.samples!==o)&&this.resize(r,a,o);let c=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,c*t.aspect,c),s.barrel.value.set(t.zoom,t.userData.radial||0),s.haze.value=this.haze?1:0;let l=t.position.y<.225&&Math.abs(t.position.x)<41,u=t.fov<47&&t.position.y<.138&&t.position.y>.064&&t.matrixWorld.elements[9]<-.041;s.focusDist.value=u?57:t.position.y<.086?.184:.742,s.aperture.value=l&&this.bokeh?u?137e-6:t.position.y<.086?.0077:.00355:0,t.position.y<.043&&t.fov<35&&(s.focusDist.value=.085,s.aperture.value=this.bokeh?.0091:0),e.water.mode==="spray"&&t.position.y<.216&&Math.hypot(t.position.x+11.54,t.position.z-10.6)<.76&&(s.focusDist.value=Math.hypot(t.position.x+11.54,t.position.y-.104,t.position.z-10.6),s.aperture.value=this.bokeh?.0057:0),i.setRenderTarget(this.fb),i.clear(),i.render(e.scene,t),e.stats={calls:i.info.render.calls,tri:i.info.render.triangles,blades:e.grass.lastCount},this.hdr&&this.halo&&this.halation.apply(i,this.fb,s),i.setRenderTarget(null),i.render(this.finalScene,this.camera),s.hdr.value=0}};var M1=`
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
}`,w1=`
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
}`;function mf(n,e){n.count=e.length,n.visible=e.length>0;for(let t=0;t<n.count;t++){let i=e[t];n.setMatrixAt(t,i.matrix),n.setColorAt(t,i.tone)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}var ll=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new k(0,7e3,0),this.outside=!1;let t=e.data.trees||[],i=t.length,s=new Gt;this.instances=t.map(([r,a,o,c,l,u,f,h,m])=>(s.position.set(r,o,-a),s.rotation.y=c,s.scale.set(l,f,u),s.updateMatrix(),{x:r,y:o,z:-a,matrix:s.matrix.clone(),tone:new tt().setRGB(h,m,.79+.21*m)}));for(let{group:r,material:a,geometry:o}of e.data.geos)if(r.startsWith("Tree_L")){let c=+r.slice(-1),l=a==="leaves",u=new $e({name:a,side:it,defines:l?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:M1,fragmentShader:w1}),f=new Mi(o,u,i);if(f.name=r+" "+a,f.frustumCulled=!1,f.instanceMatrix.setUsage(ai),f.instanceColor=new wt(new Float32Array(3*i),3),f.userData.lvl=c,f.visible=!1,this.nodes.push(f),e.scene.add(f),c===1){let h=new wi({side:it,...l?{map:e.maps.leafMap.value,alphaTest:.39}:{}});h.colorWrite=!1;let m=new Mi(o,h,i);mf(m,this.instances.filter(v=>Math.abs(v.x)<282&&Math.abs(v.z)<280)),m.frustumCulled=!1,m.visible=!1,this.shadows.push(m),e.scene.add(m)}}}setView(e,t,i=!1){let s=this.world;if(!t){this.outside=!1;for(let f of this.nodes)f.visible=!1;return}if(!i&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,o=(r?36:a?10:21)**2,c=(r?136:a?61:96)**2,l=(a?596:1044)**2,u=[[],[],[]];for(let f of this.instances){let h=(f.x-e.x)**2+(f.y+4-e.y)**2+(f.z-e.z)**2;h<l&&u[h<o?0:h<c?1:2].push(f)}for(let f of this.nodes)mf(f,u[f.userData.lvl])}drawShadows(e){let{renderer:t,scene:i}=this.world;i.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of i.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(i,e),t.autoClear=s}};var cl=class{constructor(e){this.w=e,this.fields={microDepth:ie(null),microTransform:ie(new qe),microTexel:ie(0),activeEye:ie(new k)},this.cam=new hi(-.357,.357,.357,-.357,.01,1.97),this.centre=new k,this.lamp=new k(.7,.784,.253).normalize(),this.root=new ii,this.last=-9}add(e){let{g:t,o:i}=e,s=new $e({uniforms:i.material.uniforms,defines:{...i.material.defines,GRASS_SHADOW:1},vertexShader:i.material.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",colorWrite:!1,side:it,depthWrite:!0,depthTest:!0}),r=new lt(t,s);r.frustumCulled=!1,r.name="Turf \u2022 self-shadow",this.root.add(r)}update(e,t,i){let s=this.w,{renderer:r,uniforms:a}=s,{microDepth:o,microTransform:c,microTexel:l,activeEye:u}=this.fields;if(!i||e.y>.49||Math.abs(e.x)>41.4||Math.abs(e.z)>60.9||s.scrubbing){l.value=0;return}let f=t?2048:1280,h=a.night.value>.6||a.diffuseSky.value>.1?this.lamp:a.sun.value,m=a.clockTime.value,v=h.x+" "+h.z;if(l.value>0&&u.value.distanceToSquared(e)<144e-6&&v===this.key&&Math.abs(m-this.last)<.118&&f===this.map?.width)return;this.last=m,this.key=v,u.value.copy(e);let x=this.centre.copy(e);x.y=.012;let d=this.cam;d.position.copy(x).addScaledVector(h,.99),d.lookAt(x);for(let _ of[new k(1,0,0),new k(0,1,0)]){_.applyQuaternion(d.quaternion);let b=_.dot(d.position),y=.714/f;d.position.addScaledVector(_,Math.round(b/y)*y-b)}if(d.updateMatrixWorld(!0),this.map?.width!==f){this.map?.depthTexture.dispose(),this.map?.dispose();let _=new Ot(f,f,Ct);_.magFilter=_.minFilter=Xe,this.map=new mt(f,f,{depthTexture:_,depthBuffer:!0,minFilter:Xe,magFilter:Xe,generateMipmaps:!1})}let p=r.getRenderTarget();try{r.setRenderTarget(this.map),r.clear(),r.render(this.root,d)}finally{r.setRenderTarget(p)}o.value=this.map.depthTexture,c.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),l.value=1/f}},gf=`
uniform sampler2D microDepth;
uniform mat4 microTransform;
uniform float microTexel;
float shadowCast(vec2 uv,float limit){
   float distance=limit-texture2D(microDepth,uv).r;
   return smoothstep(.00013,.000397,distance);
}
float leafCover(vec3 p){
   if(microTexel==.0)return .0;
   vec3 s=(microTransform*vec4(p,1.)).xyz*.5+.5;
   float bound=max(abs(.5-s.x),abs(.5-s.y));
   if(bound>.496)return .0;
   vec2 delta=vec2(.914,.443)*microTexel;
   float shade=.224*shadowCast(s.xy,s.z)
             +.194*(shadowCast(s.xy+delta,s.z)+shadowCast(s.xy-delta,s.z));
   delta=vec2(-delta.y,delta.x);
   shade+=.194*(shadowCast(s.xy+delta,s.z)+shadowCast(s.xy-delta,s.z));
   return shade*(1.-smoothstep(.339,.495,bound));
}`;var S1=`
uniform float hdr,night,dusk,dawn,diffuseSky,closedRoof,damp,exposure;
uniform vec3 sun;
uniform sampler2D fieldLight;
varying vec3 world,turfColor;
varying vec4 param;
varying float painted;
varying vec3 bead;
float sat(float t){return clamp(t,0.,1.);}
void main(){
  vec2 q=bead.xy;
  float grain=fract(param.w*29.+param.y*53.);
  q.y*=.937+.117*grain;
  float d=dot(q,q);
  if(d>1.)discard;
  float z=sqrt(1.-d);
  vec3 N=vec3(q,z)*mat3(viewMatrix);
  vec3 V=normalize(cameraPosition-world);
  vec3 R=reflect(-V,N);
  float h=sat(R.y);
  float rim=pow(1.-z,2.71);
  float gr=1.-smoothstep(.01,.26,h);
  vec4 sky=texture2D(fieldLight,vec2(.5+world.x/82.,.5-world.z/121.));
  float pass=mix(1.,mix(sky.r,mix(sky.g,sky.b,dawn),dusk),closedRoof)*(1.-diffuseSky);
  // Packed environment: the lower hemisphere is dominated by turf refraction.
  vec3 ground=mix(turfColor*turfColor*.791,vec3(.718,.746,.705),sat(painted));
  vec3 air=mix(vec3(.549,.733,1.05),vec3(.991,.633,.337),dusk);
  float rail=exp2(-430.*pow(abs(R.y-.414),2.));
  float sharp=pow(sat(dot(R,sun)),41.);
  float caustic=pow(sat(1.-abs(length(q-vec2(-.109,-.414))-.312)),8.);
  vec3 reflected=air*(.432+.311*h)*(1.-night);
  reflected+=vec3(.168,.228,.294)*(.44+.43*rail)*(1.+night);
  vec3 color=ground*(.33+.87*caustic);
  color+=vec3(.137,.264,.059)*caustic*(1.-sat(painted));
  color+=mix(reflected,ground*.33,gr)*(.29+.63*rim);
  color+=air*2.92*sharp*pass*(1.-night);
  vec2 floodDir=vec2(.067+.323*grain,.245+.34*fract(grain*4.));
  float window=exp2(-(25.+19.*grain)*dot(q-floodDir,q-floodDir));
  color+=vec3(.738,.928,1.24)*(window*(.472+night+.514*grain)+rail*(.172+night*.511));
  float alpha=sat(.59+.36*rim+.48*window+.8*sharp+.19*rail)*bead.z;
  gl_FragColor=vec4(hdr>.5?color:pow(max(color,vec3(.0)),vec3(.45455))*exp2(exposure*.45455),alpha);
}
`;function vf(n,e){let{g:t,o:i}=n,s=new ui,r=[],a=[],o=[],c=[],l=[],u=[],f=(b,y,T)=>b.array[y*b.itemSize+T],{seed:h,blade:m,position:v,patchOrigin:x}=t.attributes,d=(n.steps+1)*(n.bands+1);for(let b=0;b<n.count;b++){let y=b*d;if((f(h,y,3)*17.47+f(h,y,0)*13.19)%1<.818)continue;let M=l.length/2;for(let[g,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){l.push(g,w),a.push(f(v,y,0),.668+.316*((f(h,y,1)*12.83+f(h,y,2)*9.13)%1),f(v,y,2)),r.push(f(h,y,2)*1.386-.693,f(m,y,1),f(m,y,2),f(m,y,3));for(let D=0;D<4;D++)o.push(f(h,y,D))}c.push(M,M+1,M+2,M,M+2,M+3),u.push(b)}s.setIndex(c);for(let[b,y,T]of[["position",a,3],["blade",r,4],["seed",o,4],["corner",l,2]])s.setAttribute(b,new yt(y,T));s.setAttribute("patchOrigin",x);let p=new $e({uniforms:i.material.uniforms,defines:{...i.material.defines,BEAD:1},vertexShader:i.material.vertexShader,fragmentShader:S1,transparent:!0,depthTest:!0,depthWrite:!1,side:it,forceSinglePass:!0}),_=new lt(s,p);return _.name="Dew \u2022 ryegrass",_.frustumCulled=!1,_.renderOrder=146,_.visible=!1,_.userData.skipShadow=!0,e.add(_),{node:_,edge:u}}var T1=`
#ifdef GRASS_SHADOW
uniform vec3 activeEye;
#endif
#ifdef BEAD
attribute vec2 corner;
varying vec3 bead;
#endif
attribute vec4 blade;
attribute vec4 seed;
attribute vec2 patchOrigin;
uniform vec4 ring;
uniform float clockTime,wind,cellSize;
uniform sampler2D pitchMap,activeStencil;
uniform float historical,sprinkling;
uniform vec2 emitters[8];
${tl}
uniform mat4 sunMatrix;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor;
varying vec4 param;
varying float painted,occluded;
uniform vec3 sun;
float square(float a){return a*a;}
${el}
float whiteLine(vec2 at){return 1.-smoothstep(-.009,.008,matchLine(at)+.009*(seed.y-.5));}
void main(){
 vec2 v=fract((patchOrigin+.113)*vec2(.1031,.103));
 float random=fract((v.x+v.y)*dot(v+31.312,v.yx+.088)*13.);
 vec2 flip=mix(vec2(1.),vec2(-1.),step(vec2(.5),fract(random*vec2(5.2,17.7))));
 vec2 local=position.xz-cellSize*.5;
 vec2 root=patchOrigin+(random>.5?local.yx:local)*flip+cellSize*.5;
 #ifdef GRASS_SHADOW
  float d=distance(activeEye,vec3(root.x,.011,root.y));
 #else
  float d=distance(cameraPosition,vec3(root.x,.011,root.y));
 #endif
 // Stagger the LOD fade by blade to avoid a circular boundary in grazing shots.
 float gate=clamp(.49*seed.z+.334*seed.x+.279*seed.w,0.,1.);
 float lod=(1.-smoothstep(ring.z*(.672+.163*gate),ring.z*(.872+.128*gate),d))*
     (ring.x<.0001?1.:smoothstep(ring.x*(.74+.31*gate),ring.y*(.81+.19*gate),d));
 lod=sqrt(lod);
 occluded=0.;
 if(sprinkling>.5&&d<1.22){
    for(int i=0;i<8;i++){
      vec2 toHead=root-emitters[i];
      float toCentre=dot(toHead,toHead);
      lod*=smoothstep(.0033,.0051,toCentre);
      if(toCentre<.18){
        float s=clamp(dot(-toHead,sun.xz)/max(.01,dot(sun.xz,sun.xz)),.0,.125/max(.29,sun.y));
        float shadow=length(toHead+s*sun.xz);
        occluded=max(occluded,1.-smoothstep(.025,.059,shadow));
      }
    }
 }
 vec2 rem=max(vec2(.0),abs(root)-vec2(30.64,52.46))/vec2(7.93,5.82);
 // Limit the ellipse to the four curved corners. The long straight aprons
 // bulge out to the side hoardings and have short, less directional turf.
 bool outOfPlay=rem.x>0.&&rem.y>0.?dot(rem,rem)>1.:
     rem.y>0.?abs(root.y)>60.41-2.13*root.x*root.x/938.8096:
              abs(root.x)>40.97-2.4*root.y*root.y/2752.0516;
 if(lod<.003||outOfPlay){
    gl_Position=vec4(3.,3.,3.,1.);return;
 }
 float t=position.y;
 float f=mod(floor((root.x+34.)/5.666667),2.)*2.-1.;
 float g=mod(floor((root.y+52.5)/5.83),2.)*2.-1.;
 float edgePile=smoothstep(1.13,3.39,max(abs(root.x)-34.,abs(root.y)-52.5));
 float height=.0197+.0078*seed.x;
 float torn=smoothstep(.77,.997,seed.w);
 float bottom=1.-smoothstep(.08,.301,seed.x);
 height-=.0039*torn+.0049*bottom;
 height*=1.-.244*edgePile;
 height+=.00086*sin(seed.w*118.33+root.x*6.18)*t;
 #ifdef THATCH
   height*=.49+.16*seed.w;
 #endif
 height+=(.00047*(2.*seed.z-1.)+.00024*torn)*blade.x*t*t;
 vec2 dir=(random>.5?blade.wz:blade.zw)*flip;
 float clutch=.84+.27*seed.x+.093*sin(root.x*52.181+root.y*34.);
 vec2 mown=mix(vec2(.213*g,.314*f),vec2(.133,-.238),edgePile)*clutch;
 // Each ribbon bends towards the last mower pass. Width varies with distance only at LOD transitions.
 float breeze=(.72+wind*.28)*sin(dot(root,vec2(1.8,2.7))+clockTime*.93)*.0018;
 float curl=smoothstep(.754,.999,seed.y);
 vec2 bend=(height*(dir*(.221+.52*seed.y+.233*torn)+mown)*(.207*t+.743*t*t+.191*t*t*t*curl)+vec2(breeze*t*t,0.))*lod;
 bend+=vec2(dir.y,-dir.x)*(.00134*seed.z-.0006)*sin(3.14159*t)*lod;
 float width=blade.y*ring.w*mix(1.,.76,t*t)*lod*(1.+.127*edgePile);
 width*=1.-smoothstep(.596,1.014,t)*(.31+.66*seed.w);
 float twist=(seed.x-.46)*1.596*t-.118*curl;
 dir=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*dir;
 vec2 off=vec2(dir.y,-dir.x)*width*blade.x;
 #if defined(RIBBED) || defined(BEAD)
   float midrib=width*(1.-abs(blade.x))*(.18+.295*seed.y)*(.51+.49*sin(3.04*t));
   off+=dir*midrib;
 #endif
 vec2 leaf=root+bend+off;
 float rise=t*height-(.0011+.0059*curl+.0025*torn)*t*t*t;
 world=vec3(leaf.x,rise*lod+.00042,leaf.y);
 #ifdef GRASS_SHADOW
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  return;
 #endif
 shadowUv=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
 vec2 uv=vec2(.5+root.x/82.,.5-root.y/121.);
 vec3 c=texture2D(pitchMap,uv).rgb;
 c+=vec3(.026,.02,-.006)*(seed.z-.5);
 c*=mix(vec3(.80,.84,.76),vec3(1.08,1.115,1.07),seed.y);
 c+=vec3(.117,.041,-.01)*smoothstep(.836,.995,seed.z);
 c+=vec3(-.024,-.007,.032)*smoothstep(.841,.956,seed.x);
 c+=vec3(.082,.039,-.041)*smoothstep(.89,1.,t)*smoothstep(.44,.92,seed.w);
 c*=1.+.068*sin(root.x*94.+root.y*213.+seed.w*15.);
 #ifdef THATCH
  c=mix(c*vec3(.78,.768,.693),vec3(.608,.457,.221),smoothstep(.638,.987,seed.z)*.85);
 #endif
 turfColor=c;
 painted=whiteLine(leaf);
 if(historical>.5&&inMark(root))painted=max(painted,textureLod(activeStencil,touchline(root),.74).a*.93);
 param=vec4(t,seed.w,blade.x,seed.z);
 #ifdef BEAD
   float show=1.-smoothstep(.52,.91,d);
   float rad=(.000231+.000611*pow(fract(51.*seed.x+7.*seed.z),1.76)+.000184*seed.z)*show;
   vec4 pt=viewMatrix*vec4(world,1.);
   pt.xy+=corner*rad;
   pt.z+=(.40+.292*seed.x)*rad;
   bead=vec3(corner,show);
   gl_Position=projectionMatrix*pt;
 #else
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 #endif
}
`,A1=`
${gf}
uniform vec3 sun;
${Ws}
uniform float night,dusk,dawn,diffuseSky,closedRoof,hdr,exposure,damp;
uniform sampler2D depthSun,fieldLight,photometry;
${Qo}
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor;
varying vec4 param;
varying float painted,occluded;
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
 float apr=max(smoothstep(35.6,38.4,abs(world.x)),smoothstep(55.3,58.,abs(world.z)));
 sunPass*=mix(1.,light,apr);
 light=mix(light,sunPass,closedRoof)*(1.-diffuseSky)*(1.-.91*clamp(occluded,.0,1.));
 float gapSun=castLight(world,sun);
 if(breaks>.5)light*=gapSun*2.138;
 float canopy=0.;
 #if defined(RIBBED) || defined(THATCH)
   canopy=leafCover(world);
   light*=1.-.879*canopy;
 #endif
 float back=pow(max(0.,dot(-V,sun)),6.);
 float glint=pow(max(0.,dot(n,normalize(V+sun))),14.);
 vec3 sunColor=mix(vec3(1.14,1.086,.84),vec3(2.47,1.27,.49),dusk);
 vec3 diffuse=vec3(.265,.357,.412)*(.093+mix(.96,field.a,closedRoof))*(1.+1.42*diffuseSky)+light*sunColor*sun.y*(.66+lambert*.72);
 float pitchLux=texture2D(photometry,vec2(.5+world.x/82.,.5-world.z/121.)).r;
 diffuse+=dusk*vec3(.057,.073,.109);
 diffuse=mix(diffuse,vec3(.98,1.02,1.081)*(.139+pitchLux*1.33)*(.867+.29*lambert),night);
 vec3 base=mix(clamp(turfColor,vec3(.041),vec3(.84))*vec3(.941,.837,.881),vec3(.86,.907,.87),clamp(painted,0.,1.));
 float worn=smoothstep(34.74,35.82,-world.x)*(1.-smoothstep(53.,56.,abs(world.z)));
 diffuse+=worn*vec3(.41,.354,.354)*(1.-night)*(1.+.65*diffuseSky);
 base+=worn*vec3(.058,.003,.081)*(1.-clamp(painted,0.,1.));
 if(breaks>.5){
   base*=mix(vec3(1.193,1.028,.933),vec3(1.),clamp(painted,0.,1.));
   diffuse*=mix(mix(vec3(.522,.682,.879),vec3(1.162,1.107,1.152),gapSun),vec3(1.298),worn);
 }
 vec3 rgb=base*sqrt(diffuse);
 float radius=distance(world,cameraPosition);
 float detail=1.-smoothstep(.147,.99,radius);
 float midrange=smoothstep(1.07,2.774,radius);
 float tuft=mix(.841+.116*t,.219+.757*pow(t,.867),detail*.704+.296);
 tuft*=1.-canopy*(.29*night+.18*diffuseSky+.052);
 tuft*=1.-.132*detail*(1.-t);
 rgb*=mix(tuft,.892+.127*t,.693*midrange)+.032*glow;
 float veins=(.72+.156*cos(22.*edge+.3*sin(t*7.))+.22*exp(-144.*edge*edge));
 rgb*=mix(1.,.88+.186*veins,1.-smoothstep(.1,.57,fwidth(param.z)));
 rgb*=.912+.088*abs(edge)+.034*midrange;
 #ifdef RIBBED
   float fine=1.-smoothstep(.112,.315,fwidth(param.z));
   float fineveins=cos(52.37*edge+param.w+t*.46);
   float ridges=exp(-91.*edge*edge);
   float dryTip=smoothstep(.968,.995,t)*smoothstep(.342,.996,param.w);
   float sliver=pow(abs(edge),8.);
   rgb*=1.+fine*(.026*fineveins-.067*ridges+.037*sliver);
   rgb+=fine*vec3(.094,.137,.069)*ridges*t*(.49+light*.77);
   rgb+=vec3(.215,.115,.043)*dryTip*(1.-.55*painted);
   float haze=pow(max(.0,1.-abs(dot(n,V))),6.);
   rgb+=vec3(.081,.133,.043)*light*t*(haze+sliver*.55)*fine;
 #endif
 rgb+=vec3(.11,.155,.064)*light*t*t*(.17+.73*back)*(1.-night);
 rgb+=vec3(.21,.225,.092)*light*glint*clamp(param.y,0.,1.)*t*(1.-night);
 rgb+=vec3(.034,.054,.025)*t*t*t*t;
 rgb=mix(rgb,vec3(dot(rgb,vec3(.27,.66,.07))),.052);
 rgb+=vec3(.121,.075,.022)*smoothstep(.942,1.,t)*smoothstep(.6,.986,param.w);
 float sheen=pow(1.-abs(V.y),2.64)*t;
 float paintedLight=clamp(painted,0.,1.);
 rgb*=mix(vec3(1.),mix(vec3(.99,1.065,.956),vec3(1.076,.997,.929),paintedLight),night);
 rgb+=night*vec3(.052,.062,.013)*sheen;
 // Broad, softly varying highlights where the mown tips turn towards a bank of lights.
 vec3 bounce=normalize(V+vec3(.424,.746,.537));
 float spec=pow(abs(dot(n,bounce)),19.);
 rgb+=night*vec3(.12,.15,.111)*spec*t*t*clamp(param.y,0.,1.);
 float distanceToLine=52.5-abs(world.z);
 float rows=distanceToLine<16.5?distanceToLine/5.5:3.+(distanceToLine-16.5)/6.;
 float m=sign(world.z)*(1.-2.*smoothstep(-.024,.024,sin(3.14159265*rows)));
 float bare=1.-clamp(painted,0.,1.);
 float side=min(1.,abs(V.x)*1.16)*(1.-.69*V.y);
 float down=smoothstep(.055,.686,V.y);
 rgb*=mix(vec3(1.),vec3(.912,.993,.85)*(1.+.083*m*side)*(1.-.14*down),diffuseSky*bare);
 rgb+=vec3(.026,.008,.043)*max(0.,m)*side*diffuseSky*bare;
 // Translucent leaf tips pick up a cool glint at grazing angles.
 rgb+=bare*diffuseSky*vec3(.033,.022,.042)*(1.-smoothstep(.024,.296,V.y));
 rgb*=1.-.057*bare*(1.-night);
 if(damp>.002){
    float cap=smoothstep(.34,.981,t);
    float edgeReturn=pow(abs(edge),4.)*.561;
    float sparkle=pow(abs(dot(n,normalize(sun+V))),36.);
    float drop=pow(max(.0,1.-abs(t-.92)*16.),1.7)*smoothstep(.739,.982,param.w);
    vec3 iridescence=mix(vec3(.861,.96,1.),vec3(1.71,.949,.437),dusk);
    float rail=pow(max(0.,dot(n,normalize(vec3(.0,.63,-.78)+V))),14.);
    rgb*=1.-(.092+.052*(1.-t))*bare*damp;
    rgb+=damp*(vec3(.074,.087,.115)*(edgeReturn+.46*glow+.27*t)*cap+
        iridescence*light*(.337*sparkle+.15*drop)*cap*(1.-night)+
        vec3(.631,.781,1.)*(rail*.291+.139*drop)*night*cap);
 }
 if(max(abs(world.x)/31.9,abs(world.z)/50.)>.99){
    vec3 streak;
    vec3 rad=panelBounce(world,normalize(mix(vec3(.0,1.,.0),n,mix(.42,.217,damp))),V,damp,.0,streak);
    vec3 response=mix(vec3(.71,1.,.61),vec3(.93,1.,.84),damp);
    rgb+=((.264+.146*night)*rad*response+streak*(1.21+.73*night))*(.42+.58*t);
 }
 rgb=clamp(rgb*(1.-.116*clamp(occluded,.0,1.)),vec3(0.),vec3(1.53));
 gl_FragColor=vec4(hdr>.5?pow(rgb,vec3(2.2)):rgb*exp2(exposure*.45455),1.);
}
`;function E1(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function C1(n,e,t,i,s=1){let r=E1(i),a=new ui,o=[],c=[],l=[],u=[];for(let f=0;f<e;){let h=r()*n,m=r()*n,v=r()*.68,x=r()*.74,d=t>1?2+Math.floor(r()*4):1;for(let p=0;p<d&&f<e;p++,f++){let _=r()*6.28318,b=Math.cos(_),y=Math.sin(_),T=r(),M=38e-5+965e-6*r(),g=v+.32*r(),w=x+.26*r(),D=r(),R=o.length/3;for(let L=0;L<=t;L++){for(let U=0;U<=s;U++)o.push(h+b*.0026,L/t,m+y*.0026),c.push(2*U/s-1,M,b,y),l.push(g,w,T,D);if(L<t)for(let U=0;U<s;U++){let I=R+(s+1)*L+U,O=I+s+1;u.push(I,O,I+1,O,O+1,I+1)}}}}return a.setIndex(u),a.setAttribute("position",new yt(o,3)),a.setAttribute("blade",new yt(c,4)),a.setAttribute("seed",new yt(l,4)),a.setAttribute("patchOrigin",new wt(new Float32Array(1024),2).setUsage(ai)),a}var hl=class{constructor(e){this.w=e,this.levels=[],this.vp=new qe,this.frustum=new on,this.bounds=new li,this.wind=ie(.35),this.shadows=new cl(e),this.active=!0,this.lastCount=0}init(){for(let[e,[t,i,s,r,a,o,c,l=1]]of[[.25,3580,4,0,0,1.65,1],[.625,3524,2,1.103,1.596,4.85,1.86],[1.65,2330,1,3.54,4.79,13.4,2.53],[.25,3580,8,0,0,1.65,1,2],[.25,3390,3,0,0,.443,1.31]].entries()){let u=e===3,f=e===4,h=C1(t,i,s,95646+(u?0:e)*8641,l),m=ie(new et(r,a,o,c)),v=new $e({defines:u?{RIBBED:1}:f?{THATCH:1}:{},uniforms:{...this.w.uniforms,...this.shadows.fields,ring:m,wind:this.wind,cellSize:ie(t)},vertexShader:T1,fragmentShader:A1,side:it}),x=new lt(h,v);x.frustumCulled=!1,x.name="Mown ryegrass \xB7 tier "+e;let d={index:e,cell:t,count:i,steps:s,min:r,near:a,far:o,thickness:c,bands:l,g:h,o:x,ring:m};this.w.scene.add(x),this.levels.push(d),(u||f)&&this.shadows.add(d)}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let o of this.levels)o.o.visible=!1,o.dew&&(o.dew.node.visible=!1);return}this.levels.length||this.init();let i=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(i),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let o of this.levels){let{index:c,cell:l,count:u,steps:f,min:h,near:m,far:v,thickness:x,bands:d,g:p,o:_}=o;o.dew&&(o.dew.node.visible=!1);let b=a?.76:1,y=v*b,T=c===3?2:Math.ceil(y/l),M=Math.floor(t.x/l),g=Math.floor(t.z/l),w=p.attributes.patchOrigin,D=0;o.ring.value.set(h*b,m*b,y,x*(a?1.4:1));let R=this.bounds;if(t.y<y)for(let L=-T;L<=T;L++)for(let U=-T;U<=T;U++){let I=(M+L)*l,O=(g+U)*l;if(I>41||I+l<-41||O>60.5||O+l<-60.5)continue;let B=Math.hypot(I+l*.5-t.x,O+l*.5-t.z,t.y);if(B>y+l*.72||B<h*.74*b-l*.72)continue;let Y=t.y<.49&&B<(a?.265:r?.532:.433);c===3&&!Y||c===0&&Y||c===4&&a||(R.min.set(I-.02,-.001,O-.02),R.max.set(I+l+.02,.031,O+l+.02),!(c<3&&!s.intersectsBox(R)||a&&!s.intersectsBox(R))&&w.setXY(D++,I,O))}if(p.instanceCount=D,_.visible=D>0,D){w.clearUpdateRanges(),w.addUpdateRange(0,D*2),w.needsUpdate=!0;let U=Math.floor(u*(r?1:a?.37:.75));if(p.setDrawRange(0,U*f*6*d),this.lastCount+=D*U,(c===0||c===3)&&this.w.uniforms.damp.value>.01&&t.y<.93){o.dew||(o.dew=vf(o,this.w.scene));let{edge:I,node:O}=o.dew,B=I.findIndex(Y=>Y>=U);O.geometry.setDrawRange(0,6*(B<0?I.length:B)),O.geometry.instanceCount=D,O.visible=!0}}}this.shadows.update(t,r,!a&&this.levels[3].o.visible)}};var Xs={radiusM:.0955,emitterM:.105,vertical:24.6,velocity:20.47,drag:.288,baseM:.021,heads:[[-34.65,-53,45,78,1,.252],[-34.65,-31.8,0,169,2,.734],[-34.65,-10.6,0,169,3,.334],[-34.65,10.6,0,169,0,.052],[-34.65,31.8,0,169,1,.888],[-34.65,53,-45,78,2,.842],[34.65,-53,135,78,0,.914],[34.65,-31.8,180,169,1,.104],[34.65,-10.6,180,169,2,.412],[34.65,10.6,180,169,3,.838],[34.65,31.8,180,169,0,.382],[34.65,53,225,78,1,.044],[-11.55,-53.14,90,143,3,.824],[11.55,-53.14,90,143,1,.722],[-11.55,53.14,-90,143,2,.738],[11.55,53.14,-90,143,0,.872],[-11.54,-31.8,-36,360,3,.124],[-11.54,-10.6,-36,360,0,.505],[-11.54,10.6,-36,360,1,.982],[-11.54,31.8,-36,360,0,.588],[11.54,-31.8,155,360,3,.312],[11.54,-10.6,155,360,2,.154],[11.54,10.6,155,360,1,.114],[11.54,31.8,155,360,0,.192]]};var xf=`
${Ws}
attribute vec4 dice;
attribute vec3 origin;
attribute vec4 sweep;
attribute vec4 grain;
uniform vec3 sun;
uniform float seconds,night,dusk,diffuseSky,flow,pointScale;
uniform vec2 screenSize;
uniform vec4 hydraulics;
uniform sampler2D fieldLight;
uniform float closedRoof,dawn;
varying vec2 xy;
varying vec4 tint;
varying float haze;
const float TURN=6.28318530718;
float sat(float x){return clamp(x,0.,1.);}
float angleAt(float t){
  float u=sweep.z+t*sweep.w;
  float f=fract(u);
  float triangle=1.-4.*abs(f-.5);
  return sweep.y>5.99?sweep.x+TURN*u:sweep.x+.5*sweep.y*triangle;
}
void main(){
  xy=position.xy;
  float large=step(.571,dice.x);
  float low=step(.896,dice.x)*(1.-step(.934,dice.x));
  float dust=step(.797,dice.x)*(1.-low);

  float age=fract(grain.w+seconds/1.966)*1.966;
  float t=seconds-age;
  float bearing=angleAt(t);
  float wave=sin(t*9.31+sweep.x)*.426+sin(t*21.04+sweep.y)*.226;
  float fine=dice.y+dice.z+grain.x-1.5;
  float width=(.005+.032*large+.034*dust)*(.634+grain.z*.793);
  float ratio=mix(1.-large*(.028+.409*grain.y)+.067*dust,.62,low);
  float speed=hydraulics.x*ratio*(.979+.064*dice.w+.008*wave);
  float elev=mix(hydraulics.y,.20595,low)+width*fine+.002*wave+.014*sin(t*2.2)*large;
  float turn=bearing+width*(grain.z+dice.z-1.)+.0016*wave;
  float drag=hydraulics.z+(.106+grain.x*.247)*large+.272*dust;
  float vy=sin(elev)*speed;
  vec2 dir=vec2(cos(turn),-sin(turn));
  vec2 wind=vec2(.518,-.255)+.075*vec2(cos(t),sin(t));
  vec2 v0=cos(elev)*speed*dir;
  float fall=9.81/drag;
  float e=exp(-age*drag);
  float k=(1.-e)/drag;
  float altitude=hydraulics.w-.0208*low+(vy+fall)*k-age*fall;
  vec2 horizontal=origin.xz+dir*.0451+v0*k+wind*(age-k);
  float arc=sat(age*1.17);
  float broken=pow(sat(age*.98),1.86);
  horizontal+=vec2(-dir.y,dir.x)*(grain.y+grain.z-1.)*broken*(.568+large*.525+dust*.764);
  altitude+=(dice.z+grain.y-1.)*broken*(.731+large*.417+dust*.362);
  vec3 vel=vec3((v0.x-wind.x)*e+wind.x,(vy+fall)*e-fall,(v0.y-wind.y)*e+wind.y);
  // High droplets splash off the leaf tips in a short fan. Fine mist hangs a little longer.
  float splash=0.;
  if(vel.y<-.94&&altitude<.016){
     float hit=max(.0,(altitude-.016)/vel.y);
     float after=hit*(1.+.47*hit*max(0.,9.81/(-vel.y)-drag));
     float impulse=.29+grain.x*.981;
     vec2 spread=vec2(sin(grain.x*TURN*8.),cos(grain.x*TURN*8.));
     vec2 rebound=vel.xz*.096+spread*(.16+.462*dice.w)+wind;
     horizontal+=(rebound-vel.xz)*after;
     altitude=.016+after*(impulse-4.905*after);
     if(dust>.5)altitude+=.23*after;
     vel=vec3(rebound.x,impulse-9.81*after,rebound.y);
     splash=1.;
  }
  float dispersal=smoothstep(.012,.054,age);
  if(altitude<.012||flow<.001||dispersal<=.0){
    gl_Position=vec4(3.,3.,3.,1.);tint=vec4(0.);return;
  }
  vec3 wp=vec3(horizontal.x,altitude,horizontal.y);
  vec4 eye=viewMatrix*vec4(wp,1.);
  vec3 v=mat3(viewMatrix)*vel;
  vec2 axis=normalize(v.xy*max(.01,-eye.z)+v.z*eye.xy+vec2(.0001));
  vec2 normal=vec2(-axis.y,axis.x);
  float metres=max(.01,-eye.z)*2./(screenSize.y*projectionMatrix[1][1]);
  // A shutter width close to 1/160 s gives short streaks instead of glimmering points.
  float size=((.0021+.0018*grain.x+.0038*broken)*(1.-.58*splash)+dust*(.005+.172*arc))*(1.-.417*low);
  float radius=max(size,metres*(1.03+dust*.66));
  float widthPixel=sat(size/radius);
  float trail=max(radius,(.0017+.00193*grain.x)*length(v.xy))+.21*radius;
  eye.xy+=axis*position.x*trail+normal*position.y*radius;
  gl_Position=projectionMatrix*eye;
  vec3 view=normalize(cameraPosition-wp);
  float angle=sat(dot(view,-sun));
  float back=.61+2.11*pow(angle,5.)+3.143*pow(angle,31.);
  float glints=pow(sat(.5+.5*cos(dice.x*1517.+age*(11.65+15.4*grain.x))),12.);
  vec4 st=texture2D(fieldLight,vec2(.5+wp.x/82.,.5-wp.z/121.));
  float sunlit=mix(st.r,mix(st.g,st.b,dawn),dusk);
  float direct=mix(1.,sunlit,closedRoof)*.593+.407;
  vec3 sky=mix(vec3(.436,.604,.897),vec3(.49,.477,.549),dusk);
  vec3 light=mix(vec3(1.17,1.135,1.03),vec3(2.63,1.51,.698),dusk);
  vec3 color=sky*.83+light*back*(1.-diffuseSky)*direct*castLight(wp,sun)*(1.+1.138*breaks)*(.91+glints*1.24);
  float side=pow(max(.0,1.-abs(view.y)),3.);
  color=mix(color,vec3(.815,1.07,1.355)*(.94+1.368*glints+.26*side),night);
  float absorption=mix(.328,.354,arc)*(.84+.641*glints);
  absorption=mix(absorption,.471,large);
  absorption=mix(absorption,.0292+arc*.016,dust);
  float alpha=absorption*pow(widthPixel,.658)*pointScale*flow;
  alpha*=dispersal*mix(.33,1.,smoothstep(.021,.147,altitude))*(1.-.27*splash);
  alpha*=mix(.26,1.,smoothstep(.02,.19,age))*(1.-low*.211);
  alpha*=smoothstep(.046,.281,distance(cameraPosition,wp));
  alpha*=1.-.25*smoothstep(56.,150.,distance(cameraPosition,wp));
  tint=vec4(color,clamp(alpha,.0,.86));
  haze=dust;
}
`,yf=`
uniform float hdr,exposure;
varying vec2 xy;
varying vec4 tint;
varying float haze;
void main(){
 vec2 capsule=vec2(max(0.,abs(xy.x)-.45)*1.82,xy.y);
 float radial=mix(dot(capsule,capsule),dot(xy,xy),haze);
 float shape=(1.-smoothstep(.02,1.,radial))*(1.-haze*.37);
 if(shape<.001)discard;
 vec3 col=tint.rgb;
 gl_FragColor=vec4(hdr>.5?col:min(vec3(1.),pow(max(col,vec3(0.)),vec3(.45455))*exp2(exposure*.45455)),tint.a*shape);
}
`,_f=`
attribute vec3 origin;
attribute vec4 sweep;
uniform vec4 hydraulics;
uniform float seconds;
varying vec3 wp,N;
varying vec2 film;
const float TURN=6.28318530718;
float angleAt(float t){
  float u=sweep.z+t*sweep.w;
  return sweep.y>5.99?sweep.x+TURN*u:sweep.x+.5*sweep.y*(1.-4.*abs(fract(u)-.5));
}
void main(){
  float elapsed=position.x;
  float arc=position.y;
  float small=position.z;
  float age=elapsed*mix(.057,.048,small);
  float bearing=angleAt(seconds-age);
  float elevation=mix(hydraulics.y,.20595,small);
  vec3 axis=vec3(cos(bearing),0.,-sin(bearing));
  vec3 U=vec3(-axis.z,0.,axis.x);
  vec3 V=normalize(vec3(-axis.x*sin(elevation),cos(elevation),-axis.z*sin(elevation)));
  float k=hydraulics.z+.4*small;
  float drag=(1.-exp(-age*k))/k;
  float speed=hydraulics.x*mix(1.,.623,small);
  vec3 r=axis*(.0361+.00989*cos(elevation)+cos(elevation)*speed*drag);
  r.y=mix(.101,.0822,small)+.00989*sin(elevation)+(sin(elevation)*speed+9.81/k)*drag-9.81*age/k;
  float a=arc*TURN;
  float wave=sin(98.*elapsed-28.1*seconds+a*4.)*.093+cos(153.7*elapsed-43.932*seconds+a*3.)*.123;
  float radius=mix(.00527,.00243,small)*(1.+(.37+wave)*elapsed);
  N=cos(a)*U+sin(a)*V;
  film=vec2(elapsed,arc);
  wp=origin+r+N*radius;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,bf=`
uniform float night,dusk,hdr,seconds,exposure;
uniform vec3 sun;
varying vec3 wp,N;
varying vec2 film;
void main(){
  vec3 V=normalize(cameraPosition-wp);
  vec3 n=normalize(N);
  float a=film.y*6.283185;
  float b=film.x*175.-seconds*41.;
  float noise=.51*cos(b+sin(b*2.34+seconds)*2.+a*4.)+.42*sin(b*.474+3.*a);
  n=normalize(n+vec3(noise*.18,sin(8.*a+b)*.21,cos(5.*a-b)*.21));
  vec3 reflected=reflect(-V,n);
  float rim=pow(max(.0,1.-abs(dot(n,V))),2.46);
  float rail=exp2(-83.*pow(abs(reflected.y-.387),2.));
  float white=pow(max(.0,dot(reflected,sun)),21.);
  vec3 glint=mix(vec3(1.24,1.33,1.371),vec3(1.53,.978,.61),dusk)*white;
  float sky=smoothstep(.15,.65,reflected.y);
  vec3 water=mix(vec3(.056,.101,.107),vec3(.575,.692,.796),sky);
  water+=vec3(.097,.131,.182)*rim+vec3(.106,.111,.11)*noise;
  water+=mix(glint,vec3(.911,1.171,1.59)*rail,night);
  water+=mix(vec3(.29,.357,.419),vec3(.303,.336,.4),night)*(.371+film.x);
  float alpha=(.53+rim*.32+.113*noise)*(1.-smoothstep(.39,.991,film.x));
  gl_FragColor=vec4(hdr>.5?water:pow(max(vec3(.0001),water),vec3(.45455))*exp2(exposure*.45455),alpha);
}`;var hh=Math.PI/180,I1=n=>n-Math.floor(n),P1=Xs.heads.map(([n,e,t,i,s,r],a)=>({p:new k(n,0,-e),a:t*hh,arc:i*hh,index:s,phase:r,rate:1/(25+a%7*2.2),id:a})),D1=(n,e)=>{let t=n.phase+n.rate*e;return n.arc>5.99?n.a+Math.PI*2*t:n.a+.5*n.arc*(1-4*Math.abs(I1(t)-.5))},ul=new Gt,L1=n=>()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,dl=class{constructor(e){this.world=e,this.nodes=[],this.zone=0,this.mode="dry",this.uniforms=e.uniforms,this.seconds=0,this.last=0,this.count=0,this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.meshes=e.data.geos.filter(t=>t.group.startsWith("Rotor \u2022")),this.samples=[],this.drawing=new Ve,this.sprayParams={...e.uniforms,flow:ie(1),seconds:ie(0),pointScale:ie(1),screenSize:ie(this.drawing),hydraulics:ie(new et(Xs.velocity,Xs.vertical*hh,Xs.drag,Xs.emitterM))}}get running(){return this.mode==="spray"&&!this.paused}set(e,t=this.zone,i=this.seconds){this.mode=["damp","spray"].includes(e)?e:"dry",this.uniforms.sprinkling.value=+(this.mode==="spray"),this.zone=Math.min(3,Math.max(0,Math.round(t)||0)),this.seconds=i,this.last=0,this.uniforms.damp.value=this.mode==="dry"?0:this.mode==="spray"?.77:1,this.mode==="spray"&&(this.nodes.length||this.create(),this.selection=P1.filter(s=>s.index===this.zone),this.uniforms.emitters.value.forEach((s,r)=>{let a=this.selection[r]?.p;s.set(a?a.x:300,a?a.z:300)}),this.level=""),this.update()}advance(e){this.running&&this.last&&(this.seconds+=Math.min(.154,Math.max(0,(e-this.last)*.001))),this.last=e}create(){let e=this.world,t=this.meshes.map(({group:a,material:o,geometry:c})=>{let l=a.endsWith("head");c.deleteAttribute("irradiance"),c.deleteAttribute("spotsLight"),c.setAttribute("spotsLight",new wt(new Uint8Array(96).map((m,v)=>v%4===0?204:v%4===1?109:0),4,!0));let u=e.paint(o),f=new $e({name:"Rotors \u2022 "+o,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,side:it,defines:{ROTOR:1},uniforms:u.uniforms});f.defaultAttributeValues=u.defaultAttributeValues;let h=new Mi(c,f,24);return h.frustumCulled=!1,h.name=a+" / "+o,h.userData.key=l?"head":"body",h.userData.skipShadow=!0,h.instanceMatrix.setUsage(ai),h}),i=new $e({name:"Droplets \u2022 drag and wind",uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,side:it,forceSinglePass:!0,vertexShader:xf,fragmentShader:yf}),s=new lt(new ui,i);s.name="Irrigation \u2022 moving jets",s.frustumCulled=!1,s.renderOrder=149,s.userData.skipShadow=!0;let r=new lt(new ui,new $e({uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:_f,fragmentShader:bf,side:it,forceSinglePass:!0}));r.name="Irrigation \u2022 orifices",r.frustumCulled=!1,r.renderOrder=148,r.userData.skipShadow=!0,this.core=r,this.mist=s,this.nodes=[...t,s,r];for(let a of this.nodes)a.visible=!1,e.scene.add(a)}buildSpray(e){this.level=e;let t=e==="high"?13440:e==="low"?3192:7350,{selection:i}=this,s=new ui,r={origin:[3],sweep:[4],dice:[4],grain:[4]},a=t*i.length;for(let m in r)r[m].push(new Float32Array(a*r[m][0]));let o=0;for(let m of i){let v=L1(15808+m.id*2713);for(let x=0;x<t;x++){let[d,p,_]=m.p.toArray();r.origin[1].set([d,p,_],3*o),r.sweep[1].set([m.a,m.arc,m.phase,m.rate],4*o);for(let b=0;b<4;b++)r.dice[1][o*4+b]=v(),r.grain[1][o*4+b]=v();o++}}s.setAttribute("position",new yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[m,[v,x]]of Object.entries(r))s.setAttribute(m,new wt(x,v));s.instanceCount=a;let c=new ui,l=[],u=[],f=e==="low"?22:57,h=e==="low"?8:15;for(let m=0;m<=1;m++)for(let v=0;v<=f;v++)for(let x=0;x<=h;x++){let d=l.length/3,p=d+h+1;l.push(v/f,x/h,m),v<f&&x<h&&u.push(d,p,p+1,d,p+1,d+1)}c.setAttribute("position",new yt(l,3)),c.setIndex(u),c.setAttribute("origin",new wt(new Float32Array(i.flatMap(m=>m.p.toArray())),3)),c.setAttribute("sweep",new wt(new Float32Array(i.flatMap(m=>[m.a,m.arc,m.phase,m.rate])),4)),c.instanceCount=i.length,this.core.geometry.dispose(),this.core.geometry=c,this.mist.geometry.dispose(),this.mist.geometry=s,this.sprayParams.pointScale.value=Math.pow(8032/t,.71),this.count=a}update(){if(!this.nodes.length)return;let e=this.world,t=e.camera.position;if(!(this.mode==="spray"&&Math.abs(t.x)<173&&Math.abs(t.z)<206&&t.y<186)){this.nodes.forEach(r=>r.visible=!1);return}this.mist.visible=this.core.visible=!0;let s=e.quality==="high"?"high":e.compact||e.quality==="low"?"low":"auto";s!==this.level&&this.buildSpray(s),this.sprayParams.seconds.value=this.seconds,e.renderer.getDrawingBufferSize(this.drawing);for(let r of this.nodes){if(r===this.mist||r===this.core)continue;let a=0;for(let o of this.selection)o.p.distanceToSquared(t)>9025||(ul.position.copy(o.p),ul.rotation.y=r.userData.key==="head"?D1(o,this.seconds):0,ul.updateMatrix(),r.setMatrixAt(a++,ul.matrix));r.count=a,r.visible=a>0,r.instanceMatrix.needsUpdate=!0}}encode(e){this.mode!=="dry"&&(e.set("water",this.mode),this.mode==="spray"&&(e.set("zone",this.zone),e.set("spray",this.seconds.toFixed(3)),this.paused&&e.set("freeze","1")))}restore(e){this.paused=e.get("freeze")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches,this.set(e.get("water"),+e.get("zone"),Math.min(86400,Math.max(0,+e.get("spray")||0)))}};var fl=class{constructor(e){this.w=e;let t=new Gt;this.units=e.data.cabinets.map(([[s,r,a],o,c,l,u,f,h])=>(t.position.set(s,a,-r),t.rotation.y=o,t.scale.set(c,1,1),t.updateMatrix(),{p:new k(s,a+.451,-r),m:t.matrix.clone(),bank:l,group:u,door:f,id:h})),this.nodes=[];let i=new Map;this.last=new k(5e3,5e3,5e3),this.batch={frame:[],drivers:[],hinge:[],lattice:[]};for(let{geometry:s,material:r,group:a}of e.data.geos){if(!a.startsWith("Cabinet \u2022"))continue;s.deleteAttribute("irradiance"),s.deleteAttribute("spotsLight");let o=a.split(" \u2022 ")[1];if(!i.has(r)){let l=e.paint(r),u=new $e({side:it,uniforms:l.uniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,defines:{CABINET:1}});u.defaultAttributeValues=l.defaultAttributeValues,i.set(r,u)}let c=new Mi(s,i.get(r),this.units.length);c.name=a+" / "+r,c.userData.group=a,c.userData.style=r,c.userData.event=!0,c.visible=!1,c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(ai),this.nodes.push({o:c,type:o}),e.scene.add(c)}}draw(e){let t=this.w,i=e.position,s=[t.boards.domestic,t.boards.match,t.quality,Math.round(e.fov*1.5)].join("/");if(s===this.key&&i.distanceToSquared(this.last)<.064)return;this.key=s,this.last.copy(i);let a=(t.quality==="high"?1.32:t.quality==="low"||t.compact?.68:1)*Si.clamp(.42/Math.tan(e.fov*Math.PI/360),.89,2.9),o=Math.max(2.1,3.86*a),c=13.3*a,l=this.batch;for(let u of Object.values(l))u.length=0;for(let u of this.units){if(u.group.startsWith("UEFA")&&!t.boards.match&&!t.boards.domestic||t.boards.domestic&&(u.bank===2||u.group==="UEFA \u2022 NW access"||u.group==="Sideline \u2022 NW returns"))continue;let f=i.distanceToSquared(u.p);f<c*c&&(l.frame.push(u),u.door?l.hinge.push(u):l.drivers.push(u)),f<o*o&&l.lattice.push(u)}for(let{o:u,type:f}of this.nodes){let h=l[f];if(u.count=h.length,u.visible=u.count>0,!!u.count){for(let m=0;m<h.length;m++)u.setMatrixAt(m,h[m].m);u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,u.count*16),u.instanceMatrix.needsUpdate=!0}}}};var Mf={"manchester.jpg":1536,"breaks-log.jpg":1728,"sky-log.jpg":2048,"gold-log.jpg":2048,"overcast-log.jpg":1280,"pitch.jpg":2048,"perimeter.png":2736,"atlas.png":2560,"frontage.png":2048,"pennant.png":1024,"stairs.png":2040,"touchline.png":1536,"foliage.webp":1024,"premier.png":2048,"fixture.png":1024,"apron.png":1536,"europe.png":2048,"match.jpg":1080,"fieldlight.png":1456};var dh={premierMap:"premier.png",fixtureMap:"fixture.png",apronMap:"apron.png",euroMap:"europe.png",matchMap:"match.jpg",oak:"oak.jpg",touchlineMap:"touchline.png",frontageMap:"frontage.png",hide:"hide.jpg",flagCloth:"pennant.png",stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",skyBreaks:"breaks-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.jpg",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"manchester.jpg"},U1=new Set(["turf","turfN","hide","oak","stone","stoneN","steel","steelN","wall","wallN"]),fh=()=>matchMedia("(max-width: 720px), (pointer:coarse)").matches;function uh(n,e,t){let i=dh[n],s=t&&U1.has(n)?"hd/"+i:e&&!t&&Object.hasOwn(Mf,i)?"s-"+i:i;return dn&&!dn[s]?i:s}function wf(n,e,t){let i=!["fixtureMap","apronMap","matchMap","touchlineMap","frontageMap","signMap","pitchMap","flagCloth"].includes(n);return Od(e,i,Math.min(t,["signMap","pitchMap"].includes(n)?16:12))}async function pl(n,e=16,t=fh()){let i=0,s={},r=["fieldLight","pitchMap","signMap","panelMap","skyDay","turf","leafMap","terrain"],a=[...new Set([...r,...Object.keys(dh)])];return await Promise.all(a.map(async o=>{s[o]=await wf(o,uh(o,t,!1),e),n(++i/a.length)})),s}async function Sf(n,e){let t=++n.materialPass,i=n.renderer.capabilities.getMaxAnisotropy(),s=Object.keys(dh).filter(a=>(a==="fieldLight"?n.solar.src:n.maps[a].value).name!==uh(a,n.compact,e));n.enhanced=!1,n.enhancing=e;async function r(){for(;s.length&&t===n.materialPass;){let a=s.shift(),o=await wf(a,uh(a,n.compact,e),i);if(t!==n.materialPass){o.dispose();return}let c=a==="fieldLight"?n.solar.src:n.maps[a].value;a==="fieldLight"&&(n.solar.src=o,n.solar.kernel.uniforms.source.value=o,n.solar.last=null),(a!=="fieldLight"||!n.solar.last)&&(n.maps[a].value=o),c.dispose();let l=n.boards;n.uniforms.activeStencil.value===c&&(n.uniforms.activeStencil.value=o),l.panel.value===c&&(l.panel.value=o),l.steps.value===c&&(l.steps.value=o)}}try{await Promise.all(Array.from({length:n.compact?2:3},r)),t===n.materialPass&&(n.enhanced=e,n.wall.key="",n.local.invalidate(),n.solar.update(!1))}finally{t===n.materialPass&&(n.enhancing=!1,n.draw())}}var F1=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,O1=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,z1=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,u2=new Gt,k1=[[53,139,222],[255,255,252],[29,53,78],[42,129,198]];var d2=Math.PI*2;function B1(n){let e=new Float32Array(n.chairs*16),t=new Float32Array(n.chairs*3);for(let i of n.locations){let s=i.index,r=s*16,a=Math.cos(i.a),o=Math.sin(i.a);e[r]=a,e[r+2]=-o,e[r+5]=1,e[r+8]=o,e[r+10]=a,e[r+12]=i.x,e[r+13]=i.y,e[r+14]=i.z,e[r+15]=1;let c=(1+.046*Math.sin(s*43.54)+.017*Math.sin(s*5412.73)+.031*Math.cos(i.id*2.181))/255,l=k1[i.flags&3];for(let u=0;u<3;u++)t[s*3+u]=l[u]*c}return{mat:e,colors:t}}var ph=class{constructor(e){this.world=e,this.nodes=[],this.last=new k(500,500,500);let t=e.data;this.cache=B1(t),this.populations=[[],[],[],[],[],[],[]],this.heading=new k(0,0,1),this.focus=0,this.width=0,this.cutDetail=new Uint8Array(t.chairs),this.scores=new Float32Array(t.chairs),this.candidates=[],this.unfold=new Map,this.chosen=-1,this.needsPose=!1,this.hinge=new qe,this.turn=new qe,this.anchor=new qe;for(let{group:i,material:s,geometry:r}of t.geos)if(i.startsWith("Seat_L")){let a=+i.slice(-1),o=i.includes("Sky"),c=i.includes("Club")||o,l=c?1640:[4100,27e3,t.chairs][a],u=new Mi(r,e.paint(s),l);if(u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(ai),t.instanceLight&&u.geometry.setAttribute("irradiance",new wt(new Uint8Array(l*4),4,!0).setUsage(ai)),t.instanceLights&&u.geometry.setAttribute("spotsLight",new wt(new Uint8Array(l*4),4,!0).setUsage(ai)),s==="shell"&&t.backLight&&u.geometry.setAttribute("reverseLight",new wt(new Uint8Array(l*4),4,!0).setUsage(ai)),s==="shell"&&(u.instanceColor=new wt(new Float32Array(l*3),3).setUsage(ai)),s==="number"){let f=r.attributes.uv,h=t.print.s18;for(let m=0;m<f.count;m++)f.setXY(m,(f.getX(m)-h[0])/h[2]>.5?1:0,(f.getY(m)-(1-h[1]-h[3]))/h[3]>.5?1:0);u.geometry.setAttribute("labelRect",new wt(new Float32Array(l*4),4))}u.userData.pan=i.includes("Pan"),u.userData.club=c,u.userData.skySeat=o,u.userData.lvl=a,u.userData.skipShadow=!0,u.name=i+" "+s,e.scene.add(u),this.nodes.push(u)}}pose(e=-1,t=.016,i=!1){let s=this.chosen;this.chosen=e,e>=0&&!this.unfold.has(e)&&this.unfold.set(e,0),this.needsPose=!1;for(let[r,a]of this.unfold){let o=e===r?i?1:Math.min(1,a+t*1.89):i?0:Math.max(0,a-t*2.27);this.needsPose||(this.needsPose=o>0&&o<1),(a!==o||s!==e)&&this.applyOne(r,o),!o&&e!==r?this.unfold.delete(r):this.unfold.set(r,o)}}applyOne(e,t){let i=this.turn.makeRotationX(1.415*(t*t*(3-2*t)));this.hinge.makeTranslation(0,.359,0).multiply(i),this.hinge.multiply(this.anchor.makeTranslation(0,-.359,0)),this.anchor.fromArray(this.cache.mat,e*16).multiply(this.hinge);for(let s of this.nodes){if(!s.userData.pan||!s.count||!s.lookup)continue;let r=s.lookup.indexOf(e);r<0||(s.setMatrixAt(r,this.anchor),s.instanceMatrix.addUpdateRange(r*16,16),s.instanceMatrix.needsUpdate=!0)}}setView(e,t=!1){let{data:i,compact:s,quality:r,camera:a,renderer:o}=this.world,c=r==="high",l=r==="low"||s&&!c,u=o.domElement,f=u.width,h=u.height,m=a.projectionMatrix.elements[5],v=.5*h*m,x=a.matrixWorld.elements,d=-x[8],p=-x[9],_=-x[10],b=this.heading,y=m>3.35,T=b.x*d+b.y*p+b.z*_,M=this.last.distanceToSquared(e);if(!t&&f===this.width&&M<(y?.126:.619)&&Math.abs(v-this.focus)<.057*v&&T>1-Math.min(.046,(y?.0036:.029)/(m*m)))return;this.last.copy(e),this.heading.set(d,p,_),this.focus=v,this.width=f;let g=this.populations;g.forEach(W=>W.length=0);let w=Math.min(184,Math.max(c?11.5:l?4.3:7.2,v/(c?66:l?148:95)*(1+Math.min(.72,Math.max(0,m-4)*.061)))),D=Math.min(265,Math.max(c?62:l?18:36,v/(c?13.7:l?38.7:21.7))),R=1.36/m,L=R*a.aspect,U=this.candidates,I=this.scores,O=this.cutDetail;U.length=0;for(let W of i.locations){let z=W.index,q=W.flags&3;if(W.flags&8)continue;let ee=W.x-e.x,ue=W.y+.57-e.y,Pe=W.z-e.z,j=ee*ee+ue*ue+Pe*Pe,ae=d*ee+p*ue+_*Pe,xe=Math.abs(x[0]*ee+x[1]*ue+x[2]*Pe),ce=Math.abs(x[4]*ee+x[5]*ue+x[6]*Pe),oe=ae>-.75&&xe<ae*L+1.14&&ce<ae*R+1.18,De=oe||j<13.21||this.chosen===z,Oe=oe?Math.max(.46,ae*.62+Math.sqrt(j)*.38):Math.sqrt(j),we=(q>1?1.38:1)*w*(O[z]===2?1.135:1);if(De&&(Oe<we||this.chosen===z)){let Ye=Math.max(.1,ae/m),ot=Ye*a.aspect,je=Math.max(0,xe-ot-.26,ce-Ye-.376),St=Math.max(xe/(.32+ot),ce/(.35+Ye)),dt=y?Math.min(1.68,.96+St*.12)+Math.min(1.8,je*.96):1;I[z]=this.chosen===z?-1:Oe*dt+(je>0&&y?192:0)+(oe?0:23),U.push(z)}else g[1].length<26988&&(j<395||oe&&Oe<D*(O[z]===1?1.134:1))?(g[q>1?3+q:1].push(z),O[z]=1):(g[2].push(z),O[z]=0)}let B=c?1184:l?y?309:226:y?684:427;U.length>B&&U.sort((W,z)=>I[W]-I[z]);for(let W=0;W<U.length;W++){let z=U[W],q=i.locations[z].flags&3;W<B?(g[q>1?1+q:0].push(z),O[z]=2):g[1].length<26988?(g[q>1?3+q:1].push(z),O[z]=1):(g[2].push(z),O[z]=0)}let{mat:Y,colors:G}=this.cache;for(let W of this.nodes){let z=g[W.userData.club?(W.userData.skySeat?4:3)+2*W.userData.lvl:W.userData.lvl],q=z.length;if(W.lookup=z,W.count=q,W.visible=q>0,!q)continue;let ee=W.geometry.getAttribute("irradiance"),ue=W.geometry.getAttribute("reverseLight"),Pe=W.geometry.getAttribute("spotsLight"),j=W.instanceMatrix.array,ae=W.instanceColor?.array,xe=W.geometry.getAttribute("labelRect");for(let ce=0;ce<q;ce++){let oe=z[ce],De=oe*16;for(let Oe=0;Oe<16;Oe++)j[ce*16+Oe]=Y[De+Oe];if(ee){let Oe=i.instanceLight;ee.array[ce*4]=Oe[oe*4],ee.array[ce*4+1]=Oe[oe*4+1],ee.array[ce*4+2]=Oe[oe*4+2],ee.array[ce*4+3]=Oe[oe*4+3]}if(ue){let Oe=i.backLight;for(let we=0;we<4;we++)ue.array[4*ce+we]=Oe[4*oe+we]}if(Pe){let Oe=i.instanceLights;for(let we=0;we<4;we++)Pe.array[4*ce+we]=Oe[4*oe+we]}if(ae&&(ae[ce*3]=G[oe*3],ae[ce*3+1]=G[oe*3+1],ae[ce*3+2]=G[oe*3+2]),xe){let[Oe,we,Ye,ot]=i.print["s"+i.locations[oe].no];xe.setXYZW(ce,Oe,1-we-ot,Ye,ot)}}for(let ce of[W.instanceMatrix,W.instanceColor,xe,ee,ue,Pe])ce&&(ce.clearUpdateRanges(),ce.addUpdateRange(0,q*ce.itemSize),ce.needsUpdate=!0)}for(let[W,z]of this.unfold)this.applyOne(W,z)}};async function Tf(n,e,t,i){let s=fh(),r=new Oo({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.setClearColor(8106973);let a=r.capabilities.getMaxAnisotropy(),o={};i??(i=await pl(d=>t(.65+.24*d),a,s));for(let[d,p]of Object.entries(i))p.anisotropy=Math.min(a,p.anisotropy),o[d]=ie(p);let c=new ii,l=new Wt(56,1,.044,1800),u=new hi(-180,180,184,-184,4,622),f={...o,...of(),hdr:ie(0),exposure:ie(0),historical:ie(0),activeStencil:ie(o.touchlineMap.value),damp:ie(0),sprinkling:ie(0),emitters:ie(Array.from({length:8},()=>new Ve(300,300))),boardLight:ie(new k),hasFlood:ie(+!!e.flood),dawn:ie(0),diffuseSky:ie(0),breaks:ie(0),skyClock:ie(0),dusk:ie(0),night:ie(0),sun:ie(new k(-.58,1,.23).normalize()),clockTime:ie(0),shadeColor:ie(new k(1,1,1)),closedRoof:ie(1),detailLevel:ie(1),depthSun:ie(null),sunMatrix:ie(new qe),sunSize:ie(2048)},h={materialPass:0,enhancing:!1,enhanced:!1,renderer:r,scene:c,camera:l,canvas:n,data:e,maps:o,uniforms:f,compact:s,quality:"auto",timeOfDay:"day",paint:rf(f,o),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:s?1.28:1.7,rendered:0};c.add(af(f)),h.boards=new rl(h),h.perimeterLight=new Ko(h,lh),h.movingSky=!matchMedia("(prefers-reduced-motion: reduce)").matches,h.skyLast=0,h.solar=new il(h),h.observation=null,h.scrubbing=!1,h.wall=new nl(h),h.nets=[],h.grass=new hl(h),h.water=new dl(h),h.lens=new ol(h);for(let{group:d,material:p,geometry:_}of e.geos){if(p==="paint"||d.startsWith("Cabinet \u2022")||d.startsWith("Seat_L")||d.startsWith("Tree_L")||d.startsWith("Rotor \u2022"))continue;let b=new lt(_,d==="Medlock \u2022 terminal LED"&&p==="led"?h.boards.medlock():p==="score"?h.wall.material:oh.includes(p)?h.boards.material(p):h.paint(p));if(b.name=d+" / "+p,b.userData.group=d,b.userData.style=p,b.renderOrder=p==="glass"?2:p==="poly"?4:0,F1.test(d)&&h.masts.push(b),O1.test(d)&&h.ext.push(b),z1.test(d)&&["base","concrete"].includes(p)&&h.nav.push(b),b.userData.skipShadow=["glass","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","graphic","domprint","terrain"].includes(p),c.add(b),h.static.push(b),d.startsWith("UEFA \u2022")||d.startsWith("Club \u2022")||d.startsWith("Sideline \u2022")){let y=d.startsWith("UEFA \u2022"),T=d==="UEFA \u2022 centre panels"||d==="UEFA \u2022 corner return"||!y&&d!=="Club \u2022 centre fascia"&&!d.startsWith("Sideline \u2022");b.userData.event=!0,b.visible=!y,h.boards.panels.push([b,y,T])}if((d.startsWith("September \u2022")||d.startsWith("Warm up \u2022"))&&(b.userData.event=!0,b.visible=!1,h.boards.props.push([b,d.startsWith("Warm up \u2022")])),d.startsWith("Net \u2022 ")){let y=b.clone();y.rotation.y=Math.PI,c.add(y),h.static.push(y),h.nets.push({obj:b,twin:y,detail:d.endsWith("match")})}}h.cases=new fl(h),h.woodland=new ll(h),h.local=new sl(h),h.seating=new ph(h),h.seating.setView(e.spots.home.eye,!0);let m=new wi({side:it});m.colorWrite=!1;let v=new qe,x;return h.formShadows=function(){h.local.invalidate();let d=h.quality,p=h.scrubbing?Math.min(2048,s?1024:2048):d==="low"?1536:s&&d!=="high"?2048:d==="high"?Math.min(r.capabilities.maxTextureSize,6144):4096;(!x||x.width!==p)&&(x&&(x.depthTexture.dispose(),x.dispose()),x=new mt(p,p,{minFilter:Xe,magFilter:Xe,depthBuffer:!0}),x.depthTexture=new Ot(p,p,Ct),x.depthTexture.minFilter=Xe,x.depthTexture.magFilter=Xe),u.position.copy(f.sun.value).multiplyScalar(313),u.position.y+=8,u.lookAt(0,8,0),u.updateMatrixWorld(!0),f.sunMatrix.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),f.sunSize.value=p,c.overrideMaterial=m;let _=c.children.map(b=>b.visible);for(let b of c.children)b.visible=!!b.userData.group&&(!b.userData.event||b.visible)&&!b.userData.skipShadow&&(!h.masts.includes(b)||h.roof);r.setRenderTarget(x),r.clear(),r.render(c,u),h.woodland.drawShadows(u),c.children.forEach((b,y)=>b.visible=_[y]),r.setRenderTarget(null),c.overrideMaterial=null,f.depthSun.value=x.depthTexture,h.solar.update(h.scrubbing)},h.setObservation=function(d,p,_=!1){let b=Gr(d,p);return h.observation=b,h.scrubbing=_,h.timeOfDay="solar",f.sun.value.fromArray(b.sun),f.dusk.value=b.dusk,f.dawn.value=b.dawn,f.night.value=b.night,f.diffuseSky.value=0,f.breaks.value=0,h.skyLast=0,h.formShadows(),b},h.setTime=function(d){h.solar.last&&h.solar.reset(),h.observation=null,h.scrubbing=!1,h.timeOfDay=d,h.local.invalidate(),f.dawn.value=+(d==="dawn"),f.night.value=+(d==="night"),f.dusk.value=+(d==="gold"||d==="dawn"),f.diffuseSky.value=d==="breaks"?.723:+(d==="cloud"),f.breaks.value=+(d==="breaks"),h.skyLast=0,f.sun.value.set(...d==="breaks"?Gr("2026-09-20",705).sun:d==="gold"?[-.992,.532,-.135]:d==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize(),(d!=="night"||!x)&&h.formShadows()},h.setRoof=function(d){h.roof=d,f.closedRoof.value=+d,h.masts.forEach(p=>p.visible=d),h.formShadows()},h.size=function(){let d=n.clientWidth,p=n.clientHeight,_={auto:h.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[h.quality],b=Math.max(.65,Math.min(_,Math.sqrt((h.quality==="high"?95e5:h.compact?195e4:46e5)/(d*p))));l.aspect=d/p,l.updateProjectionMatrix(),r.setPixelRatio(b),r.setSize(d,p,!1)},h.draw=function(){let d=l.userData.newsLens&&h.lens.active&&h.quality!=="low"&&(!h.compact||h.quality==="high"),p=d?(1+l.aspect**2)*Math.tan(l.fov*Math.PI/360)**2:0,_=d?Math.min(.020748,.056/Math.max(.01,p)):0,b=1;if(_>0)for(let L=0;L<5;L++)b=1-_*p/(b*b);l.userData.radial=_,l.zoom!==b&&(l.zoom=b,l.updateProjectionMatrix());let y=l.position,M=y.y<.24&&y.y>.064&&l.fov<47&&l.matrixWorld.elements[9]<-.04?.172:y.y<.24?.019:Math.abs(y.x)<33&&Math.abs(y.z)<50||y.y>15&&l.fov<44?.325:y.y>81?.53:.129;l.near!==M&&(l.near=M,l.updateProjectionMatrix());let g=y.y<32&&Math.abs(y.x)<75&&Math.abs(y.z)<100;h.ext.forEach(L=>L.visible=!g||L.userData.group==="Cladding");let w=Math.tan(l.fov*Math.PI/360),D=h.quality==="high"?18:s?8.4:12.5,R=L=>Math.hypot(Math.max(0,Math.abs(y.x)-3.75),y.y-1.26,y.z-L)*w<D;for(let{obj:L,twin:U,detail:I}of h.nets)L.visible=I===R(53.69),U.visible=I===R(-53.69);h.woodland.setView(y,!g),l.updateMatrixWorld(),h.cases.draw(l),h.seating.setView(y),h.perimeterLight.update(),h.grass.update(l),h.water.update(),h.local.update(y),h.wall.update(),h.lens.draw(),h.rendered++},h.setQuality=async function(d){h.quality=d,h.size(),h.formShadows(),h.seating.setView(l.position,!0),h.draw(),(d==="high"&&!h.enhanced||d!=="high"&&(h.enhanced||h.enhancing))&&await Sf(h,d==="high")},h.size(),h.setTime("day"),t(.94),h}function V1(n,e=!1,t=!1){let i=["#6ea5c7","#6090b5","#49759a","#5481a8","#507ba2"],s=([u,f])=>[u,-f];function r([u,f]){return[u.toFixed(2),f.toFixed(2)].join(",")}function a(u,f){return u.map(h=>h*f)}let o="";for(let u of this.blocks){let f=u.edge.map(s),h=u.layer===0?[.83,.83]:u.layer===1?[.972,.954]:u.layer===2?[.997,1.007]:[1.023,1.085],m=f.map((x,d)=>a(x,h[+(d>=2)])),v=n===u.id;if(o+='<polygon data-block="'+u.id+'" points="'+m.map(r).join(" ")+'" fill="'+(v?"#ffda76":e?"#e0f1fb":i[u.layer])+'" stroke="'+(e?"#30455b":"#0c253b")+'" stroke-width="'+(e?1.7:1.13)+'"><title>'+zr[u.zone]+" \xB7 "+Cn(u.id)+" \u533A</title></polygon>",!e){let[x,d]=m.reduce(([_,b],y)=>[_+y[0]*.25,b+y[1]*.25],[0,0]);if(u.layer===1&&u.zone%2===1)continue;let p=+u.layer==1?4.02:4.65;o+='<text x="'+x+'" y="'+(d+p*.345)+'" fill="'+(v?"#122438":"#0a2034")+'" text-anchor="middle" font-size="'+p+'" font-weight="700">'+Cn(u.id)+"</text>"}}let c="";if(n&&this.parts.has(n)){let u=this.parts.get(n).edge.map(s),[f,h]=u.reduce(([m,v],x)=>[m+x[0]*.25,v+x[1]*.25],[0,0]);e&&(c='<circle r="13" cx="'+f+'" cy="'+h+'" fill="#ffdc6c" stroke="#07182f" stroke-width="4"/>')}let l=e?'transform="rotate(90)"':"";return'<svg role="img" aria-label="\u4E3B\u573A\u5206\u533A\u5E73\u9762\u56FE" viewBox="'+(e?"-140 -105 280 210":"-136 -146 272 292")+'" xmlns="http://www.w3.org/2000/svg" style="font-family:Num,sans-serif"><g '+l+">"+o+'<rect x="-31" y="-47" width="62" height="94" rx="2" fill="#51826b" stroke="#e1efe9" stroke-width="1.5"/><g fill="none" stroke="#e1efe9" stroke-width="1.16"><path d="M-31 0H31M-18 -47V-32H18V-47M-18 47V32H18V47M-7 -47V-42H7V-47M-7 47V42H7V47"/><circle r="8.4"/></g>'+c+"</g>"+(e?"":'<g font-size="8" fill="#d8ecfc" font-family="system-ui,sans-serif" text-anchor="middle"><text y="-135">\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u5317</text><text y="141">\u5357\u770B\u53F0</text><text transform="translate(-117 0) rotate(-90)">\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u897F</text><text transform="translate(117 0) rotate(90)">\u4E1C\u770B\u53F0</text></g>')+"</svg>"}function mh(n){return V1.bind(n)}var gl=n=>n.flags&8?"\u8F6E\u6905\u4F4D":n.flags&16?"\u966A\u540C\u5EA7":"\u5EA7",ml=(n,e,t)=>Math.max(e,Math.min(t,n));function G1(n,e){let t=[...n.rows.values()],i=t.flat(),s=i[Math.floor(i.length/2)].a,r=Math.cos(s),a=Math.sin(s),o=d=>(d.z*a-d.x*r)/.509,c=i.map(o),l=Math.min(...c),f=Math.max(...c)-l+5,h=t.length+4,m=1/Math.max(1,Math.round(t.length/10)),v=d=>o(d)-l+2.5,x="";for(let d=0;d<t.length;d++){let p=t[d],_=3+d,b=p[0].row;(Number.isInteger(d*m)||e.row===b)&&(x+='<text x="1.1" y="'+(_+.3)+'" text-anchor="middle" fill="'+(e.row===b?"#ffd970":"#a3c6db")+'" font-size="1">'+b+"</text>");for(let y of p){let T=v(y).toFixed(2),M=y===e,g=!!(y.flags&8);M&&(x+='<circle id="seatDot" fill="none" stroke="#ffe598" stroke-width=".14" cx="'+T+'" cy="'+_+'" r=".61"/>');let w=M?"#ffd35c":g?"#41efcb":y.flags&16?"#ffe3ac":(y.flags&3)==1?"#deeffe":"#7db7de";x+='<circle data-place="'+y.index+'" cx="'+T+'" cy="'+_+'" r="'+(g||M?.435:.372)+'" fill="'+w+'"><title>'+b+" \u6392 \xB7 "+y.no+" "+gl(y)+"</title></circle>"}}return'<svg viewBox="0 0 '+f+" "+h+'" role="img" aria-label="\u6309\u5B9E\u9645\u4F4D\u7F6E\u6392\u5217\u7684\u533A\u5185\u5EA7\u4F4D" style="font-family:Num,sans-serif"><text x="'+f/2+'" y="1.4" text-anchor="middle" fill="#cedfea" font-size="1.17" font-family="system-ui">\u2191\u3000\u7403 \u573A\u3000\u2191</text>'+x+"</svg>"}function H1(n,e){let[t,i,s]=n.wheelchair,a=n.rows.get(t).filter(o=>o.flags&24).map(o=>'<button class="'+(e===o?"active":"")+'" data-bay="'+o.no+'" aria-pressed="'+(e===o)+'" aria-label="'+o.no+" \u53F7"+gl(o)+'">'+(o.flags&8?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="4" r="2"/><path d="M9 7L10 13H17L20 20H22M10 10H15M6 10A6 6 0 1 0 15 16"/></svg>':"")+o.no+"</button>").join("");return'<div class="bayMap"><div class="bayHead"><span>\u8F6E\u6905\u4F4D\u4E0E\u76F8\u90BB\u966A\u540C\u5EA7</span><span>'+s+' \u7EC4</span></div><div class="bayGrid">'+a+'</div><div class="bayQuick"><span>\u5317\u770B\u53F0\u65B0\u589E\u5E73\u53F0</span>'+[233,240].map(o=>'<button data-bsection="'+o+'" class="'+(n.id===o?"active":"")+'">'+o+" \u533A</button>").join("")+"</div></div>"}function W1(n,e,t){let i=e.querySelector("#mapPlan");if(!i)return;let s=i.querySelector("svg"),r=s.viewBox.baseVal,a={x:r.x,y:r.y,w:r.width,h:r.height},o=n.viewport||{x:r.x+r.width/2,y:r.y+r.height/2,z:1};n.viewport=o;function c(){let x=a.w/o.z,d=a.h/o.z;o.x=ml(o.x,a.x+x/2,a.x+a.w-x/2),o.y=ml(o.y,a.y+d/2,a.y+a.h-d/2),s.setAttribute("viewBox",[o.x-x/2,o.y-d/2,x,d].join(" ")),i.classList.toggle("zoomed",o.z>1)}c();let l=(x,d)=>new DOMPoint(x,d).matrixTransform(s.getScreenCTM().inverse()),u=(x,d=o)=>{let p=ml(o.z*x,1,n.mode===1?8:4.8),_=1-o.z/p;o.x+=(d.x-o.x)*_,o.y+=(d.y-o.y)*_,o.z=p,c()};i.querySelector('[data-zoom="1"]').onclick=()=>{let d=s.querySelector(n.mode===1?"#seatDot":'[data-block="'+n.id+'"]')?.getBBox();u(1.76,d&&o.z===1?{x:d.x+d.width/2,y:d.y+d.height/2}:o)},i.querySelector('[data-zoom="-1"]').onclick=()=>u(1/1.76),s.addEventListener("wheel",x=>{x.preventDefault(),u(Math.exp(ml(-x.deltaY*.003,-.53,.53)),l(x.clientX,x.clientY))},{passive:!1});let f,h=!1,m=new Map;function v(){let[x,d]=m.values();return{x:(x.x+d.x)/2,y:(x.y+d.y)/2,d:Math.max(1,Math.hypot(x.x-d.x,x.y-d.y))}}s.onpointerdown=x=>{x.button===0&&(s.setPointerCapture(x.pointerId),f={x:x.clientX,y:x.clientY,target:x.target},h=m.size>0,m.set(x.pointerId,f))},s.onpointermove=x=>{let d=m.get(x.pointerId);if(!d||!h&&Math.hypot(f.x-x.clientX,f.y-x.clientY)<4)return;h=!0;let p=m.size===2?v():d,_={x:x.clientX,y:x.clientY};m.set(x.pointerId,_);let b=m.size===2?v():_,y=l(p.x,p.y),T=l(b.x,b.y);b.d&&u(b.d/p.d,y),o.x+=y.x-T.x,o.y+=y.y-T.y,c()},s.onpointercancel=x=>{h=!0,m.delete(x.pointerId)},s.onpointerup=x=>{if(!m.delete(x.pointerId)||h||m.size)return;let d=f.target.closest("[data-block]");if(d){n.setBlock(+d.dataset.block),n.mode=1,t();return}if(n.mode===1){let p=l(x.clientX,x.clientY),_,b=.71;for(let y of s.querySelectorAll("[data-place]")){let T=(y.cx.baseVal.value-p.x)**2+(y.cy.baseVal.value-p.y)**2;T<b&&(_=y,b=T)}if(_){let y=n.data.locations[+_.dataset.place];n.row=y.row,n.place=y.no,t()}}}}var vl=class{constructor(e,t){this.data=e,this.show=mh(e),this.onSelect=t,this.id=126,this.row=4,this.place=12,this.mode=0}setBlock(e){this.id=e,this.row=-1,this.place=-1,this.viewport=null}draw(e){e&&(this.id=e.id,this.row=e.row,this.place=e.no,this.viewport=null,this.mode===2&&!(e.flags&24)&&(this.mode=1));let t=this.mode===2;t&&!this.data.parts.get(this.id).wheelchair&&this.setBlock(233);let i=this.data.parts.get(this.id),s=t?[i.wheelchair[0]]:[...i.rows.keys()];s.includes(this.row)||(this.row=s[Math.floor(s.length*.5)]);let r=i.rows.get(this.row).filter(v=>!t||v.flags&24),a=this.selected=r.find(v=>v.no===this.place)||r[t?0:Math.floor(r.length*.5)];this.place=a.no;let o=document.getElementById("panelBody"),c=(v,x,d,p,_=!1)=>"<label>"+v+'<select id="'+x+'">'+d.map(b=>'<option value="'+b+'" '+(b===p?"selected":"")+">"+(_?Cn(b):b)+"</option>").join("")+"</select></label>",l='<div class="switcher mapMode">'+["\u5168\u573A\u5206\u533A","\u533A\u5185\u9009\u5EA7","\u65E0\u969C\u788D"].map((v,x)=>'<button class="'+(this.mode===x?"active":"")+'" data-mmode="'+x+'" aria-pressed="'+(this.mode===x)+'">'+v+"</button>").join("")+"</div>",u=t?H1(i,a):'<div id="mapPlan">'+(this.mode===1?G1(i,a):this.show(i.id))+'<div class="mapMagnify"><button data-zoom="1" aria-label="\u653E\u5927\u5EA7\u4F4D\u56FE">+</button><button data-zoom="-1" aria-label="\u7F29\u5C0F\u5EA7\u4F4D\u56FE">\u2212</button></div></div>',f=[...this.data.parts.keys()].filter(v=>!t||this.data.parts.get(v).wheelchair).sort((v,x)=>v-x),h=t?"\u5E73\u53F0\u4F4D\u7F6E\u53CA\u6392\u5EA7\u53F7\u4E3A\u6A21\u62DF\u503C\uFF0C\u4E0D\u80FD\u7528\u4E8E\u8D2D\u7968\u6216\u73B0\u573A\u5BFC\u822A\u3002":(this.mode===0?"\u70B9\u9009\u5206\u533A\u67E5\u770B\u6BCF\u4E2A\u5EA7\u4F4D\u3002":"\u70B9\u9009\u5EA7\u4F4D\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002")+"\u6392\u5EA7\u53F7\u4E3A\u6A21\u578B\u7F16\u53F7\u3002",m=o.scrollTop;o.innerHTML=l+u+'<div class="standhead"><strong>'+zr[i.zone]+"</strong><span>"+Yo[i.layer]+" \xB7 "+Cn(i.id)+' \u533A</span></div><div class="fields">'+c("\u533A\u57DF","chooseBlock",f,i.id,!0)+c("\u6392","chooseRow",s,this.row)+c(a.flags&24?gl(a):"\u5EA7","choosePlace",r.map(v=>v.no),this.place)+'</div><button class="primary" id="enterSeat">'+(a.flags&24?"\u4ECE\u8FD9\u4E2A"+gl(a)+"\u770B\u7403":"\u4ECE\u8FD9\u4E2A\u5EA7\u4F4D\u770B\u7403")+'</button><p class="small">'+h+"</p>",o.scrollTop=m,W1(this,o,()=>this.draw());for(let v of o.querySelectorAll("[data-mmode],[data-bay],[data-bsection]"))v.onclick=()=>{let{mmode:x,bay:d,bsection:p}=v.dataset;x!==void 0?(this.viewport=null,this.mode=+x,this.mode===2&&!(a.flags&24)&&(this.row=-1,this.place=-1)):d?this.place=+d:this.setBlock(+p),this.draw(),v.matches(":focus-visible")&&o.querySelector(".mapMode .active")?.focus({preventScroll:!0})};for(let[v,x]of[["chooseBlock","id"],["chooseRow","row"],["choosePlace","place"]]){let d=o.querySelector("#"+v);d.onchange=()=>{x==="id"?this.setBlock(+d.value):(this[x]=+d.value,this.viewport=null),this.draw(),o.querySelector("#"+v).focus({preventScroll:!0})}}o.querySelector("#enterSeat").onclick=()=>this.onSelect(this.selected)}};var Af=Si.lerp,q1=[["\u5C4B\u9876\u5F27\u7EBF","aerial",11,[-218,-185,138],[-98,-269,169],[0,2,15],[0,9,11],43,47],["\u87BA\u65CB\u5761\u9053","spiral",8,[135,-49,9.6],[134,-19,10.3],[102,-25,13.3],[88,-18,30],63,57],["\u7403\u5458\u901A\u9053","walkout",11,[-54.4,.05,1.63],[-38.3,.03,1.6],[-37,-.08,1.47],[-9,.02,4.18],61,67],["\u4E2D\u7EBF\u8349\u53F6","grass",8,[1.28,-.261,.061],[1.69,-.228,.078],[2.52,1.71,.172],[2.84,2.22,.254],46,55],["\u7403\u95E8\u540E\u65B9","goal",9,[-8.9,-54.5,1.1],[-4.8,-54.08,1.51],[-3.51,-49,1.53],[1.02,-44,3.41],58,64],["\u5357\u770B\u53F0","southdeck",9,[-4.1,-92.9,16.76],[-4.1,-92.9,16.76],[38,17,9.22],[-31,18,8.56],51,48],["\u7403\u573A\u4E2D\u5FC3","pitch",12,[2.41,-5.2,1.49],[-7.3,7.8,1.7],[37,-30,6.32],[29,27,12.88],66,60],["\u9876\u68DA\u6841\u67B6","cables",9,[54.7,-62.2,56],[61,-24.6,49.3],[14,-4.5,21.28],[31,8.34,19.6],58,61],["\u5317\u770B\u53F0\u5168\u666F","northbox",9,[-1.55,117,36.82],[1.49,117,36.82],[-3.1,-13,2.91],[2.91,3.64,1.32],47,38],["\u4E1C\u770B\u53F0","home",9,[-68,0,17.82],[-68,0,17.82],[0,0,11.3],[.01,0,6.7],43,59]],xl=class{constructor(e,t){this.nav=e,this.onChange=t,this.shots=q1,this.index=0,this.elapsed=0}start(){let e=this.nav;e.stop(),this.index=0,this.elapsed=0,e.w.roof||e.w.setRoof(!0),e.held=!1,e.seat=null,e.tour=!0,e.standing=!1,this.show(0)}show(e){this.index=(e+this.shots.length)%this.shots.length,this.elapsed=0;let t=this.nav,[i,s]=this.shots[this.index];t.mode="view",t.id=s,t.seat=null,t.tween=null,this.shot(),this.onChange(this.index,i),t.change(),t.draw()}shot(){let e=this.nav,[t,i,s,r,a,o,c,l,u]=this.shots[this.index],f=Math.min(1,this.elapsed/s),h=.31*f*f*(3-2*f)+.69*f,m=oi(r).lerp(oi(a),h),v=oi(o).lerp(oi(c),h),x=e.camera.aspect,d=x<1?Math.min(1.68,1/x):1;if(i==="aerial"){let _=Math.atan2(r[0],-r[1]),b=Math.atan2(a[0],-a[1]),y=Af(_,b,h),T=284*Math.max(1,1.01/x);m.x=Math.sin(y)*T,m.z=Math.cos(y)*T,m.y+=(T-284)*.49}let p=Af(l,u,h);if(i!=="aerial"&&(p=360/Math.PI*Math.atan(Math.tan(p*Math.PI/360)*d)),e.apply(e.aim({eye:m,target:v,fov:p})),!e.reduced){let _=1-Math.min(1,(s-this.elapsed)/.38)+(1-Math.min(1,this.elapsed/.38));document.getElementById("flash").style.opacity=this.index===0&&this.elapsed<.5?0:Math.min(1,_)}}update(e){!this.nav.tour||this.nav.held||(this.elapsed+=e,this.elapsed>=this.shots[this.index][2]?this.show(this.index+1):this.shot())}stop(e=!0){let t=this.nav;t.tour=!1,t.held=!1,document.getElementById("flash").style.opacity=0,e?t.go(t.id):(t.change(),t.draw())}};var Re=n=>document.getElementById(n),X1=n=>document.querySelector(n),gh=n=>[...document.querySelectorAll(n)],Ei=Si.clamp,Ht=(n,e=2600)=>{Re("notice").textContent=n,Re("notice").classList.add("on"),clearTimeout(Ht.timer),Ht.timer=setTimeout(()=>Re("notice").classList.remove("on"),e)},Hr=n=>{Re("loadbar").style.transform="scaleX("+Math.max(.03,n)+")",Re("loadText").textContent=n<.39?"\u6B63\u5728\u8F7D\u5165\u7403\u573A":n<.64?"\u6B63\u5728\u642D\u5EFA\u770B\u53F0":n<.91?"\u6B63\u5728\u94FA\u8BBE\u8349\u76AE\u548C\u6750\u8D28":"\u6B63\u5728\u70B9\u4EAE\u7403\u573A"},Qi=()=>{Re("seatHover").hidden=!0,Re("screen").classList.remove("seat")},Y1=async n=>{try{return await navigator.clipboard.writeText(n),!0}catch{let e=document.createElement("textarea");e.value=n,e.style.cssText="position:fixed;left:-10000px;opacity:.01",document.body.append(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return e.remove(),t}},yl=n=>Cn(n.id)+" \u533A \xB7 "+n.row+" \u6392 \xB7 "+n.no+(n.flags&8?" \u53F7\u8F6E\u6905\u4F4D":n.flags&16?" \u53F7\u966A\u540C\u5EA7":" \u5EA7"),Ys=()=>Re("tips").classList.add("faded"),zi=(n,e,t)=>'<button data-act="'+n+'">'+(t?$i(t):"")+e+"</button>",Z1='<p>\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002\u6307\u5411\u60F3\u770B\u7684\u4F4D\u7F6E\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u7528\u53CC\u6307\u634F\u5408\u3001\u5F20\u5F00\u653E\u5927\u7F29\u5C0F\u3002\u70B9\u4E00\u628A\u5EA7\u6905\u5C31\u80FD\u5165\u5EA7\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5F00\u300C\u9009\u5EA7\u300D\u4ECE\u5206\u533A\u56FE\u8FDB\u5165\u3002</p><p>\u300C\u6C89\u6D78\u770B\u53F0\u300D\u4F1A\u6536\u8D77\u754C\u9762\uFF0C\u4FDD\u7559\u6362\u5EA7\u548C\u7AD9\u7ACB\u6309\u94AE\u3002\u9E1F\u77B0\u65F6\u53EF\u8F6C\u52A8\u7403\u573A\uFF0C\u53F3\u952E\u62D6\u52A8\u6216\u53CC\u6307\u5E73\u79FB\uFF0C\u9690\u85CF\u5C4B\u9876\u540E\u53EF\u76F4\u63A5\u70B9\u9009\u770B\u53F0\u3002</p><details><summary>\u952E\u76D8\u63A7\u5236</summary><ul><li>\u65B9\u5411\u952E\u73AF\u987E\uFF0C\u6309 \uFF0B \u6216 \uFF0D \u7F29\u653E</li><li>\u5165\u5EA7\u540E\u7528 A / D \u5DE6\u53F3\u6362\u5EA7\uFF0CW / S \u524D\u540E\u6362\u6392\uFF0C\u7A7A\u683C\u7AD9\u7ACB\u6216\u5750\u4E0B</li><li>R \u56DE\u6B63\uFF0CH \u9690\u85CF\u754C\u9762\uFF0CF \u5168\u5C4F\uFF0CEsc \u8FD4\u56DE</li><li>\u6309 1\u30012\u30013 \u5207\u6362\u65E5\u5149\u3001\u9EC4\u660F\u548C\u591C\u573A\uFF0C4 \u662F\u6668\u5149\uFF0C5 \u662F\u9634\u5929\uFF0C6 \u662F\u4E91\u9699\u5149</li></ul></details><details><summary>\u65E5\u7167\u65F6\u95F4</summary><p>\u300C\u4E91\u9699\u5149\u300D\u6309 9 \u6708 20 \u65E5\u66FC\u5F7B\u65AF\u7279\u4E0A\u5348 11 \u70B9 45 \u5206\u7684\u592A\u9633\u89D2\u5EA6\u8BBE\u7F6E\u3002\u4E91\u5F71\u4E0E\u6F2B\u5C04\u5F3A\u5EA6\u4E3A\u6A21\u62DF\uFF0C\u753B\u9762\u8BBE\u7F6E\u53EF\u6682\u505C\u6D41\u52A8\u3002\u8FD9\u4E2A\u6A21\u5F0F\u4F7F\u7528<a href="https://polyhaven.com/a/farm_field_puresky" target="_blank" rel="noopener">\u771F\u5B9E\u5168\u666F\u5929\u7A7A</a>\u3002</p><p>\u70B9\u51FB\u9876\u90E8\u65F6\u949F\u6216\u6309 G\uFF0C\u9009\u62E9\u8D5B\u5B63\u5185\u7684\u65E5\u671F\u5E76\u62D6\u52A8\u65F6\u95F4\u6761\u3002\u64AD\u653E\u952E\u53EF\u6F14\u793A\u4E00\u65E5\u7684\u9634\u5F71\u53D8\u5316\uFF0C\u6536\u8D77\u540E\u4FDD\u7559\u5F53\u524D\u5149\u7167\u3002\u5207\u6362\u5176\u4ED6\u5149\u7167\u5373\u53EF\u9000\u51FA\u3002</p><p>\u65F6\u95F4\u91C7\u7528\u66FC\u5F7B\u65AF\u7279\u5F53\u5730\u65F6\u95F4\u3002\u592A\u9633\u65B9\u4F4D\u7531\u573A\u5730\u5750\u6807\u548C <a target="_blank" rel="noopener" href="https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF">\u592A\u9633\u4F4D\u7F6E\u516C\u5F0F</a>\u4F30\u7B97\uFF0C\u5C4B\u9876\u548C\u534A\u900F\u660E\u677F\u7684\u9634\u5F71\u968F\u89D2\u5EA6\u53D8\u5316\u3002\u5929\u7A7A\u4E3A\u6A21\u62DF\u6674\u5929\uFF0C\u4E0D\u663E\u793A\u5386\u53F2\u5929\u6C14\u3002</p></details><details><summary>\u8349\u576A\u4E0E\u6D12\u6C34</summary><p>\u5728\u300C\u673A\u4F4D\u300D\u4E2D\u9009\u62E9\u300C\u8D5B\u524D\u6D12\u6C34\u300D\u4E0B\u7684\u89C6\u89D2\uFF0C\u6216\u6253\u5F00\u753B\u9762\u8BBE\u7F6E\uFF0C\u5728\u300C\u8349\u576A\u300D\u91CC\u5207\u6362\u5E72\u71E5\u3001\u6D12\u6C34\u548C\u6E7F\u6DA6\u3002\u6D12\u6C34\u65F6\u53EF\u5355\u72EC\u5207\u6362\u5206\u533A\u3001\u5B9A\u683C\u6C34\u6EF4\u3002\u56DE\u5230\u300C\u5E72\u71E5\u300D\u4F1A\u6536\u8D77\u55B7\u5934\u3002\u5206\u4EAB\u89C6\u89D2\u65F6\u4F1A\u8BB0\u4F4F\u5206\u533A\u548C\u6C34\u5F27\u65B9\u5411\u3002</p><p>\u4FF1\u4E50\u90E8<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/f23hdo4c/2021-mancity-annual-report.pdf#page=83">\u5E74\u62A5</a>\u8BB0\u8F7D\u4E86 2021 \u5E74\u66F4\u65B0\u704C\u6E89\u7CFB\u7EDF\u7684\u5DE5\u7A0B\u3002\u6A21\u578B\u91C7\u7528 16 \u4E2A\u8FB9\u7F18\u55B7\u5934\u4E0E 8 \u4E2A\u573A\u5185\u55B7\u5934\uFF0C\u6309\u56DB\u7EC4\u8F6E\u6362\u5C55\u793A\u3002\u5E03\u7F6E\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.pitchcare.com/blogs/news/man-city-benefits-from-upgraded-irrigation-system-thanks-to-investment-in-toro">\u65E9\u671F\u573A\u5730\u62A5\u9053</a>\u548C<a target="_blank" rel="noopener" href="https://media.toro.com/CatalogDocuments/Product%20Literature/835_55_ss.pdf">\u540C\u7C7B\u8BBE\u5907\u53C2\u6570</a>\u4F30\u7B97\uFF0C\u73B0\u5F79\u55B7\u5934\u578B\u53F7\u3001\u6570\u91CF\u548C\u7CBE\u786E\u4F4D\u7F6E\u5C1A\u672A\u6838\u5B9E\u3002</p></details><details><summary>\u5BFB\u627E\u673A\u4F4D</summary><p>\u70B9\u51FB\u201C\u673A\u4F4D\u201D\uFF0C\u6216\u6309 / \u6253\u5F00\u641C\u7D22\u3002\u8F93\u5165 316 \u53EF\u627E\u5230\u5357\u770B\u53F0\u4E0A\u5C42\u901A\u9053\uFF0C\u8F93\u5165\u201C\u706F\u73E0\u201D\u80FD\u76F4\u8FBE\u573A\u8FB9\u53D1\u5149\u6A21\u7EC4\u3002\u7F29\u7565\u56FE\u6765\u81EA\u6A21\u578B\uFF0C\u90E8\u5206\u793A\u4F8B\u91C7\u7528\u4E0D\u540C\u65F6\u95F4\u7684\u5149\u7EBF\u3002</p></details><details><summary>\u573A\u8FB9 LED \u4E0E\u8F6E\u64AD</summary><p>\u897F\u770B\u53F0\u8F6C\u64AD\u89C6\u7EBF\u53EF\u770B\u5230\u53CC\u6392\u5927\u5C4F\u62FC\u63A5\u3002\u573A\u8FB9\u673A\u4F4D\u4E0B\u65B9\u6709\u64AD\u653E\u6761\uFF0C\u53EF\u4EE5\u6682\u505C\u3001\u62D6\u52A8\u3001\u4E0A\u4E00\u7EC4\u6216\u4E0B\u4E00\u7EC4\uFF0C\u70B9\u54C1\u724C\u540D\u53EF\u6253\u5F00\u53C2\u8003\u8D44\u6599\u3002\u4E5F\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u6682\u505C\u3001\u5207\u6362\u5E7F\u544A\u6216\u5355\u72EC\u67E5\u770B\u4E24\u6392\u5C4F\u5E55\u3002\u4E1C\u4FA7\u697C\u68AF\u7ACB\u9762\u548C\u770B\u53F0\u73AF\u5E26\u4E5F\u4F1A\u8054\u52A8\u3002\u89D2\u90E8\u5927\u5C4F\u8F6E\u64AD\u672C\u6A21\u578B\u7684\u56DB\u8DEF\u865A\u62DF\u673A\u4F4D\uFF0C\u753B\u9762\u8BBE\u7F6E\u91CC\u53EF\u4EE5\u5355\u72EC\u5173\u95ED\u3002</p><p>\u300C\u5C4F\u5E55\u8054\u8C03\u300D\u53C2\u8003<a target="_blank" rel="noopener" href="https://unilumin.de/manchester-city.html">\u8BBE\u5907\u5546\u7684\u9879\u76EE\u7167\u7247</a>\u3002\u300C\u8349\u9762\u53CD\u5149\u300D\u5C55\u793A\u96E8\u540E\u8349\u53F6\u968F\u5E7F\u544A\u4EAE\u5EA6\u548C\u989C\u8272\u53D8\u5316\u7684\u6548\u679C\u3002\u4E24\u4E2A\u955C\u5934\u9ED8\u8BA4\u5FAA\u73AF\u5F53\u524D\u7247\u6BB5\uFF0C\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u89E3\u9664\u5FAA\u73AF\u3002</p><p>\u6807\u51C6\u5C4F\u91C7\u7528 <a href="https://www.unilumin.de/usport-x" target="_blank" rel="noopener">Usport X 6</a> \u7684 6.25 \u6BEB\u7C73\u70B9\u8DDD\uFF0C\u5355\u4E2A\u7BB1\u4F53\u4E3A 1.6 \xD7 0.9 \u7C73\u3002\u53CC\u6392\u5C4F\u9762\u79EF\u7EA6 496 \u5E73\u65B9\u7C73\u3002<a href="https://www.coliseum-online.com/unilumin-led-work-does-the-talking/" target="_blank" rel="noopener">20 \u5BF9\u6D3B\u52A8\u95E8</a>\u7684\u6570\u91CF\u6765\u81EA\u5382\u5546\u91C7\u8BBF\uFF0C\u4F4D\u7F6E\u3001\u7BB1\u4F53\u603B\u6570\u3001\u4E94\u91D1\u548C\u90E8\u5206\u80CC\u677F\u7ED3\u6784\u4E3A\u4F30\u7B97\u3002</p><p>\u5728 <strong>\u82F1\u8D85</strong> \u4E2D\u53EF\u770B<a href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-pl-20-sep-63925501" target="_blank" rel="noopener">\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170\u7684\u8D5B\u524D\u3001\u70ED\u8EAB\u3001\u6BD4\u8D5B\u548C\u8FDB\u7403\u753B\u9762</a>\u3002\u8F6E\u64AD\u653E\u5230\u6BD4\u8D5B\u65F6\u4F1A\u6536\u8D77\u4E34\u65F6\u7403\u95E8\u548C\u7EF3\u680F\u3002\u897F\u5317\u89D2\u901A\u9053\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/rproprrk/etihad.png">\u8D5B\u524D\u7167\u7247</a>\u4FDD\u7559\u4E00\u6BB5\u5F00\u53E3\uFF0C\u4FA7\u9762\u53EF\u770B\u5230\u4E09\u5757\u5370\u5237\u724C\u3002\u955C\u5934\u5217\u8868\u91CC\u7684\u7279\u5199\u4F1A\u9ED8\u8BA4\u5FAA\u73AF\u6240\u5728\u7247\u6BB5\u3002</p><p>\u6839\u636E <a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-bournemouth-match-gallery-pl-23-aug-63923072">\u4F2F\u6069\u8305\u65AF\u6BD4\u8D5B\u76F8\u518C</a>\u3001<a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-6-dec-63900622">\u6851\u5FB7\u5170\u6BD4\u8D5B\u76F8\u518C</a>\u3001\u4FF1\u4E50\u90E8\u7684 LED \u516C\u544A\u53CA\u5408\u4F5C\u65B9\u540D\u5F55\u91CD\u5236\u3002\u6BCF\u573A\u7684\u6295\u653E\u54C1\u724C\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u52A8\u6001\u56FE\u5F62\u5747\u4F1A\u53D8\u5316\u3002\u672C\u7248\u4E3A\u72EC\u7ACB\u6A21\u62DF\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u6BD4\u8D5B\u5F55\u50CF\u3002</p><p>\u76F8\u518C\u4E2D\u80FD\u770B\u5230 Etihad\u3001Joie\u3001Revolut \u548C Asahi \u7684\u573A\u8FB9\u6807\u8BC6\u3002\u54C1\u724C\u9009\u62E9\u6846\u4E0B\u65B9\u53EF\u67E5\u770B\u5BF9\u5E94\u53C2\u8003\u8D44\u6599\u3002\u52A8\u6001\u6548\u679C\u3001\u65F6\u957F\u3001\u90E8\u5206\u7248\u9762\u53CA\u672A\u786E\u8BA4\u7684\u54C1\u724C\u7EC4\u5408\u4E3A\u6A21\u62DF\u7F16\u6392\u3002</p><p>\u300C\u6B27\u51A0\u300D\u4EE5 <a href="https://www.mancity.com/news/mens/city-v-aek-athens-match-gallery-ucl-20-oct-63928096" target="_blank" rel="noopener">2026 \u5E74\u66FC\u57CE\u5BF9\u9635\u96C5\u5178 AEK</a> \u4E3A\u53C2\u8003\u3002\u8D5B\u524D\u84DD\u8272\u73AF\u5C4F\u548C\u9ED1\u5E95\u5F69\u6761\u6765\u81EA\u4FF1\u4E50\u90E8\u76F8\u518C\u3002\u573A\u8FB9\u7EC4\u5408\u6839\u636E <a href="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf" target="_blank" rel="noopener">\u6B27\u8DB3\u8054\u5B98\u65B9\u540D\u5355\u9875</a> \u7684 9 \u4E2A\u5408\u4F5C\u54C1\u724C\u6A21\u62DF\u3002\u89D2\u5C4F\u4F1A\u5728\u5BF9\u9635\u56FE\u4E0E\u6A21\u578B\u5185\u7684\u673A\u4F4D\u4E4B\u95F4\u5207\u6362\u3002</p><p>\u9009\u62E9\u300C\u5355\u6761\u5FAA\u73AF\u300D\u53EF\u4FDD\u7559\u6EDA\u52A8\u5E76\u53CD\u590D\u67E5\u770B\u67D0\u4E2A\u54C1\u724C\uFF0C\u5173\u95ED\u300C\u52A8\u6001\u5E7F\u544A\u5C4F\u300D\u53EF\u4EE5\u5B9A\u683C\u3002\u70B9\u51FB\u300C\u5E74\u62A5\u573A\u666F\u300D\u4F1A\u5207\u5230\u591C\u573A\uFF0C\u5728 2026/27 \u770B\u53F0\u4E0A\u91CD\u73B0 2024/25 \u5E74\u62A5\u7B2C 31 \u9875\u7684 QNET \u53CC\u6392\u5C4F\u3001Midea \u73AF\u5C4F\u4E0E\u6280\u672F\u533A\u5730\u9762\u6807\u8BC6\u3002\u9000\u51FA\u540E\u7EE7\u7EED\u5E38\u89C4\u8F6E\u64AD\u3002</p></details><details><summary>\u6A21\u578B\u8BF4\u660E</summary><p>\u72EC\u7ACB\u5236\u4F5C\u7684\u7403\u8FF7\u4E09\u7EF4\u5BFC\u89C8\uFF0C\u53C2\u7167 2026/27 \u8D5B\u5B63\u7684\u7403\u573A\u5E03\u5C40\u3002\u6A21\u578B\u6309\u82F1\u8D85\u516C\u5E03\u7684 61,038 \u4E2A\u89C2\u8D5B\u4F4D\u7F6E\u642D\u5EFA\uFF0C\u542B\u6A21\u62DF\u8F6E\u6905\u4F4D\u548C\u966A\u540C\u5EA7\u3002\u65E0\u969C\u788D\u5165\u53E3\u53EF\u5207\u6362\u81F3 233 \u533A\u3001240 \u533A\u7B49\u5E73\u53F0\u3002\u90E8\u5206\u7ED3\u6784\u3001\u5EA7\u4F4D\u5206\u5E03\u548C\u6750\u8D28\u6839\u636E\u516C\u5F00\u8D44\u6599\u4F30\u7B97\u3002\u5206\u533A\u53EF\u7528\u4E8E\u6BD4\u8F83\u89C6\u7EBF\uFF0C\u5177\u4F53\u8D2D\u7968\u8BF7\u4EE5\u4FF1\u4E50\u90E8\u4E3A\u51C6\u3002</p><p>\u5728\u300C\u5BF9\u9762\u770B\u53F0\u7279\u5199\u300D\u91CC\uFF0C\u4ECE\u897F\u770B\u53F0\u653E\u5927\u5230 6 \u533A 15 \u6392 13 \u53F7\u3002\u7EE7\u7EED\u62C9\u8FD1\uFF0C\u89C6\u573A\u6700\u5C0F\u4E3A 1.5\xB0\u3002\u70B9\u753B\u9762\u4E2D\u7684\u6905\u5B50\u5C31\u80FD\u4ECE\u90A3\u91CC\u770B\u7403\u3002</p><p>\u5728\u56DB\u4E2A\u5EA7\u6905\u7279\u5199\u673A\u4F4D\uFF0C\u53F3\u4E0B\u89D2\u53EF\u4EE5\u653E\u4E0B\u548C\u6536\u8D77\u5EA7\u57AB\u3002\u300C\u5317\u770B\u53F0\u8F6F\u5305\u5EA7\u300D\u53C2\u8003 <a target="_blank" rel="noopener" href="https://www.mancity.com/hospitality/cross-bar">Cross Bar</a> \u670D\u52A1\u8BF4\u660E\u548C\u770B\u53F0\u56FE\u4E2D\u7684\u659C\u7EBF\u533A\u57DF\u3002\u8F6F\u5305\u6750\u8D28\u3001\u961F\u5FBD\u7EC6\u8282\u548C\u6392\u53F7\u4E3A\u6A21\u62DF\u3002\u5305\u53A2\u5EA7\u6905\u9020\u578B\u53C2\u8003 <a href="https://evertaut.co.uk/case-studies-details/manchester-city-football-club/" rel="noopener" target="_blank">\u66FC\u57CE\u9AD8\u80CC\u5EA7\u6905\u6848\u4F8B</a>\uFF0C\u5177\u4F53\u6392\u5E03\u4E3A\u4F30\u7B97\u3002</p><p>\u4E09\u7EF4\u8349\u53F6\u4F1A\u968F\u89C6\u8DDD\u5206\u5C42\u52A0\u8F7D\uFF0C\u8FDC\u5904\u7528\u8349\u76AE\u6750\u8D28\u4FDD\u7559\u4FEE\u526A\u6761\u7EB9\u3002\u5149\u7EBF\u4E3A\u6A21\u62DF\u6548\u679C\u3002\u5207\u6362\u81F3\u9AD8\u6E05\u6A21\u5F0F\u53EF\u4EE5\u52A0\u8F7D\u9AD8\u5206\u8FA8\u7387\u7EC6\u8282\u3002</p></details><details><summary>\u8D44\u6599\u6765\u6E90\u4E0E\u7F72\u540D</summary><ul>'+[["\u900F\u5149\u5C4B\u9762\u4E0E\u767E\u53F6\u7CFB\u7EDF","https://www.arielplastics.com/~/media/Files/Daylight-Systems-Document-Library/Marketing-Documents/Stadia---Technical-Guide.pdf#page=12"],["\u5357\u770B\u53F0\u6B63\u9762\u4E0E\u5E7F\u544A","https://www.mancity.com/news/mens/city-v-coventry-match-gallery-pl-5-sep-63924208"],["\u9AD8\u7A97\u4E0E\u652F\u627F\u7ED3\u6784","https://www.usmodernist.org/AJUK/AJUK-2002-05-16.PDF#page=31"],["\u6B27\u8DB3\u8054\u573A\u8FB9\u5C4F\u6807\u51C6","https://documents.uefa.com/r/Regulations-of-the-UEFA-Champions-League-2026/27/Article-74-Pitch-perimeter-advertising-boards-requirements-Online"],["\u82F1\u8D85\u573A\u9986\u5BB9\u91CF","https://www.premierleague.com/en/news/4725666"],["\u65E0\u969C\u788D\u89C2\u8D5B\u6307\u5357","https://www.mancity.com/meta/media/qjpefmyj/etihad-access-statement-2627.pdf#page=21"],["\u5C4F\u5E55\u8BBE\u5907","https://www.unilumin.com/news/company-news/unilumin-joins-manchester-citys-asia-pre-season-tour-led-solutions-light-up-hong-kongs-kai-tak-sports-park.html"],["\u66FC\u57CE\u5B98\u65B9\u770B\u53F0\u56FE","https://www.mancity.com/meta/media/yevl4oh1/new-desktop-gold-price-map-2627.pdf"],["\u5317\u770B\u53F0\u7167\u7247","https://www.mancity.com/news/mens/north-stand-expansion-test-event-pass-man-city-63914903"],["\u573A\u8FB9\u53CC\u6392\u5C4F","https://www.mancity.com/news/club/manchester-city-has-today-announced-the-renewal-of-its-global-partnership-with-unilumin-63799261"],["\u4E1C\u770B\u53F0\u53F0\u9636\u5C4F","https://www.mancity.com/news/club/stair-media-partnership-man-city-63863540"],["\u66FC\u57CE\u5408\u4F5C\u540D\u5355","https://www.mancity.com/club/partners"],["\u4FF1\u4E50\u90E8\u5E74\u62A5","https://www.mancity.com/meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=61"],["\u66FC\u57CE\u5B98\u65B9\u961F\u5FBD","https://www.mancity.com/dist/images/logos/crest.svg"],["Arup \u7403\u573A\u7ED3\u6784\u8D44\u6599","https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2003-issue-1.pdf#page=27"],["Populous \u5317\u770B\u53F0\u6269\u5EFA","https://populous.com/showcases/etihad-stadium-expansion"],["\u73AF\u5883\u7F72\u6FC0\u5149\u96F7\u8FBE\u8D44\u6599","https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme-licence-info"],["Poly Haven \u5929\u7A7A\u548C\u6750\u8D28 \xB7 CC0","https://polyhaven.com/"],["ambientCG \u8349\u76AE\u5FAE\u8868\u9762 \xB7 CC0","https://ambientcg.com/view?id=Grass001"]].map(([n,e])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+e+'">'+n+"</a></li>").join("")+'</ul><p class="small">Contains Ordnance Survey data \xA9 Crown copyright and database right 2026.<br>\xA9 Environment Agency copyright and/or database right 2022. All rights reserved. <a target="_blank" rel="noopener" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a></p><p class="small">\u6807\u8BC6\u548C\u5546\u6807\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\u3002\u672C\u4F5C\u54C1\u672A\u83B7\u4FF1\u4E50\u90E8\u5B98\u65B9\u80CC\u4E66\u3002\u6A21\u578B\u4F7F\u7528 Blender \u548C Three.js \u5236\u4F5C\u3002</p></details><details><summary>\u6570\u636E\u4E0E\u5F00\u6E90\u8BB8\u53EF</summary><pre id="terms"></pre></details>',j1=["low","auto","high"],vh=["day","gold","night","dawn","cloud","breaks"],J1=["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"],$1=()=>new URLSearchParams(location.hash.slice(1)),xh=n=>Math.round(n*1e4)/1e4,Ef=(n,e)=>{n.classList.toggle("active",e),n.setAttribute("aria-pressed",String(e))},K1=()=>dn?"":["localhost","127.0.0.1","[::1]"].includes(location.hostname)?"https://fengyankai509-maker.github.io/etihad-stadium-3d/":location.href.split("#")[0].split("?")[0];async function Q1(){Vd();let n=Re("screen");Re("retry").onclick=()=>location.reload();let e=E=>{Re("loading").style.opacity="1",Re("loading").hidden=!1,Re("loadText").textContent=E,Re("retry").hidden=!1,Re("loading").querySelector(".rule").hidden=!0};if(n.addEventListener("webglcontextlost",E=>{E.preventDefault(),e("\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u5E76\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F\u3002")}),!n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})){e("\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge\uFF0C\u5E76\u6253\u5F00\u56FE\u5F62\u52A0\u901F\u3002");return}Hr(.13),await Fr();let t=.13,i=0,[s,r]=await Promise.all([zd(E=>{t=E,Hr(t+.25*i)}),pl(E=>{i=E,Hr(t+.25*i)})]);await Fr();let a=await Tf(n,s,Hr,r),o,c,l="",u=null,f=!0,h=!1,m=0,v=0,x=null,d=null,p=mh(s),_=new vl(s,E=>G(E)),b=Re("panel"),y=Re("panelBody"),T=new Set,M=new $o(a,I),g=(E=!1)=>{document.body.classList.toggle("clean",E||h),document.body.classList.toggle("seated",h),Re("seatBar").hidden=!h,Qi()},w=0,D=Jd(a,I,Ye,Oe);a.boards.onchange=(E,le)=>{D.sync();let P=Re("programme");P&&document.activeElement!==P&&(P.value=le),Re("evidence")&&(Re("evidence").innerHTML=Qc(a.boards));let Ne=Re("cue");Ne&&(Ne.style.backgroundColor=a.boards.entries[le].bg,Ne.textContent=String(le+1).padStart(2,"0"))};let R=!1;function L(){let E=s.spots[o.id]?.seat;return Array.isArray(E)&&!o.tour?s.lookup.get(E[0]*1e4+E[1]*100+E[2]):null}function U(){let E=o.seat?o.standing?null:o.seat:R?L():null;return E&&!(E.flags&8)?E.index:-1}function I(){f=!0,clearTimeout(w),m||(m=requestAnimationFrame(O))}function O(E){m=0;let le=Math.min(.095,Math.max(0,(E-(v||E))*.001));if(v=E,!!o){if(T.size&&!l){let P=+T.has("ArrowRight")-T.has("ArrowLeft"),Ne=+T.has("ArrowUp")-T.has("ArrowDown");(P||Ne)&&o.rotate(-P*le*330,Ne*le*320)}if(o.tour&&c&&c.update(le),(o.tween||f||o.tour&&!o.held)&&(o.update(E),D.dragging||a.boards.advance(E),D.tick(),a.water.advance(E),a.uniforms.clockTime.value=E*.001,a.movingSky&&a.timeOfDay==="breaks"?(a.skyLast&&(a.uniforms.skyClock.value+=Ei((E-a.skyLast)*.001,0,.236)),a.skyLast=E):a.skyLast=0,a.seating.pose(U(),Math.max(.012,le),o.reduced),a.inMotion=!!o.tween||a.seating.needsPose,a.draw(),f=!1),o.tween||o.tour&&!o.held||T.size||a.seating.needsPose)I();else{v=0;let P=a.camera.position,Ne=a.boards.active&&Math.abs(P.x)<95&&Math.abs(P.z)<128&&P.y<87,Ge=a.water.running&&Math.abs(P.x)<173&&Math.abs(P.z)<206&&P.y<186;if((Ne||Ge||a.timeOfDay==="breaks"&&a.movingSky)&&!document.hidden&&!o.held){let Fe=a.quality==="low"?12:a.compact?18:30;w=setTimeout(I,Math.max(2,1e3/Fe-(performance.now()-E)-7))}}}}function B(){if(!o)return;let E=o.seat,le=o.id,[P,Ne]=Os[le]||["\u4F0A\u8482\u54C8\u5FB7\u7403\u573A","\u81EA\u7531\u89C6\u89D2"],Ge=!!E,Fe=E?.id??{northbox:236,southdeck:115,upperWalk:316,upperExit:316,upperDoor:316,upperReturn:305,southUpper:316,southName:316,letterSide:316,southMark:318,home:126,topStep:305,louvres:326,lightSlot:305,cityMosaic:105,eastCloth:305,fanBanner:304,westCloth:328,detail:6,longLens:6,clubSeat:126,skySeat:136,skyRows:136,northLine:135,skylineRow:132,september:132,railGate:32,switchBox:32,runoff:32,bench:26,goal:16,walkout:26,corner:11}[le];if(E){let ne=s.parts.get(E.id);P=zr[ne.zone],Ne=yl(E),u=E,Re("seatLabel").textContent=yl(E)}Re("location").textContent=P,Re("locRow").textContent=Ne,Re("locTag").textContent=Ge?Yo[s.parts.get(E.id).layer]+" \xB7 "+(o.standing?"\u7AD9\u7ACB":"\u5C31\u5EA7"):o.tour?"\u7403\u573A\u5BFC\u89C8":"\u5F53\u524D\u89C6\u89D2",Re("miniMap").innerHTML=p(Fe,!0);for(let ne of gh("#nav button")){let vt=o.tour?"tour":o.mode==="orbit"?"aerial":Ge?"map":le==="home"?"home":"views";Ef(ne,(ne.dataset.act||ne.dataset.panel)===(l||vt))}M.sync(!!l||h||o.tour),D.show(o,!!l||M.shown||h);for(let ne of gh("[data-time]"))Ef(ne,ne.dataset.time===a.timeOfDay);Re("seatActions").hidden=!Ge||o.tour||!!l,Re("tourActions").hidden=!o.tour||!!l,Re("fold").hidden=!L()||!!l||Ge,Re("fold").querySelector("span").textContent=R?"\u6536\u8D77\u5EA7\u57AB":"\u653E\u4E0B\u5EA7\u57AB",Re("fold").setAttribute("aria-pressed",String(R)),Re("roof").hidden=o.mode!=="orbit"||o.tour||!!l,Re("roof").querySelector("span").textContent=a.roof?"\u9690\u85CF\u5C4B\u9876":"\u663E\u793A\u5C4B\u9876";for(let ne of gh('[data-act="stand"] span'))ne.textContent=o.standing?"\u5750\u4E0B":"\u7AD9\u7ACB";document.body.classList.toggle("viewing",o.tour),Kn(X1('[data-act="hold"]'),o.held?"play":"pause"),(Ge||o.tour||l)&&Ys(),Qi()}o=new Xo(a,B,I),c=new xl(o,(E,le)=>{Re("chapter").textContent=Cn(E+1,2)+"\u3000"+le});function Y(){l&&(b.querySelector(".viewTools")?.remove(),b.hidden=!0,Re("dimmer").hidden=!0,l="",y.replaceChildren(),d?.isConnected&&d.focus({preventScroll:!0}),d=null,B(),I())}function G(E,le=!1){Y(),o.stop(),o.sit(E,le)}function W(){h&&(h=!1,g(!1),B())}function z(E){R=!1,Y(),W(),s.spots[E]&&(["southName","letterSide","southMark","southUpper","eastCloth","westCloth","fanBanner"].includes(E)&&a.boards.match&&(a.boards.competition(!1),a.wall.key=""),E==="southDusk"&&q("gold"),E==="dew"&&a.water.set("damp"),Object.hasOwn(zs,E)&&(a.boards.competition(!1),a.boards.layoutMode.value=1,a.boards.select(a.boards.entries.findIndex(le=>le.id===zs[E])),a.boards.lock(!0),a.wall.key="",a.water.set("damp"),q("night")),kr.includes(E)&&(a.water.set("spray",0,0),E==="spray"&&q("gold"),E==="watering"&&q("night"),a.wall.key=""),Object.hasOwn(Rn,E)&&(a.boards.competition(!1,!0),a.boards.layoutMode.value=0,a.boards.t=Rn[E],a.boards.paint(a.boards.t),a.boards.lock(E!=="september"),a.wall.key="",a.water.set("dry"),q(["september","railGate","switchBox","runoff","sponsorPaint","academy","bollards"].includes(E)?"breaks":"day"),a.uniforms.skyClock.value=0,a.skyLast=0),["europe","slate","league"].includes(E)&&(a.boards.competition(!0),a.boards.t=E==="league"?14.61:1.31,a.boards.paint(a.boards.t),a.wall.key="",q("night")),o.base.set(0,13,0),o.go(E))}function q(E){vh.includes(E)&&(M.close(!1),E!==a.timeOfDay&&a.setTime(E),B(),I())}function ee(){Qi(),T.clear(),o.pointers.clear()}function ue(){if(Y(),h){W();return}o.stop();let E=o.seat||u||s.lookup.get(126*1e4+700+10);if(!E){let le=[...s.parts.get(126).rows.values()][5];E=le[Math.floor(le.length*.5)]}h=!0,g(),G(E),B()}function Pe(E){if(!o.seat)return;let le={left:[-1,0],right:[1,0],forward:[0,-1],back:[0,1]};o.changePlace(...le[E])||Ht("\u5DF2\u5230\u672C\u533A\u8FB9\u7F18\uFF0C\u53EF\u7528\u5EA7\u4F4D\u56FE\u5207\u6362\u5206\u533A")}function j(E,le,P){return'<div class="switcher">'+E.map(([Ne,Ge,Fe])=>"<button "+P+'="'+Ne+'" class="'+(Ne===le?"active":"")+'">'+(Fe?$i(Fe):"")+Ge+"</button>").join("")+"</div>"}let ae=(E,le,P)=>'<div class="simple">'+E+'<button data-toggle="'+le+'" role="switch" aria-checked="'+P+'" class="'+(P?"active":"")+'">'+(P?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED")+"</button></div>";function xe(){let E=a.water;return'<div class="cleanline"><h3>\u8349\u576A</h3></div>'+j([["dry","\u5E72\u71E5"],["spray","\u6D12\u6C34","drop"],["damp","\u6E7F\u6DA6"]],E.mode,"data-ground")+(E.mode==="spray"?j([["0","\u4E00\u533A"],["1","\u4E8C\u533A"],["2","\u4E09\u533A"],["3","\u56DB\u533A"]],String(E.zone),"data-zone")+'<div class="actRow">'+zi("freeze",E.paused?"\u7EE7\u7EED\u6D12\u6C34":"\u5B9A\u683C\u6C34\u6EF4",E.paused?"play":"pause")+zi("startJet","\u55B7\u5934\u8FD1\u666F","target")+'</div><p class="small">\u55B7\u5934\u5206\u533A\u4E3A\u6A21\u62DF\u5E03\u5C40\u3002\u8FD1\u666F\u673A\u4F4D\u5BF9\u51C6\u4E00\u533A\uFF0C\u5207\u6362\u706F\u5149\u53EF\u89C2\u5BDF\u6C34\u96FE\u53D8\u5316\u3002</p>':"")+ae("\u4E09\u7EF4\u8349\u53F6","turf",a.grass.active)+'<div class="line"></div>'}function ce(){let E=a.quality,le='<div class="cleanline"><h3>\u6E32\u67D3\u753B\u8D28</h3></div>'+j([["low","\u6D41\u7545"],["auto","\u81EA\u52A8"],["high","\u8D85\u6E05"]],E,"data-quality")+'<p class="small">'+(E==="high"?a.enhanced?"\u5DF2\u8F7D\u5165 4K \u6750\u8D28\u4E0E\u7CBE\u7EC6\u9634\u5F71":"\u6B63\u5728\u8F7D\u5165 4K \u8868\u9762\u7EC6\u8282\u2026":E==="low"?"\u51CF\u5C11\u8FDC\u5904\u7EC6\u8282\u548C\u6E32\u67D3\u5F00\u9500\uFF0C\u4FDD\u7559\u7ACB\u4F53\u8349\u53F6\u3002":"\u6839\u636E\u8BBE\u5907\u5206\u8FA8\u7387\u9009\u62E9\u753B\u8D28\u3002\u8D85\u6E05\u6A21\u5F0F\u4F1A\u52A0\u8F7D\u989D\u5916\u7684 4K \u6750\u8D28\u3002")+'</p><div class="line"></div><div class="lightRange"><label for="compensate">\u66DD\u5149\u8865\u507F</label><output id="evReadout">'+a.uniforms.exposure.value.toFixed(1)+' EV</output><input id="compensate" type="range" min="-1.4" max="1.4" step="0.1" value="'+a.uniforms.exposure.value+'"><button class="evReset" data-act="ev0">\u590D\u4F4D</button></div><div class="line"></div>'+(a.timeOfDay==="breaks"?ae("\u6D41\u52A8\u4E91\u5F71","drift",a.movingSky)+'<div class="line"></div>':"")+ae("\u52A8\u6001\u5E7F\u544A\u5C4F","ads",a.boards.active)+j([["club","\u4E3B\u573A"],["premier","\u82F1\u8D85"],["cup","\u6B27\u51A0"],["archive","\u5E74\u62A5"]],a.boards.match?"cup":a.boards.domestic?"premier":a.boards.archive?"archive":"club","data-act")+'<div class="actRow adControl">'+zi("adBefore","\u4E0A\u4E00\u7EC4","prev")+'<div class="programPicker"><span id="cue" aria-hidden="true" style="background:'+a.boards.entries[a.boards.index].bg+'">'+String(a.boards.index+1).padStart(2,"0")+'</span><select aria-label="\u9009\u62E9\u8F6E\u64AD\u753B\u9762" id="programme">'+a.boards.entries.map((Ge,Fe)=>'<option value="'+Fe+'" '+(Fe===a.boards.index?"selected":"")+">"+Ge.title+(a.boards.match?"":{6:" \xB7 \u91D1",12:" \xB7 \u6D45\u84DD",15:" \xB7 \u961F\u5FBD"}[Fe]||"")+"</option>").join("")+"</select>"+$i("down")+"</div>"+zi("adNext","\u4E0B\u4E00\u7EC4","next")+'</div><div class="adNotes" id="evidence">'+Qc(a.boards)+"</div>"+j([["adAuto","\u81EA\u52A8"],["adSingle","\u5206\u6392"],["adDouble","\u62FC\u63A5"]],["adAuto","adSingle","adDouble"][a.boards.layoutMode.value],"data-act")+'<p class="small">'+(a.boards.domestic?"\u66FC\u57CE \xD7 \u6851\u5FB7\u5170 \xB7 2026.09.20<br>\u573A\u8FB9\u3001\u73AF\u5C4F\u3001\u89D2\u5C4F\u6765\u81EA\u540C\u573A\u4E0D\u540C\u7167\u7247\u3002\u8D44\u6599\u672A\u663E\u793A\u7684\u5C4F\u5E55\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u8F6C\u573A\u4E3A\u6A21\u62DF\u3002":a.boards.match?"\u66FC\u57CE \xD7 \u96C5\u5178 AEK \xB7 2026.10.20<br>9 \u4E2A\u54C1\u724C\u6765\u81EA\u5B98\u65B9\u540D\u5355\u9875\u3002\u73AF\u5C4F\u53C2\u8003\u5B9E\u62CD\uFF0C\u573A\u8FB9\u7EC4\u5408\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u3002":a.boards.archive?"\u4FF1\u4E50\u90E8\u5E74\u62A5\u7B2C 31 \u9875 \xB7 QNET \u573A\u8FB9\u5C4F\u548C Midea \u73AF\u5C4F\u3002":"\u81EA\u52A8\u6A21\u5F0F\u4F1A\u6309\u89C6\u89D2\u62FC\u63A5\u53CC\u6392\u5C4F\u3002\u54C1\u724C\u540D\u4E0B\u65B9\u53EF\u67E5\u6765\u6E90\uFF0C\u52A8\u753B\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u7F16\u6392\u3002")+'</p><div class="line"></div>'+xe()+ae("\u89D2\u5C4F \xB7 \u573A\u5185\u8F6C\u64AD","wall",a.wall.active)+ae("\u955C\u5934\u4E0E\u63A5\u89E6\u9634\u5F71","film",a.lens.active)+(a.lens.hdr?ae("\u706F\u5149\u8F89\u5149","halo",a.lens.halo):"")+ae("\u5FAE\u8DDD\u666F\u6DF1","dof",a.lens.bokeh)+ae("\u7A7A\u6C14\u900F\u5149","haze",a.lens.haze)+(o.mode==="orbit"?ae("\u5C4B\u9876\u7ED3\u6784","roof",a.roof):"")+'<div class="line"></div><div class="actRow">'+zi("capture","\u62CD\u7167","camera")+zi("share","\u5206\u4EAB","share")+zi("help","\u5E2E\u52A9","info")+'</div><div class="actRow">'+zi("hide","\u9690\u85CF\u754C\u9762","hide")+zi("full","\u5168\u5C4F","full")+"</div>",P=y.scrollTop;y.innerHTML=le,y.scrollTop=P;let Ne=Re("programme");Ne.onchange=()=>{let Ge=a.boards.archive;a.boards.select(+Ne.value),Ge&&ce(),I()},Ne.onblur=()=>{Ne.value=a.boards.index}}function oe(){let E=new URLSearchParams,le=o.seat;return E.set("v",o.id),R&&L()&&E.set("fold","1"),E.set("l",a.timeOfDay),M.encode(E),a.water.encode(E),(kr.includes(o.id)||o.id==="dew"||Object.hasOwn(zs,o.id))&&!E.has("water")&&E.set("water","dry"),a.uniforms.exposure.value&&E.set("ev",a.uniforms.exposure.value),a.timeOfDay==="breaks"&&(E.set("sky",a.uniforms.skyClock.value.toFixed(2)),a.movingSky||E.set("drift",0)),a.boards.archive&&E.set("archive","2025"),a.boards.match?E.set("match","ucl"):a.boards.domestic?E.set("match","sun"):Object.hasOwn(Rn,o.id)&&E.set("match","club"),a.boards.pinned&&(E.set("lock","1"),E.set("elapsed",a.boards.elapsed.toFixed(2))),a.wall.active||E.set("tv","0"),E.set("led",a.boards.t.toFixed(2)),a.boards.active||E.set("pause","1"),a.boards.layoutMode.value&&E.set("bands",a.boards.layoutMode.value),le&&(E.set("s",[le.id,le.row,le.no].join(".")),o.standing&&E.set("up","1")),o.mode==="orbit"?(E.set("o",[o.radius,o.base.x,o.base.z].map(xh).join(",")),a.roof||E.set("roof","0")):le||E.set("p",o.eye.toArray().map(xh).join(",")),E.set("a",[o.az,o.tilt,o.fov].map(xh).join(",")),h&&E.set("seat","1"),K1()+"#"+E.toString().replaceAll("%2C",",")}function De(){let E=$1();if(!E.has("v"))return;R=E.get("fold")==="1";let le=zs[E.get("v")];if(Object.hasOwn(zs,E.get("v"))&&(E.has("water")||E.set("water","damp"),E.has("l")||E.set("l","night"),!E.has("led")&&!E.has("match")&&!E.has("archive"))){let V=a.boards.defaultCue(le);E.set("led",V),E.has("lock")||E.set("lock","1")}E.get("v")==="southDusk"&&!E.has("l")&&E.set("l","gold"),E.get("v")==="dew"&&!E.has("water")&&E.set("water","damp"),kr.includes(E.get("v"))&&!E.has("water")&&E.set("water","spray"),a.water.restore(E),a.wall.key="",a.movingSky=E.get("drift")!=="0"&&!o.reduced,a.skyLast=0,a.uniforms.skyClock.value=Ei(+E.get("sky")||0,0,36e5),a.uniforms.exposure.value=Ei(+E.get("ev")||0,-1.4,1.4);let P=E.get("v"),Ne=E.get("match")==="ucl",Ge=E.get("archive")==="2025",Fe=!Ge&&(E.get("match")==="sun"||!E.has("match")&&Object.hasOwn(Rn,P));if((Ne||Fe||Ne!==a.boards.match||Fe!==a.boards.domestic)&&a.boards.competition(Ne,Fe),Fe&&Object.hasOwn(Rn,P)&&!E.has("led")&&(E.set("led",Rn[P]),!E.has("lock")&&P!=="september"&&E.set("lock",1)),(a.boards.archive||Ge&&!Ne)&&a.boards.report(!Ne&&Ge),a.wall.active=E.get("tv")!=="0",a.boards.active=E.get("pause")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,a.boards.lock(!1),E.has("led")){let V=Ei(+E.get("led")||0,0,a.boards.duration-.001);a.boards.t=V,a.boards.last=0,a.boards.elapsed=V,a.boards.paint(V),E.get("lock")==="1"&&!a.boards.archive&&(a.boards.lock(!0),a.boards.t=V,a.boards.elapsed=Ei(+E.get("elapsed")||V,0,36e5),a.boards.paint(V))}a.boards.layoutMode.value=Ei(Math.round(+E.get("bands"))||0,0,2);let ne=E.get("s")?.split(".").map(Number),vt=ne?.length===3?s.lookup.get(ne[0]*1e4+ne[1]*100+ne[2]):null;vt?(o.standing=E.get("up")==="1",o.sit(vt,!0),h=E.get("seat")==="1",g(h)):Object.hasOwn(s.spots,E.get("v"))&&o.go(E.get("v"),!0);function Ie(V){let te=E.get(V)?.split(",").map(Number);return te?.length===3&&te.every(Q=>Number.isFinite(Q)&&Math.abs(Q)<2200)?te:null}let Ue=Ie("a"),C=Ie("o"),S=Ie("p");Ue&&(o.az=Ue[0],o.tilt=Ei(Ue[1],-1.57,1.565),o.fov=Ei(Ue[2],1.5,103)),o.mode==="orbit"&&C?(o.radius=Ei(C[0],60,1470),o.base.x=Ei(C[1],-125,125),o.base.z=Ei(C[2],-174,174),a.roof!==(E.get("roof")!=="0")&&a.setRoof(E.get("roof")!=="0")):!vt&&S&&S[1]>.018&&S[1]<330&&Math.abs(S[0])<501&&Math.abs(S[2])<501&&o.eye.fromArray(S),E.get("l")==="solar"?M.restore(E):q(E.get("l")||(Fe&&["september","railGate","switchBox","runoff","academy","bollards","sponsorPaint"].includes(P)?"breaks":"day")),B(),I()}function Oe(E){if(M.playing&&M.stop(),l===E){Y();return}if(l||(d=document.activeElement),o.tour&&!o.held&&(o.held=!0),ee(),l=E,b.hidden=!1,Re("dimmer").hidden=!1,b.classList.toggle("right",["settings","help","share","capture"].includes(E)),Re("panelTitle").textContent={map:"\u9009\u62E9\u5EA7\u4F4D",views:"\u5207\u6362\u673A\u4F4D",settings:"\u753B\u9762\u8BBE\u7F6E",help:"\u6E38\u89C8\u6307\u5357",share:"\u5206\u4EAB\u5F53\u524D\u89C6\u89D2",capture:"\u62CD\u6444\u7403\u573A"}[E],b.querySelector(".viewTools")?.remove(),y.replaceChildren(),E==="map"&&(!u&&o.id==="northbox"?_.id=236:!u&&o.id==="southdeck"?_.id=115:!u&&["upperWalk","upperExit","upperDoor","southUpper","southName","letterSide","southMark","upperReturn"].includes(o.id)&&(_.id=o.id==="upperReturn"?305:o.id==="southMark"?318:316),_.draw(o.seat||u)),E==="views"&&qd(y,s,o.id),E==="settings"&&ce(),E==="help"&&(y.innerHTML=Z1,Re("terms").textContent=Re("acknowledgments")?.textContent||""),E==="share"){let le=oe(),P=le.startsWith("http");y.innerHTML="<p>"+(P?"\u590D\u5236\u94FE\u63A5\u540E\uFF0C\u5BF9\u65B9\u5C06\u4ECE\u5F53\u524D\u673A\u4F4D\u548C\u5149\u7167\u8FDB\u5165\u3002":"\u5C06\u8FD9\u4E00\u6BB5\u89C6\u89D2\u7801\u4E0E\u79BB\u7EBF\u7F51\u9875\u4E00\u8D77\u53D1\u9001\u3002\u5BF9\u65B9\u6253\u5F00\u540C\u4E00\u6587\u4EF6\u540E\uFF0C\u53EF\u5728\u6B64\u7C98\u8D34\u89C6\u89D2\u7801\u3002")+'</p><input readonly id="shareField" aria-label="\u5F53\u524D\u89C6\u89D2"><button class="primary" data-act="copy">\u590D\u5236'+(P?"\u94FE\u63A5":"\u89C6\u89D2\u7801")+"</button>"+(P?"":'<h3>\u6253\u5F00\u670B\u53CB\u7684\u89C6\u89D2</h3><input id="shareCode" aria-label="\u8F93\u5165\u89C6\u89D2\u7801"><div class="actRow">'+zi("openCode","\u6253\u5F00\u89C6\u89D2","eye")+"</div>"),Re("shareField").value=le,Re("shareField").onclick=()=>{Re("shareField").select()}}y.scrollTop=0,B()}async function we(E){if(j1.includes(E)&&!(a.quality===E&&E!=="high"))try{let le=a.setQuality(E);l==="settings"&&ce(),await le,a.quality===E&&Ht(E==="high"?"4K \u6750\u8D28\u5DF2\u8F7D\u5165":E==="low"?"\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u81EA\u52A8\u753B\u8D28")}catch{console.warn("High detail maps unavailable"),Ht("\u6709\u9AD8\u6E05\u6750\u8D28\u672A\u8F7D\u5165\uFF0C\u6B63\u5728\u4F7F\u7528\u57FA\u7840\u6750\u8D28\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{l==="settings"&&ce(),I()}}function Ye(E){E==="roof"?a.setRoof(!a.roof):E==="drift"?(a.movingSky=!a.movingSky,a.skyLast=0):E==="ads"?(a.boards.active=!a.boards.active,a.boards.last=0):E==="lock"?a.boards.lock(!a.boards.pinned):E==="wall"?(a.wall.active=!a.wall.active,a.wall.key=""):E==="turf"?a.grass.active=!a.grass.active:E==="dof"?a.lens.bokeh=!a.lens.bokeh:E==="film"?a.lens.active=!a.lens.active:E==="halo"?a.lens.halo=!a.lens.halo:E==="haze"&&(a.lens.haze=!a.lens.haze),["film","haze","halo","dof"].includes(E)&&a.quality==="low"&&Ht("\u5207\u56DE\u81EA\u52A8\u6216\u8D85\u6E05\u753B\u8D28\u5373\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),["film","haze","halo","dof"].includes(E)&&a.compact&&a.quality==="auto"&&Ht("\u5728\u89E6\u5C4F\u8BBE\u5907\u4E0A\u9009\u62E9\u8D85\u6E05\u753B\u8D28\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),l==="settings"&&ce(),B(),I()}async function ot(){Y(),o.tour&&(o.held=!0),B(),Ht("\u6B63\u5728\u751F\u6210\u65E0\u754C\u9762\u7167\u7247\u2026"),await Fr();let E=a.renderer,le=new Ve;E.getDrawingBufferSize(le);let P=a.compact?2290:3840;P=Math.min(P,E.capabilities.maxTextureSize);let Ne=Math.min(3.6,P/Math.max(n.clientWidth,n.clientHeight)),Ge=E.getPixelRatio(),Fe;try{Ne>Ge&&E.setPixelRatio(Ne),o.update(performance.now()),a.draw(),Fe=await new Promise(Ue=>n.toBlob(Ue,"image/jpeg",.96))}finally{E.setPixelRatio(Ge),a.size(),I()}if(!Fe){Ht("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247");return}x&&URL.revokeObjectURL(x),x=URL.createObjectURL(Fe);let vt="Etihad-"+(o.seat?"seat-"+[o.seat.id,o.seat.row,o.seat.no].join("-"):o.id)+"-"+a.timeOfDay+".jpg",Ie=document.createElement("a");Ie.href=x,Ie.download=vt,a.compact?(Oe("capture"),y.innerHTML='<img alt="\u5F53\u524D\u7403\u573A\u89C6\u89D2" class="preview"><div class="actRow">'+zi("download","\u4FDD\u5B58\u7167\u7247","camera")+'</div><p class="small">\u4E5F\u53EF\u4EE5\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C\u3002</p>',y.querySelector("img").src=x,y.querySelector("button").onclick=()=>Ie.click()):Ie.click(),Ht("\u5DF2\u62CD\u6444 "+(o.seat?yl(o.seat):Os[o.id]?.[0]||"\u7403\u573A"))}async function je(){try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():(g(!0),Ht("\u5DF2\u9690\u85CF\u64CD\u4F5C\u680F\u3002\u70B9\u53F3\u4E0B\u89D2\u53EF\u6062\u590D\u3002"))}catch{g(!0),Ht("\u5DF2\u5207\u6362\u81F3\u65E0\u754C\u9762\u89C6\u56FE")}}function St(E){if(Ys(),Qi(),E==="solar"){M.shown?M.close():(o.tour&&c.stop(),M.open()),B(),I();return}if(E==="fold"&&L()){R=!R,B(),I();return}if(E==="close")return Y();if(E==="ev0"){a.uniforms.exposure.value=0,ce(),I();return}if(E==="freeze"){a.water.paused=!a.water.paused,a.water.last=0,ce(),I();return}if(E==="startJet")return z("jet");if(E==="club"||E==="cup"||E==="premier"){let le=E==="cup",P=E==="premier";(a.boards.match!==le||a.boards.domestic!==P||a.boards.archive)&&(a.boards.competition(le,P),a.wall.key="",le&&q("night")),ce(),B(),I();return}if(E==="archive"){let le=!a.boards.archive;a.boards.report(le),a.wall.key="",le?(a.boards.layoutMode.value=0,z("home"),q("night"),Ht("2024/25 \u5E74\u62A5\u573A\u666F \xB7 \u573A\u8FB9 QNET\uFF0C\u73AF\u5C4F Midea",4e3)):(ce(),I(),Ht("\u5DF2\u6062\u590D\u5E38\u89C4\u5E7F\u544A\u7F16\u6392"));return}if(E==="adBefore"||E==="adNext"){let le=a.boards.archive;a.boards.change(E==="adNext"?1:-1),le&&ce(),I();return}if(["adAuto","adSingle","adDouble"].includes(E)){a.boards.layoutMode.value=["adAuto","adSingle","adDouble"].indexOf(E),ce(),I();return}if(E==="help"||E==="share")return Oe(E);if(E==="mapSeat")return Oe("map");if(E==="copy")return Y1(Re("shareField").value).then(le=>{le?Ht("\u89C6\u89D2\u5DF2\u590D\u5236"):(Re("shareField").select(),Ht("\u5DF2\u9009\u4E2D\u89C6\u89D2\uFF0C\u8BF7\u624B\u52A8\u590D\u5236"))});if(E==="openCode"){let le=Re("shareCode").value.trim();if(!le.includes("#v=")||le.length>620){Ht("\u8BF7\u586B\u5165\u5B8C\u6574\u7684\u89C6\u89D2\u7801");return}let P=le.slice(le.indexOf("#"));Y(),P===location.hash?De():location.hash=P;return}if(E==="capture")return ot().catch(()=>Ht("\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u6D41\u7545\u753B\u8D28"));if(E==="full")return Y(),je();if(E==="hide"){Y(),W(),g(!document.body.classList.contains("clean"));return}if(E==="immerse")return ue();if(E==="aerial"||E==="home")return z(E);if(E==="tour"){M.close(),Y(),W(),o.tour?c.stop():c.start();return}if(E==="hold"){o.held=!o.held,Re("flash").style.opacity=0,B(),I();return}if(E==="prev"||E==="next"){c.show(c.index+(E==="prev"?-1:1)),Re("flash").style.opacity=0;return}if(E==="in"||E==="out")return o.zoom(E==="in"?-.215:.215);if(E==="reset"){o.reset(),B();return}if(E==="roof")return Ye("roof");if(["left","right","forward","back"].includes(E))return Pe(E);if(E==="stand"&&o.seat){o.standing=!o.standing,o.sit(o.seat),B();return}}y.addEventListener("input",E=>{E.target.id==="compensate"&&(a.uniforms.exposure.value=+E.target.value,Re("evReadout").textContent=(+E.target.value).toFixed(1)+" EV",I())}),document.addEventListener("click",E=>{let le=E.target.closest("button");if(!le)return;let P=le.dataset;if(P.led)return D.action(P.led);if(P.act)return St(P.act);if(P.panel)return Oe(P.panel);if(P.time)return q(P.time);if(P.spot)return z(P.spot);if(P.ground||P.zone){a.water.set(P.ground||"spray",+(P.zone??a.water.zone)),a.wall.key="",ce(),I();return}if(P.quality)return we(P.quality);if(P.toggle)return Ye(P.toggle)}),Re("dimmer").onclick=Y,n.oncontextmenu=E=>E.preventDefault();let dt=!1,Rt=null,gt=0,Tt=o.pointers;function It(){let[E,le]=[...Tt.values()];return{x:(E.x+le.x)/2,y:(E.y+le.y)/2,d:Math.max(1,Math.hypot(E.x-le.x,E.y-le.y))}}function Qt(E,le){if(h||o.tour||document.body.classList.contains("clean")||o.tween||l)return;let P=o.pick(E,le);if(!P)return Qi();let Ne=Re("seatHover");if(P.b<55||P.a<72||P.a>innerWidth-72)return Qi();Ne.hidden=!1,Ne.style.left=P.a+"px",Ne.style.top=P.b-18+"px",Ne.firstElementChild.textContent=yl(P.p),n.classList.add("seat")}n.addEventListener("pointerdown",E=>{E.button!==0&&E.button!==2||(n.focus({preventScroll:!0}),n.setPointerCapture(E.pointerId),Tt.size?dt=!0:(dt=!1,Rt={x:E.clientX,y:E.clientY,t:performance.now()}),Qi(),Tt.set(E.pointerId,{x:E.clientX,y:E.clientY}))}),n.addEventListener("pointermove",E=>{let le=E.clientX,P=E.clientY,Ne=Tt.get(E.pointerId);if(!Ne){E.pointerType==="mouse"&&performance.now()-gt>48&&(gt=performance.now(),Qt(le,P));return}Rt&&Math.hypot(Rt.x-le,Rt.y-P)>4.5&&(dt=!0);let Ge=Tt.size===2,Fe=Ge?It():null;if(Tt.set(E.pointerId,{x:le,y:P}),!!dt)if(Ys(),Ge){let ne=It();o.mode==="orbit"&&o.pan(ne.x-Fe.x,ne.y-Fe.y),o.zoom(Math.log(Fe.d/ne.d),Fe,ne)}else Tt.size===1&&(E.buttons&2||E.shiftKey?o.pan(le-Ne.x,P-Ne.y):o.rotate(le-Ne.x,P-Ne.y))}),n.addEventListener("pointerup",E=>{let le=Rt&&!dt&&Tt.size===1&&performance.now()-Rt.t<520&&E.button===0;if(Tt.delete(E.pointerId),Tt.size||(Rt=null),le&&!h&&!o.tour&&!o.tween){let P=o.pick(E.clientX,E.clientY);P&&P.p!==o.seat&&G(P.p)}}),n.addEventListener("pointercancel",ee),n.addEventListener("pointerleave",Qi),n.addEventListener("wheel",E=>{E.preventDefault(),Ys(),Qi(),o.zoom(Ei(E.deltaY*(E.deltaMode===1?.03:E.ctrlKey?.011:.00119),-.39,.39),{x:E.clientX,y:E.clientY})},{passive:!1}),addEventListener("keydown",E=>{if(E.key==="Escape"){l?Y():M.shown&&!h?M.close():h?W():document.body.classList.contains("clean")?g(!1):o.tour?c.stop():o.go("home");return}if(l||E.ctrlKey||E.altKey||E.metaKey||E.target.matches("input,select,textarea"))return;if(E.key==="/"&&!h){E.preventDefault(),Oe("views"),Re("findView").focus();return}if(J1.includes(E.key)){E.preventDefault(),T.add(E.key),Ys(),Qi(),I();return}if(E.key===" "&&E.target.matches("button:focus-visible"))return;let le=E.key.toLowerCase(),P={r:"reset",g:"solar",h:"hide",f:"full","+":"in","=":"in","-":"out",a:"left",d:"right",s:"back",w:"forward"," ":"stand"}[le];P?(E.preventDefault(),(!E.repeat||["in","out"].includes(P))&&St(P)):vh[+le-1]&&q(vh[+le-1])}),addEventListener("keyup",E=>T.delete(E.key)),addEventListener("blur",ee),addEventListener("hashchange",()=>{Y(),W(),o.stop(),De()}),addEventListener("resize",()=>{a.size(),o.mode==="orbit"&&!o.tween&&(o.radius=Math.max(o.radius,213/a.camera.aspect)),B(),I()}),document.addEventListener("visibilitychange",()=>{ee(),v=0,a.boards.last=0,a.water.last=0,clearTimeout(w),document.hidden||I()}),De(),B(),o.update(performance.now()),a.draw(),Hr(1),await Fr(),document.body.dataset.ready="yes",Re("loading").style.opacity=0,setTimeout(()=>Re("loading").hidden=!0,375),setTimeout(Ys,7200),I(),globalThis.STADIUM_CHECK&&globalThis.STADIUM_CHECK({w:a,nav:o,tour:c,dial:M,plan:_,positionURL:oe,restore:De,travel:z,draw:I,refresh:B,enterSeat:G})}Q1().catch(n=>{document.body.dataset.ready="error",Re("loading").hidden=!1,Re("loading").style.opacity="1",Re("loadText").textContent="\u7403\u573A\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u6216\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",Re("retry").hidden=!1,console.error(n?.stack||n?.message||"Loading interrupted")});})();
