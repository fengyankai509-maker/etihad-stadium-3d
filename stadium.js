(()=>{var ep=Object.create;var kh=Object.defineProperty;var tp=Object.getOwnPropertyDescriptor;var ip=Object.getOwnPropertyNames;var np=Object.getPrototypeOf,sp=Object.prototype.hasOwnProperty;var rp=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var ap=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var op=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ip(e))!sp.call(n,s)&&s!==t&&kh(n,s,{get:()=>e[s],enumerable:!(i=tp(e,s))||i.enumerable});return n};var lp=(n,e,t)=>(t=n!=null?ep(np(n)):{},op(e||!n||!n.__esModule?kh(t,"default",{value:n,enumerable:!0}):t,n));var Ze,_e=rp(()=>{Ze={"breaks-log.jpg":"3da11a66334c","sky-log.jpg":"99c3e6c12dd1","gold-log.jpg":"4da3dd65170e","overcast-log.jpg":"e712bc2cffe4","perimeter.png":"fb823c644b6b","fieldlight.png":"c06177ae21e3","flood.png":"1db1a1267241","atlas.png":"7a8dab542b56","pitch.jpg":"c46bad5faa41","badge.png":"3b63790bc4f5","paving.jpg":"3bde80423f61","fibres.jpg":"45b2464de529","brick.jpg":"f0f8aa1c378e","stone.jpg":"3e080933e023","stoneN.jpg":"01101f23c2ad","steel.jpg":"fb76b4907e6c","steelN.jpg":"193f2d0927b7","wall.jpg":"af0f04590772","wallN.jpg":"0b34182f74ea","turf.jpg":"9552b5832d19","turfN.jpg":"5ec030a10e70","manchester.jpg":"3d2959dc5f31","premier.png":"ff0be60f56a9","coventry.png":"60d51beac5a0","fixture.png":"99f1de2ef0e9","apron.png":"86be10b5b3d2","match.jpg":"05ed1cdf25ba","europe.png":"c8ee37496a32","oak.jpg":"46f939c25de0","touchline.png":"1c62650584ef","frontage.png":"5ac3a17c3024","hide.jpg":"00b820f657a7","stairs.png":"c99d1ff3419a","pennant.png":"0e17cb05cf0b","foliage.webp":"0668a050c6e7","woodland.jpg":"8e6cd68dabaa","vantage.webp":"c32c626f532f","hd/hide.jpg":"6383920b43d9","hd/oak.jpg":"e129d1f75d5b","hd/steel.jpg":"cfcecef446ce","hd/steelN.jpg":"281025b62c19","hd/stone.jpg":"42f69604dd5c","hd/stoneN.jpg":"2f101686cc7b","hd/turf.jpg":"94eba8512691","hd/turfN.jpg":"bd483ededddc","hd/wall.jpg":"6ec90373d102","hd/wallN.jpg":"8a1d6c7e29aa","s-manchester.jpg":"793c61cdd9e6","s-breaks-log.jpg":"ce1be1deb08a","s-sky-log.jpg":"257a8d852ce0","s-gold-log.jpg":"739e966ac876","s-overcast-log.jpg":"ef166d10f34a","s-pitch.jpg":"4a874012f5cd","s-perimeter.png":"74870fe7b09e","s-atlas.png":"92e110af2521","s-frontage.png":"301bd2cd8be9","s-pennant.png":"3f90afdc33e2","s-stairs.png":"7b5e9aaddce8","s-touchline.png":"3982c9733edd","s-foliage.webp":"f93093ee71c3","s-premier.png":"33d893f09f31","s-fixture.png":"79f765012e4c","s-apron.png":"5bd623bf6d67","s-europe.png":"97d74c773a35","s-match.jpg":"a00e9473410f","s-fieldlight.png":"547538c9c6b6","etihad.stad":"9438dcd0045b"}});var Gh=ap((zh,Vh)=>{_e();var Bh=(function(){var n=function(_,M){var x=236,S=17,w=_,p=t[M],v=null,T=0,E=null,I=[],P={},L=function(k,X){T=w*4+17,v=(function(O){for(var z=new Array(O),K=0;K<O;K+=1){z[K]=new Array(O);for(var le=0;le<O;le+=1)z[K][le]=null}return z})(T),N(0,0),N(T-7,0),N(0,T-7),W(),q(),F(k,X),w>=7&&j(k),E==null&&(E=me(w,p,I)),J(E,X)},N=function(k,X){for(var O=-1;O<=7;O+=1)if(!(k+O<=-1||T<=k+O))for(var z=-1;z<=7;z+=1)X+z<=-1||T<=X+z||(0<=O&&O<=6&&(z==0||z==6)||0<=z&&z<=6&&(O==0||O==6)||2<=O&&O<=4&&2<=z&&z<=4?v[k+O][X+z]=!0:v[k+O][X+z]=!1)},B=function(){for(var k=0,X=0,O=0;O<8;O+=1){L(!0,O);var z=s.getLostPoint(P);(O==0||k>z)&&(k=z,X=O)}return X},q=function(){for(var k=8;k<T-8;k+=1)v[k][6]==null&&(v[k][6]=k%2==0);for(var X=8;X<T-8;X+=1)v[6][X]==null&&(v[6][X]=X%2==0)},W=function(){for(var k=s.getPatternPosition(w),X=0;X<k.length;X+=1)for(var O=0;O<k.length;O+=1){var z=k[X],K=k[O];if(v[z][K]==null)for(var le=-2;le<=2;le+=1)for(var re=-2;re<=2;re+=1)le==-2||le==2||re==-2||re==2||le==0&&re==0?v[z+le][K+re]=!0:v[z+le][K+re]=!1}},j=function(k){for(var X=s.getBCHTypeNumber(w),O=0;O<18;O+=1){var z=!k&&(X>>O&1)==1;v[Math.floor(O/3)][O%3+T-8-3]=z}for(var O=0;O<18;O+=1){var z=!k&&(X>>O&1)==1;v[O%3+T-8-3][Math.floor(O/3)]=z}},F=function(k,X){for(var O=p<<3|X,z=s.getBCHTypeInfo(O),K=0;K<15;K+=1){var le=!k&&(z>>K&1)==1;K<6?v[K][8]=le:K<8?v[K+1][8]=le:v[T-15+K][8]=le}for(var K=0;K<15;K+=1){var le=!k&&(z>>K&1)==1;K<8?v[8][T-K-1]=le:K<9?v[8][15-K-1+1]=le:v[8][15-K-1]=le}v[T-8][8]=!k},J=function(k,X){for(var O=-1,z=T-1,K=7,le=0,re=s.getMaskFunction(X),pe=T-1;pe>0;pe-=2)for(pe==6&&(pe-=1);;){for(var Ne=0;Ne<2;Ne+=1)if(v[z][pe-Ne]==null){var De=!1;le<k.length&&(De=(k[le]>>>K&1)==1);var Le=re(z,pe-Ne);Le&&(De=!De),v[z][pe-Ne]=De,K-=1,K==-1&&(le+=1,K=7)}if(z+=O,z<0||T<=z){z-=O,O=-O;break}}},oe=function(k,X){for(var O=0,z=0,K=0,le=new Array(X.length),re=new Array(X.length),pe=0;pe<X.length;pe+=1){var Ne=X[pe].dataCount,De=X[pe].totalCount-Ne;z=Math.max(z,Ne),K=Math.max(K,De),le[pe]=new Array(Ne);for(var Le=0;Le<le[pe].length;Le+=1)le[pe][Le]=255&k.getBuffer()[Le+O];O+=Ne;var $e=s.getErrorCorrectPolynomial(De),vt=a(le[pe],$e.getLength()-1),pt=vt.mod($e);re[pe]=new Array($e.getLength()-1);for(var Le=0;Le<re[pe].length;Le+=1){var qt=Le+pt.getLength()-re[pe].length;re[pe][Le]=qt>=0?pt.getAt(qt):0}}for(var _t=0,Le=0;Le<X.length;Le+=1)_t+=X[Le].totalCount;for(var wt=new Array(_t),Pt=0,Le=0;Le<z;Le+=1)for(var pe=0;pe<X.length;pe+=1)Le<le[pe].length&&(wt[Pt]=le[pe][Le],Pt+=1);for(var Le=0;Le<K;Le+=1)for(var pe=0;pe<X.length;pe+=1)Le<re[pe].length&&(wt[Pt]=re[pe][Le],Pt+=1);return wt},me=function(k,X,O){for(var z=l.getRSBlocks(k,X),K=h(),le=0;le<O.length;le+=1){var re=O[le];K.put(re.getMode(),4),K.put(re.getLength(),s.getLengthInBits(re.getMode(),k)),re.write(K)}for(var pe=0,le=0;le<z.length;le+=1)pe+=z[le].dataCount;if(K.getLengthInBits()>pe*8)throw"code length overflow. ("+K.getLengthInBits()+">"+pe*8+")";for(K.getLengthInBits()+4<=pe*8&&K.put(0,4);K.getLengthInBits()%8!=0;)K.putBit(!1);for(;!(K.getLengthInBits()>=pe*8||(K.put(x,8),K.getLengthInBits()>=pe*8));)K.put(S,8);return oe(K,z)};P.addData=function(k,X){X=X||"Byte";var O=null;switch(X){case"Numeric":O=o(k);break;case"Alphanumeric":O=c(k);break;case"Byte":O=f(k);break;case"Kanji":O=u(k);break;default:throw"mode:"+X}I.push(O),E=null},P.isDark=function(k,X){if(k<0||T<=k||X<0||T<=X)throw k+","+X;return v[k][X]},P.getModuleCount=function(){return T},P.make=function(){if(w<1){for(var k=1;k<40;k++){for(var X=l.getRSBlocks(k,p),O=h(),z=0;z<I.length;z++){var K=I[z];O.put(K.getMode(),4),O.put(K.getLength(),s.getLengthInBits(K.getMode(),k)),K.write(O)}for(var le=0,z=0;z<X.length;z++)le+=X[z].dataCount;if(O.getLengthInBits()<=le*8)break}w=k}L(!1,B())},P.createTableTag=function(k,X){k=k||2,X=typeof X>"u"?k*4:X;var O="";O+='<table style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: "+X+"px;",O+='">',O+="<tbody>";for(var z=0;z<P.getModuleCount();z+=1){O+="<tr>";for(var K=0;K<P.getModuleCount();K+=1)O+='<td style="',O+=" border-width: 0px; border-style: none;",O+=" border-collapse: collapse;",O+=" padding: 0px; margin: 0px;",O+=" width: "+k+"px;",O+=" height: "+k+"px;",O+=" background-color: ",O+=P.isDark(z,K)?"#000000":"#ffffff",O+=";",O+='"/>';O+="</tr>"}return O+="</tbody>",O+="</table>",O},P.createSvgTag=function(k,X,O,z){var K={};typeof arguments[0]=="object"&&(K=arguments[0],k=K.cellSize,X=K.margin,O=K.alt,z=K.title),k=k||2,X=typeof X>"u"?k*4:X,O=typeof O=="string"?{text:O}:O||{},O.text=O.text||null,O.id=O.text?O.id||"qrcode-description":null,z=typeof z=="string"?{text:z}:z||{},z.text=z.text||null,z.id=z.text?z.id||"qrcode-title":null;var le=P.getModuleCount()*k+X*2,re,pe,Ne,De,Le="",$e;for($e="l"+k+",0 0,"+k+" -"+k+",0 0,-"+k+"z ",Le+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Le+=K.scalable?"":' width="'+le+'px" height="'+le+'px"',Le+=' viewBox="0 0 '+le+" "+le+'" ',Le+=' preserveAspectRatio="xMinYMin meet"',Le+=z.text||O.text?' role="img" aria-labelledby="'+Ie([z.id,O.id].join(" ").trim())+'"':"",Le+=">",Le+=z.text?'<title id="'+Ie(z.id)+'">'+Ie(z.text)+"</title>":"",Le+=O.text?'<description id="'+Ie(O.id)+'">'+Ie(O.text)+"</description>":"",Le+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Le+='<path d="',Ne=0;Ne<P.getModuleCount();Ne+=1)for(De=Ne*k+X,re=0;re<P.getModuleCount();re+=1)P.isDark(Ne,re)&&(pe=re*k+X,Le+="M"+pe+","+De+$e);return Le+='" stroke="transparent" fill="black"/>',Le+="</svg>",Le},P.createDataURL=function(k,X){k=k||2,X=typeof X>"u"?k*4:X;var O=P.getModuleCount()*k+X*2,z=X,K=O-X;return m(O,O,function(le,re){if(z<=le&&le<K&&z<=re&&re<K){var pe=Math.floor((le-z)/k),Ne=Math.floor((re-z)/k);return P.isDark(Ne,pe)?0:1}else return 1})},P.createImgTag=function(k,X,O){k=k||2,X=typeof X>"u"?k*4:X;var z=P.getModuleCount()*k+X*2,K="";return K+="<img",K+=' src="',K+=P.createDataURL(k,X),K+='"',K+=' width="',K+=z,K+='"',K+=' height="',K+=z,K+='"',O&&(K+=' alt="',K+=Ie(O),K+='"'),K+="/>",K};var Ie=function(k){for(var X="",O=0;O<k.length;O+=1){var z=k.charAt(O);switch(z){case"<":X+="&lt;";break;case">":X+="&gt;";break;case"&":X+="&amp;";break;case'"':X+="&quot;";break;default:X+=z;break}}return X},ee=function(k){var X=1;k=typeof k>"u"?X*2:k;var O=P.getModuleCount()*X+k*2,z=k,K=O-k,le,re,pe,Ne,De,Le={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},$e={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},vt="";for(le=0;le<O;le+=2){for(pe=Math.floor((le-z)/X),Ne=Math.floor((le+1-z)/X),re=0;re<O;re+=1)De="\u2588",z<=re&&re<K&&z<=le&&le<K&&P.isDark(pe,Math.floor((re-z)/X))&&(De=" "),z<=re&&re<K&&z<=le+1&&le+1<K&&P.isDark(Ne,Math.floor((re-z)/X))?De+=" ":De+="\u2588",vt+=k<1&&le+1>=K?$e[De]:Le[De];vt+=`
`}return O%2&&k>0?vt.substring(0,vt.length-O-1)+Array(O+1).join("\u2580"):vt.substring(0,vt.length-1)};return P.createASCII=function(k,X){if(k=k||1,k<2)return ee(X);k-=1,X=typeof X>"u"?k*2:X;var O=P.getModuleCount()*k+X*2,z=X,K=O-X,le,re,pe,Ne,De=Array(k+1).join("\u2588\u2588"),Le=Array(k+1).join("  "),$e="",vt="";for(le=0;le<O;le+=1){for(pe=Math.floor((le-z)/k),vt="",re=0;re<O;re+=1)Ne=1,z<=re&&re<K&&z<=le&&le<K&&P.isDark(pe,Math.floor((re-z)/k))&&(Ne=0),vt+=Ne?De:Le;for(pe=0;pe<k;pe+=1)$e+=vt+`
`}return $e.substring(0,$e.length-1)},P.renderTo2dContext=function(k,X){X=X||2;for(var O=P.getModuleCount(),z=0;z<O;z++)for(var K=0;K<O;K++)k.fillStyle=P.isDark(z,K)?"black":"white",k.fillRect(z*X,K*X,X,X)},P};n.stringToBytesFuncs={default:function(_){for(var M=[],x=0;x<_.length;x+=1){var S=_.charCodeAt(x);M.push(S&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(_,M){var x=(function(){for(var w=b(_),p=function(){var q=w.read();if(q==-1)throw"eof";return q},v=0,T={};;){var E=w.read();if(E==-1)break;var I=p(),P=p(),L=p(),N=String.fromCharCode(E<<8|I),B=P<<8|L;T[N]=B,v+=1}if(v!=M)throw v+" != "+M;return T})(),S=63;return function(w){for(var p=[],v=0;v<w.length;v+=1){var T=w.charCodeAt(v);if(T<128)p.push(T);else{var E=x[w.charAt(v)];typeof E=="number"?(E&255)==E?p.push(E):(p.push(E>>>8),p.push(E&255)):p.push(S)}}return p}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var _=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,x=7973,S=21522,w={},p=function(v){for(var T=0;v!=0;)T+=1,v>>>=1;return T};return w.getBCHTypeInfo=function(v){for(var T=v<<10;p(T)-p(M)>=0;)T^=M<<p(T)-p(M);return(v<<10|T)^S},w.getBCHTypeNumber=function(v){for(var T=v<<12;p(T)-p(x)>=0;)T^=x<<p(T)-p(x);return v<<12|T},w.getPatternPosition=function(v){return _[v-1]},w.getMaskFunction=function(v){switch(v){case i.PATTERN000:return function(T,E){return(T+E)%2==0};case i.PATTERN001:return function(T,E){return T%2==0};case i.PATTERN010:return function(T,E){return E%3==0};case i.PATTERN011:return function(T,E){return(T+E)%3==0};case i.PATTERN100:return function(T,E){return(Math.floor(T/2)+Math.floor(E/3))%2==0};case i.PATTERN101:return function(T,E){return T*E%2+T*E%3==0};case i.PATTERN110:return function(T,E){return(T*E%2+T*E%3)%2==0};case i.PATTERN111:return function(T,E){return(T*E%3+(T+E)%2)%2==0};default:throw"bad maskPattern:"+v}},w.getErrorCorrectPolynomial=function(v){for(var T=a([1],0),E=0;E<v;E+=1)T=T.multiply(a([1,r.gexp(E)],0));return T},w.getLengthInBits=function(v,T){if(1<=T&&T<10)switch(v){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+v}else if(T<27)switch(v){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+v}else if(T<41)switch(v){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+v}else throw"type:"+T},w.getLostPoint=function(v){for(var T=v.getModuleCount(),E=0,I=0;I<T;I+=1)for(var P=0;P<T;P+=1){for(var L=0,N=v.isDark(I,P),B=-1;B<=1;B+=1)if(!(I+B<0||T<=I+B))for(var q=-1;q<=1;q+=1)P+q<0||T<=P+q||B==0&&q==0||N==v.isDark(I+B,P+q)&&(L+=1);L>5&&(E+=3+L-5)}for(var I=0;I<T-1;I+=1)for(var P=0;P<T-1;P+=1){var W=0;v.isDark(I,P)&&(W+=1),v.isDark(I+1,P)&&(W+=1),v.isDark(I,P+1)&&(W+=1),v.isDark(I+1,P+1)&&(W+=1),(W==0||W==4)&&(E+=3)}for(var I=0;I<T;I+=1)for(var P=0;P<T-6;P+=1)v.isDark(I,P)&&!v.isDark(I,P+1)&&v.isDark(I,P+2)&&v.isDark(I,P+3)&&v.isDark(I,P+4)&&!v.isDark(I,P+5)&&v.isDark(I,P+6)&&(E+=40);for(var P=0;P<T;P+=1)for(var I=0;I<T-6;I+=1)v.isDark(I,P)&&!v.isDark(I+1,P)&&v.isDark(I+2,P)&&v.isDark(I+3,P)&&v.isDark(I+4,P)&&!v.isDark(I+5,P)&&v.isDark(I+6,P)&&(E+=40);for(var j=0,P=0;P<T;P+=1)for(var I=0;I<T;I+=1)v.isDark(I,P)&&(j+=1);var F=Math.abs(100*j/T/T-50)/5;return E+=F*10,E},w})(),r=(function(){for(var _=new Array(256),M=new Array(256),x=0;x<8;x+=1)_[x]=1<<x;for(var x=8;x<256;x+=1)_[x]=_[x-4]^_[x-5]^_[x-6]^_[x-8];for(var x=0;x<255;x+=1)M[_[x]]=x;var S={};return S.glog=function(w){if(w<1)throw"glog("+w+")";return M[w]},S.gexp=function(w){for(;w<0;)w+=255;for(;w>=256;)w-=255;return _[w]},S})();function a(_,M){if(typeof _.length>"u")throw _.length+"/"+M;var x=(function(){for(var w=0;w<_.length&&_[w]==0;)w+=1;for(var p=new Array(_.length-w+M),v=0;v<_.length-w;v+=1)p[v]=_[v+w];return p})(),S={};return S.getAt=function(w){return x[w]},S.getLength=function(){return x.length},S.multiply=function(w){for(var p=new Array(S.getLength()+w.getLength()-1),v=0;v<S.getLength();v+=1)for(var T=0;T<w.getLength();T+=1)p[v+T]^=r.gexp(r.glog(S.getAt(v))+r.glog(w.getAt(T)));return a(p,0)},S.mod=function(w){if(S.getLength()-w.getLength()<0)return S;for(var p=r.glog(S.getAt(0))-r.glog(w.getAt(0)),v=new Array(S.getLength()),T=0;T<S.getLength();T+=1)v[T]=S.getAt(T);for(var T=0;T<w.getLength();T+=1)v[T]^=r.gexp(r.glog(w.getAt(T))+p);return a(v,0).mod(w)},S}var l=(function(){var _=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(w,p){var v={};return v.totalCount=w,v.dataCount=p,v},x={},S=function(w,p){switch(p){case t.L:return _[(w-1)*4+0];case t.M:return _[(w-1)*4+1];case t.Q:return _[(w-1)*4+2];case t.H:return _[(w-1)*4+3];default:return}};return x.getRSBlocks=function(w,p){var v=S(w,p);if(typeof v>"u")throw"bad rs block @ typeNumber:"+w+"/errorCorrectionLevel:"+p;for(var T=v.length/3,E=[],I=0;I<T;I+=1)for(var P=v[I*3+0],L=v[I*3+1],N=v[I*3+2],B=0;B<P;B+=1)E.push(M(L,N));return E},x})(),h=function(){var _=[],M=0,x={};return x.getBuffer=function(){return _},x.getAt=function(S){var w=Math.floor(S/8);return(_[w]>>>7-S%8&1)==1},x.put=function(S,w){for(var p=0;p<w;p+=1)x.putBit((S>>>w-p-1&1)==1)},x.getLengthInBits=function(){return M},x.putBit=function(S){var w=Math.floor(M/8);_.length<=w&&_.push(0),S&&(_[w]|=128>>>M%8),M+=1},x},o=function(_){var M=e.MODE_NUMBER,x=_,S={};S.getMode=function(){return M},S.getLength=function(v){return x.length},S.write=function(v){for(var T=x,E=0;E+2<T.length;)v.put(w(T.substring(E,E+3)),10),E+=3;E<T.length&&(T.length-E==1?v.put(w(T.substring(E,E+1)),4):T.length-E==2&&v.put(w(T.substring(E,E+2)),7))};var w=function(v){for(var T=0,E=0;E<v.length;E+=1)T=T*10+p(v.charAt(E));return T},p=function(v){if("0"<=v&&v<="9")return v.charCodeAt(0)-48;throw"illegal char :"+v};return S},c=function(_){var M=e.MODE_ALPHA_NUM,x=_,S={};S.getMode=function(){return M},S.getLength=function(p){return x.length},S.write=function(p){for(var v=x,T=0;T+1<v.length;)p.put(w(v.charAt(T))*45+w(v.charAt(T+1)),11),T+=2;T<v.length&&p.put(w(v.charAt(T)),6)};var w=function(p){if("0"<=p&&p<="9")return p.charCodeAt(0)-48;if("A"<=p&&p<="Z")return p.charCodeAt(0)-65+10;switch(p){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+p}};return S},f=function(_){var M=e.MODE_8BIT_BYTE,x=_,S=n.stringToBytes(_),w={};return w.getMode=function(){return M},w.getLength=function(p){return S.length},w.write=function(p){for(var v=0;v<S.length;v+=1)p.put(S[v],8)},w},u=function(_){var M=e.MODE_KANJI,x=_,S=n.stringToBytesFuncs.SJIS;if(!S)throw"sjis not supported.";(function(v,T){var E=S(v);if(E.length!=2||(E[0]<<8|E[1])!=T)throw"sjis not supported."})("\u53CB",38726);var w=S(_),p={};return p.getMode=function(){return M},p.getLength=function(v){return~~(w.length/2)},p.write=function(v){for(var T=w,E=0;E+1<T.length;){var I=(255&T[E])<<8|255&T[E+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(E+1)+"/"+I;I=(I>>>8&255)*192+(I&255),v.put(I,13),E+=2}if(E<T.length)throw"illegal char at "+(E+1)},p},g=function(){var _=[],M={};return M.writeByte=function(x){_.push(x&255)},M.writeShort=function(x){M.writeByte(x),M.writeByte(x>>>8)},M.writeBytes=function(x,S,w){S=S||0,w=w||x.length;for(var p=0;p<w;p+=1)M.writeByte(x[p+S])},M.writeString=function(x){for(var S=0;S<x.length;S+=1)M.writeByte(x.charCodeAt(S))},M.toByteArray=function(){return _},M.toString=function(){var x="";x+="[";for(var S=0;S<_.length;S+=1)S>0&&(x+=","),x+=_[S];return x+="]",x},M},y=function(){var _=0,M=0,x=0,S="",w={},p=function(T){S+=String.fromCharCode(v(T&63))},v=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return w.writeByte=function(T){for(_=_<<8|T&255,M+=8,x+=1;M>=6;)p(_>>>M-6),M-=6},w.flush=function(){if(M>0&&(p(_<<6-M),_=0,M=0),x%3!=0)for(var T=3-x%3,E=0;E<T;E+=1)S+="="},w.toString=function(){return S},w},b=function(_){var M=_,x=0,S=0,w=0,p={};p.read=function(){for(;w<8;){if(x>=M.length){if(w==0)return-1;throw"unexpected end of file./"+w}var T=M.charAt(x);if(x+=1,T=="=")return w=0,-1;if(T.match(/^\s$/))continue;S=S<<6|v(T.charCodeAt(0)),w+=6}var E=S>>>w-8&255;return w-=8,E};var v=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return p},d=function(_,M){var x=_,S=M,w=new Array(_*M),p={};p.setPixel=function(I,P,L){w[P*x+I]=L},p.write=function(I){I.writeString("GIF87a"),I.writeShort(x),I.writeShort(S),I.writeByte(128),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(255),I.writeByte(255),I.writeByte(255),I.writeString(","),I.writeShort(0),I.writeShort(0),I.writeShort(x),I.writeShort(S),I.writeByte(0);var P=2,L=T(P);I.writeByte(P);for(var N=0;L.length-N>255;)I.writeByte(255),I.writeBytes(L,N,255),N+=255;I.writeByte(L.length-N),I.writeBytes(L,N,L.length-N),I.writeByte(0),I.writeString(";")};var v=function(I){var P=I,L=0,N=0,B={};return B.write=function(q,W){if(q>>>W)throw"length over";for(;L+W>=8;)P.writeByte(255&(q<<L|N)),W-=8-L,q>>>=8-L,N=0,L=0;N=q<<L|N,L=L+W},B.flush=function(){L>0&&P.writeByte(N)},B},T=function(I){for(var P=1<<I,L=(1<<I)+1,N=I+1,B=E(),q=0;q<P;q+=1)B.add(String.fromCharCode(q));B.add(String.fromCharCode(P)),B.add(String.fromCharCode(L));var W=g(),j=v(W);j.write(P,N);var F=0,J=String.fromCharCode(w[F]);for(F+=1;F<w.length;){var oe=String.fromCharCode(w[F]);F+=1,B.contains(J+oe)?J=J+oe:(j.write(B.indexOf(J),N),B.size()<4095&&(B.size()==1<<N&&(N+=1),B.add(J+oe)),J=oe)}return j.write(B.indexOf(J),N),j.write(L,N),j.flush(),W.toByteArray()},E=function(){var I={},P=0,L={};return L.add=function(N){if(L.contains(N))throw"dup key:"+N;I[N]=P,P+=1},L.size=function(){return P},L.indexOf=function(N){return I[N]},L.contains=function(N){return typeof I[N]<"u"},L};return p},m=function(_,M,x){for(var S=d(_,M),w=0;w<M;w+=1)for(var p=0;p<_;p+=1)S.setPixel(p,w,x(p,w));var v=g();S.write(v);for(var T=y(),E=v.toByteArray(),I=0;I<E.length;I+=1)T.writeByte(E[I]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Bh.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof zh=="object"&&(Vh.exports=n())})(function(){return Bh})});_e();_e();var Wh=lp(Gh(),1),Rt=n=>document.getElementById(n),El="#9fd8fa",Hh="#f8fdff",qh="#081e39",Cl='"PingFang SC","Microsoft Yahei",system-ui,sans-serif',hp={day:"\u65E5\u5149",night:"\u591C\u573A",gold:"\u9EC4\u660F",dawn:"\u6668\u5149",cloud:"\u9634\u5929",breaks:"\u4E91\u9699\u5149"};function up(n){let e=(0,Wh.default)(0,"M");e.addData(n),e.make();let t=e.getModuleCount(),i=document.createElement("canvas"),s=10;i.width=i.height=(t+8)*s;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,i.width,i.height),r.fillStyle=qh;for(let a=0;a<t;a++)for(let l=0;l<t;l++)e.isDark(a,l)&&r.fillRect((4+l)*s,(4+a)*s,s,s);return{c:i,n:t+8}}function fp(n,e){let t=document.createElement("canvas"),i=n.canvas,s=1560,r=Math.max(690,Math.min(1580,Math.round(s*i.height/i.width)));t.width=s,t.height=r+462;let a=t.getContext("2d",{alpha:!1}),l=(_,M,x,S,w)=>{a.fillStyle=w,a.fillRect(_,M,x,S)},h=(_,M,x,S,w,p=1024)=>{a.fillStyle=w,a.font=S,a.fillText(_,M,x,p)};l(0,0,s,r+462,qh),a.imageSmoothingQuality="high",n.draw();let o=Math.max(s/i.width,r/i.height);a.drawImage(i,(s-o*i.width)*.5,(r-o*i.height)*.5,i.width*o,i.height*o),l(0,r,s,10,El);let c=document.querySelector("button.identity img");c.complete&&c.naturalWidth&&a.drawImage(c,59,r+63,116,116),h("ETIHAD STADIUM",201,r+128,"800 81px Con,sans-serif",Hh);let f=n.observation,u=f?f.date.replaceAll("-",".")+"  "+String(Math.floor(f.minutes/60)).padStart(2,"0")+":"+String(f.minutes%60).padStart(2,"0"):hp[n.timeOfDay]||"";h("MANCHESTER    /    2026\u201327     \u2022     3D FAN TOUR",204,r+170,"600 29px Num,sans-serif",El);let g=Rt("location").textContent,y=Rt("locRow").textContent;h(g,60,r+272,"650 61px "+Cl,Hh,652),h([y,u].filter(Boolean).join("   \xB7   "),62,r+335,"500 38px "+Cl,El,1003),l(62,r+367,998,2,"#315372"),h("\u626B\u7801\u6253\u5F00\u8FD9\u4E2A\u89C6\u89D2     /     \u7403\u8FF7\u5236\u4F5C\uFF0C\u975E\u5165\u573A\u51ED\u8BC1",62,r+422,"500 31px "+Cl,"#c8dbe9"),a.imageSmoothingEnabled=!1;let b=Math.floor(354/e.n)*e.n,d=s-231-b*.5,m=r+235-b*.5;return l(s-460,r+51,2,361,"#315372"),a.drawImage(e.c,Math.round(d),Math.round(m),b,b),t}function Xh({url:n,w:e,host:t,inline:i,btn:s,copy:r,toast:a}){let l=n.slice(n.indexOf("#")),h=typeof navigator.share=="function";t.innerHTML='<div class="switcher shareModes"><button id="viewCard" aria-pressed="true" class="active">\u89C6\u89D2\u5361</button><button id="scanCard" aria-pressed="false">\u626B\u7801\u6253\u5F00</button></div><div id="postcard"><img id="gameCard" alt="\u5F53\u524D\u673A\u4F4D\u7684\u7403\u573A\u89C6\u89D2\u5361"><img id="codeCard" alt="\u626B\u7801\u8FDB\u5165\u7403\u573A" hidden></div><div class="cardOps"><a id="saveCard" download="Etihad-3D.jpg">\u4FDD\u5B58\u89C6\u89D2\u5361</a>'+(h?'<button id="nativeShare">\u7CFB\u7EDF\u5206\u4EAB</button>':"")+'</div><p class="small">\u670B\u53CB\u6253\u5F00\u94FE\u63A5\u6216\u626B\u63CF\u4E8C\u7EF4\u7801\uFF0C\u5C31\u80FD\u4ECE\u8FD9\u4E2A\u89C6\u89D2\u8FDB\u5165\u7403\u573A\u3002</p><input readonly id="shareField" aria-label="\u5F53\u524D\u89C6\u89D2\u94FE\u63A5"><button class="primary" data-act="copy">\u590D\u5236\u94FE\u63A5</button>'+(i?'<details class="privateCode"><summary>\u79BB\u7EBF\u4F20\u9012\u89C6\u89D2</summary><p class="small">\u628A\u89C6\u89D2\u7801\u548C\u7F51\u9875\u6587\u4EF6\u4E00\u8D77\u53D1\u7ED9\u670B\u53CB\u3002\u5728\u6B64\u7C98\u8D34\u89C6\u89D2\u7801\u6216\u5B8C\u6574\u94FE\u63A5\u5373\u53EF\u79BB\u7EBF\u6253\u5F00\u3002</p><input id="shareCode" aria-label="\u8F93\u5165\u89C6\u89D2\u7801" placeholder="#v=\u2026"><div class="actRow"><button id="copyCode">\u590D\u5236\u79BB\u7EBF\u7801</button>'+s("openCode","\u6253\u5F00\u89C6\u89D2","eye")+"</div></details>":""),Rt("shareField").value=n,Rt("shareField").onclick=()=>Rt("shareField").select(),i&&(Rt("copyCode").onclick=async()=>{await r(l)?a("\u5DF2\u590D\u5236\u79BB\u7EBF\u89C6\u89D2\u7801"):Rt("shareCode")&&(Rt("shareCode").value=l,Rt("shareCode").select(),a("\u8BF7\u590D\u5236\u9009\u4E2D\u7684\u89C6\u89D2\u7801"))}),h&&(Rt("nativeShare").onclick=async()=>{try{await navigator.share({title:"\u4F0A\u8482\u54C8\u5FB7\u7403\u573A \xB7 "+Rt("location").textContent,url:n})}catch(o){o.name!=="AbortError"&&a("\u53EF\u4EE5\u4F7F\u7528\u4E0B\u65B9\u7684\u590D\u5236\u94FE\u63A5")}});try{let o=up(n),c=g=>{for(let[y,b]of[["viewCard",!g],["scanCard",g]])Rt(y).setAttribute("aria-pressed",String(b)),Rt(y).classList.toggle("active",b);Rt("codeCard").hidden=!g,Rt("gameCard").hidden=g};Rt("viewCard").onclick=()=>c(!1),Rt("scanCard").onclick=()=>c(!0),Rt("codeCard").src=o.c.toDataURL();let u=fp(e,o).toDataURL("image/jpeg",.962);Rt("gameCard").src=u,Rt("saveCard").href=u}catch{t.querySelector(".shareModes").remove(),Rt("postcard").remove(),t.querySelector(".cardOps").remove(),t.querySelector(".small").textContent="\u590D\u5236\u94FE\u63A5\u540E\uFF0C\u670B\u53CB\u5C31\u80FD\u4ECE\u8FD9\u4E2A\u89C6\u89D2\u8FDB\u5165\u7403\u573A\u3002"}}_e();_e();_e();_e();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bu=0,ic=1,wu=2;var Sr=1,Mu=2,Ls=3,Cn=0,Yt=1,st=2,Zn=0,Ns=1,Tr=2,nc=3,sc=4,Su=5;var jn=100,Tu=101,Au=102,Eu=103,Cu=104,Ru=200,Iu=201,Pu=202,Du=203,rc=204,ac=205,Lu=206,Nu=207,Uu=208,Fu=209,Ou=210,ku=211,Bu=212,zu=213,Vu=214,Ea=0,Ca=1,Ra=2,Ms=3,Ia=4,Pa=5,Da=6,La=7,oc=0,Gu=1,Hu=2,Ji=0,lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300,pn=301,Rn=302,Ar=303,Er=304,Ss=1e3,qi=1001,Na=1002,Je=1003,eo=1004;var gc=1005;var mt=1006,Wu=1007;var ri=1008;var Bt=1009,vc=1010,xc=1011,Us=1012,to=1013,It=1014,ai=1015,Zt=1016,io=1017,no=1018,Jn=1020,yc=35902,_c=35899,bc=1021,wc=1022,oi=1023,Yi=1026,$i=1027,Fs=1028,so=1029,In=1030,ro=1031;var ao=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,Dr=37490,vo=37491,xo=37808,yo=37809,_o=37810,bo=37811,wo=37812,Mo=37813,So=37814,To=37815,Ao=37816,Eo=37817,Co=37818,Ro=37819,Io=37820,Po=37821,Do=36492,Lo=36494,No=36495,Uo=36283,Fo=36284,Lr=36285,Oo=36286;var lr=2300,Ua=2301,Sa=2302,Jl=2303,$l=2400,Kl=2401,Ql=2402;var qu=3200;var Mc=0,Xu=1,mn="",vi="srgb",cr="srgb-linear",hr="linear",dt="srgb";var Ta=7680;var Yu=519,Zu=512,ju=513,Ju=514,Sc=515,$u=516,Ku=517,Tc=518,Ac=519,Qu=35044,li=35048;var Ec="300 es",Mi=2e3,ur=2001;function dp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var pp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pp.Float16Array=Float16Array);function mp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=Ts("canvas");return n.style.display="block",n}var Yh={},As=null;function Cc(...n){let e="THREE."+n.shift();As?As("log",e,...n):console.log(e,...n)}function tf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=tf(n);let e="THREE."+n.shift();if(As)As("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function He(...n){n=tf(n);let e="THREE."+n.shift();if(As)As("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xi(...n){let e=n.join(" ");e in Yh||(Yh[e]=!0,We(...n))}function nf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var sf={[Ea]:Ea,[Ra]:Da,[Ia]:Ia,[Ms]:Pa,[Ca]:Ca,[Da]:Ra,[La]:La,[Pa]:Ms},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,ar=Math.PI/180,Es=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Rc(n,e){return(n%e+e)%e}function gp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function vp(n,e,t){return n!==e?(t-n)/(e-n):0}function or(n,e,t){return(1-t)*n+t*e}function xp(n,e,t,i){return or(n,e,1-Math.exp(-t*i))}function yp(n,e=1){return e-Math.abs(Rc(n,e*2)-e)}function _p(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mp(n,e){return n+Math.random()*(e-n)}function Sp(n){return n*(.5-Math.random())}function Tp(n){n!==void 0&&(Zh=n);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ap(n){return n*ar}function Ep(n){return n*Es}function Cp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Nr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ip(n,e,t,i,s){let r=Math.cos,a=Math.sin,l=r(t/2),h=a(t/2),o=r((e+i)/2),c=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),g=r((i-e)/2),y=a((i-e)/2);switch(s){case"XYX":n.set(l*c,h*f,h*u,l*o);break;case"YZY":n.set(h*u,l*c,h*f,l*o);break;case"ZXZ":n.set(h*f,h*u,l*c,l*o);break;case"XZX":n.set(l*c,h*y,h*g,l*o);break;case"YXY":n.set(h*g,l*c,h*y,l*o);break;case"ZYZ":n.set(h*y,h*g,l*c,l*o);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function af(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ai={DEG2RAD:ar,RAD2DEG:Es,generateUUID:Os,clamp:at,euclideanModulo:Rc,mapLinear:gp,inverseLerp:vp,lerp:or,damp:xp,pingpong:yp,smoothstep:_p,smootherstep:bp,randInt:wp,randFloat:Mp,randFloatSpread:Sp,seededRandom:Tp,degToRad:Ap,radToDeg:Ep,isPowerOfTwo:Cp,ceilPowerOfTwo:Rp,floorPowerOfTwo:Nr,setQuaternionFromProperEuler:Ip,normalize:af,denormalize:rf},Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var qe=Uc,ji=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let h=i[s+0],o=i[s+1],c=i[s+2],f=i[s+3],u=r[a+0],g=r[a+1],y=r[a+2],b=r[a+3];if(f!==b||h!==u||o!==g||c!==y){let d=h*u+o*g+c*y+f*b;d<0&&(u=-u,g=-g,y=-y,b=-b,d=-d);let m=1-l;if(d<.9995){let _=Math.acos(d),M=Math.sin(_);m=Math.sin(m*_)/M,l=Math.sin(l*_)/M,h=h*m+u*l,o=o*m+g*l,c=c*m+y*l,f=f*m+b*l}else{h=h*m+u*l,o=o*m+g*l,c=c*m+y*l,f=f*m+b*l;let _=1/Math.sqrt(h*h+o*o+c*c+f*f);h*=_,o*=_,c*=_,f*=_}}e[t]=h,e[t+1]=o,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],h=i[s+1],o=i[s+2],c=i[s+3],f=r[a],u=r[a+1],g=r[a+2],y=r[a+3];return e[t]=l*y+c*f+h*g-o*u,e[t+1]=h*y+c*u+o*f-l*g,e[t+2]=o*y+c*g+l*u-h*f,e[t+3]=c*y-l*f-h*u-o*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,o=l(i/2),c=l(s/2),f=l(r/2),u=h(i/2),g=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=u*c*f+o*g*y,this._y=o*g*f-u*c*y,this._z=o*c*y+u*g*f,this._w=o*c*f-u*g*y;break;case"YXZ":this._x=u*c*f+o*g*y,this._y=o*g*f-u*c*y,this._z=o*c*y-u*g*f,this._w=o*c*f+u*g*y;break;case"ZXY":this._x=u*c*f-o*g*y,this._y=o*g*f+u*c*y,this._z=o*c*y+u*g*f,this._w=o*c*f-u*g*y;break;case"ZYX":this._x=u*c*f-o*g*y,this._y=o*g*f+u*c*y,this._z=o*c*y-u*g*f,this._w=o*c*f+u*g*y;break;case"YZX":this._x=u*c*f+o*g*y,this._y=o*g*f+u*c*y,this._z=o*c*y-u*g*f,this._w=o*c*f-u*g*y;break;case"XZY":this._x=u*c*f-o*g*y,this._y=o*g*f-u*c*y,this._z=o*c*y+u*g*f,this._w=o*c*f+u*g*y;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],o=t[2],c=t[6],f=t[10],u=i+l+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(c-h)*g,this._y=(r-o)*g,this._z=(a-s)*g}else if(i>l&&i>f){let g=2*Math.sqrt(1+i-l-f);this._w=(c-h)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+o)/g}else if(l>f){let g=2*Math.sqrt(1+l-i-f);this._w=(r-o)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(h+c)/g}else{let g=2*Math.sqrt(1+f-i-l);this._w=(a-s)/g,this._x=(r+o)/g,this._y=(h+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,o=t._z,c=t._w;return this._x=i*c+a*l+s*o-r*h,this._y=s*c+a*h+r*l-i*o,this._z=r*c+a*o+i*h-s*l,this._w=a*c-i*l-s*h-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let h=1-t;if(l<.9995){let o=Math.acos(l),c=Math.sin(o);h=Math.sin(h*o)/c,t=Math.sin(t*o)/c,this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+i*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,o=2*(a*s-l*i),c=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+h*o+a*f-l*c,this.y=i+h*c+l*o-r*f,this.z=s+h*f+r*c-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-i*h,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var G=Fc,Rl=new G,jh=new ji,Oc=class Oc{constructor(e,t,i,s,r,a,l,h,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,h,o)}set(e,t,i,s,r,a,l,h,o){let c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=h,c[6]=i,c[7]=a,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],h=i[6],o=i[1],c=i[4],f=i[7],u=i[2],g=i[5],y=i[8],b=s[0],d=s[3],m=s[6],_=s[1],M=s[4],x=s[7],S=s[2],w=s[5],p=s[8];return r[0]=a*b+l*_+h*S,r[3]=a*d+l*M+h*w,r[6]=a*m+l*x+h*p,r[1]=o*b+c*_+f*S,r[4]=o*d+c*M+f*w,r[7]=o*m+c*x+f*p,r[2]=u*b+g*_+y*S,r[5]=u*d+g*M+y*w,r[8]=u*m+g*x+y*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8];return t*a*c-t*l*o-i*r*c+i*l*h+s*r*o-s*a*h}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8],f=c*a-l*o,u=l*h-c*r,g=o*r-a*h,y=t*f+i*u+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return e[0]=f*b,e[1]=(s*o-c*i)*b,e[2]=(l*i-s*a)*b,e[3]=u*b,e[4]=(c*t-s*h)*b,e[5]=(s*r-l*t)*b,e[6]=g*b,e[7]=(i*h-o*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let h=Math.cos(r),o=Math.sin(r);return this.set(i*h,i*o,-i*(h*a+o*l)+a+e,-s*o,s*h,-s*(-o*a+h*l)+l+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var Ye=Oc,Il=new Ye,Jh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:e,whitePoint:i,transfer:hr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var lt=Pp();function un(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=Ts("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=un(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(un(t[i]/255)*255):t[i]=un(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Lp=0,Dl=new G,ni=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=mt,a=ri,l=oi,h=Bt,o=n.DEFAULT_ANISOTROPY,c=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Os(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=h,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=mc;ni.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,h=e.elements,o=h[0],c=h[4],f=h[8],u=h[1],g=h[5],y=h[9],b=h[2],d=h[6],m=h[10];if(Math.abs(c-u)<.01&&Math.abs(f-b)<.01&&Math.abs(y-d)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+b)<.1&&Math.abs(y+d)<.1&&Math.abs(o+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(o+1)/2,x=(g+1)/2,S=(m+1)/2,w=(c+u)/4,p=(f+b)/4,v=(y+d)/4;return M>x&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=p/i):x>S?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=v/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=p/r,s=v/r),this.set(i,s,r,t),this}let _=Math.sqrt((d-y)*(d-y)+(f-b)*(f-b)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(d-y)/_,this.y=(f-b)/_,this.z=(u-c)/_,this.w=Math.acos((o+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var it=kc,Oa=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=e,h.height=t,h.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gt=class extends Oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fr=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qa=class Qa{constructor(e,t,i,s,r,a,l,h,o,c,f,u,g,y,b,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,h,o,c,f,u,g,y,b,d)}set(e,t,i,s,r,a,l,h,o,c,f,u,g,y,b,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=h,m[2]=o,m[6]=c,m[10]=f,m[14]=u,m[3]=g,m[7]=y,m[11]=b,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qa().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),o=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*c,g=a*f,y=l*c,b=l*f;t[0]=h*c,t[4]=-h*f,t[8]=o,t[1]=g+y*o,t[5]=u-b*o,t[9]=-l*h,t[2]=b-u*o,t[6]=y+g*o,t[10]=a*h}else if(e.order==="YXZ"){let u=h*c,g=h*f,y=o*c,b=o*f;t[0]=u+b*l,t[4]=y*l-g,t[8]=a*o,t[1]=a*f,t[5]=a*c,t[9]=-l,t[2]=g*l-y,t[6]=b+u*l,t[10]=a*h}else if(e.order==="ZXY"){let u=h*c,g=h*f,y=o*c,b=o*f;t[0]=u-b*l,t[4]=-a*f,t[8]=y+g*l,t[1]=g+y*l,t[5]=a*c,t[9]=b-u*l,t[2]=-a*o,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let u=a*c,g=a*f,y=l*c,b=l*f;t[0]=h*c,t[4]=y*o-g,t[8]=u*o+b,t[1]=h*f,t[5]=b*o+u,t[9]=g*o-y,t[2]=-o,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let u=a*h,g=a*o,y=l*h,b=l*o;t[0]=h*c,t[4]=b-u*f,t[8]=y*f+g,t[1]=f,t[5]=a*c,t[9]=-l*c,t[2]=-o*c,t[6]=g*f+y,t[10]=u-b*f}else if(e.order==="XZY"){let u=a*h,g=a*o,y=l*h,b=l*o;t[0]=h*c,t[4]=-f,t[8]=o*c,t[1]=u*f+b,t[5]=a*c,t[9]=g*f-y,t[2]=y*f-g,t[6]=l*c,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Np,e,Up)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),yn.crossVectors(i,mi),yn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),yn.crossVectors(i,mi)),yn.normalize(),Kr.crossVectors(mi,yn),s[0]=yn.x,s[4]=Kr.x,s[8]=mi.x,s[1]=yn.y,s[5]=Kr.y,s[9]=mi.y,s[2]=yn.z,s[6]=Kr.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],h=i[8],o=i[12],c=i[1],f=i[5],u=i[9],g=i[13],y=i[2],b=i[6],d=i[10],m=i[14],_=i[3],M=i[7],x=i[11],S=i[15],w=s[0],p=s[4],v=s[8],T=s[12],E=s[1],I=s[5],P=s[9],L=s[13],N=s[2],B=s[6],q=s[10],W=s[14],j=s[3],F=s[7],J=s[11],oe=s[15];return r[0]=a*w+l*E+h*N+o*j,r[4]=a*p+l*I+h*B+o*F,r[8]=a*v+l*P+h*q+o*J,r[12]=a*T+l*L+h*W+o*oe,r[1]=c*w+f*E+u*N+g*j,r[5]=c*p+f*I+u*B+g*F,r[9]=c*v+f*P+u*q+g*J,r[13]=c*T+f*L+u*W+g*oe,r[2]=y*w+b*E+d*N+m*j,r[6]=y*p+b*I+d*B+m*F,r[10]=y*v+b*P+d*q+m*J,r[14]=y*T+b*L+d*W+m*oe,r[3]=_*w+M*E+x*N+S*j,r[7]=_*p+M*I+x*B+S*F,r[11]=_*v+M*P+x*q+S*J,r[15]=_*T+M*L+x*W+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],o=e[13],c=e[2],f=e[6],u=e[10],g=e[14],y=e[3],b=e[7],d=e[11],m=e[15],_=h*g-o*u,M=l*g-o*f,x=l*u-h*f,S=a*g-o*c,w=a*u-h*c,p=a*f-l*c;return t*(b*_-d*M+m*x)-i*(y*_-d*S+m*w)+s*(y*M-b*S+m*p)-r*(y*x-b*w+d*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],o=e[6],c=e[10];return t*(a*c-l*o)-i*(r*c-l*h)+s*(r*o-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],o=e[7],c=e[8],f=e[9],u=e[10],g=e[11],y=e[12],b=e[13],d=e[14],m=e[15],_=t*l-i*a,M=t*h-s*a,x=t*o-r*a,S=i*h-s*l,w=i*o-r*l,p=s*o-r*h,v=c*b-f*y,T=c*d-u*y,E=c*m-g*y,I=f*d-u*b,P=f*m-g*b,L=u*m-g*d,N=_*L-M*P+x*I+S*E-w*T+p*v;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(l*L-h*P+o*I)*B,e[1]=(s*P-i*L-r*I)*B,e[2]=(b*p-d*w+m*S)*B,e[3]=(u*w-f*p-g*S)*B,e[4]=(h*E-a*L-o*T)*B,e[5]=(t*L-s*E+r*T)*B,e[6]=(d*x-y*p-m*M)*B,e[7]=(c*p-u*x+g*M)*B,e[8]=(a*P-l*E+o*v)*B,e[9]=(i*E-t*P-r*v)*B,e[10]=(y*w-b*x+m*_)*B,e[11]=(f*x-c*w-g*_)*B,e[12]=(l*T-a*I-h*v)*B,e[13]=(t*I-i*T+s*v)*B,e[14]=(b*M-y*S-d*_)*B,e[15]=(c*S-f*M+u*_)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,h=e.z,o=r*a,c=r*l;return this.set(o*a+i,o*l-s*h,o*h+s*l,0,o*l+s*h,c*l+i,c*h-s*a,0,o*h-s*l,c*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,o=r+r,c=a+a,f=l+l,u=r*o,g=r*c,y=r*f,b=a*c,d=a*f,m=l*f,_=h*o,M=h*c,x=h*f,S=i.x,w=i.y,p=i.z;return s[0]=(1-(b+m))*S,s[1]=(g+x)*S,s[2]=(y-M)*S,s[3]=0,s[4]=(g-x)*w,s[5]=(1-(u+m))*w,s[6]=(d+_)*w,s[7]=0,s[8]=(y+M)*p,s[9]=(d-_)*p,s[10]=(1-(u+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),l=ls.set(s[4],s[5],s[6]).length(),h=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let o=1/a,c=1/l,f=1/h;return Di.elements[0]*=o,Di.elements[1]*=o,Di.elements[2]*=o,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,t.setFromRotationMatrix(Di),i.x=a,i.y=l,i.z=h,this}makePerspective(e,t,i,s,r,a,l=Mi,h=!1){let o=this.elements,c=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),g=(i+s)/(i-s),y,b;if(h)y=r/(a-r),b=a*r/(a-r);else if(l===Mi)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===ur)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=f,o[9]=g,o[13]=0,o[2]=0,o[6]=0,o[10]=y,o[14]=b,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Mi,h=!1){let o=this.elements,c=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),g=-(i+s)/(i-s),y,b;if(h)y=1/(a-r),b=a/(a-r);else if(l===Mi)y=-2/(a-r),b=-(a+r)/(a-r);else if(l===ur)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=f,o[9]=0,o[13]=g,o[2]=0,o[6]=0,o[10]=y,o[14]=b,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qa.prototype.isMatrix4=!0;var je=Qa,ls=new G,Di=new je,Np=new G(0,0,0),Up=new G(1,1,1),yn=new G,Kr=new G,mi=new G,Kh=new je,Qh=new ji,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],o=s[5],c=s[9],f=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(h,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fp=0,eu=new G,cs=new ji,an=new je,Qr=new G,er=new G,Op=new G,kp=new ji,tu=new G(1,0,0),iu=new G(0,1,0),nu=new G(0,0,1),su={type:"added"},Bp={type:"removed"},hs={type:"childadded",child:null},Ll={type:"childremoved",child:null},Nl=!0,Ul=!0,Wt=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Oi,i=new ji,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ye}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qr.copy(e):Qr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(er,Qr,this.up):an.lookAt(Qr,er,this.up),this.quaternion.setFromRotationMatrix(an),s&&(an.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(an),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),hs.child=e,this.dispatchEvent(hs),hs.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let o=0,c=h.length;o<c;o++){let f=h[o];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,o=this.material.length;h<o;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),o=a(e.textures),c=a(e.images),f=a(e.shapes),u=a(e.skeletons),g=a(e.animations),y=a(e.nodes);l.length>0&&(i.geometries=l),h.length>0&&(i.materials=h),o.length>0&&(i.textures=o),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(l){let h=[];for(let o in l){let c=l[o];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};Wt.DEFAULT_UP=new G(0,1,0);var Wn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zp={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let b of e.hand.values()){let d=t.getJointPose(b,i),m=this._getHandJoint(o,b);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let c=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],u=c.position.distanceTo(f.position),g=.02,y=.005;o.inputState.pinching&&u>g+y?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&u<=g-y&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Rc(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return lt.workingToColorSpace(ei.copy(this),e),Math.round(at(ei.r*255,0,255))*65536+Math.round(at(ei.g*255,0,255))*256+Math.round(at(ei.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(ei.copy(this),t);let i=ei.r,s=ei.g,r=ei.b,a=Math.max(i,s,r),l=Math.min(i,s,r),h,o,c=(l+a)/2;if(l===a)h=0,o=0;else{let f=a-l;switch(o=c<=.5?f/(a+l):f/(2-a-l),a){case i:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-i)/f+2;break;case r:h=(i-s)/f+4;break}h/=6}return e.h=h,e.s=o,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(ei.copy(this),t),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=vi){lt.workingToColorSpace(ei.copy(this),e);let t=ei.r,i=ei.g,s=ei.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Bn),Li.s===0&&(Li.h=Bn.h),Bn.s===0&&(Bn.h=Li.h);let i=or(Li.h,Bn.h,t),s=or(Li.s,Bn.s,t),r=or(Li.l,Bn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new nt;nt.NAMES=of;var si=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new G,on=new G,Ol=new G,ln=new G,us=new G,fs=new G,ru=new G,kl=new G,Bl=new G,zl=new G,Vl=new it,Gl=new it,Hl=new it,pr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),on.subVectors(i,t),Ol.subVectors(e,t);let a=Ni.dot(Ni),l=Ni.dot(on),h=Ni.dot(Ol),o=on.dot(on),c=on.dot(Ol),f=a*o-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(o*h-l*c)*u,y=(a*c-l*h)*u;return r.set(1-g-y,y,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,i,s,r,a,l,h){return this.getBarycoord(e,t,i,s,ln)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ln.x),h.addScaledVector(a,ln.y),h.addScaledVector(l,ln.z),h)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vl.setScalar(0),Gl.setScalar(0),Hl.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,i),Hl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),on.subVectors(e,t),Ni.cross(on).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),on.subVectors(this.a,this.b),Ni.cross(on).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;us.subVectors(s,i),fs.subVectors(r,i),kl.subVectors(e,i);let h=us.dot(kl),o=fs.dot(kl);if(h<=0&&o<=0)return t.copy(i);Bl.subVectors(e,s);let c=us.dot(Bl),f=fs.dot(Bl);if(c>=0&&f<=c)return t.copy(s);let u=h*f-c*o;if(u<=0&&h>=0&&c<=0&&h-c>0)return a=h/(h-c),t.copy(i).addScaledVector(us,a);zl.subVectors(e,r);let g=us.dot(zl),y=fs.dot(zl);if(y>=0&&g<=y)return t.copy(r);let b=g*o-h*y;if(b<=0&&o>=0&&y<=0)return l=o/(o-y),t.copy(i).addScaledVector(fs,l);let d=c*y-g*f;if(d<=0&&f-c>=0&&g-y>=0)return ru.subVectors(r,s),l=(f-c)/(f-c+(g-y)),t.copy(s).addScaledVector(ru,l);let m=1/(d+b+u);return a=b*m,l=u*m,t.copy(i).addScaledVector(us,a).addScaledVector(fs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),ta.subVectors(this.max,tr),ds.subVectors(e.a,tr),ps.subVectors(e.b,tr),ms.subVectors(e.c,tr),!Wl(Vp,ds,ps,ms,ta)))return!1;_n.subVectors(ps,ds),bn.subVectors(ms,ps),zn.subVectors(ds,ms);let t=[0,-_n.z,_n.y,0,-bn.z,bn.y,0,-zn.z,zn.y,_n.z,0,-_n.x,bn.z,0,-bn.x,zn.z,0,-zn.x,-_n.y,_n.x,0,-bn.y,bn.x,0,-zn.y,zn.x,0];return Wl(t,ds,ps,ms,ta)?(ia.crossVectors(_n,bn),t=[ia.x,ia.y,ia.z],Wl(t,ds,ps,ms,ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cn=[new G,new G,new G,new G,new G,new G,new G,new G],Ui=new G,ea=new hi,ds=new G,ps=new G,ms=new G,_n=new G,bn=new G,zn=new G,tr=new G,ta=new G,ia=new G,Vn=new G,Vp=[1,0,0,0,1,0,0,0,1];function Wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vn.fromArray(n,r);let l=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),h=e.dot(Vn),o=t.dot(Vn),c=i.dot(Vn);if(Math.max(-Math.max(h,o,c),Math.min(h,o,c))>l)return!1}return!0}var Lt=new G,na=new qe,Gp=0,Ot=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):af(e,this.array)}};var mr=class extends Ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gr=class extends Ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var yt=class extends Ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hp=new hi,ir=new G,ql=new G,Mn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ql)),this.expandByPoint(ir.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wp=0,wi=new je,Xl=new Wt,gs=new G,gi=new hi,nr=new hi,Hi=new G,sa=new G,ra=new G,ui=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,gi.min),ra.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];nr.setFromBufferAttribute(l),this.morphTargetsRelative?(sa.addVectors(gi.min,nr.min),ra.addVectors(gi.max,nr.max),gi.expandByPoint(sa),gi.expandByPoint(ra)):(gi.expandByPoint(nr.min),gi.expandByPoint(nr.max))}gi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Hi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Hi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],h=this.morphTargetsRelative;for(let o=0,c=l.count;o<c;o++)Hi.fromBufferAttribute(l,o),h&&(gs.fromBufferAttribute(e,o),Hi.add(gs)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],h=[],o=new Uint8Array(i.count);for(let T=0;T<i.count;T++)l[T]=new G,h[T]=new G;let c=new G,f=new G,u=new G,g=new qe,y=new qe,b=new qe,d=new G,m=new G;function _(T,E,I){o[T]=o[E]=o[I]=1,c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,I),g.fromBufferAttribute(r,T),y.fromBufferAttribute(r,E),b.fromBufferAttribute(r,I),f.sub(c),u.sub(c),y.sub(g),b.sub(g);let P=1/(y.x*b.y-b.x*y.y);isFinite(P)&&(d.copy(f).multiplyScalar(b.y).addScaledVector(u,-y.y).multiplyScalar(P),m.copy(u).multiplyScalar(y.x).addScaledVector(f,-b.x).multiplyScalar(P),l[T].add(d),l[E].add(d),l[I].add(d),h[T].add(m),h[E].add(m),h[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,E=M.length;T<E;++T){let I=M[T],P=I.start,L=I.count;for(let N=P,B=Math.min(e.count,P+L);N<B;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new G,S=new G,w=new G,p=new G;function v(T){w.fromBufferAttribute(s,T),p.copy(w);let E=l[T];x.copy(E),x.sub(w.multiplyScalar(w.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),S.crossVectors(p,E);let P=S.dot(h[T])<0?-1:1;a.setXYZW(T,x.x,x.y,x.z,P)}for(let T=0,E=i.count;T<E;++T)o[T]&&v(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,l=new G,h=new G,o=new G,c=new G,f=new G;if(e)for(let u=0,g=e.count;u<g;u+=3){let y=e.getX(u+0),b=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,d),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),o.fromBufferAttribute(i,d),l.add(c),h.add(c),o.add(c),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(b,h.x,h.y,h.z),i.setXYZ(d,o.x,o.y,o.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function e(l,h){let o=l.array,c=l.itemSize,f=l.normalized,u=new o.constructor(h.length*c),g=0,y=0;for(let b=0,d=h.length;b<d;b++){l.isInterleavedBufferAttribute?g=h[b]*l.data.stride+l.offset:g=h[b]*c;for(let m=0;m<c;m++)u[y++]=o[g++]}return new Ot(u,c,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let h=s[l],o=e(h,i);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let h=[],o=r[l];for(let c=0,f=o.length;c<f;c++){let u=o[c],g=e(u,i);h.push(g)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let o in h)h[o]!==void 0&&(e[o]=h[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let h in i){let o=i[h];e.data.attributes[h]=o.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let o=this.morphAttributes[h],c=[];for(let f=0,u=o.length;f<u;f++){let g=o[f];c.push(g.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let o in s){let c=s[o];this.setAttribute(o,c.clone(t))}let r=e.morphAttributes;for(let o in r){let c=[],f=r[o];for(let u=0,g=f.length;u<g;u++)c.push(f[u].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,c=a.length;o<c;o++){let f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new G,qp=new G,Xp=new Ye,Fi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yl.subVectors(i,t).cross(qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xp.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yp=0,qn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Ns,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hn=new G,Zl=new G,aa=new G,oa=new G,Xn=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),l=oa.dot(this.direction),h=-oa.dot(aa),o=oa.lengthSq(),c=Math.abs(1-a*a),f,u,g,y;if(c>0)if(f=a*h-l,u=a*l-h,y=r*c,f>=0)if(u>=-y)if(u<=y){let b=1/c;f*=b,u*=b,g=f*(f+a*u+2*l)+u*(a*f+u+2*h)+o}else u=r,f=Math.max(0,-(a*u+l)),g=-f*f+u*(u+2*h)+o;else u=-r,f=Math.max(0,-(a*u+l)),g=-f*f+u*(u+2*h)+o;else u<=-y?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-h),r),g=-f*f+u*(u+2*h)+o):u<=y?(f=0,u=Math.min(Math.max(-r,-h),r),g=u*(u+2*h)+o):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-h),r),g=-f*f+u*(u+2*h)+o);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),g=-f*f+u*(u+2*h)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zl).addScaledVector(aa,u),g}intersectSphere(e,t){if(e.radius<0)return null;hn.subVectors(e.center,this.origin);let i=hn.dot(this.direction),s=hn.dot(hn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,h=i+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,h,o=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return o>=0?(i=(e.min.x-u.x)*o,s=(e.max.x-u.x)*o):(i=(e.max.x-u.x)*o,s=(e.min.x-u.x)*o),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-u.z)*f,h=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,h=(e.min.z-u.z)*f),i>h||l>s)||((l>i||i!==i)&&(i=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,h=l.x,o=l.y,c=l.z,f=e.x-a.x,u=e.y-a.y,g=e.z-a.z,y=t.x-a.x,b=t.y-a.y,d=t.z-a.z,m=i.x-a.x,_=i.y-a.y,M=i.z-a.z,x=Math.abs(h),S=Math.abs(o),w=Math.abs(c),p,v,T,E,I,P,L,N,B,q,W,j;if(x>=S&&x>=w?(T=h,P=f,B=y,j=m,h>=0?(p=o,v=c,E=u,I=g,L=b,N=d,q=_,W=M):(p=c,v=o,E=g,I=u,L=d,N=b,q=M,W=_)):S>=w?(T=o,P=u,B=b,j=_,o>=0?(p=c,v=h,E=g,I=f,L=d,N=y,q=M,W=m):(p=h,v=c,E=f,I=g,L=y,N=d,q=m,W=M)):(T=c,P=g,B=d,j=M,c>=0?(p=h,v=o,E=f,I=u,L=y,N=b,q=m,W=_):(p=o,v=h,E=u,I=f,L=b,N=y,q=_,W=m)),T===0)return null;let F=p/T,J=v/T,oe=1/T,me=E-F*P,Ie=I-J*P,ee=L-F*B,k=N-J*B,X=q-F*j,O=W-J*j,z=X*k-O*ee,K=me*O-Ie*X,le=ee*Ie-k*me;if(s){if(z<0||K<0||le<0)return null}else if((z<0||K<0||le<0)&&(z>0||K>0||le>0))return null;let re=z+K+le;if(re===0)return null;let pe=oe*(z*P+K*B+le*j);return(re>0?pe<0:pe>0)?null:this.at(pe/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Is=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new je,Gn=new Xn,la=new Mn,ou=new G,ca=new G,ha=new G,ua=new G,lu=new G,cu=new G,hu=new G,fa=new qe,da=new qe,pa=new qe,jl=new it,ma=new it,uu=new G,ga=new G,ct=class extends Wt{constructor(e=new ui,t=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(a&&h){ma.setScalar(0);for(let o=0,c=a.length;o<c;o++){let f=h[o];f!==0&&(jl.fromBufferAttribute(a[o],t),l?ma.addScaledVector(jl,f):ma.addScaledVector(jl.sub(i),f))}i.add(ma)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(la.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(la,ou)===null||Gn.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(au),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,o=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let d=u[y],m=a[d.materialIndex],_=Math.max(d.start,g.start),M=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let x=_,S=M;x<S;x+=3){let w=l.getX(x),p=l.getX(x+1),v=l.getX(x+2);s=va(this,m,e,i,o,c,f,w,p,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let d=y,m=b;d<m;d+=3){let _=l.getX(d),M=l.getX(d+1),x=l.getX(d+2);s=va(this,a,e,i,o,c,f,_,M,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let d=u[y],m=a[d.materialIndex],_=Math.max(d.start,g.start),M=Math.min(h.count,Math.min(d.start+d.count,g.start+g.count));for(let x=_,S=M;x<S;x+=3){let w=x,p=x+1,v=x+2;s=va(this,m,e,i,o,c,f,w,p,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(h.count,g.start+g.count);for(let d=y,m=b;d<m;d+=3){let _=d,M=d+1,x=d+2;s=va(this,a,e,i,o,c,f,_,M,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Zp(n,e,t,i,s,r,a,l){let h;if(e.side===Yt?h=i.intersectTriangle(a,r,s,!0,l):h=i.intersectTriangle(s,r,a,e.side===Cn,l),h===null)return null;ga.copy(l),ga.applyMatrix4(n.matrixWorld);let o=t.ray.origin.distanceTo(ga);return o<t.near||o>t.far?null:{distance:o,point:ga.clone(),object:n}}function va(n,e,t,i,s,r,a,l,h,o){n.getVertexAttribute("position",l,ca),n.getVertexAttribute("position",h,ha),n.getVertexAttribute("position",o,ua);let c=Zp(n,e,t,i,ca,ha,ua,uu);if(c){let f=new G;pr.getBarycoord(uu,ca,ha,ua,f),s&&(n.getVertexAttribute("uv",l,fa),n.getVertexAttribute("uv",h,da),n.getVertexAttribute("uv",o,pa),c.uv=new qe().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),r&&(n.getVertexAttribute("uv1",l,fa),n.getVertexAttribute("uv1",h,da),n.getVertexAttribute("uv1",o,pa),c.uv1=new qe().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),a&&(n.getVertexAttribute("normal",l,lu),n.getVertexAttribute("normal",h,cu),n.getVertexAttribute("normal",o,hu),c.normal=new G().addScaledVector(lu,f.x).addScaledVector(cu,f.y).addScaledVector(hu,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:l,b:h,c:o,normal:new G,materialIndex:0};pr.getNormal(ca,ha,ua,u.normal),c.face=u,c.barycoord=f}return c}var Yn=class extends ni{constructor(e=null,t=1,i=1,s,r,a,l,h,o=Je,c=Je,f,u){super(null,a,l,h,o,c,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class extends Ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new je,fu=new je,xa=[],du=new hi,jp=new je,sr=new ct,rr=new Mn,Si=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tt(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vs),du.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vs),rr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),fu.multiplyMatrices(i,vs),sr.matrixWorld=fu,sr.raycast(e,xa);for(let a=0,l=xa.length;a<l;a++){let h=xa[a];h.instanceId=r,h.object=this,t.push(h)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(s*this.count),s,this.count,Fs,ai));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<i.length;o++)a+=i[o];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=l,r.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hn=new Mn,Jp=new qe(.5,.5),ya=new G,fn=class{constructor(e=new Fi,t=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],o=r[3],c=r[4],f=r[5],u=r[6],g=r[7],y=r[8],b=r[9],d=r[10],m=r[11],_=r[12],M=r[13],x=r[14],S=r[15];if(s[0].setComponents(o-a,g-c,m-y,S-_).normalize(),s[1].setComponents(o+a,g+c,m+y,S+_).normalize(),s[2].setComponents(o+l,g+f,m+b,S+M).normalize(),s[3].setComponents(o-l,g-f,m-b,S-M).normalize(),i)s[4].setComponents(h,u,d,x).normalize(),s[5].setComponents(o-h,g-u,m-d,S-x).normalize();else if(s[4].setComponents(o-h,g-u,m-d,S-x).normalize(),t===Mi)s[5].setComponents(o+h,g+u,m+d,S+x).normalize();else if(t===ur)s[5].setComponents(h,u,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){Hn.center.set(0,0,0);let t=Jp.distanceTo(e.center);return Hn.radius=.7071067811865476+t,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new je,Ba=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fn),i[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vr=class extends ni{constructor(e=[],t=pn,i,s,r,a,l,h,o,c){super(e,t,i,s,r,a,l,h,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var kt=class extends ni{constructor(e,t,i=It,s,r,a,l=Je,h=Je,o,c=Yi,f=1){if(c!==Yi&&c!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,l,h,c,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xr=class extends kt{constructor(e,t=It,i=pn,s,r,a=Je,l=Je,h,o=Yi){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,r,a,l,h,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ps=class n extends ui{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],o=[],c=[],f=[],u=0,g=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(f,2));function y(b,d,m,_,M,x,S,w,p,v,T){let E=x/p,I=S/v,P=x/2,L=S/2,N=w/2,B=p+1,q=v+1,W=0,j=0,F=new G;for(let J=0;J<q;J++){let oe=J*I-L;for(let me=0;me<B;me++){let Ie=me*E-P;F[b]=Ie*_,F[d]=oe*M,F[m]=N,o.push(F.x,F.y,F.z),F[b]=0,F[d]=0,F[m]=w>0?1:-1,c.push(F.x,F.y,F.z),f.push(me/p),f.push(1-J/v),W+=1}}for(let J=0;J<v;J++)for(let oe=0;oe<p;oe++){let me=u+oe+B*J,Ie=u+oe+B*(J+1),ee=u+(oe+1)+B*(J+1),k=u+(oe+1)+B*J;h.push(me,Ie,k),h.push(Ie,ee,k),j+=6}l.addGroup(g,j,T),g+=j,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dn=class n extends ui{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),h=Math.floor(s),o=l+1,c=h+1,f=e/l,u=t/h,g=[],y=[],b=[],d=[];for(let m=0;m<c;m++){let _=m*u-a;for(let M=0;M<o;M++){let x=M*f-r;y.push(x,-_,0),b.push(0,0,1),d.push(M/l),d.push(1-m/h)}}for(let m=0;m<h;m++)for(let _=0;_<l;_++){let M=_+o*m,x=_+o*(m+1),S=_+1+o*(m+1),w=_+1+o*m;g.push(M,x,w),g.push(x,S,w)}this.setIndex(g),this.setAttribute("position",new yt(y,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class n extends ui{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let h=Math.min(a+l,Math.PI),o=0,c=[],f=new G,u=new G,g=[],y=[],b=[],d=[];for(let m=0;m<=i;m++){let _=[],M=m/i,x=a+M*l,S=e*Math.cos(x),w=Math.sqrt(e*e-S*S),p=0;m===0&&a===0?p=.5/t:m===i&&h===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let T=v/t,E=s+T*r;f.x=-w*Math.cos(E),f.y=S,f.z=w*Math.sin(E),y.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),d.push(T+p,1-M),_.push(o++)}c.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let M=c[m][_+1],x=c[m][_],S=c[m+1][_],w=c[m+1][_+1];(m!==0||a>0)&&g.push(M,x,w),(m!==i-1||h<Math.PI)&&g.push(x,S,w)}this.setIndex(g),this.setAttribute("position",new yt(y,3)),this.setAttribute("normal",new yt(b,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ti(n){let e={};for(let t=0;t<n.length;t++){let i=$n(n[t]);for(let s in i)e[s]=i[s]}return e}function mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var lf={clone:$n,merge:ti},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$n(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new it().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},za=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ti=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _a(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Sn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,l=2*t-i;break;case Ql:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,h=2*i-t;break;case Ql:a=1,h=i+s[1]-s[0];break;default:a=e-1,h=t}let o=(i-t)*.5,c=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(h-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,y=(i-t)/(s-t),b=y*y,d=b*y,m=-u*d+2*u*b-u*y,_=(1+u)*d+(-1.5-2*u)*b+(-.5+u)*y+1,M=(-1-g)*d+(1.5+g)*b+.5*y,x=g*d-g*b;for(let S=0;S!==l;++S)r[S]=m*a[c+S]+_*a[o+S]+M*a[h+S]+x*a[f+S];return r}},Ha=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=(i-t)/(s-t),f=1-c;for(let u=0;u!==l;++u)r[u]=a[o+u]*f+a[h+u]*c;return r}},Wa=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Sn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,o=h-l,c=this.inTangents,f=this.outTangents;if(!c||!f){let y=(i-t)/(s-t),b=1-y;for(let d=0;d!==l;++d)r[d]=a[o+d]*b+a[h+d]*y;return r}let u=l*2,g=e-1;for(let y=0;y!==l;++y){let b=a[o+y],d=a[h+y],m=g*u+y*2,_=f[m],M=f[m+1],x=e*u+y*2,S=c[x],w=c[x+1],p=tm(i,t,_,S,s);r[y]=cf(p,b,M,w,d)}return r}};function cf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function em(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function tm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=cf(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let h=em(r,e,t,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_a(e.settings)&&(i.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;_a(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_a(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let h=i[l];if(typeof h=="number"&&isNaN(h)){He("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){He("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(s!==void 0&&mp(s))for(let l=0,h=s.length;l!==h;++l){let o=s[l];if(isNaN(o)){He("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let l=1;l<r;++l){let h=!1,o=e[l],c=e[l+1];if(o!==c&&(l!==1||o!==e[0]))if(s)h=!0;else{let f=l*i,u=f-i,g=f+i;for(let y=0;y!==i;++y){let b=t[f+y];if(b!==t[u+y]||b!==t[g+y]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let f=l*i,u=a*i;for(let g=0;g!==i;++g)t[u+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,h=a*i,o=0;o!==i;++o)t[h+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function vu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ua;var Tn=class extends xi{constructor(e,t,i){super(e,t,i)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=lr;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Xa.prototype.ValueTypeName="color";var Ya=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(i-t)/(s-t),o=e*l;for(let c=o+l;o!==c;o+=4)ji.slerpFlat(r,0,a,o-l,a,o,h);return r}},br=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends xi{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=lr;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="vector";var Aa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xu(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ja=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,h,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){l++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,l),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,f){return o.push(c,f),this},this.removeHandler=function(c){let f=o.indexOf(c);return f!==-1&&o.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=o.length;f<u;f+=2){let g=o[f],y=o[f+1];if(g.global&&(g.lastIndex=0),g.test(c))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Ja,Ds=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,$a=class extends Ds{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Aa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ys.get(a);f===void 0&&(f=[],ys.set(a,f)),f.push({onLoad:t,onError:s})}return a}let l=Ts("img");function h(){c(),t&&t(this);let f=ys.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onLoad&&g.onLoad(this)}ys.delete(this),r.manager.itemEnd(e)}function o(f){c(),s&&s(f),Aa.remove(`image:${e}`);let u=ys.get(this)||[];for(let g=0;g<u.length;g++){let y=u[g];y.onError&&y.onError(f)}ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){l.removeEventListener("load",h,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",h,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Aa.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var wr=class extends Ds{constructor(e){super(e)}load(e,t,i,s){let r=new ni,a=new $a(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ba=new G,wa=new ji,Wi=new G,Mr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,wa,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ba,wa,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wn=new G,yu=new qe,_u=new qe,Xt=class extends Mr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,yu,_u),t.subVectors(_u,yu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*i/o,s*=a.width/h,i*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fi=class extends Mr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=c*this.view.offsetY,h=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var di=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _s=-90,bs=1,En=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(_s,bs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(_s,bs,e,t);r.layers=this.layers,this.add(r);let a=new Xt(_s,bs,e,t);a.layers=this.layers,this.add(a);let l=new Xt(_s,bs,e,t);l.layers=this.layers,this.add(l);let h=new Xt(_s,bs,e,t);h.layers=this.layers,this.add(h);let o=new Xt(_s,bs,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,h]=t;for(let o of t)this.remove(o);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,o,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,u,g),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ka=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",im=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",nm="[^"+Dc.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",Lc),rm=/(WCOD+)?/.source.replace("WCOD",nm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),lm=new RegExp("^"+sm+rm+am+om+"$"),cm=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],ec=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(im,"")}static parseTrackName(e){let t=lm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let h=i(l.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(i)||Ma.includes(t.objectIndex)||Ma.includes(s)||Ma.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let o=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===o){o=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(o!==void 0){if(e[o]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;He("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=ec;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);var Bc=class Bc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var tc=Bc;function Nc(n,e,t,i){let s=hm(i);switch(t){case bc:return n*e;case Fs:return n*e/s.components*s.byteLength;case so:return n*e/s.components*s.byteLength;case In:return n*e*2/s.components*s.byteLength;case ro:return n*e*2/s.components*s.byteLength;case wc:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case ao:return n*e*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(n,16)*Math.max(e,8)/4;case oo:case co:return Math.max(n,8)*Math.max(e,8)/2;case uo:case fo:case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case Dr:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case Lo:case No:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uo:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lr:case Oo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(n){switch(n){case Bt:case vc:return{byteLength:1,components:1};case Us:case xc:case Zt:return{byteLength:2,components:1};case io:case no:return{byteLength:2,components:4};case It:case to:case ai:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Df(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fm(n){let e=new WeakMap;function t(h,o){let c=h.array,f=h.usage,u=c.byteLength,g=n.createBuffer();n.bindBuffer(o,g),n.bufferData(o,c,f),h.onUploadCallback();let y;if(c instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)y=n.HALF_FLOAT;else if(c instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)y=n.SHORT;else if(c instanceof Uint32Array)y=n.UNSIGNED_INT;else if(c instanceof Int32Array)y=n.INT;else if(c instanceof Int8Array)y=n.BYTE;else if(c instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:y,bytesPerElement:c.BYTES_PER_ELEMENT,version:h.version,size:u}}function i(h,o,c){let f=o.array,u=o.updateRanges;if(n.bindBuffer(c,h),u.length===0)n.bufferSubData(c,0,f);else{u.sort(s);let g=0;for(let y=1;y<u.length;y++){let b=u[g],d=u[y];d.start<=b.start+b.count+1?b.count=Math.max(b.count,d.start+d.count-b.start):(++g,u[g]=d)}u.length=g+1;for(let y=0,b=u.length;y<b;y++){let d=u[y];n.bufferSubData(c,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(h,o){return h.start-o.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let o=e.get(h);o&&(n.deleteBuffer(o.buffer),e.delete(h))}function l(h,o){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let f=e.get(h);(!f||f.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let c=e.get(h);if(c===void 0)e.set(h,t(h,o));else if(c.version<h.version){if(c.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,h,o),c.version=h.version}}return{get:r,remove:a,update:l}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:vm,alphatest_pars_fragment:xm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:bm,batching_vertex:wm,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Dm,color_pars_fragment:Lm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:km,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:jm,fog_pars_vertex:Jm,fog_fragment:$m,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:i0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:_0,map_particle_fragment:b0,map_particle_pars_fragment:w0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:D0,normal_pars_vertex:L0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:j0,shadowmap_vertex:J0,shadowmask_pars_fragment:$0,skinbase_vertex:K0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ig,specularmap_pars_fragment:ng,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:vg,depth_vert:xg,depth_frag:yg,distance_vert:_g,distance_frag:bg,equirect_vert:wg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Dg,meshnormal_frag:Lg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:kg,meshtoon_frag:Bg,points_vert:zg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:qg},Kn=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Zn});r.uniforms.tEquirect.value=t;let a=new ct(s,r),l=t.minFilter;return t.minFilter===ri&&(t.minFilter=mt),new En(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new En(1,10,null),this._boxMesh=new ct(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===pn||e.mapping===Rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(n,e,t){return new Kn(n,{minFilter:ri,generateMipmaps:e,type:Zt,colorSpace:cr,depthBuffer:t})}function Bs(n,e,t){return new Qe({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Yt,blending:Zn,depthTest:!1,depthWrite:!1})}function uf(n){return Bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(n){return Bs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,df=256,Yg=512,Gc=class{constructor(e){this._cubeMapGenerator=new zo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nr(6/r),16),Xg),l=Math.min(2*a,df),h=2/l,o=2/a,c=Math.max(Math.sqrt(Math.max(r*r-o*o/3-h*h/6,0)),.25*o);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vo(a,!1,!1),i.texture.minFilter=mt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*c/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pn||e.mapping===Rn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nr(s),df),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Qi={basic:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ti([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ti([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ti([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ti([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ti([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ti([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:ti([Ee.common,Ee.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:ti([Ee.lights,Ee.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qi.physical={uniforms:ti([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var ko={r:0,b:0,g:0},jg=new je,Lf=new Ye;Lf.set(-1,0,0,0,1,0,0,0,1);function Jg(n,e,t,i,s,r){let a=new nt(0),l=s===!0?0:1,h,o,c=null,f=0,u=null,g=new WeakMap,y=null;function b(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let p=w.mapping;(p===pn||p===Rn||p===Ar||p===Er)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=d(S):w=e.get(w)}return w}function d(S){let w=S.background,p=g.get(S);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(S,p));let v=S.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==v){let T=w.image;if(!(T&&(w.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;y===null&&(y=new Gc(n)),p.renderTarget=y.fromTexture(w,v,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function m(S){let w=!1,p=b(S);p===null?M(a,l):p&&p.isColor&&(M(p,1),w=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,w){let p=b(w);p&&p.isCubeTexture?(o===void 0&&(o=new ct(new Ps(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$n(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(v,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=p,o.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Lf),o.material.toneMapped=lt.getTransfer(p.colorSpace)!==dt,(c!==p||f!==p.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,c=p,f=p.version,u=n.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):p&&p.isTexture&&(h===void 0&&(h=new ct(new dn(2,2),new Qe({name:"BackgroundMaterial",uniforms:$n(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=p,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=lt.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),h.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||f!==p.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=p,f=p.version,u=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function M(S,w){S.getRGB(ko,Pc(n)),t.buffers.color.setClear(ko.r,ko.g,ko.b,w,r)}function x(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),g=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),l=w,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,M(a,l)},render:m,addToRenderList:_,dispose:x}}function $g(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(I,P,L,N,B){let q=!1,W=f(I,N,L,P);r!==W&&(r=W,o(r.object)),q=g(I,N,L,B),q&&y(I,N,L,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(I,P,L,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function h(){return n.createVertexArray()}function o(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function f(I,P,L,N){let B=N.wireframe===!0,q=i[P.id];q===void 0&&(q={},i[P.id]=q);let W=I.isInstancedMesh===!0?I.id:0,j=q[W];j===void 0&&(j={},q[W]=j);let F=j[L.id];F===void 0&&(F={},j[L.id]=F);let J=F[B];return J===void 0&&(J=u(h()),F[B]=J),J}function u(I){let P=[],L=[],N=[];for(let B=0;B<t;B++)P[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:I,attributes:{},index:null}}function g(I,P,L,N){let B=r.attributes,q=P.attributes,W=0,j=L.getAttributes();for(let F in j)if(j[F].location>=0){let oe=B[F],me=q[F];if(me===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(me=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(me=I.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function y(I,P,L,N){let B={},q=P.attributes,W=0,j=L.getAttributes();for(let F in j)if(j[F].location>=0){let oe=q[F];oe===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),B[F]=me,W++}r.attributes=B,r.attributesNum=W,r.index=N}function b(){let I=r.newAttributes;for(let P=0,L=I.length;P<L;P++)I[P]=0}function d(I){m(I,0)}function m(I,P){let L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;L[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),B[I]!==P&&(n.vertexAttribDivisor(I,P),B[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)P[L]!==I[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function M(I,P,L,N,B,q,W){W===!0?n.vertexAttribIPointer(I,P,L,B,q):n.vertexAttribPointer(I,P,L,N,B,q)}function x(I,P,L,N){b();let B=N.attributes,q=L.getAttributes(),W=P.defaultAttributeValues;for(let j in q){let F=q[j];if(F.location>=0){let J=B[j];if(J===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let oe=J.normalized,me=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;let ee=Ie.buffer,k=Ie.type,X=Ie.bytesPerElement,O=k===n.INT||k===n.UNSIGNED_INT||J.gpuType===to;if(J.isInterleavedBufferAttribute){let z=J.data,K=z.isInterleavedBuffer===!0?z.stride:z.itemSize,le=J.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let re=0;re<F.locationSize;re++)m(F.location+re,z.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let re=0;re<F.locationSize;re++)d(F.location+re);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let re=0;re<F.locationSize;re++)M(F.location+re,me/F.locationSize,k,oe,K*X,(le+me/F.locationSize*re)*X,O)}else{if(J.isInstancedBufferAttribute){for(let z=0;z<F.locationSize;z++)m(F.location+z,J.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let z=0;z<F.locationSize;z++)d(F.location+z);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let z=0;z<F.locationSize;z++)M(F.location+z,me/F.locationSize,k,oe,me*X,me/F.locationSize*z*X,O)}}else if(W!==void 0){let oe=W[j];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(F.location,oe);break;case 3:n.vertexAttrib3fv(F.location,oe);break;case 4:n.vertexAttrib4fv(F.location,oe);break;default:n.vertexAttrib1fv(F.location,oe)}}}}_()}function S(){T();for(let I in i){let P=i[I];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let W in q)c(q[W].object),delete q[W];delete N[B]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let L in P){let N=P[L];for(let B in N){let q=N[B];for(let W in q)c(q[W].object),delete q[W];delete N[B]}}delete i[I.id]}function p(I){for(let P in i){let L=i[P];for(let N in L){let B=L[N];if(B[I.id]===void 0)continue;let q=B[I.id];for(let W in q)c(q[W].object),delete q[W];delete B[I.id]}}}function v(I){for(let P in i){let L=i[P],N=I.isInstancedMesh===!0?I.id:0,B=L[N];if(B!==void 0){for(let q in B){let W=B[q];for(let j in W)c(W[j].object),delete W[j];delete B[q]}delete L[N],Object.keys(L).length===0&&delete i[P]}}}function T(){E(),a=!0,r!==s&&(r=s,o(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:d,disableUnusedAttributes:_}}function Kg(n,e,t){let i;function s(h){i=h}function r(h,o){n.drawArrays(i,h,o),t.update(o,i,1)}function a(h,o,c){c!==0&&(n.drawArraysInstanced(i,h,o,c),t.update(o,i,c))}function l(h,o,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,o,0,c);let u=0;for(let g=0;g<c;g++)u+=o[g];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Qg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==oi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let v=p===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Bt&&p!==ai&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",c=h(o);c!==o&&(We("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:w}}function ev(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Fi,l=new Ye,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||i!==0||s;return s=u,i=f.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,g){let y=f.clippingPlanes,b=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||y===null||y.length===0||r&&!d)r?c(null):o();else{let _=r?0:i,M=_*4,x=m.clippingState||null;h.value=x,x=c(y,u,M,g);for(let S=0;S!==M;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function o(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,u,g,y){let b=f!==null?f.length:0,d=null;if(b!==0){if(d=h.value,y!==!0||d===null){let m=g+b*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,x=g;M!==b;++M,x+=4)a.copy(f[M]).applyMatrix4(_,l),a.normal.toArray(d,x),d[x+3]=a.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,d}}var pf=256,tv=3,iv=20,Nf=256,Uf=16,nv=3,sv=new G,rv=new nt,Go=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=sv}=r,h=this._renderer;this._setSize(a);let o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let f=h.autoClear,u=h.autoClearColor,g=h.autoClearDepth,y=h.autoClearStencil,b=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(e.background=h.getClearColor(rv));let d=new En(i,s,c);return d.position.copy(l),d.update(h,e),h.autoClear=f,h.autoClearColor=u,h.autoClearDepth=g,h.autoClearStencil=y,e.background=b,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,Nr(e))}_fromTexture(e,t){e.mapping===pn||e.mapping===Rn?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Vo(e,!1,!1),i=Math.log2(e)-tv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=av(),this._integrationMaterial=ov());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-nv)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function av(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function ov(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function lv(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iv}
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
	`)}function cv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ar||g===Er)if(e.has(u)){let y=e.get(u).texture;return l(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let b=new Kn(y.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",o),l(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,y=g===Ar||g===Er,b=g===pn||g===Rn;if(y||b){let d=t.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Go(n)),d=y?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let _=u.image;return y&&_&&_.height>0||b&&_&&h(_)?(i===null&&(i=new Go(n)),d=y?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",c),d.texture):null}}}return u}function l(u,g){return g===Ar?u.mapping=pn:g===Er&&(u.mapping=Rn),u}function h(u){let g=0,y=6;for(let b=0;b<y;b++)u[b]!==void 0&&g++;return g===y}function o(u){let g=u.target;g.removeEventListener("dispose",o);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function c(u){let g=u.target;g.removeEventListener("dispose",c);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function hv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xi("WebGLRenderer: "+i+" extension not supported."),s}}}function uv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(e.remove(b),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function o(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function c(y){let b=y.attributes;for(let d in b)e.update(b[d],n.ARRAY_BUFFER)}function f(y){let b=y.index,d=y.attributes.position,m=0;if(d===void 0)return;let _=b!==null?b.count:d.count-1,M=d.count>=65535?gr:mr,x=new M(Math.ceil(_/3)*6,1),S=x.array;if(b!==null){let p=b.array;m=b.version;for(let v=0,T=0;v<_;v+=3){let E=p[v+0],I=p[v+1],P=p[v+2];S[T++]=E,S[T++]=I,S[T++]=I,S[T++]=P,S[T++]=P,S[T++]=E}}else{m=d.version;for(let p=0,v=0;p<_;p+=3){let T=p+0,E=p+1,I=p+2;S[v++]=T,S[v++]=E,S[v++]=E,S[v++]=I,S[v++]=I,S[v++]=T}}x.version=m;let w=r.get(y);w&&e.remove(w),r.set(y,x)}function u(y){let b=r.get(y);if(b){let d=y.index;d!==null&&b.version<d.version&&f(y)}else f(y);return r.get(y)}function g(){for(let y in s){let b=s[y].deref();b!==void 0&&h(b)}}return{get:o,update:c,getWireframeAttribute:u,dispose:g}}function fv(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function h(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function o(f,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,f*a,g),t.update(u,i,g))}function c(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,g);let b=0;for(let d=0;d<g;d++)b+=u[d];t.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=o,this.renderMultiDraw=c}function dv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pv(n,e,t){let i=new WeakMap,s=new it;function r(a,l,h){let o=a.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(l);if(u===void 0||u.count!==f){let T=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let g=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;g===!0&&(M=1),y===!0&&(M=2),b===!0&&(M=3);let x=l.attributes.position.count*M,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*S*4*f),p=new fr(w,x,S,f);p.type=ai,p.needsUpdate=!0;let v=M*4;for(let E=0;E<f;E++){let I=d[E],P=m[E],L=_[E],N=x*S*4*E;for(let B=0;B<I.count;B++){let q=B*v;g===!0&&(s.fromBufferAttribute(I,B),w[N+q+0]=s.x,w[N+q+1]=s.y,w[N+q+2]=s.z,w[N+q+3]=0),y===!0&&(s.fromBufferAttribute(P,B),w[N+q+4]=s.x,w[N+q+5]=s.y,w[N+q+6]=s.z,w[N+q+7]=0),b===!0&&(s.fromBufferAttribute(L,B),w[N+q+8]=s.x,w[N+q+9]=s.y,w[N+q+10]=s.z,w[N+q+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new qe(x,S)},i.set(l,u),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<o.length;b++)g+=o[b];let y=l.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",o)}h.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function mv(n,e,t,i,s){let r=new WeakMap;function a(o){let c=s.render.frame,f=o.geometry,u=e.get(o,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",h)===!1&&o.addEventListener("dispose",h),r.get(o)!==c&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,c))),o.isSkinnedMesh){let g=o.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return u}function l(){r=new WeakMap}function h(o){let c=o.target;c.removeEventListener("dispose",h),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:l}}var gv={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,i,s,r){let a=new gt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,o=null,c=new ui;c.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(c,f),g=new fi(-1,1,1,-1,0,1),y=null,b=null,d=!1,m,_=null,M=[],x=!1,S=performance.now();this.setSize=function(w,p){a.setSize(w,p),l!==null&&l.setSize(w,p),h!==null&&h.setSize(w,p);for(let v=0;v<M.length;v++){let T=M[v];T.setSize&&T.setSize(w,p)}},this.setEffects=function(w){M=w,x=M.length>0&&M[0].isRenderPass===!0;let p=a.width,v=a.height;M.length>0&&l===null&&(l=new gt(p,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),h=new gt(p,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(E=>E.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&o===null&&(o=new kt(p,v),r===!0&&(o.format=$i,o.type=Jn)),a.dispose(),a.depthTexture=T?o:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(p,v),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(w,p){if(d||w.toneMapping===Ji&&M.length===0)return!1;if(_=p,p!==null){let v=p.width,T=p.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return x},this.end=function(w){w.toneMapping=m,d=!0;let p=performance.now(),v=(p-S)/1e3;S=p;let T=a,E=l;for(let I=0;I<M.length;I++){let P=M[I];P.enabled!==!1&&(P.render(w,E,T,v),P.needsSwap!==!1&&(T=E,E=E===l?h:l))}if(y!==w.outputColorSpace||b!==w.toneMapping){y=w.outputColorSpace,b=w.toneMapping,f.defines={},lt.getTransfer(y)===dt&&(f.defines.SRGB_TRANSFER="");let I=gv[b];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,w.setRenderTarget(_),w.render(u,g),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),o!==null&&o.dispose(),c.dispose(),f.dispose()}}var Ff=new ni,Of=new kt(1,1),kf=new xr(1),Bf=new fr,zf=new ka,Vf=new vr,mf=[],gf=[],vf=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wo(n,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),Vt(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),Vt(t,i)}}function Sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Vt(t,i)}}function Tv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function qo(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qo(Of):r=Ff,t.setTexture2D(e||r,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zf,s)}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qo(kf):r=Vf,t.setTextureCube(e||r,s)}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bf,s)}function Ov(n){switch(n){case 5126:return xv;case 35664:return yv;case 35665:return _v;case 35666:return bv;case 35674:return wv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Ev;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Iv;case 36295:return Pv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function kv(n,e){n.uniform1fv(this.addr,e)}function Bv(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function zv(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Gv(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hv(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wv(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qv(n,e){n.uniform1iv(this.addr,e)}function Xv(n,e){n.uniform2iv(this.addr,e)}function Yv(n,e){n.uniform3iv(this.addr,e)}function Zv(n,e){n.uniform4iv(this.addr,e)}function jv(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function $v(n,e){n.uniform3uiv(this.addr,e)}function Kv(n,e){n.uniform4uiv(this.addr,e)}function Qv(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qo(Of):a=Ff;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function e1(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function t1(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qo(kf):a=Vf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function i1(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function n1(n){switch(n){case 5126:return kv;case 35664:return Bv;case 35665:return zv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return jv;case 36294:return Jv;case 36295:return $v;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return i1}}var Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ov(t.type)}},Wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},zc=/(\w+)(\])?(\[|\.)?/g;function _f(n,e){n.seq.push(e),n.map[e.id]=e}function s1(n,e,t){let i=n.name,s=i.length;for(zc.lastIndex=0;;){let r=zc.exec(i),a=zc.lastIndex,l=r[1],h=r[2]==="]",o=r[3];if(h&&(l=l|0),o===void 0||o==="["&&a+2===s){_f(t,o===void 0?new Hc(l,n,e):new Wc(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new qc(l),_f(t,f)),t=f}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);s1(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],h=i[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var r1=37297,a1=0;function o1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var wf=new Ye;function l1(n){lt._getMatrix(wf,lt.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case hr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o1(n.getShaderSource(e),l)}else return r}function c1(n,e){let t=l1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h1={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};function u1(n,e){let t=h1[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new G;function f1(){lt.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function p1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function m1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Fr(n){return n!==""}function Sf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(g1,v1)}function v1(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(x1,y1)}function y1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _1={[Sr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function b1(n){return _1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w1={[Rn]:"ENVMAP_MODE_REFRACTION"};function M1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":w1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S1={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function T1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S1[n.combine]||"ENVMAP_BLENDING_NONE"}function A1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,h=b1(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=M1(t),f=T1(t),u=d1(t),g=p1(r),y=s.createProgram(),b,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),b.length>0&&(b+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),d.length>0&&(d+=`
`)):(b=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),d=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?tt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=Xc(a),a=Sf(a,t),a=Tf(a,t),l=Xc(l),l=Sf(l,t),l=Tf(l,t),a=Af(a),l=Af(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,d=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=m+b+a,M=m+d+l,x=bf(s,s.VERTEX_SHADER,_),S=bf(s,s.FRAGMENT_SHADER,M);s.attachShader(y,x),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(S)||"",N=I.trim(),B=P.trim(),q=L.trim(),W=!0,j=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,x,S);else{let F=Mf(s,x,"vertex"),J=Mf(s,S,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+F+`
`+J)}else N!==""?We("WebGLProgram: Program Info Log:",N):(B===""||q==="")&&(j=!1);j&&(E.diagnostics={runnable:W,programLog:N,vertexShader:{log:B,prefix:b},fragmentShader:{log:q,prefix:d}})}s.deleteShader(x),s.deleteShader(S),p=new ks(s,y),v=m1(s,y)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(y,r1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=S,this}var E1=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zc(e),t.set(e,i)),i}},Zc=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function C1(n){return n===In||n===Dr||n===Lr}function R1(n,e,t,i,s,r){let a=new dr,l=new Yc,h=new Set,o=[],c=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return h.add(p),p===0?"uv":`uv${p}`}function y(p,v,T,E,I,P){let L=E.fog,N=I.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||B,q),j=u[p.type],F=i.precision;p.precision!==null&&(F=i.getMaxPrecision(p.precision),F!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",F,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=J!==void 0?J.length:0,me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Ie,ee,k,X;if(j){let Ae=Qi[j];Ie=Ae.vertexShader,ee=Ae.fragmentShader}else{Ie=p.vertexShader,ee=p.fragmentShader;let Ae=l.getVertexShaderStage(p),et=l.getFragmentShaderStage(p);l.update(p,Ae,et),k=Ae.id,X=et.id}let O=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,le=I.isBatchedMesh===!0,re=!!p.map,pe=!!p.matcap,Ne=!!W,De=Ne&&W.isPMREMTexture===!0,Le=!!p.aoMap,$e=!!p.lightMap,vt=!!p.bumpMap&&p.wireframe===!1,pt=!!p.normalMap,qt=!!p.displacementMap,_t=!!p.emissiveMap,wt=!!p.metalnessMap,Pt=!!p.roughnessMap,At=p.anisotropy>0,H=p.clearcoat>0,ci=p.diffuseRoughness>0,C=p.dispersion>0,ce=p.retroreflectivity>0,Z=p.iridescence>0,Ue=p.sheen>0,Se=p.transmission>0,Re=At&&!!p.anisotropyMap,D=H&&!!p.clearcoatMap,A=H&&!!p.clearcoatNormalMap,Y=H&&!!p.clearcoatRoughnessMap,he=ci&&!!p.diffuseRoughnessMap,ae=Z&&!!p.iridescenceMap,ge=Z&&!!p.iridescenceThicknessMap,ye=Ue&&!!p.sheenColorMap,ne=Ue&&!!p.sheenRoughnessMap,ie=!!p.specularMap,xe=!!p.specularColorMap,Pe=!!p.specularIntensityMap,U=Se&&!!p.transmissionMap,se=Se&&!!p.thicknessMap,fe=!!p.gradientMap,ve=!!p.alphaMap,Me=p.alphaTest>0,Te=!!p.alphaHash,Ge=!!p.extensions,de=Ji;p.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(de=n.toneMapping);let Ke=De?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Be={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Ie,fragmentShader:ee,defines:p.defines,customVertexShaderID:k,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:F,batching:le,batchingColor:le&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:pe,envMap:Ne,envMapMode:Ne&&W.mapping,envMapPMREM:De,envMapMaxLod:De?Ke.length-1:null,envMapSize:De?Ke[0].width:null,aoMap:Le,lightMap:$e,bumpMap:vt,normalMap:pt,displacementMap:qt,emissiveMap:_t,normalMapObjectSpace:pt&&p.normalMapType===Xu,normalMapTangentSpace:pt&&p.normalMapType===Mc,packedNormalMap:pt&&p.normalMapType===Mc&&C1(p.normalMap.format),metalnessMap:wt,roughnessMap:Pt,anisotropy:At,anisotropyMap:Re,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:ci,diffuseRoughnessMap:he,dispersion:C,retroreflection:ce,iridescence:Z,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:Ue,sheenColorMap:ye,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:xe,specularIntensityMap:Pe,transmission:Se,transmissionMap:U,thicknessMap:se,gradientMap:fe,opaque:p.transparent===!1&&p.blending===Ns&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:Me,alphaHash:Te,combine:p.combine,mapUv:re&&g(p.map.channel),aoMapUv:Le&&g(p.aoMap.channel),lightMapUv:$e&&g(p.lightMap.channel),bumpMapUv:vt&&g(p.bumpMap.channel),normalMapUv:pt&&g(p.normalMap.channel),displacementMapUv:qt&&g(p.displacementMap.channel),emissiveMapUv:_t&&g(p.emissiveMap.channel),metalnessMapUv:wt&&g(p.metalnessMap.channel),roughnessMapUv:Pt&&g(p.roughnessMap.channel),anisotropyMapUv:Re&&g(p.anisotropyMap.channel),clearcoatMapUv:D&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(p.sheenRoughnessMap.channel),specularMapUv:ie&&g(p.specularMap.channel),specularColorMapUv:xe&&g(p.specularColorMap.channel),specularIntensityMapUv:Pe&&g(p.specularIntensityMap.channel),transmissionMapUv:U&&g(p.transmissionMap.channel),thicknessMapUv:se&&g(p.thicknessMap.channel),alphaMapUv:ve&&g(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pt||At),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(re||ve),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:me,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&lt.getTransfer(p.map.colorSpace)===dt,decodeVideoTextureEmissive:_t&&p.emissiveMap.isVideoTexture===!0&&lt.getTransfer(p.emissiveMap.colorSpace)===dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===st,flipSided:p.side===Yt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)v.push(T),v.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(d(v,p),m(v,p)),v.push(p.customProgramCacheKey),v.join()}function d(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function m(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let v=u[p.type],T;if(v){let E=Qi[v];T=lf.clone(E.uniforms)}else T=p.uniforms;return T}function M(p,v){let T=c.get(v);return T!==void 0?++T.usedTimes:(T=new A1(n,v,p,s),o.push(T),c.set(v,T)),T}function x(p){if(--p.usedTimes===0){let v=o.indexOf(p);o[v]=o[o.length-1],o.pop(),c.delete(p.cacheKey),p.destroy()}}function S(p){l.remove(p)}function w(){l.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:_,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:o,dispose:w}}function I1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,h){n.get(a)[l]=h}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function P1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function l(u,g,y,b,d,m){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:g,material:y,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:d,group:m},n[e]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=y,_.materialVariant=a(u),_.groupOrder=b,_.renderOrder=u.renderOrder,_.z=d,_.group=m),e++,_}function h(u,g,y,b,d,m,_){_.reversedDepth===!0&&(d=-d);let M=l(u,g,y,b,d,m);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):t.push(M)}function o(u,g,y,b,d,m){let _=l(u,g,y,b,d,m);y.transmission>0?i.unshift(_):y.transparent===!0?s.unshift(_):t.unshift(_)}function c(u,g){t.length>1&&t.sort(u||P1),i.length>1&&i.sort(g||Cf),s.length>1&&s.sort(g||Cf)}function f(){for(let u=e,g=n.length;u<g;u++){let y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:h,unshift:o,finish:f,sort:c}}function D1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Rf,n.set(i,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function L1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new nt};break;case"SpotLight":t={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U1=0;function F1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O1(n){let e=new L1,t=N1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new je,a=new je;function l(o){let c=0,f=0,u=0,g=0,y=0,b=0,d=0,m=0,_=0,M=0,x=0,S=0,w=0,p=0,v=0,T=0;o.sort(F1);for(let I=0,P=o.length;I<P;I++){let L=o[I],N=L.color,B=L.intensity,q=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===In?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=N.r*B,f+=N.g*B,u+=N.b*B;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,J=t.get(L);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[y]=J,i.sunShadowMap[y]=W;let oe=F.getViewportCount();for(let me=0;me<oe;me++)i.sunShadowMatrix[b+me]=F.getMatrix(me),i.sunShadowCascade[b+me]=F._cascadeData[me];b+=oe,y++}i.sun[g]=j,g++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,J=t.get(L);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,i.directionalShadow[d]=J,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=L.shadow.matrix,S++}i.directional[d]=j,d++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(N).multiplyScalar(B),j.distance=q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[_]=j;let F=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,F.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[_]=F.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=W,p++}_++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(N).multiplyScalar(B),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=j,M++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let F=L.shadow,J=t.get(L);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,J.shadowCameraNear=F.camera.near,J.shadowCameraFar=F.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=j,m++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(B),j.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[x]=j,x++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.sunLength!==g||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==x||E.numSunShadows!==y||E.numDirectionalShadows!==S||E.numPointShadows!==w||E.numSpotShadows!==p||E.numSpotMaps!==v)&&(i.sun.length=g,i.directional.length=d,i.spot.length=_,i.rectArea.length=M,i.point.length=m,i.hemi.length=x,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-T,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=T,E.sunLength=g,E.directionalLength=d,E.pointLength=m,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=x,E.numSunShadows=y,E.numDirectionalShadows=S,E.numPointShadows=w,E.numSpotShadows=p,E.numSpotMaps=v,i.version=U1++)}function h(o,c){let f=0,u=0,g=0,y=0,b=0,d=0,m=c.matrixWorldInverse;for(let _=0,M=o.length;_<M;_++){let x=o[_];if(x.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(x.isSpotLight){let S=i.spot[y];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),y++}else if(x.isRectAreaLight){let S=i.rectArea[b];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),g++}else if(x.isHemisphereLight){let S=i.hemi[d];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:l,setupView:h,state:i}}function If(n){let e=new O1(n),t=[],i=[],s=[];function r(f){c.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function h(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function o(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:h,setupLightsView:o,pushLight:a,pushShadow:l}}function k1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new If(n),e.set(s,[l])):r>=a.length?(l=new If(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,V1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],G1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pf=new je,Ur=new G,Vc=new G;function H1(n,e,t){let i=new fn,s=new qe,r=new qe,a=new it,l=new Ti,h=new Va,o={},c=t.maxTextureSize,f={[Cn]:Yt,[Yt]:Cn,[st]:st},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:B1,fragmentShader:z1}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let y=new ui;y.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ct(y,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(w,p,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===Mu&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Zn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=w.length;N<B;N++){let q=w[N],W=q.shadow;if(W===void 0){We("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=F,W.map===null||L===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ls){if(q.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new gt(s.x,s.y,{format:In,type:Zt,minFilter:mt,magFilter:mt,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new kt(s.x,s.y,ai),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=Yi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Je,W.map.depthTexture.magFilter=Je}else q.isPointLight?(W.map=new Kn(s.x),W.map.depthTexture=new xr(s.x,It)):(W.map=new gt(s.x,s.y),W.map.depthTexture=new kt(s.x,s.y,It)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=Yi,this.type===Sr?(W.map.depthTexture.compareFunction=F?Tc:Sc,W.map.depthTexture.minFilter=mt,W.map.depthTexture.magFilter=mt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Je,W.map.depthTexture.magFilter=Je);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let J=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,v);let oe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let me=0;me<J;me++){let Ie=W.getCamera(me);if(q.isPointLight){let ee=W.camera,k=W.matrix,X=q.distance||ee.far;X!==ee.far&&(ee.far=X,ee.updateProjectionMatrix()),Ur.setFromMatrixPosition(q.matrixWorld),ee.position.copy(Ur),Vc.copy(ee.position),Vc.add(V1[me]),ee.up.copy(G1[me]),ee.lookAt(Vc),ee.updateMatrixWorld(),k.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Pf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Pf,ee.coordinateSystem,ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,me),n.clear();else{me===0&&(n.setRenderTarget(W.map),n.clear());let ee=W.getViewport(me);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),P.viewport(a)}i=W.getFrustum(me),x(p,v,Ie,q,oe,this.type)}W.isPointLightShadow!==!0&&this.type===Ls&&_(W,v),W.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(T,E,I)};function _(w,p){let v=e.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new gt(s.x,s.y,{format:In,type:Zt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(p,null,v,u,b,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(p,null,v,g,b,null)}function M(w,p,v,T){let E=null,I=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)E=I;else if(E=v.isPointLight===!0?h:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=E.uuid,L=p.uuid,N=o[P];N===void 0&&(N={},o[P]=N);let B=N[L];B===void 0&&(B=E.clone(),N[L]=B,p.addEventListener("dispose",S)),E=B}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Ls?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=n.properties.get(E);P.light=v}return E}function x(w,p,v,T,E,I){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ls)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let N=e.update(w),B=w.material;if(Array.isArray(B)){let q=N.groups;for(let W=0,j=q.length;W<j;W++){let F=q[W],J=B[F.materialIndex];if(J&&J.visible){let oe=M(w,J,T,I);w.onBeforeShadow(n,w,p,v,N,oe,F),n.renderBufferDirect(v,null,N,oe,w,F),w.onAfterShadow(n,w,p,v,N,oe,F)}}}else if(B.visible){let q=M(w,B,T,I);w.onBeforeShadow(n,w,p,v,N,q,null),n.renderBufferDirect(v,null,N,q,w,null),w.onAfterShadow(n,w,p,v,N,q,null)}}let L=w.children;for(let N=0,B=L.length;N<B;N++)x(L[N],p,v,T,E,I)}function S(w){w.target.removeEventListener("dispose",S);for(let v in o){let T=o[v],E=w.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function W1(n,e){function t(){let U=!1,se=new it,fe=null,ve=new it(0,0,0,0);return{setMask:function(Me){fe!==Me&&!U&&(n.colorMask(Me,Me,Me,Me),fe=Me)},setLocked:function(Me){U=Me},setClear:function(Me,Te,Ge,de,Ke){Ke===!0&&(Me*=de,Te*=de,Ge*=de),se.set(Me,Te,Ge,de),ve.equals(se)===!1&&(n.clearColor(Me,Te,Ge,de),ve.copy(se))},reset:function(){U=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,fe=null,ve=null,Me=null;return{setReversed:function(Te){if(se!==Te){let Ge=e.get("EXT_clip_control");Te?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),se=Te;let de=Me;Me=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(Te){Te?z(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(Te){fe!==Te&&!U&&(n.depthMask(Te),fe=Te)},setFunc:function(Te){if(se&&(Te=sf[Te]),ve!==Te){switch(Te){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Te}},setLocked:function(Te){U=Te},setClear:function(Te){Me!==Te&&(Me=Te,se&&(Te=1-Te),n.clearDepth(Te))},reset:function(){U=!1,fe=null,ve=null,Me=null,se=!1}}}function s(){let U=!1,se=null,fe=null,ve=null,Me=null,Te=null,Ge=null,de=null,Ke=null;return{setTest:function(Be){U||(Be?z(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(Be){se!==Be&&!U&&(n.stencilMask(Be),se=Be)},setFunc:function(Be,Ae,et){(fe!==Be||ve!==Ae||Me!==et)&&(n.stencilFunc(Be,Ae,et),fe=Be,ve=Ae,Me=et)},setOp:function(Be,Ae,et){(Te!==Be||Ge!==Ae||de!==et)&&(n.stencilOp(Be,Ae,et),Te=Be,Ge=Ae,de=et)},setLocked:function(Be){U=Be},setClear:function(Be){Ke!==Be&&(n.clearStencil(Be),Ke=Be)},reset:function(){U=!1,se=null,fe=null,ve=null,Me=null,Te=null,Ge=null,de=null,Ke=null}}}let r=new t,a=new i,l=new s,h={},o=new WeakMap,c={},f={},u={},g=new WeakMap,y=[],b=null,d=!1,m=null,_=null,M=null,x=null,S=null,w=null,p=null,v=new nt(0,0,0),T=0,E=!1,I=null,P=null,L=null,N=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=j>=2);let J=null,oe={},me=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),ee=new it().fromArray(me),k=new it().fromArray(Ie);function X(U,se,fe,ve){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(U,Te),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<fe;Ge++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(se+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let O={};O[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),z(n.DEPTH_TEST),a.setFunc(Ms),pt(!1),qt(ic),z(n.CULL_FACE),$e(Zn);function z(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function K(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function le(U,se){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===se&&u[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),u[n.DRAW_FRAMEBUFFER]=se,u[n.READ_FRAMEBUFFER]=se,!0):u[U]===se?!1:(n.bindFramebuffer(U,se),u[U]=se,!0)}function re(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function pe(U,se){let fe=y,ve=!1;if(U){fe=g.get(se),fe===void 0&&(fe=[],g.set(se,fe));let Me=U.textures;if(fe.length!==Me.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Ge=Me.length;Te<Ge;Te++)fe[Te]=n.COLOR_ATTACHMENT0+Te;fe.length=Me.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function Ne(U){return b!==U?(n.useProgram(U),b=U,!0):!1}let De={[jn]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};De[Eu]=n.MIN,De[Cu]=n.MAX;let Le={[Ru]:n.ZERO,[Iu]:n.ONE,[Pu]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Uu]:n.DST_COLOR,[Lu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[Bu]:n.ONE_MINUS_CONSTANT_COLOR,[zu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(U,se,fe,ve,Me,Te,Ge,de,Ke,Be){if(U===Zn){d===!0&&(K(n.BLEND),d=!1);return}if(d===!1&&(z(n.BLEND),d=!0),U!==Su){if(U!==m||Be!==E){if((_!==jn||S!==jn)&&(n.blendEquation(n.FUNC_ADD),_=jn,S=jn),Be)switch(U){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:He("WebGLState: Invalid blending: ",U);break}else switch(U){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nc:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",U);break}M=null,x=null,w=null,p=null,v.set(0,0,0),T=0,m=U,E=Be}return}Me=Me||se,Te=Te||fe,Ge=Ge||ve,(se!==_||Me!==S)&&(n.blendEquationSeparate(De[se],De[Me]),_=se,S=Me),(fe!==M||ve!==x||Te!==w||Ge!==p)&&(n.blendFuncSeparate(Le[fe],Le[ve],Le[Te],Le[Ge]),M=fe,x=ve,w=Te,p=Ge),(de.equals(v)===!1||Ke!==T)&&(n.blendColor(de.r,de.g,de.b,Ke),v.copy(de),T=Ke),m=U,E=!1}function vt(U,se){U.side===st?K(n.CULL_FACE):z(n.CULL_FACE);let fe=U.side===Yt;se&&(fe=!fe),pt(fe),U.blending===Ns&&U.transparent===!1?$e(Zn):$e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ve=U.stencilWrite;l.setTest(ve),ve&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function qt(U){U!==bu?(z(n.CULL_FACE),U!==P&&(U===ic?n.cullFace(n.BACK):U===wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),P=U}function _t(U){U!==L&&(W&&n.lineWidth(U),L=U)}function wt(U,se,fe){U?(z(n.POLYGON_OFFSET_FILL),(N!==se||B!==fe)&&(N=se,B=fe,a.getReversed()&&(se=-se,fe=-fe),n.polygonOffset(se,fe))):K(n.POLYGON_OFFSET_FILL)}function Pt(U){U?z(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function At(U){U===void 0&&(U=n.TEXTURE0+q-1),J!==U&&(n.activeTexture(U),J=U)}function H(U,se,fe){fe===void 0&&(J===null?fe=n.TEXTURE0+q-1:fe=J);let ve=oe[fe];ve===void 0&&(ve={type:void 0,texture:void 0},oe[fe]=ve),(ve.type!==U||ve.texture!==se)&&(J!==fe&&(n.activeTexture(fe),J=fe),n.bindTexture(U,se||O[U]),ve.type=U,ve.texture=se)}function ci(){let U=oe[J];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function Z(){try{n.texSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function D(){try{n.texStorage2D(...arguments)}catch(U){He("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){He("WebGLState:",U)}}function Y(){try{n.texImage2D(...arguments)}catch(U){He("WebGLState:",U)}}function he(){try{n.texImage3D(...arguments)}catch(U){He("WebGLState:",U)}}function ae(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function ge(U,se){f[U]!==se&&(n.pixelStorei(U,se),f[U]=se)}function ye(U){ee.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function ne(U){k.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),k.copy(U))}function ie(U,se){let fe=o.get(se);fe===void 0&&(fe=new WeakMap,o.set(se,fe));let ve=fe.get(U);ve===void 0&&(ve=n.getUniformBlockIndex(se,U.name),n.uniformBlockBinding(se,ve,ve),fe.set(U,ve))}function xe(U,se,fe){let Me=o.get(se).get(U);h[Me]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,fe),h[Me]=fe)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},J=null,oe={},u={},h={},g=new WeakMap,y=[],b=null,d=!1,m=null,_=null,M=null,x=null,S=null,w=null,p=null,v=new nt(0,0,0),T=0,E=!1,I=null,P=null,L=null,N=null,B=null,ee.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:z,disable:K,bindFramebuffer:le,getBoundFramebuffer:re,drawBuffers:pe,useProgram:Ne,setBlending:$e,setMaterial:vt,setFlipSided:pt,setCullFace:qt,setLineWidth:_t,setPolygonOffset:wt,setScissorTest:Pt,activeTexture:At,bindTexture:H,unbindTexture:ci,compressedTexImage2D:C,compressedTexImage3D:ce,texImage2D:Y,texImage3D:he,pixelStorei:ge,getParameter:ae,updateUBOMapping:ie,uniformBlockBinding:xe,texStorage2D:D,texStorage3D:A,texSubImage2D:Z,texSubImage3D:Ue,compressedTexSubImage2D:Se,compressedTexSubImage3D:Re,scissor:ye,viewport:ne,reset:Pe}}function q1(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new qe,c=new WeakMap,f=new Set,u,g=new WeakMap,y=new Set,b=new FinalizationRegistry(D=>y.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return d?new OffscreenCanvas(D,A):Ts("canvas")}function _(D,A,Y){let he=1,ae=Re(D);if((ae.width>Y||ae.height>Y)&&(he=Y/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ge=Math.floor(he*ae.width),ye=Math.floor(he*ae.height);u===void 0&&(u=m(ge,ye));let ne=A?m(ge,ye):u;return ne.width=ge,ne.height=ye,ne.getContext("2d").drawImage(D,0,0,ge,ye),We("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+ye+")."),ne}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function M(D){return D.type===ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(D,A,Y,he,ae,ge=!1){if(D!==null){if(n[D]!==void 0)return n[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ye;he&&(ye=e.get("EXT_texture_norm16"),ye||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=A;if(A===n.RED&&(Y===n.FLOAT&&(ne=n.R32F),Y===n.HALF_FLOAT&&(ne=n.R16F),Y===n.UNSIGNED_BYTE&&(ne=n.R8),Y===n.UNSIGNED_SHORT&&ye&&(ne=ye.R16_EXT),Y===n.SHORT&&ye&&(ne=ye.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.R8UI),Y===n.UNSIGNED_SHORT&&(ne=n.R16UI),Y===n.UNSIGNED_INT&&(ne=n.R32UI),Y===n.BYTE&&(ne=n.R8I),Y===n.SHORT&&(ne=n.R16I),Y===n.INT&&(ne=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(ne=n.RG32F),Y===n.HALF_FLOAT&&(ne=n.RG16F),Y===n.UNSIGNED_BYTE&&(ne=n.RG8),Y===n.UNSIGNED_SHORT&&ye&&(ne=ye.RG16_EXT),Y===n.SHORT&&ye&&(ne=ye.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RG16UI),Y===n.UNSIGNED_INT&&(ne=n.RG32UI),Y===n.BYTE&&(ne=n.RG8I),Y===n.SHORT&&(ne=n.RG16I),Y===n.INT&&(ne=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),Y===n.UNSIGNED_INT&&(ne=n.RGB32UI),Y===n.BYTE&&(ne=n.RGB8I),Y===n.SHORT&&(ne=n.RGB16I),Y===n.INT&&(ne=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ne=n.RGBA32UI),Y===n.BYTE&&(ne=n.RGBA8I),Y===n.SHORT&&(ne=n.RGBA16I),Y===n.INT&&(ne=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_SHORT&&ye&&(ne=ye.RGB16_EXT),Y===n.SHORT&&ye&&(ne=ye.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),A===n.RGBA){let ie=ge?hr:lt.getTransfer(ae);Y===n.FLOAT&&(ne=n.RGBA32F),Y===n.HALF_FLOAT&&(ne=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ne=ie===dt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&ye&&(ne=ye.RGBA16_EXT),Y===n.SHORT&&ye&&(ne=ye.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function p(D,A){let Y;return D?A===null||A===It||A===Jn?Y=n.DEPTH24_STENCIL8:A===ai?Y=n.DEPTH32F_STENCIL8:A===Us&&(Y=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===It||A===Jn?Y=n.DEPTH_COMPONENT24:A===ai?Y=n.DEPTH_COMPONENT32F:A===Us&&(Y=n.DEPTH_COMPONENT16),Y}function v(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==mt?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){let A=new WeakRef(D);i.get(D).__ref=A,y.add(A),b.register(D,A,A)}function E(D){let A=i.get(D).__ref;A!==void 0&&(y.delete(A),b.unregister(A))}function I(D){L(D.target)}function P(D){N(D.target)}function L(D){D.removeEventListener("dispose",I),E(D),q(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&f.delete(D)}function N(D){D.removeEventListener("dispose",P),E(D),j(D)}function B(){for(let D of y){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):L(A))}y.clear(),f.clear()}function q(D){let A=i.get(D);if(A.__webglInit===void 0)return;let Y=D.source,he=g.get(Y);if(he){let ae=he[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(D),Object.keys(he).length===0&&g.delete(Y)}i.remove(D)}function W(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let Y=D.source,he=g.get(Y);delete he[A.__cacheKey],a.memory.textures--}function j(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&L(Y),D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let ge=0;ge<A.__webglFramebuffer[ae].length;ge++)n.deleteFramebuffer(A.__webglFramebuffer[ae][ge]);else n.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)n.deleteFramebuffer(A.__webglFramebuffer[ae]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let he=D.textures;for(let ae=0,ge=he.length;ae<ge;ae++){let ye=i.get(he[ae]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(he[ae])}i.remove(D)}let F=0;function J(){F=0}function oe(){return F}function me(D){F=D}function Ie(){let D=F;return D>=s.maxTextures&&We("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,D}function ee(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function k(D,A){let Y=i.get(D);if(D.isVideoTexture&&Ue(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let he=D.image;if(he===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(Y,D,A);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function X(D,A){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){$e(Y,D,A);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function O(D,A){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){$e(Y,D,A);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function z(D,A){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){vt(Y,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let K={[Ss]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},le={[Je]:n.NEAREST,[eo]:n.NEAREST_MIPMAP_NEAREST,[gc]:n.NEAREST_MIPMAP_LINEAR,[mt]:n.LINEAR,[Wu]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},re={[Zu]:n.NEVER,[Ac]:n.ALWAYS,[ju]:n.LESS,[Sc]:n.LEQUAL,[Ju]:n.EQUAL,[Tc]:n.GEQUAL,[$u]:n.GREATER,[Ku]:n.NOTEQUAL};function pe(D,A){let Y=A.magFilter,he=A.minFilter;if(A.type===ai&&A.format!==Yi&&A.format!==$i&&e.has("OES_texture_float_linear")===!1&&((Y!==Je||he!==Je&&he!==eo)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Je,he=he!==Je&&he!==mt&&A.mipmaps.length>0?eo:Je),n.texParameteri(D,n.TEXTURE_WRAP_S,K[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,K[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,K[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,le[Y]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,le[he]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==gc&&A.minFilter!==ri||A.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ne(D,A){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",I),T(A));let he=A.source,ae=g.get(he);ae===void 0&&(ae={},g.set(he,ae));let ge=ee(A);if(ge!==D.__cacheKey){ae[ge]===void 0&&(ae[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ae[ge].usedTimes++;let ye=ae[D.__cacheKey];ye!==void 0&&(ae[D.__cacheKey].usedTimes--,ye.usedTimes===0&&W(A)),D.__cacheKey=ge,D.__webglTexture=ae[ge].texture}return Y}function De(D,A,Y){return Math.floor(Math.floor(D/Y)/A)}function Le(D,A,Y,he){let ge=D.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,he,A.data);else{ge.sort((Pe,U)=>Pe.start-U.start);let ye=0;for(let Pe=1;Pe<ge.length;Pe++){let U=ge[ye],se=ge[Pe],fe=U.start+U.count,ve=De(se.start,A.width,4),Me=De(U.start,A.width,4);se.start<=fe+1&&ve===Me&&De(se.start+se.count-1,A.width,4)===ve?U.count=Math.max(U.count,se.start+se.count-U.start):(++ye,ge[ye]=se)}ge.length=ye+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Pe=0,U=ge.length;Pe<U;Pe++){let se=ge[Pe],fe=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Me=fe%A.width,Te=Math.floor(fe/A.width),Ge=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Me,Te,Ge,de,Y,he,A.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function $e(D,A,Y){let he=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=n.TEXTURE_3D);let ae=Ne(D,A),ge=A.source;t.bindTexture(he,D.__webglTexture,n.TEXTURE0+Y);let ye=i.get(ge);if(ge.version!==ye.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let de=lt.getPrimaries(lt.workingColorSpace),Ke=A.colorSpace===mn?null:lt.getPrimaries(A.colorSpace),Be=A.colorSpace===mn||de===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=_(A.image,!1,s.maxTextureSize);ie=Se(A,ie);let xe=r.convert(A.format,A.colorSpace),Pe=r.convert(A.type),U=w(A.internalFormat,xe,Pe,A.normalized,A.colorSpace,A.isVideoTexture);pe(he,A);let se,fe=A.mipmaps,ve=A.isVideoTexture!==!0,Me=ye.__version===void 0||ae===!0,Te=ge.dataReady,Ge=v(A,ie);if(A.isDepthTexture)U=p(A.format===$i,A.type),Me&&(ve?t.texStorage2D(n.TEXTURE_2D,1,U,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,U,ie.width,ie.height,0,xe,Pe,null));else if(A.isDataTexture)if(fe.length>0){ve&&Me&&t.texStorage2D(n.TEXTURE_2D,Ge,U,fe[0].width,fe[0].height);for(let de=0,Ke=fe.length;de<Ke;de++)se=fe[de],ve?Te&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,xe,Pe,se.data):t.texImage2D(n.TEXTURE_2D,de,U,se.width,se.height,0,xe,Pe,se.data);A.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(n.TEXTURE_2D,Ge,U,ie.width,ie.height),Te&&Le(A,ie,xe,Pe)):t.texImage2D(n.TEXTURE_2D,0,U,ie.width,ie.height,0,xe,Pe,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,U,fe[0].width,fe[0].height,ie.depth);for(let de=0,Ke=fe.length;de<Ke;de++)if(se=fe[de],A.format!==oi)if(xe!==null)if(ve){if(Te)if(A.layerUpdates.size>0){let Be=Nc(se.width,se.height,A.format,A.type);for(let Ae of A.layerUpdates){let et=se.data.subarray(Ae*Be/se.data.BYTES_PER_ELEMENT,(Ae+1)*Be/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ae,se.width,se.height,1,xe,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ie.depth,xe,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,U,se.width,se.height,ie.depth,0,se.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,ie.depth,xe,Pe,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,U,se.width,se.height,ie.depth,0,xe,Pe,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(n.TEXTURE_2D,Ge,U,fe[0].width,fe[0].height);for(let de=0,Ke=fe.length;de<Ke;de++)se=fe[de],A.format!==oi?xe!==null?ve?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,xe,se.data):t.compressedTexImage2D(n.TEXTURE_2D,de,U,se.width,se.height,0,se.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Te&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,se.width,se.height,xe,Pe,se.data):t.texImage2D(n.TEXTURE_2D,de,U,se.width,se.height,0,xe,Pe,se.data)}else if(A.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,U,ie.width,ie.height,ie.depth),Te)if(A.layerUpdates.size>0){let de=Nc(ie.width,ie.height,A.format,A.type);for(let Ke of A.layerUpdates){let Be=ie.data.subarray(Ke*de/ie.data.BYTES_PER_ELEMENT,(Ke+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,ie.width,ie.height,1,xe,Pe,Be)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,Pe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ie.width,ie.height,ie.depth,0,xe,Pe,ie.data);else if(A.isData3DTexture)ve?(Me&&t.texStorage3D(n.TEXTURE_3D,Ge,U,ie.width,ie.height,ie.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,Pe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,U,ie.width,ie.height,ie.depth,0,xe,Pe,ie.data);else if(A.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(n.TEXTURE_2D,Ge,U,ie.width,ie.height);else{let de=ie.width,Ke=ie.height;for(let Be=0;Be<Ge;Be++)t.texImage2D(n.TEXTURE_2D,Be,U,de,Ke,0,xe,Pe,null),de>>=1,Ke>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==de){de.appendChild(ie),f.add(A),de.onpaint=et=>{let Dt=et.changedElements;for(let Ii of f)Dt.includes(Ii.image)&&(Ii.needsUpdate=!0)},de.requestPaint();return}let Ke;try{Ke=de.getElementImageDefaultSize(ie)}catch(et){if(et.name!=="InvalidStateError")throw et;de.requestPaint();return}let Be=Math.ceil(Ke.width),Ae=Math.ceil(Ke.height);if(Be===0||Ae===0)return;(Me||D.__width!==Be||D.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Be,D.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ie,{width:Be,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Me){let de=Re(fe[0]);t.texStorage2D(n.TEXTURE_2D,Ge,U,de.width,de.height)}for(let de=0,Ke=fe.length;de<Ke;de++)se=fe[de],ve?Te&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe,Pe,se):t.texImage2D(n.TEXTURE_2D,de,U,xe,Pe,se);A.generateMipmaps=!1}else if(ve){if(Me){let de=Re(ie);t.texStorage2D(n.TEXTURE_2D,Ge,U,de.width,de.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Pe,ie)}else t.texImage2D(n.TEXTURE_2D,0,U,xe,Pe,ie);M(A)&&A.mipmapsAutoUpdate===!0&&x(he),ye.__version=ge.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function vt(D,A,Y){if(A.image.length!==6)return;let he=Ne(D,A),ae=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);let ge=i.get(ae);if(ae.version!==ge.__version||he===!0){t.activeTexture(n.TEXTURE0+Y);let ye=lt.getPrimaries(lt.workingColorSpace),ne=A.colorSpace===mn?null:lt.getPrimaries(A.colorSpace),ie=A.colorSpace===mn||ye===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Pe=A.image[0]&&A.image[0].isDataTexture,U=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Pe?U[Ae]=_(A.image[Ae],!0,s.maxCubemapSize):U[Ae]=Pe?A.image[Ae].image:A.image[Ae],U[Ae]=Se(A,U[Ae]);let se=U[0],fe=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Me=w(A.internalFormat,fe,ve,A.normalized,A.colorSpace),Te=A.isVideoTexture!==!0,Ge=ge.__version===void 0||he===!0,de=ae.dataReady,Ke=v(A,se);pe(n.TEXTURE_CUBE_MAP,A);let Be;if(A.isDepthTexture){if(Me=p(A.format===$i,A.type),Ge)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,se.width,se.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,se.width,se.height,0,fe,ve,null)}else if(xe){Te&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,se.width,se.height);for(let Ae=0;Ae<6;Ae++){Be=U[Ae].mipmaps;for(let et=0;et<Be.length;et++){let Dt=Be[et];A.format!==oi?fe!==null?Te?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Dt.width,Dt.height,fe,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,Me,Dt.width,Dt.height,0,Dt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Dt.width,Dt.height,fe,ve,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,Me,Dt.width,Dt.height,0,fe,ve,Dt.data)}}}else{if(Be=A.mipmaps,Te&&Ge){Be.length>0&&Ke++;let Ae=Re(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Pe){Te?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,U[Ae].width,U[Ae].height,fe,ve,U[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,U[Ae].width,U[Ae].height,0,fe,ve,U[Ae].data);for(let et=0;et<Be.length;et++){let Ii=Be[et].image[Ae].image;Te?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,Ii.width,Ii.height,fe,ve,Ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,Me,Ii.width,Ii.height,0,fe,ve,Ii.data)}}else{Te?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,fe,ve,U[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,fe,ve,U[Ae]);for(let et=0;et<Be.length;et++){let Dt=Be[et];Te?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,fe,ve,Dt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,Me,fe,ve,Dt.image[Ae])}}}M(A)&&A.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),ge.__version=ae.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function pt(D,A,Y,he,ae,ge){let ye=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),ie=w(Y.internalFormat,ye,ne,Y.normalized,Y.colorSpace),xe=i.get(A),Pe=i.get(Y);if(Pe.__renderTarget=A,!xe.__hasExternalTextures){let U=Math.max(1,A.width>>ge),se=Math.max(1,A.height>>ge);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ge,ie,U,se,A.depth,0,ye,ne,null):t.texImage2D(ae,ge,ie,U,se,0,ye,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Z(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,Pe.__webglTexture,0,ce(A)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,Pe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(D,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let he=A.depthTexture,ae=he&&he.isDepthTexture?he.type:null,ge=p(A.stencilBuffer,ae),ye=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(A),ge,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(A),ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ge,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,D)}else{let he=A.textures;for(let ae=0;ae<he.length;ae++){let ge=he[ae],ye=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),ie=w(ge.internalFormat,ye,ne,ge.normalized,ge.colorSpace);Z(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(A),ie,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(A),ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ie,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(D,A,Y){let he=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(A.depthTexture);ae.__renderTarget=A;let ge=he?A.depthTexture.image[0]:A.depthTexture.image;(!ae.__webglTexture||ge.width!==A.width||ge.height!==A.height)&&(ge.width=A.width,ge.height=A.height,A.depthTexture.needsUpdate=!0),he?z(A.depthTexture,0):k(A.depthTexture,0);let ye=ae.__webglTexture,ne=ce(A),ie=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,xe=A.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Yi)Z(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ye,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ye,0);else if(A.depthTexture.format===$i)Z(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ye,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(D){let A=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let he=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=he}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let he=0;he<6;he++)_t(A.__webglFramebuffer[he],D,he);else D.texture.mipmaps.length>0?_t(A.__webglFramebuffer[0],D,0):_t(A.__webglFramebuffer,D,0);else if(Y){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=n.createRenderbuffer(),qt(A.__webglDepthbuffer[he],D,!1);else{let ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ge)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),qt(A.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(D,A,Y){let he=i.get(D);A!==void 0&&pt(he.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&wt(D)}function At(D){let A=D.texture,Y=i.get(D),he=i.get(A);D.addEventListener("dispose",P),T(D);let ae=D.textures,ge=D.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=A.version,a.memory.textures++),ge){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<A.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=n.createFramebuffer()}else Y.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<A.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ne=0,ie=ae.length;ne<ie;ne++){let xe=i.get(ae[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Z(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];Y.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let xe=r.convert(ie.format,ie.colorSpace),Pe=r.convert(ie.type),U=w(ie.internalFormat,xe,Pe,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),se=ce(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,U,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),pe(n.TEXTURE_CUBE_MAP,A);for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)pt(Y.__webglFramebuffer[ne][ie],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else pt(Y.__webglFramebuffer[ne],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(A)?x(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ne=0,ie=ae.length;ne<ie;ne++){let xe=ae[ne],Pe=i.get(xe),U=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Pe.__webglTexture),pe(U,xe),pt(Y.__webglFramebuffer,D,xe,n.COLOR_ATTACHMENT0+ne,U,0),M(xe)&&x(U)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,he.__webglTexture),pe(ne,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)pt(Y.__webglFramebuffer[ie],D,A,n.COLOR_ATTACHMENT0,ne,ie);else pt(Y.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,ne,0);M(A)?x(ne):A.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&wt(D)}function H(D){let A=D.textures;for(let Y=0,he=A.length;Y<he;Y++){let ae=A[Y];if(M(ae)&&ae.mipmapsAutoUpdate===!0){let ge=S(D),ye=i.get(ae).__webglTexture;t.bindTexture(ge,ye),x(ge),t.unbindTexture()}}}let ci=[];function C(D){if(D.samples>0){if(Z(D)===!1){let A=D.textures,Y=D.width,he=D.height,ae=n.COLOR_BUFFER_BIT,ge=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(D),ne=A.length>1;if(ne)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Pe=i.get(A[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,Y,he,0,0,Y,he,ae,n.NEAREST),h===!0&&(ci.length=0,ci.push(n.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ci.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ci))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Pe=i.get(A[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ce(D){return Math.min(s.maxSamples,D.samples)}function Z(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(D){let A=a.render.frame;c.get(D)!==A&&(c.set(D,A),D.update())}function Se(D,A){let Y=D.colorSpace,he=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==cr&&Y!==mn&&(lt.getTransfer(Y)===dt?(he!==oi||ae!==Bt)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",Y)),A}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(o.width=D.naturalWidth||D.width,o.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(o.width=D.displayWidth,o.height=D.displayHeight):(o.width=D.width,o.height=D.height),o}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=oe,this.setTextureUnits=me,this.setTexture2D=k,this.setTexture2DArray=X,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=Pt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Z,this.dispose=B}function X1(n,e){function t(i,s=mn){let r,a=lt.getTransfer(s);if(i===Bt)return n.UNSIGNED_BYTE;if(i===io)return n.UNSIGNED_SHORT_4_4_4_4;if(i===no)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===to)return n.INT;if(i===It)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Zt)return n.HALF_FLOAT;if(i===bc)return n.ALPHA;if(i===wc)return n.RGB;if(i===oi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Fs)return n.RED;if(i===so)return n.RED_INTEGER;if(i===In)return n.RG;if(i===ro)return n.RG_INTEGER;if(i===ao)return n.RGBA_INTEGER;if(i===Cr||i===Rr||i===Ir||i===Pr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oo||i===lo||i===co||i===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===Dr||i===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uo||i===fo)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mo)return r.COMPRESSED_R11_EAC;if(i===go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dr)return r.COMPRESSED_RG11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xo||i===yo||i===_o||i===bo||i===wo||i===Mo||i===So||i===To||i===Ao||i===Eo||i===Co||i===Ro||i===Io||i===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===So)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Io)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===Lo||i===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uo||i===Fo||i===Lr||i===Oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qe({vertexShader:Y1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",h=1,o=null,c=null,f=null,u=null,g=null,y=null,b=typeof XRWebGLBinding<"u",d=new jc,m={},_=t.getContextAttributes(),M=null,x=null,S=[],w=[],p=new qe,v=null,T=null,E=new Xt;E.viewport=new it;let I=new Xt;I.viewport=new it;let P=[E,I],L=new Ka,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let k=S[ee];return k===void 0&&(k=new Rs,S[ee]=k),k.getTargetRaySpace()},this.getControllerGrip=function(ee){let k=S[ee];return k===void 0&&(k=new Rs,S[ee]=k),k.getGripSpace()},this.getHand=function(ee){let k=S[ee];return k===void 0&&(k=new Rs,S[ee]=k),k.getHandSpace()};function q(ee){let k=w.indexOf(ee.inputSource);if(k===-1)return;let X=S[k];X!==void 0&&(X.update(ee.inputSource,ee.frame,o||a),X.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<S.length;ee++){let k=w[ee];k!==null&&(w[ee]=null,S[ee].disconnect(k))}N=null,B=null,d.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(M),g=null,u=null,f=null,s=null,x=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),T!==null){let ee=T.camera;ee.fov=T.fov,ee.zoom=T.zoom,ee.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){l=ee,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(ee){o=ee},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,O=null,z=null;_.depth&&(z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=_.stencil?$i:Yi,O=_.stencil?Jn:It);let K={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(K),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new gt(u.textureWidth,u.textureHeight,{format:oi,type:Bt,depthTexture:new kt(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new gt(g.framebufferWidth,g.framebufferHeight,{format:oi,type:Bt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),o=null,a=await s.requestReferenceSpace(l),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(ee){for(let k=0;k<ee.removed.length;k++){let X=ee.removed[k],O=w.indexOf(X);O>=0&&(w[O]=null,S[O].disconnect(X))}for(let k=0;k<ee.added.length;k++){let X=ee.added[k],O=w.indexOf(X);if(O===-1){for(let K=0;K<S.length;K++)if(K>=w.length){w.push(X),O=K;break}else if(w[K]===null){w[K]=X,O=K;break}if(O===-1)break}let z=S[O];z&&z.connect(X)}}function F(ee,k){k===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(k.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let k=ee.near,X=ee.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(X=d.depthFar)),L.near=I.near=E.near=k,L.far=I.far=E.far=X,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=ee.layers.mask|6,E.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let O=ee.parent,z=L.cameras;F(L,O);for(let K=0;K<z.length;K++)F(z[K],O);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&ee.isPerspectiveCamera&&(T={camera:ee,fov:ee.fov,zoom:ee.zoom}),J(ee,L,O)};function J(ee,k,X){X===null?ee.matrix.copy(k.matrixWorld):(ee.matrix.copy(X.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(k.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(k.projectionMatrix),ee.projectionMatrixInverse.copy(k.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Es*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return h},this.setFoveation=function(ee){h=ee,u!==null&&(u.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(ee){return m[ee]};let oe=null;function me(ee,k){if(c=k.getViewerPose(o||a),y=k,c!==null){let X=c.views;g!==null&&(e.setRenderTargetFramebuffer(x,g.framebuffer),e.setRenderTarget(x));let O=!1;X.length!==L.cameras.length&&(L.cameras.length=0,O=!0);for(let re=0;re<X.length;re++){let pe=X[re],Ne=null;if(g!==null)Ne=g.getViewport(pe);else{let Le=f.getViewSubImage(u,pe);Ne=Le.viewport,re===0&&(e.setRenderTargetTextures(x,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(x))}let De=P[re];De===void 0&&(De=new Xt,De.layers.enable(re),De.viewport=new it,P[re]=De),De.matrix.fromArray(pe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(pe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),re===0&&(L.matrix.copy(De.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),O===!0&&L.cameras.push(De)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let re=f.getDepthInformation(X[0]);re&&re.isValid&&re.texture&&d.init(re,s.renderState)}if(z&&z.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let re=0;re<X.length;re++){let pe=X[re].camera;if(pe){let Ne=m[pe];Ne||(Ne=new yr,m[pe]=Ne);let De=f.getCameraImage(pe);Ne.sourceTexture=De}}}}for(let X=0;X<S.length;X++){let O=w[X],z=S[X];O!==null&&z!==void 0&&z.update(O,k,o||a)}oe&&oe(ee,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),y=null}let Ie=new Df;Ie.setAnimationLoop(me),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},j1=new je,Gf=new Ye;Gf.set(-1,0,0,0,1,0,0,0,1);function J1(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Pc(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),c(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&g(d,m,x)):m.isMeshMatcapMaterial?(r(d,m),y(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),b(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?h(d,m,_,M):m.isSpriteMaterial?o(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Yt&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Yt&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,x=_.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Gf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function h(d,m,_,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=M*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function g(d,m,_){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,m){m.matcap&&(d.matcap.value=m.matcap)}function b(d,m){let _=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $1(n,e,t,i){let s={},r={};function a(_,M){let x=M.program;i.uniformBlockBinding(_,x,s[_.id])}function l(_,M){let x=s[_.id];x===void 0&&(y(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",d));let S=M.program;i.updateUBOMapping(_,S);let w=e.render.frame;r[_.id]!==w&&(o(_),r[_.id]=w)}function h(_){let M=n.createBuffer(),x=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,x,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function o(_){let M=s[_.id],x=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,p=x.length;w<p;w++){let v=x[w];if(Array.isArray(v))for(let T=0,E=v.length;T<E;T++)c(v[T],w,T,S);else c(v,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,M,x,S){if(u(_,M,x,S)===!0){let w=_.__offset,p=_.value;if(Array.isArray(p)){let v=0;for(let T=0;T<p.length;T++){let E=p[T],I=b(E,!0);f(E,_.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function f(_,M,x){typeof _=="number"||typeof _=="boolean"?M[x]=_:_.isMatrix3?(M[x]=_.elements[0],M[x+1]=_.elements[1],M[x+2]=_.elements[2],M[x+3]=0,M[x+4]=_.elements[3],M[x+5]=_.elements[4],M[x+6]=_.elements[5],M[x+7]=0,M[x+8]=_.elements[6],M[x+9]=_.elements[7],M[x+10]=_.elements[8],M[x+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-x),x):_.toArray(M,x)}function u(_,M,x,S){let w=_.value,p=M+"_"+x;if(Array.isArray(w)){S[p]===void 0&&(S[p]=[]);let v=S[p],T=!1;for(let E=0;E<w.length;E++)g(w[E],v,E)===!0&&(T=!0);return T}return g(w,S,p)}function g(_,M,x){if(M[x]===void 0)return typeof _=="number"||typeof _=="boolean"?M[x]=_:ArrayBuffer.isView(_)?M[x]=_.slice():M[x]=_.clone(),!0;{let S=M[x];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function y(_){let M=_.uniforms,x=0,S=16;for(let p=0,v=M.length;p<v;p++){let T=Array.isArray(M[p])?M[p]:[M[p]];for(let E=0,I=T.length;E<I;E++){let P=T[E],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(M[p])||Array.isArray(P.value),B=x;for(let W=0,j=L.length;W<j;W++){let F=L[W],J=b(F,N),oe=x%S,me=oe%J.boundary,Ie=oe+me;x+=me,Ie!==0&&S-Ie<J.storage&&(x+=S-Ie),W===0&&(B=x),x+=J.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((x-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let w=x%S;return w>0&&(x+=S-w),_.__size=x,_.__cache={},this}function b(_,M){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function d(_){let M=_.target;M.removeEventListener("dispose",d),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Q1(){return Ki===null&&(Ki=new Yn(K1,16,16,In,Zt),Ki.name="DFG_LUT",Ki.minFilter=mt,Ki.magFilter=mt,Ki.wrapS=qi,Ki.wrapT=qi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Ho=class{constructor(e={}){let{canvas:t=ef(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Bt}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let b=g,d=new Set([ao,ro,so]),m=new Set([Bt,It,Us,Jn,io,no]),_=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,p=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,P=null,L=null,N=null,B=null;this._outputColorSpace=vi;let q=0,W=0,j=null,F=-1,J=null,oe=new it,me=new it,Ie=null,ee=new nt(0),k=0,X=t.width,O=t.height,z=1,K=null,le=null,re=new it(0,0,X,O),pe=new it(0,0,X,O),Ne=!1,De=new fn,Le=new Ba,$e=!1,vt=!1,pt=new je,qt=new G,_t=new it,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function At(){return j===null?z:1}let H=i;function ci(R,V){return t.getContext(R,V)}let C,ce,Z,Ue,Se,Re,D,A,Y,he,ae,ge,ye,ne,ie,xe,Pe,U,se,fe,ve,Me,Te;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let V="webgl2";if(H=ci(V,R),H===null)throw ci(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(R){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),He("WebGLRenderer: "+R.message),R}function Ge(){C=new hv(H),C.init(),ve=new X1(H,C),ce=new Qg(H,C,e,ve),Z=new W1(H,C),ce.reversedDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),L=H.createFramebuffer(),N=H.createFramebuffer(),B=H.createFramebuffer(),Ue=new dv(H),Se=new I1,Re=new q1(H,C,Z,Se,ce,ve,Ue),D=new cv(E),A=new fm(H),Me=new $g(H,A),Y=new uv(H,A,Ue,Me),he=new mv(H,Y,A,Me,Ue),U=new pv(H,ce,Re),ie=new ev(Se),ae=new R1(E,D,C,ce,Me,ie),ge=new J1(E,Se),ye=new D1,ne=new k1(C),Pe=new Jg(E,D,Z,he,y,h),xe=new H1(E,he,ce),Te=new $1(H,Ue,ce,Z),se=new Kg(H,C,Ue),fe=new fv(H,C,Ue),Ue.programs=ae.programs,E.capabilities=ce,E.extensions=C,E.properties=Se,E.renderLists=ye,E.shadowMap=xe,E.state=Z,E.info=Ue}b!==Bt&&(T=new vv(b,t.width,t.height,l,s,r));let de=new Jc(E,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=C.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=C.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R===void 0||R===z||(z=R,this.setSize(X,O,!1))},this.getSize=function(R){return R.set(X,O)},this.setSize=function(R,V,te=!0){if(de.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,O=V,t.width=Math.floor(R*z),t.height=Math.floor(V*z),te===!0&&(t.style.width=R+"px",t.style.height=V+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(X*z,O*z).floor()},this.setDrawingBufferSize=function(R,V,te){X=R,O=V,z=te,t.width=Math.floor(R*te),t.height=Math.floor(V*te),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(b===Bt){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,V,te,$){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,V,te,$),Z.viewport(oe.copy(re).multiplyScalar(At()).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,V,te,$){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,V,te,$),Z.scissor(me.copy(pe).multiplyScalar(At()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(R){Z.setScissorTest(Ne=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,te=!0){let $=0;if(R){let Q=!1;if(j!==null){let be=j.texture.format;Q=d.has(be)}if(Q){let be=j.texture.type,Fe=m.has(be),we=Pe.getClearColor(),Ce=Pe.getClearAlpha(),Ve=we.r,Xe=we.g,ot=we.b;Fe?(_[0]=Ve,_[1]=Xe,_[2]=ot,_[3]=Ce,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=Ve,M[1]=Xe,M[2]=ot,M[3]=Ce,H.clearBufferiv(H.COLOR,0,M))}else $|=H.COLOR_BUFFER_BIT}V&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),T!==null&&T.dispose(),Pe.dispose(),ye.dispose(),ne.dispose(),Re.dispose(),Se.dispose(),D.dispose(),he.dispose(),Y.dispose(),Me.dispose(),Te.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ch),de.removeEventListener("sessionend",Rh),Fn.stop()};function Ke(R){R.preventDefault(),Cc("WebGLRenderer: Context Lost."),I=!0}function Be(){Cc("WebGLRenderer: Context Restored."),I=!1;let R=Ue.autoReset,V=xe.enabled,te=xe.autoUpdate,$=xe.needsUpdate,Q=xe.type;Ge(),Ue.autoReset=R,xe.enabled=V,xe.autoUpdate=te,xe.needsUpdate=$,xe.type=Q}function Ae(R){He("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){let V=R.target;V.removeEventListener("dispose",et),Dt(V)}function Dt(R){Ii(R),Se.remove(R)}function Ii(R){let V=Se.get(R).programs;V!==void 0&&(V.forEach(function(te){ae.releaseProgram(te)}),(R.isShaderMaterial||R.isNodeMaterial)&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,te,$,Q,be){V===null&&(V=wt);let Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=$d(R,V,te,$,Q);Z.setMaterial($,Fe);let Ce=te.index,Ve=1;if($.wireframe===!0){if(Ce=Y.getWireframeAttribute(te),Ce===void 0)return;Ve=2}let Xe=te.drawRange,ot=te.attributes.position,ke=Xe.start*Ve,rt=(Xe.start+Xe.count)*Ve;be!==null&&(ke=Math.max(ke,be.start*Ve),rt=Math.min(rt,(be.start+be.count)*Ve)),Ce!==null?(ke=Math.max(ke,0),rt=Math.min(rt,Ce.count)):ot!=null&&(ke=Math.max(ke,0),rt=Math.min(rt,ot.count));let Et=rt-ke;if(Et<0||Et===1/0)return;Me.setup(Q,$,we,te,Ce);let bt,xt=se;if(Ce!==null&&(bt=A.get(Ce),xt=fe,xt.setIndex(bt)),Q.isMesh)$.wireframe===!0?(Z.setLineWidth($.wireframeLinewidth*At()),xt.setMode(H.LINES)):xt.setMode(H.TRIANGLES);else if(Q.isLine){let $t=$.linewidth;$t===void 0&&($t=1),Z.setLineWidth($t*At()),Q.isLineSegments?xt.setMode(H.LINES):Q.isLineLoop?xt.setMode(H.LINE_LOOP):xt.setMode(H.LINE_STRIP)}else Q.isPoints?xt.setMode(H.POINTS):Q.isSprite&&xt.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(C.get("WEBGL_multi_draw"))xt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let $t=Q._multiDrawStarts,Oe=Q._multiDrawCounts,ii=Q._multiDrawCount,ut=Ce?A.get(Ce).bytesPerElement:1,On=Se.get($).currentProgram.getUniforms();for(let Kt=0;Kt<ii;Kt++)On.setValue(H,"_gl_DrawID",Kt),xt.render($t[Kt]/ut,Oe[Kt])}else if(Q.isInstancedMesh)xt.renderInstances(ke,Et,Q.count);else if(te.isInstancedBufferGeometry){let $t=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Oe=Math.min(te.instanceCount,$t);xt.renderInstances(ke,Et,Oe)}else xt.render(ke,Et)};function Eh(R,V,te,$){P!==null&&R.isNodeMaterial&&P.setObject($,R),$e===!0&&ie.setState(R,te,!1),R.transparent===!0&&R.side===st&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,Qs(R,V,$),R.side=Cn,R.needsUpdate=!0,Qs(R,V,$),R.side=st):Qs(R,V,$)}this.compile=function(R,V,te=null){te===null&&(te=R),P!==null&&P.renderStart(R,V,te),w=ne.get(te),w.init(V),v.push(w),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),R!==te&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),vt=this.localClippingEnabled,$e=ie.init(this.clippingPlanes,vt),$e===!0&&ie.setGlobalState(this.clippingPlanes,V),P!==null&&xe.render(w.state.shadowsArray,te,V);let $=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let be=Q.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let we=be[Fe];Eh(we,te,V,Q),$.add(we)}else Eh(be,te,V,Q),$.add(be)}),w=v.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(R,V,te=null){let $=this.compile(R,V,te);return new Promise(Q=>{function be(){if($.forEach(function(Fe){let Ce=Se.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&$.delete(Fe)}),$.size===0){Q(R);return}setTimeout(be,10)}C.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Tl=null;function jd(R){Tl&&Tl(R)}function Ch(){Fn.stop()}function Rh(){Fn.start()}let Fn=new Df;Fn.setAnimationLoop(jd),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(R){Tl=R,de.setAnimationLoop(R),R===null?Fn.stop():Fn.start()},de.addEventListener("sessionstart",Ch),de.addEventListener("sessionend",Rh),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,V);let te=de.enabled===!0&&de.isPresenting===!0,$=T!==null&&(j===null||te)&&T.begin(E,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,V,j),w=ne.get(R,v.length),w.init(V),w.state.textureUnits=Re.getTextureUnits(),v.push(w),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Le.setFromArrayCamera(V):De.setFromProjectionMatrix(pt,Mi,V.reversedDepth),vt=this.localClippingEnabled,$e=ie.init(this.clippingPlanes,vt),S=ye.get(R,p.length),S.init(),p.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Fe=E.xr.getDepthSensingMesh();Fe!==null&&Al(Fe,V,-1/0,E.sortObjects)}Al(R,V,0,E.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(K,le),Pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Pt&&Pe.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),$e===!0&&ie.beginShadows();let Q=w.state.shadowsArray;if(xe.render(Q,R,V),$e===!0&&ie.endShadows(),($&&T.hasRenderPass())===!1){let Fe=S.opaque,we=S.transmissive;if(w.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(we.length>0)for(let Ve=0,Xe=Ce.length;Ve<Xe;Ve++){let ot=Ce[Ve];Ph(Fe,we,R,ot)}Pt&&Pe.render(R);for(let Ve=0,Xe=Ce.length;Ve<Xe;Ve++){let ot=Ce[Ve];Ih(S,R,ot,ot.viewport)}}else we.length>0&&Ph(Fe,we,R,V),Pt&&Pe.render(R),Ih(S,R,V)}j!==null&&W===0&&(Re.updateMultisampleRenderTarget(j),Re.updateRenderTargetMipmap(j)),$&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,V),Me.resetDefaultState(),F=-1,J=null,v.pop(),v.length>0?(w=v[v.length-1],Re.setTextureUnits(w.state.textureUnits),$e===!0&&ie.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?S=p[p.length-1]:S=null,P!==null&&P.renderEnd()};function Al(R,V,te,$){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Fe=V.isArrayCamera?Le:De;if(!R.frustumCulled||R.intersectsFrustum(Fe)){$&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let we=he.update(R),Ce=R.material;Ce.visible&&S.push(R,we,Ce,te,_t.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Fe=V.isArrayCamera?Le:De;if(!R.frustumCulled||R.intersectsFrustum(Fe)){let we=he.update(R),Ce=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),_t.copy(we.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Ce)){let Ve=we.groups;for(let Xe=0,ot=Ve.length;Xe<ot;Xe++){let ke=Ve[Xe],rt=Ce[ke.materialIndex];rt&&rt.visible&&S.push(R,we,rt,te,_t.z,ke,V)}}else Ce.visible&&S.push(R,we,Ce,te,_t.z,null,V)}}}let be=R.children;for(let Fe=0,we=be.length;Fe<we;Fe++)Al(be[Fe],V,te,$)}function Ih(R,V,te,$){let{opaque:Q,transmissive:be,transparent:Fe}=R;w.setupLightsView(te),$e===!0&&ie.setGlobalState(E.clippingPlanes,te),$&&Z.viewport(oe.copy($)),Q.length>0&&Jr(Q,V,te),be.length>0&&Jr(be,V,te),Fe.length>0&&Jr(Fe,V,te),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ph(R,V,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let ke=C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new gt(1,1,{generateMipmaps:!0,type:ke?Zt:Bt,minFilter:ri,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let be=w.state.transmissionRenderTarget[$.id],Fe=$.viewport||oe;be.setSize(Fe.z*E.transmissionResolutionScale,Fe.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Ce=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(ee),k=E.getClearAlpha(),k<1&&E.setClearColor(16777215,.5),E.clear(),Pt&&Pe.render(te);let Xe=E.toneMapping;E.toneMapping=Ji;let ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),$e===!0&&ie.setGlobalState(E.clippingPlanes,$),Jr(R,te,$),Re.updateMultisampleRenderTarget(be),Re.updateRenderTargetMipmap(be),C.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let rt=0,Et=V.length;rt<Et;rt++){let bt=V[rt],{object:xt,geometry:$t,material:Oe,group:ii}=bt;if(Oe.side===st&&xt.layers.test($.layers)){let ut=Oe.side;Oe.side=Yt,Oe.needsUpdate=!0,Dh(xt,te,$,$t,Oe,ii),Oe.side=ut,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(Re.updateMultisampleRenderTarget(be),Re.updateRenderTargetMipmap(be))}E.setRenderTarget(we,Ce,Ve),E.setClearColor(ee,k),ot!==void 0&&($.viewport=ot),E.toneMapping=Xe}function Jr(R,V,te){let $=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,be=R.length;Q<be;Q++){let Fe=R[Q],{object:we,geometry:Ce,group:Ve}=Fe,Xe=Fe.material;Xe.allowOverride===!0&&$!==null&&(Xe=$),we.layers.test(te.layers)&&Dh(we,V,te,Ce,Xe,Ve)}}function Dh(R,V,te,$,Q,be){P!==null&&Q.isNodeMaterial&&P.setObject(R,Q),R.onBeforeRender(E,V,te,$,Q,be),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(E,V,te,$,R,be),Q.transparent===!0&&Q.side===st&&Q.forceSinglePass===!1?(Q.side=Yt,Q.needsUpdate=!0,E.renderBufferDirect(te,V,$,Q,R,be),Q.side=Cn,Q.needsUpdate=!0,E.renderBufferDirect(te,V,$,Q,R,be),Q.side=st):E.renderBufferDirect(te,V,$,Q,R,be),R.onAfterRender(E,V,te,$,Q,be)}function Lh(R){let V=0;for(let te of R)te.texture!==null&&V++;return V}function Qs(R,V,te){V.isScene!==!0&&(V=wt);let $=Se.get(R),Q=w.state.lights,be=w.state.shadowsArray,Fe=Q.state.version,we=ae.getParameters(R,Q.state,be,V,te,w.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(we),Ve=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let Xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=D.get(R.envMap||$.environment,Xe),$.envMapRotation=$.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",et),Ve=new Map,$.programs=Ve,$.programVariants=new Map);let ot=Ve.get(Ce);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===Fe)return Uh(R,we),ot}else we.uniforms=ae.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,te,we),R.onBeforeCompile(we,E),ot=ae.acquireProgram(we,Ce),Ve.set(Ce,ot),$.uniforms=we.uniforms;let ke=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=ie.uniform),Uh(R,we),$.needsLights=Qd(R),$.lightsStateVersion=Fe,$.needsLights&&(ke.ambientLightColor.value=Q.state.ambient,ke.sunLights.value=Q.state.sun,ke.sunLightShadows.value=Q.state.sunShadow,ke.directionalLights.value=Q.state.directional,ke.directionalLightShadows.value=Q.state.directionalShadow,ke.spotLights.value=Q.state.spot,ke.spotLightShadows.value=Q.state.spotShadow,ke.rectAreaLights.value=Q.state.rectArea,ke.ltc_1.value=Q.state.rectAreaLTC1,ke.ltc_2.value=Q.state.rectAreaLTC2,ke.pointLights.value=Q.state.point,ke.pointLightShadows.value=Q.state.pointShadow,ke.hemisphereLights.value=Q.state.hemi,ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,ke.sunShadowCascade.value=Q.state.sunShadowCascade,ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ke.spotLightMatrix.value=Q.state.spotLightMatrix,ke.spotLightMap.value=Q.state.spotLightMap,ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Lh(w.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function Jd(R,V,te,$,Q){let be=Se.get(R),Fe=be.currentProgram.id+","+$+","+Q,we=be.programVariants.get(Fe);return we===void 0?(we=Qs(R,V,te),be.programVariants.set(Fe,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=$,be.toneMapping=Q),we}function Nh(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=ks.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Uh(R,V){let te=Se.get(R);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function $d(R,V,te,$,Q){V.isScene!==!0&&(V=wt),Re.resetTextureUnits();let be=V.fog,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,we=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lt.workingColorSpace,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ve=D.get($.envMap||Fe,Ce),Xe=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ot=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!te.morphAttributes.position,rt=!!te.morphAttributes.normal,Et=!!te.morphAttributes.color,bt=Ji;$.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=E.toneMapping);let xt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,$t=xt!==void 0?xt.length:0,Oe=Se.get($),ii=w.state.lights;if($e===!0&&(vt===!0||R!==J)){let Mt=R===J&&$.id===F;ie.setState($,R,Mt)}let ut=!1,On=!1;$.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==ii.state.version||Q.isBatchedMesh&&Oe.batching===!1||!Q.isBatchedMesh&&Oe.batching===!0||Q.isBatchedMesh&&Oe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Oe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Oe.instancing===!1||!Q.isInstancedMesh&&Oe.instancing===!0||Q.isSkinnedMesh&&Oe.skinning===!1||!Q.isSkinnedMesh&&Oe.skinning===!0||Q.isInstancedMesh&&Oe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Oe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Oe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Oe.instancingMorph===!1&&Q.morphTexture!==null||Oe.envMap!==Ve||$.fog===!0&&Oe.fog!==be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==Xe||Oe.vertexTangents!==ot||Oe.morphTargets!==ke||Oe.morphNormals!==rt||Oe.morphColors!==Et||Oe.morphTargetsCount!==$t||Oe.numLightProbeGrids!==Lh(w.state.lightProbeGridArray)?ut=!0:(Oe.outputColorSpace!==we||Oe.toneMapping!==bt)&&(On=!0):(ut=!0,Oe.__version=$.version);let Kt=Oe.currentProgram;(ut===!0||On===!0)&&(Kt=On===!0?Jd($,V,Q,we,bt):Qs($,V,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,Kt,Oe));let $r=!1,xn=!1,kn=!1,ht=Kt.getUniforms(),Ht=Oe.uniforms;if(Z.useProgram(Kt.program)&&($r=!0,xn=!0,kn=!0),$.id!==F&&(F=$.id,xn=!0),$r||J!==R){Z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ht.setValue(H,"projectionMatrix",R.projectionMatrix),ht.setValue(H,"viewMatrix",R.matrixWorldInverse);let Ft=ht.map.cameraPosition;Ft!==void 0&&Ft.setValue(H,qt.setFromMatrixPosition(R.matrixWorld)),ce.logarithmicDepthBuffer&&ht.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),J!==R&&(J=R,xn=!0,kn=!0)}if(Oe.needsLights&&(ii.state.sunShadowMap.length>0&&ht.setValue(H,"sunShadowMap",ii.state.sunShadowMap,Re),ii.state.directionalShadowMap.length>0&&ht.setValue(H,"directionalShadowMap",ii.state.directionalShadowMap,Re),ii.state.spotShadowMap.length>0&&ht.setValue(H,"spotShadowMap",ii.state.spotShadowMap,Re),ii.state.pointShadowMap.length>0&&ht.setValue(H,"pointShadowMap",ii.state.pointShadowMap,Re)),Q.isSkinnedMesh){ht.setOptional(H,Q,"bindMatrix"),ht.setOptional(H,Q,"bindMatrixInverse");let Mt=Q.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ht.setValue(H,"boneTexture",Mt.boneTexture,Re))}Q.isBatchedMesh&&(ht.setOptional(H,Q,"batchingTexture"),ht.setValue(H,"batchingTexture",Q._matricesTexture,Re),ht.setOptional(H,Q,"batchingIdTexture"),ht.setValue(H,"batchingIdTexture",Q._indirectTexture,Re),ht.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ht.setValue(H,"batchingColorTexture",Q._colorsTexture,Re));let Pi=te.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&U.update(Q,te,Kt),(xn||Oe.receiveShadow!==Q.receiveShadow)&&(Oe.receiveShadow=Q.receiveShadow,ht.setValue(H,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(Ht.envMapIntensity.value=V.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Q1()),xn){if(ht.setValue(H,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&Kd(Ht,kn),be&&$.fog===!0&&ge.refreshFogUniforms(Ht,be),ge.refreshMaterialUniforms(Ht,$,z,O,w.state.transmissionRenderTarget[R.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Mt=x,Ft=0;for(let Gi of w.state.lightProbeGridArray)Gi.texture!==null&&(Mt.textures[Ft]=Gi.texture,Mt.min[Ft]=Gi.boundingBox.min,Mt.max[Ft]=Gi.boundingBox.max,Mt.resolution[Ft]=Gi.resolution,Mt.intensity[Ft]=Gi.intensity,Ft++);for(let Gi in Mt)Mt[Gi].length=Ft;Ht.probesSH.value=Mt.textures,Ht.probesMin.value=Mt.min,Ht.probesMax.value=Mt.max,Ht.probesResolution.value=Mt.resolution,Ht.probesIntensity.value=Mt.intensity}ks.upload(H,Nh(Oe),Ht,Re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ks.upload(H,Nh(Oe),Ht,Re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(H,"center",Q.center),ht.setValue(H,"modelViewMatrix",Q.modelViewMatrix),ht.setValue(H,"normalMatrix",Q.normalMatrix),ht.setValue(H,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Mt=$.uniformsGroups;for(let Ft=0,Gi=Mt.length;Ft<Gi;Ft++){let Oh=Mt[Ft];Te.update(Oh,Kt),Te.bind(Oh,Kt)}}return Kt}function Kd(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Qd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,V,te){let $=Se.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Se.get(R.texture).__webglTexture=V,Se.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let te=Se.get(R);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,te=0){j=R,q=V,W=te;let $=null,Q=!1,be=!1;if(R){let we=Se.get(R);if(we.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(R.viewport),me.copy(R.scissor),Ie=R.scissorTest,Z.viewport(oe),Z.scissor(me),Z.setScissorTest(Ie),F=-1;return}else if(we.__webglFramebuffer===void 0)Re.setupRenderTarget(R);else if(we.__hasExternalTextures)Re.rebindTextures(R,Se.get(R.texture).__webglTexture,Se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(we.__boundDepthTexture!==Xe){if(Xe!==null&&Se.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(R)}}let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let Ve=Se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?$=Ve[V][te]:$=Ve[V],Q=!0):R.samples>0&&Re.useMultisampledRTT(R)===!1?$=Se.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?$=Ve[te]:$=Ve,oe.copy(R.viewport),me.copy(R.scissor),Ie=R.scissorTest}else oe.copy(re).multiplyScalar(z).round(),me.copy(pe).multiplyScalar(z).round(),Ie=Ne;if(te!==0&&($=L),Z.bindFramebuffer(H.FRAMEBUFFER,$)&&Z.drawBuffers(R,$),Z.viewport(oe),Z.scissor(me),Z.setScissorTest(Ie),Q){let we=Se.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,te)}else if(be){let we=V;for(let Ce=0;Ce<R.textures.length;Ce++){let Ve=Se.get(R.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,te,we)}}else if(R!==null&&te!==0){let we=Se.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,te)}F=-1};function Fh(R){let V=Se.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ce.textureFormatReadable(R.format),V.__typeReadable=ce.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,te,$,Q,be,Fe,we=0){if(!(R&&R.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ve=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ce);try{let Xe=R.textures[we],ot=Xe.format,ke=Xe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let rt=Fh(Xe);if(rt.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-$&&te>=0&&te<=R.height-Q&&H.readPixels(V,te,$,Q,ve.convert(ot),ve.convert(ke),be)}finally{Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(R,V,te,$,Q,be,Fe,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(V>=0&&V<=R.width-$&&te>=0&&te<=R.height-Q){let Ve=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ce);let Xe=R.textures[we],ot=Xe.format,ke=Xe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let rt=Fh(Xe);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Et),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(V,te,$,Q,ve.convert(ot),ve.convert(ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(H.READ_FRAMEBUFFER,Ve);let bt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nf(H,bt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Et),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Et),H.deleteSync(bt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,te=0){let $=Math.pow(2,-te),Q=Math.floor(R.image.width*$),be=Math.floor(R.image.height*$),Fe=V!==null?V.x:0,we=V!==null?V.y:0;Re.setTexture2D(R,0),Z.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Fe,we,Q,be),Z.unbindTexture()},this.copyTextureToTexture=function(R,V,te=null,$=null,Q=0,be=0){let Fe,we,Ce,Ve,Xe,ot,ke,rt,Et,bt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(te!==null)Fe=te.max.x-te.min.x,we=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,Xe=te.min.y,ot=te.isBox3?te.min.z:0;else{let ht=Math.pow(2,-Q);Fe=Math.floor(R.width*ht),we=Math.floor(R.height*ht),R.isDataArrayTexture?Ce=bt.depth:R.isData3DTexture?Ce=Math.floor(bt.depth*ht):Ce=1,Ve=0,Xe=0,ot=0}$!==null?(ke=$.x,rt=$.y,Et=$.z):(ke=0,rt=0,Et=0);let xt=ve.convert(V.format),$t=ve.convert(V.type),Oe;V.isData3DTexture?(Re.setTexture3D(V,0),Oe=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Re.setTexture2DArray(V,0),Oe=H.TEXTURE_2D_ARRAY):(Re.setTexture2D(V,0),Oe=H.TEXTURE_2D),Z.activeTexture(H.TEXTURE0),Z.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Z.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Z.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let ii=Z.getParameter(H.UNPACK_ROW_LENGTH),ut=Z.getParameter(H.UNPACK_IMAGE_HEIGHT),On=Z.getParameter(H.UNPACK_SKIP_PIXELS),Kt=Z.getParameter(H.UNPACK_SKIP_ROWS),$r=Z.getParameter(H.UNPACK_SKIP_IMAGES);Z.pixelStorei(H.UNPACK_ROW_LENGTH,bt.width),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,bt.height),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,Ve),Z.pixelStorei(H.UNPACK_SKIP_ROWS,Xe),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let xn=R.isDataArrayTexture||R.isData3DTexture,kn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let ht=Se.get(R),Ht=Se.get(V),Pi=Se.get(ht.__renderTarget),Mt=Se.get(Ht.__renderTarget);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ft=0;Ft<Ce;Ft++)xn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Se.get(R).__webglTexture,Q,ot+Ft),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Se.get(V).__webglTexture,be,Et+Ft)),H.blitFramebuffer(Ve,Xe,Ve+Fe,Xe+we,ke,rt,ke+Fe,rt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Se.has(R)){let ht=Se.get(R),Ht=Se.get(V);Z.bindFramebuffer(H.READ_FRAMEBUFFER,N),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let Pi=0;Pi<Ce;Pi++)xn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ht.__webglTexture,Q,ot+Pi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ht.__webglTexture,Q),kn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.__webglTexture,be,Et+Pi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,be),Q!==0?H.blitFramebuffer(Ve,Xe,Ve+Fe,Xe+we,ke,rt,ke+Fe,rt+we,H.COLOR_BUFFER_BIT,H.NEAREST):kn?H.copyTexSubImage3D(Oe,be,ke,rt,Et+Pi,Ve,Xe,Fe,we):H.copyTexSubImage2D(Oe,be,ke,rt,Ve,Xe,Fe,we);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else kn?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Oe,be,ke,rt,Et,Fe,we,Ce,xt,$t,bt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,be,ke,rt,Et,bt.width,bt.height,Ce,xt,bt.data):H.texSubImage3D(Oe,be,ke,rt,Et,Fe,we,Ce,xt,$t,bt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,ke,rt,Fe,we,xt,$t,bt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,ke,rt,bt.width,bt.height,xt,bt.data):H.texSubImage2D(H.TEXTURE_2D,be,ke,rt,Fe,we,xt,$t,bt);Z.pixelStorei(H.UNPACK_ROW_LENGTH,ii),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ut),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,On),Z.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,$r),be===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),Z.unbindTexture()},this.initRenderTarget=function(R){Se.get(R).__webglFramebuffer===void 0&&Re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Re.setTextureCube(R,0):R.isData3DTexture?Re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Re.setTexture2DArray(R,0):Re.setTexture2D(R,0),Z.unbindTexture()},this.resetState=function(){q=0,W=0,j=null,Z.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};_e();var kr=()=>new G,Xo=kr(),Hf=kr(),$c=kr(),Wf=kr(),Kc=kr(),Qc=new je,eh=new Xn,Vs=new Xn,Qn=new hi,Or=288;function qf(n,e,t,i,s,r=!1){let a=!1;for(let l=t;l<i;l+=12)if(Xo.fromArray(e,l),Hf.fromArray(e,l+3),$c.fromArray(e,l+6),Wf.fromArray(e,l+9),n.intersectTriangle(Xo,Hf,$c,!1,Kc)||n.intersectTriangle(Xo,$c,Wf,!1,Kc)){let h=n.origin.distanceTo(Kc);if(h>.048&&h<s&&(s=h,a=!0,r))break}return a?s:1/0}function ex(n){let e=n.geometry.attributes.position.array,t=new Float32Array(Math.ceil(e.length/Or)*6);for(let i=0,s=0;i<e.length;i+=Or,s+=6){Qn.makeEmpty();for(let r=i,a=Math.min(i+Or,e.length);r<a;r+=3)Qn.expandByPoint(Xo.fromArray(e,r));Qn.min.toArray(t,s),Qn.max.toArray(t,s+3)}return n.geometry.boundingBox||n.geometry.computeBoundingBox(),{o:n,packed:t,arr:e}}var Yo=class{constructor(e){this.w=e,this.parts=e.seating.populations.map(()=>[]);for(let t of e.seating.nodes){let{lvl:i,club:s,skySeat:r}=t.userData;this.parts[s?(r?4:3)+2*i:i].push(t),t.geometry.computeBoundingBox()}this.arch=e.static.filter(t=>!/^(Net |Campus|Neighbourhood|Tram|Piazza|Medlock|Tree|Field markings|Grass|Standing seams)/.test(t.userData.group)&&!["glass","poly","paint","net","sign","poster","graphic","domprint","leaf","terrain"].includes(t.userData.style)).map(ex)}blocked(e){let t=e-.005;for(let{o:i,packed:s,arr:r}of this.arch)if(!(!i.visible||!Vs.intersectsBox(i.geometry.boundingBox))){for(let a=0,l=0;a<s.length;a+=6,l+=Or)if(Qn.min.fromArray(s,a),Qn.max.fromArray(s,a+3),Vs.intersectsBox(Qn)&&qf(Vs,r,l,Math.min(l+Or,r.length),t,!0)<t)return!0}return!1}find(e,t,i){Vs.set(t.position,e);let s=Vs.origin,r=1/0,a=null,l=this.w.seating.populations,h=this.w.data.locations;for(let o=0;o<l.length;o++){let c=l[o];for(let f=0;f<c.length;f++){let u=h[c[f]],g=u.x-s.x,y=u.y+.524-s.y,b=u.z-s.z,d=g*e.x+y*e.y+b*e.z;if(!(d<-.26||d>r+.768||u===i||g*g+y*y+b*b-d*d>.59))for(let m of this.parts[o]){if(!m.visible||f>=m.count)continue;m.getMatrixAt(f,Qc),Qc.invert(),eh.copy(Vs).applyMatrix4(Qc);let _=m.geometry;if(!eh.intersectsBox(_.boundingBox))continue;let M=_.attributes.position.array,x=qf(eh,M,0,M.length,r);x>=r||x<t.near||(r=x,a=u)}}}return this.distance=r,a}};_e();_e();var yi=Uint8Array,Gs=Uint16Array,tx=Int32Array,Xf=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yf=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ix=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zf=function(n,e){for(var t=new Gs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new tx(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},jf=Zf(Xf,2),Jf=jf.b,nx=jf.r;Jf[28]=258,nx[258]=28;var $f=Zf(Yf,0),sx=$f.b,S3=$f.r,nh=new Gs(32768);for(ft=0;ft<32768;++ft)gn=(ft&43690)>>1|(ft&21845)<<1,gn=(gn&52428)>>2|(gn&13107)<<2,gn=(gn&61680)>>4|(gn&3855)<<4,nh[ft]=((gn&65280)>>8|(gn&255)<<8)>>1;var gn,ft,Br=(function(n,e,t){for(var i=n.length,s=0,r=new Gs(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Gs(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var l;if(t){l=new Gs(1<<e);var h=15-e;for(s=0;s<i;++s)if(n[s])for(var o=s<<4|n[s],c=e-n[s],f=a[n[s]-1]++<<c,u=f|(1<<c)-1;f<=u;++f)l[nh[f]>>h]=o}else for(l=new Gs(i),s=0;s<i;++s)n[s]&&(l[s]=nh[a[n[s]-1]++]>>15-n[s]);return l}),zr=new yi(288);for(ft=0;ft<144;++ft)zr[ft]=8;var ft;for(ft=144;ft<256;++ft)zr[ft]=9;var ft;for(ft=256;ft<280;++ft)zr[ft]=7;var ft;for(ft=280;ft<288;++ft)zr[ft]=8;var ft,Kf=new yi(32);for(ft=0;ft<32;++ft)Kf[ft]=5;var ft;var rx=Br(zr,9,1);var ax=Br(Kf,5,1),th=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ki=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ih=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},ox=function(n){return(n+7)/8|0},lx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new yi(n.subarray(e,t))};var cx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Bi=function(n,e,t){var i=new Error(e||cx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Bi),!t)throw i;return i},hx=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,l=!t,h=e.i,o=l||h!=2,c=e.f||0,f=e.p||0,u=e.b||0,g=e.l,y=e.d,b=e.m,d=e.n;if(!s||c&&!g)return l?new yi(0):t.subarray(0,e.b||0);l&&(t=new yi(s*3));var m=function(re){var pe=t.length;if(re>pe){var Ne=new yi(Math.max(pe*2,re));Ne.set(t),t=Ne}};do{if(!g){c=ki(n,f,1);var _=ki(n,f+1,3);if(f+=3,_)if(_==1)g=rx,y=ax,b=9,d=5;else if(_==2){var w=ki(n,f,31)+257,p=ki(n,f+10,15)+4,v=w+ki(n,f+5,31)+1;f+=14;for(var T=new yi(v),E=new yi(19),I=0;I<p;++I)E[ix[I]]=ki(n,f+I*3,7);f+=p*3;for(var P=th(E),L=(1<<P)-1,N=Br(E,P,1),I=0;I<v;){var B=N[ki(n,f,L)];f+=B&15;var M=B>>4;if(M<16)T[I++]=M;else{var q=0,W=0;for(M==16?(W=3+ki(n,f,3),f+=2,q=T[I-1]):M==17?(W=3+ki(n,f,7),f+=3):M==18&&(W=11+ki(n,f,127),f+=7);W--;)T[I++]=q}}var j=T.subarray(0,w),F=T.subarray(w);b=th(j),d=th(F),g=Br(j,b,1),y=Br(F,d,1)}else Bi(1);else{var M=ox(f)+4,x=n[M-4]|n[M-3]<<8,S=M+x;if(S>s){h&&Bi(0);break}o&&m(u+x),t.set(n.subarray(M,Math.min(S,M+t.length-u)),u),e.b=u+=x,e.p=f=S*8,e.f=c;continue}if(f>a){h&&Bi(0);break}}o&&m(u+131072);for(var J=(1<<b)-1,oe=(1<<d)-1,me=f;;me=f){var q=g[ih(n,f)&J],Ie=q>>4;if(f+=q&15,f>a){h&&Bi(0);break}if(q||Bi(2),Ie<256)t[u++]=Ie;else if(Ie==256){me=f,g=null;break}else{var ee=Ie-254;if(Ie>264){var I=Ie-257,k=Xf[I];ee=ki(n,f,(1<<k)-1)+Jf[I],f+=k}var X=y[ih(n,f)&oe],O=X>>4;X||Bi(3),f+=X&15;var F=sx[O];if(O>3){var k=Yf[O];F+=ih(n,f)&(1<<k)-1,f+=k}if(f>a){h&&Bi(0);break}o&&m(u+131072);var z=u+ee;if(u<F){var K=r-F,le=Math.min(F,z);for(K+u<0&&Bi(3);u<le;++u)t[u]=i[K+u]}for(;u<z;++u)t[u]=t[u-F]}}e.l=g,e.p=me,e.b=u,e.f=c,g&&(c=1,e.m=b,e.d=y,e.n=d)}while(!c&&(o||u<t.length));return u!=t.length&&l?lx(t,0,u):t.subarray(0,u)};var ux=new yi(0);var fx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Bi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},dx=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Qf(n,e){var t=fx(n),i=n.length-t-8,s=dx(n);return(i<0||s>i*1032)&&Bi(6,"invalid gzip data"),hx(n.subarray(t,-8),{i:2},e&&e.out||new yi(s),e&&e.dictionary)}var px=typeof TextDecoder<"u"&&new TextDecoder,mx=0;try{px.decode(ux,{stream:!0}),mx=1}catch{}_e();var bi={};bi.supported=!0;bi.ready=Promise.resolve();function _i(n){if(!n)throw new Error("Assertion failed")}function Zo(n){return n>>>1^-(n&1)}bi.decodeVertexBuffer=(n,e,t,i,s)=>{_i(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/t&-16,256),l=new Uint8Array(a*t),h=r===0?t:t+t/4,o=i.length-h,c=i.slice(o,o+t),f=r===0?null:i.slice(o+t,o+h),u=1,g=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let b=0;b<e;b+=a){let d=Math.min(e-b,a),m=(d+15&-16)>>>4,_=(m+3&-4)>>>2,M=u;u+=r===0?0:t/4,l.fill(0);for(let x=0;x<t;x++){let S=x*d,w=r===0?0:i[M+(x>>>2)]>>>((x&3)<<1)&3;if(w===2)continue;if(w===3){l.set(i.subarray(u,u+d),S),u+=d;continue}let p=u;u+=_;for(let v=0;v<m;v++){let T=i[p+(v>>>2)]>>>((v&3)<<1)&3,E=g[r===0?0:w+1][T],I=S+(v<<4);if(E!==0)if(E===1){let P=u;u+=2;for(let L=0;L<16;L++){let N=L&7,B=i[P+(L>>>3)]>>>N&1;B===1&&(B=i[u++]),l[I+L]=B}}else if(E===2){let P=u;u+=4;for(let L=0;L<16;L++){let N=6-((L&3)<<1),B=i[P+(L>>>2)]>>>N&3;B===3&&(B=i[u++]),l[I+L]=B}}else if(E===4){let P=u;u+=8;for(let L=0;L<16;L++){let N=4-((L&1)<<2),B=i[P+(L>>>1)]>>>N&15;B===15&&(B=i[u++]),l[I+L]=B}}else l.set(i.subarray(u,u+16),I),u+=16}}for(let x=0;x<d;x++){let S=b+x;for(let w=0;w<t;w+=4){let p=r===0?0:f[w>>>2]&3;if(_i(p!==3),p===0)for(let v=w;v<w+4;v++){let T=Zo(l[v*d+x]),E=c[v]+T&255,I=S*t+v;n[I]=c[v]=E}else if(p===1)for(let v=w;v<w+4;v+=2){let T=Zo(l[v*d+x]+(l[(v+1)*d+x]<<8)),E=c[v]+(c[v+1]<<8);E=E+T&65535;let I=S*t+v;n[I]=c[v]=E&255,n[I+1]=c[v+1]=E>>>8}else if(p===2){let v=w,T=l[v*d+x]+(l[(v+1)*d+x]<<8)+(l[(v+2)*d+x]<<16)+(l[(v+3)*d+x]<<24),E=c[v]+(c[v+1]<<8)+(c[v+2]<<16)+(c[v+3]<<24),I=f[w>>>2]>>>4;E=E^(T>>>I|T<<32-I);let P=S*t+v;n[P]=c[v]=E&255,n[P+1]=c[v+1]=E>>>8&255,n[P+2]=c[v+2]=E>>>16&255,n[P+3]=c[v+3]=E>>>24}}}}let y=Math.max(h,r===0?32:24);if(_i(u==i.length-y),s==="OCTAHEDRAL"){_i(t===4||t===8);let b=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4),d=t===4?127:32767;for(let m=0;m<e*4;m+=4){let _=b[m+0],M=b[m+1],x=b[m+2];_/=x,M/=x;let S=1-Math.abs(_)-Math.abs(M),w=Math.max(-S,0);_-=_>=0?w:-w,M-=M>=0?w:-w;let p=d/Math.sqrt(_*_+M*M+S*S);b[m+0]=Math.round(_*p),b[m+1]=Math.round(M*p),b[m+2]=Math.round(S*p)}}else if(s==="QUATERNION"){_i(t===8);let b=new Int16Array(n.buffer,n.byteOffset,e*4);for(let d=0;d<e*4;d+=4){let m=b[d+3],_=m&3,M=Math.SQRT1_2/(m|3),x=b[d+0]*M,S=b[d+1]*M,w=b[d+2]*M,p=Math.sqrt(Math.max(0,1-x*x-S*S-w*w));b[d+(_+1)%4]=Math.round(x*32767),b[d+(_+2)%4]=Math.round(S*32767),b[d+(_+3)%4]=Math.round(w*32767),b[d+(_+0)%4]=Math.round(p*32767)}}else if(s==="EXPONENTIAL"){_i((t&3)===0);let b=new Uint32Array(1),d=new Float32Array(b.buffer),m=new Int32Array(n.buffer,n.byteOffset,e*(t/4)),_=new Float32Array(n.buffer,n.byteOffset,e*(t/4));for(let M=0;M<e*(t/4);M++){let x=m[M],S=x>>24,w=x<<8>>8;b[0]=S+127<<23,_[M]=d[0]*w}}else if(s==="COLOR"){_i(t===4||t===8);let b=(1<<t*2)-1,d=new(t===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,e*4),m=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4);for(let _=0;_<e*4;_+=4){let M=d[_+0],x=m[_+1],S=m[_+2],w=d[_+3],v=(1<<31-Math.clz32(w)+1)-1,T=M+x-S,E=M+S,I=M-x-S,P=w&v>>1;P=P<<1|P&1;let L=b/v;d[_+0]=Math.round(T*L),d[_+1]=Math.round(E*L),d[_+2]=Math.round(I*L),d[_+3]=Math.round(P*L)}}};function es(n,e){return n[n.offset-1-e&n.length-1]}function Ut(n,e){let t=n.offset;n[t]=e,n.offset=t+1&n.length-1}bi.decodeIndexBuffer=(n,e,t,i)=>{_i(i[0]===225),_i(e%3===0),_i(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=e/3,a=1,l=a+r,h=i.length-16;function o(){let d=0;for(let m=0;;m+=7){let _=i[l++];if(d|=(_&127)<<m,_<128)return d}}let c=0,f=0,u=new Uint32Array(32),g=new Uint32Array(16);u.offset=0,g.offset=0;function y(d){return f+=Zo(d)}let b=0;for(let d=0;d<r;d++){let m=i[a++],_=m>>>4,M=m&15;if(_<15){let x=es(u,(_<<1)+0),S=es(u,(_<<1)+1),w=-1;if(M===0)w=c++,Ut(g,w);else if(M<13)w=es(g,M);else if(M===13)w=--f,Ut(g,w);else if(M===14)w=++f,Ut(g,w);else if(M===15){let p=o();w=y(p),Ut(g,w)}Ut(u,S),Ut(u,w),Ut(u,w),Ut(u,x),s[b++]=x,s[b++]=S,s[b++]=w}else{let x=-1,S=-1,w=-1;if(M<14){let p=i[h+M],v=p>>>4,T=p&15;x=c++,v===0?S=c++:S=es(g,v-1),T===0?w=c++:w=es(g,T-1),Ut(g,x),v===0&&Ut(g,S),T===0&&Ut(g,w)}else{let p=i[l++];p===0&&(c=0);let v=p>>>4,T=p&15;M===14?x=c++:x=y(o()),v===0?S=c++:v===15?S=y(o()):S=es(g,v-1),T===0?w=c++:T===15?w=y(o()):w=es(g,T-1),Ut(g,x),(v===0||v===15)&&Ut(g,S),(T===0||T===15)&&Ut(g,w)}Ut(u,x),Ut(u,S),Ut(u,S),Ut(u,w),Ut(u,w),Ut(u,x),s[b++]=x,s[b++]=S,s[b++]=w}}};bi.decodeIndexSequence=(n,e,t,i)=>{_i(i[0]===209),_i(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let h=0;for(let o=0;;o+=7){let c=i[r++];if(h|=(c&127)<<o,c<128)return h}}let l=new Uint32Array(2);for(let h=0;h<e;h++){let o=a(),c=o&1,f=Zo(o>>>1);s[h]=l[c]+=f}};bi.decodeGltfBuffer=(n,e,t,i,s,r)=>{let a={ATTRIBUTES:bi.decodeVertexBuffer,TRIANGLES:bi.decodeIndexBuffer,INDICES:bi.decodeIndexSequence};_i(a[s]!==void 0),a[s](n,e,t,i,r)};bi.decodeGltfBufferAsync=(n,e,t,i,s)=>{let r=new Uint8Array(n*e);return bi.decodeGltfBuffer(r,n,e,t,i,s),Promise.resolve(r)};var jt=n=>new G(n[0],n[2],-n[1]);var zi=globalThis.EASTLANDS||null,ed=typeof Ze>"u"?{}:Ze,jo=n=>zi?.[n]||"./"+n+(ed[n]?"?v="+ed[n]:"");async function gx(n){if(zi&&zi[n]){let t=atob(zi[n].split(",")[1]),i=new Uint8Array(t.length);for(let s=0;s<i.length;s++)i[s]=t.charCodeAt(s);return i}let e=await fetch(jo(n),{priority:"high"});if(!e.ok)throw Error(n+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function td(n,e=!0,t=8){let i=await new wr().loadAsync(jo(n));return e&&(i.wrapS=i.wrapT=Ss),i.minFilter=ri,i.magFilter=mt,i.anisotropy=t,i.name=n,i}async function id(n){let e=await gx("etihad.stad");n(.4);let t;if(typeof DecompressionStream=="function")try{let M=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));t=new Uint8Array(await new Response(M).arrayBuffer())}catch{}t??(t=Qf(e)),e=null;let s=4+new DataView(t.buffer,t.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,s)));function a(M,x,S,w){let p=new Uint8Array(M*x);return bi.decodeVertexBuffer(p,M,x,t.subarray(s+S,s+S+w)),p}let l=r.indirect?a(r.indirect[0],4,...r.indirect.slice(1)):null,h=0,o=r.reverse?a(r.reverse[0],4,...r.reverse.slice(1)):null,c=r.flood?a(r.flood[0],4,...r.flood.slice(1)):null,f=[],u=new Map;for(let[M,x,S,w,p,v,T,E]of r.meshes){let I=a(S,w,p,v),P=new Int32Array(I.buffer),L=new Uint16Array(I.buffer),N=new Float32Array(S*3),B=new Uint8Array(S*4),q=new Uint16Array(S*2);for(let F=0,J=0;F<S;F++,J+=w){let oe=J>>2;N[3*F]=P[oe]/4096,N[3*F+1]=P[oe+2]/4096,N[3*F+2]=-P[oe+1]/4096,B[4*F]=I[J+12],B[4*F+1]=I[J+13],B[4*F+2]=I[J+14],B[4*F+3]=I[J+15],w===20&&(q[2*F]=L[J/2+8],q[2*F+1]=L[J/2+9])}let W=new ui,j=u.get(S);if(!j){let F=S>65535?new Uint32Array(S*1.5):new Uint16Array(S*1.5);for(let J=0,oe=0;J<S;J+=4,oe+=6)F[oe]=J,F[oe+1]=J+1,F[oe+2]=J+2,F[oe+3]=J,F[oe+4]=J+2,F[oe+5]=J+3;j=new Ot(F,1),u.set(S,j)}if(W.setIndex(j),E){let F=a(S,4,T,E);W.setAttribute("polish",new Ot(new Int8Array(F.buffer,F.byteOffset,F.byteLength),4,!0))}W.setAttribute("position",new Ot(N,3)),W.setAttribute("tint",new Ot(B,4,!0)),W.setAttribute("uv",new Ot(q,2,!0)),l&&(M.startsWith("Seat_L")||W.setAttribute("irradiance",new Ot(l.subarray(h,h+4*S),4,!0)),c&&!M.startsWith("Seat_L")&&W.setAttribute("spotsLight",new Ot(c.subarray(h,h+4*S),4,!0)),h+=4*S),W.computeBoundingSphere(),f.push({group:M,material:x,geometry:W})}n(.64);let g=a(r.chairs,24,...r.chairData),y=new DataView(g.buffer),b=[],d=new Map,m=new Map;for(let[M,x]of r.blocks.entries())x.i=M,x.rows=new Map,x.start=x.first,x.end=x.first+x.count,d.set(x.id,x);for(let M=0;M<r.chairs;M++){let x=M*24,S=y.getFloat32(x,!0),w=y.getFloat32(x+8,!0),p=-y.getFloat32(x+4,!0),v=y.getFloat32(x+12,!0),T=y.getUint16(x+16,!0),E=g[x+18],I=g[x+19],P=g[x+20],L=g[x+21],N={x:S,y:w,z:p,a:v,id:T,row:E,no:I,flags:P,side:L,index:M},B=d.get(T);if(!B)throw Error("Missing stand "+T);B.rows.has(E)||B.rows.set(E,[]),B.rows.get(E).push(N),b.push(N),m.set(T*1e4+E*100+I,N)}r.spots.forEach(M=>{M.eye=jt(M.pos),M.target=jt(M.look)});let _=Object.fromEntries(r.spots.map(M=>[M.id,M]));return{...r,geos:f,locations:b,spots:_,parts:d,lookup:m,backLight:o,instanceLight:l?.subarray(h),instanceLights:c?.subarray(h)}}var Vr=()=>new Promise(n=>requestAnimationFrame(n));var{sin:ts,cos:Pn,min:U3,max:F3,acos:O3,asin:nd,atan2:Jo,PI:Dn}=Math,Gr=Dn/180,Ei=Ai.clamp,sd=new G(0,1,0),Hr=(n,e)=>n+Math.atan2(ts(e-n),Pn(e-n)),vx=n=>n*n*(3-2*n),Ln=(n,e=3)=>String(n).padStart(e,"0"),Wr=["\u4E1C\u770B\u53F0","\u4E1C\u5357\u89D2","\u5357\u770B\u53F0","\u897F\u5357\u89D2","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u897F\u5317\u89D2","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0","\u4E1C\u5317\u89D2"],Ko=["\u4E0B\u5C42","\u4E2D\u5C42","\u5317\u4FA7\u4E0A\u5C42","\u4E0A\u5C42","\u5357\u4FA7\u4E0A\u5C42"],Hs={lightSlot:["\u900F\u5149\u9AD8\u7A97","\u4E1C\u4FA7 \xB7 \u7ACB\u9762\u659C\u6491\u4E0E\u767E\u53F6","layers"],louvres:["\u672B\u6392\u767E\u53F6","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u9876\u90E8\u8D70\u9053","layers"],topStep:["\u6700\u9AD8\u4E00\u6392","\u4E1C\u770B\u53F0 \xB7 305 \u533A\u672B\u6392","stadium"],cityMosaic:["\u767D\u8272 CITY \u6392\u5B57","\u6B63\u5BF9\u4E1C\u770B\u53F0 \xB7 \u4E09\u5C42\u5EA7\u4F4D","stadium"],eastCloth:["\u7403\u8FF7\u6A2A\u5E45","\u4E1C\u770B\u53F0 \xB7 \u5E03\u5E45\u4E0E\u5EA7\u5E2D","layers"],westCloth:["\u897F\u4FA7\u6A2A\u5E45","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u7EA2\u84DD\u5E03\u5E45","layers"],fanBanner:["\u6A2A\u5E45\u8FD1\u666F","\u4E0A\u5C42 \xB7 \u7F1D\u8FB9\u4E0E\u91D1\u5C5E\u6263","layers"],upperExit:["316 \u533A\u5165\u53E3","\u5357\u770B\u53F0\u4E0A\u5C42 \xB7 \u5206\u6D41\u697C\u68AF","arch"],upperWalk:["\u8D70\u51FA\u901A\u9053","316 \u533A \xB7 \u671B\u5411\u5317\u770B\u53F0","stadium"],upperDoor:["\u697C\u68AF\u95F4","316 \u533A \xB7 \u51FA\u53E3\u5185\u4FA7","arch"],upperReturn:["\u4E1C\u770B\u53F0\u4E0A\u5C42","305 \u533A \xB7 \u901A\u9053\u4E0A\u65B9","seat"],southName:["\u5357\u770B\u53F0\u5B57\u724C","\u4E0A\u5C42 \xB7 ETIHAD STADIUM","layers"],letterSide:["\u5B57\u724C\u4FA7\u9762","\u94DD\u5236\u5305\u8FB9\u4E0E\u706F\u7BB1\u5B57","layers"],southUpper:["\u5357\u770B\u53F0\u6B63\u9762","\u5854\u697C\u3001\u5305\u53A2\u4E0E\u4E09\u5C42\u770B\u53F0","stadium"],southMark:["PUMA \u8DC3\u732B","\u5357\u770B\u53F0 \xB7 \u8D5E\u52A9\u6807\u5FD7","layers"],southGlass:["\u5357\u7ACB\u9762","\u73BB\u7483\u5E55\u5899\u4E0E\u961F\u5FBD","arch"],southCat:["\u5357\u770B\u53F0\u5916\u5899","\u73BB\u7483\u5E55\u5899 \xB7 \u84DD\u8272\u8DC3\u732B","layers"],southDusk:["\u5357\u4FA7\u5916\u5899","\u4ECE\u4E1C\u5357\u89D2\u671B\u5411\u961F\u5FBD","arch"],gateLetters:["\u897F\u4FA7\u7403\u573A\u540D","\u63A5\u5F85\u5927\u5385\u5916\u5899 \xB7 \u7ACB\u4F53\u5B57","arch"],eaves:["\u900F\u5149\u5C4B\u6A90","\u897F\u770B\u53F0 \xB7 \u6AA9\u6761\u4E0E\u5DE5\u5B57\u6881","layers"],northTip:["\u5317\u770B\u53F0\u6881\u7AEF","\u5916\u6311\u77ED\u6881 \xB7 \u8FDE\u63A5\u677F","layers"],lineArray:["\u60AC\u540A\u97F3\u7BB1","\u4E1C\u770B\u53F0 \xB7 \u5F27\u5F62\u7EBF\u9635\u5217","layers"],goalCam:["\u95E8\u540E\u673A\u4F4D","\u9065\u63A7\u4E91\u53F0\u4E0E\u9540\u819C\u955C\u7EC4","camera"],sideMic:["\u573A\u8FB9\u62FE\u97F3","\u4E1C\u4FA7\u8FB9\u7EBF \xB7 \u9632\u98CE\u7F69","layers"],cameraRig:["\u8F6C\u64AD\u6444\u5F71\u673A","\u4E2D\u7EBF\u9644\u8FD1 \xB7 \u673A\u8EAB\u4E0E\u4E91\u53F0","camera"],suite:["\u89C2\u8D5B\u5305\u53A2","\u5317\u770B\u53F0 \xB7 \u6A61\u6728\u9910\u5385","layers"],tap:["\u53F0\u9762\u7EC6\u8282","\u9EC4\u94DC\u996E\u6599\u9F99\u5934","layers"],boxDoor:["\u5305\u53A2\u63A8\u62C9\u95E8","\u4ECE\u5BA4\u5185\u671B\u5411\u8349\u576A","arch"],roomSeat:["\u79C1\u4EBA\u9633\u53F0","\u5317\u770B\u53F0\u9AD8\u4F4D\u89C2\u8D5B","stadium"],terrace:["\u9633\u53F0\u6392\u5EA7","\u53CC\u6392\u8F6F\u6905\u4E0E\u73BB\u7483\u62A4\u680F","layers"],privateBar:["\u5305\u53A2\u5427\u53F0","\u9762\u5411\u9910\u684C\u4E0E\u5C55\u793A\u67B6","layers"],lodge:["\u5317\u770B\u53F0\u9876\u5C42","\u89C2\u8D5B\u5305\u53A2\u5916\u7ACB\u9762","arch"],cornerSteel:["\u897F\u5357\u89D2\u94A2\u67B6","\u8F6C\u89D2\u68C0\u4FEE\u5ECA\u4E0E\u9AD8\u7A97","layers"],highWire:["\u5317\u770B\u53F0\u6A2A\u7D22","\u63A5\u5934\u4E0E\u6241\u94A2\u8033\u677F","stadium"],roofPin:["\u5F20\u7D27\u63A5\u5934","\u5317\u7AEF\u94A2\u7D22 \xB7 \u9500\u8F74\u7EC6\u8282","layers"],northArray:["\u5317\u770B\u53F0\u97F3\u7BB1","\u7AD6\u5411\u9635\u5217 \xB7 \u94A2\u7D22\u60AC\u6302","layers"],covScreen:["\u8D5B\u524D\u5BF9\u9635","\u4E1C\u5357\u89D2\u5927\u5C4F \xB7 CITY / COV","layers"],asahiBank:["\u53CC\u6392 Asahi","\u5357\u95E8\u540E \xB7 \u5206\u6392\u6EDA\u52A8","layers"],covHome:["\u4E3B\u573A\u6B22\u8FCE\u8BED","\u5357\u770B\u53F0 \xB7 \u4E2D\u6BB5\u56FA\u5B9A\u5C4F","layers"],covGoal:["\u767D\u8272\u8FDB\u7403\u5C4F","\u4E1C\u770B\u53F0 \xB7 GOAL","layers"],attendance:["\u5230\u573A\u4EBA\u6570","60,765 \xB7 \u4E1C\u5357\u89D2\u5927\u5C4F","layers"],hospitality:["\u6BD4\u8D5B\u5E7F\u544A","\u66FC\u57CE\u793C\u9047 \xB7 \u4E1C\u770B\u53F0","layers"],coventry:["\u5317\u770B\u53F0\u5305\u53A2","\u66FC\u57CE\u5BF9\u8003\u6587\u5782 \xB7 \u5B9E\u62CD\u673A\u4F4D","stadium"],september:["\u897F\u5317\u89D2\u8D5B\u524D","\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170 \xB7 \u5B9E\u62CD\u673A\u4F4D","stadium"],fixture:["\u5BF9\u9635\u5927\u5C4F","\u8054\u8D5B\u8D5B\u524D \xB7 \u4E24\u961F\u961F\u5FBD","layers"],ohana:["\u70ED\u8EAB\u73AF\u5C4F","Yas Residences \xB7 \u4E1C\u770B\u53F0","layers"],mandarin:["\u6BD4\u8D5B\u73AF\u5C4F","\u6587\u534E\u4E1C\u65B9 \xB7 \u5357\u770B\u53F0","layers"],celebration:["\u8FDB\u7403\u73AF\u5C4F","\u8FDE\u7EED\u7FFB\u52A8\u7684 GOAL","layers"],runoff:["\u89D2\u65D7\u8FB9\u7684\u5C0F\u724C","\u897F\u5317\u89D2 \xB7 \u4E09\u5757\u5370\u5237\u677F","pin"],railGate:["\u901A\u5F80\u573A\u5730","032 \u533A \xB7 \u62A4\u680F\u4E0E\u901A\u9053\u95E8","pin"],switchBox:["\u573A\u8FB9\u8BBE\u5907\u67DC","\u897F\u5317\u89D2 \xB7 \u6563\u70ED\u5B54\u4E0E\u642D\u6263","layers"],academy:["\u79FB\u52A8\u7403\u95E8","\u5317\u4FA7\u70ED\u8EAB\u533A \xB7 \u9632\u98DE\u7403\u7F51","field"],bollards:["\u573A\u8FB9\u9694\u79BB\u7EF3","\u6280\u672F\u533A \xB7 \u9540\u94EC\u7ACB\u67F1","pin"],sponsorPaint:["\u8FB9\u7EBF\u5B57\u6807","\u6280\u672F\u533A\u8349\u9762 \xB7 \u4FEF\u89C6","field"],dew:["\u53F6\u5C16\u6C34\u73E0","\u6E7F\u8349 \xB7 \u8D34\u5730 3.8 \u5398\u7C73","drop"],spray:["\u9006\u5149\u6C34\u96FE","\u897F\u4FA7\u8349\u576A \xB7 \u8D5B\u524D\u6D12\u6C34","drop"],watering:["\u5168\u573A\u55B7\u704C","\u897F\u4FA7\u8FB9\u7EBF \xB7 \u6C34\u5F27","field"],jet:["\u65CB\u8F6C\u55B7\u5934","\u55B7\u5634 \xB7 \u5347\u964D\u7B52\u4E0E\u5BC6\u5C01\u73AF","layers"],droplets:["\u6C34\u6EF4\u8FD1\u666F","\u8349\u5C16\u9AD8\u5EA6 \xB7 \u55B7\u704C\u6C34\u67F1","drop"],dining:["\u7A97\u8FB9\u9910\u5E2D","\u96A7\u9053\u4FF1\u4E50\u90E8 \xB7 \u9910\u5385","layers"],brass:["\u5427\u53F0\u8FD1\u666F","\u62C9\u4E1D\u91D1\u5C5E\u4E0E\u9152\u67B6","layers"],lineup:["\u73BB\u7483\u901A\u9053","\u4ECE\u7403\u5458\u5165\u53E3\u671B\u5411\u7403\u573A","arch"],stairwell:["\u5BA4\u5185\u9636\u68AF","\u4ECE\u901A\u9053\u56DE\u770B\u697C\u68AF","layers"],mouth:["\u51FA\u573A\u53E3","\u95E8\u6963\u548C\u4F38\u7F29\u68DA","arch"],tunnelGlass:["\u5355\u5411\u73BB\u7483","\u8D35\u5BBE\u5E2D\u770B\u901A\u9053","layers"],tv:["\u89D2\u90E8\u5927\u5C4F","\u573A\u5185\u591A\u673A\u4F4D\u8F6C\u64AD","layers"],detail:["\u5EA7\u6905\u8FD1\u666F","\u4E1C\u770B\u53F0 \xB7 \u7FFB\u6298\u5EA7","seat"],east:["\u4E1C\u770B\u53F0","\u4E0B\u5C42\u4E2D\u7EBF","stadium"],gallery:["\u770B\u53F0\u4E0A\u5C42","\u5317\u4FA7 240 \u533A","seat"],longLens:["\u5BF9\u9762\u770B\u53F0\u7279\u5199","6 \u533A \xB7 \u4ECE\u897F\u770B\u53F0\u653E\u5927","seat"],skySeat:["\u5317\u770B\u53F0\u8F6F\u5305\u5EA7","136 \u533A \xB7 \u5929\u84DD\u8272\u7FFB\u6298\u5EA7","seat"],skyRows:["\u8F6F\u5305\u5EA7\u5E2D","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u4E2D\u5C42","layers"],northLine:["\u6CBF\u6392\u770B\u53F0","135 \u533A \xB7 \u671B\u5411\u4E1C\u770B\u53F0","seat"],skylineRow:["\u770B\u53F0\u8F6C\u89D2","132 \u533A \xB7 \u6905\u80CC\u4E0E\u9636\u68AF","seat"],clubSeat:["\u5305\u53A2\u5EA7\u6905","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u8F6F\u5305\u5EA7\u6905","seat"],flag:["\u89D2\u65D7","\u4E1C\u5357\u89D2 \xB7 \u8FD1\u8DDD\u79BB","pin"],knot:["\u7403\u7F51\u7279\u5199","\u7F51\u7ED3\u4E0E\u56FA\u5B9A\u69FD","field"],net:["\u95E8\u5185\u89C6\u89D2","\u4ECE\u7403\u7F51\u770B\u5168\u573A","field"],press:["\u5BA2\u961F\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],headrest:["\u66FF\u8865\u5E2D\u5934\u6795","BYD \u523A\u7EE3\u548C\u76AE\u9769","seat"],seats:["\u4E3B\u961F\u5E2D\u8FD1\u666F","\u5EA7\u6905\u4E0E\u5934\u6795","seat"],lounge:["\u96A7\u9053\u4FF1\u4E50\u90E8","\u73BB\u7483\u5899\u540E\u7684\u4F11\u606F\u5BA4","arch"],accessible:["\u65E0\u969C\u788D\u5E73\u53F0","\u5317\u770B\u53F0 \xB7 \u966A\u540C\u5EA7\u4E0E\u8F6E\u6905\u4F4D","seat"],ledGlow:["\u8349\u9762\u53CD\u5149","\u4E1C\u4FA7\u591C\u666F \xB7 \u6E7F\u8349\u4E0E\u5C4F\u5E55","field"],ledTest:["\u5C4F\u5E55\u8054\u8C03","\u6D32\u660E\u4F53\u80B2 \xB7 \u73B0\u573A\u6D4B\u8BD5\u753B\u9762","layers"],cabinetFace:["\u53D1\u5149\u6A21\u7EC4","6.25 \u6BEB\u7C73\u95F4\u8DDD \xB7 \u8FD1\u8DDD\u79BB","layers"],cabinetBack:["\u5C4F\u5E55\u540E\u65B9","\u7BB1\u4F53\u80CC\u677F \xB7 \u4E1C\u4FA7\u53CC\u6392\u5C4F\u4E4B\u95F4","layers"],cabinetLatch:["\u5FEB\u62C6\u65CB\u6263","\u6A21\u7EC4\u63A5\u5934\u4E0E\u6CE8\u5851\u7B4B","layers"],cabinetJack:["\u652F\u811A\u4E0E\u62C9\u6746","\u6298\u53E0\u811A\u67B6 \xB7 \u4E1C\u4FA7\u5C4F\u4F53","layers"],cabinetGate:["\u6D3B\u52A8\u95E8\u677F","\u5B9A\u5236\u80CC\u67B6\u4E0E\u95E8\u94F0\u94FE","layers"],ledSteps:["\u53F0\u9636\u5E7F\u544A","\u4E1C\u770B\u53F0 \xB7 \u7AD6\u5411 LED","layers"],pixel:["\u706F\u7BB1\u5FAE\u8DDD","\u53D1\u5149\u70B9\u4E0E\u5C4F\u4F53\u63A5\u7F1D","layers"],canopywalk:["\u5E7F\u573A\u6811\u4E0B","\u5E97\u94FA\u4E0E\u5EA7\u6905","pin"],plazaview:["\u5317\u4FA7\u8857\u666F","\u7535\u8F66\u7AD9\u5916","arch"],europe:["\u6B27\u51A0\u4E4B\u591C","\u66FC\u57CE\u5BF9\u96C5\u5178 AEK \xB7 \u8D5B\u524D","field"],slate:["\u6B27\u51A0\u5BF9\u9635\u5C4F","\u4E1C\u5317\u89D2 \xB7 \u53CC\u961F\u5FBD","layers"],league:["\u6B27\u51A0\u73AF\u5C4F","\u4E1C\u770B\u53F0 \xB7 \u52A8\u6001\u5F69\u5E26","layers"],kickoff:["\u4E2D\u7EBF\u8D34\u5730","\u4E1C\u770B\u53F0 \xB7 \u591C\u573A\u706F\u5149","field"],projectors:["\u9876\u68DA\u706F\u9635","\u53CC\u5C42\u6295\u5149\u706F\u67B6","layers"],broadcast:["\u7535\u89C6\u8F6C\u64AD\u5E2D","\u53CC\u6392 LED \u62FC\u63A5\u89C6\u89D2","stadium"],led:["\u4E1C\u4FA7\u5E7F\u544A\u5C4F","\u573A\u8FB9\u706F\u7BB1","layers"],ledTV:["\u5E7F\u544A\u5C4F\u957F\u7126","\u8F6C\u64AD\u5E2D \xB7 \u53CC\u6392\u8054\u5C4F","pin"],grass:["\u8349\u53F6\u5FAE\u8DDD","\u4E2D\u7EBF \xB7 \u8D34\u5730 5.8 \u5398\u7C73","field"],post:["\u95E8\u67F1\u4E0B\u65B9","\u7403\u7F51\u4E0E\u95E8\u7EBF","field"],home:["\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u4E2D\u7EBF\u5168\u666F","stadium"],northbox:["\u5317\u770B\u53F0\u5305\u53A2","\u4FEF\u77B0\u6574\u7247\u8349\u576A","seat"],southdeck:["\u5357\u770B\u53F0","\u7403\u95E8\u540E\u65B9","seat"],pitch:["\u4E2D\u5708","\u7403\u5458\u89C6\u7EBF","field"],corner:["\u4E1C\u5357\u89D2\u65D7\u533A","\u8D34\u8FD1\u8FB9\u7EBF","pin"],bench:["\u4E3B\u961F\u6559\u7EC3\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],goal:["\u5357\u7403\u95E8","\u7403\u7F51\u8FD1\u666F","field"],walkout:["\u7403\u5458\u901A\u9053","\u8D70\u5411\u7403\u573A","arch"],aerial:["\u7403\u573A\u5168\u666F","\u81EA\u7531\u73AF\u7ED5","orbit"],overhead:["\u7403\u573A\u5E73\u9762","\u4FEF\u89C6\u770B\u53F0","map"],westDoor:["\u897F\u63A5\u5F85\u5904","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u73BB\u7483\u96E8\u68DA","arch"],teamWalk:["\u84DD\u6BEF\u533A","\u897F\u5165\u53E3 \xB7 \u7403\u961F\u62B5\u8FBE\u8DEF\u7EBF","pin"],westFeed:["\u84DD\u6BEF\u5927\u5C4F","\u897F\u5165\u53E3 \xB7 \u6237\u5916\u8F6C\u64AD","tv"],eastGate:["\u4E1C\u63A5\u5F85\u5904","\u4E1C\u770B\u53F0 \xB7 \u73BB\u7483\u95E8\u5385","arch"],entry:["\u4E3B\u5165\u53E3","\u897F\u4FA7\u5E7F\u573A","arch"],spiral:["\u87BA\u65CB\u5761\u9053","\u6845\u6746\u4E0E\u62C9\u7D22","layers"],cables:["\u7A7A\u4E2D\u6B65\u9053","\u5C4B\u9876\u7ED3\u6784","layers"],ramp:["\u5761\u9053\u5E73\u53F0","\u4E1C\u770B\u53F0\u5916\u5899","layers"],store:["\u66FC\u57CE\u5546\u5E97","\u5E7F\u573A\u4E1C\u4FA7","arch"],cladding:["\u9152\u5E97\u4E0E\u5E55\u5899","\u6298\u677F\u4E0E\u73BB\u7483","layers"],northair:["\u5317\u4FA7\u822A\u62CD","\u573A\u9986\u4E0E\u5E7F\u573A","orbit"],northwalk:["\u96E8\u68DA\u4E0B\u65B9","\u5317\u4FA7\u6B65\u884C\u5165\u53E3","arch"],square:["\u6885\u5FB7\u6D1B\u514B\u5E7F\u573A","\u5317\u770B\u53F0\u5916\u4FA7","arch"],pedestrian:["\u7403\u573A\u5357\u4FA7","\u5357\u770B\u53F0\u5916\u5899","pin"]};var $o=class{constructor(e,t,i){this.w=e,this.camera=e.camera,this.change=t,this.draw=i,this.eye=new G,this.base=new G(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,i=this.camera.aspect<1,s=["slate","fixture","tv","westFeed","attendance","covScreen"].includes(e),r=i?Math.min(s?3.84:1.51,(s?1.15:1)/this.camera.aspect):1;t.k1&&!i&&(r=Math.max(1,Math.min(1.224,16/9/this.camera.aspect)));let a=Math.min(100,360/Dn*Math.atan(Math.tan(t.fov*Dn/360)*r));if(e==="aerial"||e==="overhead"){let o=t.eye.clone().sub(this.base),c=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(o.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(o.normalize(),c),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}let l={...t,seat:null,fov:a,mode:"view"};if(["southName","southGlass","southDusk","southMark","southCat","lodge"].includes(e)){let o={lodge:.339,southName:.434,southGlass:.394,southDusk:.494,southMark:.148,southCat:.339}[e];l.fov=Math.max(a,Math.min(100,360/Dn*Math.atan(o/this.camera.aspect)))}if(i&&["southName","southGlass","southDusk","gateLetters"].includes(e)){let o=l.target.clone().sub(l.eye),c=o.clone().cross(sd).normalize(),f=e==="gateLetters"?1.94:e==="southName"?1.167:1.116;l.eye=l.eye.clone().addScaledVector(o,1-f),e==="gateLetters"&&(l.fov=89);let u=2*f*o.length()*this.camera.aspect*Math.tan(l.fov*Dn/360);l.target=l.target.clone().addScaledVector(c,u*.064)}let h={asahiBank:.226,covHome:.174,coventry:.499,roomSeat:.49,boxDoor:.469,goalCam:.303,sideMic:.358,cameraRig:.39,roofPin:.32,attendance:.143,covScreen:.139,hospitality:.241};if(Object.hasOwn(h,e)&&this.camera.aspect<1.32){let o=h[e],c=360/Dn*Math.atan(o/this.camera.aspect);if(l.fov=Math.max(l.fov,Math.min(101.5,c)),i&&["covHome","attendance","covScreen"].includes(e)){let f=l.target.clone().sub(l.eye),u=f.clone().cross(sd).normalize();l.target=l.target.clone().addScaledVector(u,f.length()*o*.107)}}return i&&e==="gateLetters"&&(l.eye=jt([-130.22,3.756,13.741]),l.target=jt([-96.681,-1.212,19.88]),l.fov=360/Dn*Math.atan(.461/this.camera.aspect)),i&&e==="louvres"&&(l.fov=76),i&&e==="cityMosaic"&&(l.fov=97),i&&e==="letterSide"&&(l.fov=Math.min(98,a*1.53)),i&&e==="longLens"&&(l.fov=2.06),i&&e==="europe"&&(l.target=jt([54.31,77.85,13.665])),i&&(e==="fixture"||e==="slate")&&(l.target=jt([53.54,77.89,21.16])),i&&e==="droplets"&&(l.target=jt([-11.488,-10.546,.162])),i&&e==="spray"&&(l.target=jt([-14.65,-9.54,1.954])),i&&["cabinetBack","cabinetGate"].includes(e)&&(l.fov=Math.min(99,a+17)),i&&e==="mandarin"&&(l.fov=Math.min(97,a*1.64)),i&&e==="lineArray"&&(l.fov=Math.min(96,a+6)),l}atPreset(){if(this.mode!=="view"||this.tween||this.tour||!this.w.data.spots[this.id])return!1;let e=this.aim(this.preset(this.id));return this.eye.distanceToSquared(e.eye)<1e-8&&Math.abs(this.fov-e.fov)<1e-4&&Math.abs(this.tilt-e.tilt)<1e-5&&Math.abs(Hr(e.az,this.az)-e.az)<1e-5}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:Jo(-t.x,-t.z),tilt:Ei(nd(Ei(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let i=this.pose(),s=this.aim(e);s.az=Hr(i.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let l=i.eye.distanceTo(s.eye),h=a&&this.seat&&l<3.55;if(h&&(s.az=i.az,s.fov=i.fov,s.tilt=i.tilt),t||this.reduced||l<.003)this.apply(s),this.tween=null;else{let o=this.mode==="orbit"&&r==="orbit",c=this.mode==="view"&&r==="view"&&this.id==="pitch"&&i.eye.y<2.4,f=!h&&!o&&!c;this.tween={start:i,end:s,cut:f,orbit:o,time:performance.now(),duration:f?470:h?280:836}}this.change(),this.draw()}go(e,t=!1){this.tour=!1,this.standing=!1,["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new G(e.x-.07*ts(e.a),e.y+(this.standing?1.705:1.213),e.z-.07*Pn(e.a)),i=new G(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:i,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let i=this.seat;if(!i)return!1;let s=this.w.data.parts.get(i.id),r=s.rows.get(i.row);if(t){let l=s.rows.get(i.row+t);if(!l)return!1;let h=l.reduce((o,c)=>Math.abs(o.x-i.x)+Math.abs(o.z-i.z)<Math.abs(c.x-i.x)+Math.abs(c.z-i.z)?o:c);return this.sit(h),!0}let a=r[r.indexOf(i)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*ts(this.az)*Pn(this.tilt),-this.radius*ts(this.tilt),this.radius*Pn(this.az)*Pn(this.tilt)).add(this.base),e.position.copy(this.eye);let t=this.w.data.spots[this.id];e.userData.newsLens=-(t?.k1||0),e.rotation.set(this.tilt,this.az,(t?.roll||0)*Gr,"YXZ"),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let i=Ei((e-t.time)/t.duration,0,1),s=vx(i);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*i),1.45),i<.5?(this.apply(t.start),this.fov*=1-.048*(2*i)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*i)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=Ai.lerp(t.start[r],t.end[r],s)}i===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let i=(this.mode==="orbit"?2.2:this.fov*Gr*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*i*(this.mode==="orbit"?-1:1),this.tilt=Ei(this.tilt+t*i*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}sight(e,t){let i=this.w,s=this.camera,r=Math.tan(t*Gr*.5),a=r*s.aspect,l=(2*e.x/i.canvas.clientWidth-1)*a,h=(1-2*e.y/i.canvas.clientHeight)*r,o=i.data.spots[this.id],f=o?.k1&&i.lens.active&&i.quality!=="low"&&(!i.compact||i.quality==="high")?Math.min(-o.k1,.056/Math.max(.01,a*a+r*r))*(l*l+h*h):0,u=1;if(f)for(let y=0;y<4;y++)u=1-f/(u*u);let g=new G(l/u,h/u,-1).normalize();return o?.roll&&g.applyAxisAngle(new G(0,0,1),o.roll*Gr),g}zoom(e,t=null,i=t){if(this.stop(),this.mode==="orbit")this.radius=Ei(this.radius*Math.exp(e),this.w.roof?112:72,Math.max(500,311/this.camera.aspect));else{let s=Ei(this.fov*Math.exp(e),1.5,103);if(t&&i){let r=this.sight(t,this.fov).applyEuler(new Oi(this.tilt,this.az,0,"YXZ")),a=this.sight(i,s),l=Jo(a.y,-a.z),h=nd(Ei(r.y/Math.hypot(a.y,a.z),-1,1)),o=Hr(this.tilt,h-l),c=Hr(this.tilt,Dn-h-l);this.tilt=Ei(Math.abs(c-this.tilt)<Math.abs(o-this.tilt)?c:o,-1.569,1.56);let f=a.y*ts(this.tilt)+a.z*Pn(this.tilt);Math.hypot(r.x,r.z)>2e-4&&(this.az=Hr(this.az,Jo(r.x,r.z)-Jo(a.x,f)))}this.fov=s}this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let i=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new G(Pn(this.az),0,-ts(this.az)),-e*i),this.base.addScaledVector(new G(ts(this.az),0,Pn(this.az)),-t*i),this.base.x=Ei(this.base.x,-117,117),this.base.z=Ei(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let i=this.w;if(this.tour||this.tween||this.mode==="orbit"&&i.roof||["spiral","square","southDusk","southGlass","southCat","gateLetters","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk","plazaview","canopywalk"].includes(this.id))return null;let s=i.camera,r=new je().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=i.canvas.clientHeight,l=i.canvas.clientWidth;this.picker??(this.picker=new Yo(i));let h=this.sight({x:e,y:t},s.fov).applyEuler(new Oi(this.tilt,this.az,0,"YXZ")),o=this.picker.find(h,s,this.seat);if(o&&this.picker.blocked(this.picker.distance))return null;let c=1/0,f=null,u=0,g=i.compact?15:7.5;for(let y of o?[o]:i.data.locations){if(y===this.seat)continue;let b=y.x,d=y.y+(y.flags&8?.03:.611),m=y.z,_=r[3]*b+r[7]*d+r[11]*m+r[15];if(_<.42||_>900){if(o)return{p:y,a:e,b:t};continue}let M=(r[0]*b+r[4]*d+r[8]*m+r[12])/_,x=(r[1]*b+r[5]*d+r[9]*m+r[13])/_;if(!o&&(Math.abs(M)>1.042||Math.abs(x)>1.047))continue;let S=1;if(s.userData.radial){let I=M/s.projectionMatrix.elements[0],P=x/s.projectionMatrix.elements[5];S=(1-s.userData.radial*(I*I+P*P))/s.zoom}let w=(1+M*S)*l*.5,p=(1-x*S)*a*.5;if(o)return{p:y,a:Ei(w,e-32,e+32),b:Ei(p,t-25,t+25)};let v=(w-e)**2+(p-t)**2,T=y.flags&8?Math.max(g,a*.175/(Math.tan(s.fov*Gr*.5)*_)):g,E=v+Math.min(120,_)*.022;v<T*T&&E<c&&(f={p:y,a:w,b:p},c=E,u=_)}return f&&this.picker.blocked(u-.38)?null:f}};_e();var Ws={ledGlow:"pumaBlue",ledTest:"unilumin"},qr=["spray","watering","jet","droplets"],is={september:1.31,fixture:1.31,ohana:9.81,mandarin:18.31,celebration:27.61,runoff:1.31,academy:1.31,bollards:9.81,sponsorPaint:1.31,railGate:1.31,switchBox:1.31},en={coventry:1.31,covScreen:1.31,asahiBank:1.31,covHome:1.31,covGoal:10.45,hospitality:18.31,attendance:18.31},tn={europe:1.31,slate:1.31,league:14.61};function sh(n){return Object.hasOwn(en,n)?"s@20260905@761":Object.hasOwn(tn,n)||["kickoff","ledTest","ledGlow","watering","lineArray","jet","projectors","cabinetFace","pixel","northTip"].includes(n)?"night":["spray","southDusk","louvres","square","lightSlot"].includes(n)?"gold":["northLine","skySeat","september","railGate","switchBox","runoff","sponsorPaint","academy","bollards"].includes(n)?"breaks":"day"}var Xr=[["\u770B\u53F0",["home","broadcast","northbox","southdeck","accessible","detail","longLens","clubSeat","skySeat","skyRows","northLine","skylineRow","east","gallery"]],["\u4E0A\u5C42\u770B\u53F0",["upperWalk","upperExit","upperDoor","upperReturn","southUpper","southName","letterSide","southMark","cityMosaic","eastCloth","fanBanner","westCloth","topStep","louvres","lightSlot"]],["\u573A\u8FB9",["bench","seats","headrest","corner","pitch","goal","post","grass","kickoff","flag","net","knot","press","cameraRig","goalCam","sideMic"]],["\u8D5B\u524D\u6D12\u6C34",[...qr,"dew"]],["\u5317\u770B\u53F0\u5305\u53A2",["lodge","suite","tap","privateBar","boxDoor","terrace","roomSeat"]],["\u96A7\u9053\u4FF1\u4E50\u90E8",["mouth","walkout","lineup","stairwell","lounge","dining","brass","tunnelGlass"]],["\u82F1\u8D85 \xB7 \u5BF9\u8003\u6587\u5782",Object.keys(en)],["\u82F1\u8D85 \xB7 \u5BF9\u6851\u5FB7\u5170",Object.keys(is)],["\u6B27\u51A0\u4E4B\u591C",Object.keys(tn)],["\u52A8\u6001\u5E7F\u544A",["led","ledTV","ledSteps","ledGlow","ledTest","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetJack","cabinetGate","tv"]],["\u5EFA\u7B51",["aerial","overhead","cables","projectors","eaves","northTip","northArray","cornerSteel","highWire","roofPin","lineArray","southGlass","southDusk","southCat","entry","gateLetters","teamWalk","westDoor","westFeed","eastGate","spiral","pedestrian","ramp"]],["\u5317\u4FA7\u5E7F\u573A",["northair","square","northwalk","canopywalk","store","cladding","plazaview"]]];_e();var rd={check:"M4 12.5 9 18 20 6.5",search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16 16 5 5"/>',drop:"M12 2.1C10.3 5.6 4.5 11 4.5 14.6a7.5 7.5 0 0 0 15 0C19.5 11 13.7 5.6 12 2.1Zm-4 12.6a4 4 0 0 0 3.9 4",clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4v5.8l3.54 2.1"/>',down:"M5 9l7 7 7-7",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",loop:"M17 2.5 20.5 6 17 9.5M20.5 6H8.3A5.3 5.3 0 0 0 3 11.3M7 21.5 3.5 18 7 14.5M3.5 18h12.2a5.3 5.3 0 0 0 5.3-5.3",prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',breaks:"M6.2 20a4.17 4.17 0 0 1 .12-8.34A5.5 5.5 0 0 1 17 13.1a3.49 3.49 0 1 1 1 6.9ZM12 7.4a4.31 4.31 0 0 1 8.1 2.1M15 1v2M8.5 3.9l1.3 1.4M21.8 4.1l-1.4 1.3M22.7 9.4h-1.1",cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function nn(n){let e=rd[n]||rd.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function ad(n=document){for(let e of n.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",nn(e.dataset.icon))}function ns(n,e){n?.querySelector(".ico")&&(n.querySelector(".ico").outerHTML=nn(e))}var xx={goalCam:"\u673A\u4F4D \u7403\u95E8 \u6444\u5F71\u673A lens remote camera",sideMic:"\u8BDD\u7B52 \u6536\u97F3 \u9EA6\u514B\u98CE microphone",cameraRig:"\u6444\u50CF\u673A \u8F6C\u64AD \u6444\u5F71\u673A \u955C\u5934 tripod camera",asahiBank:"Asahi \u671D\u65E5 \u5564\u9152 LED",attendance:"60765 attendance 60,765",hospitality:"Man City Hospitality",covHome:"Welcome",coventry:"coventry \u8D5B\u524D \u592A\u9633 \u5B9E\u62CD \u590D\u539F",covGoal:"goal \u82F1\u8D85",covScreen:"COV CITY \u8D5B\u524D",grass:"\u8349\u576A \u8349\u5730 3d turf blades",dew:"\u8349\u576A \u8349\u53F6 \u8349\u5730 \u6C34\u6EF4",spray:"\u8349\u576A \u6C34 \u96FE",lit:"\u5C04\u706F",southName:"\u4F0A\u8482\u54C8\u5FB7 \u7403\u573A\u540D \u7ACB\u4F53\u5B57 logo",gateLetters:"\u4F0A\u8482\u54C8\u5FB7 etihad stadium logo",letterSide:"etihad stadium logo",southCat:"PUMA \u7F8E\u6D32\u72EE logo",southMark:"PUMA \u7F8E\u6D32\u72EE logo",skySeat:"\u5EA7\u6905 \u8F6F\u5EA7 \u5305\u53A2",longLens:"006 15\u6392 13\u5EA7 \u5EA7\u6905",cabinetFace:"LED \u706F\u73E0 usport x",cabinetBack:"LED \u7BB1\u4F53",ledGlow:"PUMA LED",ledTest:"Unilumin LED",league:"UEFA Champions League UCL",slate:"UEFA Champions League UCL",europe:"UEFA Champions League UCL",cityMosaic:"city \u4E1C\u770B\u53F0 \u5B57\u6BCD",fixture:"Sunderland \u4E3B\u573A \u8D5B\u524D",louvres:"\u9AD8\u7A97 \u767E\u53F6\u7A97 \u5915\u9633",westDoor:"\u5165\u53E3 \u897F\u770B\u53F0",eastGate:"\u5165\u53E3 \u4E1C\u770B\u53F0",accessible:"\u8F6E\u6905 \u65E0\u969C\u788D \u966A\u540C",jet:"\u6C34 \u6D12\u6C34 \u8349\u5730"},od=n=>n.normalize("NFKC").toLowerCase().replace(/[\s·•\-]/g,""),cd=Xr.flatMap(([,n])=>n),Yr=10,ld=Math.ceil(cd.length/Yr),yx=["\u770B\u53F0","\u4E0A\u5C42","\u573A\u8FB9","\u6D12\u6C34","\u4FF1\u4E50\u90E8","\u82F1\u8D85","\u6B27\u51A0","\u5E7F\u544A","\u5EFA\u7B51","\u5E7F\u573A"];function hd(n,e,t){let i=document.createElement("div");i.className="viewTools",i.innerHTML='<label class="filterSearch">'+nn("search")+'<input id="findView" type="search" placeholder="\u641C\u7D22\u673A\u4F4D" aria-label="\u641C\u7D22\u673A\u4F4D" autocomplete="off" enterkeyhint="go" autocapitalize="none" spellcheck="false"></label><label class="filterGroup"><select aria-label="\u9009\u62E9\u673A\u4F4D\u5206\u7C7B" id="viewGroup"><option value="">\u5168\u90E8\u5206\u7C7B</option>'+Xr.map(([f],u)=>'<option value="'+u+'">'+(yx[u]||f)+"</option>").join("")+"</select>"+nn("down")+"</label>",n.before(i);let s=i.querySelector("input"),r=i.querySelector("select"),a=document.createElement("div");a.className="rows finder",a.style.setProperty("--vantage",'url("'+jo("vantage.webp")+'")'),a.style.setProperty("--stills",Yr*100+"% "+ld*100+"%"),n.appendChild(a);let l=[];for(let f=0;f<Xr.length;f++){let[u,g]=Xr[f],y=document.createElement("h3"),b=document.createElement("section");y.textContent=u,b.appendChild(y),a.appendChild(b);for(let d of g){if(!Hs[d]||!e.spots[d])continue;let[m,_]=Hs[d],M=cd.indexOf(d),x=document.createElement("button"),S=M%Yr/(Yr-1)*100+"% "+Math.floor(M/Yr)/(ld-1)*100+"%";x.className="row",x.dataset.spot=d,x.setAttribute("aria-pressed",String(d===t)),x.innerHTML='<i aria-hidden="true" style="background-position:'+S+'"></i><div><strong>'+m+"</strong><span>"+_+"</span></div>"+(t===d?nn("check"):""),b.appendChild(x);let w=od(d+m+_+u+(xx[d]||"")+(u==="\u52A8\u6001\u5E7F\u544A"?"LED":""));l.push({query:w,i:f,el:x,section:b})}}let h=document.createElement("p");h.className="viewEmpty",h.textContent="\u6CA1\u6709\u5339\u914D\u7684\u673A\u4F4D\u3002\u8BD5\u8BD5\u201C\u8349\u53F6\u201D\u201C316\u201D\u6216\u201C\u5E7F\u544A\u201D\u3002",h.hidden=!0,a.appendChild(h);let o=document.createElement("span");o.className="viewCount",o.setAttribute("role","status"),document.querySelector("#panelTitle").appendChild(o);function c(){let f=s.value.trim().split(/\s+/).map(od),u=r.value,g=new Set,y=0;for(let b of l)b.el.hidden=u!==""&&+u!==b.i||!f.every(d=>b.query.includes(d)),b.el.hidden||(g.add(b.i),y++);for(let b of l)b.section.hidden=!g.has(b.i);o.textContent=y+" \u4E2A",h.hidden=y!==0,n.scrollTop=0}s.oninput=r.onchange=c,s.onkeydown=f=>{if(!f.isComposing)if(f.key==="Enter"||f.key==="ArrowDown"){let u=l.find(g=>!g.el.hidden);u&&(f.preventDefault(),f.stopPropagation(),f.key==="Enter"?u.el.click():u.el.focus())}else f.key==="Escape"&&s.value&&(f.preventDefault(),f.stopPropagation(),s.value="",c())},c()}_e();var qs="https://www.mancity.com/",rh=qs+"news/club/",Xs=qs+"news/mens/",ud=qs+"club/partners",fd=Xs+"city-v-sunderland-match-gallery-6-dec-63900622",dd=Xs+"city-v-bournemouth-match-gallery-pl-23-aug-63923072",pd=Xs+"city-v-hull-match-gallery-pl-19-dec-63933283",_x=Xs+"city-v-bradford-gallery-carabao-cup-15-dec-63932947",ah=qs+"meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=31",bx=Xs+"city-v-leeds-match-gallery-pl-2-dec-63931813",wx={unilumin:["\u6D32\u660E\u4F53\u80B2 \xB7 \u573A\u5185\u6D4B\u8BD5\u7167\u7247","https://unilumin.de/assets/images/0/Manchester_City-c67e0954.jpg"],pumaBlue:["\u84DD\u8272\u7248\u9762 \xB7 \u53CC\u6392\u5C4F\u9879\u76EE\u7167\u7247","https://unilumin.de/manchester-city.html"],etihad:["\u4E3B\u573A\u7167\u7247 \xB7 Etihad",fd],air:["\u4E3B\u573A\u7167\u7247 \xB7 \u91D1\u8272\u6807\u8BC6",fd],puma:["\u53CC\u5C42\u5C4F\u6295\u653E\u6848\u4F8B","https://www.isportconnect.com/manchester-city-installs-supersized-led-to-drive-media-value/"],byd:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"official-automotive-partner-announced-63906355"],eand:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",dd],betway:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",dd],okx:["\u5408\u4F5C\u65B9\u793A\u610F \xB7 \u5730\u9762\u89C1\u5E74\u62A5",ah],aux:["\u573A\u8FB9\u6295\u653E\u8BF4\u660E",ud+"/aux"],rev:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",pd],lucozade:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"lucozade-partnership-63905645"],asahi:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",pd],publicis:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"man-city-publicis-sapient-partnership-announcement-63875679"],qnet:["\u573A\u8FB9\u7167\u7247 \xB7 \u5E74\u62A5\u7B2C 31 \u9875",ah],joie:["\u70ED\u8EAB\u7167\u7247 \xB7 \u5E03\u62C9\u5FB7\u798F\u5FB7",_x],act:["\u5408\u4F5C\u65B9\u793A\u610F",ud],stand:["\u573A\u9986\u6807\u8BC6 \xB7 \u5229\u5179\u8054",bx]},Mx="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf",Sx=Xs+"city-v-aek-athens-match-gallery-ucl-20-oct-63928096",Tx=new Set(["ucl","hyundai","qatar","heineken","fedex","mastercard","crypto","bet365"]),ss=qs+"meta/media/",Ax={abu:["\u8D5B\u524D\u573A\u8FB9\u5C4F \xB7 \u5168\u666F\u539F\u56FE",ss+"rproprrk/etihad.png"],ohana:["\u70ED\u8EAB\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"33iawdiv/warm-up.png"],mo:["\u6BD4\u8D5B\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"2jnbmu21/1-0-enzo.png"],goal:["\u8FDB\u7403\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"fkkhhjyk/4-2-semenyo.png"]},Ex={asahiCov:["\u8D5B\u524D\u53CC\u5C42\u5E7F\u544A \xB7 \u539F\u56FE",ss+"djcprqot/etihad.png"],silver:["\u8FDB\u7403\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"v1vbopjj/1-0-cele.png"],hospitality:["\u5230\u573A\u4EBA\u6570\u4E0E\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"y44nxrly/attendance.png"]};function oh(n){let{id:e}=n.entries[n.index],[t,i]=n.coventry?Ex[e]:n.domestic?Ax[e]:n.match?Tx.has(e)?["\u6B27\u51A0\u73AF\u5C4F \xB7 \u6BD4\u8D5B\u76F8\u518C",Sx]:["\u8D5B\u4E8B\u4F19\u4F34 \xB7 \u5B98\u65B9\u540D\u5355\u9875",Mx]:n.archive?["\u5E74\u62A5\u7B2C 31 \u9875 \xB7 2024/25",ah]:wx[e]||["\u4FF1\u4E50\u90E8\u56FE\u5F62\u793A\u610F",qs],s=n.archive?'<button data-act="club">\u8FD4\u56DE\u8F6E\u64AD</button>':'<button data-toggle="lock" class="'+(n.pinned?"active":"")+'" aria-pressed="'+n.pinned+'" title="\u4FDD\u7559\u8FD9\u4E00\u7EC4\u753B\u9762\u548C\u6EDA\u52A8\u6548\u679C">'+(n.pinned?"\u89E3\u9664\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF")+"</button>";return'<a href="'+i+'" target="_blank" rel="noopener noreferrer" title="\u6253\u5F00\u6295\u653E\u53C2\u8003\u8D44\u6599">'+t+" \u2197</a>"+s}_e();var Cx=new Set(["covScreen","asahiBank","covHome","covGoal","attendance","hospitality","ledGlow","ledTest","led","ledTV","ledSteps","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetGate","cabinetJack","tv","league","slate","fixture","ohana","mandarin","celebration","sponsorPaint","westFeed"]),Ys=n=>document.getElementById(n);function md(n,e,t,i){let s=Ys("pitchPlayer"),r=Ys("cueName"),a=Ys("cueLine"),l=Ys("cueLock"),h=Ys("cuePlay"),o=n.boards,c=!1,f="",u=!1;function g(){if(s.hidden||c)return;let _=o.pinned||o.archive,M=Math.round(1e3*(_?o.t%8.5:o.t)),x=_?8500:Math.round(o.duration*1e3);a.max=x,a.value=Math.min(x,M),a.style.setProperty("--ad-f",(100*M/x).toFixed(2)+"%");let S=Math.floor(M/1e3),w=o.title+S+"-"+x;f!==w&&(a.setAttribute("aria-valuetext",o.title+" \xB7 "+S+" \u79D2\uFF0C\u5171 "+x/1e3+" \u79D2"),f=w)}function y(){if(s.hidden)return;let _=o.entries[o.index];if(!_)return;let M=o.archive?"QNET \xB7 Midea":o.title,x=_.id==="unilumin"?"Unilumin \xB7 \u8054\u8C03":M;r.querySelector("span").textContent=x,r.title=M+" \xB7 \u67E5\u770B\u6295\u653E\u53C2\u8003\u53CA\u5E7F\u544A\u5217\u8868",r.setAttribute("aria-label",r.title),r.querySelector("i").style.background=_.bg;let S=u&&o.active?"\u6682\u505C\u573A\u8FB9\u5E7F\u544A":"\u64AD\u653E\u573A\u8FB9\u5E7F\u544A";ns(h,o.active?"pause":"play"),h.title=S,h.setAttribute("aria-label",S),l.disabled=o.archive,l.setAttribute("aria-pressed",String(o.pinned||o.archive)),l.classList.toggle("active",o.pinned||o.archive),l.title=o.archive?"\u5E74\u62A5\u573A\u666F":o.pinned?"\u89E3\u9664\u5355\u6761\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF",l.setAttribute("aria-label",l.title),g()}function b(){c&&(c=!1,o.last=0,y(),e())}function d(_,M){u=Cx.has(_.id)&&!_.seat&&!_.tour&&!M,s.hidden=!u,u||b(),y()}function m(_){_==="play"?t("ads"):_==="pin"?t("lock"):_==="title"?(i("settings"),requestAnimationFrame(()=>Ys("programme")?.scrollIntoView({block:"center",behavior:"instant"}))):o.change(_==="next"?1:-1),y(),e()}a.addEventListener("pointerdown",_=>{_.button===0&&(c=!0,a.setPointerCapture(_.pointerId))});for(let _ of["pointerup","pointercancel","lostpointercapture","blur"])a.addEventListener(_,b);return a.addEventListener("input",()=>{let _=Math.min(+a.max-1,+a.value)/1e3,M=o.pinned||o.archive?Math.floor(o.t/8.5)*8.5:0;o.t=M+_,o.elapsed=o.t,o.last=0,o.paint(o.t),a.style.setProperty("--ad-f",(100*_*1e3/+a.max).toFixed(2)+"%"),a.setAttribute("aria-valuetext",o.title+" \xB7 "+_.toFixed(1)+" \u79D2"),f="",e()}),{show:d,tick:g,sync:y,action:m,get dragging(){return c}}}_e();_e();var lh={latitude:53.48314102,longitude:-2.20038462,axis:-10.141257},Zs="2026-08-23",{sin:Jt,cos:sn,tan:ch,asin:gd,atan2:Rx,PI:Ix,round:Px,min:yd,max:hh}=Math,pi=Ix/180,vd=n=>yd(1,hh(0,n)),Qo=n=>[Math.floor(n/60),n%60].map(e=>("0"+e).slice(-2)).join(":"),el=n=>!/^202[67]-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))?Zs:new Date(n).toISOString().slice(0,10)===n&&n>="2026-07-01"&&n<="2027-06-30"?n:Zs;function xd(n,e){let t=new Date(Date.UTC(n,e,0));return t.getTime()-t.getUTCDay()*864e5}function Dx(n,e){let t=n+432e5,i=new Date(n).getUTCFullYear(),s=t>=xd(i,3)&&t<xd(i,10);return{utc:n+6e4*(e-(s?60:0)),bst:s}}function Zr(n=Zs,e=900){let t=el(n),i=Date.parse(t);e=Number.isFinite(e)?yd(1439,hh(0,Px(e))):900;let{utc:s,bst:r}=Dx(i,e),a=(s/864e5+24405875e-1-2451545)/36525,l=(280.46646+a*(36000.76983+3032e-7*a))%360*pi,h=(357.52911+a*(35999.05029-1537e-7*a))*pi,o=.016708634-a*(42037e-9+1267e-10*a),c=pi*(125.04-1934.136*a),f=pi*(23+(26+(21.448-a*(46.815+a*(59e-5-a*.001813)))/60)/60+.00256*sn(c)),u=pi*((1.914602-a*(.004817+14e-6*a))*Jt(h)+(.019993-101e-6*a)*Jt(2*h)+289e-6*Jt(3*h)),g=l+u-pi*(.00569+.00478*Jt(c)),y=gd(Jt(f)*Jt(g)),b=ch(f/2)**2,d=4/pi*(b*Jt(2*l)-2*o*Jt(h)+4*o*b*Jt(h)*sn(2*l)-.5*b*b*Jt(4*l)-1.25*o*o*Jt(2*h)),m=720-4*lh.longitude-d+(r?60:0),_=(e-m)*.25*pi,M=lh.latitude*pi,x=Jt(M)*Jt(y)+sn(M)*sn(y)*sn(_),S=gd(x)/pi,w=(180+Rx(Jt(_),sn(_)*Jt(M)-ch(y)*sn(M))/pi+360)%360,p=ch(S*pi),v=S>85?0:S>5?(58.1/p-.07/p**3+86e-6/p**5)/3600:S>-.575?(1735+S*(-518.2+S*(103.4+S*(-12.79+S*.711))))/3600:-20.772/p/3600,T=S+v,E=pi*(w-lh.axis),I=pi*hh(.3,T),P=[Jt(E)*sn(I),Jt(I),-sn(E)*sn(I)],L=vd((T-6)/24),N=1-L*L*(3-2*L),B=vd((3-T)/8);return{sun:P,altitude:T,azimuth:w,date:t,minutes:e,solarNoon:m,bst:r,dusk:N,night:B*B*(3-2*B),dawn:e<m?N:0}}function _d(n){let e=el(n),t=715,i=725;for(;t>1&&Zr(e,t-5).altitude>=1;)t-=5;for(;i<1438&&Zr(e,i+5).altitude>=1;)i+=5;return{date:e,min:t,max:i}}var Ci=n=>document.getElementById(n),tl=class{constructor(e,t){this.w=e,this.redraw=t,this.shown=!1,this.playing=!1,this.mins=900,this.slot=Ci("solarTime"),this.field=Ci("solarDate"),this.frame=Ci("sunDial"),this.playBtn=Ci("solarPlay"),this.launch=Ci("solarToggle"),this.range(Zs),this.field.addEventListener("change",()=>{this.field.value&&(this.stop(!1),this.range(this.field.value),this.set(this.mins))}),this.slot.oninput=()=>{this.stop(!1),this.goal=+this.slot.value,this.slide||(this.slide=requestAnimationFrame(()=>{this.slide=0,this.set(this.goal,!0)}))},this.slot.onchange=()=>{cancelAnimationFrame(this.slide),this.slide=0,this.set(+this.slot.value)},this.playBtn.onclick=()=>this.playing?this.stop():this.play(),Ci("solarClose").onclick=()=>{this.close(),this.launch.focus({preventScroll:!0})},document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.stop()})}range(e){this.period=_d(el(e));let{date:t,min:i,max:s}=this.period;this.slot.min=i,this.slot.max=s,this.field.value=t,Ci("solarFrom").textContent=Qo(i),Ci("solarUntil").textContent=Qo(s)}set(e,t=!1){let{min:i,max:s,date:r}=this.period;this.mins=Math.min(s,Math.max(i,Math.round(e)))||900;let a=this.w.setObservation(r,this.mins,t);this.slot.value=this.mins;let l=Qo(this.mins),h=a.bst?"BST":"GMT";Ci("solarStamp").textContent=l,Ci("solarButtonLabel").textContent=l,this.launch.title="\u66FC\u5F7B\u65AF\u7279\u65E5\u7167 \xB7 "+l+" "+h,this.slot.setAttribute("aria-valuetext",l+" "+h),Ci("solarZone").textContent=h,Ci("solarAngle").textContent="\u592A\u9633\u9AD8\u5EA6 "+a.altitude.toFixed(1)+"\xB0\u3000\u65B9\u4F4D "+Math.round(a.azimuth)+"\xB0",this.slot.style.setProperty("--pct",100*(this.mins-i)/(s-i)+"%"),this.redraw()}sync(e=!1){!this.w.observation&&this.shown&&this.close(!1),this.frame.hidden=e||!this.shown,this.launch.setAttribute("aria-expanded",String(!this.frame.hidden)),this.launch.setAttribute("aria-pressed",String(!!this.w.observation)),this.launch.classList.toggle("active",!!this.w.observation),this.w.observation||(this.launch.title="\u6309\u65E5\u671F\u548C\u65F6\u95F4\u67E5\u770B\u65E5\u7167")}open(){this.w.observation||this.set(this.mins),this.shown=!0,this.sync()}stop(e=!0){this.playing=!1,clearTimeout(this.timer),cancelAnimationFrame(this.slide),this.slide=0,this.playBtn.title="\u64AD\u653E\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title),ns(this.playBtn,"play"),e&&this.w.observation&&this.w.scrubbing&&this.set(this.mins)}play(){this.playing=!0,ns(this.playBtn,"pause"),this.playBtn.title="\u6682\u505C\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title);let{min:e,max:t}=this.period,i=this.mins>=t-2?e:this.mins,s=performance.now(),r=()=>{if(!this.playing)return;let a=i+Math.floor((performance.now()-s)*(t-e)/48500);if(a>=t){this.set(t),this.stop(!1);return}this.set(a,!0),this.timer=setTimeout(r,this.w.compact?154:99)};r()}close(e=!0){this.stop(e),this.shown=!1,this.frame.hidden=!0,this.launch.setAttribute("aria-expanded","false")}restore(e){this.close(!1),this.range(e.get("date")||Zs),this.set(+e.get("minute")||900)}encode(e){this.w.observation&&(e.set("date",this.period.date),e.set("minute",String(this.mins)))}};_e();_e();_e();_e();var Nn=432,rs=576,js=4,Lx=8;function Nx(n,e,t,i){let s=e.image.data,r=t;r.fill(1/0),s.fill(0);for(let{group:a,material:l,geometry:h}of n){let o=l==="tierFront"?0:l==="tierRear"?1:l==="touchLED"?2:-1;if(o<0||i.domestic&&(o===2||a==="UEFA \u2022 NW access"||a==="Sideline \u2022 NW returns")||a.startsWith("UEFA")&&!i.match&&!i.domestic)continue;let c=h.attributes.position.array,f=h.attributes.uv.array;for(let u=0,g=0;u<c.length;u+=12,g+=8){let y=c[u],b=c[u+2],d=c[u+3]-y,m=c[u+5]-b,_=Math.hypot(d,m);if(_<1e-4)continue;let M=f[g]/65535,x=f[g+2]/65535,S=d/_,w=m/_,p=M-(S*y+w*b)*(x-M)/_,v=Lx+.35,T=Math.max(0,Math.floor(Nn/2+js*(y+Math.min(d,0)+Math.min(-v*w,0)-1.17))),E=Math.min(Nn,Math.ceil(Nn/2+js*(y+Math.max(d,0)+Math.max(-v*w,0)+1.17))),I=Math.max(0,Math.floor(rs/2+js*(b+Math.min(m,0)+Math.min(v*S,0)-1.17))),P=Math.min(rs,Math.ceil(rs/2+js*(b+Math.max(m,0)+Math.max(v*S,0)+1.17)));for(let L=I;L<P;L++)for(let N=T;N<E;N++){let B=(N+.5-Nn/2)/js-y,q=(L+.5-rs/2)/js-b,W=-w*B+S*q;if(W<-.105||W>v)continue;let j=S*B+w*q,F=Math.max(-j,j-_,0);if(F>1.1)continue;let J=W*W+F*F*2,oe=N+Nn*L;if(r[oe]<=J)continue;r[oe]=J;let me=oe*4;s[me]=p+2+4*o,s[me+1]=b*S-y*w,s[me+2]=S*(x-M)/_,s[me+3]=w*(x-M)/_}}}e.needsUpdate=!0}var il=class{constructor(e,t){this.w=e,this.metrics=new Float32Array(Nn*rs);let i=this.planes=new Yn(new Float32Array(Nn*rs*4),Nn,rs,oi,ai);i.magFilter=i.minFilter=Je,i.generateMipmaps=!1;let s=this.rt=new gt(e.compact?1024:2048,64,{generateMipmaps:!0,minFilter:ri,magFilter:mt,type:Bt,depthBuffer:!1,stencilBuffer:!1});this.scene=new si,this.uniforms={...e.boards.material("tierFront").uniforms};let r=new Qe({name:"Pitch perimeter \xB7 moving irradiance",depthTest:!1,depthWrite:!1,uniforms:this.uniforms,defines:{LIGHT_STRIP:1},vertexShader:`
      varying vec2 flux;
      void main(){
         flux=uv*vec2(1.,4.);
         gl_Position=vec4(position.xy,0.,1.);
      }
      `,fragmentShader:t}),a=new ct(new dn(2,2),r);a.frustumCulled=!1,this.scene.add(a);let l=e.uniforms;l.panelPlane={value:i},l.panelFlux={value:s.texture},l.fluxResolution={value:s.width},this.frames=0}update(){let e=this.w,t=e.boards,i=e.renderer,s=2*+t.match+ +t.domestic,r=e.camera,a=r.position,l=a.x<-29&&a.y>12.2,h=[s,t.archive,t.pinned,t.layoutMode.value,l,t.clock.value,t.t].join("/");if(this.key===h)return;this.layout!==s&&(Nx(e.data.geos,this.planes,this.metrics,t),this.layout=s),this.key=h;let o=i.getRenderTarget();i.setRenderTarget(this.rt),i.render(this.scene,r),i.setRenderTarget(o),this.frames++}},nl=`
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
`;_e();var sl=`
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
`,bd=`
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
`;_e();var Js=`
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
`;_e();var rl=`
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
`;var Ux=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage"],Fx=`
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
`,wd=`
uniform float dusk,night,clockTime,dawn,diffuseSky;
uniform sampler2D skyDay,skyGold,skyCloud,skyBreaks;
${Js}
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
`,Ox=wd+`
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
${nl}
uniform float historical,damp,clarity;
${rl}
${sl}
${bd}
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
 // A diffuse contribution through the translucent soffit loses the sharp direct term.
 if(lawn)lit=mix(lit,lit*(.215+.785*smoothstep(.43,.988,lit)),clarity);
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
   if(clarity>.001){
     // The directional reflectance of the two cuts separates as the view becomes
     // backlit. Build the angular lobe in pitch coordinates, not the image plane.
     float grazing=sat(1.-1.03*view.y);
     float forward=pow(sat(dot(normalize(-view.xz+vec2(.0001)),normalize(sun.xz+vec2(.0001)))),2.);
     float away=smoothstep(.33,.91,forward)*smoothstep(.18,.62,grazing);
     float pitchOnly=clarity*border*smoothstep(2.16,12.,dist);
     float back=away*(.11+.89*lit);
     float span=smoothstep(4.,32.,abs(wp.x));
     float blade=(.049+.105*span)*direction;
     float sparkle=(.5+.5*direction)*(.5-orientation);
     float bounce=back*sparkle*span;
     vec3 bladeColor=vec3(.912,.99,.526)+back*vec3(.065,.037,-.443);
     bladeColor+=vec3(.114,.056,.744)*bounce;
     // Tone down the striped checker in the unlit lane, without erasing the blades.
     float fade=1.-smoothstep(.035,.92,lit);
     float contrast=.052*orientation+.72*blade;
     bladeColor*=1.+away*(.19*(grazing-.56)-contrast-.089*span*span)-.061*fade;
     base*=mix(vec3(1.),bladeColor,pitchOnly);
     incident*=mix(vec3(1.),mix(vec3(.353,.621,.391),vec3(1.03,1.02,.91),lit),pitchOnly);
     // The runoff is a different cut. White sponsor dye and milling marks stop at the chalk.
     float outsideBand=(1.-border)*clarity*(1.-worn*.64)*smoothstep(.23,1.31,max(abs(wp.x)-34.,abs(wp.z)-52.5));
     float nearGoal=smoothstep(52.1,59.23,abs(wp.z));
     incident*=1.-outsideBand*nearGoal*.527;
     base*=mix(vec3(1.),vec3(.877,.951,.917),outsideBand);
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
 // Level-four pitch suites. Six recessed downlights per centre suite,
 // warm diffuse return from oak, with cool light falling in from the open balcony.
 float suiteZone=(1.-smoothstep(20.122,20.446,abs(wp.x)))*smoothstep(124.982,125.41,-wp.z)*
   (1.-smoothstep(134.13,134.26,-wp.z))*smoothstep(37.88,38.017,wp.y)*(1.-smoothstep(40.87,41.006,wp.y));
 vec3 roomPoint=vec3(mod(wp.x,4.048)-2.024,wp.y-38.006,-wp.z-125.315);
 if(suiteZone>.0){
   float u=roomPoint.x,h=roomPoint.y,d=roomPoint.z;
   float bounce=.529+.408*sat(ambientOcc);
   float daylight=(1.-smoothstep(.0,6.7,d))*(1.-night)*(.78+.22*sat(n.z+.28));
   vec3 roomLight=vec3(.626,.454,.308)*bounce+vec3(.225,.281,.377)*daylight;
   vec3 ceilingWash=vec3(0.);
   for(int i=0;i<3;i++){
     float z=i==0?1.917:i==1?4.7:7.917;
     vec3 drop=vec3(sign(u)*1.294-u,2.554-h,d-z);
     float cm=length(drop),atten=1./(.272+cm*cm);
     vec3 dir=drop/max(.081,cm);
     float cone=smoothstep(.042,.828,dir.y);
     float above=dot(n,dir);
     float beam=(.139+.861*sat(above))*cone*atten;
     roomLight+=vec3(2.243,1.736,1.286)*beam;
     ceilingWash+=vec3(1.376,1.066,.741)*exp(-sq(cm)*1.114);
   }
   roomLight+=ceilingWash*smoothstep(2.38,2.786,h)*.586;
   float shelf=exp(-sq((u-1.658)*1.561)-sq((d-.851)*1.277)-sq((h-1.277)*.981));
   roomLight+=vec3(1.303,.671,.232)*shelf;
   float plinth=exp(-sq((u+1.451)*4.)-sq((h-.866)*7.))*(1.-smoothstep(1.7,2.073,abs(d-3.28)));
   roomLight+=plinth*vec3(1.661,.944,.457);
   float diffuse=1.-smoothstep(1.52,1.962,abs(u))*.156;
   float ceiling=smoothstep(2.486,2.758,h);
   vec3 bounceTint=mix(vec3(1.),vec3(1.127,1.186,1.27),ceiling);
   ao=mix(ao,sqrt(ao),suiteZone);
   incident+=roomLight*suiteZone*bounceTint*diffuse;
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
 if(suiteZone>.01&&(metal>.12||matID==30||matID==11)){
   vec3 loungeRay=reflect(-view,n);
   vec3 spec=vec3(.023,.017,.012);
   if(loungeRay.y>.03){
     vec3 p=roomPoint+vec3(loungeRay.xy,-loungeRay.z)*max(.036,(2.669-roomPoint.y)/loungeRay.y);
     float l=length(vec2(abs(p.x)-1.294,min(abs(p.z-1.917),min(abs(p.z-4.7),abs(p.z-7.917)))));
     spec+=vec3(.992,.748,.514)*(.086*exp(-sq(l*1.896))+.603*exp(-sq(l/.176)));
   }
   if(loungeRay.z>.043){
     vec3 p=roomPoint+loungeRay*(roomPoint.z/loungeRay.z);
     float litWindow=(1.-smoothstep(1.604,2.031,abs(p.x)))*smoothstep(-.011,.29,p.y)*(1.-smoothstep(2.47,2.73,p.y));
     spec+=vec3(.238,.321,.371)*litWindow*(.56+.44*max(0.,cos(p.x*4.85)))*(.973-.797*night);
   }
   linearColor+=suiteZone*spec*(.264+metal*2.+fres*.681)*ao;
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
   if(matID==5&&wp.y<1.667&&radial<.98&&dot(st,st)>.0001){
     // Convex, anti-reflective glass. Integrated annular highlights stay
     // inside the barrel. The reflection comes from the local radiance probe.
     vec2 pupil=2.*st-1.;
     float r=length(pupil),edge=smoothstep(.142,.89,r);
     vec2 axis=vec2(dot(view,vec3(.91,0.,.41)),view.y);
     float falloff=1.-smoothstep(.71,.986,r);
     float iris=length(pupil+axis*.24);
     float highlight=length((pupil+vec2(.34,.377)+axis*.39)*vec2(1.2,1.74));
     float flare=exp(-sq(highlight*4.84));
     float line=exp(-sq((iris-.518)*49.))+.49*exp(-sq((iris-.481)*97.));
     float groove=.5+.5*cos(iris*97.);
     vec3 coating=mix(vec3(.009,.028,.035),vec3(.025,.014,.048),edge);
     linearColor=ref*vec3(.081,.135,.147)+vec3(.003,.006,.011);
     linearColor+=falloff*(coating*(.78+.2*groove)*smoothstep(.336,.471,iris)+
       vec3(.011,.044,.048)*line+vec3(.193,.272,.256)*flare)*(.99-.346*night);
   }else if(matID==5||matID==37){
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
 if(matID==4)alpha=mix(.189,.681,fres)*(1.-.592*float(wp.y>36.92&&wp.z< -121.7&&abs(wp.x)<21.));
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
 if(clarity>.001){
   float shade=clarity*(1.-lit*.947)*closedRoof;
   float high=smoothstep(27.,35.,wp.y)*(1.-smoothstep(.246,.92,n.y))*(1.-smoothstep(1.85,2.27,radial));
   if(matID==0||matID==1||matID==2||matID==7)linearColor*=1.-high*shade*.735;
   if(matID==3){
      float blue=smoothstep(.151,.412,C.b-C.r);
      float mask=shade*(.72+.28*smoothstep(3.,32.,dist));
      linearColor*=mix(vec3(1.),mix(vec3(.67,.741,.824),vec3(.209,.664,.981),blue),mask);
      // Less neutral sky on glossy, shaded blue seats. Near-view speculars stay visible.
      float front=1.-smoothstep(2.3,11.67,wp.y);
      linearColor*=1.-mask*blue*front*.25;
      linearColor+=blue*shade*vec3(.0,.018,.082)*(.5+.5*n.y)*ao*seatBack;
   }else if(wp.y>1.&&wp.y<37.&&radial>1.&&radial<2.12&&(matID<12||matID==29)){
      linearColor*=mix(vec3(1.),vec3(.647,.732,.81),shade);
   }
   if(matID==13)linearColor*=1.-.25*clarity;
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
`,kx={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.286],glass:[.091,.285,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.771,0,1,.052],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72]},ue=n=>({value:n});function Md(n,e){let t={};return i=>{if(t[i])return t[i];let s=Ux.indexOf(i==="domprint"||i==="graphic"?"poster":i);if(s<0)throw Error("unknown surface "+i);let[r=.7,a=0,l=1,h=0]=i==="domprint"?[.69,0,1,0]:i==="graphic"?[.59,0,1,.11]:kx[i],o={wood:"oak",leather:"hide",fabricMark:"flagCloth",grass:"turf",terrain:"terrain",urban:"wall",clinker:"brick",metal:"steel",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"paving",brick:"brick"}[i]||"stone",c=new Qe({name:i,vertexShader:Fx,fragmentShader:Ox,side:st,transparent:l<1,depthWrite:l>=1,forceSinglePass:!0,defines:i==="number"?{TAG:1}:i==="fabricMark"?{PENNANT:1}:{},uniforms:{...n,signMap:i==="domprint"?e.premierMap:i==="graphic"?e.frontageMap:i==="grass"?n.activeStencil:e.signMap,matID:ue(s),finish:ue(new it(r,a,l,h)),surfaceA:e[o],surfaceN:i==="terrain"?e.paving:e[o+"N"]||e.stoneN,seat:ue(i==="shell"?1:0)}});return c.defaultAttributeValues.reverseLight=[0,0,0,0],c.defaultAttributeValues.irradiance=[0,0,0,0],c.defaultAttributeValues.spotsLight=[0,0,0,0],c.defaultAttributeValues.uv=[0,0],c.defaultAttributeValues.polish=[0,0,0,0],t[i]=c,c}}function Sd(n){let e=new Qe({uniforms:n,side:Yt,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:wd+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new ct(new _r(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var Bx=`varying vec2 uv0;
 void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,zx=`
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
 }`;function uh(n,e,t=!1,i=!1){let s=new gt(n,e,{format:i?Fs:oi,minFilter:mt,magFilter:mt,generateMipmaps:!1,depthBuffer:t});return t&&(s.depthTexture=new kt(n,e,It),s.depthTexture.minFilter=s.depthTexture.magFilter=Je),s}var al=class{constructor(e){this.world=e,this.src=e.uniforms.fieldLight.value,this.camera=new fi(-1,1,1,-1,1,487),this.opaque=new Ti({side:st}),this.opaque.colorWrite=!1,this.frost=new Is({side:st,color:0,depthWrite:!1,depthTest:!1}),this.kernel=new Qe({uniforms:{sunVP:ue(new je),inverseSpan:ue(new qe),occluders:ue(null),glazing:ue(null),source:ue(this.src),pitch:ue(new qe),depthScale:ue(486),spacing:ue(.04),penumbra:ue(.00465)},vertexShader:Bx,fragmentShader:zx,defines:{TAPS:24},depthTest:!1,depthWrite:!1}),this.pass=new si;let t=new ct(new dn(2,2),this.kernel);t.frustumCulled=!1,this.pass.add(t),this.last=null,this.updates=0}reset(){this.world.uniforms.fieldLight.value=this.src,this.last=null;for(let e of["opaqueRT","glassRT","fieldRT"])this[e]&&(this[e].dispose(),this[e]=null)}update(e=!1){let t=this.world,{scene:i,renderer:s,uniforms:r,compact:a,quality:l}=t,h=r.breaks.value>.5;if(!h&&!t.observation&&(!t.boards.warm||r.night.value>.99||r.diffuseSky.value>.99)){this.last&&this.reset();return}let o=e?0:l==="low"||a&&l!=="high"?1:l==="high"?3:2,c=[t.timeOfDay,t.observation?.date,t.observation?.minutes,t.roof,t.boards.warm,t.boards.match,t.boards.domesticFlag.value,o].join("/");if(this.last===c)return;let f=s.capabilities.maxTextureSize,u=Math.min(f,[1024,1536,3072,4096][o]),g=h?[4,6,10,14][o]:[4,7,13,19][o],y=h?[17,28,48,72][o]:[10,16,31,49][o],b=g*82,d=g*121,m=r.sun.value,_=Math.max(.01,Math.hypot(m.x,m.z)),M=41*Math.abs(m.z)/_+60.5*Math.abs(m.x)/_+1.82,x=Math.max(4,m.y*(41*Math.abs(m.x)+60.5*Math.abs(m.z))/_+1.89),S=this.camera;S.left=-M,S.right=M,S.top=x,S.bottom=-x,S.position.copy(m).multiplyScalar(247),S.position.y+=.026,S.lookAt(0,.026,0),S.updateProjectionMatrix(),S.updateMatrixWorld(!0);let w=this.kernel.uniforms;if(w.sunVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),w.inverseSpan.value.set(1/(2*M),1/(2*x)),!this.fieldRT||this.fieldRT.width!==b){this.reset();let P=Math.round(u*.75);this.opaqueRT=uh(u,P,!0,!0),this.glassRT=uh(u/2,P/2,!1,!0),this.fieldRT=uh(b,d),w.occluders.value=this.opaqueRT.depthTexture,w.glazing.value=this.glassRT.texture,w.pitch.value.set(b,d),this.kernel.defines.TAPS=y,this.kernel.needsUpdate=!0}w.penumbra.value=h?.047:.00465,w.spacing.value=Math.max(.044,2*M/u,2*x/this.opaqueRT.height);let p=i.children.map(P=>P.visible),v=i.overrideMaterial,T=s.getRenderTarget(),E=s.getClearColor(new nt),I=s.getClearAlpha();try{let P=t.roof;for(let L of i.children){let N=L.userData;L.visible=!!(N.group&&(!N.event||L.visible)&&!N.skipShadow&&(P||!t.masts.includes(L))&&!/^(Pitch surrounds|Piazza |Campus |Neighbourhood|Tree |Tram |Grass|Medlock |Drainage)/.test(N.group))}i.overrideMaterial=this.opaque,s.setClearColor(16777215,1),s.setRenderTarget(this.opaqueRT),s.clear(),s.render(i,S);for(let L of i.children)L.visible=P&&L.userData.style==="poly";i.overrideMaterial=this.frost,s.setRenderTarget(this.glassRT),s.clear(),s.render(i,S),s.setRenderTarget(this.fieldRT),s.clear(),s.render(this.pass,S),r.fieldLight.value=this.fieldRT.texture,this.last=c,this.updates++}finally{s.setRenderTarget(T),s.setClearColor(E,I),i.overrideMaterial=v,i.children.forEach((P,L)=>P.visible=p[L])}}};_e();var Vx=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,Gx=`
uniform vec4 screenArea,crestArea,goArea,content;
uniform float hdr,exposure,night,dusk,showFeed;
uniform sampler2D atlas,feed,partners,slate,fixture,secondDate;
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
 float aspect=wp.y>37.?1.798:wp.y>17.?1.955:1.60;
 if(cup){
   vec2 pos=vec2((uv.x-.5)*max(1.,aspect/1.7778)+.5,(uv.y-.5)*max(1.,1.7778/aspect)+.5);
   original=texture2D(slate,clamp(pos,.001,.999)).rgb;
   float sweep=.5+.5*cos(seconds*.71+uv.x*4.318+uv.y*2.01);
   original+=vec3(.18,.067,.086)*sweep*(.14+.86*uv.x)*(1.-original.r);
 }
 if(domestic>.5){
   vec2 p=vec2(uv.x,.5+(uv.y-.5)*1.9394/aspect);
   if(domestic>1.5){
     vec2 st=vec2(uv.x,clamp(p.y,.003,.997)*.5+(id>1.5?0.:.5));
     original=texture2D(secondDate,st).rgb;
   }else original=texture2D(fixture,clamp(p,.001,.999)).rgb;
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
   if(domestic>1.5){
     q.x=(uv.x/bar-.5)*.286+(home?.5235:.8405);
     q.y=(q.y-.5)*.597+.541;
     left=texture2D(secondDate,vec2(q.x,clamp(q.y,.005,.995)*.5+.5)).rgb;
   }else left=texture2D(fixture,clamp(q,.001,.999)).rgb;
 }
 float marker=1.-smoothstep(.001,.008,abs(uv.x-bar));
 vec3 live=mix(left,image,step(bar,uv.x))+vec3(.34,.62,.87)*marker;
 if(uv.y<.121&&uv.x>bar){
   vec2 p=vec2(fract(frame.x*1.56-age*.227),1.-((domestic>1.5?11.:id)+1.-min(.993,.005+8.16*uv.y))/rows);
   vec2 raw=vec2(frame.x*1.56,uv.y*.51);
   live=textureGrad(partners,p,dFdx(raw),dFdy(raw)).rgb;
 }
 float transition=mod(id,4.)<.1?smoothstep(1.22,2.31,age):mod(id,4.)>2.9?1.-smoothstep(7.34,8.5,age):1.;
 if(cup){
   transition=mod(id,3.)<.1?.0:smoothstep(.49,1.61,age)*(1.-smoothstep(7.48,8.48,age));
 }
 if(domestic>.5)transition=id==.0||(domestic>1.5&&id>1.5)?.0:smoothstep(.38,1.62,age)*(1.-smoothstep(7.31,8.5,age));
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
`,ol=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,l,h]=e.data.print[s];return ue(new it(r,1-a-h,l,h))},i=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:i.signMap,partners:e.boards.panel,slate:i.matchMap,fixture:i.fixtureMap,secondDate:i.coventryMap,domestic:e.boards.domesticFlag,continental:e.boards.continental,rows:e.boards.rows,seconds:e.boards.clock,feed:ue(null),showFeed:ue(0),hdr:i.hdr,exposure:i.exposure,night:i.night,dusk:i.dusk,content:e.boards.rings[0].content},this.material=new Qe({uniforms:this.form,name:"Corner video wall",vertexShader:Vx,fragmentShader:Gx,side:st}),this.camera=new Xt(36,1.6,.31,1096),this.targets=[new G(53.85,21.16,-78.29),new G(-53.85,21.16,-78.29),new G(56.963,21.019,79.945),new G(-115.184,10.209,-9.418),new G(-115.184,10.209,9.418),new G(-56.735,1.493,-10.16),new G(-56.735,1.493,10.16),new G(-3.899,39.81,-128.339),new G(.152,39.81,-128.339)],this.center=new G}update(){let e=this.w,t=e.camera,i=this.form,{renderer:s,scene:r,quality:a,compact:l}=e,h=a==="high",o=a==="low"||l&&!h,c=t.position,f=i.content.value.x,u=i.content.value.w,g=f*8.5+u,y=t.projectionMatrix.elements[5]*e.canvas.height,b=0;for(let v of this.targets){if(v.x<-108!=(c.x<-95&&c.y<45))continue;let T=v.y>38;if(T&&(c.y<37||c.y>42.5||c.z>-121))continue;let E=v.y<2;if(E&&(c.y>3.6||c.x<-65||c.x>-52||c.z*v.z<0))continue;let I=this.center.copy(v).project(t),P=(T?.839:E?.869:v.x<-108?3.3:7.98)/Math.max(.31,v.distanceTo(c));Math.abs(I.x)>1+P||Math.abs(I.y)>1+P||I.z>1||I.z<-1||(b=Math.max(b,y*P))}if(i.showFeed.value=+(this.active&&!!this.target),e.boards.domestic&&(f===0||e.boards.coventry&&f===2||u<.35)||e.boards.match&&(f%3===0||u<.444)||!this.active||b<12||c.y>74||e.inMotion||f%4===0&&u<1.21)return;let d=h?960:o?320:640,m=[f,e.boards.match,e.boards.domesticFlag.value,e.timeOfDay,e.roof,d,e.boards.layoutMode.value].join("/");if(m===this.key&&Math.abs(this.last-g)<(o?1.08:b>324?.11:b>128?.2:.43))return;this.target?.width!==d&&(this.target?.dispose(),this.target=new gt(d,d*.625,{generateMipmaps:!0,minFilter:ri,magFilter:mt}));let _=this.camera,M=f%4,x=u/8.5;M===0&&(_.position.set(-68.7,30.95,0),_.lookAt(6,3,-11+x*16),_.fov=33),M===1&&(_.position.set(-3.65,20.23,91.02),_.lookAt(3-9*x,7,0),_.fov=41-x*9),M===2&&(_.position.set(34.12,1.87,-49.3),_.lookAt(-12.6,6,7+x*16.1),_.fov=46),M===3&&(_.position.set(-43+x*24,3.68,57.5),_.lookAt(5,6,-3),_.fov=37+x*7),_.updateProjectionMatrix(),_.updateMatrixWorld();let S=s.getRenderTarget(),w=i.hdr.value,p=r.children.filter(v=>v.visible&&(v.material===this.material||v.userData?.outside||e.ext.includes(v)&&v.userData.group!=="Cladding"||e.woodland.nodes.includes(v)||e.grass.levels.some(T=>T.o===v)));for(let v of p)v.visible=!1;try{i.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,_)}finally{s.setRenderTarget(S),i.hdr.value=w;for(let v of p)v.visible=!0}i.feed.value=this.target.texture,i.showFeed.value=1,this.last=g,this.key=m,this.takes++}};_e();function Td(){return{localMap:ue(null),localMatrix:ue(new je),nearSize:ue(0),localCube:ue(null),probeAt:ue(new G),probeMin:ue(new G),probeMax:ue(new G),probeMix:ue(0),probeMip:ue(7)}}var Hx={field:[[0,5.85,0],[-53,-.24,-76],[53,32,76]],lowerWest:[[-37.2,2.67,0],[-44.4,-.04,-54],[43,27,54]],club:[[-57.4,1.57,0],[-65.13,0,-2.04],[-43.2,3.07,2.04]],lounge:[[-60.1,1.55,-5.88],[-64.26,.05,-10.62],[-53.28,3.05,-2.03]],arcade:[[0,9.29,-157.2],[-17.91,5.07,-196],[17.91,21.56,-126.4]],hotel:[[2,18.3,-209.3],[-85,4.62,-286],[85,72,-184.01]],gate:[[-124,10.3,0],[-225,4.82,-82],[-94.3,69,82]],east:[[127,12.9,0],[94.3,4.82,-82],[226,69,82]],south:[[0,10.36,143.7],[-104,5.01,110.5],[104,67,225]]};function Wx(n){return n.y<3.49&&n.x<-52.65&&n.x>-65&&n.z<-2.03&&n.z>-10.68?"lounge":n.y<4.5&&n.x<-43.52&&n.x>-71&&Math.abs(n.z)<3.4?"club":n.z<-122&&n.y<26&&Math.abs(n.x)<19.5&&n.z>-193?"arcade":n.z<-128?"hotel":n.z>116?"south":n.x<-96?"gate":n.x>96?"east":n.y<12.21&&n.x<-18&&Math.abs(n.z)<50?"lowerWest":"field"}var ll=class{constructor(e){this.world=e,this.cam=new fi(-12,12,12,-12,.5,209.5),this.center=new G(1e4,1e4,1e4),this.depthMat=new Ti({side:st}),this.depthMat.colorWrite=!1,this.invalidate()}invalidate(){this.region=null,this.center.setScalar(1e4);let e=this.world.uniforms;e.nearSize.value=0,e.probeMix.value=0}update(e){let{uniforms:t,compact:i,quality:s,inMotion:r,timeOfDay:a,roof:l}=this.world,h=s==="high";if(s==="low"||i&&!h||this.world.scrubbing){t.nearSize.value=0,t.probeMix.value=0;return}a==="cloud"||a==="night"||e.y>60||e.lengthSq()>84e3?t.nearSize.value=0:this.center.distanceToSquared(e)>14.44&&!r?this.renderDepth(e,h?3072:2048):this.center.distanceToSquared(e)>162?t.nearSize.value=0:this.near&&(t.nearSize.value=this.near.width);let o=Wx(e);this.region!==o?(t.probeMix.value=0,r||this.capture(o,h?256:128)):t.probeMix.value=1}renderDepth(e,t){let{renderer:i,scene:s,uniforms:r,woodland:a,roof:l,masts:h}=this.world,o=this.cam;if(this.near?.width!==t){this.near?.dispose();let d=new kt(t,t,It);d.minFilter=d.magFilter=Je,this.near=new gt(t,t,{depthTexture:d,depthBuffer:!0,minFilter:Je,magFilter:Je,generateMipmaps:!1})}this.center.copy(e);let c=this.center.clone(),f=r.sun.value;o.position.copy(c).addScaledVector(f,145),o.lookAt(c);let u=24/t;for(let d of[new G(1,0,0),new G(0,1,0)]){d.applyQuaternion(o.quaternion);let m=o.position.dot(d);o.position.addScaledVector(d,Math.round(m/u)*u-m)}o.updateMatrixWorld(!0);let g=s.children.map(d=>d.visible),y=i.getRenderTarget(),b=s.overrideMaterial;try{for(let d of s.children){let m=d.userData,_=(m.lvl===0||m.lvl===1)&&d.count>0&&d.name.startsWith("Seat_L");d.visible=_||!!m.group&&(!m.event||d.visible)&&(!m.skipShadow||m.style==="net"&&d.visible)&&(l||!h.includes(d))}s.overrideMaterial=this.depthMat,i.setRenderTarget(this.near),i.clear(),i.render(s,o),a.outside&&a.drawShadows(o)}finally{s.children.forEach((d,m)=>d.visible=g[m]),s.overrideMaterial=b,i.setRenderTarget(y)}r.localMatrix.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),r.localMap.value=this.near.depthTexture,r.nearSize.value=t}capture(e,t){let{renderer:i,scene:s,uniforms:r,grass:a,lens:l}=this.world,h=r.hdr.value;this.cube?.width!==t&&(this.cube?.dispose(),this.cube=new Kn(t,{type:l.hdr?Zt:Bt,minFilter:ri,magFilter:mt,generateMipmaps:!0,depthBuffer:!0}),this.probe=new En(.227,1342,this.cube));let[o,c,f]=Hx[e];this.probe.position.fromArray(o);let u=a.levels.map(g=>g.o.visible);for(let{o:g}of a.levels)g.visible=!1;r.probeMix.value=0,r.localCube.value=null,r.hdr.value=1;try{this.probe.update(i,s)}finally{r.hdr.value=h,a.levels.forEach((g,y)=>g.o.visible=u[y])}r.probeAt.value.fromArray(o),r.probeMin.value.fromArray(c),r.probeMax.value.fromArray(f),r.probeMip.value=Math.log2(t),r.localCube.value=this.cube.texture,r.probeMix.value=1,this.region=e}};_e();var fh=[{id:"asahiCov",title:"\u8D5B\u524D \xB7 Asahi",bg:"#071626",accent:"#deeaf3",count:27,speed:.854},{id:"silver",title:"\u8FDB\u7403 \xB7 GOAL",bg:"#d8e4ef",accent:"#1a3562",count:27,speed:-1.15},{id:"hospitality",title:"\u7EC8\u573A\u524D \xB7 Hospitality",bg:"#052e54",accent:"#ffc791",count:18,speed:1.072}];var dh=[{id:"abu",title:"\u8D5B\u524D \xB7 Experience Abu Dhabi",bg:"#0051c5",accent:"#15baf7",count:25,speed:1.04},{id:"ohana",title:"\u70ED\u8EAB \xB7 Yas Residences",bg:"#525660",accent:"#a6cde3",count:19,speed:-.73},{id:"mo",title:"\u73AF\u5C4F \xB7 Mandarin Oriental",bg:"#032939",accent:"#ffffff",count:27,speed:.97},{id:"goal",title:"\u8FDB\u7403 \xB7 GOAL",bg:"#002675",accent:"#14c1dd",count:26,speed:-1.1}];_e();var Ad=`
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
`;_e();var Ed=`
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
// 5 September. The centre panel fixed on axis 0 of the South end
// interrupts the ticker. Coordinates are metres on the actual 499 m fascia.
vec3 coventryArt(vec4 f,bool joined){
 float sec=pinned>.5?programTime:f.w;
 float y=!joined?pos.y:channel==0?pos.y*.507386:.507386+pos.y*.492614;
 float u=pos.x;
 float travel=sign(f.z)*(f.w/8.5-.073*sin(f.w*6.283185/8.5));
 bool ticker=channel==3;
 float reps=ticker?(f.x==0.?38.:f.x==1.?59.:25.):f.x==2.?16.:27.;
 if(joined)reps=channel<2?floor(f.y*.5)+.41:f.y;
 float reel=(u-.5)*reps-travel-(channel==1&&!joined?.245:.0);
 if(channel==5){reel=clamp(pos.y+.019*sin(sec*1.23),.003,.997);y=1.-pos.x;}
 float row=f.x==0.?8.:f.x==1.?11.:10.;
 float scan=fract(pos.x*6.-sec*.214);
 float wave=pulse(u*12.-sec*.42+.044*y,.079);
 if(f.x==1.){
   float window=fract(reel*2.);
   float t=sec*1.12-.23*floor(reel*2.);
   float lift=fract(t);
   float scroll=smoothstep(.21,.79,lift);
   float shift=fract(y-scroll);
   vec3 art=fasciaArt(11.,vec2(reel,shift),vec2(reel,y));
   return art*vec3(.751,.808,.888)+vec3(.062,.092,.088)*wave;
 }
 vec3 color=fasciaArt(row,vec2(reel,y),vec2(reel,y));
 if(f.x==0.){
   float dark=1.-smoothstep(.06,.9,color.g);
   color+=dark*vec3(.009,.019,.04)*wave;
   if(ticker){
     float local=(pos.x-.36377848)*499.0187/19.164+.5;
     vec3 fixedArt=fasciaArt(9.,vec2(local,y),vec2(local,y));
     color=mix(color,fixedArt,1.-step(.5,abs(local-.5)));
   }
   color*=vec3(.798,.819,.879);
 }else{
   color+=vec3(.053,.09,.142)*wave*(1.-color);
   color+=vec3(.092,.069,.032)*(1.-smoothstep(.0,.1,abs(scan-.55)))*color;
 }
 return color;
}
vec3 domesticArt(vec4 f,bool joined){
 if(domestic>1.5)return coventryArt(f,joined&&layoutMode>1.5);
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
 if(channel==4)return vec3(.04,.09,.15);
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
`;var Cd=[{id:"ucl",title:"UEFA Champions League",bg:"#0824a3",accent:"#05b8f6",count:23,speed:1.04},{id:"heineken",title:"Heineken",bg:"#007439",accent:"#40c76d",count:22,speed:-.86},{id:"ps5",title:"PlayStation 5",bg:"#0041bb",accent:"#23aafa",count:25,speed:1.16},{id:"lays",title:"Lay\u2019s",bg:"#ffd024",accent:"#ed2028",count:20,speed:-.89},{id:"fedex",title:"FedEx",bg:"#f9fafa",accent:"#fa6a21",count:27,speed:.87},{id:"mastercard",title:"Mastercard",bg:"#100f10",accent:"#ff4317",count:23,speed:-.97},{id:"crypto",title:"Crypto.com",bg:"#072751",accent:"#2874ce",count:22,speed:1.03},{id:"bet365",title:"bet365",bg:"#027b5b",accent:"#ffde1d",count:27,speed:-.94},{id:"hyundai",title:"Hyundai",bg:"#002c5f",accent:"#4a9beb",count:21,speed:.91},{id:"qatar",title:"Qatar Airways",bg:"#5c0632",accent:"#a25780",count:25,speed:-.93}];_e();var Rd=`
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
`;var vn=[{id:"etihad",title:"Etihad",bg:"#09233a",accent:"#247090",count:27,speed:1.07},{id:"puma",title:"PUMA",bg:"#080f1c",accent:"#255380",count:26,speed:-1.38},{id:"mcfc",title:"Manchester City",bg:"#2b96ca",accent:"#9de3fc",count:23,speed:.93},{id:"byd",title:"BYD",bg:"#134285",accent:"#258cc9",count:24,speed:1.41},{id:"eand",title:"etisalat and",bg:"#db383a",accent:"#ff7950",count:27,speed:-1.15},{id:"okx",title:"OKX",bg:"#07090d",accent:"#767b7e",count:24,speed:1.2},{id:"air",title:"Etihad",bg:"#d8942a",accent:"#fff2b9",count:27,speed:-1.31},{id:"aux",title:"AUX",bg:"#084fba",accent:"#5cc9ef",count:23,speed:1.21},{id:"betway",title:"Betway",bg:"#111a1f",accent:"#96e543",count:24,speed:-1.03},{id:"rev",title:"Revolut",bg:"#0a1b38",accent:"#297cee",count:28,speed:1.48},{id:"lucozade",title:"Lucozade Sport",bg:"#0756b3",accent:"#ffac31",count:23,speed:-1.4},{id:"asahi",title:"Asahi Super Dry",bg:"#c7d1dd",accent:"#69788a",count:23,speed:1.07},{id:"citylight",title:"Manchester City",bg:"#a9d5ed",accent:"#ffffff",count:23,speed:-1.03},{id:"stand",title:"Etihad Stadium",bg:"#051e36",accent:"#558bbc",count:21,speed:.82},{id:"act",title:"Etihad Airways",bg:"#027bb0",accent:"#94d7f5",count:30,speed:1.49},{id:"city",title:"Manchester City",bg:"#031d3a",accent:"#3982a3",count:23,speed:-.96},{id:"publicis",title:"Publicis Sapient",bg:"#f9f9f8",accent:"#fe414d",count:21,speed:1.3},{id:"qnet",title:"QNET",bg:"#ff792c",accent:"#fbb661",count:23,speed:1.21},{id:"joie",title:"Joie",bg:"#fa8a31",accent:"#ffb240",count:23,speed:-.96},{id:"unilumin",title:"Unilumin Sports",bg:"#15152f",accent:"#883094",count:21,speed:1.04},{id:"pumaBlue",title:"PUMA \xB7 \u84DD\u8272\u6A2A\u7248",bg:"#10b3cd",accent:"#dbff48",count:24,speed:-1.17},{id:"midea",title:"Midea",bg:"#01a2d4",accent:"#41ddff",count:31,speed:-1.14,archiveOnly:!0}];var gh=["tierFront","tierRear","touchLED","ribbonA","ribbonB","risersLED"],Id=`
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
`,vh=`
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
${Rd}
${Ed}
${Ad}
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
`,Ct=8.5,Un=(n,e)=>(n%e+e)%e,$s=vn.map((n,e)=>e).filter(n=>!vn[n].archiveOnly),Pd=vn.findIndex(n=>n.id==="qnet"),jx=vn.findIndex(n=>n.id==="midea"),ph=n=>new G(...new nt(n).convertLinearToSRGB().toArray()),hl=n=>n.map(e=>({...e,color:ph(e.accent),tint:ph(e.bg).multiplyScalar(.65).addScaledVector(ph(e.accent),.35)})),Jx=hl(fh),$x=fh.map((n,e)=>e),Kx=hl(dh),Qx=dh.map((n,e)=>e),mh=hl(vn),Dd=hl(Cd),ey=Dd.map((n,e)=>e),cl=class{constructor(e){this.clock=ue(0),this.elapsed=0,this.sequence=$s,this.palette=mh,this.match=!1,this.domestic=!1,this.coventry=!1,this.domesticFlag=ue(0),this.props=[],this.warm=null,this.continental=ue(0),this.rows=ue(vn.length),this.pinned=!1,this.isPinned=ue(0),this.panels=[],this.panel=ue(e.uniforms.panelMap.value),this.steps=ue(e.uniforms.stairMap.value),this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=ue(0),this.entries=$s.map(t=>vn[t]),this.duration=$s.length*Ct,this.archive=!1,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:ue(0),colorA:ue(new G),colorB:ue(new G),content:ue(new it),nextContent:ue(new it)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=gh.indexOf(e),i=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new Qe({name:"LED "+e,side:st,uniforms:{...i,layoutMode:this.layoutMode,channel:ue(t),graphics:t===5?this.steps:this.panel,programTime:this.clock,domestic:this.domesticFlag,continental:this.continental,pinned:this.isPinned,rows:this.rows,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:Id,fragmentShader:vh});return this.channels.set(e,r),r}advance(e){if(this.active&&this.last){let t=Math.min(.287,Math.max(0,(e-this.last)*.001));this.pinned||this.archive?(this.t=Math.floor(this.t/Ct)*Ct+Un(this.t+t,Ct),this.elapsed+=t):this.t=Un(this.t+t,this.duration)}this.last=e,this.paint(this.t)}competition(e,t=!1,i=!1){let s=this.world.uniforms;this.match=!!e,this.continental.value=+this.match,this.domestic=!e&&!!t,this.coventry=this.domestic&&!!i,this.domesticFlag.value=this.coventry?2:+this.domestic,this.sequence=this.match?ey:this.coventry?$x:this.domestic?Qx:$s,this.palette=this.match?Dd:this.coventry?Jx:this.domestic?Kx:mh,this.rows.value=this.match||this.domestic?16:vn.length,this.entries=this.sequence.map(r=>this.palette[r]),this.duration=this.entries.length*Ct,this.archive=!1,s.historical.value=this.domestic?2:0,s.activeStencil.value=this.domestic?s.apronMap.value:s.touchlineMap.value,this.panel.value=this.match?s.euroMap.value:this.domestic?s.premierMap.value:s.panelMap.value,this.steps.value=this.match?s.euroMap.value:this.domestic?s.premierMap.value:s.stairMap.value,this.pinned=!1,this.isPinned.value=0;for(let[r,a,l]of this.panels)r.visible=this.domestic?l:a===this.match||r.userData.group.startsWith("Sideline \u2022");this.warm=null,this.index=-1,this.last=0,this.t=1.31,this.elapsed=this.t,this.paint(this.t),this.world.local?.invalidate(),this.world.timeOfDay!=="night"&&this.world.formShadows?.()}lock(e){let t=!!e&&!this.archive;t!==this.pinned&&(this.t=this.sequence.indexOf(this.index)*Ct+Un(this.t,Ct),Un(this.t,Ct)>Ct-1.25&&(this.t=Math.floor(this.t/Ct)*Ct+.06)),this.pinned=t,this.isPinned.value=+t,this.elapsed=this.t,this.last=0,this.paint(this.t)}report(e){e&&(this.match||this.domestic)&&this.competition(!1),this.archive=!!e,this.world.uniforms.historical.value=this.domestic?2:+this.archive,this.archive&&(this.pinned=!1,this.isPinned.value=0,this.t=$s.indexOf(Pd)*Ct+1.31),this.elapsed=this.t,this.index=-1,this.paint(this.t)}defaultCue(e){return $s.findIndex(t=>mh[t].id===e)*Ct+1.31}select(e){this.archive&&this.report(!1);let t=this.sequence.indexOf(e);t<0||(this.t=t*Ct+1.31,this.elapsed=this.t,this.paint(this.t))}change(e){this.archive&&this.report(!1),this.select(this.sequence[Un(this.sequence.indexOf(this.index)+e,this.sequence.length)])}medlock(){if(this.marquee)return this.marquee;let e=this.world.uniforms,t=s=>{let[r,a,l,h]=this.world.data.print[s];return ue(new it(r,1-a-h,l,h))},i={med0:t("med0"),med1:t("med1"),seal:t("crest"),atlas:e.signMap,seconds:this.clock,hdr:e.hdr,exposure:e.exposure,night:e.night};return this.marquee=new Qe({name:"Medlock Square LED",uniforms:i,side:st,vertexShader:Id,fragmentShader:`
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
   `}),this.marquee}paint(e){let t=this.sequence,i=this.palette;this.clock.value=this.pinned||this.archive?this.elapsed:e,this.rings.forEach((s,r)=>{let a=this.pinned||this.match||this.domestic?e:r===2?e+Ct*13:r===1?e+Ct*.025:e,l=Un(a,Ct),h=l/Ct,o=Math.floor(a/Ct),c=t[Un(o,t.length)],f=t[Un(o+1,t.length)];this.archive&&(c=f=r===1||r===2?jx:Pd),this.pinned&&(f=c);let u=i[c],g=i[f],y=this.archive||this.pinned?0:Ai.smoothstep(l,Ct-1.25,Ct);if(s.content.value.set(c,u.count,u.speed,l),s.nextContent.value.set(f,g.count,g.speed,l-Ct),s.colorA.value.copy(u.color),s.colorB.value.copy(g.color),s.phase.value=y,r===0){this.world.uniforms.boardLight.value.copy(u.tint).lerp(g.tint,y);let b=y>.5?g.title:u.title,d=y>.5?f:c;if(this.index!==d){let m=this.domestic&&d<(this.coventry?1:2);if(m!==this.warm){for(let[_,M]of this.props)_.visible=M?m&&!(this.coventry&&_.userData.group==="Warm up \u2022 cones"):this.domestic;this.warm!==null&&this.world.local&&(this.world.timeOfDay==="night"?this.world.local.invalidate():this.world.formShadows()),this.warm=m}this.index=d,this.title=b,this.onchange?.(b,d)}}})}};_e();_e();var ty=`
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
`,ul=class{constructor(e,t){this.cam=t,this.s=new si,this.uniforms={source:ue(null),strideUV:ue(new qe),first:ue(1)},this.mat=new Qe({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:ty});let i=new ct(e,this.mat);i.frustumCulled=!1,this.s.add(i),this.targets=[]}resize(e,t){for(let i of this.targets)i.dispose();this.targets=[];for(let i of[4,8,16,32]){let s=new gt(Math.max(1,Math.floor(e/i)),Math.max(1,Math.floor(t/i)),{depthBuffer:!1,type:Zt,magFilter:mt,minFilter:mt});this.targets.push(s)}}apply(e,t,i){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],l=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=l.texture,s.strideUV.value.set((r?1:1.7)/l.width,(r?1:1.7)/l.height),e.setRenderTarget(a),e.render(this.s,this.cam),i["halo"+r].value=a.texture}}};function iy(n){let e=new di,t=[],i=[],s=[];e.setAttribute("position",new yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[l,h]of n.data.lights.entries()){t.push(...jt(h).toArray()),i.push(l*23.3%7.05);let o=n.data.beams?.[l]||[-h[0]*.01,-h[1]*.01,-.723,.9,0];s.push(...jt(o).normalize().toArray(),o[3])}e.setAttribute("lens",new Tt(new Float32Array(t),3)),e.setAttribute("id",new Tt(new Float32Array(i),1)),e.setAttribute("axisAndEnergy",new Tt(new Float32Array(s),4)),e.instanceCount=i.length;let r=new Qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,blending:Tr,vertexShader:`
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
   }`}),a=new ct(e,r);a.name="LED banks \xB7 lens bloom",a.frustumCulled=!1,a.renderOrder=154,n.scene.add(a)}var ny=`
uniform sampler2D frame,depth,depthSun,halo0,halo1,halo2,halo3;
uniform float hdr,exposure,haloAmount;
uniform mat4 sunMatrix,cam;
uniform vec3 origin,sun;
uniform vec4 params;
uniform vec2 imageSize;
uniform float night,dusk,diffuseSky,breaks,clarity,focusDist,aperture,aoStrength,closedRoof,haze;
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
 // Retain a toe in deep shadow, local contrast across midtones, neutral highlights.
 float saturation=clarity*(.32+.68*smoothstep(2.,23.,z));
 float centre=dot(color,vec3(.225,.716,.059));
 vec3 rich=mix(vec3(centre),color,1.115);
 rich*=vec3(1.013,.994,1.004);
 rich=rich-vec3(.031,.028,.023)*(1.-smoothstep(.104,.697,centre));
 color=mix(color,rich,saturation);
 color+=vec3(.018,.004,-.008)*dusk*smoothstep(.07,.63,brightness);
 color+=(rand-.5)*.0107;
 gl_FragColor=vec4(max(color,vec3(.002,.005,.011)),1.);
}
`,fl=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,iy(e);let i=new ui;i.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:ue(null),halo1:ue(null),halo2:ue(null),halo3:ue(null),haloAmount:ue(1),frame:ue(null),depth:ue(null),cam:ue(e.camera.matrixWorld),origin:ue(e.camera.position),barrel:ue(new qe),params:ue(new it),imageSize:ue(new qe),focusDist:ue(4),aperture:ue(0),aoStrength:ue(1),haze:ue(1)},this.m=new Qe({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 screenUV;void main(){screenUV=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:ny}),this.mesh=new ct(i,this.m),this.mesh.frustumCulled=!1,this.finalScene=new si,this.finalScene.add(this.mesh),this.camera=new fi(-1,1,1,-1,0,1),this.halation=new ul(i,this.camera)}resize(e,t,i){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new kt(e,t,It);s.minFilter=Je,s.magFilter=Je,this.fb=new gt(e,t,{samples:i,type:this.hdr?Zt:Bt,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,i=this.renderer,s=this.inputs;if(!this.active||e.quality==="low"||e.compact&&e.quality!=="high")return s.hdr.value=0,i.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[r,a]=i.getDrawingBufferSize(s.imageSize.value).toArray(),l=r*a>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:i.capabilities.maxSamples);(!this.fb||this.fb.width!==r||this.fb.height!==a||this.fb.samples!==l)&&this.resize(r,a,l);let h=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,h*t.aspect,h),s.barrel.value.set(t.zoom,t.userData.radial||0),s.haze.value=this.haze?1:0;let o=t.position.y<.225&&Math.abs(t.position.x)<41,c=t.fov<47&&t.position.y<.138&&t.position.y>.064&&t.matrixWorld.elements[9]<-.041;s.focusDist.value=c?57:t.position.y<.086?.184:.742,s.aperture.value=o&&this.bokeh?c?137e-6:t.position.y<.086?.0077:.00355:0,t.position.y<.043&&t.fov<35&&(s.focusDist.value=.085,s.aperture.value=this.bokeh?.0091:0),e.water.mode==="spray"&&t.position.y<.216&&Math.hypot(t.position.x+11.54,t.position.z-10.6)<.76&&(s.focusDist.value=Math.hypot(t.position.x+11.54,t.position.y-.104,t.position.z-10.6),s.aperture.value=this.bokeh?.0057:0),i.setRenderTarget(this.fb),i.clear(),i.render(e.scene,t),e.stats={calls:i.info.render.calls,tri:i.info.render.triangles,blades:e.grass.lastCount},this.hdr&&this.halo&&this.halation.apply(i,this.fb,s),i.setRenderTarget(null),i.render(this.finalScene,this.camera),s.hdr.value=0}};_e();var sy=`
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
}`,ry=`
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
}`;function Ld(n,e){n.count=e.length,n.visible=e.length>0;for(let t=0;t<n.count;t++){let i=e[t];n.setMatrixAt(t,i.matrix),n.setColorAt(t,i.tone)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}var dl=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new G(0,7e3,0),this.outside=!1;let t=e.data.trees||[],i=t.length,s=new Wt;this.instances=t.map(([r,a,l,h,o,c,f,u,g])=>(s.position.set(r,l,-a),s.rotation.y=h,s.scale.set(o,f,c),s.updateMatrix(),{x:r,y:l,z:-a,matrix:s.matrix.clone(),tone:new nt().setRGB(u,g,.79+.21*g)}));for(let{group:r,material:a,geometry:l}of e.data.geos)if(r.startsWith("Tree_L")){let h=+r.slice(-1),o=a==="leaves",c=new Qe({name:a,side:st,defines:o?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:sy,fragmentShader:ry}),f=new Si(l,c,i);if(f.name=r+" "+a,f.frustumCulled=!1,f.instanceMatrix.setUsage(li),f.instanceColor=new Tt(new Float32Array(3*i),3),f.userData.lvl=h,f.visible=!1,this.nodes.push(f),e.scene.add(f),h===1){let u=new Ti({side:st,...o?{map:e.maps.leafMap.value,alphaTest:.39}:{}});u.colorWrite=!1;let g=new Si(l,u,i);Ld(g,this.instances.filter(y=>Math.abs(y.x)<282&&Math.abs(y.z)<280)),g.frustumCulled=!1,g.visible=!1,this.shadows.push(g),e.scene.add(g)}}}setView(e,t,i=!1){let s=this.world;if(!t){this.outside=!1;for(let f of this.nodes)f.visible=!1;return}if(!i&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,l=(r?36:a?10:21)**2,h=(r?136:a?61:96)**2,o=(a?596:1044)**2,c=[[],[],[]];for(let f of this.instances){let u=(f.x-e.x)**2+(f.y+4-e.y)**2+(f.z-e.z)**2;u<o&&c[u<l?0:u<h?1:2].push(f)}for(let f of this.nodes)Ld(f,c[f.userData.lvl])}drawShadows(e){let{renderer:t,scene:i}=this.world;i.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of i.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(i,e),t.autoClear=s}};_e();_e();var pl=class{constructor(e){this.w=e,this.fields={microDepth:ue(null),microTransform:ue(new je),microTexel:ue(0),activeEye:ue(new G)},this.cam=new fi(-.357,.357,.357,-.357,.01,1.97),this.centre=new G,this.lamp=new G(.7,.784,.253).normalize(),this.root=new si,this.last=-9}add(e){let{g:t,o:i}=e,s=new Qe({uniforms:i.material.uniforms,defines:{...i.material.defines,GRASS_SHADOW:1},vertexShader:i.material.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",colorWrite:!1,side:st,depthWrite:!0,depthTest:!0}),r=new ct(t,s);r.frustumCulled=!1,r.name="Turf \u2022 self-shadow",this.root.add(r)}update(e,t,i){let s=this.w,{renderer:r,uniforms:a}=s,{microDepth:l,microTransform:h,microTexel:o,activeEye:c}=this.fields;if(!i||e.y>.49||Math.abs(e.x)>41.4||Math.abs(e.z)>60.9||s.scrubbing){o.value=0;return}let f=t?2048:1280,u=a.night.value>.6||a.diffuseSky.value>.1?this.lamp:a.sun.value,g=a.clockTime.value,y=u.x+" "+u.z;if(o.value>0&&c.value.distanceToSquared(e)<144e-6&&y===this.key&&Math.abs(g-this.last)<.118&&f===this.map?.width)return;this.last=g,this.key=y,c.value.copy(e);let b=this.centre.copy(e);b.y=.012;let d=this.cam;d.position.copy(b).addScaledVector(u,.99),d.lookAt(b);for(let _ of[new G(1,0,0),new G(0,1,0)]){_.applyQuaternion(d.quaternion);let M=_.dot(d.position),x=.714/f;d.position.addScaledVector(_,Math.round(M/x)*x-M)}if(d.updateMatrixWorld(!0),this.map?.width!==f){this.map?.depthTexture.dispose(),this.map?.dispose();let _=new kt(f,f,It);_.magFilter=_.minFilter=Je,this.map=new gt(f,f,{depthTexture:_,depthBuffer:!0,minFilter:Je,magFilter:Je,generateMipmaps:!1})}let m=r.getRenderTarget();try{r.setRenderTarget(this.map),r.clear(),r.render(this.root,d)}finally{r.setRenderTarget(m)}l.value=this.map.depthTexture,h.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),o.value=1/f}},Nd=`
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
}`;_e();var ay=`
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
`;function Ud(n,e){let{g:t,o:i}=n,s=new di,r=[],a=[],l=[],h=[],o=[],c=[],f=(M,x,S)=>M.array[x*M.itemSize+S],{seed:u,blade:g,position:y,patchOrigin:b}=t.attributes,d=(n.steps+1)*(n.bands+1);for(let M=0;M<n.count;M++){let x=M*d;if((f(u,x,3)*17.47+f(u,x,0)*13.19)%1<.818)continue;let w=o.length/2;for(let[p,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){o.push(p,v),a.push(f(y,x,0),.668+.316*((f(u,x,1)*12.83+f(u,x,2)*9.13)%1),f(y,x,2)),r.push(f(u,x,2)*1.386-.693,f(g,x,1),f(g,x,2),f(g,x,3));for(let T=0;T<4;T++)l.push(f(u,x,T))}h.push(w,w+1,w+2,w,w+2,w+3),c.push(M)}s.setIndex(h);for(let[M,x,S]of[["position",a,3],["blade",r,4],["seed",l,4],["corner",o,2]])s.setAttribute(M,new yt(x,S));s.setAttribute("patchOrigin",b);let m=new Qe({uniforms:i.material.uniforms,defines:{...i.material.defines,BEAD:1},vertexShader:i.material.vertexShader,fragmentShader:ay,transparent:!0,depthTest:!0,depthWrite:!1,side:st,forceSinglePass:!0}),_=new ct(s,m);return _.name="Dew \u2022 ryegrass",_.frustumCulled=!1,_.renderOrder=146,_.visible=!1,_.userData.skipShadow=!0,e.add(_),{node:_,edge:c}}var oy=`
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
${rl}
uniform mat4 sunMatrix;
varying highp vec3 shadowUv;
varying highp vec3 world;
varying vec3 turfColor;
varying vec4 param;
varying float painted,occluded;
uniform vec3 sun;
float square(float a){return a*a;}
${sl}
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
`,ly=`
${Nd}
uniform vec3 sun;
${Js}
uniform float night,dusk,dawn,diffuseSky,closedRoof,hdr,exposure,damp;
uniform sampler2D depthSun,fieldLight,photometry;
${nl}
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
`;function cy(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function hy(n,e,t,i,s=1){let r=cy(i),a=new di,l=[],h=[],o=[],c=[];for(let f=0;f<e;){let u=r()*n,g=r()*n,y=r()*.68,b=r()*.74,d=t>1?2+Math.floor(r()*4):1;for(let m=0;m<d&&f<e;m++,f++){let _=r()*6.28318,M=Math.cos(_),x=Math.sin(_),S=r(),w=38e-5+965e-6*r(),p=y+.32*r(),v=b+.26*r(),T=r(),E=l.length/3;for(let I=0;I<=t;I++){for(let P=0;P<=s;P++)l.push(u+M*.0026,I/t,g+x*.0026),h.push(2*P/s-1,w,M,x),o.push(p,v,S,T);if(I<t)for(let P=0;P<s;P++){let L=E+(s+1)*I+P,N=L+s+1;c.push(L,N,L+1,N,N+1,L+1)}}}}return a.setIndex(c),a.setAttribute("position",new yt(l,3)),a.setAttribute("blade",new yt(h,4)),a.setAttribute("seed",new yt(o,4)),a.setAttribute("patchOrigin",new Tt(new Float32Array(1024),2).setUsage(li)),a}var ml=class{constructor(e){this.w=e,this.levels=[],this.vp=new je,this.frustum=new fn,this.bounds=new hi,this.wind=ue(.35),this.shadows=new pl(e),this.active=!0,this.lastCount=0}init(){for(let[e,[t,i,s,r,a,l,h,o=1]]of[[.25,3580,4,0,0,1.65,1],[.625,3524,2,1.103,1.596,4.85,1.86],[1.65,2330,1,3.54,4.79,13.4,2.53],[.25,3580,8,0,0,1.65,1,2],[.25,3390,3,0,0,.443,1.31]].entries()){let c=e===3,f=e===4,u=hy(t,i,s,95646+(c?0:e)*8641,o),g=ue(new it(r,a,l,h)),y=new Qe({defines:c?{RIBBED:1}:f?{THATCH:1}:{},uniforms:{...this.w.uniforms,...this.shadows.fields,ring:g,wind:this.wind,cellSize:ue(t)},vertexShader:oy,fragmentShader:ly,side:st}),b=new ct(u,y);b.frustumCulled=!1,b.name="Mown ryegrass \xB7 tier "+e;let d={index:e,cell:t,count:i,steps:s,min:r,near:a,far:l,thickness:h,bands:o,g:u,o:b,ring:g};this.w.scene.add(b),this.levels.push(d),(c||f)&&this.shadows.add(d)}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let l of this.levels)l.o.visible=!1,l.dew&&(l.dew.node.visible=!1);return}this.levels.length||this.init();let i=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(i),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let l of this.levels){let{index:h,cell:o,count:c,steps:f,min:u,near:g,far:y,thickness:b,bands:d,g:m,o:_}=l;l.dew&&(l.dew.node.visible=!1);let M=a?.76:1,x=y*M,S=h===3?2:Math.ceil(x/o),w=Math.floor(t.x/o),p=Math.floor(t.z/o),v=m.attributes.patchOrigin,T=0;l.ring.value.set(u*M,g*M,x,b*(a?1.4:1));let E=this.bounds;if(t.y<x)for(let I=-S;I<=S;I++)for(let P=-S;P<=S;P++){let L=(w+I)*o,N=(p+P)*o;if(L>41||L+o<-41||N>60.5||N+o<-60.5)continue;let B=Math.hypot(L+o*.5-t.x,N+o*.5-t.z,t.y);if(B>x+o*.72||B<u*.74*M-o*.72)continue;let q=t.y<.49&&B<(a?.265:r?.532:.433);h===3&&!q||h===0&&q||h===4&&a||(E.min.set(L-.02,-.001,N-.02),E.max.set(L+o+.02,.031,N+o+.02),!(h<3&&!s.intersectsBox(E)||a&&!s.intersectsBox(E))&&v.setXY(T++,L,N))}if(m.instanceCount=T,_.visible=T>0,T){v.clearUpdateRanges(),v.addUpdateRange(0,T*2),v.needsUpdate=!0;let P=Math.floor(c*(r?1:a?.37:.75));if(m.setDrawRange(0,P*f*6*d),this.lastCount+=T*P,(h===0||h===3)&&this.w.uniforms.damp.value>.01&&t.y<.93){l.dew||(l.dew=Ud(l,this.w.scene));let{edge:L,node:N}=l.dew,B=L.findIndex(q=>q>=P);N.geometry.setDrawRange(0,6*(B<0?L.length:B)),N.geometry.instanceCount=T,N.visible=!0}}}this.shadows.update(t,r,!a&&this.levels[3].o.visible)}};_e();var Ks={radiusM:.0955,emitterM:.105,vertical:24.6,velocity:20.47,drag:.288,baseM:.021,heads:[[-34.65,-53,45,78,1,.252],[-34.65,-31.8,0,169,2,.734],[-34.65,-10.6,0,169,3,.334],[-34.65,10.6,0,169,0,.052],[-34.65,31.8,0,169,1,.888],[-34.65,53,-45,78,2,.842],[34.65,-53,135,78,0,.914],[34.65,-31.8,180,169,1,.104],[34.65,-10.6,180,169,2,.412],[34.65,10.6,180,169,3,.838],[34.65,31.8,180,169,0,.382],[34.65,53,225,78,1,.044],[-11.55,-53.14,90,143,3,.824],[11.55,-53.14,90,143,1,.722],[-11.55,53.14,-90,143,2,.738],[11.55,53.14,-90,143,0,.872],[-11.54,-31.8,-36,360,3,.124],[-11.54,-10.6,-36,360,0,.505],[-11.54,10.6,-36,360,1,.982],[-11.54,31.8,-36,360,0,.588],[11.54,-31.8,155,360,3,.312],[11.54,-10.6,155,360,2,.154],[11.54,10.6,155,360,1,.114],[11.54,31.8,155,360,0,.192]]};_e();var Fd=`
${Js}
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
`,Od=`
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
`,kd=`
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
}`,Bd=`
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
}`;var xh=Math.PI/180,fy=n=>n-Math.floor(n),dy=Ks.heads.map(([n,e,t,i,s,r],a)=>({p:new G(n,0,-e),a:t*xh,arc:i*xh,index:s,phase:r,rate:1/(25+a%7*2.2),id:a})),py=(n,e)=>{let t=n.phase+n.rate*e;return n.arc>5.99?n.a+Math.PI*2*t:n.a+.5*n.arc*(1-4*Math.abs(fy(t)-.5))},gl=new Wt,my=n=>()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,vl=class{constructor(e){this.world=e,this.nodes=[],this.zone=0,this.mode="dry",this.uniforms=e.uniforms,this.seconds=0,this.last=0,this.count=0,this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.meshes=e.data.geos.filter(t=>t.group.startsWith("Rotor \u2022")),this.samples=[],this.drawing=new qe,this.sprayParams={...e.uniforms,flow:ue(1),seconds:ue(0),pointScale:ue(1),screenSize:ue(this.drawing),hydraulics:ue(new it(Ks.velocity,Ks.vertical*xh,Ks.drag,Ks.emitterM))}}get running(){return this.mode==="spray"&&!this.paused}set(e,t=this.zone,i=this.seconds){this.mode=["damp","spray"].includes(e)?e:"dry",this.uniforms.sprinkling.value=+(this.mode==="spray"),this.zone=Math.min(3,Math.max(0,Math.round(t)||0)),this.seconds=i,this.last=0,this.uniforms.damp.value=this.mode==="dry"?0:this.mode==="spray"?.77:1,this.mode==="spray"&&(this.nodes.length||this.create(),this.selection=dy.filter(s=>s.index===this.zone),this.uniforms.emitters.value.forEach((s,r)=>{let a=this.selection[r]?.p;s.set(a?a.x:300,a?a.z:300)}),this.level=""),this.update()}advance(e){this.running&&this.last&&(this.seconds+=Math.min(.154,Math.max(0,(e-this.last)*.001))),this.last=e}create(){let e=this.world,t=this.meshes.map(({group:a,material:l,geometry:h})=>{let o=a.endsWith("head");h.deleteAttribute("irradiance"),h.deleteAttribute("spotsLight"),h.setAttribute("spotsLight",new Tt(new Uint8Array(96).map((g,y)=>y%4===0?204:y%4===1?109:0),4,!0));let c=e.paint(l),f=new Qe({name:"Rotors \u2022 "+l,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,side:st,defines:{ROTOR:1},uniforms:c.uniforms});f.defaultAttributeValues=c.defaultAttributeValues;let u=new Si(h,f,24);return u.frustumCulled=!1,u.name=a+" / "+l,u.userData.key=o?"head":"body",u.userData.skipShadow=!0,u.instanceMatrix.setUsage(li),u}),i=new Qe({name:"Droplets \u2022 drag and wind",uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,side:st,forceSinglePass:!0,vertexShader:Fd,fragmentShader:Od}),s=new ct(new di,i);s.name="Irrigation \u2022 moving jets",s.frustumCulled=!1,s.renderOrder=149,s.userData.skipShadow=!0;let r=new ct(new di,new Qe({uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:kd,fragmentShader:Bd,side:st,forceSinglePass:!0}));r.name="Irrigation \u2022 orifices",r.frustumCulled=!1,r.renderOrder=148,r.userData.skipShadow=!0,this.core=r,this.mist=s,this.nodes=[...t,s,r];for(let a of this.nodes)a.visible=!1,e.scene.add(a)}buildSpray(e){this.level=e;let t=e==="high"?13440:e==="low"?3192:7350,{selection:i}=this,s=new di,r={origin:[3],sweep:[4],dice:[4],grain:[4]},a=t*i.length;for(let g in r)r[g].push(new Float32Array(a*r[g][0]));let l=0;for(let g of i){let y=my(15808+g.id*2713);for(let b=0;b<t;b++){let[d,m,_]=g.p.toArray();r.origin[1].set([d,m,_],3*l),r.sweep[1].set([g.a,g.arc,g.phase,g.rate],4*l);for(let M=0;M<4;M++)r.dice[1][l*4+M]=y(),r.grain[1][l*4+M]=y();l++}}s.setAttribute("position",new yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[g,[y,b]]of Object.entries(r))s.setAttribute(g,new Tt(b,y));s.instanceCount=a;let h=new di,o=[],c=[],f=e==="low"?22:57,u=e==="low"?8:15;for(let g=0;g<=1;g++)for(let y=0;y<=f;y++)for(let b=0;b<=u;b++){let d=o.length/3,m=d+u+1;o.push(y/f,b/u,g),y<f&&b<u&&c.push(d,m,m+1,d,m+1,d+1)}h.setAttribute("position",new yt(o,3)),h.setIndex(c),h.setAttribute("origin",new Tt(new Float32Array(i.flatMap(g=>g.p.toArray())),3)),h.setAttribute("sweep",new Tt(new Float32Array(i.flatMap(g=>[g.a,g.arc,g.phase,g.rate])),4)),h.instanceCount=i.length,this.core.geometry.dispose(),this.core.geometry=h,this.mist.geometry.dispose(),this.mist.geometry=s,this.sprayParams.pointScale.value=Math.pow(8032/t,.71),this.count=a}update(){if(!this.nodes.length)return;let e=this.world,t=e.camera.position;if(!(this.mode==="spray"&&Math.abs(t.x)<173&&Math.abs(t.z)<206&&t.y<186)){this.nodes.forEach(r=>r.visible=!1);return}this.mist.visible=this.core.visible=!0;let s=e.quality==="high"?"high":e.compact||e.quality==="low"?"low":"auto";s!==this.level&&this.buildSpray(s),this.sprayParams.seconds.value=this.seconds,e.renderer.getDrawingBufferSize(this.drawing);for(let r of this.nodes){if(r===this.mist||r===this.core)continue;let a=0;for(let l of this.selection)l.p.distanceToSquared(t)>9025||(gl.position.copy(l.p),gl.rotation.y=r.userData.key==="head"?py(l,this.seconds):0,gl.updateMatrix(),r.setMatrixAt(a++,gl.matrix));r.count=a,r.visible=a>0,r.instanceMatrix.needsUpdate=!0}}encode(e){this.mode!=="dry"&&(e.set("water",this.mode),this.mode==="spray"&&(e.set("zone",this.zone),e.set("spray",this.seconds.toFixed(3)),this.paused&&e.set("freeze","1")))}restore(e){this.paused=e.get("freeze")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches,this.set(e.get("water"),+e.get("zone"),Math.min(86400,Math.max(0,+e.get("spray")||0)))}};_e();var xl=class{constructor(e){this.w=e;let t=new Wt;this.units=e.data.cabinets.map(([[s,r,a],l,h,o,c,f,u])=>(t.position.set(s,a,-r),t.rotation.y=l,t.scale.set(h,1,1),t.updateMatrix(),{p:new G(s,a+.451,-r),m:t.matrix.clone(),bank:o,group:c,door:f,id:u})),this.nodes=[];let i=new Map;this.last=new G(5e3,5e3,5e3),this.batch={frame:[],drivers:[],hinge:[],lattice:[]};for(let{geometry:s,material:r,group:a}of e.data.geos){if(!a.startsWith("Cabinet \u2022"))continue;s.deleteAttribute("irradiance"),s.deleteAttribute("spotsLight");let l=a.split(" \u2022 ")[1];if(!i.has(r)){let o=e.paint(r),c=new Qe({side:st,uniforms:o.uniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,defines:{CABINET:1}});c.defaultAttributeValues=o.defaultAttributeValues,i.set(r,c)}let h=new Si(s,i.get(r),this.units.length);h.name=a+" / "+r,h.userData.group=a,h.userData.style=r,h.userData.event=!0,h.visible=!1,h.frustumCulled=!1,h.count=0,h.instanceMatrix.setUsage(li),this.nodes.push({o:h,type:l}),e.scene.add(h)}}draw(e){let t=this.w,i=e.position,s=[t.boards.domestic,t.boards.match,t.quality,Math.round(e.fov*1.5)].join("/");if(s===this.key&&i.distanceToSquared(this.last)<.064)return;this.key=s,this.last.copy(i);let a=(t.quality==="high"?1.32:t.quality==="low"||t.compact?.68:1)*Ai.clamp(.42/Math.tan(e.fov*Math.PI/360),.89,2.9),l=Math.max(2.1,3.86*a),h=13.3*a,o=this.batch;for(let c of Object.values(o))c.length=0;for(let c of this.units){if(c.group.startsWith("UEFA")&&!t.boards.match&&!t.boards.domestic||t.boards.domestic&&(c.bank===2||c.group==="UEFA \u2022 NW access"||c.group==="Sideline \u2022 NW returns"))continue;let f=i.distanceToSquared(c.p);f<h*h&&(o.frame.push(c),c.door?o.hinge.push(c):o.drivers.push(c)),f<l*l&&o.lattice.push(c)}for(let{o:c,type:f}of this.nodes){let u=o[f];if(c.count=u.length,c.visible=c.count>0,!!c.count){for(let g=0;g<u.length;g++)c.setMatrixAt(g,u[g].m);c.instanceMatrix.clearUpdateRanges(),c.instanceMatrix.addUpdateRange(0,c.count*16),c.instanceMatrix.needsUpdate=!0}}}};_e();var zd={"manchester.jpg":1536,"breaks-log.jpg":1728,"sky-log.jpg":2048,"gold-log.jpg":2048,"overcast-log.jpg":1280,"pitch.jpg":2048,"perimeter.png":2736,"atlas.png":2560,"frontage.png":2048,"pennant.png":1024,"stairs.png":2040,"touchline.png":1536,"foliage.webp":1024,"premier.png":2048,"fixture.png":1024,"apron.png":1536,"europe.png":2048,"match.jpg":1080,"fieldlight.png":1456};var _h={coventryMap:"coventry.png",premierMap:"premier.png",fixtureMap:"fixture.png",apronMap:"apron.png",euroMap:"europe.png",matchMap:"match.jpg",oak:"oak.jpg",touchlineMap:"touchline.png",frontageMap:"frontage.png",hide:"hide.jpg",flagCloth:"pennant.png",stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",skyBreaks:"breaks-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.jpg",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"manchester.jpg"},vy=new Set(["turf","turfN","hide","oak","stone","stoneN","steel","steelN","wall","wallN"]),bh=()=>matchMedia("(max-width: 720px), (pointer:coarse)").matches;function yh(n,e,t){let i=_h[n],s=t&&vy.has(n)?"hd/"+i:e&&!t&&Object.hasOwn(zd,i)?"s-"+i:i;return zi&&!zi[s]?i:s}function Vd(n,e,t){let i=!["fixtureMap","coventryMap","apronMap","matchMap","touchlineMap","frontageMap","signMap","pitchMap","flagCloth"].includes(n);return td(e,i,Math.min(t,["signMap","pitchMap"].includes(n)?16:12))}async function yl(n,e=16,t=bh()){let i=0,s={},r=["fieldLight","pitchMap","signMap","panelMap","skyDay","turf","leafMap","terrain"],a=[...new Set([...r,...Object.keys(_h)])];return await Promise.all(a.map(async l=>{s[l]=await Vd(l,yh(l,t,!1),e),n(++i/a.length)})),s}async function Gd(n,e){let t=++n.materialPass,i=n.renderer.capabilities.getMaxAnisotropy(),s=Object.keys(_h).filter(a=>(a==="fieldLight"?n.solar.src:n.maps[a].value).name!==yh(a,n.compact,e));n.enhanced=!1,n.enhancing=e;async function r(){for(;s.length&&t===n.materialPass;){let a=s.shift(),l=await Vd(a,yh(a,n.compact,e),i);if(t!==n.materialPass){l.dispose();return}let h=a==="fieldLight"?n.solar.src:n.maps[a].value;a==="fieldLight"&&(n.solar.src=l,n.solar.kernel.uniforms.source.value=l,n.solar.last=null),(a!=="fieldLight"||!n.solar.last)&&(n.maps[a].value=l),h.dispose();let o=n.boards;n.uniforms.activeStencil.value===h&&(n.uniforms.activeStencil.value=l),o.panel.value===h&&(o.panel.value=l),o.steps.value===h&&(o.steps.value=l)}}try{await Promise.all(Array.from({length:n.compact?2:3},r)),t===n.materialPass&&(n.enhanced=e,n.wall.key="",n.local.invalidate(),n.solar.update(!1))}finally{t===n.materialPass&&(n.enhancing=!1,n.draw())}}var xy=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,yy=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,_y=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,$M=new Wt,by=[[53,139,222],[255,255,252],[29,53,78],[42,129,198]];var KM=Math.PI*2;function wy(n){let e=new Float32Array(n.chairs*16),t=new Float32Array(n.chairs*3);for(let i of n.locations){let s=i.index,r=s*16,a=Math.cos(i.a),l=Math.sin(i.a);e[r]=a,e[r+2]=-l,e[r+5]=1,e[r+8]=l,e[r+10]=a,e[r+12]=i.x,e[r+13]=i.y,e[r+14]=i.z,e[r+15]=1;let h=(1+.046*Math.sin(s*43.54)+.017*Math.sin(s*5412.73)+.031*Math.cos(i.id*2.181))/255,o=by[i.flags&3];for(let c=0;c<3;c++)t[s*3+c]=o[c]*h}return{mat:e,colors:t}}var wh=class{constructor(e){this.world=e,this.nodes=[],this.last=new G(500,500,500);let t=e.data;this.cache=wy(t),this.populations=[[],[],[],[],[],[],[]],this.heading=new G(0,0,1),this.focus=0,this.width=0,this.cutDetail=new Uint8Array(t.chairs),this.scores=new Float32Array(t.chairs),this.candidates=[],this.unfold=new Map,this.chosen=-1,this.needsPose=!1,this.hinge=new je,this.turn=new je,this.anchor=new je;for(let{group:i,material:s,geometry:r}of t.geos)if(i.startsWith("Seat_L")){let a=+i.slice(-1),l=i.includes("Sky"),h=i.includes("Club")||l,o=h?1640:[4100,27e3,t.chairs][a],c=new Si(r,e.paint(s),o);if(c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(li),t.instanceLight&&c.geometry.setAttribute("irradiance",new Tt(new Uint8Array(o*4),4,!0).setUsage(li)),t.instanceLights&&c.geometry.setAttribute("spotsLight",new Tt(new Uint8Array(o*4),4,!0).setUsage(li)),s==="shell"&&t.backLight&&c.geometry.setAttribute("reverseLight",new Tt(new Uint8Array(o*4),4,!0).setUsage(li)),s==="shell"&&(c.instanceColor=new Tt(new Float32Array(o*3),3).setUsage(li)),s==="number"){let f=r.attributes.uv,u=t.print.s18;for(let g=0;g<f.count;g++)f.setXY(g,(f.getX(g)-u[0])/u[2]>.5?1:0,(f.getY(g)-(1-u[1]-u[3]))/u[3]>.5?1:0);c.geometry.setAttribute("labelRect",new Tt(new Float32Array(o*4),4))}c.userData.pan=i.includes("Pan"),c.userData.club=h,c.userData.skySeat=l,c.userData.lvl=a,c.userData.skipShadow=!0,c.name=i+" "+s,e.scene.add(c),this.nodes.push(c)}}pose(e=-1,t=.016,i=!1){let s=this.chosen;this.chosen=e,e>=0&&!this.unfold.has(e)&&this.unfold.set(e,0),this.needsPose=!1;for(let[r,a]of this.unfold){let l=e===r?i?1:Math.min(1,a+t*1.89):i?0:Math.max(0,a-t*2.27);this.needsPose||(this.needsPose=l>0&&l<1),(a!==l||s!==e)&&this.applyOne(r,l),!l&&e!==r?this.unfold.delete(r):this.unfold.set(r,l)}}applyOne(e,t){let i=this.turn.makeRotationX(1.415*(t*t*(3-2*t)));this.hinge.makeTranslation(0,.359,0).multiply(i),this.hinge.multiply(this.anchor.makeTranslation(0,-.359,0)),this.anchor.fromArray(this.cache.mat,e*16).multiply(this.hinge);for(let s of this.nodes){if(!s.userData.pan||!s.count||!s.lookup)continue;let r=s.lookup.indexOf(e);r<0||(s.setMatrixAt(r,this.anchor),s.instanceMatrix.addUpdateRange(r*16,16),s.instanceMatrix.needsUpdate=!0)}}setView(e,t=!1){let{data:i,compact:s,quality:r,camera:a,renderer:l}=this.world,h=r==="high",o=r==="low"||s&&!h,c=l.domElement,f=c.width,u=c.height,g=a.projectionMatrix.elements[5],y=.5*u*g,b=a.matrixWorld.elements,d=-b[8],m=-b[9],_=-b[10],M=this.heading,x=g>3.35,S=M.x*d+M.y*m+M.z*_,w=this.last.distanceToSquared(e);if(!t&&f===this.width&&w<(x?.126:.619)&&Math.abs(y-this.focus)<.057*y&&S>1-Math.min(.046,(x?.0036:.029)/(g*g)))return;this.last.copy(e),this.heading.set(d,m,_),this.focus=y,this.width=f;let p=this.populations;p.forEach(j=>j.length=0);let v=Math.min(184,Math.max(h?11.5:o?4.3:7.2,y/(h?66:o?148:95)*(1+Math.min(.72,Math.max(0,g-4)*.061)))),T=Math.min(265,Math.max(h?62:o?18:36,y/(h?13.7:o?38.7:21.7))),E=1.36/g,I=E*a.aspect,P=this.candidates,L=this.scores,N=this.cutDetail;P.length=0;for(let j of i.locations){let F=j.index,J=j.flags&3;if(j.flags&8)continue;let oe=j.x-e.x,me=j.y+.57-e.y,Ie=j.z-e.z,ee=oe*oe+me*me+Ie*Ie,k=d*oe+m*me+_*Ie,X=Math.abs(b[0]*oe+b[1]*me+b[2]*Ie),O=Math.abs(b[4]*oe+b[5]*me+b[6]*Ie),z=k>-.75&&X<k*I+1.14&&O<k*E+1.18,K=z||ee<13.21||this.chosen===F,le=z?Math.max(.46,k*.62+Math.sqrt(ee)*.38):Math.sqrt(ee),re=(J>1?1.38:1)*v*(N[F]===2?1.135:1);if(K&&(le<re||this.chosen===F)){let pe=Math.max(.1,k/g),Ne=pe*a.aspect,De=Math.max(0,X-Ne-.26,O-pe-.376),Le=Math.max(X/(.32+Ne),O/(.35+pe)),$e=x?Math.min(1.68,.96+Le*.12)+Math.min(1.8,De*.96):1;L[F]=this.chosen===F?-1:le*$e+(De>0&&x?192:0)+(z?0:23),P.push(F)}else p[1].length<26988&&(ee<395||z&&le<T*(N[F]===1?1.134:1))?(p[J>1?3+J:1].push(F),N[F]=1):(p[2].push(F),N[F]=0)}let B=h?1184:o?x?309:226:x?684:427;P.length>B&&P.sort((j,F)=>L[j]-L[F]);for(let j=0;j<P.length;j++){let F=P[j],J=i.locations[F].flags&3;j<B?(p[J>1?1+J:0].push(F),N[F]=2):p[1].length<26988?(p[J>1?3+J:1].push(F),N[F]=1):(p[2].push(F),N[F]=0)}let{mat:q,colors:W}=this.cache;for(let j of this.nodes){let F=p[j.userData.club?(j.userData.skySeat?4:3)+2*j.userData.lvl:j.userData.lvl],J=F.length;if(j.lookup=F,j.count=J,j.visible=J>0,!J)continue;let oe=j.geometry.getAttribute("irradiance"),me=j.geometry.getAttribute("reverseLight"),Ie=j.geometry.getAttribute("spotsLight"),ee=j.instanceMatrix.array,k=j.instanceColor?.array,X=j.geometry.getAttribute("labelRect");for(let O=0;O<J;O++){let z=F[O],K=z*16;for(let le=0;le<16;le++)ee[O*16+le]=q[K+le];if(oe){let le=i.instanceLight;oe.array[O*4]=le[z*4],oe.array[O*4+1]=le[z*4+1],oe.array[O*4+2]=le[z*4+2],oe.array[O*4+3]=le[z*4+3]}if(me){let le=i.backLight;for(let re=0;re<4;re++)me.array[4*O+re]=le[4*z+re]}if(Ie){let le=i.instanceLights;for(let re=0;re<4;re++)Ie.array[4*O+re]=le[4*z+re]}if(k&&(k[O*3]=W[z*3],k[O*3+1]=W[z*3+1],k[O*3+2]=W[z*3+2]),X){let[le,re,pe,Ne]=i.print["s"+i.locations[z].no];X.setXYZW(O,le,1-re-Ne,pe,Ne)}}for(let O of[j.instanceMatrix,j.instanceColor,X,oe,me,Ie])O&&(O.clearUpdateRanges(),O.addUpdateRange(0,J*O.itemSize),O.needsUpdate=!0)}for(let[j,F]of this.unfold)this.applyOne(j,F)}};async function Hd(n,e,t,i){let s=bh(),r=new Ho({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.setClearColor(8106973);let a=r.capabilities.getMaxAnisotropy(),l={};i??(i=await yl(d=>t(.65+.24*d),a,s));for(let[d,m]of Object.entries(i))m.anisotropy=Math.min(a,m.anisotropy),l[d]=ue(m);let h=new si,o=new Xt(56,1,.044,1800),c=new fi(-180,180,184,-184,4,622),f={...l,...Td(),clarity:ue(0),hdr:ue(0),exposure:ue(0),historical:ue(0),activeStencil:ue(l.touchlineMap.value),damp:ue(0),sprinkling:ue(0),emitters:ue(Array.from({length:8},()=>new qe(300,300))),boardLight:ue(new G),hasFlood:ue(+!!e.flood),dawn:ue(0),diffuseSky:ue(0),breaks:ue(0),skyClock:ue(0),dusk:ue(0),night:ue(0),sun:ue(new G(-.58,1,.23).normalize()),clockTime:ue(0),shadeColor:ue(new G(1,1,1)),closedRoof:ue(1),detailLevel:ue(1),depthSun:ue(null),sunMatrix:ue(new je),sunSize:ue(2048)},u={materialPass:0,enhancing:!1,enhanced:!1,renderer:r,scene:h,camera:o,canvas:n,data:e,maps:l,uniforms:f,compact:s,quality:"auto",timeOfDay:"day",paint:Md(f,l),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:s?1.28:1.7,rendered:0};h.add(Sd(f)),u.boards=new cl(u),u.perimeterLight=new il(u,vh),u.movingSky=!matchMedia("(prefers-reduced-motion: reduce)").matches,u.skyLast=0,u.solar=new al(u),u.observation=null,u.scrubbing=!1,u.wall=new ol(u),u.nets=[],u.grass=new ml(u),u.water=new vl(u),u.lens=new fl(u);for(let{group:d,material:m,geometry:_}of e.geos){if(m==="paint"||d.startsWith("Cabinet \u2022")||d.startsWith("Seat_L")||d.startsWith("Tree_L")||d.startsWith("Rotor \u2022"))continue;let M=new ct(_,d==="Medlock \u2022 terminal LED"&&m==="led"?u.boards.medlock():m==="score"?u.wall.material:gh.includes(m)?u.boards.material(m):u.paint(m));if(M.name=d+" / "+m,M.userData.group=d,M.userData.style=m,M.renderOrder=m==="glass"?2:m==="poly"?4:0,xy.test(d)&&u.masts.push(M),yy.test(d)&&u.ext.push(M),_y.test(d)&&["base","concrete"].includes(m)&&u.nav.push(M),M.userData.skipShadow=["glass","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","graphic","domprint","terrain"].includes(m),h.add(M),u.static.push(M),d.startsWith("UEFA \u2022")||d.startsWith("Club \u2022")||d.startsWith("Sideline \u2022")){let x=d.startsWith("UEFA \u2022"),S=d==="UEFA \u2022 centre panels"||d==="UEFA \u2022 corner return"||!x&&d!=="Club \u2022 centre fascia"&&!d.startsWith("Sideline \u2022");M.userData.event=!0,M.visible=!x,u.boards.panels.push([M,x,S])}if((d.startsWith("September \u2022")||d.startsWith("Warm up \u2022"))&&(M.userData.event=!0,M.visible=!1,u.boards.props.push([M,d.startsWith("Warm up \u2022")])),d.startsWith("Net \u2022 ")){let x=M.clone();x.rotation.y=Math.PI,h.add(x),u.static.push(x),u.nets.push({obj:M,twin:x,detail:d.endsWith("match")})}}u.cases=new xl(u),u.woodland=new dl(u),u.local=new ll(u),u.seating=new wh(u),u.seating.setView(e.spots.home.eye,!0);let g=new Ti({side:st});g.colorWrite=!1;let y=new je,b;return u.formShadows=function(){u.local.invalidate();let d=u.quality,m=u.scrubbing?Math.min(2048,s?1024:2048):d==="low"?1536:s&&d!=="high"?2048:d==="high"?Math.min(r.capabilities.maxTextureSize,6144):4096;(!b||b.width!==m)&&(b&&(b.depthTexture.dispose(),b.dispose()),b=new gt(m,m,{minFilter:Je,magFilter:Je,depthBuffer:!0}),b.depthTexture=new kt(m,m,It),b.depthTexture.minFilter=Je,b.depthTexture.magFilter=Je),c.position.copy(f.sun.value).multiplyScalar(313),c.position.y+=8,c.lookAt(0,8,0),c.updateMatrixWorld(!0),f.sunMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),f.sunSize.value=m,h.overrideMaterial=g;let _=h.children.map(M=>M.visible);for(let M of h.children)M.visible=!!M.userData.group&&(!M.userData.event||M.visible)&&!M.userData.skipShadow&&(!u.masts.includes(M)||u.roof);r.setRenderTarget(b),r.clear(),r.render(h,c),u.woodland.drawShadows(c),h.children.forEach((M,x)=>M.visible=_[x]),r.setRenderTarget(null),h.overrideMaterial=null,f.depthSun.value=b.depthTexture,u.solar.update(u.scrubbing)},u.setObservation=function(d,m,_=!1){let M=Zr(d,m);return u.observation=M,u.scrubbing=_,u.timeOfDay="solar",f.sun.value.fromArray(M.sun),f.dusk.value=M.dusk,f.dawn.value=M.dawn,f.night.value=M.night,f.diffuseSky.value=0,f.breaks.value=0,u.skyLast=0,u.formShadows(),M},u.setTime=function(d){u.solar.last&&u.solar.reset(),u.observation=null,u.scrubbing=!1,u.timeOfDay=d,u.local.invalidate(),f.dawn.value=+(d==="dawn"),f.night.value=+(d==="night"),f.dusk.value=+(d==="gold"||d==="dawn"),f.diffuseSky.value=d==="breaks"?.723:+(d==="cloud"),f.breaks.value=+(d==="breaks"),u.skyLast=0,f.sun.value.set(...d==="breaks"?Zr("2026-09-20",705).sun:d==="gold"?[-.992,.532,-.135]:d==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize(),(d!=="night"||!b)&&u.formShadows()},u.setRoof=function(d){u.roof=d,f.closedRoof.value=+d,u.masts.forEach(m=>m.visible=d),u.formShadows()},u.size=function(){let d=n.clientWidth,m=n.clientHeight,_={auto:u.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[u.quality],M=Math.max(.65,Math.min(_,Math.sqrt((u.quality==="high"?95e5:u.compact?195e4:46e5)/(d*m))));o.aspect=d/m,o.updateProjectionMatrix(),r.setPixelRatio(M),r.setSize(d,m,!1)},u.draw=function(){let d=o.userData.newsLens&&u.lens.active&&u.quality!=="low"&&(!u.compact||u.quality==="high"),m=d?(1+o.aspect**2)*Math.tan(o.fov*Math.PI/360)**2:0,_=d?Math.min(o.userData.newsLens,.056/Math.max(.01,m)):0,M=1;if(_>0)for(let I=0;I<5;I++)M=1-_*m/(M*M);o.userData.radial=_,o.zoom!==M&&(o.zoom=M,o.updateProjectionMatrix());let x=o.position;f.clarity.value=(1-f.diffuseSky.value)*(1-f.dusk.value)*(1-f.night.value)*(u.boards.coventry?1:u.observation?.61:.39);let w=x.y<.24&&x.y>.064&&o.fov<47&&o.matrixWorld.elements[9]<-.04?.172:x.y<.24?.019:Math.abs(x.x)<33&&Math.abs(x.z)<50||x.y>15&&o.fov<44?.325:x.y>81?.53:.129;o.near!==w&&(o.near=w,o.updateProjectionMatrix());let p=x.y<32&&Math.abs(x.x)<75&&Math.abs(x.z)<100;u.ext.forEach(I=>I.visible=!p||I.userData.group==="Cladding");let v=Math.tan(o.fov*Math.PI/360),T=u.quality==="high"?18:s?8.4:12.5,E=I=>Math.hypot(Math.max(0,Math.abs(x.x)-3.75),x.y-1.26,x.z-I)*v<T;for(let{obj:I,twin:P,detail:L}of u.nets)I.visible=L===E(53.69),P.visible=L===E(-53.69);u.woodland.setView(x,!p),o.updateMatrixWorld(),u.cases.draw(o),u.seating.setView(x),u.perimeterLight.update(),u.grass.update(o),u.water.update(),u.local.update(x),u.wall.update(),u.lens.draw(),u.rendered++},u.setQuality=async function(d){u.quality=d,u.size(),u.formShadows(),u.seating.setView(o.position,!0),u.draw(),(d==="high"&&!u.enhanced||d!=="high"&&(u.enhanced||u.enhancing))&&await Gd(u,d==="high")},u.size(),u.setTime("day"),t(.94),u}_e();function My(n,e=!1,t=!1){let i=["#6ea5c7","#6090b5","#49759a","#5481a8","#507ba2"],s=([c,f])=>[c,-f];function r([c,f]){return[c.toFixed(2),f.toFixed(2)].join(",")}function a(c,f){return c.map(u=>u*f)}let l="";for(let c of this.blocks){let f=c.edge.map(s),u=c.layer===0?[.83,.83]:c.layer===1?[.972,.954]:c.layer===2?[.997,1.007]:[1.023,1.085],g=f.map((b,d)=>a(b,u[+(d>=2)])),y=n===c.id;if(l+='<polygon data-block="'+c.id+'" points="'+g.map(r).join(" ")+'" fill="'+(y?"#ffda76":e?"#e0f1fb":i[c.layer])+'" stroke="'+(e?"#30455b":"#0c253b")+'" stroke-width="'+(e?1.7:1.13)+'"><title>'+Wr[c.zone]+" \xB7 "+Ln(c.id)+" \u533A</title></polygon>",!e){let[b,d]=g.reduce(([_,M],x)=>[_+x[0]*.25,M+x[1]*.25],[0,0]);if(c.layer===1&&c.zone%2===1)continue;let m=+c.layer==1?4.02:4.65;l+='<text x="'+b+'" y="'+(d+m*.345)+'" fill="'+(y?"#122438":"#0a2034")+'" text-anchor="middle" font-size="'+m+'" font-weight="700">'+Ln(c.id)+"</text>"}}let h="";if(n&&this.parts.has(n)){let c=this.parts.get(n).edge.map(s),[f,u]=c.reduce(([g,y],b)=>[g+b[0]*.25,y+b[1]*.25],[0,0]);e&&(h='<circle r="13" cx="'+f+'" cy="'+u+'" fill="#ffdc6c" stroke="#07182f" stroke-width="4"/>')}let o=e?'transform="rotate(90)"':"";return'<svg role="img" aria-label="\u4E3B\u573A\u5206\u533A\u5E73\u9762\u56FE" viewBox="'+(e?"-140 -105 280 210":"-136 -146 272 292")+'" xmlns="http://www.w3.org/2000/svg" style="font-family:Num,sans-serif"><g '+o+">"+l+'<rect x="-31" y="-47" width="62" height="94" rx="2" fill="#51826b" stroke="#e1efe9" stroke-width="1.5"/><g fill="none" stroke="#e1efe9" stroke-width="1.16"><path d="M-31 0H31M-18 -47V-32H18V-47M-18 47V32H18V47M-7 -47V-42H7V-47M-7 47V42H7V47"/><circle r="8.4"/></g>'+h+"</g>"+(e?"":'<g font-size="8" fill="#d8ecfc" font-family="system-ui,sans-serif" text-anchor="middle"><text y="-135">\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u5317</text><text y="141">\u5357\u770B\u53F0</text><text transform="translate(-117 0) rotate(-90)">\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u897F</text><text transform="translate(117 0) rotate(90)">\u4E1C\u770B\u53F0</text></g>')+"</svg>"}function Mh(n){return My.bind(n)}var bl=n=>n.flags&8?"\u8F6E\u6905\u4F4D":n.flags&16?"\u966A\u540C\u5EA7":"\u5EA7",_l=(n,e,t)=>Math.max(e,Math.min(t,n));function Sy(n,e){let t=[...n.rows.values()],i=t.flat(),s=i[Math.floor(i.length/2)].a,r=Math.cos(s),a=Math.sin(s),l=d=>(d.z*a-d.x*r)/.509,h=i.map(l),o=Math.min(...h),f=Math.max(...h)-o+5,u=t.length+4,g=1/Math.max(1,Math.round(t.length/10)),y=d=>l(d)-o+2.5,b="";for(let d=0;d<t.length;d++){let m=t[d],_=3+d,M=m[0].row;(Number.isInteger(d*g)||e.row===M)&&(b+='<text x="1.1" y="'+(_+.3)+'" text-anchor="middle" fill="'+(e.row===M?"#ffd970":"#a3c6db")+'" font-size="1">'+M+"</text>");for(let x of m){let S=y(x).toFixed(2),w=x===e,p=!!(x.flags&8);w&&(b+='<circle id="seatDot" fill="none" stroke="#ffe598" stroke-width=".14" cx="'+S+'" cy="'+_+'" r=".61"/>');let v=w?"#ffd35c":p?"#41efcb":x.flags&16?"#ffe3ac":(x.flags&3)==1?"#deeffe":"#7db7de";b+='<circle data-place="'+x.index+'" cx="'+S+'" cy="'+_+'" r="'+(p||w?.435:.372)+'" fill="'+v+'"><title>'+M+" \u6392 \xB7 "+x.no+" "+bl(x)+"</title></circle>"}}return'<svg viewBox="0 0 '+f+" "+u+'" role="img" aria-label="\u6309\u5B9E\u9645\u4F4D\u7F6E\u6392\u5217\u7684\u533A\u5185\u5EA7\u4F4D" style="font-family:Num,sans-serif"><text x="'+f/2+'" y="1.4" text-anchor="middle" fill="#cedfea" font-size="1.17" font-family="system-ui">\u2191\u3000\u7403 \u573A\u3000\u2191</text>'+b+"</svg>"}function Ty(n,e){let[t,i,s]=n.wheelchair,a=n.rows.get(t).filter(l=>l.flags&24).map(l=>'<button class="'+(e===l?"active":"")+'" data-bay="'+l.no+'" aria-pressed="'+(e===l)+'" aria-label="'+l.no+" \u53F7"+bl(l)+'">'+(l.flags&8?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="4" r="2"/><path d="M9 7L10 13H17L20 20H22M10 10H15M6 10A6 6 0 1 0 15 16"/></svg>':"")+l.no+"</button>").join("");return'<div class="bayMap"><div class="bayHead"><span>\u8F6E\u6905\u4F4D\u4E0E\u76F8\u90BB\u966A\u540C\u5EA7</span><span>'+s+' \u7EC4</span></div><div class="bayGrid">'+a+'</div><div class="bayQuick"><span>\u5317\u770B\u53F0\u65B0\u589E\u5E73\u53F0</span>'+[233,240].map(l=>'<button data-bsection="'+l+'" class="'+(n.id===l?"active":"")+'">'+l+" \u533A</button>").join("")+"</div></div>"}function Ay(n,e,t){let i=e.querySelector("#mapPlan");if(!i)return;let s=i.querySelector("svg"),r=s.viewBox.baseVal,a={x:r.x,y:r.y,w:r.width,h:r.height},l=n.viewport||{x:r.x+r.width/2,y:r.y+r.height/2,z:1};n.viewport=l;function h(){let b=a.w/l.z,d=a.h/l.z;l.x=_l(l.x,a.x+b/2,a.x+a.w-b/2),l.y=_l(l.y,a.y+d/2,a.y+a.h-d/2),s.setAttribute("viewBox",[l.x-b/2,l.y-d/2,b,d].join(" ")),i.classList.toggle("zoomed",l.z>1)}h();let o=(b,d)=>new DOMPoint(b,d).matrixTransform(s.getScreenCTM().inverse()),c=(b,d=l)=>{let m=_l(l.z*b,1,n.mode===1?8:4.8),_=1-l.z/m;l.x+=(d.x-l.x)*_,l.y+=(d.y-l.y)*_,l.z=m,h()};i.querySelector('[data-zoom="1"]').onclick=()=>{let d=s.querySelector(n.mode===1?"#seatDot":'[data-block="'+n.id+'"]')?.getBBox();c(1.76,d&&l.z===1?{x:d.x+d.width/2,y:d.y+d.height/2}:l)},i.querySelector('[data-zoom="-1"]').onclick=()=>c(1/1.76),s.addEventListener("wheel",b=>{b.preventDefault(),c(Math.exp(_l(-b.deltaY*.003,-.53,.53)),o(b.clientX,b.clientY))},{passive:!1});let f,u=!1,g=new Map;function y(){let[b,d]=g.values();return{x:(b.x+d.x)/2,y:(b.y+d.y)/2,d:Math.max(1,Math.hypot(b.x-d.x,b.y-d.y))}}s.onpointerdown=b=>{b.button===0&&(s.setPointerCapture(b.pointerId),f={x:b.clientX,y:b.clientY,target:b.target},u=g.size>0,g.set(b.pointerId,f))},s.onpointermove=b=>{let d=g.get(b.pointerId);if(!d||!u&&Math.hypot(f.x-b.clientX,f.y-b.clientY)<4)return;u=!0;let m=g.size===2?y():d,_={x:b.clientX,y:b.clientY};g.set(b.pointerId,_);let M=g.size===2?y():_,x=o(m.x,m.y),S=o(M.x,M.y);M.d&&c(M.d/m.d,x),l.x+=x.x-S.x,l.y+=x.y-S.y,h()},s.onpointercancel=b=>{u=!0,g.delete(b.pointerId)},s.onpointerup=b=>{if(!g.delete(b.pointerId)||u||g.size)return;let d=f.target.closest("[data-block]");if(d){n.setBlock(+d.dataset.block),n.mode=1,t();return}if(n.mode===1){let m=o(b.clientX,b.clientY),_,M=.71;for(let x of s.querySelectorAll("[data-place]")){let S=(x.cx.baseVal.value-m.x)**2+(x.cy.baseVal.value-m.y)**2;S<M&&(_=x,M=S)}if(_){let x=n.data.locations[+_.dataset.place];n.row=x.row,n.place=x.no,t()}}}}var wl=class{constructor(e,t){this.data=e,this.show=Mh(e),this.onSelect=t,this.id=126,this.row=4,this.place=12,this.mode=0}setBlock(e){this.id=e,this.row=-1,this.place=-1,this.viewport=null}draw(e){e&&(this.id=e.id,this.row=e.row,this.place=e.no,this.viewport=null,this.mode===2&&!(e.flags&24)&&(this.mode=1));let t=this.mode===2;t&&!this.data.parts.get(this.id).wheelchair&&this.setBlock(233);let i=this.data.parts.get(this.id),s=t?[i.wheelchair[0]]:[...i.rows.keys()];s.includes(this.row)||(this.row=s[Math.floor(s.length*.5)]);let r=i.rows.get(this.row).filter(y=>!t||y.flags&24),a=this.selected=r.find(y=>y.no===this.place)||r[t?0:Math.floor(r.length*.5)];this.place=a.no;let l=document.getElementById("panelBody"),h=(y,b,d,m,_=!1)=>"<label>"+y+'<select id="'+b+'">'+d.map(M=>'<option value="'+M+'" '+(M===m?"selected":"")+">"+(_?Ln(M):M)+"</option>").join("")+"</select></label>",o='<div class="switcher mapMode">'+["\u5168\u573A\u5206\u533A","\u533A\u5185\u9009\u5EA7","\u65E0\u969C\u788D"].map((y,b)=>'<button class="'+(this.mode===b?"active":"")+'" data-mmode="'+b+'" aria-pressed="'+(this.mode===b)+'">'+y+"</button>").join("")+"</div>",c=t?Ty(i,a):'<div id="mapPlan">'+(this.mode===1?Sy(i,a):this.show(i.id))+'<div class="mapMagnify"><button data-zoom="1" aria-label="\u653E\u5927\u5EA7\u4F4D\u56FE">+</button><button data-zoom="-1" aria-label="\u7F29\u5C0F\u5EA7\u4F4D\u56FE">\u2212</button></div></div>',f=[...this.data.parts.keys()].filter(y=>!t||this.data.parts.get(y).wheelchair).sort((y,b)=>y-b),u=t?"\u5E73\u53F0\u4F4D\u7F6E\u53CA\u6392\u5EA7\u53F7\u4E3A\u6A21\u62DF\u503C\uFF0C\u4E0D\u80FD\u7528\u4E8E\u8D2D\u7968\u6216\u73B0\u573A\u5BFC\u822A\u3002":(this.mode===0?"\u70B9\u9009\u5206\u533A\u67E5\u770B\u6BCF\u4E2A\u5EA7\u4F4D\u3002":"\u70B9\u9009\u5EA7\u4F4D\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002")+"\u6392\u5EA7\u53F7\u4E3A\u6A21\u578B\u7F16\u53F7\u3002",g=l.scrollTop;l.innerHTML=o+c+'<div class="standhead"><strong>'+Wr[i.zone]+"</strong><span>"+Ko[i.layer]+" \xB7 "+Ln(i.id)+' \u533A</span></div><div class="fields">'+h("\u533A\u57DF","chooseBlock",f,i.id,!0)+h("\u6392","chooseRow",s,this.row)+h(a.flags&24?bl(a):"\u5EA7","choosePlace",r.map(y=>y.no),this.place)+'</div><button class="primary" id="enterSeat">'+(a.flags&24?"\u4ECE\u8FD9\u4E2A"+bl(a)+"\u770B\u7403":"\u4ECE\u8FD9\u4E2A\u5EA7\u4F4D\u770B\u7403")+'</button><p class="small">'+u+"</p>",l.scrollTop=g,Ay(this,l,()=>this.draw());for(let y of l.querySelectorAll("[data-mmode],[data-bay],[data-bsection]"))y.onclick=()=>{let{mmode:b,bay:d,bsection:m}=y.dataset;b!==void 0?(this.viewport=null,this.mode=+b,this.mode===2&&!(a.flags&24)&&(this.row=-1,this.place=-1)):d?this.place=+d:this.setBlock(+m),this.draw(),y.matches(":focus-visible")&&l.querySelector(".mapMode .active")?.focus({preventScroll:!0})};for(let[y,b]of[["chooseBlock","id"],["chooseRow","row"],["choosePlace","place"]]){let d=l.querySelector("#"+y);d.onchange=()=>{b==="id"?this.setBlock(+d.value):(this[b]=+d.value,this.viewport=null),this.draw(),l.querySelector("#"+y).focus({preventScroll:!0})}}l.querySelector("#enterSeat").onclick=()=>this.onSelect(this.selected)}};_e();var Wd=Ai.lerp,Ey=[["\u5C4B\u9876\u5F27\u7EBF","aerial",11,[-218,-185,138],[-98,-269,169],[0,2,15],[0,9,11],43,47],["\u87BA\u65CB\u5761\u9053","spiral",8,[135,-49,9.6],[134,-19,10.3],[102,-25,13.3],[88,-18,30],63,57],["\u7403\u5458\u901A\u9053","walkout",11,[-54.4,.05,1.63],[-38.3,.03,1.6],[-37,-.08,1.47],[-9,.02,4.18],61,67],["\u4E2D\u7EBF\u8349\u53F6","grass",8,[1.28,-.261,.061],[1.69,-.228,.078],[2.52,1.71,.172],[2.84,2.22,.254],46,55],["\u7403\u95E8\u540E\u65B9","goal",9,[-8.9,-54.5,1.1],[-4.8,-54.08,1.51],[-3.51,-49,1.53],[1.02,-44,3.41],58,64],["\u5357\u770B\u53F0","southdeck",9,[-4.1,-92.9,16.76],[-4.1,-92.9,16.76],[38,17,9.22],[-31,18,8.56],51,48],["\u573A\u8FB9\u53CC\u6392\u5C4F","ledGlow",7,[37.241,15.853,.319],[37.059,14.801,.253],[40.092,11.12,.368],[40.06,9.2,.382],34.7,32.6],["\u7403\u573A\u4E2D\u5FC3","pitch",12,[2.41,-5.2,1.49],[-7.3,7.8,1.7],[37,-30,6.32],[29,27,12.88],66,60],["\u9876\u68DA\u6841\u67B6","cables",9,[54.7,-62.2,56],[61,-24.6,49.3],[14,-4.5,21.28],[31,8.34,19.6],58,61],["\u5305\u53A2\u6A61\u6728\u5427\u53F0","suite",7,[-2.803,130.721,39.619],[-2.843,127.836,39.59],[-2.778,126.511,39.364],[-2.057,125.274,39.297],58,58],["\u63A8\u62C9\u95E8\u5916","boxDoor",6,[-2.102,126.477,39.656],[-2.211,124.786,39.697],[-3.043,68.41,30.294],[-1.667,21,5.01],61,44],["\u5317\u770B\u53F0\u5168\u666F","northbox",9,[-1.55,117,36.82],[1.49,117,36.82],[-3.1,-13,2.91],[2.91,3.64,1.32],47,38],["\u4E1C\u770B\u53F0","home",9,[-68,0,17.82],[-68,0,17.82],[0,0,11.3],[.01,0,6.7],43,59]],Ml=class{constructor(e,t){this.nav=e,this.onChange=t,this.shots=Ey,this.index=0,this.elapsed=0}start(){let e=this.nav;e.stop(),this.index=0,this.elapsed=0,e.w.roof||e.w.setRoof(!0),e.held=!1,e.seat=null,e.tour=!0,e.standing=!1,this.show(0)}show(e){this.index=(e+this.shots.length)%this.shots.length,this.elapsed=0;let t=this.nav,[i,s]=this.shots[this.index];t.mode="view",t.id=s,t.seat=null,t.tween=null,this.shot(),this.onChange(this.index,i),t.change(),t.draw()}shot(){let e=this.nav,[t,i,s,r,a,l,h,o,c]=this.shots[this.index],f=Math.min(1,this.elapsed/s),u=.31*f*f*(3-2*f)+.69*f,g=jt(r).lerp(jt(a),u),y=jt(l).lerp(jt(h),u),b=e.camera.aspect,d=b<1?Math.min(1.68,1/b):1;if(i==="aerial"){let _=Math.atan2(r[0],-r[1]),M=Math.atan2(a[0],-a[1]),x=Wd(_,M,u),S=284*Math.max(1,1.01/b);g.x=Math.sin(x)*S,g.z=Math.cos(x)*S,g.y+=(S-284)*.49}let m=Wd(o,c,u);if(i!=="aerial"&&(m=360/Math.PI*Math.atan(Math.tan(m*Math.PI/360)*d)),e.apply(e.aim({eye:g,target:y,fov:m})),!e.reduced){let _=1-Math.min(1,(s-this.elapsed)/.38)+(1-Math.min(1,this.elapsed/.38));document.getElementById("flash").style.opacity=this.index===0&&this.elapsed<.5?0:Math.min(1,_)}}update(e){!this.nav.tour||this.nav.held||(this.elapsed+=e,this.elapsed>=this.shots[this.index][2]?this.show(this.index+1):this.shot())}stop(e=!0){let t=this.nav;t.tour=!1,t.held=!1,document.getElementById("flash").style.opacity=0,e?t.go(t.id):(t.change(),t.draw())}};var ze=n=>document.getElementById(n),Cy=n=>document.querySelector(n),Sh=n=>[...document.querySelectorAll(n)],Ri=Ai.clamp,Gt=(n,e=2600)=>{ze("notice").textContent=n,ze("notice").classList.add("on"),clearTimeout(Gt.timer),Gt.timer=setTimeout(()=>ze("notice").classList.remove("on"),e)},jr=n=>{ze("loadbar").style.transform="scaleX("+Math.max(.03,n)+")",ze("loadText").textContent=n<.39?"\u6B63\u5728\u8F7D\u5165\u7403\u573A":n<.64?"\u6B63\u5728\u642D\u5EFA\u770B\u53F0":n<.91?"\u6B63\u5728\u94FA\u8BBE\u8349\u76AE\u548C\u6750\u8D28":"\u6B63\u5728\u70B9\u4EAE\u7403\u573A"},rn=()=>{ze("seatHover").hidden=!0,ze("screen").classList.remove("seat")},qd=async n=>{try{return await navigator.clipboard.writeText(n),!0}catch{let e=document.createElement("textarea");e.value=n,e.style.cssText="position:fixed;left:-10000px;opacity:.01",document.body.append(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return e.remove(),t}},Sl=n=>Ln(n.id)+" \u533A \xB7 "+n.row+" \u6392 \xB7 "+n.no+(n.flags&8?" \u53F7\u8F6E\u6905\u4F4D":n.flags&16?" \u53F7\u966A\u540C\u5EA7":" \u5EA7"),as=()=>ze("tips").classList.add("faded"),Vi=(n,e,t)=>'<button data-act="'+n+'">'+(t?nn(t):"")+e+"</button>",Zd=zi?"Etihad%20360.html":"./360/",Ry='<p>\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002\u6307\u5411\u60F3\u770B\u7684\u4F4D\u7F6E\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u7528\u53CC\u6307\u634F\u5408\u3001\u5F20\u5F00\u653E\u5927\u7F29\u5C0F\u3002\u70B9\u4E00\u628A\u5EA7\u6905\u5C31\u80FD\u5165\u5EA7\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5F00\u300C\u9009\u5EA7\u300D\u4ECE\u5206\u533A\u56FE\u8FDB\u5165\u3002</p><p>\u300C\u6C89\u6D78\u770B\u53F0\u300D\u4F1A\u6536\u8D77\u754C\u9762\uFF0C\u4FDD\u7559\u6362\u5EA7\u548C\u7AD9\u7ACB\u6309\u94AE\u3002\u9E1F\u77B0\u65F6\u53EF\u8F6C\u52A8\u7403\u573A\uFF0C\u53F3\u952E\u62D6\u52A8\u6216\u53CC\u6307\u5E73\u79FB\uFF0C\u9690\u85CF\u5C4B\u9876\u540E\u53EF\u76F4\u63A5\u70B9\u9009\u770B\u53F0\u3002</p><p>\u4F4E\u914D\u7F6E\u8BBE\u5907\u53EF\u5207\u6362\u81F3<a href="'+Zd+'">\u8F7B\u91CF 360\xB0 \u5168\u666F</a>\u3002\u516D\u4E2A\u673A\u4F4D\u652F\u6301\u73AF\u987E\u4E0E\u7F29\u653E\uFF0C\u56DE\u5230 3D \u7248\u53EF\u81EA\u7531\u9009\u5EA7\u3001\u8C03\u5149\u6216\u64AD\u653E\u5E7F\u544A\u3002</p><details><summary>\u5206\u4EAB\u89C6\u89D2\u4E0E\u5305\u53A2\u6F2B\u6E38</summary><p>\u9009\u62E9\u300C\u673A\u4F4D\u300D\uFF0C\u641C\u7D22\u300C\u5305\u53A2\u300D\uFF0C\u53EF\u4EE5\u4ECE\u6728\u9970\u9762\u9910\u5385\u8D70\u5230\u9633\u53F0\uFF0C\u518D\u70B9\u300C\u9633\u53F0\u5165\u5EA7\u300D\u3002\u70B9\u5206\u4EAB\u56FE\u6807\uFF0C\u6216\u5728\u300C\u66F4\u591A\u300D\u91CC\u9009\u300C\u5206\u4EAB\u300D\uFF0C\u53EF\u4EE5\u590D\u5236\u94FE\u63A5\u3001\u4FDD\u5B58\u5E26\u4E8C\u7EF4\u7801\u7684\u89C6\u89D2\u5361\u3002\u9884\u8BBE\u673A\u4F4D\u4F1A\u9002\u5E94\u5BF9\u65B9\u5C4F\u5E55\uFF0C\u624B\u52A8\u53D8\u7126\u540E\u4F1A\u4FDD\u7559\u4F60\u7684\u6784\u56FE\u3002\u7535\u8111\u79BB\u7EBF\u7248\u4E5F\u80FD\u5BFC\u51FA\u89C6\u89D2\u7801\u3002</p></details><details><summary>\u952E\u76D8\u63A7\u5236</summary><ul><li>\u65B9\u5411\u952E\u73AF\u987E\uFF0C\u6309 \uFF0B \u6216 \uFF0D \u7F29\u653E</li><li>\u5165\u5EA7\u540E\u7528 A / D \u5DE6\u53F3\u6362\u5EA7\uFF0CW / S \u524D\u540E\u6362\u6392\uFF0C\u7A7A\u683C\u7AD9\u7ACB\u6216\u5750\u4E0B</li><li>R \u56DE\u6B63\uFF0CH \u9690\u85CF\u754C\u9762\uFF0CF \u5168\u5C4F\uFF0CEsc \u8FD4\u56DE</li><li>\u6309 1\u30012\u30013 \u5207\u6362\u65E5\u5149\u3001\u9EC4\u660F\u548C\u591C\u573A\uFF0C4 \u662F\u6668\u5149\uFF0C5 \u662F\u9634\u5929\uFF0C6 \u662F\u4E91\u9699\u5149</li></ul></details><details><summary>\u65E5\u7167\u65F6\u95F4</summary><p>\u300C\u4E91\u9699\u5149\u300D\u6309 9 \u6708 20 \u65E5\u66FC\u5F7B\u65AF\u7279\u4E0A\u5348 11 \u70B9 45 \u5206\u7684\u592A\u9633\u89D2\u5EA6\u8BBE\u7F6E\u3002\u4E91\u5F71\u4E0E\u6F2B\u5C04\u5F3A\u5EA6\u4E3A\u6A21\u62DF\uFF0C\u753B\u9762\u8BBE\u7F6E\u53EF\u6682\u505C\u6D41\u52A8\u3002\u8FD9\u4E2A\u6A21\u5F0F\u4F7F\u7528<a href="https://polyhaven.com/a/farm_field_puresky" target="_blank" rel="noopener">\u771F\u5B9E\u5168\u666F\u5929\u7A7A</a>\u3002</p><p>\u70B9\u51FB\u9876\u90E8\u65F6\u949F\u6216\u6309 G\uFF0C\u9009\u62E9\u8D5B\u5B63\u5185\u7684\u65E5\u671F\u5E76\u62D6\u52A8\u65F6\u95F4\u6761\u3002\u64AD\u653E\u952E\u53EF\u6F14\u793A\u4E00\u65E5\u7684\u9634\u5F71\u53D8\u5316\uFF0C\u6536\u8D77\u540E\u4FDD\u7559\u5F53\u524D\u5149\u7167\u3002\u5207\u6362\u5176\u4ED6\u5149\u7167\u5373\u53EF\u9000\u51FA\u3002</p><p>\u65F6\u95F4\u91C7\u7528\u66FC\u5F7B\u65AF\u7279\u5F53\u5730\u65F6\u95F4\u3002\u592A\u9633\u65B9\u4F4D\u7531\u573A\u5730\u5750\u6807\u548C <a target="_blank" rel="noopener" href="https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF">\u592A\u9633\u4F4D\u7F6E\u516C\u5F0F</a>\u4F30\u7B97\uFF0C\u5C4B\u9876\u548C\u534A\u900F\u660E\u677F\u7684\u9634\u5F71\u968F\u89D2\u5EA6\u53D8\u5316\u3002\u5929\u7A7A\u4E3A\u6A21\u62DF\u6674\u5929\uFF0C\u4E0D\u663E\u793A\u5386\u53F2\u5929\u6C14\u3002</p></details><details><summary>\u8349\u576A\u4E0E\u6D12\u6C34</summary><p>\u5728\u300C\u673A\u4F4D\u300D\u4E2D\u9009\u62E9\u300C\u8D5B\u524D\u6D12\u6C34\u300D\u4E0B\u7684\u89C6\u89D2\uFF0C\u6216\u6253\u5F00\u753B\u9762\u8BBE\u7F6E\uFF0C\u5728\u300C\u8349\u576A\u300D\u91CC\u5207\u6362\u5E72\u71E5\u3001\u6D12\u6C34\u548C\u6E7F\u6DA6\u3002\u6D12\u6C34\u65F6\u53EF\u5355\u72EC\u5207\u6362\u5206\u533A\u3001\u5B9A\u683C\u6C34\u6EF4\u3002\u56DE\u5230\u300C\u5E72\u71E5\u300D\u4F1A\u6536\u8D77\u55B7\u5934\u3002\u5206\u4EAB\u89C6\u89D2\u65F6\u4F1A\u8BB0\u4F4F\u5206\u533A\u548C\u6C34\u5F27\u65B9\u5411\u3002</p><p>\u4FF1\u4E50\u90E8<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/f23hdo4c/2021-mancity-annual-report.pdf#page=83">\u5E74\u62A5</a>\u8BB0\u8F7D\u4E86 2021 \u5E74\u66F4\u65B0\u704C\u6E89\u7CFB\u7EDF\u7684\u5DE5\u7A0B\u3002\u6A21\u578B\u91C7\u7528 16 \u4E2A\u8FB9\u7F18\u55B7\u5934\u4E0E 8 \u4E2A\u573A\u5185\u55B7\u5934\uFF0C\u6309\u56DB\u7EC4\u8F6E\u6362\u5C55\u793A\u3002\u5E03\u7F6E\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.pitchcare.com/blogs/news/man-city-benefits-from-upgraded-irrigation-system-thanks-to-investment-in-toro">\u65E9\u671F\u573A\u5730\u62A5\u9053</a>\u548C<a target="_blank" rel="noopener" href="https://media.toro.com/CatalogDocuments/Product%20Literature/835_55_ss.pdf">\u540C\u7C7B\u8BBE\u5907\u53C2\u6570</a>\u4F30\u7B97\uFF0C\u73B0\u5F79\u55B7\u5934\u578B\u53F7\u3001\u6570\u91CF\u548C\u7CBE\u786E\u4F4D\u7F6E\u5C1A\u672A\u6838\u5B9E\u3002</p></details><details><summary>\u5BFB\u627E\u673A\u4F4D</summary><p>\u70B9\u51FB\u201C\u673A\u4F4D\u201D\uFF0C\u6216\u6309 / \u6253\u5F00\u641C\u7D22\u3002\u8F93\u5165 316 \u53EF\u627E\u5230\u5357\u770B\u53F0\u4E0A\u5C42\u901A\u9053\uFF0C\u8F93\u5165\u201C\u706F\u73E0\u201D\u80FD\u76F4\u8FBE\u573A\u8FB9\u53D1\u5149\u6A21\u7EC4\u3002\u7F29\u7565\u56FE\u6765\u81EA\u6A21\u578B\uFF0C\u90E8\u5206\u793A\u4F8B\u91C7\u7528\u4E0D\u540C\u65F6\u95F4\u7684\u5149\u7EBF\u3002</p></details><details><summary>\u573A\u8FB9 LED \u4E0E\u8F6E\u64AD</summary><p>\u897F\u770B\u53F0\u8F6C\u64AD\u89C6\u7EBF\u53EF\u770B\u5230\u53CC\u6392\u5927\u5C4F\u62FC\u63A5\u3002\u573A\u8FB9\u673A\u4F4D\u4E0B\u65B9\u6709\u64AD\u653E\u6761\uFF0C\u53EF\u4EE5\u6682\u505C\u3001\u62D6\u52A8\u3001\u4E0A\u4E00\u7EC4\u6216\u4E0B\u4E00\u7EC4\uFF0C\u70B9\u54C1\u724C\u540D\u53EF\u6253\u5F00\u53C2\u8003\u8D44\u6599\u3002\u4E5F\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u6682\u505C\u3001\u5207\u6362\u5E7F\u544A\u6216\u5355\u72EC\u67E5\u770B\u4E24\u6392\u5C4F\u5E55\u3002\u4E1C\u4FA7\u697C\u68AF\u7ACB\u9762\u548C\u770B\u53F0\u73AF\u5E26\u4E5F\u4F1A\u8054\u52A8\u3002\u89D2\u90E8\u5927\u5C4F\u8F6E\u64AD\u672C\u6A21\u578B\u7684\u56DB\u8DEF\u865A\u62DF\u673A\u4F4D\uFF0C\u753B\u9762\u8BBE\u7F6E\u91CC\u53EF\u4EE5\u5355\u72EC\u5173\u95ED\u3002</p><p>\u300C\u5C4F\u5E55\u8054\u8C03\u300D\u53C2\u8003<a target="_blank" rel="noopener" href="https://unilumin.de/manchester-city.html">\u8BBE\u5907\u5546\u7684\u9879\u76EE\u7167\u7247</a>\u3002\u300C\u8349\u9762\u53CD\u5149\u300D\u5C55\u793A\u96E8\u540E\u8349\u53F6\u968F\u5E7F\u544A\u4EAE\u5EA6\u548C\u989C\u8272\u53D8\u5316\u7684\u6548\u679C\u3002\u4E24\u4E2A\u955C\u5934\u9ED8\u8BA4\u5FAA\u73AF\u5F53\u524D\u7247\u6BB5\uFF0C\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u89E3\u9664\u5FAA\u73AF\u3002</p><p>\u6807\u51C6\u5C4F\u91C7\u7528 <a href="https://www.unilumin.de/usport-x" target="_blank" rel="noopener">Usport X 6</a> \u7684 6.25 \u6BEB\u7C73\u70B9\u8DDD\uFF0C\u5355\u4E2A\u7BB1\u4F53\u4E3A 1.6 \xD7 0.9 \u7C73\u3002\u53CC\u6392\u5C4F\u9762\u79EF\u7EA6 496 \u5E73\u65B9\u7C73\u3002<a href="https://www.coliseum-online.com/unilumin-led-work-does-the-talking/" target="_blank" rel="noopener">20 \u5BF9\u6D3B\u52A8\u95E8</a>\u7684\u6570\u91CF\u6765\u81EA\u5382\u5546\u91C7\u8BBF\uFF0C\u4F4D\u7F6E\u3001\u7BB1\u4F53\u603B\u6570\u3001\u4E94\u91D1\u548C\u90E8\u5206\u80CC\u677F\u7ED3\u6784\u4E3A\u4F30\u7B97\u3002</p><p>\u5728 <strong>\u82F1\u8D85</strong> \u4E2D\u53EF\u770B<a href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-pl-20-sep-63925501" target="_blank" rel="noopener">\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170\u7684\u8D5B\u524D\u3001\u70ED\u8EAB\u3001\u6BD4\u8D5B\u548C\u8FDB\u7403\u753B\u9762</a>\u3002\u8F6E\u64AD\u653E\u5230\u6BD4\u8D5B\u65F6\u4F1A\u6536\u8D77\u4E34\u65F6\u7403\u95E8\u548C\u7EF3\u680F\u3002\u897F\u5317\u89D2\u901A\u9053\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/rproprrk/etihad.png">\u8D5B\u524D\u7167\u7247</a>\u4FDD\u7559\u4E00\u6BB5\u5F00\u53E3\uFF0C\u4FA7\u9762\u53EF\u770B\u5230\u4E09\u5757\u5370\u5237\u724C\u3002\u955C\u5934\u5217\u8868\u91CC\u7684\u7279\u5199\u4F1A\u9ED8\u8BA4\u5FAA\u73AF\u6240\u5728\u7247\u6BB5\u3002</p><p>\u6839\u636E <a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-bournemouth-match-gallery-pl-23-aug-63923072">\u4F2F\u6069\u8305\u65AF\u6BD4\u8D5B\u76F8\u518C</a>\u3001<a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-6-dec-63900622">\u6851\u5FB7\u5170\u6BD4\u8D5B\u76F8\u518C</a>\u3001\u4FF1\u4E50\u90E8\u7684 LED \u516C\u544A\u53CA\u5408\u4F5C\u65B9\u540D\u5F55\u91CD\u5236\u3002\u6BCF\u573A\u7684\u6295\u653E\u54C1\u724C\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u52A8\u6001\u56FE\u5F62\u5747\u4F1A\u53D8\u5316\u3002\u672C\u7248\u4E3A\u72EC\u7ACB\u6A21\u62DF\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u6BD4\u8D5B\u5F55\u50CF\u3002</p><p>\u76F8\u518C\u4E2D\u80FD\u770B\u5230 Etihad\u3001Joie\u3001Revolut \u548C Asahi \u7684\u573A\u8FB9\u6807\u8BC6\u3002\u54C1\u724C\u9009\u62E9\u6846\u4E0B\u65B9\u53EF\u67E5\u770B\u5BF9\u5E94\u53C2\u8003\u8D44\u6599\u3002\u52A8\u6001\u6548\u679C\u3001\u65F6\u957F\u3001\u90E8\u5206\u7248\u9762\u53CA\u672A\u786E\u8BA4\u7684\u54C1\u724C\u7EC4\u5408\u4E3A\u6A21\u62DF\u7F16\u6392\u3002</p><p>\u300C\u6B27\u51A0\u300D\u4EE5 <a href="https://www.mancity.com/news/mens/city-v-aek-athens-match-gallery-ucl-20-oct-63928096" target="_blank" rel="noopener">2026 \u5E74\u66FC\u57CE\u5BF9\u9635\u96C5\u5178 AEK</a> \u4E3A\u53C2\u8003\u3002\u8D5B\u524D\u84DD\u8272\u73AF\u5C4F\u548C\u9ED1\u5E95\u5F69\u6761\u6765\u81EA\u4FF1\u4E50\u90E8\u76F8\u518C\u3002\u573A\u8FB9\u7EC4\u5408\u6839\u636E <a href="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf" target="_blank" rel="noopener">\u6B27\u8DB3\u8054\u5B98\u65B9\u540D\u5355\u9875</a> \u7684 9 \u4E2A\u5408\u4F5C\u54C1\u724C\u6A21\u62DF\u3002\u89D2\u5C4F\u4F1A\u5728\u5BF9\u9635\u56FE\u4E0E\u6A21\u578B\u5185\u7684\u673A\u4F4D\u4E4B\u95F4\u5207\u6362\u3002</p><p>\u9009\u62E9\u300C\u5355\u6761\u5FAA\u73AF\u300D\u53EF\u4FDD\u7559\u6EDA\u52A8\u5E76\u53CD\u590D\u67E5\u770B\u67D0\u4E2A\u54C1\u724C\uFF0C\u5173\u95ED\u300C\u52A8\u6001\u5E7F\u544A\u5C4F\u300D\u53EF\u4EE5\u5B9A\u683C\u3002\u70B9\u51FB\u300C\u5E74\u62A5\u573A\u666F\u300D\u4F1A\u5207\u5230\u591C\u573A\uFF0C\u5728 2026/27 \u770B\u53F0\u4E0A\u91CD\u73B0 2024/25 \u5E74\u62A5\u7B2C 31 \u9875\u7684 QNET \u53CC\u6392\u5C4F\u3001Midea \u73AF\u5C4F\u4E0E\u6280\u672F\u533A\u5730\u9762\u6807\u8BC6\u3002\u9000\u51FA\u540E\u7EE7\u7EED\u5E38\u89C4\u8F6E\u64AD\u3002</p></details><details><summary>\u6A21\u578B\u8BF4\u660E</summary><p>\u72EC\u7ACB\u5236\u4F5C\u7684\u7403\u8FF7\u4E09\u7EF4\u5BFC\u89C8\uFF0C\u53C2\u7167 2026/27 \u8D5B\u5B63\u7684\u7403\u573A\u5E03\u5C40\u3002\u6A21\u578B\u6309\u82F1\u8D85\u516C\u5E03\u7684 61,038 \u4E2A\u89C2\u8D5B\u4F4D\u7F6E\u642D\u5EFA\uFF0C\u542B\u6A21\u62DF\u8F6E\u6905\u4F4D\u548C\u966A\u540C\u5EA7\u3002\u65E0\u969C\u788D\u5165\u53E3\u53EF\u5207\u6362\u81F3 233 \u533A\u3001240 \u533A\u7B49\u5E73\u53F0\u3002\u90E8\u5206\u7ED3\u6784\u3001\u5EA7\u4F4D\u5206\u5E03\u548C\u6750\u8D28\u6839\u636E\u516C\u5F00\u8D44\u6599\u4F30\u7B97\u3002\u5206\u533A\u53EF\u7528\u4E8E\u6BD4\u8F83\u89C6\u7EBF\uFF0C\u5177\u4F53\u8D2D\u7968\u8BF7\u4EE5\u4FF1\u4E50\u90E8\u4E3A\u51C6\u3002</p><p>\u5728\u300C\u5BF9\u9762\u770B\u53F0\u7279\u5199\u300D\u91CC\uFF0C\u4ECE\u897F\u770B\u53F0\u653E\u5927\u5230 6 \u533A 15 \u6392 13 \u53F7\u3002\u7EE7\u7EED\u62C9\u8FD1\uFF0C\u89C6\u573A\u6700\u5C0F\u4E3A 1.5\xB0\u3002\u70B9\u753B\u9762\u4E2D\u7684\u6905\u5B50\u5C31\u80FD\u4ECE\u90A3\u91CC\u770B\u7403\u3002</p><p>\u5728\u56DB\u4E2A\u5EA7\u6905\u7279\u5199\u673A\u4F4D\uFF0C\u53F3\u4E0B\u89D2\u53EF\u4EE5\u653E\u4E0B\u548C\u6536\u8D77\u5EA7\u57AB\u3002\u300C\u5317\u770B\u53F0\u8F6F\u5305\u5EA7\u300D\u53C2\u8003 <a target="_blank" rel="noopener" href="https://www.mancity.com/hospitality/cross-bar">Cross Bar</a> \u670D\u52A1\u8BF4\u660E\u548C\u770B\u53F0\u56FE\u4E2D\u7684\u659C\u7EBF\u533A\u57DF\u3002\u8F6F\u5305\u6750\u8D28\u3001\u961F\u5FBD\u7EC6\u8282\u548C\u6392\u53F7\u4E3A\u6A21\u62DF\u3002\u5305\u53A2\u5EA7\u6905\u9020\u578B\u53C2\u8003 <a href="https://evertaut.co.uk/case-studies-details/manchester-city-football-club/" rel="noopener" target="_blank">\u66FC\u57CE\u9AD8\u80CC\u5EA7\u6905\u6848\u4F8B</a>\uFF0C\u5177\u4F53\u6392\u5E03\u4E3A\u4F30\u7B97\u3002</p><p>\u4E09\u7EF4\u8349\u53F6\u4F1A\u968F\u89C6\u8DDD\u5206\u5C42\u52A0\u8F7D\uFF0C\u8FDC\u5904\u7528\u8349\u76AE\u6750\u8D28\u4FDD\u7559\u4FEE\u526A\u6761\u7EB9\u3002\u5149\u7EBF\u4E3A\u6A21\u62DF\u6548\u679C\u3002\u5207\u6362\u81F3\u9AD8\u6E05\u6A21\u5F0F\u53EF\u4EE5\u52A0\u8F7D\u9AD8\u5206\u8FA8\u7387\u7EC6\u8282\u3002</p></details><details><summary>\u8D44\u6599\u6765\u6E90\u4E0E\u7F72\u540D</summary><ul>'+[["\u5317\u770B\u53F0\u89C2\u8D5B\u5305\u53A2","https://www.mancity.com/hospitality/pitch-view-rooms"],["\u5317\u770B\u53F0\u5BA2\u623F\u4E0E\u9762\u79EF","https://www.radissonhotels.com/en-us/hotels/radisson-blu-medlock-manchester/meeting-events"],["\u5317\u770B\u53F0\u62C9\u7D22","https://www.daverbarandcable.co.uk/projects/etihad-stadium-north-stand-manchester"],["\u900F\u5149\u5C4B\u9762\u4E0E\u767E\u53F6\u7CFB\u7EDF","https://www.arielplastics.com/~/media/Files/Daylight-Systems-Document-Library/Marketing-Documents/Stadia---Technical-Guide.pdf#page=12"],["\u5357\u770B\u53F0\u6B63\u9762\u4E0E\u5E7F\u544A","https://www.mancity.com/news/mens/city-v-coventry-match-gallery-pl-5-sep-63924208"],["\u9AD8\u7A97\u4E0E\u652F\u627F\u7ED3\u6784","https://www.usmodernist.org/AJUK/AJUK-2002-05-16.PDF#page=31"],["\u6B27\u8DB3\u8054\u573A\u8FB9\u5C4F\u6807\u51C6","https://documents.uefa.com/r/Regulations-of-the-UEFA-Champions-League-2026/27/Article-74-Pitch-perimeter-advertising-boards-requirements-Online"],["\u82F1\u8D85\u573A\u9986\u5BB9\u91CF","https://www.premierleague.com/en/news/4725666"],["\u65E0\u969C\u788D\u89C2\u8D5B\u6307\u5357","https://www.mancity.com/meta/media/qjpefmyj/etihad-access-statement-2627.pdf#page=21"],["\u5C4F\u5E55\u8BBE\u5907","https://www.unilumin.com/news/company-news/unilumin-joins-manchester-citys-asia-pre-season-tour-led-solutions-light-up-hong-kongs-kai-tak-sports-park.html"],["\u66FC\u57CE\u5B98\u65B9\u770B\u53F0\u56FE","https://www.mancity.com/meta/media/yevl4oh1/new-desktop-gold-price-map-2627.pdf"],["\u5317\u770B\u53F0\u7167\u7247","https://www.mancity.com/news/mens/north-stand-expansion-test-event-pass-man-city-63914903"],["\u573A\u8FB9\u53CC\u6392\u5C4F","https://www.mancity.com/news/club/manchester-city-has-today-announced-the-renewal-of-its-global-partnership-with-unilumin-63799261"],["\u4E1C\u770B\u53F0\u53F0\u9636\u5C4F","https://www.mancity.com/news/club/stair-media-partnership-man-city-63863540"],["\u66FC\u57CE\u5408\u4F5C\u540D\u5355","https://www.mancity.com/club/partners"],["\u4FF1\u4E50\u90E8\u5E74\u62A5","https://www.mancity.com/meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=61"],["\u66FC\u57CE\u5B98\u65B9\u961F\u5FBD","https://www.mancity.com/dist/images/logos/crest.svg"],["Arup \u7403\u573A\u7ED3\u6784\u8D44\u6599","https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2003-issue-1.pdf#page=27"],["Populous \u5317\u770B\u53F0\u6269\u5EFA","https://populous.com/showcases/etihad-stadium-expansion"],["\u73AF\u5883\u7F72\u6FC0\u5149\u96F7\u8FBE\u8D44\u6599","https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme-licence-info"],["Poly Haven \u5929\u7A7A\u548C\u6750\u8D28 \xB7 CC0","https://polyhaven.com/"],["ambientCG \u8349\u76AE\u5FAE\u8868\u9762 \xB7 CC0","https://ambientcg.com/view?id=Grass001"]].map(([n,e])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+e+'">'+n+"</a></li>").join("")+'</ul><p class="small">Contains Ordnance Survey data \xA9 Crown copyright and database right 2026.<br>\xA9 Environment Agency copyright and/or database right 2022. All rights reserved. <a target="_blank" rel="noopener" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a></p><p class="small">\u6807\u8BC6\u548C\u5546\u6807\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\u3002\u672C\u4F5C\u54C1\u672A\u83B7\u4FF1\u4E50\u90E8\u5B98\u65B9\u80CC\u4E66\u3002\u6A21\u578B\u4F7F\u7528 Blender \u548C Three.js \u5236\u4F5C\u3002</p></details><details><summary>\u6570\u636E\u4E0E\u5F00\u6E90\u8BB8\u53EF</summary><pre id="terms"></pre></details>',Iy=["low","auto","high"],Th=["day","gold","night","dawn","cloud","breaks"],Py=["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"],Xd=()=>new URLSearchParams(location.hash.slice(1)),Ah=n=>Math.round(n*1e4)/1e4,Yd=(n,e)=>{n.classList.toggle("active",e),n.setAttribute("aria-pressed",String(e))},Dy=()=>zi||["localhost","127.0.0.1","[::1]"].includes(location.hostname)?"https://fengyankai509-maker.github.io/etihad-stadium-3d/":location.href.split("#")[0].split("?")[0];async function Ly(){ad();let n=Xd(),e=n.get("v"),t=e==="aerial"||e==="overhead"?"sky":["suite","lodge","privateBar","tap","boxDoor"].includes(e)?"suite":Object.hasOwn(en,e)||e==="northbox"||e==="roomSeat"?"north":e==="seat"?"night":Object.hasOwn(tn,e)||["grass","kickoff","ledGlow"].includes(e)?"pitch":n.get("l")==="night"?"night":"bell";ze("panoramaLink").href=Zd+"#"+t;let i=ze("screen");ze("retry").onclick=()=>location.reload();let s=C=>{ze("loading").style.opacity="1",ze("loading").hidden=!1,ze("loadText").textContent=C,ze("retry").hidden=!1,ze("loading").querySelector(".rule").hidden=!0};if(i.addEventListener("webglcontextlost",C=>{C.preventDefault(),s("\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u5E76\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F\u3002")}),!i.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})){s("\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge\uFF0C\u5E76\u6253\u5F00\u56FE\u5F62\u52A0\u901F\u3002");return}jr(.13),await Vr();let r=.13,a=0,[l,h]=await Promise.all([id(C=>{r=C,jr(r+.25*a)}),yl(C=>{a=C,jr(r+.25*a)})]);await Vr();let o=await Hd(i,l,jr,h),c,f,u="",g=null,y=!0,b=!1,d=0,m=0,_=null,M=null,x=Mh(l),S=new wl(l,C=>oe(C)),w=ze("panel"),p=ze("panelBody"),v=new Set,T=new tl(o,q),E=(C=!1)=>{document.body.classList.toggle("clean",C||b),document.body.classList.toggle("seated",b),ze("seatBar").hidden=!b,rn()},I=0,P=md(o,q,$e,De);o.boards.onchange=(C,ce)=>{P.sync();let Z=ze("programme");Z&&document.activeElement!==Z&&(Z.value=ce),ze("evidence")&&(ze("evidence").innerHTML=oh(o.boards));let Ue=ze("cue");Ue&&(Ue.style.backgroundColor=o.boards.entries[ce].bg,Ue.textContent=String(ce+1).padStart(2,"0"))};let L=!1;function N(){let C=l.spots[c.id]?.seat;return Array.isArray(C)&&!c.tour?l.lookup.get(C[0]*1e4+C[1]*100+C[2]):null}function B(){let C=c.seat?c.standing?null:c.seat:L?N():null;return C&&!(C.flags&8)?C.index:-1}function q(){y=!0,clearTimeout(I),d||(d=requestAnimationFrame(W))}function W(C){d=0;let ce=Math.min(.095,Math.max(0,(C-(m||C))*.001));if(m=C,!!c){if(v.size&&!u){let Z=+v.has("ArrowRight")-v.has("ArrowLeft"),Ue=+v.has("ArrowUp")-v.has("ArrowDown");(Z||Ue)&&c.rotate(-Z*ce*330,Ue*ce*320)}if(c.tour&&f&&f.update(ce),(c.tween||y||c.tour&&!c.held)&&(c.update(C),P.dragging||o.boards.advance(C),P.tick(),o.water.advance(C),o.uniforms.clockTime.value=C*.001,o.movingSky&&o.timeOfDay==="breaks"?(o.skyLast&&(o.uniforms.skyClock.value+=Ri((C-o.skyLast)*.001,0,.236)),o.skyLast=C):o.skyLast=0,o.seating.pose(B(),Math.max(.012,ce),c.reduced),o.inMotion=!!c.tween||o.seating.needsPose,o.draw(),y=!1),c.tween||c.tour&&!c.held||v.size||o.seating.needsPose)q();else{m=0;let Z=o.camera.position,Ue=c.mode==="orbit",Se=o.boards.active&&(Ue||Math.abs(Z.x)<95&&Math.abs(Z.z)<143&&Z.y<87),Re=o.water.running&&Math.abs(Z.x)<173&&Math.abs(Z.z)<206&&Z.y<186;if((Se||Re||o.timeOfDay==="breaks"&&o.movingSky)&&!document.hidden&&!c.held){let D=Ue?10:o.quality==="low"?12:o.compact?18:30;I=setTimeout(q,Math.max(2,1e3/D-(performance.now()-C)-7))}}}}let j={coventry:["suite","\u8D70\u8FDB\u5305\u53A2"],lodge:["suite","\u8D70\u8FDB\u5305\u53A2"],suite:["boxDoor","\u8D70\u5411\u9633\u53F0"],boxDoor:["roomSeat","\u9633\u53F0\u5165\u5EA7"],roomSeat:["privateBar","\u56DE\u671B\u5305\u53A2"],privateBar:["tap","\u8D70\u8FD1\u5427\u53F0"],tap:["terrace","\u6765\u5230\u9732\u53F0"],terrace:["coventry","\u8D5B\u524D\u5168\u666F"]};function F(){if(!c)return;let C=c.seat,ce=c.id,[Z,Ue]=Hs[ce]||["\u4F0A\u8482\u54C8\u5FB7\u7403\u573A","\u81EA\u7531\u89C6\u89D2"],Se=!!C,Re=C?.id??{northbox:236,southdeck:115,upperWalk:316,upperExit:316,upperDoor:316,upperReturn:305,southUpper:316,southName:316,letterSide:316,southMark:318,home:126,topStep:305,louvres:326,lightSlot:305,cityMosaic:105,eastCloth:305,fanBanner:304,westCloth:328,detail:6,longLens:6,clubSeat:126,skySeat:136,skyRows:136,northLine:135,skylineRow:132,september:132,railGate:32,switchBox:32,runoff:32,bench:26,goal:16,walkout:26,corner:11}[ce];if(C){let A=l.parts.get(C.id);Z=Wr[A.zone],Ue=Sl(C),g=C,ze("seatLabel").textContent=Sl(C)}ze("location").textContent=Z,ze("locRow").textContent=Ue,ze("locTag").textContent=Se?Ko[l.parts.get(C.id).layer]+" \xB7 "+(c.standing?"\u7AD9\u7ACB":"\u5C31\u5EA7"):c.tour?"\u7403\u573A\u5BFC\u89C8":"\u5F53\u524D\u89C6\u89D2",ze("miniMap").innerHTML=x(Re,!0);for(let A of Sh("#nav button")){let Y=c.tour?"tour":c.mode==="orbit"?"aerial":Se?"map":ce==="home"?"home":"views";Yd(A,(A.dataset.act||A.dataset.panel)===(u||Y))}T.sync(!!u||b||c.tour),P.show(c,!!u||T.shown||b);for(let A of Sh("[data-time]"))Yd(A,A.dataset.time===o.timeOfDay);ze("seatActions").hidden=!Se||c.tour||!!u,ze("tourActions").hidden=!c.tour||!!u,ze("fold").hidden=!N()||!!u||Se,ze("fold").querySelector("span").textContent=L?"\u6536\u8D77\u5EA7\u57AB":"\u653E\u4E0B\u5EA7\u57AB",ze("fold").setAttribute("aria-pressed",String(L)),ze("roof").hidden=c.mode!=="orbit"||c.tour||!!u;let D=j[ce];ze("suiteStep").hidden=!D||c.tour||!!u||T.shown||b,D&&(ze("suiteStep").querySelector("span").textContent=D[1],as()),ze("roof").querySelector("span").textContent=o.roof?"\u9690\u85CF\u5C4B\u9876":"\u663E\u793A\u5C4B\u9876";for(let A of Sh('[data-act="stand"] span'))A.textContent=c.standing?"\u5750\u4E0B":"\u7AD9\u7ACB";document.body.classList.toggle("viewing",c.tour),ns(Cy('[data-act="hold"]'),c.held?"play":"pause"),(Se||c.tour||u)&&as(),rn()}c=new $o(o,F,q),f=new Ml(c,(C,ce)=>{ze("chapter").textContent=Ln(C+1,2)+"\u3000"+ce});function J(){u&&(w.querySelector(".viewTools")?.remove(),w.hidden=!0,ze("dimmer").hidden=!0,u="",p.replaceChildren(),M?.isConnected&&M.focus({preventScroll:!0}),M=null,F(),q())}function oe(C,ce=!1){J(),c.stop(),c.sit(C,ce)}function me(){b&&(b=!1,E(!1),F())}function Ie(C){L=!1,J(),me(),l.spots[C]&&(["southName","letterSide","southMark","southUpper","eastCloth","westCloth","fanBanner"].includes(C)&&o.boards.match&&(o.boards.competition(!1),o.wall.key=""),(C==="southDusk"||C==="kickoff")&&ee(sh(C)),C==="dew"&&o.water.set("damp"),Object.hasOwn(Ws,C)&&(o.boards.competition(!1),o.boards.layoutMode.value=1,o.boards.select(o.boards.entries.findIndex(ce=>ce.id===Ws[C])),o.boards.lock(!0),o.wall.key="",o.water.set("damp"),ee("night")),qr.includes(C)&&(o.water.set("spray",0,0),C==="spray"&&ee("gold"),C==="watering"&&ee("night"),o.wall.key=""),Object.hasOwn(en,C)&&(o.boards.competition(!1,!0,!0),o.boards.layoutMode.value=0,o.boards.t=o.boards.elapsed=en[C],o.boards.paint(o.boards.t),o.boards.lock(C!=="coventry"),o.wall.key="",o.water.set("dry"),T.restore(new URLSearchParams({date:"2026-09-05",minute:"761"}))),Object.hasOwn(is,C)&&(o.boards.competition(!1,!0),o.boards.layoutMode.value=0,o.boards.t=is[C],o.boards.paint(o.boards.t),o.boards.lock(C!=="september"),o.wall.key="",o.water.set("dry"),ee(["september","railGate","switchBox","runoff","sponsorPaint","academy","bollards"].includes(C)?"breaks":"day"),o.uniforms.skyClock.value=0,o.skyLast=0),Object.hasOwn(tn,C)&&(o.boards.competition(!0),o.boards.t=o.boards.elapsed=tn[C],o.boards.paint(o.boards.t),o.wall.key="",ee("night")),c.base.set(0,13,0),c.go(C))}function ee(C){Th.includes(C)&&(T.close(!1),C!==o.timeOfDay&&o.setTime(C),F(),q())}function k(){rn(),v.clear(),c.pointers.clear()}function X(){if(J(),b){me();return}c.stop();let C=c.seat||g||l.lookup.get(126*1e4+700+10);if(!C){let ce=[...l.parts.get(126).rows.values()][5];C=ce[Math.floor(ce.length*.5)]}b=!0,E(),oe(C),F()}function O(C){if(!c.seat)return;let ce={left:[-1,0],right:[1,0],forward:[0,-1],back:[0,1]};c.changePlace(...ce[C])||Gt("\u5DF2\u5230\u672C\u533A\u8FB9\u7F18\uFF0C\u53EF\u7528\u5EA7\u4F4D\u56FE\u5207\u6362\u5206\u533A")}function z(C,ce,Z){return'<div class="switcher">'+C.map(([Ue,Se,Re])=>"<button "+Z+'="'+Ue+'" class="'+(Ue===ce?"active":"")+'">'+(Re?nn(Re):"")+Se+"</button>").join("")+"</div>"}let K=(C,ce,Z)=>'<div class="simple">'+C+'<button data-toggle="'+ce+'" role="switch" aria-checked="'+Z+'" class="'+(Z?"active":"")+'">'+(Z?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED")+"</button></div>";function le(){let C=o.water;return'<div class="cleanline"><h3>\u8349\u576A</h3></div>'+z([["dry","\u5E72\u71E5"],["spray","\u6D12\u6C34","drop"],["damp","\u6E7F\u6DA6"]],C.mode,"data-ground")+(C.mode==="spray"?z([["0","\u4E00\u533A"],["1","\u4E8C\u533A"],["2","\u4E09\u533A"],["3","\u56DB\u533A"]],String(C.zone),"data-zone")+'<div class="actRow">'+Vi("freeze",C.paused?"\u7EE7\u7EED\u6D12\u6C34":"\u5B9A\u683C\u6C34\u6EF4",C.paused?"play":"pause")+Vi("startJet","\u55B7\u5934\u8FD1\u666F","target")+'</div><p class="small">\u55B7\u5934\u5206\u533A\u4E3A\u6A21\u62DF\u5E03\u5C40\u3002\u8FD1\u666F\u673A\u4F4D\u5BF9\u51C6\u4E00\u533A\uFF0C\u5207\u6362\u706F\u5149\u53EF\u89C2\u5BDF\u6C34\u96FE\u53D8\u5316\u3002</p>':"")+K("\u4E09\u7EF4\u8349\u53F6","turf",o.grass.active)+'<div class="line"></div>'}function re(){let C=o.quality,ce='<div class="cleanline"><h3>\u6E32\u67D3\u753B\u8D28</h3></div>'+z([["low","\u6D41\u7545"],["auto","\u81EA\u52A8"],["high","\u8D85\u6E05"]],C,"data-quality")+'<p class="small">'+(C==="high"?o.enhanced?"\u5DF2\u8F7D\u5165 4K \u6750\u8D28\u4E0E\u7CBE\u7EC6\u9634\u5F71":"\u6B63\u5728\u8F7D\u5165 4K \u8868\u9762\u7EC6\u8282\u2026":C==="low"?"\u51CF\u5C11\u8FDC\u5904\u7EC6\u8282\u548C\u6E32\u67D3\u5F00\u9500\uFF0C\u4FDD\u7559\u7ACB\u4F53\u8349\u53F6\u3002":"\u6839\u636E\u8BBE\u5907\u5206\u8FA8\u7387\u9009\u62E9\u753B\u8D28\u3002\u8D85\u6E05\u6A21\u5F0F\u4F1A\u52A0\u8F7D\u989D\u5916\u7684 4K \u6750\u8D28\u3002")+'</p><div class="line"></div><div class="lightRange"><label for="compensate">\u66DD\u5149\u8865\u507F</label><output id="evReadout">'+o.uniforms.exposure.value.toFixed(1)+' EV</output><input id="compensate" type="range" min="-1.4" max="1.4" step="0.1" value="'+o.uniforms.exposure.value+'"><button class="evReset" data-act="ev0">\u590D\u4F4D</button></div><div class="line"></div>'+(o.timeOfDay==="breaks"?K("\u6D41\u52A8\u4E91\u5F71","drift",o.movingSky)+'<div class="line"></div>':"")+K("\u52A8\u6001\u5E7F\u544A\u5C4F","ads",o.boards.active)+z([["club","\u4E3B\u573A"],["premier","\u82F1\u8D85"],["cup","\u6B27\u51A0"],["archive","\u5E74\u62A5"]],o.boards.match?"cup":o.boards.domestic?"premier":o.boards.archive?"archive":"club","data-act")+(o.boards.domestic?z([["cov","\u8003\u6587\u5782 \xB7 9/5"],["sun","\u6851\u5FB7\u5170 \xB7 9/20"]],o.boards.coventry?"cov":"sun","data-act"):"")+'<div class="actRow adControl">'+Vi("adBefore","\u4E0A\u4E00\u7EC4","prev")+'<div class="programPicker"><span id="cue" aria-hidden="true" style="background:'+o.boards.entries[o.boards.index].bg+'">'+String(o.boards.index+1).padStart(2,"0")+'</span><select aria-label="\u9009\u62E9\u8F6E\u64AD\u753B\u9762" id="programme">'+o.boards.entries.map((Se,Re)=>'<option value="'+Re+'" '+(Re===o.boards.index?"selected":"")+">"+Se.title+(o.boards.match?"":{6:" \xB7 \u91D1",12:" \xB7 \u6D45\u84DD",15:" \xB7 \u961F\u5FBD"}[Re]||"")+"</option>").join("")+"</select>"+nn("down")+"</div>"+Vi("adNext","\u4E0B\u4E00\u7EC4","next")+'</div><div class="adNotes" id="evidence">'+oh(o.boards)+"</div>"+z([["adAuto","\u81EA\u52A8"],["adSingle","\u5206\u6392"],["adDouble","\u62FC\u63A5"]],["adAuto","adSingle","adDouble"][o.boards.layoutMode.value],"data-act")+'<p class="small">'+(o.boards.coventry?"\u66FC\u57CE \xD7 \u8003\u6587\u5782 \xB7 2026.09.05<br>\u53CC\u6392 Asahi\u3001\u6B22\u8FCE\u8BED\u3001GOAL\u3001\u793C\u9047\u5E7F\u544A\u53CA\u5927\u5C4F\u4EBA\u6570\u53C2\u8003\u540C\u573A\u7167\u7247\u3002\u8096\u50CF\u4EE5\u961F\u5FBD\u66FF\u4EE3\uFF0C\u64AD\u51FA\u65F6\u5E8F\u53CA\u753B\u9762\u8854\u63A5\u4E3A\u6A21\u62DF\u3002":o.boards.domestic?"\u66FC\u57CE \xD7 \u6851\u5FB7\u5170 \xB7 2026.09.20<br>\u573A\u8FB9\u3001\u73AF\u5C4F\u3001\u89D2\u5C4F\u6765\u81EA\u540C\u573A\u4E0D\u540C\u7167\u7247\u3002\u8D44\u6599\u672A\u663E\u793A\u7684\u5C4F\u5E55\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u8F6C\u573A\u4E3A\u6A21\u62DF\u3002":o.boards.match?"\u66FC\u57CE \xD7 \u96C5\u5178 AEK \xB7 2026.10.20<br>9 \u4E2A\u54C1\u724C\u6765\u81EA\u5B98\u65B9\u540D\u5355\u9875\u3002\u73AF\u5C4F\u53C2\u8003\u5B9E\u62CD\uFF0C\u573A\u8FB9\u7EC4\u5408\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u3002":o.boards.archive?"\u4FF1\u4E50\u90E8\u5E74\u62A5\u7B2C 31 \u9875 \xB7 QNET \u573A\u8FB9\u5C4F\u548C Midea \u73AF\u5C4F\u3002":"\u81EA\u52A8\u6A21\u5F0F\u4F1A\u6309\u89C6\u89D2\u62FC\u63A5\u53CC\u6392\u5C4F\u3002\u54C1\u724C\u540D\u4E0B\u65B9\u53EF\u67E5\u6765\u6E90\uFF0C\u52A8\u753B\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u7F16\u6392\u3002")+'</p><div class="line"></div>'+le()+K("\u89D2\u5C4F \xB7 \u573A\u5185\u8F6C\u64AD","wall",o.wall.active)+K("\u955C\u5934\u4E0E\u63A5\u89E6\u9634\u5F71","film",o.lens.active)+(o.lens.hdr?K("\u706F\u5149\u8F89\u5149","halo",o.lens.halo):"")+K("\u5FAE\u8DDD\u666F\u6DF1","dof",o.lens.bokeh)+K("\u7A7A\u6C14\u900F\u5149","haze",o.lens.haze)+(c.mode==="orbit"?K("\u5C4B\u9876\u7ED3\u6784","roof",o.roof):"")+'<div class="line"></div><div class="actRow">'+Vi("capture","\u62CD\u7167","camera")+Vi("share","\u5206\u4EAB","share")+Vi("help","\u5E2E\u52A9","info")+'</div><div class="actRow">'+Vi("hide","\u9690\u85CF\u754C\u9762","hide")+Vi("full","\u5168\u5C4F","full")+"</div>",Z=p.scrollTop;p.innerHTML=ce,p.scrollTop=Z;let Ue=ze("programme");Ue.onchange=()=>{let Se=o.boards.archive;o.boards.select(+Ue.value),Se&&re(),q()},Ue.onblur=()=>{Ue.value=o.boards.index}}function pe(){let C=new URLSearchParams,ce=c.seat;C.set("v",c.id),L&&N()&&C.set("fold","1"),C.set("l",o.timeOfDay),T.encode(C),o.water.encode(C),(qr.includes(c.id)||c.id==="dew"||Object.hasOwn(Ws,c.id))&&!C.has("water")&&C.set("water","dry"),o.uniforms.exposure.value&&C.set("ev",o.uniforms.exposure.value),o.timeOfDay==="breaks"&&(C.set("sky",o.uniforms.skyClock.value.toFixed(2)),o.movingSky||C.set("drift",0)),o.boards.archive&&C.set("archive","2025"),o.boards.match?C.set("match","ucl"):o.boards.domestic?C.set("match",o.boards.coventry?"cov":"sun"):(Object.hasOwn(is,c.id)||Object.hasOwn(en,c.id)||Object.hasOwn(tn,c.id))&&C.set("match","club"),o.boards.pinned&&(C.set("lock","1"),C.set("elapsed",o.boards.elapsed.toFixed(2))),o.wall.active||C.set("tv","0"),C.set("led",o.boards.t.toFixed(2)),o.boards.active||C.set("pause","1"),o.boards.layoutMode.value&&C.set("bands",o.boards.layoutMode.value),ce&&(C.set("s",[ce.id,ce.row,ce.no].join(".")),c.standing&&C.set("up","1")),c.mode==="orbit"&&(C.set("o",[c.radius,c.base.x,c.base.z].map(Ah).join(",")),o.roof||C.set("roof","0"));let Z=!c.atPreset();return c.mode!=="orbit"&&!ce&&Z&&C.set("p",c.eye.toArray().map(Ah).join(",")),Z&&C.set("a",[c.az,c.tilt,c.fov].map(Ah).join(",")),b&&C.set("seat","1"),Dy()+"#"+C.toString().replaceAll("%2C",",")}function Ne(){let C=Xd();if(!C.has("v"))return;L=C.get("fold")==="1";let ce=Ws[C.get("v")];if(Object.hasOwn(Ws,C.get("v"))&&(C.has("water")||C.set("water","damp"),C.has("l")||C.set("l","night"),!C.has("led")&&!C.has("match")&&!C.has("archive"))){C.has("bands")||C.set("bands","1");let ie=o.boards.defaultCue(ce);C.set("led",ie),C.has("lock")||C.set("lock","1")}C.get("v")==="southDusk"&&!C.has("l")&&C.set("l","gold"),C.get("v")==="dew"&&!C.has("water")&&C.set("water","damp"),qr.includes(C.get("v"))&&!C.has("water")&&C.set("water","spray"),o.water.restore(C),o.wall.key="",o.movingSky=C.get("drift")!=="0"&&!c.reduced,o.skyLast=0,o.uniforms.skyClock.value=Ri(+C.get("sky")||0,0,36e5),o.uniforms.exposure.value=Ri(+C.get("ev")||0,-1.4,1.4);let Z=C.get("v"),Ue=C.get("archive")==="2025",Se=!Ue&&(C.get("match")==="ucl"||!C.has("match")&&Object.hasOwn(tn,Z));Se&&Object.hasOwn(tn,Z)&&!C.has("led")&&C.set("led",tn[Z]);let Re=!Ue&&(C.get("match")==="cov"||!C.has("match")&&Object.hasOwn(en,Z)),D=Re||!Ue&&(C.get("match")==="sun"||!C.has("match")&&Object.hasOwn(is,Z));(Se||D||Se!==o.boards.match||D!==o.boards.domestic)&&o.boards.competition(Se,D,Re);let A=Re?en:is;if(D&&Object.hasOwn(A,Z)&&!C.has("led")&&(C.set("led",A[Z]),!C.has("lock")&&Z!=="september"&&Z!=="coventry"&&C.set("lock",1)),Re&&!C.has("l")&&(C.set("l","solar"),C.set("date","2026-09-05"),C.set("minute","761")),(o.boards.archive||Ue&&!Se)&&o.boards.report(!Se&&Ue),o.wall.active=C.get("tv")!=="0",o.boards.active=C.get("pause")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,o.boards.lock(!1),C.has("led")){let ie=Ri(+C.get("led")||0,0,o.boards.duration-.001);o.boards.t=ie,o.boards.last=0,o.boards.elapsed=ie,o.boards.paint(ie),C.get("lock")==="1"&&!o.boards.archive&&(o.boards.lock(!0),o.boards.t=ie,o.boards.elapsed=Ri(+C.get("elapsed")||ie,0,36e5),o.boards.paint(ie))}o.boards.layoutMode.value=Ri(Math.round(+C.get("bands"))||0,0,2);let Y=C.get("s")?.split(".").map(Number),he=Y?.length===3?l.lookup.get(Y[0]*1e4+Y[1]*100+Y[2]):null;he?(c.standing=C.get("up")==="1",c.sit(he,!0),b=C.get("seat")==="1",E(b)):Object.hasOwn(l.spots,C.get("v"))&&c.go(C.get("v"),!0);function ae(ie){let xe=C.get(ie)?.split(",").map(Number);return xe?.length===3&&xe.every(Pe=>Number.isFinite(Pe)&&Math.abs(Pe)<2200)?xe:null}let ge=ae("a"),ye=ae("o"),ne=ae("p");ge&&(c.az=ge[0],c.tilt=Ri(ge[1],-1.57,1.565),c.fov=Ri(ge[2],1.5,103)),c.mode==="orbit"&&ye?(c.radius=Ri(ye[0],60,1470),c.base.x=Ri(ye[1],-125,125),c.base.z=Ri(ye[2],-174,174),o.roof!==(C.get("roof")!=="0")&&o.setRoof(C.get("roof")!=="0")):!he&&ne&&ne[1]>.018&&ne[1]<330&&Math.abs(ne[0])<501&&Math.abs(ne[2])<501&&c.eye.fromArray(ne),C.get("l")==="solar"?T.restore(C):ee(C.get("l")||(Se?"night":Object.hasOwn(en,Z)?"day":sh(Z))),F(),q()}function De(C){if(T.playing&&T.stop(),u===C){J();return}u||(M=document.activeElement),c.tour&&!c.held&&(c.held=!0),k(),u=C,w.hidden=!1,ze("dimmer").hidden=!1,w.classList.toggle("right",["settings","help","share","capture"].includes(C)),ze("panelTitle").textContent={map:"\u9009\u62E9\u5EA7\u4F4D",views:"\u5207\u6362\u673A\u4F4D",settings:"\u753B\u9762\u8BBE\u7F6E",help:"\u6E38\u89C8\u6307\u5357",share:"\u5206\u4EAB\u5F53\u524D\u89C6\u89D2",capture:"\u62CD\u6444\u7403\u573A"}[C],w.querySelector(".viewTools")?.remove(),p.replaceChildren(),C==="map"&&(!g&&c.id==="northbox"?S.id=236:!g&&c.id==="southdeck"?S.id=115:!g&&["upperWalk","upperExit","upperDoor","southUpper","southName","letterSide","southMark","upperReturn"].includes(c.id)&&(S.id=c.id==="upperReturn"?305:c.id==="southMark"?318:316),S.draw(c.seat||g)),C==="views"&&hd(p,l,c.id),C==="settings"&&re(),C==="help"&&(p.innerHTML=Ry,ze("terms").textContent=ze("acknowledgments")?.textContent||""),C==="share"&&Xh({url:pe(),w:o,host:p,inline:zi,btn:Vi,copy:qd,toast:Gt}),p.scrollTop=0,F()}async function Le(C){if(Iy.includes(C)&&!(o.quality===C&&C!=="high"))try{let ce=o.setQuality(C);u==="settings"&&re(),await ce,o.quality===C&&Gt(C==="high"?"4K \u6750\u8D28\u5DF2\u8F7D\u5165":C==="low"?"\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u81EA\u52A8\u753B\u8D28")}catch{console.warn("High detail maps unavailable"),Gt("\u6709\u9AD8\u6E05\u6750\u8D28\u672A\u8F7D\u5165\uFF0C\u6B63\u5728\u4F7F\u7528\u57FA\u7840\u6750\u8D28\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{u==="settings"&&re(),q()}}function $e(C){C==="roof"?o.setRoof(!o.roof):C==="drift"?(o.movingSky=!o.movingSky,o.skyLast=0):C==="ads"?(o.boards.active=!o.boards.active,o.boards.last=0):C==="lock"?o.boards.lock(!o.boards.pinned):C==="wall"?(o.wall.active=!o.wall.active,o.wall.key=""):C==="turf"?o.grass.active=!o.grass.active:C==="dof"?o.lens.bokeh=!o.lens.bokeh:C==="film"?o.lens.active=!o.lens.active:C==="halo"?o.lens.halo=!o.lens.halo:C==="haze"&&(o.lens.haze=!o.lens.haze),["film","haze","halo","dof"].includes(C)&&o.quality==="low"&&Gt("\u5207\u56DE\u81EA\u52A8\u6216\u8D85\u6E05\u753B\u8D28\u5373\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),["film","haze","halo","dof"].includes(C)&&o.compact&&o.quality==="auto"&&Gt("\u5728\u89E6\u5C4F\u8BBE\u5907\u4E0A\u9009\u62E9\u8D85\u6E05\u753B\u8D28\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),u==="settings"&&re(),F(),q()}async function vt(){J(),c.tour&&(c.held=!0),F(),Gt("\u6B63\u5728\u751F\u6210\u65E0\u754C\u9762\u7167\u7247\u2026"),await Vr();let C=o.renderer,ce=new qe;C.getDrawingBufferSize(ce);let Z=o.compact?2290:3840;Z=Math.min(Z,C.capabilities.maxTextureSize);let Ue=Math.min(3.6,Z/Math.max(i.clientWidth,i.clientHeight)),Se=C.getPixelRatio(),Re;try{Ue>Se&&C.setPixelRatio(Ue),c.update(performance.now()),o.draw(),Re=await new Promise(he=>i.toBlob(he,"image/jpeg",.96))}finally{C.setPixelRatio(Se),o.size(),q()}if(!Re){Gt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247");return}_&&URL.revokeObjectURL(_),_=URL.createObjectURL(Re);let A="Etihad-"+(c.seat?"seat-"+[c.seat.id,c.seat.row,c.seat.no].join("-"):c.id)+"-"+o.timeOfDay+".jpg",Y=document.createElement("a");Y.href=_,Y.download=A,o.compact?(De("capture"),p.innerHTML='<img alt="\u5F53\u524D\u7403\u573A\u89C6\u89D2" class="preview"><div class="actRow">'+Vi("download","\u4FDD\u5B58\u7167\u7247","camera")+'</div><p class="small">\u4E5F\u53EF\u4EE5\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C\u3002</p>',p.querySelector("img").src=_,p.querySelector("button").onclick=()=>Y.click()):Y.click(),Gt("\u5DF2\u62CD\u6444 "+(c.seat?Sl(c.seat):Hs[c.id]?.[0]||"\u7403\u573A"))}async function pt(){try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():(E(!0),Gt("\u5DF2\u9690\u85CF\u64CD\u4F5C\u680F\u3002\u70B9\u53F3\u4E0B\u89D2\u53EF\u6062\u590D\u3002"))}catch{E(!0),Gt("\u5DF2\u5207\u6362\u81F3\u65E0\u754C\u9762\u89C6\u56FE")}}function qt(C){if(as(),rn(),C==="suiteStep"&&j[c.id])return Ie(j[c.id][0]);if(C==="solar"){T.shown?T.close():(c.tour&&f.stop(),T.open()),F(),q();return}if(C==="fold"&&N()){L=!L,F(),q();return}if(C==="close")return J();if(C==="ev0"){o.uniforms.exposure.value=0,re(),q();return}if(C==="freeze"){o.water.paused=!o.water.paused,o.water.last=0,re(),q();return}if(C==="startJet")return Ie("jet");if(C==="club"||C==="cup"||C==="premier"||C==="cov"||C==="sun"){let ce=C==="cup",Z=C==="premier"||C==="cov"||C==="sun",Ue=C==="cov"||C==="premier"&&o.boards.coventry;(o.boards.match!==ce||o.boards.domestic!==Z||Ue!==o.boards.coventry||o.boards.archive)&&(o.boards.competition(ce,Z,Ue),o.wall.key="",ce&&ee("night")),re(),F(),q();return}if(C==="archive"){let ce=!o.boards.archive;o.boards.report(ce),o.wall.key="",ce?(o.boards.layoutMode.value=0,Ie("home"),ee("night"),Gt("2024/25 \u5E74\u62A5\u573A\u666F \xB7 \u573A\u8FB9 QNET\uFF0C\u73AF\u5C4F Midea",4e3)):(re(),q(),Gt("\u5DF2\u6062\u590D\u5E38\u89C4\u5E7F\u544A\u7F16\u6392"));return}if(C==="adBefore"||C==="adNext"){let ce=o.boards.archive;o.boards.change(C==="adNext"?1:-1),ce&&re(),q();return}if(["adAuto","adSingle","adDouble"].includes(C)){o.boards.layoutMode.value=["adAuto","adSingle","adDouble"].indexOf(C),re(),q();return}if(C==="help"||C==="share")return De(C);if(C==="mapSeat")return De("map");if(C==="copy")return qd(ze("shareField").value).then(ce=>{ce?Gt("\u89C6\u89D2\u5DF2\u590D\u5236"):(ze("shareField").select(),Gt("\u5DF2\u9009\u4E2D\u89C6\u89D2\uFF0C\u8BF7\u624B\u52A8\u590D\u5236"))});if(C==="openCode"){let ce=ze("shareCode").value.trim();if(!ce.includes("#v=")||ce.length>620){Gt("\u8BF7\u586B\u5165\u5B8C\u6574\u7684\u89C6\u89D2\u7801");return}let Z=ce.slice(ce.indexOf("#"));J(),Z===location.hash?Ne():location.hash=Z;return}if(C==="capture")return vt().catch(()=>Gt("\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u6D41\u7545\u753B\u8D28"));if(C==="full")return J(),pt();if(C==="hide"){J(),me(),E(!document.body.classList.contains("clean"));return}if(C==="immerse")return X();if(C==="aerial"||C==="home")return Ie(C);if(C==="tour"){T.close(),J(),me(),c.tour?f.stop():f.start();return}if(C==="hold"){c.held=!c.held,ze("flash").style.opacity=0,F(),q();return}if(C==="prev"||C==="next"){f.show(f.index+(C==="prev"?-1:1)),ze("flash").style.opacity=0;return}if(C==="in"||C==="out")return c.zoom(C==="in"?-.215:.215);if(C==="reset"){c.reset(),F();return}if(C==="roof")return $e("roof");if(["left","right","forward","back"].includes(C))return O(C);if(C==="stand"&&c.seat){c.standing=!c.standing,c.sit(c.seat),F();return}}p.addEventListener("input",C=>{C.target.id==="compensate"&&(o.uniforms.exposure.value=+C.target.value,ze("evReadout").textContent=(+C.target.value).toFixed(1)+" EV",q())}),document.addEventListener("click",C=>{let ce=C.target.closest("button");if(!ce)return;let Z=ce.dataset;if(Z.led)return P.action(Z.led);if(Z.act)return qt(Z.act);if(Z.panel)return De(Z.panel);if(Z.time)return ee(Z.time);if(Z.spot)return Ie(Z.spot);if(Z.ground||Z.zone){o.water.set(Z.ground||"spray",+(Z.zone??o.water.zone)),o.wall.key="",re(),q();return}if(Z.quality)return Le(Z.quality);if(Z.toggle)return $e(Z.toggle)}),ze("dimmer").onclick=J,i.oncontextmenu=C=>C.preventDefault();let _t=!1,wt=null,Pt=0,At=c.pointers;function H(){let[C,ce]=[...At.values()];return{x:(C.x+ce.x)/2,y:(C.y+ce.y)/2,d:Math.max(1,Math.hypot(C.x-ce.x,C.y-ce.y))}}function ci(C,ce){if(b||c.tour||document.body.classList.contains("clean")||c.tween||u)return;let Z=c.pick(C,ce);if(!Z)return rn();let Ue=ze("seatHover");if(Z.b<55||Z.a<72||Z.a>innerWidth-72)return rn();Ue.hidden=!1,Ue.style.left=Z.a+"px",Ue.style.top=Z.b-18+"px",Ue.firstElementChild.textContent=Sl(Z.p),i.classList.add("seat")}i.addEventListener("pointerdown",C=>{C.button!==0&&C.button!==2||(i.focus({preventScroll:!0}),i.setPointerCapture(C.pointerId),At.size?_t=!0:(_t=!1,wt={x:C.clientX,y:C.clientY,t:performance.now()}),rn(),At.set(C.pointerId,{x:C.clientX,y:C.clientY}))}),i.addEventListener("pointermove",C=>{let ce=C.clientX,Z=C.clientY,Ue=At.get(C.pointerId);if(!Ue){C.pointerType==="mouse"&&performance.now()-Pt>48&&(Pt=performance.now(),ci(ce,Z));return}wt&&Math.hypot(wt.x-ce,wt.y-Z)>4.5&&(_t=!0);let Se=At.size===2,Re=Se?H():null;if(At.set(C.pointerId,{x:ce,y:Z}),!!_t)if(as(),Se){let D=H();c.mode==="orbit"&&c.pan(D.x-Re.x,D.y-Re.y),c.zoom(Math.log(Re.d/D.d),Re,D)}else At.size===1&&(C.buttons&2||C.shiftKey?c.pan(ce-Ue.x,Z-Ue.y):c.rotate(ce-Ue.x,Z-Ue.y))}),i.addEventListener("pointerup",C=>{let ce=wt&&!_t&&At.size===1&&performance.now()-wt.t<520&&C.button===0;if(At.delete(C.pointerId),At.size||(wt=null),ce&&!b&&!c.tour&&!c.tween){let Z=c.pick(C.clientX,C.clientY);Z&&Z.p!==c.seat&&oe(Z.p)}}),i.addEventListener("pointercancel",k),i.addEventListener("pointerleave",rn),i.addEventListener("wheel",C=>{C.preventDefault(),as(),rn(),c.zoom(Ri(C.deltaY*(C.deltaMode===1?.03:C.ctrlKey?.011:.00119),-.39,.39),{x:C.clientX,y:C.clientY})},{passive:!1}),addEventListener("keydown",C=>{if(C.key==="Escape"){u?J():T.shown&&!b?T.close():b?me():document.body.classList.contains("clean")?E(!1):c.tour?f.stop():c.go("home");return}if(u||C.ctrlKey||C.altKey||C.metaKey||C.target.matches("input,select,textarea"))return;if(C.key==="/"&&!b){C.preventDefault(),De("views"),ze("findView").focus();return}if(Py.includes(C.key)){C.preventDefault(),v.add(C.key),as(),rn(),q();return}if(C.key===" "&&C.target.matches("button:focus-visible"))return;let ce=C.key.toLowerCase(),Z={r:"reset",g:"solar",h:"hide",f:"full","+":"in","=":"in","-":"out",a:"left",d:"right",s:"back",w:"forward"," ":"stand"}[ce];Z?(C.preventDefault(),(!C.repeat||["in","out"].includes(Z))&&qt(Z)):Th[+ce-1]&&ee(Th[+ce-1])}),addEventListener("keyup",C=>v.delete(C.key)),addEventListener("blur",k),addEventListener("hashchange",()=>{J(),me(),c.stop(),Ne()}),addEventListener("resize",()=>{let C=c.atPreset(),ce=o.camera.aspect;o.size(),C&&Math.abs(ce-o.camera.aspect)>1e-4&&c.apply(c.aim(c.preset(c.id))),c.mode==="orbit"&&!c.tween&&(c.radius=Math.max(c.radius,213/o.camera.aspect)),F(),q()}),document.addEventListener("visibilitychange",()=>{k(),m=0,o.boards.last=0,o.water.last=0,clearTimeout(I),document.hidden||q()}),Ne(),F(),c.update(performance.now()),o.draw(),jr(1),await Vr(),document.body.dataset.ready="yes",ze("loading").style.opacity=0,setTimeout(()=>ze("loading").hidden=!0,375),setTimeout(as,7200),q(),globalThis.STADIUM_CHECK&&globalThis.STADIUM_CHECK({w:o,nav:c,tour:f,dial:T,plan:S,positionURL:pe,restore:Ne,travel:Ie,draw:q,refresh:F,enterSeat:oe})}Ly().catch(n=>{document.body.dataset.ready="error",ze("loading").hidden=!1,ze("loading").style.opacity="1",ze("loadText").textContent="\u7403\u573A\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u6216\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",ze("retry").hidden=!1,console.error(n?.stack||n?.message||"Loading interrupted")});})();
