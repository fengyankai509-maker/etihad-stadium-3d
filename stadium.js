(()=>{var Kd=Object.create;var kh=Object.defineProperty;var Qd=Object.getOwnPropertyDescriptor;var ep=Object.getOwnPropertyNames;var tp=Object.getPrototypeOf,ip=Object.prototype.hasOwnProperty;var np=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var sp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var rp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ep(e))!ip.call(n,s)&&s!==t&&kh(n,s,{get:()=>e[s],enumerable:!(i=Qd(e,s))||i.enumerable});return n};var ap=(n,e,t)=>(t=n!=null?Kd(tp(n)):{},rp(e||!n||!n.__esModule?kh(t,"default",{value:n,enumerable:!0}):t,n));var je,ye=np(()=>{je={"breaks-log.jpg":"3da11a66334c","sky-log.jpg":"99c3e6c12dd1","gold-log.jpg":"4da3dd65170e","overcast-log.jpg":"e712bc2cffe4","perimeter.png":"fb823c644b6b","fieldlight.png":"c06177ae21e3","flood.png":"1db1a1267241","atlas.png":"7a8dab542b56","pitch.jpg":"c46bad5faa41","badge.png":"3b63790bc4f5","paving.jpg":"3bde80423f61","fibres.jpg":"45b2464de529","brick.jpg":"f0f8aa1c378e","stone.jpg":"3e080933e023","stoneN.jpg":"01101f23c2ad","steel.jpg":"fb76b4907e6c","steelN.jpg":"193f2d0927b7","wall.jpg":"af0f04590772","wallN.jpg":"0b34182f74ea","turf.jpg":"9552b5832d19","turfN.jpg":"5ec030a10e70","manchester.jpg":"3d2959dc5f31","premier.png":"ff0be60f56a9","coventry.png":"60d51beac5a0","fixture.png":"99f1de2ef0e9","apron.png":"86be10b5b3d2","match.jpg":"05ed1cdf25ba","europe.png":"c8ee37496a32","oak.jpg":"46f939c25de0","touchline.png":"1c62650584ef","frontage.png":"5ac3a17c3024","hide.jpg":"00b820f657a7","stairs.png":"c99d1ff3419a","pennant.png":"0e17cb05cf0b","foliage.webp":"0668a050c6e7","woodland.jpg":"8e6cd68dabaa","vantage.webp":"c32c626f532f","hd/hide.jpg":"6383920b43d9","hd/oak.jpg":"e129d1f75d5b","hd/steel.jpg":"cfcecef446ce","hd/steelN.jpg":"281025b62c19","hd/stone.jpg":"42f69604dd5c","hd/stoneN.jpg":"2f101686cc7b","hd/turf.jpg":"94eba8512691","hd/turfN.jpg":"bd483ededddc","hd/wall.jpg":"6ec90373d102","hd/wallN.jpg":"8a1d6c7e29aa","s-manchester.jpg":"793c61cdd9e6","s-breaks-log.jpg":"ce1be1deb08a","s-sky-log.jpg":"257a8d852ce0","s-gold-log.jpg":"739e966ac876","s-overcast-log.jpg":"ef166d10f34a","s-pitch.jpg":"4a874012f5cd","s-perimeter.png":"74870fe7b09e","s-atlas.png":"92e110af2521","s-frontage.png":"301bd2cd8be9","s-pennant.png":"3f90afdc33e2","s-stairs.png":"7b5e9aaddce8","s-touchline.png":"3982c9733edd","s-foliage.webp":"f93093ee71c3","s-premier.png":"33d893f09f31","s-fixture.png":"79f765012e4c","s-apron.png":"5bd623bf6d67","s-europe.png":"97d74c773a35","s-match.jpg":"a00e9473410f","s-fieldlight.png":"547538c9c6b6","etihad.stad":"9438dcd0045b"}});var Gh=sp((zh,Vh)=>{ye();var Bh=(function(){var n=function(b,M){var v=236,S=17,_=b,p=t[M],y=null,T=0,E=null,I=[],D={},P=function(B,q){T=_*4+17,y=(function(z){for(var k=new Array(z),K=0;K<z;K+=1){k[K]=new Array(z);for(var oe=0;oe<z;oe+=1)k[K][oe]=null}return k})(T),U(0,0),U(T-7,0),U(0,T-7),W(),X(),O(B,q),_>=7&&Y(B),E==null&&(E=ge(_,p,I)),j(E,q)},U=function(B,q){for(var z=-1;z<=7;z+=1)if(!(B+z<=-1||T<=B+z))for(var k=-1;k<=7;k+=1)q+k<=-1||T<=q+k||(0<=z&&z<=6&&(k==0||k==6)||0<=k&&k<=6&&(z==0||z==6)||2<=z&&z<=4&&2<=k&&k<=4?y[B+z][q+k]=!0:y[B+z][q+k]=!1)},V=function(){for(var B=0,q=0,z=0;z<8;z+=1){P(!0,z);var k=s.getLostPoint(D);(z==0||B>k)&&(B=k,q=z)}return q},X=function(){for(var B=8;B<T-8;B+=1)y[B][6]==null&&(y[B][6]=B%2==0);for(var q=8;q<T-8;q+=1)y[6][q]==null&&(y[6][q]=q%2==0)},W=function(){for(var B=s.getPatternPosition(_),q=0;q<B.length;q+=1)for(var z=0;z<B.length;z+=1){var k=B[q],K=B[z];if(y[k][K]==null)for(var oe=-2;oe<=2;oe+=1)for(var ae=-2;ae<=2;ae+=1)oe==-2||oe==2||ae==-2||ae==2||oe==0&&ae==0?y[k+oe][K+ae]=!0:y[k+oe][K+ae]=!1}},Y=function(B){for(var q=s.getBCHTypeNumber(_),z=0;z<18;z+=1){var k=!B&&(q>>z&1)==1;y[Math.floor(z/3)][z%3+T-8-3]=k}for(var z=0;z<18;z+=1){var k=!B&&(q>>z&1)==1;y[z%3+T-8-3][Math.floor(z/3)]=k}},O=function(B,q){for(var z=p<<3|q,k=s.getBCHTypeInfo(z),K=0;K<15;K+=1){var oe=!B&&(k>>K&1)==1;K<6?y[K][8]=oe:K<8?y[K+1][8]=oe:y[T-15+K][8]=oe}for(var K=0;K<15;K+=1){var oe=!B&&(k>>K&1)==1;K<8?y[8][T-K-1]=oe:K<9?y[8][15-K-1+1]=oe:y[8][15-K-1]=oe}y[T-8][8]=!B},j=function(B,q){for(var z=-1,k=T-1,K=7,oe=0,ae=s.getMaskFunction(q),me=T-1;me>0;me-=2)for(me==6&&(me-=1);;){for(var Le=0;Le<2;Le+=1)if(y[k][me-Le]==null){var Fe=!1;oe<B.length&&(Fe=(B[oe]>>>K&1)==1);var Re=ae(k,me-Le);Re&&(Fe=!Fe),y[k][me-Le]=Fe,K-=1,K==-1&&(oe+=1,K=7)}if(k+=z,k<0||T<=k){k-=z,z=-z;break}}},re=function(B,q){for(var z=0,k=0,K=0,oe=new Array(q.length),ae=new Array(q.length),me=0;me<q.length;me+=1){var Le=q[me].dataCount,Fe=q[me].totalCount-Le;k=Math.max(k,Le),K=Math.max(K,Fe),oe[me]=new Array(Le);for(var Re=0;Re<oe[me].length;Re+=1)oe[me][Re]=255&B.getBuffer()[Re+z];z+=Le;var et=s.getErrorCorrectPolynomial(Fe),pt=a(oe[me],et.getLength()-1),ht=pt.mod(et);ae[me]=new Array(et.getLength()-1);for(var Re=0;Re<ae[me].length;Re+=1){var Xt=Re+ht.getLength()-ae[me].length;ae[me][Re]=Xt>=0?ht.getAt(Xt):0}}for(var mt=0,Re=0;Re<q.length;Re+=1)mt+=q[Re].totalCount;for(var Pt=new Array(mt),Ft=0,Re=0;Re<k;Re+=1)for(var me=0;me<q.length;me+=1)Re<oe[me].length&&(Pt[Ft]=oe[me][Re],Ft+=1);for(var Re=0;Re<K;Re+=1)for(var me=0;me<q.length;me+=1)Re<ae[me].length&&(Pt[Ft]=ae[me][Re],Ft+=1);return Pt},ge=function(B,q,z){for(var k=o.getRSBlocks(B,q),K=c(),oe=0;oe<z.length;oe+=1){var ae=z[oe];K.put(ae.getMode(),4),K.put(ae.getLength(),s.getLengthInBits(ae.getMode(),B)),ae.write(K)}for(var me=0,oe=0;oe<k.length;oe+=1)me+=k[oe].dataCount;if(K.getLengthInBits()>me*8)throw"code length overflow. ("+K.getLengthInBits()+">"+me*8+")";for(K.getLengthInBits()+4<=me*8&&K.put(0,4);K.getLengthInBits()%8!=0;)K.putBit(!1);for(;!(K.getLengthInBits()>=me*8||(K.put(v,8),K.getLengthInBits()>=me*8));)K.put(S,8);return re(K,k)};D.addData=function(B,q){q=q||"Byte";var z=null;switch(q){case"Numeric":z=l(B);break;case"Alphanumeric":z=u(B);break;case"Byte":z=d(B);break;case"Kanji":z=h(B);break;default:throw"mode:"+q}I.push(z),E=null},D.isDark=function(B,q){if(B<0||T<=B||q<0||T<=q)throw B+","+q;return y[B][q]},D.getModuleCount=function(){return T},D.make=function(){if(_<1){for(var B=1;B<40;B++){for(var q=o.getRSBlocks(B,p),z=c(),k=0;k<I.length;k++){var K=I[k];z.put(K.getMode(),4),z.put(K.getLength(),s.getLengthInBits(K.getMode(),B)),K.write(z)}for(var oe=0,k=0;k<q.length;k++)oe+=q[k].dataCount;if(z.getLengthInBits()<=oe*8)break}_=B}P(!1,V())},D.createTableTag=function(B,q){B=B||2,q=typeof q>"u"?B*4:q;var z="";z+='<table style="',z+=" border-width: 0px; border-style: none;",z+=" border-collapse: collapse;",z+=" padding: 0px; margin: "+q+"px;",z+='">',z+="<tbody>";for(var k=0;k<D.getModuleCount();k+=1){z+="<tr>";for(var K=0;K<D.getModuleCount();K+=1)z+='<td style="',z+=" border-width: 0px; border-style: none;",z+=" border-collapse: collapse;",z+=" padding: 0px; margin: 0px;",z+=" width: "+B+"px;",z+=" height: "+B+"px;",z+=" background-color: ",z+=D.isDark(k,K)?"#000000":"#ffffff",z+=";",z+='"/>';z+="</tr>"}return z+="</tbody>",z+="</table>",z},D.createSvgTag=function(B,q,z,k){var K={};typeof arguments[0]=="object"&&(K=arguments[0],B=K.cellSize,q=K.margin,z=K.alt,k=K.title),B=B||2,q=typeof q>"u"?B*4:q,z=typeof z=="string"?{text:z}:z||{},z.text=z.text||null,z.id=z.text?z.id||"qrcode-description":null,k=typeof k=="string"?{text:k}:k||{},k.text=k.text||null,k.id=k.text?k.id||"qrcode-title":null;var oe=D.getModuleCount()*B+q*2,ae,me,Le,Fe,Re="",et;for(et="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",Re+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Re+=K.scalable?"":' width="'+oe+'px" height="'+oe+'px"',Re+=' viewBox="0 0 '+oe+" "+oe+'" ',Re+=' preserveAspectRatio="xMinYMin meet"',Re+=k.text||z.text?' role="img" aria-labelledby="'+De([k.id,z.id].join(" ").trim())+'"':"",Re+=">",Re+=k.text?'<title id="'+De(k.id)+'">'+De(k.text)+"</title>":"",Re+=z.text?'<description id="'+De(z.id)+'">'+De(z.text)+"</description>":"",Re+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Re+='<path d="',Le=0;Le<D.getModuleCount();Le+=1)for(Fe=Le*B+q,ae=0;ae<D.getModuleCount();ae+=1)D.isDark(Le,ae)&&(me=ae*B+q,Re+="M"+me+","+Fe+et);return Re+='" stroke="transparent" fill="black"/>',Re+="</svg>",Re},D.createDataURL=function(B,q){B=B||2,q=typeof q>"u"?B*4:q;var z=D.getModuleCount()*B+q*2,k=q,K=z-q;return m(z,z,function(oe,ae){if(k<=oe&&oe<K&&k<=ae&&ae<K){var me=Math.floor((oe-k)/B),Le=Math.floor((ae-k)/B);return D.isDark(Le,me)?0:1}else return 1})},D.createImgTag=function(B,q,z){B=B||2,q=typeof q>"u"?B*4:q;var k=D.getModuleCount()*B+q*2,K="";return K+="<img",K+=' src="',K+=D.createDataURL(B,q),K+='"',K+=' width="',K+=k,K+='"',K+=' height="',K+=k,K+='"',z&&(K+=' alt="',K+=De(z),K+='"'),K+="/>",K};var De=function(B){for(var q="",z=0;z<B.length;z+=1){var k=B.charAt(z);switch(k){case"<":q+="&lt;";break;case">":q+="&gt;";break;case"&":q+="&amp;";break;case'"':q+="&quot;";break;default:q+=k;break}}return q},ee=function(B){var q=1;B=typeof B>"u"?q*2:B;var z=D.getModuleCount()*q+B*2,k=B,K=z-B,oe,ae,me,Le,Fe,Re={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},et={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},pt="";for(oe=0;oe<z;oe+=2){for(me=Math.floor((oe-k)/q),Le=Math.floor((oe+1-k)/q),ae=0;ae<z;ae+=1)Fe="\u2588",k<=ae&&ae<K&&k<=oe&&oe<K&&D.isDark(me,Math.floor((ae-k)/q))&&(Fe=" "),k<=ae&&ae<K&&k<=oe+1&&oe+1<K&&D.isDark(Le,Math.floor((ae-k)/q))?Fe+=" ":Fe+="\u2588",pt+=B<1&&oe+1>=K?et[Fe]:Re[Fe];pt+=`
`}return z%2&&B>0?pt.substring(0,pt.length-z-1)+Array(z+1).join("\u2580"):pt.substring(0,pt.length-1)};return D.createASCII=function(B,q){if(B=B||1,B<2)return ee(q);B-=1,q=typeof q>"u"?B*2:q;var z=D.getModuleCount()*B+q*2,k=q,K=z-q,oe,ae,me,Le,Fe=Array(B+1).join("\u2588\u2588"),Re=Array(B+1).join("  "),et="",pt="";for(oe=0;oe<z;oe+=1){for(me=Math.floor((oe-k)/B),pt="",ae=0;ae<z;ae+=1)Le=1,k<=ae&&ae<K&&k<=oe&&oe<K&&D.isDark(me,Math.floor((ae-k)/B))&&(Le=0),pt+=Le?Fe:Re;for(me=0;me<B;me+=1)et+=pt+`
`}return et.substring(0,et.length-1)},D.renderTo2dContext=function(B,q){q=q||2;for(var z=D.getModuleCount(),k=0;k<z;k++)for(var K=0;K<z;K++)B.fillStyle=D.isDark(k,K)?"black":"white",B.fillRect(k*q,K*q,q,q)},D};n.stringToBytesFuncs={default:function(b){for(var M=[],v=0;v<b.length;v+=1){var S=b.charCodeAt(v);M.push(S&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,M){var v=(function(){for(var _=w(b),p=function(){var X=_.read();if(X==-1)throw"eof";return X},y=0,T={};;){var E=_.read();if(E==-1)break;var I=p(),D=p(),P=p(),U=String.fromCharCode(E<<8|I),V=D<<8|P;T[U]=V,y+=1}if(y!=M)throw y+" != "+M;return T})(),S=63;return function(_){for(var p=[],y=0;y<_.length;y+=1){var T=_.charCodeAt(y);if(T<128)p.push(T);else{var E=v[_.charAt(y)];typeof E=="number"?(E&255)==E?p.push(E):(p.push(E>>>8),p.push(E&255)):p.push(S)}}return p}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,v=7973,S=21522,_={},p=function(y){for(var T=0;y!=0;)T+=1,y>>>=1;return T};return _.getBCHTypeInfo=function(y){for(var T=y<<10;p(T)-p(M)>=0;)T^=M<<p(T)-p(M);return(y<<10|T)^S},_.getBCHTypeNumber=function(y){for(var T=y<<12;p(T)-p(v)>=0;)T^=v<<p(T)-p(v);return y<<12|T},_.getPatternPosition=function(y){return b[y-1]},_.getMaskFunction=function(y){switch(y){case i.PATTERN000:return function(T,E){return(T+E)%2==0};case i.PATTERN001:return function(T,E){return T%2==0};case i.PATTERN010:return function(T,E){return E%3==0};case i.PATTERN011:return function(T,E){return(T+E)%3==0};case i.PATTERN100:return function(T,E){return(Math.floor(T/2)+Math.floor(E/3))%2==0};case i.PATTERN101:return function(T,E){return T*E%2+T*E%3==0};case i.PATTERN110:return function(T,E){return(T*E%2+T*E%3)%2==0};case i.PATTERN111:return function(T,E){return(T*E%3+(T+E)%2)%2==0};default:throw"bad maskPattern:"+y}},_.getErrorCorrectPolynomial=function(y){for(var T=a([1],0),E=0;E<y;E+=1)T=T.multiply(a([1,r.gexp(E)],0));return T},_.getLengthInBits=function(y,T){if(1<=T&&T<10)switch(y){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+y}else if(T<27)switch(y){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+y}else if(T<41)switch(y){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+y}else throw"type:"+T},_.getLostPoint=function(y){for(var T=y.getModuleCount(),E=0,I=0;I<T;I+=1)for(var D=0;D<T;D+=1){for(var P=0,U=y.isDark(I,D),V=-1;V<=1;V+=1)if(!(I+V<0||T<=I+V))for(var X=-1;X<=1;X+=1)D+X<0||T<=D+X||V==0&&X==0||U==y.isDark(I+V,D+X)&&(P+=1);P>5&&(E+=3+P-5)}for(var I=0;I<T-1;I+=1)for(var D=0;D<T-1;D+=1){var W=0;y.isDark(I,D)&&(W+=1),y.isDark(I+1,D)&&(W+=1),y.isDark(I,D+1)&&(W+=1),y.isDark(I+1,D+1)&&(W+=1),(W==0||W==4)&&(E+=3)}for(var I=0;I<T;I+=1)for(var D=0;D<T-6;D+=1)y.isDark(I,D)&&!y.isDark(I,D+1)&&y.isDark(I,D+2)&&y.isDark(I,D+3)&&y.isDark(I,D+4)&&!y.isDark(I,D+5)&&y.isDark(I,D+6)&&(E+=40);for(var D=0;D<T;D+=1)for(var I=0;I<T-6;I+=1)y.isDark(I,D)&&!y.isDark(I+1,D)&&y.isDark(I+2,D)&&y.isDark(I+3,D)&&y.isDark(I+4,D)&&!y.isDark(I+5,D)&&y.isDark(I+6,D)&&(E+=40);for(var Y=0,D=0;D<T;D+=1)for(var I=0;I<T;I+=1)y.isDark(I,D)&&(Y+=1);var O=Math.abs(100*Y/T/T-50)/5;return E+=O*10,E},_})(),r=(function(){for(var b=new Array(256),M=new Array(256),v=0;v<8;v+=1)b[v]=1<<v;for(var v=8;v<256;v+=1)b[v]=b[v-4]^b[v-5]^b[v-6]^b[v-8];for(var v=0;v<255;v+=1)M[b[v]]=v;var S={};return S.glog=function(_){if(_<1)throw"glog("+_+")";return M[_]},S.gexp=function(_){for(;_<0;)_+=255;for(;_>=256;)_-=255;return b[_]},S})();function a(b,M){if(typeof b.length>"u")throw b.length+"/"+M;var v=(function(){for(var _=0;_<b.length&&b[_]==0;)_+=1;for(var p=new Array(b.length-_+M),y=0;y<b.length-_;y+=1)p[y]=b[y+_];return p})(),S={};return S.getAt=function(_){return v[_]},S.getLength=function(){return v.length},S.multiply=function(_){for(var p=new Array(S.getLength()+_.getLength()-1),y=0;y<S.getLength();y+=1)for(var T=0;T<_.getLength();T+=1)p[y+T]^=r.gexp(r.glog(S.getAt(y))+r.glog(_.getAt(T)));return a(p,0)},S.mod=function(_){if(S.getLength()-_.getLength()<0)return S;for(var p=r.glog(S.getAt(0))-r.glog(_.getAt(0)),y=new Array(S.getLength()),T=0;T<S.getLength();T+=1)y[T]=S.getAt(T);for(var T=0;T<_.getLength();T+=1)y[T]^=r.gexp(r.glog(_.getAt(T))+p);return a(y,0).mod(_)},S}var o=(function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(_,p){var y={};return y.totalCount=_,y.dataCount=p,y},v={},S=function(_,p){switch(p){case t.L:return b[(_-1)*4+0];case t.M:return b[(_-1)*4+1];case t.Q:return b[(_-1)*4+2];case t.H:return b[(_-1)*4+3];default:return}};return v.getRSBlocks=function(_,p){var y=S(_,p);if(typeof y>"u")throw"bad rs block @ typeNumber:"+_+"/errorCorrectionLevel:"+p;for(var T=y.length/3,E=[],I=0;I<T;I+=1)for(var D=y[I*3+0],P=y[I*3+1],U=y[I*3+2],V=0;V<D;V+=1)E.push(M(P,U));return E},v})(),c=function(){var b=[],M=0,v={};return v.getBuffer=function(){return b},v.getAt=function(S){var _=Math.floor(S/8);return(b[_]>>>7-S%8&1)==1},v.put=function(S,_){for(var p=0;p<_;p+=1)v.putBit((S>>>_-p-1&1)==1)},v.getLengthInBits=function(){return M},v.putBit=function(S){var _=Math.floor(M/8);b.length<=_&&b.push(0),S&&(b[_]|=128>>>M%8),M+=1},v},l=function(b){var M=e.MODE_NUMBER,v=b,S={};S.getMode=function(){return M},S.getLength=function(y){return v.length},S.write=function(y){for(var T=v,E=0;E+2<T.length;)y.put(_(T.substring(E,E+3)),10),E+=3;E<T.length&&(T.length-E==1?y.put(_(T.substring(E,E+1)),4):T.length-E==2&&y.put(_(T.substring(E,E+2)),7))};var _=function(y){for(var T=0,E=0;E<y.length;E+=1)T=T*10+p(y.charAt(E));return T},p=function(y){if("0"<=y&&y<="9")return y.charCodeAt(0)-48;throw"illegal char :"+y};return S},u=function(b){var M=e.MODE_ALPHA_NUM,v=b,S={};S.getMode=function(){return M},S.getLength=function(p){return v.length},S.write=function(p){for(var y=v,T=0;T+1<y.length;)p.put(_(y.charAt(T))*45+_(y.charAt(T+1)),11),T+=2;T<y.length&&p.put(_(y.charAt(T)),6)};var _=function(p){if("0"<=p&&p<="9")return p.charCodeAt(0)-48;if("A"<=p&&p<="Z")return p.charCodeAt(0)-65+10;switch(p){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+p}};return S},d=function(b){var M=e.MODE_8BIT_BYTE,v=b,S=n.stringToBytes(b),_={};return _.getMode=function(){return M},_.getLength=function(p){return S.length},_.write=function(p){for(var y=0;y<S.length;y+=1)p.put(S[y],8)},_},h=function(b){var M=e.MODE_KANJI,v=b,S=n.stringToBytesFuncs.SJIS;if(!S)throw"sjis not supported.";(function(y,T){var E=S(y);if(E.length!=2||(E[0]<<8|E[1])!=T)throw"sjis not supported."})("\u53CB",38726);var _=S(b),p={};return p.getMode=function(){return M},p.getLength=function(y){return~~(_.length/2)},p.write=function(y){for(var T=_,E=0;E+1<T.length;){var I=(255&T[E])<<8|255&T[E+1];if(33088<=I&&I<=40956)I-=33088;else if(57408<=I&&I<=60351)I-=49472;else throw"illegal char at "+(E+1)+"/"+I;I=(I>>>8&255)*192+(I&255),y.put(I,13),E+=2}if(E<T.length)throw"illegal char at "+(E+1)},p},g=function(){var b=[],M={};return M.writeByte=function(v){b.push(v&255)},M.writeShort=function(v){M.writeByte(v),M.writeByte(v>>>8)},M.writeBytes=function(v,S,_){S=S||0,_=_||v.length;for(var p=0;p<_;p+=1)M.writeByte(v[p+S])},M.writeString=function(v){for(var S=0;S<v.length;S+=1)M.writeByte(v.charCodeAt(S))},M.toByteArray=function(){return b},M.toString=function(){var v="";v+="[";for(var S=0;S<b.length;S+=1)S>0&&(v+=","),v+=b[S];return v+="]",v},M},x=function(){var b=0,M=0,v=0,S="",_={},p=function(T){S+=String.fromCharCode(y(T&63))},y=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return _.writeByte=function(T){for(b=b<<8|T&255,M+=8,v+=1;M>=6;)p(b>>>M-6),M-=6},_.flush=function(){if(M>0&&(p(b<<6-M),b=0,M=0),v%3!=0)for(var T=3-v%3,E=0;E<T;E+=1)S+="="},_.toString=function(){return S},_},w=function(b){var M=b,v=0,S=0,_=0,p={};p.read=function(){for(;_<8;){if(v>=M.length){if(_==0)return-1;throw"unexpected end of file./"+_}var T=M.charAt(v);if(v+=1,T=="=")return _=0,-1;if(T.match(/^\s$/))continue;S=S<<6|y(T.charCodeAt(0)),_+=6}var E=S>>>_-8&255;return _-=8,E};var y=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return p},f=function(b,M){var v=b,S=M,_=new Array(b*M),p={};p.setPixel=function(I,D,P){_[D*v+I]=P},p.write=function(I){I.writeString("GIF87a"),I.writeShort(v),I.writeShort(S),I.writeByte(128),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(0),I.writeByte(255),I.writeByte(255),I.writeByte(255),I.writeString(","),I.writeShort(0),I.writeShort(0),I.writeShort(v),I.writeShort(S),I.writeByte(0);var D=2,P=T(D);I.writeByte(D);for(var U=0;P.length-U>255;)I.writeByte(255),I.writeBytes(P,U,255),U+=255;I.writeByte(P.length-U),I.writeBytes(P,U,P.length-U),I.writeByte(0),I.writeString(";")};var y=function(I){var D=I,P=0,U=0,V={};return V.write=function(X,W){if(X>>>W)throw"length over";for(;P+W>=8;)D.writeByte(255&(X<<P|U)),W-=8-P,X>>>=8-P,U=0,P=0;U=X<<P|U,P=P+W},V.flush=function(){P>0&&D.writeByte(U)},V},T=function(I){for(var D=1<<I,P=(1<<I)+1,U=I+1,V=E(),X=0;X<D;X+=1)V.add(String.fromCharCode(X));V.add(String.fromCharCode(D)),V.add(String.fromCharCode(P));var W=g(),Y=y(W);Y.write(D,U);var O=0,j=String.fromCharCode(_[O]);for(O+=1;O<_.length;){var re=String.fromCharCode(_[O]);O+=1,V.contains(j+re)?j=j+re:(Y.write(V.indexOf(j),U),V.size()<4095&&(V.size()==1<<U&&(U+=1),V.add(j+re)),j=re)}return Y.write(V.indexOf(j),U),Y.write(P,U),Y.flush(),W.toByteArray()},E=function(){var I={},D=0,P={};return P.add=function(U){if(P.contains(U))throw"dup key:"+U;I[U]=D,D+=1},P.size=function(){return D},P.indexOf=function(U){return I[U]},P.contains=function(U){return typeof I[U]<"u"},P};return p},m=function(b,M,v){for(var S=f(b,M),_=0;_<M;_+=1)for(var p=0;p<b;p+=1)S.setPixel(p,_,v(p,_));var y=g();S.write(y);for(var T=x(),E=y.toByteArray(),I=0;I<E.length;I+=1)T.writeByte(E[I]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Bh.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?i.push(r):r<2048?i.push(192|r>>6,128|r&63):r<55296||r>=57344?i.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),i.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return i}return e(n)}})();(function(n){typeof define=="function"&&define.amd?define([],n):typeof zh=="object"&&(Vh.exports=n())})(function(){return Bh})});ye();ye();var Wh=ap(Gh(),1),Rt=n=>document.getElementById(n),El="#9fd8fa",Hh="#f8fdff",qh="#081e39",Cl='"PingFang SC","Microsoft Yahei",system-ui,sans-serif',lp={day:"\u65E5\u5149",night:"\u591C\u573A",gold:"\u9EC4\u660F",dawn:"\u6668\u5149",cloud:"\u9634\u5929",breaks:"\u4E91\u9699\u5149"};function cp(n){let e=(0,Wh.default)(0,"M");e.addData(n),e.make();let t=e.getModuleCount(),i=document.createElement("canvas"),s=10;i.width=i.height=(t+8)*s;let r=i.getContext("2d");r.fillStyle="#fff",r.fillRect(0,0,i.width,i.height),r.fillStyle=qh;for(let a=0;a<t;a++)for(let o=0;o<t;o++)e.isDark(a,o)&&r.fillRect((4+o)*s,(4+a)*s,s,s);return{c:i,n:t+8}}function hp(n,e){let t=document.createElement("canvas"),i=n.canvas,s=1560,r=Math.max(690,Math.min(1580,Math.round(s*i.height/i.width)));t.width=s,t.height=r+462;let a=t.getContext("2d",{alpha:!1}),o=(b,M,v,S,_)=>{a.fillStyle=_,a.fillRect(b,M,v,S)},c=(b,M,v,S,_,p=1024)=>{a.fillStyle=_,a.font=S,a.fillText(b,M,v,p)};o(0,0,s,r+462,qh),a.imageSmoothingQuality="high",n.draw();let l=Math.max(s/i.width,r/i.height);a.drawImage(i,(s-l*i.width)*.5,(r-l*i.height)*.5,i.width*l,i.height*l),o(0,r,s,10,El);let u=document.querySelector("button.identity img");u.complete&&u.naturalWidth&&a.drawImage(u,59,r+63,116,116),c("ETIHAD STADIUM",201,r+128,"800 81px Con,sans-serif",Hh);let d=n.observation,h=d?d.date.replaceAll("-",".")+"  "+String(Math.floor(d.minutes/60)).padStart(2,"0")+":"+String(d.minutes%60).padStart(2,"0"):lp[n.timeOfDay]||"";c("MANCHESTER    /    2026\u201327     \u2022     3D FAN TOUR",204,r+170,"600 29px Num,sans-serif",El);let g=Rt("location").textContent,x=Rt("locRow").textContent;c(g,60,r+272,"650 61px "+Cl,Hh,652),c([x,h].filter(Boolean).join("   \xB7   "),62,r+335,"500 38px "+Cl,El,1003),o(62,r+367,998,2,"#315372"),c("\u626B\u7801\u6253\u5F00\u8FD9\u4E2A\u89C6\u89D2     /     \u7403\u8FF7\u5236\u4F5C\uFF0C\u975E\u5165\u573A\u51ED\u8BC1",62,r+422,"500 31px "+Cl,"#c8dbe9"),a.imageSmoothingEnabled=!1;let w=Math.floor(354/e.n)*e.n,f=s-231-w*.5,m=r+235-w*.5;return o(s-460,r+51,2,361,"#315372"),a.drawImage(e.c,Math.round(f),Math.round(m),w,w),t}function Xh({url:n,w:e,host:t,inline:i,btn:s,copy:r,toast:a}){let o=n.slice(n.indexOf("#")),c=typeof navigator.share=="function";t.innerHTML='<div class="switcher shareModes"><button id="viewCard" aria-pressed="true" class="active">\u89C6\u89D2\u5361</button><button id="scanCard" aria-pressed="false">\u626B\u7801\u6253\u5F00</button></div><div id="postcard"><img id="gameCard" alt="\u5F53\u524D\u673A\u4F4D\u7684\u7403\u573A\u89C6\u89D2\u5361"><img id="codeCard" alt="\u626B\u7801\u8FDB\u5165\u7403\u573A" hidden></div><div class="cardOps"><a id="saveCard" download="Etihad-3D.jpg">\u4FDD\u5B58\u89C6\u89D2\u5361</a>'+(c?'<button id="nativeShare">\u7CFB\u7EDF\u5206\u4EAB</button>':"")+'</div><p class="small">\u670B\u53CB\u6253\u5F00\u94FE\u63A5\u6216\u626B\u63CF\u4E8C\u7EF4\u7801\uFF0C\u5C31\u80FD\u4ECE\u8FD9\u4E2A\u89C6\u89D2\u8FDB\u5165\u7403\u573A\u3002</p><input readonly id="shareField" aria-label="\u5F53\u524D\u89C6\u89D2\u94FE\u63A5"><button class="primary" data-act="copy">\u590D\u5236\u94FE\u63A5</button>'+(i?'<details class="privateCode"><summary>\u79BB\u7EBF\u4F20\u9012\u89C6\u89D2</summary><p class="small">\u628A\u89C6\u89D2\u7801\u548C\u7F51\u9875\u6587\u4EF6\u4E00\u8D77\u53D1\u7ED9\u670B\u53CB\u3002\u5728\u6B64\u7C98\u8D34\u89C6\u89D2\u7801\u6216\u5B8C\u6574\u94FE\u63A5\u5373\u53EF\u79BB\u7EBF\u6253\u5F00\u3002</p><input id="shareCode" aria-label="\u8F93\u5165\u89C6\u89D2\u7801" placeholder="#v=\u2026"><div class="actRow"><button id="copyCode">\u590D\u5236\u79BB\u7EBF\u7801</button>'+s("openCode","\u6253\u5F00\u89C6\u89D2","eye")+"</div></details>":""),Rt("shareField").value=n,Rt("shareField").onclick=()=>Rt("shareField").select(),i&&(Rt("copyCode").onclick=async()=>{await r(o)?a("\u5DF2\u590D\u5236\u79BB\u7EBF\u89C6\u89D2\u7801"):Rt("shareCode")&&(Rt("shareCode").value=o,Rt("shareCode").select(),a("\u8BF7\u590D\u5236\u9009\u4E2D\u7684\u89C6\u89D2\u7801"))}),c&&(Rt("nativeShare").onclick=async()=>{try{await navigator.share({title:"\u4F0A\u8482\u54C8\u5FB7\u7403\u573A \xB7 "+Rt("location").textContent,url:n})}catch(l){l.name!=="AbortError"&&a("\u53EF\u4EE5\u4F7F\u7528\u4E0B\u65B9\u7684\u590D\u5236\u94FE\u63A5")}});try{let l=cp(n),u=g=>{for(let[x,w]of[["viewCard",!g],["scanCard",g]])Rt(x).setAttribute("aria-pressed",String(w)),Rt(x).classList.toggle("active",w);Rt("codeCard").hidden=!g,Rt("gameCard").hidden=g};Rt("viewCard").onclick=()=>u(!1),Rt("scanCard").onclick=()=>u(!0),Rt("codeCard").src=l.c.toDataURL();let h=hp(e,l).toDataURL("image/jpeg",.962);Rt("gameCard").src=h,Rt("saveCard").href=h}catch{t.querySelector(".shareModes").remove(),Rt("postcard").remove(),t.querySelector(".cardOps").remove(),t.querySelector(".small").textContent="\u590D\u5236\u94FE\u63A5\u540E\uFF0C\u670B\u53CB\u5C31\u80FD\u4ECE\u8FD9\u4E2A\u89C6\u89D2\u8FDB\u5165\u7403\u573A\u3002"}}ye();ye();ye();ye();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bu=0,ic=1,wu=2;var Sr=1,Mu=2,Ls=3,Cn=0,Zt=1,rt=2,Zn=0,Ns=1,Tr=2,nc=3,sc=4,Su=5;var jn=100,Tu=101,Au=102,Eu=103,Cu=104,Ru=200,Iu=201,Pu=202,Du=203,rc=204,ac=205,Lu=206,Nu=207,Uu=208,Fu=209,Ou=210,ku=211,Bu=212,zu=213,Vu=214,Ea=0,Ca=1,Ra=2,Ms=3,Ia=4,Pa=5,Da=6,La=7,oc=0,Gu=1,Hu=2,ji=0,lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300,fn=301,Rn=302,Ar=303,Er=304,Ss=1e3,Wi=1001,Na=1002,$e=1003,eo=1004;var gc=1005;var yt=1006,Wu=1007;var ai=1008;var zt=1009,vc=1010,xc=1011,Us=1012,to=1013,It=1014,oi=1015,jt=1016,io=1017,no=1018,Jn=1020,yc=35902,_c=35899,bc=1021,wc=1022,li=1023,Xi=1026,Ji=1027,Fs=1028,so=1029,In=1030,ro=1031;var ao=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,Dr=37490,vo=37491,xo=37808,yo=37809,_o=37810,bo=37811,wo=37812,Mo=37813,So=37814,To=37815,Ao=37816,Eo=37817,Co=37818,Ro=37819,Io=37820,Po=37821,Do=36492,Lo=36494,No=36495,Uo=36283,Fo=36284,Lr=36285,Oo=36286;var lr=2300,Ua=2301,Sa=2302,Jl=2303,$l=2400,Kl=2401,Ql=2402;var qu=3200;var Mc=0,Xu=1,dn="",vi="srgb",cr="srgb-linear",hr="linear",xt="srgb";var Ta=7680;var Yu=519,Zu=512,ju=513,Ju=514,Sc=515,$u=516,Ku=517,Tc=518,Ac=519,Qu=35044,ci=35048;var Ec="300 es",Mi=2e3,ur=2001;function up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ts(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=Ts("canvas");return n.style.display="block",n}var Yh={},As=null;function Cc(...n){let e="THREE."+n.shift();As?As("log",e,...n):console.log(e,...n)}function tf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=tf(n);let e="THREE."+n.shift();if(As)As("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=tf(n);let e="THREE."+n.shift();if(As)As("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qi(...n){let e=n.join(" ");e in Yh||(Yh[e]=!0,qe(...n))}function nf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var sf={[Ea]:Ea,[Ra]:Da,[Ia]:Ia,[Ms]:Pa,[Ca]:Ca,[Da]:Ra,[La]:La,[Pa]:Ms},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,ar=Math.PI/180,Es=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Rc(n,e){return(n%e+e)%e}function pp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mp(n,e,t){return n!==e?(t-n)/(e-n):0}function or(n,e,t){return(1-t)*n+t*e}function gp(n,e,t,i){return or(n,e,1-Math.exp(-t*i))}function vp(n,e=1){return e-Math.abs(Rc(n,e*2)-e)}function xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _p(n,e){return n+Math.floor(Math.random()*(e-n+1))}function bp(n,e){return n+Math.random()*(e-n)}function wp(n){return n*(.5-Math.random())}function Mp(n){n!==void 0&&(Zh=n);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(n){return n*ar}function Tp(n){return n*Es}function Ap(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ep(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Nr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),g=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*h,o*l);break;case"YZY":n.set(c*h,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*h,o*u,o*l);break;case"XZX":n.set(o*u,c*x,c*g,o*l);break;case"YXY":n.set(c*g,o*u,c*x,o*l);break;case"ZYZ":n.set(c*x,c*g,o*u,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function af(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ai={DEG2RAD:ar,RAD2DEG:Es,generateUUID:Os,clamp:ot,euclideanModulo:Rc,mapLinear:pp,inverseLerp:mp,lerp:or,damp:gp,pingpong:vp,smoothstep:xp,smootherstep:yp,randInt:_p,randFloat:bp,randFloatSpread:wp,seededRandom:Mp,degToRad:Sp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Ep,floorPowerOfTwo:Nr,setQuaternionFromProperEuler:Cp,normalize:af,denormalize:rf},Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var Xe=Uc,Zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],g=r[a+1],x=r[a+2],w=r[a+3];if(d!==w||c!==h||l!==g||u!==x){let f=c*h+l*g+u*x+d*w;f<0&&(h=-h,g=-g,x=-x,w=-w,f=-f);let m=1-o;if(f<.9995){let b=Math.acos(f),M=Math.sin(b);m=Math.sin(m*b)/M,o=Math.sin(o*b)/M,c=c*m+h*o,l=l*m+g*o,u=u*m+x*o,d=d*m+w*o}else{c=c*m+h*o,l=l*m+g*o,u=u*m+x*o,d=d*m+w*o;let b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+u*d+c*g-l*h,e[t+1]=c*x+u*h+l*d-o*g,e[t+2]=l*x+u*g+o*h-c*d,e[t+3]=u*x-o*d-c*h-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),h=c(i/2),g=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*g*x,this._y=l*g*d-h*u*x,this._z=l*u*x+h*g*d,this._w=l*u*d-h*g*x;break;case"YXZ":this._x=h*u*d+l*g*x,this._y=l*g*d-h*u*x,this._z=l*u*x-h*g*d,this._w=l*u*d+h*g*x;break;case"ZXY":this._x=h*u*d-l*g*x,this._y=l*g*d+h*u*x,this._z=l*u*x+h*g*d,this._w=l*u*d-h*g*x;break;case"ZYX":this._x=h*u*d-l*g*x,this._y=l*g*d+h*u*x,this._z=l*u*x-h*g*d,this._w=l*u*d+h*g*x;break;case"YZX":this._x=h*u*d+l*g*x,this._y=l*g*d+h*u*x,this._z=l*u*x-h*g*d,this._w=l*u*d-h*g*x;break;case"XZY":this._x=h*u*d-l*g*x,this._y=l*g*d-h*u*x,this._z=l*u*x+h*g*d,this._w=l*u*d+h*g*x;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(u-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var H=Fc,Rl=new H,jh=new Zi,Oc=class Oc{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],g=i[5],x=i[8],w=s[0],f=s[3],m=s[6],b=s[1],M=s[4],v=s[7],S=s[2],_=s[5],p=s[8];return r[0]=a*w+o*b+c*S,r[3]=a*f+o*M+c*_,r[6]=a*m+o*v+c*p,r[1]=l*w+u*b+d*S,r[4]=l*f+u*M+d*_,r[7]=l*m+u*v+d*p,r[2]=h*w+g*b+x*S,r[5]=h*f+g*M+x*_,r[8]=h*m+g*v+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,g=l*r-a*c,x=t*d+i*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=d*w,e[1]=(s*l-u*i)*w,e[2]=(o*i-s*a)*w,e[3]=h*w,e[4]=(u*t-s*c)*w,e[5]=(s*r-o*t)*w,e[6]=g*w,e[7]=(i*c-l*t)*w,e[8]=(a*t-i*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var Ze=Oc,Il=new Ze,Jh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=cn(s.r),s.g=cn(s.g),s.b=cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:e,whitePoint:i,transfer:hr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var ct=Rp();function cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var os,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{os===void 0&&(os=Ts("canvas")),os.width=e.width,os.height=e.height;let s=os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cn(t[i]/255)*255):t[i]=cn(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Pp=0,Dl=new H,si=class n extends Yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=yt,a=ai,o=li,c=zt,l=n.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Os(),this.name="",this.source=new Cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=mc;si.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],g=c[5],x=c[9],w=c[2],f=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-w)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+w)<.1&&Math.abs(x+f)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(g+1)/2,S=(m+1)/2,_=(u+h)/4,p=(d+w)/4,y=(x+f)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=p/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=p/r,s=y/r),this.set(i,s,r,t),this}let b=Math.sqrt((f-x)*(f-x)+(d-w)*(d-w)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(f-x)/b,this.y=(d-w)/b,this.z=(h-u)/b,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var nt=kc,Oa=class extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_t=class extends Oa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fr=class extends si{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends si{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qa=class Qa{constructor(e,t,i,s,r,a,o,c,l,u,d,h,g,x,w,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,h,g,x,w,f)}set(e,t,i,s,r,a,o,c,l,u,d,h,g,x,w,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=g,m[7]=x,m[11]=w,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qa().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,g=a*d,x=o*u,w=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=g+x*l,t[5]=h-w*l,t[9]=-o*c,t[2]=w-h*l,t[6]=x+g*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,g=c*d,x=l*u,w=l*d;t[0]=h+w*o,t[4]=x*o-g,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=w+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,g=c*d,x=l*u,w=l*d;t[0]=h-w*o,t[4]=-a*d,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=w-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,g=a*d,x=o*u,w=o*d;t[0]=c*u,t[4]=x*l-g,t[8]=h*l+w,t[1]=c*d,t[5]=w*l+h,t[9]=g*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,g=a*l,x=o*c,w=o*l;t[0]=c*u,t[4]=w-h*d,t[8]=x*d+g,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=g*d+x,t[10]=h-w*d}else if(e.order==="XZY"){let h=a*c,g=a*l,x=o*c,w=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+w,t[5]=a*u,t[9]=g*d-x,t[2]=x*d-g,t[6]=o*u,t[10]=w*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Lp)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),yn.crossVectors(i,mi),yn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),yn.crossVectors(i,mi)),yn.normalize(),Kr.crossVectors(mi,yn),s[0]=yn.x,s[4]=Kr.x,s[8]=mi.x,s[1]=yn.y,s[5]=Kr.y,s[9]=mi.y,s[2]=yn.z,s[6]=Kr.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],g=i[13],x=i[2],w=i[6],f=i[10],m=i[14],b=i[3],M=i[7],v=i[11],S=i[15],_=s[0],p=s[4],y=s[8],T=s[12],E=s[1],I=s[5],D=s[9],P=s[13],U=s[2],V=s[6],X=s[10],W=s[14],Y=s[3],O=s[7],j=s[11],re=s[15];return r[0]=a*_+o*E+c*U+l*Y,r[4]=a*p+o*I+c*V+l*O,r[8]=a*y+o*D+c*X+l*j,r[12]=a*T+o*P+c*W+l*re,r[1]=u*_+d*E+h*U+g*Y,r[5]=u*p+d*I+h*V+g*O,r[9]=u*y+d*D+h*X+g*j,r[13]=u*T+d*P+h*W+g*re,r[2]=x*_+w*E+f*U+m*Y,r[6]=x*p+w*I+f*V+m*O,r[10]=x*y+w*D+f*X+m*j,r[14]=x*T+w*P+f*W+m*re,r[3]=b*_+M*E+v*U+S*Y,r[7]=b*p+M*I+v*V+S*O,r[11]=b*y+M*D+v*X+S*j,r[15]=b*T+M*P+v*W+S*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],g=e[14],x=e[3],w=e[7],f=e[11],m=e[15],b=c*g-l*h,M=o*g-l*d,v=o*h-c*d,S=a*g-l*u,_=a*h-c*u,p=a*d-o*u;return t*(w*b-f*M+m*v)-i*(x*b-f*S+m*_)+s*(x*M-w*S+m*p)-r*(x*v-w*_+f*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],g=e[11],x=e[12],w=e[13],f=e[14],m=e[15],b=t*o-i*a,M=t*c-s*a,v=t*l-r*a,S=i*c-s*o,_=i*l-r*o,p=s*l-r*c,y=u*w-d*x,T=u*f-h*x,E=u*m-g*x,I=d*f-h*w,D=d*m-g*w,P=h*m-g*f,U=b*P-M*D+v*I+S*E-_*T+p*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*P-c*D+l*I)*V,e[1]=(s*D-i*P-r*I)*V,e[2]=(w*p-f*_+m*S)*V,e[3]=(h*_-d*p-g*S)*V,e[4]=(c*E-a*P-l*T)*V,e[5]=(t*P-s*E+r*T)*V,e[6]=(f*v-x*p-m*M)*V,e[7]=(u*p-h*v+g*M)*V,e[8]=(a*D-o*E+l*y)*V,e[9]=(i*E-t*D-r*y)*V,e[10]=(x*_-w*v+m*b)*V,e[11]=(d*v-u*_-g*b)*V,e[12]=(o*T-a*I-c*y)*V,e[13]=(t*I-i*T+s*y)*V,e[14]=(w*M-x*S-f*b)*V,e[15]=(u*S-d*M+h*b)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,g=r*u,x=r*d,w=a*u,f=a*d,m=o*d,b=c*l,M=c*u,v=c*d,S=i.x,_=i.y,p=i.z;return s[0]=(1-(w+m))*S,s[1]=(g+v)*S,s[2]=(x-M)*S,s[3]=0,s[4]=(g-v)*_,s[5]=(1-(h+m))*_,s[6]=(f+b)*_,s[7]=0,s[8]=(x+M)*p,s[9]=(f-b)*p,s[10]=(1-(h+w))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),c=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let l=1/a,u=1/o,d=1/c;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,t.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Mi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),g=(i+s)/(i-s),x,w;if(c)x=r/(a-r),w=a*r/(a-r);else if(o===Mi)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===ur)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Mi,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),g=-(i+s)/(i-s),x,w;if(c)x=1/(a-r),w=a/(a-r);else if(o===Mi)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===ur)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qa.prototype.isMatrix4=!0;var Je=Qa,ls=new H,Di=new Je,Dp=new H(0,0,0),Lp=new H(1,1,1),yn=new H,Kr=new H,mi=new H,Kh=new Je,Qh=new Zi,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,eu=new H,cs=new Zi,sn=new Je,Qr=new H,er=new H,Up=new H,Fp=new Zi,tu=new H(1,0,0),iu=new H(0,1,0),nu=new H(0,0,1),su={type:"added"},Op={type:"removed"},hs={type:"childadded",child:null},Ll={type:"childremoved",child:null},Nl=!0,Ul=!0,qt=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Oi,i=new Zi,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ze}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qr.copy(e):Qr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(er,Qr,this.up):sn.lookAt(Qr,er,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(sn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),hs.child=e,this.dispatchEvent(hs),hs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};qt.DEFAULT_UP=new H(0,1,0);var Wn=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let w of e.hand.values()){let f=t.getJointPose(w,i),m=this._getHandJoint(l,w);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&h>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Rc(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return ct.workingToColorSpace(ti.copy(this),e),Math.round(ot(ti.r*255,0,255))*65536+Math.round(ot(ti.g*255,0,255))*256+Math.round(ot(ti.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(ti.copy(this),t);let i=ti.r,s=ti.g,r=ti.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=vi){ct.workingToColorSpace(ti.copy(this),e);let t=ti.r,i=ti.g,s=ti.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(Bn),Li.s===0&&(Li.h=Bn.h),Bn.s===0&&(Bn.h=Li.h);let i=or(Li.h,Bn.h,t),s=or(Li.s,Bn.s,t),r=or(Li.l,Bn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new st;st.NAMES=of;var ri=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new H,rn=new H,Ol=new H,an=new H,us=new H,fs=new H,ru=new H,kl=new H,Bl=new H,zl=new H,Vl=new nt,Gl=new nt,Hl=new nt,pr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),rn.subVectors(i,t),Ol.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(rn),c=Ni.dot(Ol),l=rn.dot(rn),u=rn.dot(Ol),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,g=(l*c-o*u)*h,x=(a*u-o*c)*h;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,an)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,an.x),c.addScaledVector(a,an.y),c.addScaledVector(o,an.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Vl.setScalar(0),Gl.setScalar(0),Hl.setScalar(0),Vl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,i),Hl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),rn.subVectors(e,t),Ni.cross(rn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Ni.cross(rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,i),fs.subVectors(r,i),kl.subVectors(e,i);let c=us.dot(kl),l=fs.dot(kl);if(c<=0&&l<=0)return t.copy(i);Bl.subVectors(e,s);let u=us.dot(Bl),d=fs.dot(Bl);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(us,a);zl.subVectors(e,r);let g=us.dot(zl),x=fs.dot(zl);if(x>=0&&g<=x)return t.copy(r);let w=g*l-c*x;if(w<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(fs,o);let f=u*x-g*d;if(f<=0&&d-u>=0&&g-x>=0)return ru.subVectors(r,s),o=(d-u)/(d-u+(g-x)),t.copy(s).addScaledVector(ru,o);let m=1/(f+w+h);return a=w*m,o=h*m,t.copy(i).addScaledVector(us,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),ta.subVectors(this.max,tr),ds.subVectors(e.a,tr),ps.subVectors(e.b,tr),ms.subVectors(e.c,tr),!Wl(Bp,ds,ps,ms,ta)))return!1;_n.subVectors(ps,ds),bn.subVectors(ms,ps),zn.subVectors(ds,ms);let t=[0,-_n.z,_n.y,0,-bn.z,bn.y,0,-zn.z,zn.y,_n.z,0,-_n.x,bn.z,0,-bn.x,zn.z,0,-zn.x,-_n.y,_n.x,0,-bn.y,bn.x,0,-zn.y,zn.x,0];return Wl(t,ds,ps,ms,ta)?(ia.crossVectors(_n,bn),t=[ia.x,ia.y,ia.z],Wl(t,ds,ps,ms,ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(on),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},on=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,ea=new hi,ds=new H,ps=new H,ms=new H,_n=new H,bn=new H,zn=new H,tr=new H,ta=new H,ia=new H,Vn=new H,Bp=[1,0,0,0,1,0,0,0,1];function Wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vn.fromArray(n,r);let o=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),c=e.dot(Vn),l=t.dot(Vn),u=i.dot(Vn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Lt=new H,na=new Xe,zp=0,kt=class extends Yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):af(e,this.array)}};var mr=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var gr=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vp=new hi,ir=new H,ql=new H,Mn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ql)),this.expandByPoint(ir.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,wi=new Je,Xl=new qt,gs=new H,gi=new hi,nr=new hi,Gi=new H,sa=new H,ra=new H,ui=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,i){return wi.makeTranslation(e,t,i),this.applyMatrix4(wi),this}scale(e,t,i){return wi.makeScale(e,t,i),this.applyMatrix4(wi),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,gi.min),ra.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(gi.min,nr.min),ra.addVectors(gi.max,nr.max),gi.expandByPoint(sa),gi.expandByPoint(ra)):(gi.expandByPoint(nr.min),gi.expandByPoint(nr.max))}gi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Gi.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(e,l),Gi.add(gs)),s=Math.max(s,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new H,c[T]=new H;let u=new H,d=new H,h=new H,g=new Xe,x=new Xe,w=new Xe,f=new H,m=new H;function b(T,E,I){l[T]=l[E]=l[I]=1,u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,I),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,E),w.fromBufferAttribute(r,I),d.sub(u),h.sub(u),x.sub(g),w.sub(g);let D=1/(x.x*w.y-w.x*x.y);isFinite(D)&&(f.copy(d).multiplyScalar(w.y).addScaledVector(h,-x.y).multiplyScalar(D),m.copy(h).multiplyScalar(x.x).addScaledVector(d,-w.x).multiplyScalar(D),o[T].add(f),o[E].add(f),o[I].add(f),c[T].add(m),c[E].add(m),c[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,E=M.length;T<E;++T){let I=M[T],D=I.start,P=I.count;for(let U=D,V=Math.min(e.count,D+P);U<V;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new H,S=new H,_=new H,p=new H;function y(T){_.fromBufferAttribute(s,T),p.copy(_);let E=o[T];v.copy(E),v.sub(_.multiplyScalar(_.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),S.crossVectors(p,E);let D=S.dot(c[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,D)}for(let T=0,E=i.count;T<E;++T)l[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,d=new H;if(e)for(let h=0,g=e.count;h<g;h+=3){let x=e.getX(h+0),w=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,w),l.fromBufferAttribute(i,f),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(w,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),g=0,x=0;for(let w=0,f=c.length;w<f;w++){o.isInterleavedBufferAttribute?g=c[w]*o.data.stride+o.offset:g=c[w]*u;for(let m=0;m<u;m++)h[x++]=l[g++]}return new kt(h,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],g=e(h,i);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let g=l[d];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,g=d.length;h<g;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new H,Hp=new H,Wp=new Ze,Fi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yl.subVectors(i,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wp.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qp=0,qn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Ns,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ln=new H,Zl=new H,aa=new H,oa=new H,Xn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ln.copy(this.origin).addScaledVector(this.direction,t),ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),c=-oa.dot(aa),l=oa.lengthSq(),u=Math.abs(1-a*a),d,h,g,x;if(u>0)if(d=a*c-o,h=a*o-c,x=r*u,d>=0)if(h>=-x)if(h<=x){let w=1/u;d*=w,h*=w,g=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+h*(h+2*c)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-c),r),g=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zl).addScaledVector(aa,h),g}intersectSphere(e,t){if(e.radius<0)return null;ln.subVectors(e.center,this.origin);let i=ln.dot(this.direction),s=ln.dot(ln)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ln)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,g=e.z-a.z,x=t.x-a.x,w=t.y-a.y,f=t.z-a.z,m=i.x-a.x,b=i.y-a.y,M=i.z-a.z,v=Math.abs(c),S=Math.abs(l),_=Math.abs(u),p,y,T,E,I,D,P,U,V,X,W,Y;if(v>=S&&v>=_?(T=c,D=d,V=x,Y=m,c>=0?(p=l,y=u,E=h,I=g,P=w,U=f,X=b,W=M):(p=u,y=l,E=g,I=h,P=f,U=w,X=M,W=b)):S>=_?(T=l,D=h,V=w,Y=b,l>=0?(p=u,y=c,E=g,I=d,P=f,U=x,X=M,W=m):(p=c,y=u,E=d,I=g,P=x,U=f,X=m,W=M)):(T=u,D=g,V=f,Y=M,u>=0?(p=c,y=l,E=d,I=h,P=x,U=w,X=m,W=b):(p=l,y=c,E=h,I=d,P=w,U=x,X=b,W=m)),T===0)return null;let O=p/T,j=y/T,re=1/T,ge=E-O*D,De=I-j*D,ee=P-O*V,B=U-j*V,q=X-O*Y,z=W-j*Y,k=q*B-z*ee,K=ge*z-De*q,oe=ee*De-B*ge;if(s){if(k<0||K<0||oe<0)return null}else if((k<0||K<0||oe<0)&&(k>0||K>0||oe>0))return null;let ae=k+K+oe;if(ae===0)return null;let me=re*(k*D+K*V+oe*Y);return(ae>0?me<0:me>0)?null:this.at(me/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Is=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new Je,Gn=new Xn,la=new Mn,ou=new H,ca=new H,ha=new H,ua=new H,lu=new H,cu=new H,hu=new H,fa=new Xe,da=new Xe,pa=new Xe,jl=new nt,ma=new nt,uu=new H,ga=new H,ft=class extends qt{constructor(e=new ui,t=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ma.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(jl.fromBufferAttribute(a[l],t),o?ma.addScaledVector(jl,d):ma.addScaledVector(jl.sub(i),d))}i.add(ma)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),Gn.copy(e.ray).recast(e.near),!(la.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(la,ou)===null||Gn.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(r).invert(),Gn.copy(e.ray).applyMatrix4(au),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=h.length;x<w;x++){let f=h[x],m=a[f.materialIndex],b=Math.max(f.start,g.start),M=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let v=b,S=M;v<S;v+=3){let _=o.getX(v),p=o.getX(v+1),y=o.getX(v+2);s=va(this,m,e,i,l,u,d,_,p,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),w=Math.min(o.count,g.start+g.count);for(let f=x,m=w;f<m;f+=3){let b=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);s=va(this,a,e,i,l,u,d,b,M,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,w=h.length;x<w;x++){let f=h[x],m=a[f.materialIndex],b=Math.max(f.start,g.start),M=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let v=b,S=M;v<S;v+=3){let _=v,p=v+1,y=v+2;s=va(this,m,e,i,l,u,d,_,p,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),w=Math.min(c.count,g.start+g.count);for(let f=x,m=w;f<m;f+=3){let b=f,M=f+1,v=f+2;s=va(this,a,e,i,l,u,d,b,M,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Xp(n,e,t,i,s,r,a,o){let c;if(e.side===Zt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Cn,o),c===null)return null;ga.copy(o),ga.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:n}}function va(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,ca),n.getVertexAttribute("position",c,ha),n.getVertexAttribute("position",l,ua);let u=Xp(n,e,t,i,ca,ha,ua,uu);if(u){let d=new H;pr.getBarycoord(uu,ca,ha,ua,d),s&&(n.getVertexAttribute("uv",o,fa),n.getVertexAttribute("uv",c,da),n.getVertexAttribute("uv",l,pa),u.uv=new Xe().addScaledVector(fa,d.x).addScaledVector(da,d.y).addScaledVector(pa,d.z)),r&&(n.getVertexAttribute("uv1",o,fa),n.getVertexAttribute("uv1",c,da),n.getVertexAttribute("uv1",l,pa),u.uv1=new Xe().addScaledVector(fa,d.x).addScaledVector(da,d.y).addScaledVector(pa,d.z)),a&&(n.getVertexAttribute("normal",o,lu),n.getVertexAttribute("normal",c,cu),n.getVertexAttribute("normal",l,hu),u.normal=new H().addScaledVector(lu,d.x).addScaledVector(cu,d.y).addScaledVector(hu,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new H,materialIndex:0};pr.getNormal(ca,ha,ua,h.normal),u.face=h,u.barycoord=d}return u}var Yn=class extends si{constructor(e=null,t=1,i=1,s,r,a,o,c,l=$e,u=$e,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var At=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new Je,fu=new Je,xa=[],du=new hi,Yp=new Je,sr=new ft,rr=new Mn,Si=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new At(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vs),du.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vs),rr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),fu.multiplyMatrices(i,vs),sr.matrixWorld=fu,sr.raycast(e,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new At(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(s*this.count),s,this.count,Fs,oi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hn=new Mn,Zp=new Xe(.5,.5),ya=new H,hn=class{constructor(e=new Fi,t=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],g=r[7],x=r[8],w=r[9],f=r[10],m=r[11],b=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,g-u,m-x,S-b).normalize(),s[1].setComponents(l+a,g+u,m+x,S+b).normalize(),s[2].setComponents(l+o,g+d,m+w,S+M).normalize(),s[3].setComponents(l-o,g-d,m-w,S-M).normalize(),i)s[4].setComponents(c,h,f,v).normalize(),s[5].setComponents(l-c,g-h,m-f,S-v).normalize();else if(s[4].setComponents(l-c,g-h,m-f,S-v).normalize(),t===Mi)s[5].setComponents(l+c,g+h,m+f,S+v).normalize();else if(t===ur)s[5].setComponents(c,h,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){Hn.center.set(0,0,0);let t=Zp.distanceTo(e.center);return Hn.radius=.7071067811865476+t,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new Je,Ba=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hn),i[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vr=class extends si{constructor(e=[],t=fn,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bt=class extends si{constructor(e,t,i=It,s,r,a,o=$e,c=$e,l,u=Xi,d=1){if(u!==Xi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xr=class extends Bt{constructor(e,t=It,i=fn,s,r,a=$e,o=$e,c,l=Xi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ps=class n extends ui{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function x(w,f,m,b,M,v,S,_,p,y,T){let E=v/p,I=S/y,D=v/2,P=S/2,U=_/2,V=p+1,X=y+1,W=0,Y=0,O=new H;for(let j=0;j<X;j++){let re=j*I-P;for(let ge=0;ge<V;ge++){let De=ge*E-D;O[w]=De*b,O[f]=re*M,O[m]=U,l.push(O.x,O.y,O.z),O[w]=0,O[f]=0,O[m]=_>0?1:-1,u.push(O.x,O.y,O.z),d.push(ge/p),d.push(1-j/y),W+=1}}for(let j=0;j<y;j++)for(let re=0;re<p;re++){let ge=h+re+V*j,De=h+re+V*(j+1),ee=h+(re+1)+V*(j+1),B=h+(re+1)+V*j;c.push(ge,De,B),c.push(De,ee,B),Y+=6}o.addGroup(g,Y,T),g+=Y,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var un=class n extends ui{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,g=[],x=[],w=[],f=[];for(let m=0;m<u;m++){let b=m*h-a;for(let M=0;M<l;M++){let v=M*d-r;x.push(v,-b,0),w.push(0,0,1),f.push(M/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let M=b+l*m,v=b+l*(m+1),S=b+1+l*(m+1),_=b+1+l*m;g.push(M,v,_),g.push(v,S,_)}this.setIndex(g),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(w,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class n extends ui{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new H,h=new H,g=[],x=[],w=[],f=[];for(let m=0;m<=i;m++){let b=[],M=m/i,v=a+M*o,S=e*Math.cos(v),_=Math.sqrt(e*e-S*S),p=0;m===0&&a===0?p=.5/t:m===i&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let T=y/t,E=s+T*r;d.x=-_*Math.cos(E),d.y=S,d.z=_*Math.sin(E),x.push(d.x,d.y,d.z),h.copy(d).normalize(),w.push(h.x,h.y,h.z),f.push(T+p,1-M),b.push(l++)}u.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let M=u[m][b+1],v=u[m][b],S=u[m+1][b],_=u[m+1][b+1];(m!==0||a>0)&&g.push(M,v,_),(m!==i-1||c<Math.PI)&&g.push(v,S,_)}this.setIndex(g),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(w,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $n(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mu(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=$n(n[t]);for(let s in i)e[s]=i[s]}return e}function mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var lf={clone:$n,merge:ii},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$n(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},za=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ti=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _a(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Sn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,o=2*t-i;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,c=2*i-t;break;case Ql:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),w=x*x,f=w*x,m=-h*f+2*h*w-h*x,b=(1+h)*f+(-1.5-2*h)*w+(-.5+h)*x+1,M=(-1-g)*f+(1.5+g)*w+.5*x,v=g*f-g*w;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+b*a[l+S]+M*a[c+S]+v*a[d+S];return r}},Ha=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Wa=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Sn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),w=1-x;for(let f=0;f!==o;++f)r[f]=a[l+f]*w+a[c+f]*x;return r}let h=o*2,g=e-1;for(let x=0;x!==o;++x){let w=a[l+x],f=a[c+x],m=g*h+x*2,b=d[m],M=d[m+1],v=e*h+x*2,S=u[v],_=u[v+1],p=Qp(i,t,b,S,s);r[x]=cf(p,w,M,_,f)}return r}};function cf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Kp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=cf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Kp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_a(e.settings)&&(i.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;_a(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_a(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){We("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){We("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){We("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,h=d-i,g=d+i;for(let x=0;x!==i;++x){let w=t[d+x];if(w!==t[h+x]||w!==t[g+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let g=0;g!==i;++g)t[h+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function vu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ua;var Tn=class extends xi{constructor(e,t,i){super(e,t,i)}};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=lr;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Xa.prototype.ValueTypeName="color";var Ya=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Zi.slerpFlat(r,0,a,l-o,a,l,c);return r}},br=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends xi{constructor(e,t,i){super(e,t,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=lr;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="vector";var Aa={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(xu(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!xu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function xu(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ja=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Ja,Ds=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,$a=class extends Ds{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Aa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ys.get(a);d===void 0&&(d=[],ys.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ts("img");function c(){u(),t&&t(this);let d=ys.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onLoad&&g.onLoad(this)}ys.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Aa.remove(`image:${e}`);let h=ys.get(this)||[];for(let g=0;g<h.length;g++){let x=h[g];x.onError&&x.onError(d)}ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Aa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wr=class extends Ds{constructor(e){super(e)}load(e,t,i,s){let r=new si,a=new $a(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ba=new H,wa=new Zi,Hi=new H,Mr=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,wa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ba,wa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,wa,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wn=new H,yu=new Xe,_u=new Xe,Yt=class extends Mr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-e/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-e/wn.z)}getViewSize(e,t){return this.getViewBounds(e,yu,_u),t.subVectors(_u,yu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fi=class extends Mr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var di=class extends ui{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var _s=-90,bs=1,En=class extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(_s,bs,e,t);s.layers=this.layers,this.add(s);let r=new Yt(_s,bs,e,t);r.layers=this.layers,this.add(r);let a=new Yt(_s,bs,e,t);a.layers=this.layers,this.add(a);let o=new Yt(_s,bs,e,t);o.layers=this.layers,this.add(o);let c=new Yt(_s,bs,e,t);c.layers=this.layers,this.add(c);let l=new Yt(_s,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ka=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",em=new RegExp("["+Dc+"]","g"),Lc="[^"+Dc+"]",tm="[^"+Dc.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Lc),nm=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),am=new RegExp("^"+im+nm+sm+rm+"$"),om=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],ec=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);om.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(i)||Ma.includes(t.objectIndex)||Ma.includes(s)||Ma.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;We("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ec;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var Bc=class Bc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var tc=Bc;function Nc(n,e,t,i){let s=lm(i);switch(t){case bc:return n*e;case Fs:return n*e/s.components*s.byteLength;case so:return n*e/s.components*s.byteLength;case In:return n*e*2/s.components*s.byteLength;case ro:return n*e*2/s.components*s.byteLength;case wc:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case ao:return n*e*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(n,16)*Math.max(e,8)/4;case oo:case co:return Math.max(n,8)*Math.max(e,8)/2;case uo:case fo:case mo:case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case Dr:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Do:case Lo:case No:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uo:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lr:case Oo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(n){switch(n){case zt:case vc:return{byteLength:1,components:1};case Us:case xc:case jt:return{byteLength:2,components:1};case io:case no:return{byteLength:2,components:4};case It:case to:case oi:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Df(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hm(n){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let d=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let x=1;x<h.length;x++){let w=h[g],f=h[x];f.start<=w.start+w.count+1?w.count=Math.max(w.count,f.start+f.count-w.start):(++g,h[g]=f)}h.length=g+1;for(let x=0,w=h.length;x<w;x++){let f=h[x];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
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
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:um,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:vm,aomap_pars_fragment:xm,batching_pars_vertex:ym,batching_vertex:_m,begin_vertex:bm,beginnormal_vertex:wm,bsdfs:Mm,iridescence_fragment:Sm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Dm,color_vertex:Lm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:km,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:Vm,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:jm,fog_pars_fragment:Jm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:v0,map_pars_fragment:x0,map_particle_fragment:y0,map_particle_pars_fragment:_0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:w0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:E0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:D0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:k0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:j0,skinbase_vertex:J0,skinning_pars_vertex:$0,skinning_vertex:K0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ig,tonemapping_pars_fragment:ng,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:ug,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:vg,distance_vert:xg,distance_frag:yg,equirect_vert:_g,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Eg,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Dg,meshphong_frag:Lg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:kg,points_frag:Bg,shadow_vert:zg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},Kn=class extends _t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Zn});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=yt),new En(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new En(1,10,null),this._boxMesh=new ft(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fn||e.mapping===Rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(n,e,t){return new Kn(n,{minFilter:ai,generateMipmaps:e,type:jt,colorSpace:cr,depthBuffer:t})}function Bs(n,e,t){return new Qe({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Zt,blending:Zn,depthTest:!1,depthWrite:!1})}function uf(n){return Bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Wg=256,df=256,qg=512,Gc=class{constructor(e){this._cubeMapGenerator=new zo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nr(6/r),16),Wg),o=Math.min(2*a,df),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vo(a,!1,!1),i.texture.minFilter=yt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xg());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fn||e.mapping===Rn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nr(s),df),qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ki={basic:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:ii([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:ii([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:ii([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:ii([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:ii([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:ii([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:ii([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:ii([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:ii([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:ii([Ae.common,Ae.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:ii([Ae.lights,Ae.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ki.physical={uniforms:ii([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ko={r:0,b:0,g:0},Yg=new Je,Lf=new Ze;Lf.set(-1,0,0,0,1,0,0,0,1);function Zg(n,e,t,i,s,r){let a=new st(0),o=s===!0?0:1,c,l,u=null,d=0,h=null,g=new WeakMap,x=null;function w(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let p=_.mapping;(p===fn||p===Rn||p===Ar||p===Er)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=f(S):_=e.get(_)}return _}function f(S){let _=S.background,p=g.get(S);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(S,p));let y=S.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==y){let T=_.image;if(!(T&&(_.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;x===null&&(x=new Gc(n)),p.renderTarget=x.fromTexture(_,y,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function m(S){let _=!1,p=w(S);p===null?M(a,o):p&&p.isColor&&(M(p,1),_=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(S,_){let p=w(_);p&&p.isCubeTexture?(l===void 0&&(l=new ft(new Ps(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:$n(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lf),l.material.toneMapped=ct.getTransfer(p.colorSpace)!==xt,(u!==p||d!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new ft(new un(2,2),new Qe({name:"BackgroundMaterial",uniforms:$n(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(p.colorSpace)!==xt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function M(S,_){S.getRGB(ko,Pc(n)),t.buffers.color.setClear(ko.r,ko.g,ko.b,_,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),o=_,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:b,dispose:v}}function jg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,D,P,U,V){let X=!1,W=d(I,U,P,D);r!==W&&(r=W,l(r.object)),X=g(I,U,P,V),X&&x(I,U,P,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(I,D,P,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,D,P,U){let V=U.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let W=I.isInstancedMesh===!0?I.id:0,Y=X[W];Y===void 0&&(Y={},X[W]=Y);let O=Y[P.id];O===void 0&&(O={},Y[P.id]=O);let j=O[V];return j===void 0&&(j=h(c()),O[V]=j),j}function h(I){let D=[],P=[],U=[];for(let V=0;V<t;V++)D[V]=0,P[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:U,object:I,attributes:{},index:null}}function g(I,D,P,U){let V=r.attributes,X=D.attributes,W=0,Y=P.getAttributes();for(let O in Y)if(Y[O].location>=0){let re=V[O],ge=X[O];if(ge===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function x(I,D,P,U){let V={},X=D.attributes,W=0,Y=P.getAttributes();for(let O in Y)if(Y[O].location>=0){let re=X[O];re===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),V[O]=ge,W++}r.attributes=V,r.attributesNum=W,r.index=U}function w(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function f(I){m(I,0)}function m(I,D){let P=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;P[I]=1,U[I]===0&&(n.enableVertexAttribArray(I),U[I]=1),V[I]!==D&&(n.vertexAttribDivisor(I,D),V[I]=D)}function b(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,U=D.length;P<U;P++)D[P]!==I[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function M(I,D,P,U,V,X,W){W===!0?n.vertexAttribIPointer(I,D,P,V,X):n.vertexAttribPointer(I,D,P,U,V,X)}function v(I,D,P,U){w();let V=U.attributes,X=P.getAttributes(),W=D.defaultAttributeValues;for(let Y in X){let O=X[Y];if(O.location>=0){let j=V[Y];if(j===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let re=j.normalized,ge=j.itemSize,De=e.get(j);if(De===void 0)continue;let ee=De.buffer,B=De.type,q=De.bytesPerElement,z=B===n.INT||B===n.UNSIGNED_INT||j.gpuType===to;if(j.isInterleavedBufferAttribute){let k=j.data,K=k.isInterleavedBuffer===!0?k.stride:k.itemSize,oe=j.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,k.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ae=0;ae<O.locationSize;ae++)M(O.location+ae,ge/O.locationSize,B,re,K*q,(oe+ge/O.locationSize*ae)*q,z)}else{if(j.isInstancedBufferAttribute){for(let k=0;k<O.locationSize;k++)m(O.location+k,j.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let k=0;k<O.locationSize;k++)f(O.location+k);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let k=0;k<O.locationSize;k++)M(O.location+k,ge/O.locationSize,B,re,ge*q,ge/O.locationSize*k*q,z)}}else if(W!==void 0){let re=W[Y];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(O.location,re);break;case 3:n.vertexAttrib3fv(O.location,re);break;case 4:n.vertexAttrib4fv(O.location,re);break;default:n.vertexAttrib1fv(O.location,re)}}}}b()}function S(){T();for(let I in i){let D=i[I];for(let P in D){let U=D[P];for(let V in U){let X=U[V];for(let W in X)u(X[W].object),delete X[W];delete U[V]}}delete i[I]}}function _(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let U=D[P];for(let V in U){let X=U[V];for(let W in X)u(X[W].object),delete X[W];delete U[V]}}delete i[I.id]}function p(I){for(let D in i){let P=i[D];for(let U in P){let V=P[U];if(V[I.id]===void 0)continue;let X=V[I.id];for(let W in X)u(X[W].object),delete X[W];delete V[I.id]}}}function y(I){for(let D in i){let P=i[D],U=I.isInstancedMesh===!0?I.id:0,V=P[U];if(V!==void 0){for(let X in V){let W=V[X];for(let Y in W)u(W[Y].object),delete W[Y];delete V[X]}delete P[U],Object.keys(P).length===0&&delete i[D]}}}function T(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:w,enableAttribute:f,disableUnusedAttributes:b}}function Jg(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let g=0;g<u;g++)h+=l[g];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $g(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==li&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==zt&&p!==oi&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:_}}function Kg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Fi,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||i!==0||s;return s=h,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,g){let x=d.clippingPlanes,w=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):l();else{let b=r?0:i,M=b*4,v=m.clippingState||null;c.value=v,v=u(x,h,M,g);for(let S=0;S!==M;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,g,x){let w=d!==null?d.length:0,f=null;if(w!==0){if(f=c.value,x!==!0||f===null){let m=g+w*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,v=g;M!==w;++M,v+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,f}}var pf=256,Qg=3,ev=20,Nf=256,Uf=16,tv=3,iv=new H,nv=new st,Go=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=iv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,w=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(e.background=c.getClearColor(nv));let f=new En(i,s,u);return f.position.copy(o),f.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=g,c.autoClearStencil=x,e.background=w,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,Nr(e))}_fromTexture(e,t){e.mapping===fn||e.mapping===Rn?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Vo(e,!1,!1),i=Math.log2(e)-Qg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=rv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function sv(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function rv(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function av(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ev}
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
	`)}function ov(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===Ar||g===Er)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let w=new Kn(x.height);return w.fromEquirectangularTexture(n,h),e.set(h,w),h.addEventListener("dispose",l),o(w.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,x=g===Ar||g===Er,w=g===fn||g===Rn;if(x||w){let f=t.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Go(n)),f=x?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let b=h.image;return x&&b&&b.height>0||w&&b&&c(b)?(i===null&&(i=new Go(n)),f=x?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,g){return g===Ar?h.mapping=fn:g===Er&&(h.mapping=Rn),h}function c(h){let g=0,x=6;for(let w=0;w<x;w++)h[w]!==void 0&&g++;return g===x}function l(h){let g=h.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function lv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qi("WebGLRenderer: "+i+" extension not supported."),s}}}function cv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(e.remove(w),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function u(x){let w=x.attributes;for(let f in w)e.update(w[f],n.ARRAY_BUFFER)}function d(x){let w=x.index,f=x.attributes.position,m=0;if(f===void 0)return;let b=w!==null?w.count:f.count-1,M=f.count>=65535?gr:mr,v=new M(Math.ceil(b/3)*6,1),S=v.array;if(w!==null){let p=w.array;m=w.version;for(let y=0,T=0;y<b;y+=3){let E=p[y+0],I=p[y+1],D=p[y+2];S[T++]=E,S[T++]=I,S[T++]=I,S[T++]=D,S[T++]=D,S[T++]=E}}else{m=f.version;for(let p=0,y=0;p<b;p+=3){let T=p+0,E=p+1,I=p+2;S[y++]=T,S[y++]=E,S[y++]=E,S[y++]=I,S[y++]=I,S[y++]=T}}v.version=m;let _=r.get(x);_&&e.remove(_),r.set(x,v)}function h(x){let w=r.get(x);if(w){let f=x.index;f!==null&&w.version<f.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let w=s[x].deref();w!==void 0&&c(w)}}return{get:l,update:u,getWireframeAttribute:h,dispose:g}}function hv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,r,d*a,g),t.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,g);let w=0;for(let f=0;f<g;f++)w+=h[f];t.update(w,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function uv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,e,t){let i=new WeakMap,s=new nt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;g===!0&&(M=1),x===!0&&(M=2),w===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*S*4*d),p=new fr(_,v,S,d);p.type=oi,p.needsUpdate=!0;let y=M*4;for(let E=0;E<d;E++){let I=f[E],D=m[E],P=b[E],U=v*S*4*E;for(let V=0;V<I.count;V++){let X=V*y;g===!0&&(s.fromBufferAttribute(I,V),_[U+X+0]=s.x,_[U+X+1]=s.y,_[U+X+2]=s.z,_[U+X+3]=0),x===!0&&(s.fromBufferAttribute(D,V),_[U+X+4]=s.x,_[U+X+5]=s.y,_[U+X+6]=s.z,_[U+X+7]=0),w===!0&&(s.fromBufferAttribute(P,V),_[U+X+8]=s.x,_[U+X+9]=s.y,_[U+X+10]=s.z,_[U+X+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Xe(v,S)},i.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let w=0;w<l.length;w++)g+=l[w];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function dv(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var pv={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function mv(n,e,t,i,s,r){let a=new _t(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new ui;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ft(u,d),g=new fi(-1,1,1,-1,0,1),x=null,w=null,f=!1,m,b=null,M=[],v=!1,S=performance.now();this.setSize=function(_,p){a.setSize(_,p),o!==null&&o.setSize(_,p),c!==null&&c.setSize(_,p);for(let y=0;y<M.length;y++){let T=M[y];T.setSize&&T.setSize(_,p)}},this.setEffects=function(_){M=_,v=M.length>0&&M[0].isRenderPass===!0;let p=a.width,y=a.height;M.length>0&&o===null&&(o=new _t(p,y,{type:jt,depthBuffer:!1,stencilBuffer:!1}),c=new _t(p,y,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(E=>E.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Bt(p,y),r===!0&&(l.format=Ji,l.type=Jn)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let E=0;E<M.length;E++){let I=M[E];I.setSize&&I.setSize(p,y),T&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(_,p){if(f||_.toneMapping===ji&&M.length===0)return!1;if(b=p,p!==null){let y=p.width,T=p.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return v===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=ji,!0},this.hasRenderPass=function(){return v},this.end=function(_){_.toneMapping=m,f=!0;let p=performance.now(),y=(p-S)/1e3;S=p;let T=a,E=o;for(let I=0;I<M.length;I++){let D=M[I];D.enabled!==!1&&(D.render(_,E,T,y),D.needsSwap!==!1&&(T=E,E=E===o?c:o))}if(x!==_.outputColorSpace||w!==_.toneMapping){x=_.outputColorSpace,w=_.toneMapping,d.defines={},ct.getTransfer(x)===xt&&(d.defines.SRGB_TRANSFER="");let I=pv[w];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(b),_.render(h,g),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ff=new si,Of=new Bt(1,1),kf=new xr(1),Bf=new fr,zf=new ka,Vf=new vr,mf=[],gf=[],vf=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wo(n,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),Gt(t,i)}}function bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),Gt(t,i)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Gt(t,i)}}function Mv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function qo(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=qo(Of):r=Ff,t.setTexture2D(e||r,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zf,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qo(kf):r=Vf,t.setTextureCube(e||r,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bf,s)}function Uv(n){switch(n){case 5126:return gv;case 35664:return vv;case 35665:return xv;case 35666:return yv;case 35674:return _v;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Cv;case 36295:return Rv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Fv(n,e){n.uniform1fv(this.addr,e)}function Ov(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function kv(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Bv(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function zv(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gv(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hv(n,e){n.uniform1iv(this.addr,e)}function Wv(n,e){n.uniform2iv(this.addr,e)}function qv(n,e){n.uniform3iv(this.addr,e)}function Xv(n,e){n.uniform4iv(this.addr,e)}function Yv(n,e){n.uniform1uiv(this.addr,e)}function Zv(n,e){n.uniform2uiv(this.addr,e)}function jv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=qo(Of):a=Ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kv(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qo(kf):a=Vf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e1(n,e,t){let i=this.cache,s=e.length,r=Wo(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function t1(n){switch(n){case 5126:return Fv;case 35664:return Ov;case 35665:return kv;case 35666:return Bv;case 35674:return zv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return Zv;case 36295:return jv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return e1}}var Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},Wc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},zc=/(\w+)(\])?(\[|\.)?/g;function _f(n,e){n.seq.push(e),n.map[e.id]=e}function i1(n,e,t){let i=n.name,s=i.length;for(zc.lastIndex=0;;){let r=zc.exec(i),a=zc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_f(t,l===void 0?new Hc(o,n,e):new Wc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new qc(o),_f(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);i1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n1=37297,s1=0;function r1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var wf=new Ze;function a1(n){ct._getMatrix(wf,ct.workingColorSpace,n);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case hr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r1(n.getShaderSource(e),o)}else return r}function o1(n,e){let t=a1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l1={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};function c1(n,e){let t=l1[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bo=new H;function h1(){ct.getLuminanceCoefficients(Bo);let n=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function f1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fr(n){return n!==""}function Sf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(p1,m1)}function m1(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(g1,v1)}function v1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var x1={[Sr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function y1(n){return x1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Rn]:"ENVMAP_MODE_REFRACTION"};function b1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w1={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function M1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w1[n.combine]||"ENVMAP_BLENDING_NONE"}function S1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=y1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=b1(t),d=M1(t),h=u1(t),g=f1(r),x=s.createProgram(),w,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),w.length>0&&(w+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),f.length>0&&(f+=`
`)):(w=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),f=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?it.tonemapping_pars_fragment:"",t.toneMapping!==ji?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=Xc(a),a=Sf(a,t),a=Tf(a,t),o=Xc(o),o=Sf(o,t),o=Tf(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,f=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=m+w+a,M=m+f+o,v=bf(s,s.VERTEX_SHADER,b),S=bf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,v),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(E){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(S)||"",U=I.trim(),V=D.trim(),X=P.trim(),W=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,v,S);else{let O=Mf(s,v,"vertex"),j=Mf(s,S,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+O+`
`+j)}else U!==""?qe("WebGLProgram: Program Info Log:",U):(V===""||X==="")&&(Y=!1);Y&&(E.diagnostics={runnable:W,programLog:U,vertexShader:{log:V,prefix:w},fragmentShader:{log:X,prefix:f}})}s.deleteShader(v),s.deleteShader(S),p=new ks(s,x),y=d1(s,x)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,n1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=S,this}var T1=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zc(e),t.set(e,i)),i}},Zc=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function A1(n){return n===In||n===Dr||n===Lr}function E1(n,e,t,i,s,r){let a=new dr,o=new Yc,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,y,T,E,I,D){let P=E.fog,U=I.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||V,X),Y=h[p.type],O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=j!==void 0?j.length:0,ge=0;U.morphAttributes.position!==void 0&&(ge=1),U.morphAttributes.normal!==void 0&&(ge=2),U.morphAttributes.color!==void 0&&(ge=3);let De,ee,B,q;if(Y){let Te=Ki[Y];De=Te.vertexShader,ee=Te.fragmentShader}else{De=p.vertexShader,ee=p.fragmentShader;let Te=o.getVertexShaderStage(p),tt=o.getFragmentShaderStage(p);o.update(p,Te,tt),B=Te.id,q=tt.id}let z=n.getRenderTarget(),k=n.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,oe=I.isBatchedMesh===!0,ae=!!p.map,me=!!p.matcap,Le=!!W,Fe=Le&&W.isPMREMTexture===!0,Re=!!p.aoMap,et=!!p.lightMap,pt=!!p.bumpMap&&p.wireframe===!1,ht=!!p.normalMap,Xt=!!p.displacementMap,mt=!!p.emissiveMap,Pt=!!p.metalnessMap,Ft=!!p.roughnessMap,R=p.anisotropy>0,N=p.clearcoat>0,ue=p.diffuseRoughness>0,Ce=p.dispersion>0,Ge=p.retroreflectivity>0,ce=p.iridescence>0,ut=p.sheen>0,Ie=p.transmission>0,ze=R&&!!p.anisotropyMap,L=N&&!!p.clearcoatMap,A=N&&!!p.clearcoatNormalMap,Z=N&&!!p.clearcoatRoughnessMap,le=ue&&!!p.diffuseRoughnessMap,ne=ce&&!!p.iridescenceMap,pe=ce&&!!p.iridescenceThicknessMap,xe=ut&&!!p.sheenColorMap,ie=ut&&!!p.sheenRoughnessMap,se=!!p.specularMap,_e=!!p.specularColorMap,Pe=!!p.specularIntensityMap,F=Ie&&!!p.transmissionMap,te=Ie&&!!p.thicknessMap,fe=!!p.gradientMap,ve=!!p.alphaMap,Me=p.alphaTest>0,Se=!!p.alphaHash,He=!!p.extensions,de=ji;p.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(de=n.toneMapping);let Ke=Fe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ke={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:De,fragmentShader:ee,defines:p.defines,customVertexShaderID:B,customFragmentShaderID:q,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:oe,batchingColor:oe&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ae,matcap:me,envMap:Le,envMapMode:Le&&W.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Ke.length-1:null,envMapSize:Fe?Ke[0].width:null,aoMap:Re,lightMap:et,bumpMap:pt,normalMap:ht,displacementMap:Xt,emissiveMap:mt,normalMapObjectSpace:ht&&p.normalMapType===Xu,normalMapTangentSpace:ht&&p.normalMapType===Mc,packedNormalMap:ht&&p.normalMapType===Mc&&A1(p.normalMap.format),metalnessMap:Pt,roughnessMap:Ft,anisotropy:R,anisotropyMap:ze,clearcoat:N,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:ue,diffuseRoughnessMap:le,dispersion:Ce,retroreflection:Ge,iridescence:ce,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:ut,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:se,specularColorMap:_e,specularIntensityMap:Pe,transmission:Ie,transmissionMap:F,thicknessMap:te,gradientMap:fe,opaque:p.transparent===!1&&p.blending===Ns&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:Me,alphaHash:Se,combine:p.combine,mapUv:ae&&g(p.map.channel),aoMapUv:Re&&g(p.aoMap.channel),lightMapUv:et&&g(p.lightMap.channel),bumpMapUv:pt&&g(p.bumpMap.channel),normalMapUv:ht&&g(p.normalMap.channel),displacementMapUv:Xt&&g(p.displacementMap.channel),emissiveMapUv:mt&&g(p.emissiveMap.channel),metalnessMapUv:Pt&&g(p.metalnessMap.channel),roughnessMapUv:Ft&&g(p.roughnessMap.channel),anisotropyMapUv:ze&&g(p.anisotropyMap.channel),clearcoatMapUv:L&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(p.sheenRoughnessMap.channel),specularMapUv:se&&g(p.specularMap.channel),specularColorMapUv:_e&&g(p.specularColorMap.channel),specularIntensityMapUv:Pe&&g(p.specularIntensityMap.channel),transmissionMapUv:F&&g(p.transmissionMap.channel),thicknessMapUv:te&&g(p.thicknessMap.channel),alphaMapUv:ve&&g(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ht||R),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(ae||ve),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&ht===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:ae&&p.map.isVideoTexture===!0&&ct.getTransfer(p.map.colorSpace)===xt,decodeVideoTextureEmissive:mt&&p.emissiveMap.isVideoTexture===!0&&ct.getTransfer(p.emissiveMap.colorSpace)===xt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rt,flipSided:p.side===Zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:He&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&p.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function w(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)y.push(T),y.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(f(y,p),m(y,p)),y.push(p.customProgramCacheKey),y.join()}function f(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function m(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let y=h[p.type],T;if(y){let E=Ki[y];T=lf.clone(E.uniforms)}else T=p.uniforms;return T}function M(p,y){let T=u.get(y);return T!==void 0?++T.usedTimes:(T=new S1(n,y,p,s),l.push(T),u.set(y,T)),T}function v(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function S(p){o.remove(p)}function _(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:_}}function C1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function R1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,w,f,m){let b=n[e];return b===void 0?(b={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:w,renderOrder:h.renderOrder,z:f,group:m},n[e]=b):(b.id=h.id,b.object=h,b.geometry=g,b.material=x,b.materialVariant=a(h),b.groupOrder=w,b.renderOrder=h.renderOrder,b.z=f,b.group=m),e++,b}function c(h,g,x,w,f,m,b){b.reversedDepth===!0&&(f=-f);let M=o(h,g,x,w,f,m);x.transmission>0?i.push(M):x.transparent===!0?s.push(M):t.push(M)}function l(h,g,x,w,f,m){let b=o(h,g,x,w,f,m);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,g){t.length>1&&t.sort(h||R1),i.length>1&&i.sort(g||Cf),s.length>1&&s.sort(g||Cf)}function d(){for(let h=e,g=n.length;h<g;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function I1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Rf,n.set(i,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new st};break;case"SpotLight":t={position:new H,direction:new H,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function D1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var L1=0;function N1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U1(n){let e=new P1,t=D1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Je,a=new Je;function o(l){let u=0,d=0,h=0,g=0,x=0,w=0,f=0,m=0,b=0,M=0,v=0,S=0,_=0,p=0,y=0,T=0;l.sort(N1);for(let I=0,D=l.length;I<D;I++){let P=l[I],U=P.color,V=P.intensity,X=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===In?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*V,d+=U.g*V,h+=U.b*V;else if(P.isSunLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,j=t.get(P);j.shadowIntensity=O.intensity,j.shadowBias=O.bias,j.shadowNormalBias=O.normalBias,j.shadowRadius=O.radius,j.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[x]=j,i.sunShadowMap[x]=W;let re=O.getViewportCount();for(let ge=0;ge<re;ge++)i.sunShadowMatrix[w+ge]=O.getMatrix(ge),i.sunShadowCascade[w+ge]=O._cascadeData[ge];w+=re,x++}i.sun[g]=Y,g++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,j=t.get(P);j.shadowIntensity=O.intensity,j.shadowBias=O.bias,j.shadowNormalBias=O.normalBias,j.shadowRadius=O.radius,j.shadowMapSize=O.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=P.shadow.matrix,S++}i.directional[f]=Y,f++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(U).multiplyScalar(V),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[b]=Y;let O=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,O.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[b]=O.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=O.intensity,j.shadowBias=O.bias,j.shadowNormalBias=O.normalBias,j.shadowRadius=O.radius,j.shadowMapSize=O.mapSize,i.spotShadow[b]=j,i.spotShadowMap[b]=W,p++}b++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(U).multiplyScalar(V),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=Y,M++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let O=P.shadow,j=t.get(P);j.shadowIntensity=O.intensity,j.shadowBias=O.bias,j.shadowNormalBias=O.normalBias,j.shadowRadius=O.radius,j.shadowMapSize=O.mapSize,j.shadowCameraNear=O.camera.near,j.shadowCameraFar=O.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=P.shadow.matrix,_++}i.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(V),Y.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[v]=Y,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let E=i.hash;(E.sunLength!==g||E.directionalLength!==f||E.pointLength!==m||E.spotLength!==b||E.rectAreaLength!==M||E.hemiLength!==v||E.numSunShadows!==x||E.numDirectionalShadows!==S||E.numPointShadows!==_||E.numSpotShadows!==p||E.numSpotMaps!==y)&&(i.sun.length=g,i.directional.length=f,i.spot.length=b,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,E.sunLength=g,E.directionalLength=f,E.pointLength=m,E.spotLength=b,E.rectAreaLength=M,E.hemiLength=v,E.numSunShadows=x,E.numDirectionalShadows=S,E.numPointShadows=_,E.numSpotShadows=p,E.numSpotMaps=y,i.version=L1++)}function c(l,u){let d=0,h=0,g=0,x=0,w=0,f=0,m=u.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let v=l[b];if(v.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(v.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),x++}else if(v.isRectAreaLight){let S=i.rectArea[w];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),w++}else if(v.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),g++}else if(v.isHemisphereLight){let S=i.hemi[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:i}}function If(n){let e=new U1(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function F1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new If(n),e.set(s,[o])):r>=a.length?(o=new If(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,B1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],z1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Pf=new Je,Ur=new H,Vc=new H;function V1(n,e,t){let i=new hn,s=new Xe,r=new Xe,a=new nt,o=new Ti,c=new Va,l={},u=t.maxTextureSize,d={[Cn]:Zt,[Zt]:Cn,[rt]:rt},h=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:O1,fragmentShader:k1}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new ui;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ft(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(_,p,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;this.type===Mu&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Zn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=_.length;U<V;U++){let X=_[U],W=X.shadow;if(W===void 0){qe("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Y=W.getFrameExtents();s.multiply(Y),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,W.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=O,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ls){if(X.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _t(s.x,s.y,{format:In,type:jt,minFilter:yt,magFilter:yt,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Bt(s.x,s.y,oi),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Xi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=$e,W.map.depthTexture.magFilter=$e}else X.isPointLight?(W.map=new Kn(s.x),W.map.depthTexture=new xr(s.x,It)):(W.map=new _t(s.x,s.y),W.map.depthTexture=new Bt(s.x,s.y,It)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Xi,this.type===Sr?(W.map.depthTexture.compareFunction=O?Tc:Sc,W.map.depthTexture.minFilter=yt,W.map.depthTexture.magFilter=yt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=$e,W.map.depthTexture.magFilter=$e);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,y);let re=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let ge=0;ge<j;ge++){let De=W.getCamera(ge);if(X.isPointLight){let ee=W.camera,B=W.matrix,q=X.distance||ee.far;q!==ee.far&&(ee.far=q,ee.updateProjectionMatrix()),Ur.setFromMatrixPosition(X.matrixWorld),ee.position.copy(Ur),Vc.copy(ee.position),Vc.add(B1[ge]),ee.up.copy(z1[ge]),ee.lookAt(Vc),ee.updateMatrixWorld(),B.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Pf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Pf,ee.coordinateSystem,ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(W.map),n.clear());let ee=W.getViewport(ge);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),D.viewport(a)}i=W.getFrustum(ge),v(p,y,De,X,re,this.type)}W.isPointLightShadow!==!0&&this.type===Ls&&b(W,y),W.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(T,E,I)};function b(_,p){let y=e.update(w);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,g.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),_.mapPass===null?_.mapPass=new _t(s.x,s.y,{format:In,type:jt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(p,null,y,h,w,null),g.uniforms.shadow_pass.value=_.mapPass.texture,g.uniforms.resolution.value.set(_.map.width,_.map.height),g.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(p,null,y,g,w,null)}function M(_,p,y,T){let E=null,I=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)E=I;else if(E=y.isPointLight===!0?c:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=E.uuid,P=p.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let V=U[P];V===void 0&&(V=E.clone(),U[P]=V,p.addEventListener("dispose",S)),E=V}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Ls?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:d[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=y}return E}function v(_,p,y,T,E,I){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===Ls)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let U=e.update(_),V=_.material;if(Array.isArray(V)){let X=U.groups;for(let W=0,Y=X.length;W<Y;W++){let O=X[W],j=V[O.materialIndex];if(j&&j.visible){let re=M(_,j,T,I);_.onBeforeShadow(n,_,p,y,U,re,O),n.renderBufferDirect(y,null,U,re,_,O),_.onAfterShadow(n,_,p,y,U,re,O)}}}else if(V.visible){let X=M(_,V,T,I);_.onBeforeShadow(n,_,p,y,U,X,null),n.renderBufferDirect(y,null,U,X,_,null),_.onAfterShadow(n,_,p,y,U,X,null)}}let P=_.children;for(let U=0,V=P.length;U<V;U++)v(P[U],p,y,T,E,I)}function S(_){_.target.removeEventListener("dispose",S);for(let y in l){let T=l[y],E=_.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function G1(n,e){function t(){let F=!1,te=new nt,fe=null,ve=new nt(0,0,0,0);return{setMask:function(Me){fe!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),fe=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Se,He,de,Ke){Ke===!0&&(Me*=de,Se*=de,He*=de),te.set(Me,Se,He,de),ve.equals(te)===!1&&(n.clearColor(Me,Se,He,de),ve.copy(te))},reset:function(){F=!1,fe=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,te=!1,fe=null,ve=null,Me=null;return{setReversed:function(Se){if(te!==Se){let He=e.get("EXT_clip_control");Se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),te=Se;let de=Me;Me=null,this.setClear(de)}},getReversed:function(){return te},setTest:function(Se){Se?k(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(Se){fe!==Se&&!F&&(n.depthMask(Se),fe=Se)},setFunc:function(Se){if(te&&(Se=sf[Se]),ve!==Se){switch(Se){case Ea:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Pa:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case La:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Me!==Se&&(Me=Se,te&&(Se=1-Se),n.clearDepth(Se))},reset:function(){F=!1,fe=null,ve=null,Me=null,te=!1}}}function s(){let F=!1,te=null,fe=null,ve=null,Me=null,Se=null,He=null,de=null,Ke=null;return{setTest:function(ke){F||(ke?k(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(ke){te!==ke&&!F&&(n.stencilMask(ke),te=ke)},setFunc:function(ke,Te,tt){(fe!==ke||ve!==Te||Me!==tt)&&(n.stencilFunc(ke,Te,tt),fe=ke,ve=Te,Me=tt)},setOp:function(ke,Te,tt){(Se!==ke||He!==Te||de!==tt)&&(n.stencilOp(ke,Te,tt),Se=ke,He=Te,de=tt)},setLocked:function(ke){F=ke},setClear:function(ke){Ke!==ke&&(n.clearStencil(ke),Ke=ke)},reset:function(){F=!1,te=null,fe=null,ve=null,Me=null,Se=null,He=null,de=null,Ke=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},d={},h={},g=new WeakMap,x=[],w=null,f=!1,m=null,b=null,M=null,v=null,S=null,_=null,p=null,y=new st(0,0,0),T=0,E=!1,I=null,D=null,P=null,U=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Y=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=Y>=2);let j=null,re={},ge=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),ee=new nt().fromArray(ge),B=new nt().fromArray(De);function q(F,te,fe,ve){let Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<fe;He++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(te+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}let z={};z[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(n.DEPTH_TEST),a.setFunc(Ms),ht(!1),Xt(ic),k(n.CULL_FACE),et(Zn);function k(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function K(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function oe(F,te){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===te&&h[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),h[n.DRAW_FRAMEBUFFER]=te,h[n.READ_FRAMEBUFFER]=te,!0):h[F]===te?!1:(n.bindFramebuffer(F,te),h[F]=te,!0)}function ae(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function me(F,te){let fe=x,ve=!1;if(F){fe=g.get(te),fe===void 0&&(fe=[],g.set(te,fe));let Me=F.textures;if(fe.length!==Me.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,He=Me.length;Se<He;Se++)fe[Se]=n.COLOR_ATTACHMENT0+Se;fe.length=Me.length,ve=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ve=!0);ve&&n.drawBuffers(fe)}function Le(F){return w!==F?(n.useProgram(F),w=F,!0):!1}let Fe={[jn]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};Fe[Eu]=n.MIN,Fe[Cu]=n.MAX;let Re={[Ru]:n.ZERO,[Iu]:n.ONE,[Pu]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Uu]:n.DST_COLOR,[Lu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[ac]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[Bu]:n.ONE_MINUS_CONSTANT_COLOR,[zu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function et(F,te,fe,ve,Me,Se,He,de,Ke,ke){if(F===Zn){f===!0&&(K(n.BLEND),f=!1);return}if(f===!1&&(k(n.BLEND),f=!0),F!==Su){if(F!==m||ke!==E){if((b!==jn||S!==jn)&&(n.blendEquation(n.FUNC_ADD),b=jn,S=jn),ke)switch(F){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",F);break}else switch(F){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",F);break}M=null,v=null,_=null,p=null,y.set(0,0,0),T=0,m=F,E=ke}return}Me=Me||te,Se=Se||fe,He=He||ve,(te!==b||Me!==S)&&(n.blendEquationSeparate(Fe[te],Fe[Me]),b=te,S=Me),(fe!==M||ve!==v||Se!==_||He!==p)&&(n.blendFuncSeparate(Re[fe],Re[ve],Re[Se],Re[He]),M=fe,v=ve,_=Se,p=He),(de.equals(y)===!1||Ke!==T)&&(n.blendColor(de.r,de.g,de.b,Ke),y.copy(de),T=Ke),m=F,E=!1}function pt(F,te){F.side===rt?K(n.CULL_FACE):k(n.CULL_FACE);let fe=F.side===Zt;te&&(fe=!fe),ht(fe),F.blending===Ns&&F.transparent===!1?et(Zn):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function Xt(F){F!==bu?(k(n.CULL_FACE),F!==D&&(F===ic?n.cullFace(n.BACK):F===wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),D=F}function mt(F){F!==P&&(W&&n.lineWidth(F),P=F)}function Pt(F,te,fe){F?(k(n.POLYGON_OFFSET_FILL),(U!==te||V!==fe)&&(U=te,V=fe,a.getReversed()&&(te=-te,fe=-fe),n.polygonOffset(te,fe))):K(n.POLYGON_OFFSET_FILL)}function Ft(F){F?k(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+X-1),j!==F&&(n.activeTexture(F),j=F)}function N(F,te,fe){fe===void 0&&(j===null?fe=n.TEXTURE0+X-1:fe=j);let ve=re[fe];ve===void 0&&(ve={type:void 0,texture:void 0},re[fe]=ve),(ve.type!==F||ve.texture!==te)&&(j!==fe&&(n.activeTexture(fe),j=fe),n.bindTexture(F,te||z[F]),ve.type=F,ve.texture=te)}function ue(){let F=re[j];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ce(){try{n.compressedTexImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function ce(){try{n.texSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function ut(){try{n.texSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Ie(){try{n.compressedTexSubImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){We("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){We("WebGLState:",F)}}function Z(){try{n.texImage2D(...arguments)}catch(F){We("WebGLState:",F)}}function le(){try{n.texImage3D(...arguments)}catch(F){We("WebGLState:",F)}}function ne(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function pe(F,te){d[F]!==te&&(n.pixelStorei(F,te),d[F]=te)}function xe(F){ee.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function ie(F){B.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function se(F,te){let fe=l.get(te);fe===void 0&&(fe=new WeakMap,l.set(te,fe));let ve=fe.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(te,F.name),n.uniformBlockBinding(te,ve,ve),fe.set(F,ve))}function _e(F,te,fe){let Me=l.get(te).get(F);c[Me]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,fe),c[Me]=fe)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,re={},h={},c={},g=new WeakMap,x=[],w=null,f=!1,m=null,b=null,M=null,v=null,S=null,_=null,p=null,y=new st(0,0,0),T=0,E=!1,I=null,D=null,P=null,U=null,V=null,ee.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:K,bindFramebuffer:oe,getBoundFramebuffer:ae,drawBuffers:me,useProgram:Le,setBlending:et,setMaterial:pt,setFlipSided:ht,setCullFace:Xt,setLineWidth:mt,setPolygonOffset:Pt,setScissorTest:Ft,activeTexture:R,bindTexture:N,unbindTexture:ue,compressedTexImage2D:Ce,compressedTexImage3D:Ge,texImage2D:Z,texImage3D:le,pixelStorei:pe,getParameter:ne,updateUBOMapping:se,uniformBlockBinding:_e,texStorage2D:L,texStorage3D:A,texSubImage2D:ce,texSubImage3D:ut,compressedTexSubImage2D:Ie,compressedTexSubImage3D:ze,scissor:xe,viewport:ie,reset:Pe}}function H1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,d=new Set,h,g=new WeakMap,x=new Set,w=new FinalizationRegistry(L=>x.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,A){return f?new OffscreenCanvas(L,A):Ts("canvas")}function b(L,A,Z){let le=1,ne=ze(L);if((ne.width>Z||ne.height>Z)&&(le=Z/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pe=Math.floor(le*ne.width),xe=Math.floor(le*ne.height);h===void 0&&(h=m(pe,xe));let ie=A?m(pe,xe):h;return ie.width=pe,ie.height=xe,ie.getContext("2d").drawImage(L,0,0,pe,xe),qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+xe+")."),ie}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function M(L){return L.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,A,Z,le,ne,pe=!1){if(L!==null){if(n[L]!==void 0)return n[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===n.RED&&(Z===n.FLOAT&&(ie=n.R32F),Z===n.HALF_FLOAT&&(ie=n.R16F),Z===n.UNSIGNED_BYTE&&(ie=n.R8),Z===n.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),Z===n.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.R8UI),Z===n.UNSIGNED_SHORT&&(ie=n.R16UI),Z===n.UNSIGNED_INT&&(ie=n.R32UI),Z===n.BYTE&&(ie=n.R8I),Z===n.SHORT&&(ie=n.R16I),Z===n.INT&&(ie=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(ie=n.RG32F),Z===n.HALF_FLOAT&&(ie=n.RG16F),Z===n.UNSIGNED_BYTE&&(ie=n.RG8),Z===n.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),Z===n.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Z===n.UNSIGNED_INT&&(ie=n.RG32UI),Z===n.BYTE&&(ie=n.RG8I),Z===n.SHORT&&(ie=n.RG16I),Z===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Z===n.UNSIGNED_INT&&(ie=n.RGB32UI),Z===n.BYTE&&(ie=n.RGB8I),Z===n.SHORT&&(ie=n.RGB16I),Z===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Z===n.BYTE&&(ie=n.RGBA8I),Z===n.SHORT&&(ie=n.RGBA16I),Z===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&(Z===n.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),Z===n.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){let se=pe?hr:ct.getTransfer(ne);Z===n.FLOAT&&(ie=n.RGBA32F),Z===n.HALF_FLOAT&&(ie=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ie=se===xt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),Z===n.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function p(L,A){let Z;return L?A===null||A===It||A===Jn?Z=n.DEPTH24_STENCIL8:A===oi?Z=n.DEPTH32F_STENCIL8:A===Us&&(Z=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===It||A===Jn?Z=n.DEPTH_COMPONENT24:A===oi?Z=n.DEPTH_COMPONENT32F:A===Us&&(Z=n.DEPTH_COMPONENT16),Z}function y(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==yt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=new WeakRef(L);i.get(L).__ref=A,x.add(A),w.register(L,A,A)}function E(L){let A=i.get(L).__ref;A!==void 0&&(x.delete(A),w.unregister(A))}function I(L){P(L.target)}function D(L){U(L.target)}function P(L){L.removeEventListener("dispose",I),E(L),X(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function U(L){L.removeEventListener("dispose",D),E(L),Y(L)}function V(){for(let L of x){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}x.clear(),d.clear()}function X(L){let A=i.get(L);if(A.__webglInit===void 0)return;let Z=L.source,le=g.get(Z);if(le){let ne=le[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&W(L),Object.keys(le).length===0&&g.delete(Z)}i.remove(L)}function W(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let Z=L.source,le=g.get(Z);delete le[A.__cacheKey],a.memory.textures--}function Y(L){let A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&P(Z),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let pe=0;pe<A.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[ne]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let le=L.textures;for(let ne=0,pe=le.length;ne<pe;ne++){let xe=i.get(le[ne]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(le[ne])}i.remove(L)}let O=0;function j(){O=0}function re(){return O}function ge(L){O=L}function De(){let L=O;return L>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function ee(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function B(L,A){let Z=i.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let le=L.image;if(le===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{et(Z,L,A);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function q(L,A){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){et(Z,L,A);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function z(L,A){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){et(Z,L,A);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function k(L,A){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){pt(Z,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let K={[Ss]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},oe={[$e]:n.NEAREST,[eo]:n.NEAREST_MIPMAP_NEAREST,[gc]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[Wu]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},ae={[Zu]:n.NEVER,[Ac]:n.ALWAYS,[ju]:n.LESS,[Sc]:n.LEQUAL,[Ju]:n.EQUAL,[Tc]:n.GEQUAL,[$u]:n.GREATER,[Ku]:n.NOTEQUAL};function me(L,A){let Z=A.magFilter,le=A.minFilter;if(A.type===oi&&A.format!==Xi&&A.format!==Ji&&e.has("OES_texture_float_linear")===!1&&((Z!==$e||le!==$e&&le!==eo)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=$e,le=le!==$e&&le!==yt&&A.mipmaps.length>0?eo:$e),n.texParameteri(L,n.TEXTURE_WRAP_S,K[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,K[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,K[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,oe[Z]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,oe[le]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ae[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==gc&&A.minFilter!==ai||A.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Le(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",I),T(A));let le=A.source,ne=g.get(le);ne===void 0&&(ne={},g.set(le,ne));let pe=ee(A);if(pe!==L.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ne[pe].usedTimes++;let xe=ne[L.__cacheKey];xe!==void 0&&(ne[L.__cacheKey].usedTimes--,xe.usedTimes===0&&W(A)),L.__cacheKey=pe,L.__webglTexture=ne[pe].texture}return Z}function Fe(L,A,Z){return Math.floor(Math.floor(L/Z)/A)}function Re(L,A,Z,le){let pe=L.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Z,le,A.data);else{pe.sort((Pe,F)=>Pe.start-F.start);let xe=0;for(let Pe=1;Pe<pe.length;Pe++){let F=pe[xe],te=pe[Pe],fe=F.start+F.count,ve=Fe(te.start,A.width,4),Me=Fe(F.start,A.width,4);te.start<=fe+1&&ve===Me&&Fe(te.start+te.count-1,A.width,4)===ve?F.count=Math.max(F.count,te.start+te.count-F.start):(++xe,pe[xe]=te)}pe.length=xe+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Pe=0,F=pe.length;Pe<F;Pe++){let te=pe[Pe],fe=Math.floor(te.start/4),ve=Math.ceil(te.count/4),Me=fe%A.width,Se=Math.floor(fe/A.width),He=ve,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,He,de,Z,le,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function et(L,A,Z){let le=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=n.TEXTURE_3D);let ne=Le(L,A),pe=A.source;t.bindTexture(le,L.__webglTexture,n.TEXTURE0+Z);let xe=i.get(pe);if(pe.version!==xe.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let de=ct.getPrimaries(ct.workingColorSpace),Ke=A.colorSpace===dn?null:ct.getPrimaries(A.colorSpace),ke=A.colorSpace===dn||de===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let se=b(A.image,!1,s.maxTextureSize);se=Ie(A,se);let _e=r.convert(A.format,A.colorSpace),Pe=r.convert(A.type),F=_(A.internalFormat,_e,Pe,A.normalized,A.colorSpace,A.isVideoTexture);me(le,A);let te,fe=A.mipmaps,ve=A.isVideoTexture!==!0,Me=xe.__version===void 0||ne===!0,Se=pe.dataReady,He=y(A,se);if(A.isDepthTexture)F=p(A.format===Ji,A.type),Me&&(ve?t.texStorage2D(n.TEXTURE_2D,1,F,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,F,se.width,se.height,0,_e,Pe,null));else if(A.isDataTexture)if(fe.length>0){ve&&Me&&t.texStorage2D(n.TEXTURE_2D,He,F,fe[0].width,fe[0].height);for(let de=0,Ke=fe.length;de<Ke;de++)te=fe[de],ve?Se&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,te.width,te.height,_e,Pe,te.data):t.texImage2D(n.TEXTURE_2D,de,F,te.width,te.height,0,_e,Pe,te.data);A.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(n.TEXTURE_2D,He,F,se.width,se.height),Se&&Re(A,se,_e,Pe)):t.texImage2D(n.TEXTURE_2D,0,F,se.width,se.height,0,_e,Pe,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,F,fe[0].width,fe[0].height,se.depth);for(let de=0,Ke=fe.length;de<Ke;de++)if(te=fe[de],A.format!==li)if(_e!==null)if(ve){if(Se)if(A.layerUpdates.size>0){let ke=Nc(te.width,te.height,A.format,A.type);for(let Te of A.layerUpdates){let tt=te.data.subarray(Te*ke/te.data.BYTES_PER_ELEMENT,(Te+1)*ke/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Te,te.width,te.height,1,_e,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,_e,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,F,te.width,te.height,se.depth,0,te.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,_e,Pe,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,F,te.width,te.height,se.depth,0,_e,Pe,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ve&&Me&&t.texStorage2D(n.TEXTURE_2D,He,F,fe[0].width,fe[0].height);for(let de=0,Ke=fe.length;de<Ke;de++)te=fe[de],A.format!==li?_e!==null?ve?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,te.width,te.height,_e,te.data):t.compressedTexImage2D(n.TEXTURE_2D,de,F,te.width,te.height,0,te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Se&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,te.width,te.height,_e,Pe,te.data):t.texImage2D(n.TEXTURE_2D,de,F,te.width,te.height,0,_e,Pe,te.data)}else if(A.isDataArrayTexture)if(ve){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,F,se.width,se.height,se.depth),Se)if(A.layerUpdates.size>0){let de=Nc(se.width,se.height,A.format,A.type);for(let Ke of A.layerUpdates){let ke=se.data.subarray(Ke*de/se.data.BYTES_PER_ELEMENT,(Ke+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,se.width,se.height,1,_e,Pe,ke)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,Pe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,se.width,se.height,se.depth,0,_e,Pe,se.data);else if(A.isData3DTexture)ve?(Me&&t.texStorage3D(n.TEXTURE_3D,He,F,se.width,se.height,se.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,Pe,se.data)):t.texImage3D(n.TEXTURE_3D,0,F,se.width,se.height,se.depth,0,_e,Pe,se.data);else if(A.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(n.TEXTURE_2D,He,F,se.width,se.height);else{let de=se.width,Ke=se.height;for(let ke=0;ke<He;ke++)t.texImage2D(n.TEXTURE_2D,ke,F,de,Ke,0,_e,Pe,null),de>>=1,Ke>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),d.add(A),de.onpaint=tt=>{let Dt=tt.changedElements;for(let Ii of d)Dt.includes(Ii.image)&&(Ii.needsUpdate=!0)},de.requestPaint();return}let Ke;try{Ke=de.getElementImageDefaultSize(se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;de.requestPaint();return}let ke=Math.ceil(Ke.width),Te=Math.ceil(Ke.height);if(ke===0||Te===0)return;(Me||L.__width!==ke||L.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=ke,L.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:ke,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ve&&Me){let de=ze(fe[0]);t.texStorage2D(n.TEXTURE_2D,He,F,de.width,de.height)}for(let de=0,Ke=fe.length;de<Ke;de++)te=fe[de],ve?Se&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,_e,Pe,te):t.texImage2D(n.TEXTURE_2D,de,F,_e,Pe,te);A.generateMipmaps=!1}else if(ve){if(Me){let de=ze(se);t.texStorage2D(n.TEXTURE_2D,He,F,de.width,de.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Pe,se)}else t.texImage2D(n.TEXTURE_2D,0,F,_e,Pe,se);M(A)&&A.mipmapsAutoUpdate===!0&&v(le),xe.__version=pe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function pt(L,A,Z){if(A.image.length!==6)return;let le=Le(L,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let pe=i.get(ne);if(ne.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+Z);let xe=ct.getPrimaries(ct.workingColorSpace),ie=A.colorSpace===dn?null:ct.getPrimaries(A.colorSpace),se=A.colorSpace===dn||xe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let _e=A.isCompressedTexture||A.image[0].isCompressedTexture,Pe=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Te=0;Te<6;Te++)!_e&&!Pe?F[Te]=b(A.image[Te],!0,s.maxCubemapSize):F[Te]=Pe?A.image[Te].image:A.image[Te],F[Te]=Ie(A,F[Te]);let te=F[0],fe=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Me=_(A.internalFormat,fe,ve,A.normalized,A.colorSpace),Se=A.isVideoTexture!==!0,He=pe.__version===void 0||le===!0,de=ne.dataReady,Ke=y(A,te);me(n.TEXTURE_CUBE_MAP,A);let ke;if(A.isDepthTexture){if(Me=p(A.format===Ji,A.type),He)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,te.width,te.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,te.width,te.height,0,fe,ve,null)}else if(_e){Se&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,te.width,te.height);for(let Te=0;Te<6;Te++){ke=F[Te].mipmaps;for(let tt=0;tt<ke.length;tt++){let Dt=ke[tt];A.format!==li?fe!==null?Se?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Dt.width,Dt.height,fe,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,Me,Dt.width,Dt.height,0,Dt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,Dt.width,Dt.height,fe,ve,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,Me,Dt.width,Dt.height,0,fe,ve,Dt.data)}}}else{if(ke=A.mipmaps,Se&&He){ke.length>0&&Ke++;let Te=ze(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,Me,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Pe){Se?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,F[Te].width,F[Te].height,fe,ve,F[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,F[Te].width,F[Te].height,0,fe,ve,F[Te].data);for(let tt=0;tt<ke.length;tt++){let Ii=ke[tt].image[Te].image;Se?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,Ii.width,Ii.height,fe,ve,Ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,Me,Ii.width,Ii.height,0,fe,ve,Ii.data)}}else{Se?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,fe,ve,F[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,fe,ve,F[Te]);for(let tt=0;tt<ke.length;tt++){let Dt=ke[tt];Se?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,fe,ve,Dt.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,Me,fe,ve,Dt.image[Te])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ht(L,A,Z,le,ne,pe){let xe=r.convert(Z.format,Z.colorSpace),ie=r.convert(Z.type),se=_(Z.internalFormat,xe,ie,Z.normalized,Z.colorSpace),_e=i.get(A),Pe=i.get(Z);if(Pe.__renderTarget=A,!_e.__hasExternalTextures){let F=Math.max(1,A.width>>pe),te=Math.max(1,A.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,se,F,te,A.depth,0,xe,ie,null):t.texImage2D(ne,pe,se,F,te,0,xe,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ne,Pe.__webglTexture,0,Ge(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ne,Pe.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(L,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let le=A.depthTexture,ne=le&&le.isDepthTexture?le.type:null,pe=p(A.stencilBuffer,ne),xe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(A),pe,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(A),pe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,pe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let le=A.textures;for(let ne=0;ne<le.length;ne++){let pe=le[ne],xe=r.convert(pe.format,pe.colorSpace),ie=r.convert(pe.type),se=_(pe.internalFormat,xe,ie,pe.normalized,pe.colorSpace);ce(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ge(A),se,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge(A),se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(L,A,Z){let le=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(A.depthTexture);ne.__renderTarget=A;let pe=le?A.depthTexture.image[0]:A.depthTexture.image;(!ne.__webglTexture||pe.width!==A.width||pe.height!==A.height)&&(pe.width=A.width,pe.height=A.height,A.depthTexture.needsUpdate=!0),le?k(A.depthTexture,0):B(A.depthTexture,0);let xe=ne.__webglTexture,ie=Ge(A),se=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,_e=A.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,se,xe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,_e,se,xe,0);else if(A.depthTexture.format===Ji)ce(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,se,xe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,_e,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(L){let A=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=le}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let le=0;le<6;le++)mt(A.__webglFramebuffer[le],L,le);else L.texture.mipmaps.length>0?mt(A.__webglFramebuffer[0],L,0):mt(A.__webglFramebuffer,L,0);else if(Z){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=n.createRenderbuffer(),Xt(A.__webglDepthbuffer[le],L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Xt(A.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(L,A,Z){let le=i.get(L);A!==void 0&&ht(le.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Pt(L)}function R(L){let A=L.texture,Z=i.get(L),le=i.get(A);L.addEventListener("dispose",D),T(L);let ne=L.textures,pe=L.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=A.version,a.memory.textures++),pe){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let se=0;se<A.mipmaps.length;se++)Z.__webglFramebuffer[ie][se]=n.createFramebuffer()}else Z.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ie=0,se=ne.length;ie<se;ie++){let _e=i.get(ne[ie]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ce(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<ne.length;ie++){let se=ne[ie];Z.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);let _e=r.convert(se.format,se.colorSpace),Pe=r.convert(se.type),F=_(se.internalFormat,_e,Pe,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),te=Ge(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Xt(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),me(n.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ht(Z.__webglFramebuffer[ie][se],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else ht(Z.__webglFramebuffer[ie],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ie=0,se=ne.length;ie<se;ie++){let _e=ne[ie],Pe=i.get(_e),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Pe.__webglTexture),me(F,_e),ht(Z.__webglFramebuffer,L,_e,n.COLOR_ATTACHMENT0+ie,F,0),M(_e)&&v(F)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,le.__webglTexture),me(ie,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ht(Z.__webglFramebuffer[se],L,A,n.COLOR_ATTACHMENT0,ie,se);else ht(Z.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,ie,0);M(A)?v(ie):A.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Pt(L)}function N(L){let A=L.textures;for(let Z=0,le=A.length;Z<le;Z++){let ne=A[Z];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let pe=S(L),xe=i.get(ne).__webglTexture;t.bindTexture(pe,xe),v(pe),t.unbindTexture()}}}let ue=[];function Ce(L){if(L.samples>0){if(ce(L)===!1){let A=L.textures,Z=L.width,le=L.height,ne=n.COLOR_BUFFER_BIT,pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),ie=A.length>1;if(ie)for(let _e=0;_e<A.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<A.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Pe=i.get(A[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,Z,le,0,0,Z,le,ne,n.NEAREST),c===!0&&(ue.length=0,ue.push(n.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ue.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let _e=0;_e<A.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);let Pe=i.get(A[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ge(L){return Math.min(s.maxSamples,L.samples)}function ce(L){let A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ut(L){let A=a.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ie(L,A){let Z=L.colorSpace,le=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==cr&&Z!==dn&&(ct.getTransfer(Z)===xt?(le!==li||ne!==zt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",Z)),A}function ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=Ft,this.setupRenderTarget=R,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ce,this.dispose=V}function W1(n,e){function t(i,s=dn){let r,a=ct.getTransfer(s);if(i===zt)return n.UNSIGNED_BYTE;if(i===io)return n.UNSIGNED_SHORT_4_4_4_4;if(i===no)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===to)return n.INT;if(i===It)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===jt)return n.HALF_FLOAT;if(i===bc)return n.ALPHA;if(i===wc)return n.RGB;if(i===li)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===Fs)return n.RED;if(i===so)return n.RED_INTEGER;if(i===In)return n.RG;if(i===ro)return n.RG_INTEGER;if(i===ao)return n.RGBA_INTEGER;if(i===Cr||i===Rr||i===Ir||i===Pr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oo||i===lo||i===co||i===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uo||i===fo||i===po||i===mo||i===go||i===Dr||i===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uo||i===fo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===mo)return r.COMPRESSED_R11_EAC;if(i===go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dr)return r.COMPRESSED_RG11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xo||i===yo||i===_o||i===bo||i===wo||i===Mo||i===So||i===To||i===Ao||i===Eo||i===Co||i===Ro||i===Io||i===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===Lo||i===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Do)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uo||i===Fo||i===Lr||i===Oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qe({vertexShader:q1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,g=null,x=null,w=typeof XRWebGLBinding<"u",f=new jc,m={},b=t.getContextAttributes(),M=null,v=null,S=[],_=[],p=new Xe,y=null,T=null,E=new Yt;E.viewport=new nt;let I=new Yt;I.viewport=new nt;let D=[E,I],P=new Ka,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let B=S[ee];return B===void 0&&(B=new Rs,S[ee]=B),B.getTargetRaySpace()},this.getControllerGrip=function(ee){let B=S[ee];return B===void 0&&(B=new Rs,S[ee]=B),B.getGripSpace()},this.getHand=function(ee){let B=S[ee];return B===void 0&&(B=new Rs,S[ee]=B),B.getHandSpace()};function X(ee){let B=_.indexOf(ee.inputSource);if(B===-1)return;let q=S[B];q!==void 0&&(q.update(ee.inputSource,ee.frame,l||a),q.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Y);for(let ee=0;ee<S.length;ee++){let B=_[ee];B!==null&&(_[ee]=null,S[ee].disconnect(B))}U=null,V=null,f.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(M),g=null,h=null,d=null,s=null,v=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),T!==null){let ee=T.camera;ee.fov=T.fov,ee.zoom=T.zoom,ee.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Y),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,z=null,k=null;b.depth&&(k=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=b.stencil?Ji:Xi,z=b.stencil?Jn:It);let K={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(K),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new _t(h.textureWidth,h.textureHeight,{format:li,type:zt,depthTexture:new Bt(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new _t(g.framebufferWidth,g.framebufferHeight,{format:li,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Y(ee){for(let B=0;B<ee.removed.length;B++){let q=ee.removed[B],z=_.indexOf(q);z>=0&&(_[z]=null,S[z].disconnect(q))}for(let B=0;B<ee.added.length;B++){let q=ee.added[B],z=_.indexOf(q);if(z===-1){for(let K=0;K<S.length;K++)if(K>=_.length){_.push(q),z=K;break}else if(_[K]===null){_[K]=q,z=K;break}if(z===-1)break}let k=S[z];k&&k.connect(q)}}function O(ee,B){B===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(B.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let B=ee.near,q=ee.far;f.texture!==null&&(f.depthNear>0&&(B=f.depthNear),f.depthFar>0&&(q=f.depthFar)),P.near=I.near=E.near=B,P.far=I.far=E.far=q,(U!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,V=P.far),P.layers.mask=ee.layers.mask|6,E.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let z=ee.parent,k=P.cameras;O(P,z);for(let K=0;K<k.length;K++)O(k[K],z);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&ee.isPerspectiveCamera&&(T={camera:ee,fov:ee.fov,zoom:ee.zoom}),j(ee,P,z)};function j(ee,B,q){q===null?ee.matrix.copy(B.matrixWorld):(ee.matrix.copy(q.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(B.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(B.projectionMatrix),ee.projectionMatrixInverse.copy(B.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Es*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&g===null))return c},this.setFoveation=function(ee){c=ee,h!==null&&(h.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(ee){return m[ee]};let re=null;function ge(ee,B){if(u=B.getViewerPose(l||a),x=B,u!==null){let q=u.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let z=!1;q.length!==P.cameras.length&&(P.cameras.length=0,z=!0);for(let ae=0;ae<q.length;ae++){let me=q[ae],Le=null;if(g!==null)Le=g.getViewport(me);else{let Re=d.getViewSubImage(h,me);Le=Re.viewport,ae===0&&(e.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(v))}let Fe=D[ae];Fe===void 0&&(Fe=new Yt,Fe.layers.enable(ae),Fe.viewport=new nt,D[ae]=Fe),Fe.matrix.fromArray(me.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(me.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Le.x,Le.y,Le.width,Le.height),ae===0&&(P.matrix.copy(Fe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),z===!0&&P.cameras.push(Fe)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let ae=d.getDepthInformation(q[0]);ae&&ae.isValid&&ae.texture&&f.init(ae,s.renderState)}if(k&&k.includes("camera-access")&&w){e.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<q.length;ae++){let me=q[ae].camera;if(me){let Le=m[me];Le||(Le=new yr,m[me]=Le);let Fe=d.getCameraImage(me);Le.sourceTexture=Fe}}}}for(let q=0;q<S.length;q++){let z=_[q],k=S[q];z!==null&&k!==void 0&&k.update(z,B,l||a)}re&&re(ee,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),x=null}let De=new Df;De.setAnimationLoop(ge),this.setAnimationLoop=function(ee){re=ee},this.dispose=function(){}}},Y1=new Je,Gf=new Ze;Gf.set(-1,0,0,0,1,0,0,0,1);function Z1(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Pc(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,b,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&g(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),x(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),w(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,b,M):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Zt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Zt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Gf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,b,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*b,f.scale.value=M*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,b){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function w(f,m){let b=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,e,t,i){let s={},r={};function a(b,M){let v=M.program;i.uniformBlockBinding(b,v,s[b.id])}function o(b,M){let v=s[b.id];v===void 0&&(x(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",f));let S=M.program;i.updateUBOMapping(b,S);let _=e.render.frame;r[b.id]!==_&&(l(b),r[b.id]=_)}function c(b){let M=n.createBuffer(),v=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(b){let M=s[b.id],v=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,p=v.length;_<p;_++){let y=v[_];if(Array.isArray(y))for(let T=0,E=y.length;T<E;T++)u(y[T],_,T,S);else u(y,_,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,M,v,S){if(h(b,M,v,S)===!0){let _=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let T=0;T<p.length;T++){let E=p[T],I=w(E,!0);d(E,b.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function h(b,M,v,S){let _=b.value,p=M+"_"+v;if(Array.isArray(_)){S[p]===void 0&&(S[p]=[]);let y=S[p],T=!1;for(let E=0;E<_.length;E++)g(_[E],y,E)===!0&&(T=!0);return T}return g(_,S,p)}function g(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let S=M[v];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function x(b){let M=b.uniforms,v=0,S=16;for(let p=0,y=M.length;p<y;p++){let T=Array.isArray(M[p])?M[p]:[M[p]];for(let E=0,I=T.length;E<I;E++){let D=T[E],P=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(M[p])||Array.isArray(D.value),V=v;for(let W=0,Y=P.length;W<Y;W++){let O=P[W],j=w(O,U),re=v%S,ge=re%j.boundary,De=re+ge;v+=ge,De!==0&&S-De<j.storage&&(v+=S-De),W===0&&(V=v),v+=j.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((v-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}let _=v%S;return _>0&&(v+=S-_),b.__size=v,b.__cache={},this}function w(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let M=b.target;M.removeEventListener("dispose",f),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var J1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function $1(){return $i===null&&($i=new Yn(J1,16,16,In,jt),$i.name="DFG_LUT",$i.minFilter=yt,$i.magFilter=yt,$i.wrapS=Wi,$i.wrapT=Wi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Ho=class{constructor(e={}){let{canvas:t=ef(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=zt}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let w=g,f=new Set([ao,ro,so]),m=new Set([zt,It,Us,Jn,io,no]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,p=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,P=null,U=null,V=null;this._outputColorSpace=vi;let X=0,W=0,Y=null,O=-1,j=null,re=new nt,ge=new nt,De=null,ee=new st(0),B=0,q=t.width,z=t.height,k=1,K=null,oe=null,ae=new nt(0,0,q,z),me=new nt(0,0,q,z),Le=!1,Fe=new hn,Re=new Ba,et=!1,pt=!1,ht=new Je,Xt=new H,mt=new nt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function R(){return Y===null?k:1}let N=i;function ue(C,G){return t.getContext(C,G)}let Ce,Ge,ce,ut,Ie,ze,L,A,Z,le,ne,pe,xe,ie,se,_e,Pe,F,te,fe,ve,Me,Se;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Te,!1),N===null){let G="webgl2";if(N=ue(G,C),N===null)throw ue(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We("WebGLRenderer: "+C.message),C}function He(){Ce=new lv(N),Ce.init(),ve=new W1(N,Ce),Ge=new $g(N,Ce,e,ve),ce=new G1(N,Ce),Ge.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),P=N.createFramebuffer(),U=N.createFramebuffer(),V=N.createFramebuffer(),ut=new uv(N),Ie=new C1,ze=new H1(N,Ce,ce,Ie,Ge,ve,ut),L=new ov(E),A=new hm(N),Me=new jg(N,A),Z=new cv(N,A,ut,Me),le=new dv(N,Z,A,Me,ut),F=new fv(N,Ge,ze),se=new Kg(Ie),ne=new E1(E,L,Ce,Ge,Me,se),pe=new Z1(E,Ie),xe=new I1,ie=new F1(Ce),Pe=new Zg(E,L,ce,le,x,c),_e=new V1(E,le,Ge),Se=new j1(N,ut,Ge,ce),te=new Jg(N,Ce,ut),fe=new hv(N,Ce,ut),ut.programs=ne.programs,E.capabilities=Ge,E.extensions=Ce,E.properties=Ie,E.renderLists=xe,E.shadowMap=_e,E.state=ce,E.info=ut}w!==zt&&(T=new mv(w,t.width,t.height,o,s,r));let de=new Jc(E,N);this.xr=de,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C===void 0||C===k||(k=C,this.setSize(q,z,!1))},this.getSize=function(C){return C.set(q,z)},this.setSize=function(C,G,Q=!0){if(de.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,z=G,t.width=Math.floor(C*k),t.height=Math.floor(G*k),Q===!0&&(t.style.width=C+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(q*k,z*k).floor()},this.setDrawingBufferSize=function(C,G,Q){q=C,z=G,k=Q,t.width=Math.floor(C*Q),t.height=Math.floor(G*Q),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(w===zt){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(re)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,G,Q,J){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,G,Q,J),ce.viewport(re.copy(ae).multiplyScalar(R()).round())},this.getScissor=function(C){return C.copy(me)},this.setScissor=function(C,G,Q,J){C.isVector4?me.set(C.x,C.y,C.z,C.w):me.set(C,G,Q,J),ce.scissor(ge.copy(me).multiplyScalar(R()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){ce.setScissorTest(Le=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,Q=!0){let J=0;if(C){let $=!1;if(Y!==null){let be=Y.texture.format;$=f.has(be)}if($){let be=Y.texture.type,Ne=m.has(be),we=Pe.getClearColor(),Ee=Pe.getClearAlpha(),Ve=we.r,Ye=we.g,lt=we.b;Ne?(b[0]=Ve,b[1]=Ye,b[2]=lt,b[3]=Ee,N.clearBufferuiv(N.COLOR,0,b)):(M[0]=Ve,M[1]=Ye,M[2]=lt,M[3]=Ee,N.clearBufferiv(N.COLOR,0,M))}else J|=N.COLOR_BUFFER_BIT}G&&(J|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),T!==null&&T.dispose(),Pe.dispose(),xe.dispose(),ie.dispose(),ze.dispose(),Ie.dispose(),L.dispose(),le.dispose(),Z.dispose(),Me.dispose(),Se.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ch),de.removeEventListener("sessionend",Rh),Fn.stop()};function Ke(C){C.preventDefault(),Cc("WebGLRenderer: Context Lost."),I=!0}function ke(){Cc("WebGLRenderer: Context Restored."),I=!1;let C=ut.autoReset,G=_e.enabled,Q=_e.autoUpdate,J=_e.needsUpdate,$=_e.type;He(),ut.autoReset=C,_e.enabled=G,_e.autoUpdate=Q,_e.needsUpdate=J,_e.type=$}function Te(C){We("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let G=C.target;G.removeEventListener("dispose",tt),Dt(G)}function Dt(C){Ii(C),Ie.remove(C)}function Ii(C){let G=Ie.get(C).programs;G!==void 0&&(G.forEach(function(Q){ne.releaseProgram(Q)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,Q,J,$,be){G===null&&(G=Pt);let Ne=$.isMesh&&$.matrixWorld.determinantAffine()<0,we=jd(C,G,Q,J,$);ce.setMaterial(J,Ne);let Ee=Q.index,Ve=1;if(J.wireframe===!0){if(Ee=Z.getWireframeAttribute(Q),Ee===void 0)return;Ve=2}let Ye=Q.drawRange,lt=Q.attributes.position,Oe=Ye.start*Ve,at=(Ye.start+Ye.count)*Ve;be!==null&&(Oe=Math.max(Oe,be.start*Ve),at=Math.min(at,(be.start+be.count)*Ve)),Ee!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Ee.count)):lt!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,lt.count));let Et=at-Oe;if(Et<0||Et===1/0)return;Me.setup($,J,we,Q,Ee);let Mt,bt=te;if(Ee!==null&&(Mt=A.get(Ee),bt=fe,bt.setIndex(Mt)),$.isMesh)J.wireframe===!0?(ce.setLineWidth(J.wireframeLinewidth*R()),bt.setMode(N.LINES)):bt.setMode(N.TRIANGLES);else if($.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),ce.setLineWidth(Kt*R()),$.isLineSegments?bt.setMode(N.LINES):$.isLineLoop?bt.setMode(N.LINE_LOOP):bt.setMode(N.LINE_STRIP)}else $.isPoints?bt.setMode(N.POINTS):$.isSprite&&bt.setMode(N.TRIANGLES);if($.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))bt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Kt=$._multiDrawStarts,Ue=$._multiDrawCounts,ni=$._multiDrawCount,gt=Ee?A.get(Ee).bytesPerElement:1,On=Ie.get(J).currentProgram.getUniforms();for(let Qt=0;Qt<ni;Qt++)On.setValue(N,"_gl_DrawID",Qt),bt.render(Kt[Qt]/gt,Ue[Qt])}else if($.isInstancedMesh)bt.renderInstances(Oe,Et,$.count);else if(Q.isInstancedBufferGeometry){let Kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,Kt);bt.renderInstances(Oe,Et,Ue)}else bt.render(Oe,Et)};function Eh(C,G,Q,J){D!==null&&C.isNodeMaterial&&D.setObject(J,C),et===!0&&se.setState(C,Q,!1),C.transparent===!0&&C.side===rt&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Qs(C,G,J),C.side=Cn,C.needsUpdate=!0,Qs(C,G,J),C.side=rt):Qs(C,G,J)}this.compile=function(C,G,Q=null){Q===null&&(Q=C),D!==null&&D.renderStart(C,G,Q),_=ie.get(Q),_.init(G),y.push(_),Q.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),C!==Q&&C.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),pt=this.localClippingEnabled,et=se.init(this.clippingPlanes,pt),et===!0&&se.setGlobalState(this.clippingPlanes,G),D!==null&&_e.render(_.state.shadowsArray,Q,G);let J=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let we=be[Ne];Eh(we,Q,G,$),J.add(we)}else Eh(be,Q,G,$),J.add(be)}),_=y.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(C,G,Q=null){let J=this.compile(C,G,Q);return new Promise($=>{function be(){if(J.forEach(function(Ne){let Ee=Ie.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&J.delete(Ne)}),J.size===0){$(C);return}setTimeout(be,10)}Ce.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Tl=null;function Yd(C){Tl&&Tl(C)}function Ch(){Fn.stop()}function Rh(){Fn.start()}let Fn=new Df;Fn.setAnimationLoop(Yd),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(C){Tl=C,de.setAnimationLoop(C),C===null?Fn.stop():Fn.start()},de.addEventListener("sessionstart",Ch),de.addEventListener("sessionend",Rh),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,G);let Q=de.enabled===!0&&de.isPresenting===!0,J=T!==null&&(Y===null||Q)&&T.begin(E,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,G,Y),_=ie.get(C,y.length),_.init(G),_.state.textureUnits=ze.getTextureUnits(),y.push(_),ht.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Re.setFromArrayCamera(G):Fe.setFromProjectionMatrix(ht,Mi,G.reversedDepth),pt=this.localClippingEnabled,et=se.init(this.clippingPlanes,pt),S=xe.get(C,p.length),S.init(),p.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&Al(Ne,G,-1/0,E.sortObjects)}Al(C,G,0,E.sortObjects),S.finish(),D!==null&&D.updateLights(_.state.lightsArray),E.sortObjects===!0&&S.sort(K,oe),Ft=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ft&&Pe.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),et===!0&&se.beginShadows();let $=_.state.shadowsArray;if(_e.render($,C,G),et===!0&&se.endShadows(),(J&&T.hasRenderPass())===!1){let Ne=S.opaque,we=S.transmissive;if(_.setupLights(),G.isArrayCamera){let Ee=G.cameras;if(we.length>0)for(let Ve=0,Ye=Ee.length;Ve<Ye;Ve++){let lt=Ee[Ve];Ph(Ne,we,C,lt)}Ft&&Pe.render(C);for(let Ve=0,Ye=Ee.length;Ve<Ye;Ve++){let lt=Ee[Ve];Ih(S,C,lt,lt.viewport)}}else we.length>0&&Ph(Ne,we,C,G),Ft&&Pe.render(C),Ih(S,C,G)}Y!==null&&W===0&&(ze.updateMultisampleRenderTarget(Y),ze.updateRenderTargetMipmap(Y)),J&&T.end(E),C.isScene===!0&&C.onAfterRender(E,C,G),Me.resetDefaultState(),O=-1,j=null,y.pop(),y.length>0?(_=y[y.length-1],ze.setTextureUnits(_.state.textureUnits),et===!0&&se.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?S=p[p.length-1]:S=null,D!==null&&D.renderEnd()};function Al(C,G,Q,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let Ne=G.isArrayCamera?Re:Fe;if(!C.frustumCulled||C.intersectsFrustum(Ne)){J&&mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ht);let we=le.update(C),Ee=C.material;Ee.visible&&S.push(C,we,Ee,Q,mt.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Ne=G.isArrayCamera?Re:Fe;if(!C.frustumCulled||C.intersectsFrustum(Ne)){let we=le.update(C),Ee=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),mt.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),mt.copy(we.boundingSphere.center)),mt.applyMatrix4(C.matrixWorld).applyMatrix4(ht)),Array.isArray(Ee)){let Ve=we.groups;for(let Ye=0,lt=Ve.length;Ye<lt;Ye++){let Oe=Ve[Ye],at=Ee[Oe.materialIndex];at&&at.visible&&S.push(C,we,at,Q,mt.z,Oe,G)}}else Ee.visible&&S.push(C,we,Ee,Q,mt.z,null,G)}}}let be=C.children;for(let Ne=0,we=be.length;Ne<we;Ne++)Al(be[Ne],G,Q,J)}function Ih(C,G,Q,J){let{opaque:$,transmissive:be,transparent:Ne}=C;_.setupLightsView(Q),et===!0&&se.setGlobalState(E.clippingPlanes,Q),J&&ce.viewport(re.copy(J)),$.length>0&&Jr($,G,Q),be.length>0&&Jr(be,G,Q),Ne.length>0&&Jr(Ne,G,Q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ph(C,G,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[J.id]===void 0){let Oe=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[J.id]=new _t(1,1,{generateMipmaps:!0,type:Oe?jt:zt,minFilter:ai,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let be=_.state.transmissionRenderTarget[J.id],Ne=J.viewport||re;be.setSize(Ne.z*E.transmissionResolutionScale,Ne.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Ee=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(ee),B=E.getClearAlpha(),B<1&&E.setClearColor(16777215,.5),E.clear(),Ft&&Pe.render(Q);let Ye=E.toneMapping;E.toneMapping=ji;let lt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),_.setupLightsView(J),et===!0&&se.setGlobalState(E.clippingPlanes,J),Jr(C,Q,J),ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Et=G.length;at<Et;at++){let Mt=G[at],{object:bt,geometry:Kt,material:Ue,group:ni}=Mt;if(Ue.side===rt&&bt.layers.test(J.layers)){let gt=Ue.side;Ue.side=Zt,Ue.needsUpdate=!0,Dh(bt,Q,J,Kt,Ue,ni),Ue.side=gt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(ze.updateMultisampleRenderTarget(be),ze.updateRenderTargetMipmap(be))}E.setRenderTarget(we,Ee,Ve),E.setClearColor(ee,B),lt!==void 0&&(J.viewport=lt),E.toneMapping=Ye}function Jr(C,G,Q){let J=G.isScene===!0?G.overrideMaterial:null;for(let $=0,be=C.length;$<be;$++){let Ne=C[$],{object:we,geometry:Ee,group:Ve}=Ne,Ye=Ne.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),we.layers.test(Q.layers)&&Dh(we,G,Q,Ee,Ye,Ve)}}function Dh(C,G,Q,J,$,be){D!==null&&$.isNodeMaterial&&D.setObject(C,$),C.onBeforeRender(E,G,Q,J,$,be),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(E,G,Q,J,C,be),$.transparent===!0&&$.side===rt&&$.forceSinglePass===!1?($.side=Zt,$.needsUpdate=!0,E.renderBufferDirect(Q,G,J,$,C,be),$.side=Cn,$.needsUpdate=!0,E.renderBufferDirect(Q,G,J,$,C,be),$.side=rt):E.renderBufferDirect(Q,G,J,$,C,be),C.onAfterRender(E,G,Q,J,$,be)}function Lh(C){let G=0;for(let Q of C)Q.texture!==null&&G++;return G}function Qs(C,G,Q){G.isScene!==!0&&(G=Pt);let J=Ie.get(C),$=_.state.lights,be=_.state.shadowsArray,Ne=$.state.version,we=ne.getParameters(C,$.state,be,G,Q,_.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(we),Ve=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let Ye=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=L.get(C.envMap||J.environment,Ye),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",tt),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let lt=Ve.get(Ee);if(lt!==void 0){if(J.currentProgram===lt&&J.lightsStateVersion===Ne)return Uh(C,we),lt}else we.uniforms=ne.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,Q,we),C.onBeforeCompile(we,E),lt=ne.acquireProgram(we,Ee),Ve.set(Ee,lt),J.uniforms=we.uniforms;let Oe=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=se.uniform),Uh(C,we),J.needsLights=$d(C),J.lightsStateVersion=Ne,J.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.sunLights.value=$.state.sun,Oe.sunLightShadows.value=$.state.sunShadow,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.sunShadowMatrix.value=$.state.sunShadowMatrix,Oe.sunShadowCascade.value=$.state.sunShadowCascade,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Lh(_.state.lightProbeGridArray),J.currentProgram=lt,J.uniformsList=null,lt}function Zd(C,G,Q,J,$){let be=Ie.get(C),Ne=be.currentProgram.id+","+J+","+$,we=be.programVariants.get(Ne);return we===void 0?(we=Qs(C,G,Q),be.programVariants.set(Ne,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=J,be.toneMapping=$),we}function Nh(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=ks.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Uh(C,G){let Q=Ie.get(C);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function jd(C,G,Q,J,$){G.isScene!==!0&&(G=Pt),ze.resetTextureUnits();let be=G.fog,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,we=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ct.workingColorSpace,Ee=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=L.get(J.envMap||Ne,Ee),Ye=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,lt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,Et=!!Q.morphAttributes.color,Mt=ji;J.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Mt=E.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Kt=bt!==void 0?bt.length:0,Ue=Ie.get(J),ni=_.state.lights;if(et===!0&&(pt===!0||C!==j)){let St=C===j&&J.id===O;se.setState(J,C,St)}let gt=!1,On=!1;J.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ni.state.version||$.isBatchedMesh&&Ue.batching===!1||!$.isBatchedMesh&&Ue.batching===!0||$.isBatchedMesh&&Ue.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ue.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ue.instancing===!1||!$.isInstancedMesh&&Ue.instancing===!0||$.isSkinnedMesh&&Ue.skinning===!1||!$.isSkinnedMesh&&Ue.skinning===!0||$.isInstancedMesh&&Ue.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ue.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ue.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ue.instancingMorph===!1&&$.morphTexture!==null||Ue.envMap!==Ve||J.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==lt||Ue.morphTargets!==Oe||Ue.morphNormals!==at||Ue.morphColors!==Et||Ue.morphTargetsCount!==Kt||Ue.numLightProbeGrids!==Lh(_.state.lightProbeGridArray)?gt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Mt)&&(On=!0):(gt=!0,Ue.__version=J.version);let Qt=Ue.currentProgram;(gt===!0||On===!0)&&(Qt=On===!0?Zd(J,G,$,we,Mt):Qs(J,G,$),D&&J.isNodeMaterial&&D.onUpdateProgram(J,Qt,Ue));let $r=!1,xn=!1,kn=!1,dt=Qt.getUniforms(),Wt=Ue.uniforms;if(ce.useProgram(Qt.program)&&($r=!0,xn=!0,kn=!0),J.id!==O&&(O=J.id,xn=!0),$r||j!==C){ce.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(N,"projectionMatrix",C.projectionMatrix),dt.setValue(N,"viewMatrix",C.matrixWorldInverse);let Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(N,Xt.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&dt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&dt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,xn=!0,kn=!0)}if(Ue.needsLights&&(ni.state.sunShadowMap.length>0&&dt.setValue(N,"sunShadowMap",ni.state.sunShadowMap,ze),ni.state.directionalShadowMap.length>0&&dt.setValue(N,"directionalShadowMap",ni.state.directionalShadowMap,ze),ni.state.spotShadowMap.length>0&&dt.setValue(N,"spotShadowMap",ni.state.spotShadowMap,ze),ni.state.pointShadowMap.length>0&&dt.setValue(N,"pointShadowMap",ni.state.pointShadowMap,ze)),$.isSkinnedMesh){dt.setOptional(N,$,"bindMatrix"),dt.setOptional(N,$,"bindMatrixInverse");let St=$.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),dt.setValue(N,"boneTexture",St.boneTexture,ze))}$.isBatchedMesh&&(dt.setOptional(N,$,"batchingTexture"),dt.setValue(N,"batchingTexture",$._matricesTexture,ze),dt.setOptional(N,$,"batchingIdTexture"),dt.setValue(N,"batchingIdTexture",$._indirectTexture,ze),dt.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&dt.setValue(N,"batchingColorTexture",$._colorsTexture,ze));let Pi=Q.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&F.update($,Q,Qt),(xn||Ue.receiveShadow!==$.receiveShadow)&&(Ue.receiveShadow=$.receiveShadow,dt.setValue(N,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(Wt.envMapIntensity.value=G.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=$1()),xn){if(dt.setValue(N,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&Jd(Wt,kn),be&&J.fog===!0&&pe.refreshFogUniforms(Wt,be),pe.refreshMaterialUniforms(Wt,J,k,z,_.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let St=v,Ot=0;for(let Vi of _.state.lightProbeGridArray)Vi.texture!==null&&(St.textures[Ot]=Vi.texture,St.min[Ot]=Vi.boundingBox.min,St.max[Ot]=Vi.boundingBox.max,St.resolution[Ot]=Vi.resolution,St.intensity[Ot]=Vi.intensity,Ot++);for(let Vi in St)St[Vi].length=Ot;Wt.probesSH.value=St.textures,Wt.probesMin.value=St.min,Wt.probesMax.value=St.max,Wt.probesResolution.value=St.resolution,Wt.probesIntensity.value=St.intensity}ks.upload(N,Nh(Ue),Wt,ze)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ks.upload(N,Nh(Ue),Wt,ze),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&dt.setValue(N,"center",$.center),dt.setValue(N,"modelViewMatrix",$.modelViewMatrix),dt.setValue(N,"normalMatrix",$.normalMatrix),dt.setValue(N,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let St=J.uniformsGroups;for(let Ot=0,Vi=St.length;Ot<Vi;Ot++){let Oh=St[Ot];Se.update(Oh,Qt),Se.bind(Oh,Qt)}}return Qt}function Jd(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function $d(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,G,Q){let J=Ie.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ie.get(C.texture).__webglTexture=G,Ie.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let Q=Ie.get(C);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,Q=0){Y=C,X=G,W=Q;let J=null,$=!1,be=!1;if(C){let we=Ie.get(C);if(we.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(N.FRAMEBUFFER,we.__webglFramebuffer),re.copy(C.viewport),ge.copy(C.scissor),De=C.scissorTest,ce.viewport(re),ce.scissor(ge),ce.setScissorTest(De),O=-1;return}else if(we.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(we.__hasExternalTextures)ze.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ye=C.depthTexture;if(we.__boundDepthTexture!==Ye){if(Ye!==null&&Ie.has(Ye)&&(C.width!==Ye.image.width||C.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(be=!0);let Ve=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?J=Ve[G][Q]:J=Ve[G],$=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?J=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[Q]:J=Ve,re.copy(C.viewport),ge.copy(C.scissor),De=C.scissorTest}else re.copy(ae).multiplyScalar(k).round(),ge.copy(me).multiplyScalar(k).round(),De=Le;if(Q!==0&&(J=P),ce.bindFramebuffer(N.FRAMEBUFFER,J)&&ce.drawBuffers(C,J),ce.viewport(re),ce.scissor(ge),ce.setScissorTest(De),$){let we=Ie.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,we.__webglTexture,Q)}else if(be){let we=G;for(let Ee=0;Ee<C.textures.length;Ee++){let Ve=Ie.get(C.textures[Ee]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,Q,we)}}else if(C!==null&&Q!==0){let we=Ie.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,Q)}O=-1};function Fh(C){let G=Ie.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Ge.textureFormatReadable(C.format),G.__typeReadable=Ge.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,Q,J,$,be,Ne,we=0){if(!(C&&C.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=ce.getBoundFramebuffer(N.READ_FRAMEBUFFER);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ee);try{let Ye=C.textures[we],lt=Ye.format,Oe=Ye.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we);let at=Fh(Ye);if(at.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&Q>=0&&Q<=C.height-$&&N.readPixels(G,Q,J,$,ve.convert(lt),ve.convert(Oe),be)}finally{ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,G,Q,J,$,be,Ne,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(G>=0&&G<=C.width-J&&Q>=0&&Q<=C.height-$){let Ve=ce.getBoundFramebuffer(N.READ_FRAMEBUFFER);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ee);let Ye=C.textures[we],lt=Ye.format,Oe=Ye.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+we);let at=Fh(Ye);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(G,Q,J,$,ve.convert(lt),ve.convert(Oe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ve);let Mt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nf(N,Mt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(Mt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(C.image.width*J),be=Math.floor(C.image.height*J),Ne=G!==null?G.x:0,we=G!==null?G.y:0;ze.setTexture2D(C,0),ce.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Ne,we,$,be),ce.unbindTexture()},this.copyTextureToTexture=function(C,G,Q=null,J=null,$=0,be=0){let Ne,we,Ee,Ve,Ye,lt,Oe,at,Et,Mt=C.isCompressedTexture?C.mipmaps[be]:C.image;if(Q!==null)Ne=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,Ye=Q.min.y,lt=Q.isBox3?Q.min.z:0;else{let dt=Math.pow(2,-$);Ne=Math.floor(C.width*dt),we=Math.floor(C.height*dt),C.isDataArrayTexture?Ee=Mt.depth:C.isData3DTexture?Ee=Math.floor(Mt.depth*dt):Ee=1,Ve=0,Ye=0,lt=0}J!==null?(Oe=J.x,at=J.y,Et=J.z):(Oe=0,at=0,Et=0);let bt=ve.convert(G.format),Kt=ve.convert(G.type),Ue;G.isData3DTexture?(ze.setTexture3D(G,0),Ue=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),Ue=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),Ue=N.TEXTURE_2D),ce.activeTexture(N.TEXTURE0),ce.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),ce.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ce.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let ni=ce.getParameter(N.UNPACK_ROW_LENGTH),gt=ce.getParameter(N.UNPACK_IMAGE_HEIGHT),On=ce.getParameter(N.UNPACK_SKIP_PIXELS),Qt=ce.getParameter(N.UNPACK_SKIP_ROWS),$r=ce.getParameter(N.UNPACK_SKIP_IMAGES);ce.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),ce.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),ce.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),ce.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),ce.pixelStorei(N.UNPACK_SKIP_IMAGES,lt);let xn=C.isDataArrayTexture||C.isData3DTexture,kn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let dt=Ie.get(C),Wt=Ie.get(G),Pi=Ie.get(dt.__renderTarget),St=Ie.get(Wt.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Pi.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ot=0;Ot<Ee;Ot++)xn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,$,lt+Ot),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(G).__webglTexture,be,Et+Ot)),N.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+we,Oe,at,Oe+Ne,at+we,N.DEPTH_BUFFER_BIT,N.NEAREST);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Ie.has(C)){let dt=Ie.get(C),Wt=Ie.get(G);ce.bindFramebuffer(N.READ_FRAMEBUFFER,U),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Pi=0;Pi<Ee;Pi++)xn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dt.__webglTexture,$,lt+Pi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dt.__webglTexture,$),kn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,be,Et+Pi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,be),$!==0?N.blitFramebuffer(Ve,Ye,Ve+Ne,Ye+we,Oe,at,Oe+Ne,at+we,N.COLOR_BUFFER_BIT,N.NEAREST):kn?N.copyTexSubImage3D(Ue,be,Oe,at,Et+Pi,Ve,Ye,Ne,we):N.copyTexSubImage2D(Ue,be,Oe,at,Ve,Ye,Ne,we);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else kn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Ue,be,Oe,at,Et,Ne,we,Ee,bt,Kt,Mt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Ue,be,Oe,at,Et,Mt.width,Mt.height,Ee,bt,Mt.data):N.texSubImage3D(Ue,be,Oe,at,Et,Ne,we,Ee,bt,Kt,Mt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,Oe,at,Ne,we,bt,Kt,Mt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,Oe,at,Mt.width,Mt.height,bt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,be,Oe,at,Ne,we,bt,Kt,Mt);ce.pixelStorei(N.UNPACK_ROW_LENGTH,ni),ce.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),ce.pixelStorei(N.UNPACK_SKIP_PIXELS,On),ce.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),ce.pixelStorei(N.UNPACK_SKIP_IMAGES,$r),be===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(Ue),ce.unbindTexture()},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),ce.unbindTexture()},this.resetState=function(){X=0,W=0,Y=null,ce.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};ye();var kr=()=>new H,Xo=kr(),Hf=kr(),$c=kr(),Wf=kr(),Kc=kr(),Qc=new Je,eh=new Xn,Vs=new Xn,Qn=new hi,Or=288;function qf(n,e,t,i,s,r=!1){let a=!1;for(let o=t;o<i;o+=12)if(Xo.fromArray(e,o),Hf.fromArray(e,o+3),$c.fromArray(e,o+6),Wf.fromArray(e,o+9),n.intersectTriangle(Xo,Hf,$c,!1,Kc)||n.intersectTriangle(Xo,$c,Wf,!1,Kc)){let c=n.origin.distanceTo(Kc);if(c>.048&&c<s&&(s=c,a=!0,r))break}return a?s:1/0}function K1(n){let e=n.geometry.attributes.position.array,t=new Float32Array(Math.ceil(e.length/Or)*6);for(let i=0,s=0;i<e.length;i+=Or,s+=6){Qn.makeEmpty();for(let r=i,a=Math.min(i+Or,e.length);r<a;r+=3)Qn.expandByPoint(Xo.fromArray(e,r));Qn.min.toArray(t,s),Qn.max.toArray(t,s+3)}return n.geometry.boundingBox||n.geometry.computeBoundingBox(),{o:n,packed:t,arr:e}}var Yo=class{constructor(e){this.w=e,this.parts=e.seating.populations.map(()=>[]);for(let t of e.seating.nodes){let{lvl:i,club:s,skySeat:r}=t.userData;this.parts[s?(r?4:3)+2*i:i].push(t),t.geometry.computeBoundingBox()}this.arch=e.static.filter(t=>!/^(Net |Campus|Neighbourhood|Tram|Piazza|Medlock|Tree|Field markings|Grass|Standing seams)/.test(t.userData.group)&&!["glass","poly","paint","net","sign","poster","graphic","domprint","leaf","terrain"].includes(t.userData.style)).map(K1)}blocked(e){let t=e-.005;for(let{o:i,packed:s,arr:r}of this.arch)if(!(!i.visible||!Vs.intersectsBox(i.geometry.boundingBox))){for(let a=0,o=0;a<s.length;a+=6,o+=Or)if(Qn.min.fromArray(s,a),Qn.max.fromArray(s,a+3),Vs.intersectsBox(Qn)&&qf(Vs,r,o,Math.min(o+Or,r.length),t,!0)<t)return!0}return!1}find(e,t,i){Vs.set(t.position,e);let s=Vs.origin,r=1/0,a=null,o=this.w.seating.populations,c=this.w.data.locations;for(let l=0;l<o.length;l++){let u=o[l];for(let d=0;d<u.length;d++){let h=c[u[d]],g=h.x-s.x,x=h.y+.524-s.y,w=h.z-s.z,f=g*e.x+x*e.y+w*e.z;if(!(f<-.26||f>r+.768||h===i||g*g+x*x+w*w-f*f>.59))for(let m of this.parts[l]){if(!m.visible||d>=m.count)continue;m.getMatrixAt(d,Qc),Qc.invert(),eh.copy(Vs).applyMatrix4(Qc);let b=m.geometry;if(!eh.intersectsBox(b.boundingBox))continue;let M=b.attributes.position.array,v=qf(eh,M,0,M.length,r);v>=r||v<t.near||(r=v,a=h)}}}return this.distance=r,a}};ye();ye();var yi=Uint8Array,Gs=Uint16Array,Q1=Int32Array,Xf=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yf=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ex=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zf=function(n,e){for(var t=new Gs(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Q1(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},jf=Zf(Xf,2),Jf=jf.b,tx=jf.r;Jf[28]=258,tx[258]=28;var $f=Zf(Yf,0),ix=$f.b,M3=$f.r,nh=new Gs(32768);for(vt=0;vt<32768;++vt)pn=(vt&43690)>>1|(vt&21845)<<1,pn=(pn&52428)>>2|(pn&13107)<<2,pn=(pn&61680)>>4|(pn&3855)<<4,nh[vt]=((pn&65280)>>8|(pn&255)<<8)>>1;var pn,vt,Br=(function(n,e,t){for(var i=n.length,s=0,r=new Gs(e);s<i;++s)n[s]&&++r[n[s]-1];var a=new Gs(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Gs(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],u=e-n[s],d=a[n[s]-1]++<<u,h=d|(1<<u)-1;d<=h;++d)o[nh[d]>>c]=l}else for(o=new Gs(i),s=0;s<i;++s)n[s]&&(o[s]=nh[a[n[s]-1]++]>>15-n[s]);return o}),zr=new yi(288);for(vt=0;vt<144;++vt)zr[vt]=8;var vt;for(vt=144;vt<256;++vt)zr[vt]=9;var vt;for(vt=256;vt<280;++vt)zr[vt]=7;var vt;for(vt=280;vt<288;++vt)zr[vt]=8;var vt,Kf=new yi(32);for(vt=0;vt<32;++vt)Kf[vt]=5;var vt;var nx=Br(zr,9,1);var sx=Br(Kf,5,1),th=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ki=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ih=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},rx=function(n){return(n+7)/8|0},ax=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new yi(n.subarray(e,t))};var ox=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Bi=function(n,e,t){var i=new Error(e||ox[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Bi),!t)throw i;return i},lx=function(n,e,t,i){var s=n.length,r=i?i.length:0,a=s*8,o=!t,c=e.i,l=o||c!=2,u=e.f||0,d=e.p||0,h=e.b||0,g=e.l,x=e.d,w=e.m,f=e.n;if(!s||u&&!g)return o?new yi(0):t.subarray(0,e.b||0);o&&(t=new yi(s*3));var m=function(ae){var me=t.length;if(ae>me){var Le=new yi(Math.max(me*2,ae));Le.set(t),t=Le}};do{if(!g){u=ki(n,d,1);var b=ki(n,d+1,3);if(d+=3,b)if(b==1)g=nx,x=sx,w=9,f=5;else if(b==2){var _=ki(n,d,31)+257,p=ki(n,d+10,15)+4,y=_+ki(n,d+5,31)+1;d+=14;for(var T=new yi(y),E=new yi(19),I=0;I<p;++I)E[ex[I]]=ki(n,d+I*3,7);d+=p*3;for(var D=th(E),P=(1<<D)-1,U=Br(E,D,1),I=0;I<y;){var V=U[ki(n,d,P)];d+=V&15;var M=V>>4;if(M<16)T[I++]=M;else{var X=0,W=0;for(M==16?(W=3+ki(n,d,3),d+=2,X=T[I-1]):M==17?(W=3+ki(n,d,7),d+=3):M==18&&(W=11+ki(n,d,127),d+=7);W--;)T[I++]=X}}var Y=T.subarray(0,_),O=T.subarray(_);w=th(Y),f=th(O),g=Br(Y,w,1),x=Br(O,f,1)}else Bi(1);else{var M=rx(d)+4,v=n[M-4]|n[M-3]<<8,S=M+v;if(S>s){c&&Bi(0);break}l&&m(h+v),t.set(n.subarray(M,Math.min(S,M+t.length-h)),h),e.b=h+=v,e.p=d=S*8,e.f=u;continue}if(d>a){c&&Bi(0);break}}l&&m(h+131072);for(var j=(1<<w)-1,re=(1<<f)-1,ge=d;;ge=d){var X=g[ih(n,d)&j],De=X>>4;if(d+=X&15,d>a){c&&Bi(0);break}if(X||Bi(2),De<256)t[h++]=De;else if(De==256){ge=d,g=null;break}else{var ee=De-254;if(De>264){var I=De-257,B=Xf[I];ee=ki(n,d,(1<<B)-1)+Jf[I],d+=B}var q=x[ih(n,d)&re],z=q>>4;q||Bi(3),d+=q&15;var O=ix[z];if(z>3){var B=Yf[z];O+=ih(n,d)&(1<<B)-1,d+=B}if(d>a){c&&Bi(0);break}l&&m(h+131072);var k=h+ee;if(h<O){var K=r-O,oe=Math.min(O,k);for(K+h<0&&Bi(3);h<oe;++h)t[h]=i[K+h]}for(;h<k;++h)t[h]=t[h-O]}}e.l=g,e.p=ge,e.b=h,e.f=u,g&&(u=1,e.m=w,e.d=x,e.n=f)}while(!u&&(l||h<t.length));return h!=t.length&&o?ax(t,0,h):t.subarray(0,h)};var cx=new yi(0);var hx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Bi(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},ux=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Qf(n,e){var t=hx(n),i=n.length-t-8,s=ux(n);return(i<0||s>i*1032)&&Bi(6,"invalid gzip data"),lx(n.subarray(t,-8),{i:2},e&&e.out||new yi(s),e&&e.dictionary)}var fx=typeof TextDecoder<"u"&&new TextDecoder,dx=0;try{fx.decode(cx,{stream:!0}),dx=1}catch{}ye();var bi={};bi.supported=!0;bi.ready=Promise.resolve();function _i(n){if(!n)throw new Error("Assertion failed")}function Zo(n){return n>>>1^-(n&1)}bi.decodeVertexBuffer=(n,e,t,i,s)=>{_i(i[0]===160||i[0]===161);let r=i[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),c=r===0?t:t+t/4,l=i.length-c,u=i.slice(l,l+t),d=r===0?null:i.slice(l+t,l+c),h=1,g=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let w=0;w<e;w+=a){let f=Math.min(e-w,a),m=(f+15&-16)>>>4,b=(m+3&-4)>>>2,M=h;h+=r===0?0:t/4,o.fill(0);for(let v=0;v<t;v++){let S=v*f,_=r===0?0:i[M+(v>>>2)]>>>((v&3)<<1)&3;if(_===2)continue;if(_===3){o.set(i.subarray(h,h+f),S),h+=f;continue}let p=h;h+=b;for(let y=0;y<m;y++){let T=i[p+(y>>>2)]>>>((y&3)<<1)&3,E=g[r===0?0:_+1][T],I=S+(y<<4);if(E!==0)if(E===1){let D=h;h+=2;for(let P=0;P<16;P++){let U=P&7,V=i[D+(P>>>3)]>>>U&1;V===1&&(V=i[h++]),o[I+P]=V}}else if(E===2){let D=h;h+=4;for(let P=0;P<16;P++){let U=6-((P&3)<<1),V=i[D+(P>>>2)]>>>U&3;V===3&&(V=i[h++]),o[I+P]=V}}else if(E===4){let D=h;h+=8;for(let P=0;P<16;P++){let U=4-((P&1)<<2),V=i[D+(P>>>1)]>>>U&15;V===15&&(V=i[h++]),o[I+P]=V}}else o.set(i.subarray(h,h+16),I),h+=16}}for(let v=0;v<f;v++){let S=w+v;for(let _=0;_<t;_+=4){let p=r===0?0:d[_>>>2]&3;if(_i(p!==3),p===0)for(let y=_;y<_+4;y++){let T=Zo(o[y*f+v]),E=u[y]+T&255,I=S*t+y;n[I]=u[y]=E}else if(p===1)for(let y=_;y<_+4;y+=2){let T=Zo(o[y*f+v]+(o[(y+1)*f+v]<<8)),E=u[y]+(u[y+1]<<8);E=E+T&65535;let I=S*t+y;n[I]=u[y]=E&255,n[I+1]=u[y+1]=E>>>8}else if(p===2){let y=_,T=o[y*f+v]+(o[(y+1)*f+v]<<8)+(o[(y+2)*f+v]<<16)+(o[(y+3)*f+v]<<24),E=u[y]+(u[y+1]<<8)+(u[y+2]<<16)+(u[y+3]<<24),I=d[_>>>2]>>>4;E=E^(T>>>I|T<<32-I);let D=S*t+y;n[D]=u[y]=E&255,n[D+1]=u[y+1]=E>>>8&255,n[D+2]=u[y+2]=E>>>16&255,n[D+3]=u[y+3]=E>>>24}}}}let x=Math.max(c,r===0?32:24);if(_i(h==i.length-x),s==="OCTAHEDRAL"){_i(t===4||t===8);let w=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4),f=t===4?127:32767;for(let m=0;m<e*4;m+=4){let b=w[m+0],M=w[m+1],v=w[m+2];b/=v,M/=v;let S=1-Math.abs(b)-Math.abs(M),_=Math.max(-S,0);b-=b>=0?_:-_,M-=M>=0?_:-_;let p=f/Math.sqrt(b*b+M*M+S*S);w[m+0]=Math.round(b*p),w[m+1]=Math.round(M*p),w[m+2]=Math.round(S*p)}}else if(s==="QUATERNION"){_i(t===8);let w=new Int16Array(n.buffer,n.byteOffset,e*4);for(let f=0;f<e*4;f+=4){let m=w[f+3],b=m&3,M=Math.SQRT1_2/(m|3),v=w[f+0]*M,S=w[f+1]*M,_=w[f+2]*M,p=Math.sqrt(Math.max(0,1-v*v-S*S-_*_));w[f+(b+1)%4]=Math.round(v*32767),w[f+(b+2)%4]=Math.round(S*32767),w[f+(b+3)%4]=Math.round(_*32767),w[f+(b+0)%4]=Math.round(p*32767)}}else if(s==="EXPONENTIAL"){_i((t&3)===0);let w=new Uint32Array(1),f=new Float32Array(w.buffer),m=new Int32Array(n.buffer,n.byteOffset,e*(t/4)),b=new Float32Array(n.buffer,n.byteOffset,e*(t/4));for(let M=0;M<e*(t/4);M++){let v=m[M],S=v>>24,_=v<<8>>8;w[0]=S+127<<23,b[M]=f[0]*_}}else if(s==="COLOR"){_i(t===4||t===8);let w=(1<<t*2)-1,f=new(t===4?Uint8Array:Uint16Array)(n.buffer,n.byteOffset,e*4),m=new(t===4?Int8Array:Int16Array)(n.buffer,n.byteOffset,e*4);for(let b=0;b<e*4;b+=4){let M=f[b+0],v=m[b+1],S=m[b+2],_=f[b+3],y=(1<<31-Math.clz32(_)+1)-1,T=M+v-S,E=M+S,I=M-v-S,D=_&y>>1;D=D<<1|D&1;let P=w/y;f[b+0]=Math.round(T*P),f[b+1]=Math.round(E*P),f[b+2]=Math.round(I*P),f[b+3]=Math.round(D*P)}}};function es(n,e){return n[n.offset-1-e&n.length-1]}function Ut(n,e){let t=n.offset;n[t]=e,n.offset=t+1&n.length-1}bi.decodeIndexBuffer=(n,e,t,i)=>{_i(i[0]===225),_i(e%3===0),_i(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=e/3,a=1,o=a+r,c=i.length-16;function l(){let f=0;for(let m=0;;m+=7){let b=i[o++];if(f|=(b&127)<<m,b<128)return f}}let u=0,d=0,h=new Uint32Array(32),g=new Uint32Array(16);h.offset=0,g.offset=0;function x(f){return d+=Zo(f)}let w=0;for(let f=0;f<r;f++){let m=i[a++],b=m>>>4,M=m&15;if(b<15){let v=es(h,(b<<1)+0),S=es(h,(b<<1)+1),_=-1;if(M===0)_=u++,Ut(g,_);else if(M<13)_=es(g,M);else if(M===13)_=--d,Ut(g,_);else if(M===14)_=++d,Ut(g,_);else if(M===15){let p=l();_=x(p),Ut(g,_)}Ut(h,S),Ut(h,_),Ut(h,_),Ut(h,v),s[w++]=v,s[w++]=S,s[w++]=_}else{let v=-1,S=-1,_=-1;if(M<14){let p=i[c+M],y=p>>>4,T=p&15;v=u++,y===0?S=u++:S=es(g,y-1),T===0?_=u++:_=es(g,T-1),Ut(g,v),y===0&&Ut(g,S),T===0&&Ut(g,_)}else{let p=i[o++];p===0&&(u=0);let y=p>>>4,T=p&15;M===14?v=u++:v=x(l()),y===0?S=u++:y===15?S=x(l()):S=es(g,y-1),T===0?_=u++:T===15?_=x(l()):_=es(g,T-1),Ut(g,v),(y===0||y===15)&&Ut(g,S),(T===0||T===15)&&Ut(g,_)}Ut(h,v),Ut(h,S),Ut(h,S),Ut(h,_),Ut(h,_),Ut(h,v),s[w++]=v,s[w++]=S,s[w++]=_}}};bi.decodeIndexSequence=(n,e,t,i)=>{_i(i[0]===209),_i(t===2||t===4);let s;t===2?s=new Uint16Array(n.buffer):s=new Uint32Array(n.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let u=i[r++];if(c|=(u&127)<<l,u<128)return c}}let o=new Uint32Array(2);for(let c=0;c<e;c++){let l=a(),u=l&1,d=Zo(l>>>1);s[c]=o[u]+=d}};bi.decodeGltfBuffer=(n,e,t,i,s,r)=>{let a={ATTRIBUTES:bi.decodeVertexBuffer,TRIANGLES:bi.decodeIndexBuffer,INDICES:bi.decodeIndexSequence};_i(a[s]!==void 0),a[s](n,e,t,i,r)};bi.decodeGltfBufferAsync=(n,e,t,i,s)=>{let r=new Uint8Array(n*e);return bi.decodeGltfBuffer(r,n,e,t,i,s),Promise.resolve(r)};var Jt=n=>new H(n[0],n[2],-n[1]);var Qi=globalThis.EASTLANDS||null,ed=typeof je>"u"?{}:je,jo=n=>Qi?.[n]||"./"+n+(ed[n]?"?v="+ed[n]:"");async function px(n){if(Qi&&Qi[n]){let t=atob(Qi[n].split(",")[1]),i=new Uint8Array(t.length);for(let s=0;s<i.length;s++)i[s]=t.charCodeAt(s);return i}let e=await fetch(jo(n),{priority:"high"});if(!e.ok)throw Error(n+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function td(n,e=!0,t=8){let i=await new wr().loadAsync(jo(n));return e&&(i.wrapS=i.wrapT=Ss),i.minFilter=ai,i.magFilter=yt,i.anisotropy=t,i.name=n,i}async function id(n){let e=await px("etihad.stad");n(.4);let t;if(typeof DecompressionStream=="function")try{let M=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));t=new Uint8Array(await new Response(M).arrayBuffer())}catch{}t??(t=Qf(e)),e=null;let s=4+new DataView(t.buffer,t.byteOffset).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(4,s)));function a(M,v,S,_){let p=new Uint8Array(M*v);return bi.decodeVertexBuffer(p,M,v,t.subarray(s+S,s+S+_)),p}let o=r.indirect?a(r.indirect[0],4,...r.indirect.slice(1)):null,c=0,l=r.reverse?a(r.reverse[0],4,...r.reverse.slice(1)):null,u=r.flood?a(r.flood[0],4,...r.flood.slice(1)):null,d=[],h=new Map;for(let[M,v,S,_,p,y,T,E]of r.meshes){let I=a(S,_,p,y),D=new Int32Array(I.buffer),P=new Uint16Array(I.buffer),U=new Float32Array(S*3),V=new Uint8Array(S*4),X=new Uint16Array(S*2);for(let O=0,j=0;O<S;O++,j+=_){let re=j>>2;U[3*O]=D[re]/4096,U[3*O+1]=D[re+2]/4096,U[3*O+2]=-D[re+1]/4096,V[4*O]=I[j+12],V[4*O+1]=I[j+13],V[4*O+2]=I[j+14],V[4*O+3]=I[j+15],_===20&&(X[2*O]=P[j/2+8],X[2*O+1]=P[j/2+9])}let W=new ui,Y=h.get(S);if(!Y){let O=S>65535?new Uint32Array(S*1.5):new Uint16Array(S*1.5);for(let j=0,re=0;j<S;j+=4,re+=6)O[re]=j,O[re+1]=j+1,O[re+2]=j+2,O[re+3]=j,O[re+4]=j+2,O[re+5]=j+3;Y=new kt(O,1),h.set(S,Y)}if(W.setIndex(Y),E){let O=a(S,4,T,E);W.setAttribute("polish",new kt(new Int8Array(O.buffer,O.byteOffset,O.byteLength),4,!0))}W.setAttribute("position",new kt(U,3)),W.setAttribute("tint",new kt(V,4,!0)),W.setAttribute("uv",new kt(X,2,!0)),o&&(M.startsWith("Seat_L")||W.setAttribute("irradiance",new kt(o.subarray(c,c+4*S),4,!0)),u&&!M.startsWith("Seat_L")&&W.setAttribute("spotsLight",new kt(u.subarray(c,c+4*S),4,!0)),c+=4*S),W.computeBoundingSphere(),d.push({group:M,material:v,geometry:W})}n(.64);let g=a(r.chairs,24,...r.chairData),x=new DataView(g.buffer),w=[],f=new Map,m=new Map;for(let[M,v]of r.blocks.entries())v.i=M,v.rows=new Map,v.start=v.first,v.end=v.first+v.count,f.set(v.id,v);for(let M=0;M<r.chairs;M++){let v=M*24,S=x.getFloat32(v,!0),_=x.getFloat32(v+8,!0),p=-x.getFloat32(v+4,!0),y=x.getFloat32(v+12,!0),T=x.getUint16(v+16,!0),E=g[v+18],I=g[v+19],D=g[v+20],P=g[v+21],U={x:S,y:_,z:p,a:y,id:T,row:E,no:I,flags:D,side:P,index:M},V=f.get(T);if(!V)throw Error("Missing stand "+T);V.rows.has(E)||V.rows.set(E,[]),V.rows.get(E).push(U),w.push(U),m.set(T*1e4+E*100+I,U)}r.spots.forEach(M=>{M.eye=Jt(M.pos),M.target=Jt(M.look)});let b=Object.fromEntries(r.spots.map(M=>[M.id,M]));return{...r,geos:d,locations:w,spots:b,parts:f,lookup:m,backLight:l,instanceLight:o?.subarray(c),instanceLights:u?.subarray(c)}}var Vr=()=>new Promise(n=>requestAnimationFrame(n));var{sin:ts,cos:Pn,min:N3,max:U3,acos:F3,asin:nd,atan2:Jo,PI:Dn}=Math,Gr=Dn/180,Ei=Ai.clamp,sd=new H(0,1,0),Hr=(n,e)=>n+Math.atan2(ts(e-n),Pn(e-n)),mx=n=>n*n*(3-2*n),Ln=(n,e=3)=>String(n).padStart(e,"0"),Wr=["\u4E1C\u770B\u53F0","\u4E1C\u5357\u89D2","\u5357\u770B\u53F0","\u897F\u5357\u89D2","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u897F\u5317\u89D2","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0","\u4E1C\u5317\u89D2"],Ko=["\u4E0B\u5C42","\u4E2D\u5C42","\u5317\u4FA7\u4E0A\u5C42","\u4E0A\u5C42","\u5357\u4FA7\u4E0A\u5C42"],Hs={lightSlot:["\u900F\u5149\u9AD8\u7A97","\u4E1C\u4FA7 \xB7 \u7ACB\u9762\u659C\u6491\u4E0E\u767E\u53F6","layers"],louvres:["\u672B\u6392\u767E\u53F6","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u9876\u90E8\u8D70\u9053","layers"],topStep:["\u6700\u9AD8\u4E00\u6392","\u4E1C\u770B\u53F0 \xB7 305 \u533A\u672B\u6392","stadium"],cityMosaic:["\u767D\u8272 CITY \u6392\u5B57","\u6B63\u5BF9\u4E1C\u770B\u53F0 \xB7 \u4E09\u5C42\u5EA7\u4F4D","stadium"],eastCloth:["\u7403\u8FF7\u6A2A\u5E45","\u4E1C\u770B\u53F0 \xB7 \u5E03\u5E45\u4E0E\u5EA7\u5E2D","layers"],westCloth:["\u897F\u4FA7\u6A2A\u5E45","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u7EA2\u84DD\u5E03\u5E45","layers"],fanBanner:["\u6A2A\u5E45\u8FD1\u666F","\u4E0A\u5C42 \xB7 \u7F1D\u8FB9\u4E0E\u91D1\u5C5E\u6263","layers"],upperExit:["316 \u533A\u5165\u53E3","\u5357\u770B\u53F0\u4E0A\u5C42 \xB7 \u5206\u6D41\u697C\u68AF","arch"],upperWalk:["\u8D70\u51FA\u901A\u9053","316 \u533A \xB7 \u671B\u5411\u5317\u770B\u53F0","stadium"],upperDoor:["\u697C\u68AF\u95F4","316 \u533A \xB7 \u51FA\u53E3\u5185\u4FA7","arch"],upperReturn:["\u4E1C\u770B\u53F0\u4E0A\u5C42","305 \u533A \xB7 \u901A\u9053\u4E0A\u65B9","seat"],southName:["\u5357\u770B\u53F0\u5B57\u724C","\u4E0A\u5C42 \xB7 ETIHAD STADIUM","layers"],letterSide:["\u5B57\u724C\u4FA7\u9762","\u94DD\u5236\u5305\u8FB9\u4E0E\u706F\u7BB1\u5B57","layers"],southUpper:["\u5357\u770B\u53F0\u6B63\u9762","\u5854\u697C\u3001\u5305\u53A2\u4E0E\u4E09\u5C42\u770B\u53F0","stadium"],southMark:["PUMA \u8DC3\u732B","\u5357\u770B\u53F0 \xB7 \u8D5E\u52A9\u6807\u5FD7","layers"],southGlass:["\u5357\u7ACB\u9762","\u73BB\u7483\u5E55\u5899\u4E0E\u961F\u5FBD","arch"],southCat:["\u5357\u770B\u53F0\u5916\u5899","\u73BB\u7483\u5E55\u5899 \xB7 \u84DD\u8272\u8DC3\u732B","layers"],southDusk:["\u5357\u4FA7\u5916\u5899","\u4ECE\u4E1C\u5357\u89D2\u671B\u5411\u961F\u5FBD","arch"],gateLetters:["\u897F\u4FA7\u7403\u573A\u540D","\u63A5\u5F85\u5927\u5385\u5916\u5899 \xB7 \u7ACB\u4F53\u5B57","arch"],eaves:["\u900F\u5149\u5C4B\u6A90","\u897F\u770B\u53F0 \xB7 \u6AA9\u6761\u4E0E\u5DE5\u5B57\u6881","layers"],northTip:["\u5317\u770B\u53F0\u6881\u7AEF","\u5916\u6311\u77ED\u6881 \xB7 \u8FDE\u63A5\u677F","layers"],lineArray:["\u60AC\u540A\u97F3\u7BB1","\u4E1C\u770B\u53F0 \xB7 \u5F27\u5F62\u7EBF\u9635\u5217","layers"],goalCam:["\u95E8\u540E\u673A\u4F4D","\u9065\u63A7\u4E91\u53F0\u4E0E\u9540\u819C\u955C\u7EC4","camera"],sideMic:["\u573A\u8FB9\u62FE\u97F3","\u4E1C\u4FA7\u8FB9\u7EBF \xB7 \u9632\u98CE\u7F69","layers"],cameraRig:["\u8F6C\u64AD\u6444\u5F71\u673A","\u4E2D\u7EBF\u9644\u8FD1 \xB7 \u673A\u8EAB\u4E0E\u4E91\u53F0","camera"],suite:["\u89C2\u8D5B\u5305\u53A2","\u5317\u770B\u53F0 \xB7 \u6A61\u6728\u9910\u5385","layers"],tap:["\u53F0\u9762\u7EC6\u8282","\u9EC4\u94DC\u996E\u6599\u9F99\u5934","layers"],boxDoor:["\u5305\u53A2\u63A8\u62C9\u95E8","\u4ECE\u5BA4\u5185\u671B\u5411\u8349\u576A","arch"],roomSeat:["\u79C1\u4EBA\u9633\u53F0","\u5317\u770B\u53F0\u9AD8\u4F4D\u89C2\u8D5B","stadium"],terrace:["\u9633\u53F0\u6392\u5EA7","\u53CC\u6392\u8F6F\u6905\u4E0E\u73BB\u7483\u62A4\u680F","layers"],privateBar:["\u5305\u53A2\u5427\u53F0","\u9762\u5411\u9910\u684C\u4E0E\u5C55\u793A\u67B6","layers"],lodge:["\u5317\u770B\u53F0\u9876\u5C42","\u89C2\u8D5B\u5305\u53A2\u5916\u7ACB\u9762","arch"],cornerSteel:["\u897F\u5357\u89D2\u94A2\u67B6","\u8F6C\u89D2\u68C0\u4FEE\u5ECA\u4E0E\u9AD8\u7A97","layers"],highWire:["\u5317\u770B\u53F0\u6A2A\u7D22","\u63A5\u5934\u4E0E\u6241\u94A2\u8033\u677F","stadium"],roofPin:["\u5F20\u7D27\u63A5\u5934","\u5317\u7AEF\u94A2\u7D22 \xB7 \u9500\u8F74\u7EC6\u8282","layers"],northArray:["\u5317\u770B\u53F0\u97F3\u7BB1","\u7AD6\u5411\u9635\u5217 \xB7 \u94A2\u7D22\u60AC\u6302","layers"],covScreen:["\u8D5B\u524D\u5BF9\u9635","\u4E1C\u5357\u89D2\u5927\u5C4F \xB7 CITY / COV","layers"],asahiBank:["\u53CC\u6392 Asahi","\u5357\u95E8\u540E \xB7 \u5206\u6392\u6EDA\u52A8","layers"],covHome:["\u4E3B\u573A\u6B22\u8FCE\u8BED","\u5357\u770B\u53F0 \xB7 \u4E2D\u6BB5\u56FA\u5B9A\u5C4F","layers"],covGoal:["\u767D\u8272\u8FDB\u7403\u5C4F","\u4E1C\u770B\u53F0 \xB7 GOAL","layers"],attendance:["\u5230\u573A\u4EBA\u6570","60,765 \xB7 \u4E1C\u5357\u89D2\u5927\u5C4F","layers"],hospitality:["\u6BD4\u8D5B\u5E7F\u544A","\u66FC\u57CE\u793C\u9047 \xB7 \u4E1C\u770B\u53F0","layers"],coventry:["\u5317\u770B\u53F0\u5305\u53A2","\u66FC\u57CE\u5BF9\u8003\u6587\u5782 \xB7 \u5B9E\u62CD\u673A\u4F4D","stadium"],september:["\u897F\u5317\u89D2\u8D5B\u524D","\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170 \xB7 \u5B9E\u62CD\u673A\u4F4D","stadium"],fixture:["\u5BF9\u9635\u5927\u5C4F","\u8054\u8D5B\u8D5B\u524D \xB7 \u4E24\u961F\u961F\u5FBD","layers"],ohana:["\u70ED\u8EAB\u73AF\u5C4F","Yas Residences \xB7 \u4E1C\u770B\u53F0","layers"],mandarin:["\u6BD4\u8D5B\u73AF\u5C4F","\u6587\u534E\u4E1C\u65B9 \xB7 \u5357\u770B\u53F0","layers"],celebration:["\u8FDB\u7403\u73AF\u5C4F","\u8FDE\u7EED\u7FFB\u52A8\u7684 GOAL","layers"],runoff:["\u89D2\u65D7\u8FB9\u7684\u5C0F\u724C","\u897F\u5317\u89D2 \xB7 \u4E09\u5757\u5370\u5237\u677F","pin"],railGate:["\u901A\u5F80\u573A\u5730","032 \u533A \xB7 \u62A4\u680F\u4E0E\u901A\u9053\u95E8","pin"],switchBox:["\u573A\u8FB9\u8BBE\u5907\u67DC","\u897F\u5317\u89D2 \xB7 \u6563\u70ED\u5B54\u4E0E\u642D\u6263","layers"],academy:["\u79FB\u52A8\u7403\u95E8","\u5317\u4FA7\u70ED\u8EAB\u533A \xB7 \u9632\u98DE\u7403\u7F51","field"],bollards:["\u573A\u8FB9\u9694\u79BB\u7EF3","\u6280\u672F\u533A \xB7 \u9540\u94EC\u7ACB\u67F1","pin"],sponsorPaint:["\u8FB9\u7EBF\u5B57\u6807","\u6280\u672F\u533A\u8349\u9762 \xB7 \u4FEF\u89C6","field"],dew:["\u53F6\u5C16\u6C34\u73E0","\u6E7F\u8349 \xB7 \u8D34\u5730 3.8 \u5398\u7C73","drop"],spray:["\u9006\u5149\u6C34\u96FE","\u897F\u4FA7\u8349\u576A \xB7 \u8D5B\u524D\u6D12\u6C34","drop"],watering:["\u5168\u573A\u55B7\u704C","\u897F\u4FA7\u8FB9\u7EBF \xB7 \u6C34\u5F27","field"],jet:["\u65CB\u8F6C\u55B7\u5934","\u55B7\u5634 \xB7 \u5347\u964D\u7B52\u4E0E\u5BC6\u5C01\u73AF","layers"],droplets:["\u6C34\u6EF4\u8FD1\u666F","\u8349\u5C16\u9AD8\u5EA6 \xB7 \u55B7\u704C\u6C34\u67F1","drop"],dining:["\u7A97\u8FB9\u9910\u5E2D","\u96A7\u9053\u4FF1\u4E50\u90E8 \xB7 \u9910\u5385","layers"],brass:["\u5427\u53F0\u8FD1\u666F","\u62C9\u4E1D\u91D1\u5C5E\u4E0E\u9152\u67B6","layers"],lineup:["\u73BB\u7483\u901A\u9053","\u4ECE\u7403\u5458\u5165\u53E3\u671B\u5411\u7403\u573A","arch"],stairwell:["\u5BA4\u5185\u9636\u68AF","\u4ECE\u901A\u9053\u56DE\u770B\u697C\u68AF","layers"],mouth:["\u51FA\u573A\u53E3","\u95E8\u6963\u548C\u4F38\u7F29\u68DA","arch"],tunnelGlass:["\u5355\u5411\u73BB\u7483","\u8D35\u5BBE\u5E2D\u770B\u901A\u9053","layers"],tv:["\u89D2\u90E8\u5927\u5C4F","\u573A\u5185\u591A\u673A\u4F4D\u8F6C\u64AD","layers"],detail:["\u5EA7\u6905\u8FD1\u666F","\u4E1C\u770B\u53F0 \xB7 \u7FFB\u6298\u5EA7","seat"],east:["\u4E1C\u770B\u53F0","\u4E0B\u5C42\u4E2D\u7EBF","stadium"],gallery:["\u770B\u53F0\u4E0A\u5C42","\u5317\u4FA7 240 \u533A","seat"],longLens:["\u5BF9\u9762\u770B\u53F0\u7279\u5199","6 \u533A \xB7 \u4ECE\u897F\u770B\u53F0\u653E\u5927","seat"],skySeat:["\u5317\u770B\u53F0\u8F6F\u5305\u5EA7","136 \u533A \xB7 \u5929\u84DD\u8272\u7FFB\u6298\u5EA7","seat"],skyRows:["\u8F6F\u5305\u5EA7\u5E2D","\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u4E2D\u5C42","layers"],northLine:["\u6CBF\u6392\u770B\u53F0","135 \u533A \xB7 \u671B\u5411\u4E1C\u770B\u53F0","seat"],skylineRow:["\u770B\u53F0\u8F6C\u89D2","132 \u533A \xB7 \u6905\u80CC\u4E0E\u9636\u68AF","seat"],clubSeat:["\u5305\u53A2\u5EA7\u6905","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u8F6F\u5305\u5EA7\u6905","seat"],flag:["\u89D2\u65D7","\u4E1C\u5357\u89D2 \xB7 \u8FD1\u8DDD\u79BB","pin"],knot:["\u7403\u7F51\u7279\u5199","\u7F51\u7ED3\u4E0E\u56FA\u5B9A\u69FD","field"],net:["\u95E8\u5185\u89C6\u89D2","\u4ECE\u7403\u7F51\u770B\u5168\u573A","field"],press:["\u5BA2\u961F\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],headrest:["\u66FF\u8865\u5E2D\u5934\u6795","BYD \u523A\u7EE3\u548C\u76AE\u9769","seat"],seats:["\u4E3B\u961F\u5E2D\u8FD1\u666F","\u5EA7\u6905\u4E0E\u5934\u6795","seat"],lounge:["\u96A7\u9053\u4FF1\u4E50\u90E8","\u73BB\u7483\u5899\u540E\u7684\u4F11\u606F\u5BA4","arch"],accessible:["\u65E0\u969C\u788D\u5E73\u53F0","\u5317\u770B\u53F0 \xB7 \u966A\u540C\u5EA7\u4E0E\u8F6E\u6905\u4F4D","seat"],ledGlow:["\u8349\u9762\u53CD\u5149","\u4E1C\u4FA7\u591C\u666F \xB7 \u6E7F\u8349\u4E0E\u5C4F\u5E55","field"],ledTest:["\u5C4F\u5E55\u8054\u8C03","\u6D32\u660E\u4F53\u80B2 \xB7 \u73B0\u573A\u6D4B\u8BD5\u753B\u9762","layers"],cabinetFace:["\u53D1\u5149\u6A21\u7EC4","6.25 \u6BEB\u7C73\u95F4\u8DDD \xB7 \u8FD1\u8DDD\u79BB","layers"],cabinetBack:["\u5C4F\u5E55\u540E\u65B9","\u7BB1\u4F53\u80CC\u677F \xB7 \u4E1C\u4FA7\u53CC\u6392\u5C4F\u4E4B\u95F4","layers"],cabinetLatch:["\u5FEB\u62C6\u65CB\u6263","\u6A21\u7EC4\u63A5\u5934\u4E0E\u6CE8\u5851\u7B4B","layers"],cabinetJack:["\u652F\u811A\u4E0E\u62C9\u6746","\u6298\u53E0\u811A\u67B6 \xB7 \u4E1C\u4FA7\u5C4F\u4F53","layers"],cabinetGate:["\u6D3B\u52A8\u95E8\u677F","\u5B9A\u5236\u80CC\u67B6\u4E0E\u95E8\u94F0\u94FE","layers"],ledSteps:["\u53F0\u9636\u5E7F\u544A","\u4E1C\u770B\u53F0 \xB7 \u7AD6\u5411 LED","layers"],pixel:["\u706F\u7BB1\u5FAE\u8DDD","\u53D1\u5149\u70B9\u4E0E\u5C4F\u4F53\u63A5\u7F1D","layers"],canopywalk:["\u5E7F\u573A\u6811\u4E0B","\u5E97\u94FA\u4E0E\u5EA7\u6905","pin"],plazaview:["\u5317\u4FA7\u8857\u666F","\u7535\u8F66\u7AD9\u5916","arch"],europe:["\u6B27\u51A0\u4E4B\u591C","\u66FC\u57CE\u5BF9\u96C5\u5178 AEK \xB7 \u8D5B\u524D","field"],slate:["\u6B27\u51A0\u5BF9\u9635\u5C4F","\u4E1C\u5317\u89D2 \xB7 \u53CC\u961F\u5FBD","layers"],league:["\u6B27\u51A0\u73AF\u5C4F","\u4E1C\u770B\u53F0 \xB7 \u52A8\u6001\u5F69\u5E26","layers"],kickoff:["\u4E2D\u7EBF\u8D34\u5730","\u4E1C\u770B\u53F0 \xB7 \u591C\u573A\u706F\u5149","field"],projectors:["\u9876\u68DA\u706F\u9635","\u53CC\u5C42\u6295\u5149\u706F\u67B6","layers"],broadcast:["\u7535\u89C6\u8F6C\u64AD\u5E2D","\u53CC\u6392 LED \u62FC\u63A5\u89C6\u89D2","stadium"],led:["\u4E1C\u4FA7\u5E7F\u544A\u5C4F","\u573A\u8FB9\u706F\u7BB1","layers"],ledTV:["\u5E7F\u544A\u5C4F\u957F\u7126","\u8F6C\u64AD\u5E2D \xB7 \u53CC\u6392\u8054\u5C4F","pin"],grass:["\u8349\u53F6\u5FAE\u8DDD","\u4E2D\u7EBF \xB7 \u8D34\u5730 5.8 \u5398\u7C73","field"],post:["\u95E8\u67F1\u4E0B\u65B9","\u7403\u7F51\u4E0E\u95E8\u7EBF","field"],home:["\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0","\u4E2D\u7EBF\u5168\u666F","stadium"],northbox:["\u5317\u770B\u53F0\u5305\u53A2","\u4FEF\u77B0\u6574\u7247\u8349\u576A","seat"],southdeck:["\u5357\u770B\u53F0","\u7403\u95E8\u540E\u65B9","seat"],pitch:["\u4E2D\u5708","\u7403\u5458\u89C6\u7EBF","field"],corner:["\u4E1C\u5357\u89D2\u65D7\u533A","\u8D34\u8FD1\u8FB9\u7EBF","pin"],bench:["\u4E3B\u961F\u6559\u7EC3\u5E2D","\u897F\u4FA7\u6280\u672F\u533A","seat"],goal:["\u5357\u7403\u95E8","\u7403\u7F51\u8FD1\u666F","field"],walkout:["\u7403\u5458\u901A\u9053","\u8D70\u5411\u7403\u573A","arch"],aerial:["\u7403\u573A\u5168\u666F","\u81EA\u7531\u73AF\u7ED5","orbit"],overhead:["\u7403\u573A\u5E73\u9762","\u4FEF\u89C6\u770B\u53F0","map"],westDoor:["\u897F\u63A5\u5F85\u5904","\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u73BB\u7483\u96E8\u68DA","arch"],teamWalk:["\u84DD\u6BEF\u533A","\u897F\u5165\u53E3 \xB7 \u7403\u961F\u62B5\u8FBE\u8DEF\u7EBF","pin"],westFeed:["\u84DD\u6BEF\u5927\u5C4F","\u897F\u5165\u53E3 \xB7 \u6237\u5916\u8F6C\u64AD","tv"],eastGate:["\u4E1C\u63A5\u5F85\u5904","\u4E1C\u770B\u53F0 \xB7 \u73BB\u7483\u95E8\u5385","arch"],entry:["\u4E3B\u5165\u53E3","\u897F\u4FA7\u5E7F\u573A","arch"],spiral:["\u87BA\u65CB\u5761\u9053","\u6845\u6746\u4E0E\u62C9\u7D22","layers"],cables:["\u7A7A\u4E2D\u6B65\u9053","\u5C4B\u9876\u7ED3\u6784","layers"],ramp:["\u5761\u9053\u5E73\u53F0","\u4E1C\u770B\u53F0\u5916\u5899","layers"],store:["\u66FC\u57CE\u5546\u5E97","\u5E7F\u573A\u4E1C\u4FA7","arch"],cladding:["\u9152\u5E97\u4E0E\u5E55\u5899","\u6298\u677F\u4E0E\u73BB\u7483","layers"],northair:["\u5317\u4FA7\u822A\u62CD","\u573A\u9986\u4E0E\u5E7F\u573A","orbit"],northwalk:["\u96E8\u68DA\u4E0B\u65B9","\u5317\u4FA7\u6B65\u884C\u5165\u53E3","arch"],square:["\u6885\u5FB7\u6D1B\u514B\u5E7F\u573A","\u5317\u770B\u53F0\u5916\u4FA7","arch"],pedestrian:["\u7403\u573A\u5357\u4FA7","\u5357\u770B\u53F0\u5916\u5899","pin"]};var $o=class{constructor(e,t,i){this.w=e,this.camera=e.camera,this.change=t,this.draw=i,this.eye=new H,this.base=new H(0,13,0),this.az=0,this.tilt=0,this.fov=54,this.radius=260,this.mode="view",this.standing=!1,this.id="home",this.seat=null,this.tween=null,this.tour=!1,this.held=!1,this.pointers=new Map,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.go("home",!0)}preset(e){let t=this.w.data.spots[e]||this.w.data.spots.home,i=this.camera.aspect<1,s=["slate","fixture","tv","westFeed","attendance","covScreen"].includes(e),r=i?Math.min(s?3.84:1.51,(s?1.15:1)/this.camera.aspect):1;t.k1&&!i&&(r=Math.max(1,Math.min(1.224,16/9/this.camera.aspect)));let a=Math.min(100,360/Dn*Math.atan(Math.tan(t.fov*Dn/360)*r));if(e==="aerial"||e==="overhead"){let l=t.eye.clone().sub(this.base),u=e==="overhead"?Math.max(275,235/this.camera.aspect):Math.max(l.length(),263/this.camera.aspect);return{eye:this.base.clone().addScaledVector(l.normalize(),u),fov:t.fov,mode:"orbit",target:this.base.clone(),id:e}}let o={...t,seat:null,fov:a,mode:"view"};if(["southName","southGlass","southDusk","southMark","southCat","lodge"].includes(e)){let l={lodge:.339,southName:.434,southGlass:.394,southDusk:.494,southMark:.148,southCat:.339}[e];o.fov=Math.max(a,Math.min(100,360/Dn*Math.atan(l/this.camera.aspect)))}if(i&&["southName","southGlass","southDusk","gateLetters"].includes(e)){let l=o.target.clone().sub(o.eye),u=l.clone().cross(sd).normalize(),d=e==="gateLetters"?1.94:e==="southName"?1.167:1.116;o.eye=o.eye.clone().addScaledVector(l,1-d),e==="gateLetters"&&(o.fov=89);let h=2*d*l.length()*this.camera.aspect*Math.tan(o.fov*Dn/360);o.target=o.target.clone().addScaledVector(u,h*.064)}let c={asahiBank:.226,covHome:.174,coventry:.499,roomSeat:.49,boxDoor:.469,goalCam:.303,sideMic:.358,cameraRig:.39,roofPin:.32,attendance:.143,covScreen:.139,hospitality:.241};if(Object.hasOwn(c,e)&&this.camera.aspect<1.32){let l=c[e],u=360/Dn*Math.atan(l/this.camera.aspect);if(o.fov=Math.max(o.fov,Math.min(101.5,u)),i&&["covHome","attendance","covScreen"].includes(e)){let d=o.target.clone().sub(o.eye),h=d.clone().cross(sd).normalize();o.target=o.target.clone().addScaledVector(h,d.length()*l*.107)}}return i&&e==="gateLetters"&&(o.eye=Jt([-130.22,3.756,13.741]),o.target=Jt([-96.681,-1.212,19.88]),o.fov=360/Dn*Math.atan(.461/this.camera.aspect)),i&&e==="louvres"&&(o.fov=76),i&&e==="cityMosaic"&&(o.fov=97),i&&e==="letterSide"&&(o.fov=Math.min(98,a*1.53)),i&&e==="longLens"&&(o.fov=2.06),i&&e==="europe"&&(o.target=Jt([54.31,77.85,13.665])),i&&(e==="fixture"||e==="slate")&&(o.target=Jt([53.54,77.89,21.16])),i&&e==="droplets"&&(o.target=Jt([-11.488,-10.546,.162])),i&&e==="spray"&&(o.target=Jt([-14.65,-9.54,1.954])),i&&["cabinetBack","cabinetGate"].includes(e)&&(o.fov=Math.min(99,a+17)),i&&e==="mandarin"&&(o.fov=Math.min(97,a*1.64)),i&&e==="lineArray"&&(o.fov=Math.min(96,a+6)),o}atPreset(){if(this.mode!=="view"||this.tween||this.tour||!this.w.data.spots[this.id])return!1;let e=this.aim(this.preset(this.id));return this.eye.distanceToSquared(e.eye)<1e-8&&Math.abs(this.fov-e.fov)<1e-4&&Math.abs(this.tilt-e.tilt)<1e-5&&Math.abs(Hr(e.az,this.az)-e.az)<1e-5}pose(){return{eye:this.eye.clone(),az:this.az,tilt:this.tilt,fov:this.fov,radius:this.radius}}aim(e){let t=e.target.clone().sub(e.eye);return{eye:e.eye.clone(),az:Jo(-t.x,-t.z),tilt:Ei(nd(Ei(t.y/t.length(),-1,1)),-1.5695,1.5695),fov:e.fov,radius:t.length()}}apply(e){this.eye.copy(e.eye),this.az=e.az,this.tilt=e.tilt,this.fov=e.fov,this.radius=e.radius}moveTo(e,t=!1){let i=this.pose(),s=this.aim(e);s.az=Hr(i.az,s.az);let r=this.mode,a=this.seat;this.mode=e.mode,this.id=e.id,this.seat=e.seat||null;let o=i.eye.distanceTo(s.eye),c=a&&this.seat&&o<3.55;if(c&&(s.az=i.az,s.fov=i.fov,s.tilt=i.tilt),t||this.reduced||o<.003)this.apply(s),this.tween=null;else{let l=this.mode==="orbit"&&r==="orbit",u=this.mode==="view"&&r==="view"&&this.id==="pitch"&&i.eye.y<2.4,d=!c&&!l&&!u;this.tween={start:i,end:s,cut:d,orbit:l,time:performance.now(),duration:d?470:c?280:836}}this.change(),this.draw()}go(e,t=!1){this.tour=!1,this.standing=!1,["aerial","cables"].includes(e)&&!this.w.roof&&this.w.setRoof(!0),e==="overhead"&&this.w.roof&&this.w.setRoof(!1),e!=="overhead"&&e!=="aerial"&&!this.w.roof&&this.w.setRoof(!0),this.moveTo(this.preset(e),t)}seatView(e){let t=new H(e.x-.07*ts(e.a),e.y+(this.standing?1.705:1.213),e.z-.07*Pn(e.a)),i=new H(0,this.w.compact?2.65:2.33,0),s=this.camera.aspect,r=s<1?86:s>2.16?52:62;return{eye:t,target:i,fov:r,id:"seat",mode:"seat",seat:e}}sit(e,t=!1){e&&(this.tour=!1,this.w.roof||this.w.setRoof(!0),this.moveTo(this.seatView(e),t))}changePlace(e,t){let i=this.seat;if(!i)return!1;let s=this.w.data.parts.get(i.id),r=s.rows.get(i.row);if(t){let o=s.rows.get(i.row+t);if(!o)return!1;let c=o.reduce((l,u)=>Math.abs(l.x-i.x)+Math.abs(l.z-i.z)<Math.abs(u.x-i.x)+Math.abs(u.z-i.z)?l:u);return this.sit(c),!0}let a=r[r.indexOf(i)-e];return a?(this.sit(a),!0):!1}world(){let e=this.camera;this.mode==="orbit"&&(!this.tween||this.tween.orbit)&&this.eye.set(this.radius*ts(this.az)*Pn(this.tilt),-this.radius*ts(this.tilt),this.radius*Pn(this.az)*Pn(this.tilt)).add(this.base),e.position.copy(this.eye);let t=this.w.data.spots[this.id];e.userData.newsLens=-(t?.k1||0),e.rotation.set(this.tilt,this.az,(t?.roll||0)*Gr,"YXZ"),e.fov=this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}update(e){let t=this.tween;if(t){let i=Ei((e-t.time)/t.duration,0,1),s=mx(i);if(t.cut)document.getElementById("flash").style.opacity=.98*Math.pow(1-Math.abs(1-2*i),1.45),i<.5?(this.apply(t.start),this.fov*=1-.048*(2*i)**2):(this.apply(t.end),this.fov*=1+.06*(2-2*i)**2);else{this.eye.lerpVectors(t.start.eye,t.end.eye,s);for(let r of["tilt","az","radius","fov"])this[r]=Ai.lerp(t.start[r],t.end[r],s)}i===1&&(this.tween=null,document.getElementById("flash").style.opacity=0)}this.world()}stop(){this.tween&&(this.apply(this.tween.end),this.tween=null,document.getElementById("flash").style.opacity=0),this.tour&&(this.tour=!1,this.held=!1,document.getElementById("flash").style.opacity=0,this.change())}rotate(e,t){this.stop();let i=(this.mode==="orbit"?2.2:this.fov*Gr*1.23)/Math.max(340,this.w.canvas.clientHeight);this.az+=e*i*(this.mode==="orbit"?-1:1),this.tilt=Ei(this.tilt+t*i*(this.mode==="orbit"?-1:1),-1.569,this.mode==="orbit"?-.055:1.48),this.draw()}sight(e,t){let i=this.w,s=this.camera,r=Math.tan(t*Gr*.5),a=r*s.aspect,o=(2*e.x/i.canvas.clientWidth-1)*a,c=(1-2*e.y/i.canvas.clientHeight)*r,l=i.data.spots[this.id],d=l?.k1&&i.lens.active&&i.quality!=="low"&&(!i.compact||i.quality==="high")?Math.min(-l.k1,.056/Math.max(.01,a*a+r*r))*(o*o+c*c):0,h=1;if(d)for(let x=0;x<4;x++)h=1-d/(h*h);let g=new H(o/h,c/h,-1).normalize();return l?.roll&&g.applyAxisAngle(new H(0,0,1),l.roll*Gr),g}zoom(e,t=null,i=t){if(this.stop(),this.mode==="orbit")this.radius=Ei(this.radius*Math.exp(e),this.w.roof?112:72,Math.max(500,311/this.camera.aspect));else{let s=Ei(this.fov*Math.exp(e),1.5,103);if(t&&i){let r=this.sight(t,this.fov).applyEuler(new Oi(this.tilt,this.az,0,"YXZ")),a=this.sight(i,s),o=Jo(a.y,-a.z),c=nd(Ei(r.y/Math.hypot(a.y,a.z),-1,1)),l=Hr(this.tilt,c-o),u=Hr(this.tilt,Dn-c-o);this.tilt=Ei(Math.abs(u-this.tilt)<Math.abs(l-this.tilt)?u:l,-1.569,1.56);let d=a.y*ts(this.tilt)+a.z*Pn(this.tilt);Math.hypot(r.x,r.z)>2e-4&&(this.az=Hr(this.az,Jo(r.x,r.z)-Jo(a.x,d)))}this.fov=s}this.draw()}pan(e,t){if(this.mode!=="orbit")return this.rotate(e,t);this.stop();let i=this.radius/this.w.canvas.clientHeight;this.base.addScaledVector(new H(Pn(this.az),0,-ts(this.az)),-e*i),this.base.addScaledVector(new H(ts(this.az),0,Pn(this.az)),-t*i),this.base.x=Ei(this.base.x,-117,117),this.base.z=Ei(this.base.z,-148,148),this.draw()}reset(){this.base.set(0,13,0),this.stop(),this.seat?this.sit(this.seat,!0):this.go(this.id,!0)}pick(e,t){let i=this.w;if(this.tour||this.tween||this.mode==="orbit"&&i.roof||["spiral","square","southDusk","southGlass","southCat","gateLetters","entry","pedestrian","cables","walkout","ramp","store","cladding","northair","northwalk","plazaview","canopywalk"].includes(this.id))return null;let s=i.camera,r=new Je().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,a=i.canvas.clientHeight,o=i.canvas.clientWidth;this.picker??(this.picker=new Yo(i));let c=this.sight({x:e,y:t},s.fov).applyEuler(new Oi(this.tilt,this.az,0,"YXZ")),l=this.picker.find(c,s,this.seat);if(l&&this.picker.blocked(this.picker.distance))return null;let u=1/0,d=null,h=0,g=i.compact?15:7.5;for(let x of l?[l]:i.data.locations){if(x===this.seat)continue;let w=x.x,f=x.y+(x.flags&8?.03:.611),m=x.z,b=r[3]*w+r[7]*f+r[11]*m+r[15];if(b<.42||b>900){if(l)return{p:x,a:e,b:t};continue}let M=(r[0]*w+r[4]*f+r[8]*m+r[12])/b,v=(r[1]*w+r[5]*f+r[9]*m+r[13])/b;if(!l&&(Math.abs(M)>1.042||Math.abs(v)>1.047))continue;let S=1;if(s.userData.radial){let I=M/s.projectionMatrix.elements[0],D=v/s.projectionMatrix.elements[5];S=(1-s.userData.radial*(I*I+D*D))/s.zoom}let _=(1+M*S)*o*.5,p=(1-v*S)*a*.5;if(l)return{p:x,a:Ei(_,e-32,e+32),b:Ei(p,t-25,t+25)};let y=(_-e)**2+(p-t)**2,T=x.flags&8?Math.max(g,a*.175/(Math.tan(s.fov*Gr*.5)*b)):g,E=y+Math.min(120,b)*.022;y<T*T&&E<u&&(d={p:x,a:_,b:p},u=E,h=b)}return d&&this.picker.blocked(h-.38)?null:d}};ye();var Ws={ledGlow:"pumaBlue",ledTest:"unilumin"},qr=["spray","watering","jet","droplets"],is={september:1.31,fixture:1.31,ohana:9.81,mandarin:18.31,celebration:27.61,runoff:1.31,academy:1.31,bollards:9.81,sponsorPaint:1.31,railGate:1.31,switchBox:1.31},mn={coventry:1.31,covScreen:1.31,asahiBank:1.31,covHome:1.31,covGoal:10.45,hospitality:18.31,attendance:18.31},gn={europe:1.31,slate:1.31,league:14.61};function sh(n){return Object.hasOwn(mn,n)?"s@20260905@761":Object.hasOwn(gn,n)||["kickoff","ledTest","ledGlow","watering","lineArray","jet","projectors","cabinetFace","pixel","northTip"].includes(n)?"night":["spray","southDusk","louvres","square","lightSlot"].includes(n)?"gold":["northLine","skySeat","september","railGate","switchBox","runoff","sponsorPaint","academy","bollards"].includes(n)?"breaks":"day"}var Xr=[["\u770B\u53F0",["home","broadcast","northbox","southdeck","accessible","detail","longLens","clubSeat","skySeat","skyRows","northLine","skylineRow","east","gallery"]],["\u4E0A\u5C42\u770B\u53F0",["upperWalk","upperExit","upperDoor","upperReturn","southUpper","southName","letterSide","southMark","cityMosaic","eastCloth","fanBanner","westCloth","topStep","louvres","lightSlot"]],["\u573A\u8FB9",["bench","seats","headrest","corner","pitch","goal","post","grass","kickoff","flag","net","knot","press","cameraRig","goalCam","sideMic"]],["\u8D5B\u524D\u6D12\u6C34",[...qr,"dew"]],["\u5317\u770B\u53F0\u5305\u53A2",["lodge","suite","tap","privateBar","boxDoor","terrace","roomSeat"]],["\u96A7\u9053\u4FF1\u4E50\u90E8",["mouth","walkout","lineup","stairwell","lounge","dining","brass","tunnelGlass"]],["\u82F1\u8D85 \xB7 \u5BF9\u8003\u6587\u5782",Object.keys(mn)],["\u82F1\u8D85 \xB7 \u5BF9\u6851\u5FB7\u5170",Object.keys(is)],["\u6B27\u51A0\u4E4B\u591C",Object.keys(gn)],["\u52A8\u6001\u5E7F\u544A",["led","ledTV","ledSteps","ledGlow","ledTest","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetJack","cabinetGate","tv"]],["\u5EFA\u7B51",["aerial","overhead","cables","projectors","eaves","northTip","northArray","cornerSteel","highWire","roofPin","lineArray","southGlass","southDusk","southCat","entry","gateLetters","teamWalk","westDoor","westFeed","eastGate","spiral","pedestrian","ramp"]],["\u5317\u4FA7\u5E7F\u573A",["northair","square","northwalk","canopywalk","store","cladding","plazaview"]]];ye();var rd={check:"M4 12.5 9 18 20 6.5",search:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="m16 16 5 5"/>',drop:"M12 2.1C10.3 5.6 4.5 11 4.5 14.6a7.5 7.5 0 0 0 15 0C19.5 11 13.7 5.6 12 2.1Zm-4 12.6a4 4 0 0 0 3.9 4",clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6.4v5.8l3.54 2.1"/>',down:"M5 9l7 7 7-7",sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.7v2.1m0 16.4v2.1M1.7 12h2.1m16.4 0h2.1M4.6 4.6l1.5 1.5m11.8 11.8 1.5 1.5M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/>',moon:"M21.1 13.6A9.3 9.3 0 0 1 10.4 2.9a9.4 9.4 0 1 0 10.7 10.7Z",sunset:"M2 18h20M5 21h14M6.5 15a5.5 5.5 0 0 1 11 0M12 2v5M8.8 4.6 12 7.8l3.2-3.2M2 15h1.6M4 8.9l1.3 1.3M22 15h-1.6M20 8.9l-1.3 1.3",tuning:'<path d="M4 4v7m0 4v5M12 4v2m0 4v10M20 4v9m0 4v3"/><circle cx="4" cy="13" r="2.1"/><circle cx="12" cy="8" r="2.1"/><circle cx="20" cy="15" r="2.1"/>',camera:'<path d="M3 6.7h4.2l1.9-3h5.8l1.9 3H21c.7 0 1.1.5 1.1 1.3v11c0 .9-.6 1.4-1.6 1.4h-17c-1 0-1.6-.5-1.6-1.4V8c0-.8.4-1.3 1.1-1.3Z"/><circle cx="12" cy="13" r="4.3"/>',share:"M12 3v12M7.7 7.2 12 2.9l4.3 4.3M6.5 10.3H5a2 2 0 0 0-2 2v7A1.7 1.7 0 0 0 4.7 21h14.6a1.7 1.7 0 0 0 1.7-1.7v-7a2 2 0 0 0-2-2h-1.5",info:'<circle cx="12" cy="12" r="9.5"/><path d="M11 11h1v6m-.1-10h.1"/>',play:'<path d="M5.7 3.8q0-1.5 1.3-.8l13.4 8.2q1.1.8 0 1.6L7 21q-1.3.8-1.3-.8Z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',pause:"M8 5v14M16 5v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",loop:"M17 2.5 20.5 6 17 9.5M20.5 6H8.3A5.3 5.3 0 0 0 3 11.3M7 21.5 3.5 18 7 14.5M3.5 18h12.2a5.3 5.3 0 0 0 5.3-5.3",prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",reset:"M3 5.6v5.6h5.6M3.4 11A8.8 8.8 0 1 1 5 17",replay:"M4 6v5h5M4 11a8 8 0 1 1 2.1 6.6M11 9l4.3 3-4.3 3Z",eye:'<path d="M1.8 12q10.2-15.5 20.4 0-10.2 15.5-20.4 0Z"/><circle cx="12" cy="12" r="3.1"/>',hide:"M2.6 2.6l18.8 18.8M8.1 5.4q7.7-3.5 14.1 6.6a21 21 0 0 1-3.7 4.3M15 19q-7.1 2.1-13.2-7a24 24 0 0 1 3.5-4.3M9.4 10.2a3.3 3.3 0 0 0 4.4 4.4",full:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",seat:"M5 12.5 4.1 6a3 3 0 0 1 3-3h9.8a3 3 0 0 1 3 3l-.9 6.5M6 13h12a2.4 2.4 0 0 1 2.4 2.4V17H3.6v-1.6A2.4 2.4 0 0 1 6 13ZM6.3 17v4m11.4-4v4M2 11.3v4.3l1.6 1.3M22 11.3v4.3L20.4 17",stadium:'<ellipse cx="12" cy="9.5" rx="10.1" ry="3.6"/><path d="M2 9.5 3.5 18c.7 3.4 16.3 3.4 17 0L22 9.5M7 13v6M17 13v6M12 13v6M5 6.6V2.8h3.5M19 6.6V2.8h-3.5M7 12c2-2 8-2 10 0"/>',orbit:'<ellipse cx="12" cy="12" rx="10.8" ry="4.9" transform="rotate(-26 12 12)"/><path d="m16 8 4.2-2.3-2-3M5.3 13a6.8 6.8 0 0 1 9.1-7.3M18.6 11a6.8 6.8 0 0 1-9.1 7.3"/>',pin:'<path d="M19.5 9.6C19.5 15 12 22 12 22S4.5 15 4.5 9.6a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.4" r="2.75"/>',film:'<rect x="2.25" y="6" width="13.6" height="12" rx="2"/><path d="m15.9 10 5.9-3v10l-5.9-3Z"/>',move:"M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3",wheel:'<rect x="5.4" y="1.8" width="13.2" height="20.4" rx="6.6"/><path d="M12 6v4"/>',breaks:"M6.2 20a4.17 4.17 0 0 1 .12-8.34A5.5 5.5 0 0 1 17 13.1a3.49 3.49 0 1 1 1 6.9ZM12 7.4a4.31 4.31 0 0 1 8.1 2.1M15 1v2M8.5 3.9l1.3 1.4M21.8 4.1l-1.4 1.3M22.7 9.4h-1.1",cloud:"M6.5 19a5 5 0 0 1-.3-10 6.6 6.6 0 0 1 12.74 1.6A4.23 4.23 0 0 1 18.6 19Z",rise:"M2 18h20M5 21h14M6 15a6 6 0 0 1 12 0M12 7V1m-2.5 3.5L12 2l2.5 2.5M2 9l2 1m18-1-2 1",layers:"M2 7.5l10-5 10 5-10 5Z M2 12l10 5 10-5M2 16.5l10 5 10-5",close:"M5 5l14 14M19 5 5 19",more:'<g fill="currentColor"><circle cx="5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="19" cy="12" r=".9"/></g>',target:'<circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m11 7h-4M12 19v4M1 12h4"/>',sound:"M3 9v6h4l5 4V5L7 9ZM16 9q3 3 0 6m3-9q6 6 0 12",mute:"M3 9v6h4l5 4V5L7 9Zm13 0 6 6m0-6-6 6",map:"M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",field:'<rect x="1.6" y="5" width="20.8" height="14" rx="1"/><path d="M12 5v14M2 9h3v6H2M22 9h-3v6h3"/><circle cx="12" cy="12" r="3"/>',arch:"M3 21V11a9 9 0 0 1 18 0v10M8 21V11a4 4 0 0 1 8 0v10M3 21h18"};function en(n){let e=rd[n]||rd.pin;return'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(e.startsWith("<")?e:'<path d="'+e+'"/>')+"</svg>"}function ad(n=document){for(let e of n.querySelectorAll("[data-icon]"))e.querySelector(".ico")||e.insertAdjacentHTML("afterbegin",en(e.dataset.icon))}function ns(n,e){n?.querySelector(".ico")&&(n.querySelector(".ico").outerHTML=en(e))}var gx={goalCam:"\u673A\u4F4D \u7403\u95E8 \u6444\u5F71\u673A lens remote camera",sideMic:"\u8BDD\u7B52 \u6536\u97F3 \u9EA6\u514B\u98CE microphone",cameraRig:"\u6444\u50CF\u673A \u8F6C\u64AD \u6444\u5F71\u673A \u955C\u5934 tripod camera",asahiBank:"Asahi \u671D\u65E5 \u5564\u9152 LED",attendance:"60765 attendance 60,765",hospitality:"Man City Hospitality",covHome:"Welcome",coventry:"coventry \u8D5B\u524D \u592A\u9633 \u5B9E\u62CD \u590D\u539F",covGoal:"goal \u82F1\u8D85",covScreen:"COV CITY \u8D5B\u524D",grass:"\u8349\u576A \u8349\u5730 3d turf blades",dew:"\u8349\u576A \u8349\u53F6 \u8349\u5730 \u6C34\u6EF4",spray:"\u8349\u576A \u6C34 \u96FE",lit:"\u5C04\u706F",southName:"\u4F0A\u8482\u54C8\u5FB7 \u7403\u573A\u540D \u7ACB\u4F53\u5B57 logo",gateLetters:"\u4F0A\u8482\u54C8\u5FB7 etihad stadium logo",letterSide:"etihad stadium logo",southCat:"PUMA \u7F8E\u6D32\u72EE logo",southMark:"PUMA \u7F8E\u6D32\u72EE logo",skySeat:"\u5EA7\u6905 \u8F6F\u5EA7 \u5305\u53A2",longLens:"006 15\u6392 13\u5EA7 \u5EA7\u6905",cabinetFace:"LED \u706F\u73E0 usport x",cabinetBack:"LED \u7BB1\u4F53",ledGlow:"PUMA LED",ledTest:"Unilumin LED",league:"UEFA Champions League UCL",slate:"UEFA Champions League UCL",europe:"UEFA Champions League UCL",cityMosaic:"city \u4E1C\u770B\u53F0 \u5B57\u6BCD",fixture:"Sunderland \u4E3B\u573A \u8D5B\u524D",louvres:"\u9AD8\u7A97 \u767E\u53F6\u7A97 \u5915\u9633",westDoor:"\u5165\u53E3 \u897F\u770B\u53F0",eastGate:"\u5165\u53E3 \u4E1C\u770B\u53F0",accessible:"\u8F6E\u6905 \u65E0\u969C\u788D \u966A\u540C",jet:"\u6C34 \u6D12\u6C34 \u8349\u5730"},od=n=>n.normalize("NFKC").toLowerCase().replace(/[\s·•\-]/g,""),cd=Xr.flatMap(([,n])=>n),Yr=10,ld=Math.ceil(cd.length/Yr),vx=["\u770B\u53F0","\u4E0A\u5C42","\u573A\u8FB9","\u6D12\u6C34","\u4FF1\u4E50\u90E8","\u82F1\u8D85","\u6B27\u51A0","\u5E7F\u544A","\u5EFA\u7B51","\u5E7F\u573A"];function hd(n,e,t){let i=document.createElement("div");i.className="viewTools",i.innerHTML='<label class="filterSearch">'+en("search")+'<input id="findView" type="search" placeholder="\u641C\u7D22\u673A\u4F4D" aria-label="\u641C\u7D22\u673A\u4F4D" autocomplete="off" enterkeyhint="go" autocapitalize="none" spellcheck="false"></label><label class="filterGroup"><select aria-label="\u9009\u62E9\u673A\u4F4D\u5206\u7C7B" id="viewGroup"><option value="">\u5168\u90E8\u5206\u7C7B</option>'+Xr.map(([d],h)=>'<option value="'+h+'">'+(vx[h]||d)+"</option>").join("")+"</select>"+en("down")+"</label>",n.before(i);let s=i.querySelector("input"),r=i.querySelector("select"),a=document.createElement("div");a.className="rows finder",a.style.setProperty("--vantage",'url("'+jo("vantage.webp")+'")'),a.style.setProperty("--stills",Yr*100+"% "+ld*100+"%"),n.appendChild(a);let o=[];for(let d=0;d<Xr.length;d++){let[h,g]=Xr[d],x=document.createElement("h3"),w=document.createElement("section");x.textContent=h,w.appendChild(x),a.appendChild(w);for(let f of g){if(!Hs[f]||!e.spots[f])continue;let[m,b]=Hs[f],M=cd.indexOf(f),v=document.createElement("button"),S=M%Yr/(Yr-1)*100+"% "+Math.floor(M/Yr)/(ld-1)*100+"%";v.className="row",v.dataset.spot=f,v.setAttribute("aria-pressed",String(f===t)),v.innerHTML='<i aria-hidden="true" style="background-position:'+S+'"></i><div><strong>'+m+"</strong><span>"+b+"</span></div>"+(t===f?en("check"):""),w.appendChild(v);let _=od(f+m+b+h+(gx[f]||"")+(h==="\u52A8\u6001\u5E7F\u544A"?"LED":""));o.push({query:_,i:d,el:v,section:w})}}let c=document.createElement("p");c.className="viewEmpty",c.textContent="\u6CA1\u6709\u5339\u914D\u7684\u673A\u4F4D\u3002\u8BD5\u8BD5\u201C\u8349\u53F6\u201D\u201C316\u201D\u6216\u201C\u5E7F\u544A\u201D\u3002",c.hidden=!0,a.appendChild(c);let l=document.createElement("span");l.className="viewCount",l.setAttribute("role","status"),document.querySelector("#panelTitle").appendChild(l);function u(){let d=s.value.trim().split(/\s+/).map(od),h=r.value,g=new Set,x=0;for(let w of o)w.el.hidden=h!==""&&+h!==w.i||!d.every(f=>w.query.includes(f)),w.el.hidden||(g.add(w.i),x++);for(let w of o)w.section.hidden=!g.has(w.i);l.textContent=x+" \u4E2A",c.hidden=x!==0,n.scrollTop=0}s.oninput=r.onchange=u,s.onkeydown=d=>{if(!d.isComposing)if(d.key==="Enter"||d.key==="ArrowDown"){let h=o.find(g=>!g.el.hidden);h&&(d.preventDefault(),d.stopPropagation(),d.key==="Enter"?h.el.click():h.el.focus())}else d.key==="Escape"&&s.value&&(d.preventDefault(),d.stopPropagation(),s.value="",u())},u()}ye();var qs="https://www.mancity.com/",rh=qs+"news/club/",Xs=qs+"news/mens/",ud=qs+"club/partners",fd=Xs+"city-v-sunderland-match-gallery-6-dec-63900622",dd=Xs+"city-v-bournemouth-match-gallery-pl-23-aug-63923072",pd=Xs+"city-v-hull-match-gallery-pl-19-dec-63933283",xx=Xs+"city-v-bradford-gallery-carabao-cup-15-dec-63932947",ah=qs+"meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=31",yx=Xs+"city-v-leeds-match-gallery-pl-2-dec-63931813",_x={unilumin:["\u6D32\u660E\u4F53\u80B2 \xB7 \u573A\u5185\u6D4B\u8BD5\u7167\u7247","https://unilumin.de/assets/images/0/Manchester_City-c67e0954.jpg"],pumaBlue:["\u84DD\u8272\u7248\u9762 \xB7 \u53CC\u6392\u5C4F\u9879\u76EE\u7167\u7247","https://unilumin.de/manchester-city.html"],etihad:["\u4E3B\u573A\u7167\u7247 \xB7 Etihad",fd],air:["\u4E3B\u573A\u7167\u7247 \xB7 \u91D1\u8272\u6807\u8BC6",fd],puma:["\u53CC\u5C42\u5C4F\u6295\u653E\u6848\u4F8B","https://www.isportconnect.com/manchester-city-installs-supersized-led-to-drive-media-value/"],byd:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"official-automotive-partner-announced-63906355"],eand:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",dd],betway:["\u4E3B\u573A\u7167\u7247 \xB7 \u4F2F\u6069\u8305\u65AF",dd],okx:["\u5408\u4F5C\u65B9\u793A\u610F \xB7 \u5730\u9762\u89C1\u5E74\u62A5",ah],aux:["\u573A\u8FB9\u6295\u653E\u8BF4\u660E",ud+"/aux"],rev:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",pd],lucozade:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"lucozade-partnership-63905645"],asahi:["\u573A\u8FB9\u7167\u7247 \xB7 \u8D6B\u5C14\u57CE",pd],publicis:["\u573A\u8FB9\u6295\u653E\u516C\u544A",rh+"man-city-publicis-sapient-partnership-announcement-63875679"],qnet:["\u573A\u8FB9\u7167\u7247 \xB7 \u5E74\u62A5\u7B2C 31 \u9875",ah],joie:["\u70ED\u8EAB\u7167\u7247 \xB7 \u5E03\u62C9\u5FB7\u798F\u5FB7",xx],act:["\u5408\u4F5C\u65B9\u793A\u610F",ud],stand:["\u573A\u9986\u6807\u8BC6 \xB7 \u5229\u5179\u8054",yx]},bx="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf",wx=Xs+"city-v-aek-athens-match-gallery-ucl-20-oct-63928096",Mx=new Set(["ucl","hyundai","qatar","heineken","fedex","mastercard","crypto","bet365"]),ss=qs+"meta/media/",Sx={abu:["\u8D5B\u524D\u573A\u8FB9\u5C4F \xB7 \u5168\u666F\u539F\u56FE",ss+"rproprrk/etihad.png"],ohana:["\u70ED\u8EAB\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"33iawdiv/warm-up.png"],mo:["\u6BD4\u8D5B\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"2jnbmu21/1-0-enzo.png"],goal:["\u8FDB\u7403\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"fkkhhjyk/4-2-semenyo.png"]},Tx={asahiCov:["\u8D5B\u524D\u53CC\u5C42\u5E7F\u544A \xB7 \u539F\u56FE",ss+"djcprqot/etihad.png"],silver:["\u8FDB\u7403\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"v1vbopjj/1-0-cele.png"],hospitality:["\u5230\u573A\u4EBA\u6570\u4E0E\u73AF\u5C4F \xB7 \u539F\u56FE",ss+"y44nxrly/attendance.png"]};function oh(n){let{id:e}=n.entries[n.index],[t,i]=n.coventry?Tx[e]:n.domestic?Sx[e]:n.match?Mx.has(e)?["\u6B27\u51A0\u73AF\u5C4F \xB7 \u6BD4\u8D5B\u76F8\u518C",wx]:["\u8D5B\u4E8B\u4F19\u4F34 \xB7 \u5B98\u65B9\u540D\u5355\u9875",bx]:n.archive?["\u5E74\u62A5\u7B2C 31 \u9875 \xB7 2024/25",ah]:_x[e]||["\u4FF1\u4E50\u90E8\u56FE\u5F62\u793A\u610F",qs],s=n.archive?'<button data-act="club">\u8FD4\u56DE\u8F6E\u64AD</button>':'<button data-toggle="lock" class="'+(n.pinned?"active":"")+'" aria-pressed="'+n.pinned+'" title="\u4FDD\u7559\u8FD9\u4E00\u7EC4\u753B\u9762\u548C\u6EDA\u52A8\u6548\u679C">'+(n.pinned?"\u89E3\u9664\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF")+"</button>";return'<a href="'+i+'" target="_blank" rel="noopener noreferrer" title="\u6253\u5F00\u6295\u653E\u53C2\u8003\u8D44\u6599">'+t+" \u2197</a>"+s}ye();var Ax=new Set(["covScreen","asahiBank","covHome","covGoal","attendance","hospitality","ledGlow","ledTest","led","ledTV","ledSteps","pixel","cabinetFace","cabinetBack","cabinetLatch","cabinetGate","cabinetJack","tv","league","slate","fixture","ohana","mandarin","celebration","sponsorPaint","westFeed"]),Ys=n=>document.getElementById(n);function md(n,e,t,i){let s=Ys("pitchPlayer"),r=Ys("cueName"),a=Ys("cueLine"),o=Ys("cueLock"),c=Ys("cuePlay"),l=n.boards,u=!1,d="",h=!1;function g(){if(s.hidden||u)return;let b=l.pinned||l.archive,M=Math.round(1e3*(b?l.t%8.5:l.t)),v=b?8500:Math.round(l.duration*1e3);a.max=v,a.value=Math.min(v,M),a.style.setProperty("--ad-f",(100*M/v).toFixed(2)+"%");let S=Math.floor(M/1e3),_=l.title+S+"-"+v;d!==_&&(a.setAttribute("aria-valuetext",l.title+" \xB7 "+S+" \u79D2\uFF0C\u5171 "+v/1e3+" \u79D2"),d=_)}function x(){if(s.hidden)return;let b=l.entries[l.index];if(!b)return;let M=l.archive?"QNET \xB7 Midea":l.title,v=b.id==="unilumin"?"Unilumin \xB7 \u8054\u8C03":M;r.querySelector("span").textContent=v,r.title=M+" \xB7 \u67E5\u770B\u6295\u653E\u53C2\u8003\u53CA\u5E7F\u544A\u5217\u8868",r.setAttribute("aria-label",r.title),r.querySelector("i").style.background=b.bg;let S=h&&l.active?"\u6682\u505C\u573A\u8FB9\u5E7F\u544A":"\u64AD\u653E\u573A\u8FB9\u5E7F\u544A";ns(c,l.active?"pause":"play"),c.title=S,c.setAttribute("aria-label",S),o.disabled=l.archive,o.setAttribute("aria-pressed",String(l.pinned||l.archive)),o.classList.toggle("active",l.pinned||l.archive),o.title=l.archive?"\u5E74\u62A5\u573A\u666F":l.pinned?"\u89E3\u9664\u5355\u6761\u5FAA\u73AF":"\u5355\u6761\u5FAA\u73AF",o.setAttribute("aria-label",o.title),g()}function w(){u&&(u=!1,l.last=0,x(),e())}function f(b,M){h=Ax.has(b.id)&&!b.seat&&!b.tour&&!M,s.hidden=!h,h||w(),x()}function m(b){b==="play"?t("ads"):b==="pin"?t("lock"):b==="title"?(i("settings"),requestAnimationFrame(()=>Ys("programme")?.scrollIntoView({block:"center",behavior:"instant"}))):l.change(b==="next"?1:-1),x(),e()}a.addEventListener("pointerdown",b=>{b.button===0&&(u=!0,a.setPointerCapture(b.pointerId))});for(let b of["pointerup","pointercancel","lostpointercapture","blur"])a.addEventListener(b,w);return a.addEventListener("input",()=>{let b=Math.min(+a.max-1,+a.value)/1e3,M=l.pinned||l.archive?Math.floor(l.t/8.5)*8.5:0;l.t=M+b,l.elapsed=l.t,l.last=0,l.paint(l.t),a.style.setProperty("--ad-f",(100*b*1e3/+a.max).toFixed(2)+"%"),a.setAttribute("aria-valuetext",l.title+" \xB7 "+b.toFixed(1)+" \u79D2"),d="",e()}),{show:f,tick:g,sync:x,action:m,get dragging(){return u}}}ye();ye();var lh={latitude:53.48314102,longitude:-2.20038462,axis:-10.141257},Zs="2026-08-23",{sin:$t,cos:tn,tan:ch,asin:gd,atan2:Ex,PI:Cx,round:Rx,min:yd,max:hh}=Math,pi=Cx/180,vd=n=>yd(1,hh(0,n)),Qo=n=>[Math.floor(n/60),n%60].map(e=>("0"+e).slice(-2)).join(":"),el=n=>!/^202[67]-\d\d-\d\d$/.test(n)||!Number.isFinite(Date.parse(n))?Zs:new Date(n).toISOString().slice(0,10)===n&&n>="2026-07-01"&&n<="2027-06-30"?n:Zs;function xd(n,e){let t=new Date(Date.UTC(n,e,0));return t.getTime()-t.getUTCDay()*864e5}function Ix(n,e){let t=n+432e5,i=new Date(n).getUTCFullYear(),s=t>=xd(i,3)&&t<xd(i,10);return{utc:n+6e4*(e-(s?60:0)),bst:s}}function Zr(n=Zs,e=900){let t=el(n),i=Date.parse(t);e=Number.isFinite(e)?yd(1439,hh(0,Rx(e))):900;let{utc:s,bst:r}=Ix(i,e),a=(s/864e5+24405875e-1-2451545)/36525,o=(280.46646+a*(36000.76983+3032e-7*a))%360*pi,c=(357.52911+a*(35999.05029-1537e-7*a))*pi,l=.016708634-a*(42037e-9+1267e-10*a),u=pi*(125.04-1934.136*a),d=pi*(23+(26+(21.448-a*(46.815+a*(59e-5-a*.001813)))/60)/60+.00256*tn(u)),h=pi*((1.914602-a*(.004817+14e-6*a))*$t(c)+(.019993-101e-6*a)*$t(2*c)+289e-6*$t(3*c)),g=o+h-pi*(.00569+.00478*$t(u)),x=gd($t(d)*$t(g)),w=ch(d/2)**2,f=4/pi*(w*$t(2*o)-2*l*$t(c)+4*l*w*$t(c)*tn(2*o)-.5*w*w*$t(4*o)-1.25*l*l*$t(2*c)),m=720-4*lh.longitude-f+(r?60:0),b=(e-m)*.25*pi,M=lh.latitude*pi,v=$t(M)*$t(x)+tn(M)*tn(x)*tn(b),S=gd(v)/pi,_=(180+Ex($t(b),tn(b)*$t(M)-ch(x)*tn(M))/pi+360)%360,p=ch(S*pi),y=S>85?0:S>5?(58.1/p-.07/p**3+86e-6/p**5)/3600:S>-.575?(1735+S*(-518.2+S*(103.4+S*(-12.79+S*.711))))/3600:-20.772/p/3600,T=S+y,E=pi*(_-lh.axis),I=pi*hh(.3,T),D=[$t(E)*tn(I),$t(I),-tn(E)*tn(I)],P=vd((T-6)/24),U=1-P*P*(3-2*P),V=vd((3-T)/8);return{sun:D,altitude:T,azimuth:_,date:t,minutes:e,solarNoon:m,bst:r,dusk:U,night:V*V*(3-2*V),dawn:e<m?U:0}}function _d(n){let e=el(n),t=715,i=725;for(;t>1&&Zr(e,t-5).altitude>=1;)t-=5;for(;i<1438&&Zr(e,i+5).altitude>=1;)i+=5;return{date:e,min:t,max:i}}var Ci=n=>document.getElementById(n),tl=class{constructor(e,t){this.w=e,this.redraw=t,this.shown=!1,this.playing=!1,this.mins=900,this.slot=Ci("solarTime"),this.field=Ci("solarDate"),this.frame=Ci("sunDial"),this.playBtn=Ci("solarPlay"),this.launch=Ci("solarToggle"),this.range(Zs),this.field.addEventListener("change",()=>{this.field.value&&(this.stop(!1),this.range(this.field.value),this.set(this.mins))}),this.slot.oninput=()=>{this.stop(!1),this.goal=+this.slot.value,this.slide||(this.slide=requestAnimationFrame(()=>{this.slide=0,this.set(this.goal,!0)}))},this.slot.onchange=()=>{cancelAnimationFrame(this.slide),this.slide=0,this.set(+this.slot.value)},this.playBtn.onclick=()=>this.playing?this.stop():this.play(),Ci("solarClose").onclick=()=>{this.close(),this.launch.focus({preventScroll:!0})},document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.stop()})}range(e){this.period=_d(el(e));let{date:t,min:i,max:s}=this.period;this.slot.min=i,this.slot.max=s,this.field.value=t,Ci("solarFrom").textContent=Qo(i),Ci("solarUntil").textContent=Qo(s)}set(e,t=!1){let{min:i,max:s,date:r}=this.period;this.mins=Math.min(s,Math.max(i,Math.round(e)))||900;let a=this.w.setObservation(r,this.mins,t);this.slot.value=this.mins;let o=Qo(this.mins),c=a.bst?"BST":"GMT";Ci("solarStamp").textContent=o,Ci("solarButtonLabel").textContent=o,this.launch.title="\u66FC\u5F7B\u65AF\u7279\u65E5\u7167 \xB7 "+o+" "+c,this.slot.setAttribute("aria-valuetext",o+" "+c),Ci("solarZone").textContent=c,Ci("solarAngle").textContent="\u592A\u9633\u9AD8\u5EA6 "+a.altitude.toFixed(1)+"\xB0\u3000\u65B9\u4F4D "+Math.round(a.azimuth)+"\xB0",this.slot.style.setProperty("--pct",100*(this.mins-i)/(s-i)+"%"),this.redraw()}sync(e=!1){!this.w.observation&&this.shown&&this.close(!1),this.frame.hidden=e||!this.shown,this.launch.setAttribute("aria-expanded",String(!this.frame.hidden)),this.launch.setAttribute("aria-pressed",String(!!this.w.observation)),this.launch.classList.toggle("active",!!this.w.observation),this.w.observation||(this.launch.title="\u6309\u65E5\u671F\u548C\u65F6\u95F4\u67E5\u770B\u65E5\u7167")}open(){this.w.observation||this.set(this.mins),this.shown=!0,this.sync()}stop(e=!0){this.playing=!1,clearTimeout(this.timer),cancelAnimationFrame(this.slide),this.slide=0,this.playBtn.title="\u64AD\u653E\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title),ns(this.playBtn,"play"),e&&this.w.observation&&this.w.scrubbing&&this.set(this.mins)}play(){this.playing=!0,ns(this.playBtn,"pause"),this.playBtn.title="\u6682\u505C\u65E5\u7167\u53D8\u5316",this.playBtn.setAttribute("aria-label",this.playBtn.title);let{min:e,max:t}=this.period,i=this.mins>=t-2?e:this.mins,s=performance.now(),r=()=>{if(!this.playing)return;let a=i+Math.floor((performance.now()-s)*(t-e)/48500);if(a>=t){this.set(t),this.stop(!1);return}this.set(a,!0),this.timer=setTimeout(r,this.w.compact?154:99)};r()}close(e=!0){this.stop(e),this.shown=!1,this.frame.hidden=!0,this.launch.setAttribute("aria-expanded","false")}restore(e){this.close(!1),this.range(e.get("date")||Zs),this.set(+e.get("minute")||900)}encode(e){this.w.observation&&(e.set("date",this.period.date),e.set("minute",String(this.mins)))}};ye();ye();ye();ye();var Nn=432,rs=576,js=4,Px=8;function Dx(n,e,t,i){let s=e.image.data,r=t;r.fill(1/0),s.fill(0);for(let{group:a,material:o,geometry:c}of n){let l=o==="tierFront"?0:o==="tierRear"?1:o==="touchLED"?2:-1;if(l<0||i.domestic&&(l===2||a==="UEFA \u2022 NW access"||a==="Sideline \u2022 NW returns")||a.startsWith("UEFA")&&!i.match&&!i.domestic)continue;let u=c.attributes.position.array,d=c.attributes.uv.array;for(let h=0,g=0;h<u.length;h+=12,g+=8){let x=u[h],w=u[h+2],f=u[h+3]-x,m=u[h+5]-w,b=Math.hypot(f,m);if(b<1e-4)continue;let M=d[g]/65535,v=d[g+2]/65535,S=f/b,_=m/b,p=M-(S*x+_*w)*(v-M)/b,y=Px+.35,T=Math.max(0,Math.floor(Nn/2+js*(x+Math.min(f,0)+Math.min(-y*_,0)-1.17))),E=Math.min(Nn,Math.ceil(Nn/2+js*(x+Math.max(f,0)+Math.max(-y*_,0)+1.17))),I=Math.max(0,Math.floor(rs/2+js*(w+Math.min(m,0)+Math.min(y*S,0)-1.17))),D=Math.min(rs,Math.ceil(rs/2+js*(w+Math.max(m,0)+Math.max(y*S,0)+1.17)));for(let P=I;P<D;P++)for(let U=T;U<E;U++){let V=(U+.5-Nn/2)/js-x,X=(P+.5-rs/2)/js-w,W=-_*V+S*X;if(W<-.105||W>y)continue;let Y=S*V+_*X,O=Math.max(-Y,Y-b,0);if(O>1.1)continue;let j=W*W+O*O*2,re=U+Nn*P;if(r[re]<=j)continue;r[re]=j;let ge=re*4;s[ge]=p+2+4*l,s[ge+1]=w*S-x*_,s[ge+2]=S*(v-M)/b,s[ge+3]=_*(v-M)/b}}}e.needsUpdate=!0}var il=class{constructor(e,t){this.w=e,this.metrics=new Float32Array(Nn*rs);let i=this.planes=new Yn(new Float32Array(Nn*rs*4),Nn,rs,li,oi);i.magFilter=i.minFilter=$e,i.generateMipmaps=!1;let s=this.rt=new _t(e.compact?1024:2048,64,{generateMipmaps:!0,minFilter:ai,magFilter:yt,type:zt,depthBuffer:!1,stencilBuffer:!1});this.scene=new ri,this.uniforms={...e.boards.material("tierFront").uniforms};let r=new Qe({name:"Pitch perimeter \xB7 moving irradiance",depthTest:!1,depthWrite:!1,uniforms:this.uniforms,defines:{LIGHT_STRIP:1},vertexShader:`
      varying vec2 flux;
      void main(){
         flux=uv*vec2(1.,4.);
         gl_Position=vec4(position.xy,0.,1.);
      }
      `,fragmentShader:t}),a=new ft(new un(2,2),r);a.frustumCulled=!1,this.scene.add(a);let o=e.uniforms;o.panelPlane={value:i},o.panelFlux={value:s.texture},o.fluxResolution={value:s.width},this.frames=0}update(){let e=this.w,t=e.boards,i=e.renderer,s=2*+t.match+ +t.domestic,r=e.camera,a=r.position,o=a.x<-29&&a.y>12.2,c=[s,t.archive,t.pinned,t.layoutMode.value,o,t.clock.value,t.t].join("/");if(this.key===c)return;this.layout!==s&&(Dx(e.data.geos,this.planes,this.metrics,t),this.layout=s),this.key=c;let l=i.getRenderTarget();i.setRenderTarget(this.rt),i.render(this.scene,r),i.setRenderTarget(l),this.frames++}},nl=`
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
`;ye();var sl=`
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
`;ye();var Js=`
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
`;ye();var rl=`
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
`;var Lx=["base","metal","aluminium","shell","glass","window","poly","liner","concrete","cast","textile","leather","grass","paint","net","lamp","beacon","strip","warm","score","led","sign","number","paving","brick","leaf","asphalt","print","fabricMark","poster","wood","fan","player","skin","cover","terrain","urban","facade","clinker","tyre","foliage"],Nx=`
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
`,Ux=wd+`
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
`,Fx={base:[.68],metal:[.32,.57],aluminium:[.46,.4],shell:[.286],glass:[.091,.285,.291],window:[.167,.354],poly:[.29,0,.61],liner:[.69,.12],concrete:[.84],cast:[.83],textile:[.79],leather:[.414],grass:[.971],paint:[.87],net:[.78],lamp:[.35,0,1,1.55],beacon:[.32,0,1,1.1],strip:[.45,0,1,.887],warm:[.36,0,1,1.22],score:[.482,0,1,.99],led:[.517,0,1,1.06],sign:[.492,0,1,.44],number:[.543,0,1,.36],paving:[.81],brick:[.86],leaf:[.71],asphalt:[.87],print:[.36],fabricMark:[.771,0,1,.052],poster:[.48,0,1,.36],wood:[.51],fan:[.795],player:[.74],skin:[.63],cover:[.52],terrain:[.9],urban:[.79],facade:[.188,.235],clinker:[.79],tyre:[.77],foliage:[.72]},he=n=>({value:n});function Md(n,e){let t={};return i=>{if(t[i])return t[i];let s=Lx.indexOf(i==="domprint"||i==="graphic"?"poster":i);if(s<0)throw Error("unknown surface "+i);let[r=.7,a=0,o=1,c=0]=i==="domprint"?[.69,0,1,0]:i==="graphic"?[.59,0,1,.11]:Fx[i],l={wood:"oak",leather:"hide",fabricMark:"flagCloth",grass:"turf",terrain:"terrain",urban:"wall",clinker:"brick",metal:"steel",aluminium:"steel",liner:"steel",concrete:"stone",cast:"wall",paving:"paving",brick:"brick"}[i]||"stone",u=new Qe({name:i,vertexShader:Nx,fragmentShader:Ux,side:rt,transparent:o<1,depthWrite:o>=1,forceSinglePass:!0,defines:i==="number"?{TAG:1}:i==="fabricMark"?{PENNANT:1}:{},uniforms:{...n,signMap:i==="domprint"?e.premierMap:i==="graphic"?e.frontageMap:i==="grass"?n.activeStencil:e.signMap,matID:he(s),finish:he(new nt(r,a,o,c)),surfaceA:e[l],surfaceN:i==="terrain"?e.paving:e[l+"N"]||e.stoneN,seat:he(i==="shell"?1:0)}});return u.defaultAttributeValues.reverseLight=[0,0,0,0],u.defaultAttributeValues.irradiance=[0,0,0,0],u.defaultAttributeValues.spotsLight=[0,0,0,0],u.defaultAttributeValues.uv=[0,0],u.defaultAttributeValues.polish=[0,0,0,0],t[i]=u,u}}function Sd(n){let e=new Qe({uniforms:n,side:Zt,depthTest:!0,depthWrite:!1,vertexShader:"varying vec3 D;void main(){D=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*D,1.);gl_Position=p.xyww;}",fragmentShader:wd+"varying vec3 D;void main(){vec3 d=normalize(D);vec3 a=captureRadiance(d,0.);a=mix(a,mix(vec3(.55,.72,.839),vec3(.009,.025,.053),night),1.-smoothstep(-.12,.06,d.y));gl_FragColor=vec4(hdr>.5?a:compressLight(a),1.);}"}),t=new ft(new _r(600,48,28),e);return t.frustumCulled=!1,t.renderOrder=440,t}var Ox=`varying vec2 uv0;
 void main(){uv0=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,kx=`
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
 }`;function uh(n,e,t=!1,i=!1){let s=new _t(n,e,{format:i?Fs:li,minFilter:yt,magFilter:yt,generateMipmaps:!1,depthBuffer:t});return t&&(s.depthTexture=new Bt(n,e,It),s.depthTexture.minFilter=s.depthTexture.magFilter=$e),s}var al=class{constructor(e){this.world=e,this.src=e.uniforms.fieldLight.value,this.camera=new fi(-1,1,1,-1,1,487),this.opaque=new Ti({side:rt}),this.opaque.colorWrite=!1,this.frost=new Is({side:rt,color:0,depthWrite:!1,depthTest:!1}),this.kernel=new Qe({uniforms:{sunVP:he(new Je),inverseSpan:he(new Xe),occluders:he(null),glazing:he(null),source:he(this.src),pitch:he(new Xe),depthScale:he(486),spacing:he(.04),penumbra:he(.00465)},vertexShader:Ox,fragmentShader:kx,defines:{TAPS:24},depthTest:!1,depthWrite:!1}),this.pass=new ri;let t=new ft(new un(2,2),this.kernel);t.frustumCulled=!1,this.pass.add(t),this.last=null,this.updates=0}reset(){this.world.uniforms.fieldLight.value=this.src,this.last=null;for(let e of["opaqueRT","glassRT","fieldRT"])this[e]&&(this[e].dispose(),this[e]=null)}update(e=!1){let t=this.world,{scene:i,renderer:s,uniforms:r,compact:a,quality:o}=t,c=r.breaks.value>.5;if(!c&&!t.observation&&(!t.boards.warm||r.night.value>.99||r.diffuseSky.value>.99)){this.last&&this.reset();return}let l=e?0:o==="low"||a&&o!=="high"?1:o==="high"?3:2,u=[t.timeOfDay,t.observation?.date,t.observation?.minutes,t.roof,t.boards.warm,t.boards.match,t.boards.domesticFlag.value,l].join("/");if(this.last===u)return;let d=s.capabilities.maxTextureSize,h=Math.min(d,[1024,1536,3072,4096][l]),g=c?[4,6,10,14][l]:[4,7,13,19][l],x=c?[17,28,48,72][l]:[10,16,31,49][l],w=g*82,f=g*121,m=r.sun.value,b=Math.max(.01,Math.hypot(m.x,m.z)),M=41*Math.abs(m.z)/b+60.5*Math.abs(m.x)/b+1.82,v=Math.max(4,m.y*(41*Math.abs(m.x)+60.5*Math.abs(m.z))/b+1.89),S=this.camera;S.left=-M,S.right=M,S.top=v,S.bottom=-v,S.position.copy(m).multiplyScalar(247),S.position.y+=.026,S.lookAt(0,.026,0),S.updateProjectionMatrix(),S.updateMatrixWorld(!0);let _=this.kernel.uniforms;if(_.sunVP.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),_.inverseSpan.value.set(1/(2*M),1/(2*v)),!this.fieldRT||this.fieldRT.width!==w){this.reset();let D=Math.round(h*.75);this.opaqueRT=uh(h,D,!0,!0),this.glassRT=uh(h/2,D/2,!1,!0),this.fieldRT=uh(w,f),_.occluders.value=this.opaqueRT.depthTexture,_.glazing.value=this.glassRT.texture,_.pitch.value.set(w,f),this.kernel.defines.TAPS=x,this.kernel.needsUpdate=!0}_.penumbra.value=c?.047:.00465,_.spacing.value=Math.max(.044,2*M/h,2*v/this.opaqueRT.height);let p=i.children.map(D=>D.visible),y=i.overrideMaterial,T=s.getRenderTarget(),E=s.getClearColor(new st),I=s.getClearAlpha();try{let D=t.roof;for(let P of i.children){let U=P.userData;P.visible=!!(U.group&&(!U.event||P.visible)&&!U.skipShadow&&(D||!t.masts.includes(P))&&!/^(Pitch surrounds|Piazza |Campus |Neighbourhood|Tree |Tram |Grass|Medlock |Drainage)/.test(U.group))}i.overrideMaterial=this.opaque,s.setClearColor(16777215,1),s.setRenderTarget(this.opaqueRT),s.clear(),s.render(i,S);for(let P of i.children)P.visible=D&&P.userData.style==="poly";i.overrideMaterial=this.frost,s.setRenderTarget(this.glassRT),s.clear(),s.render(i,S),s.setRenderTarget(this.fieldRT),s.clear(),s.render(this.pass,S),r.fieldLight.value=this.fieldRT.texture,this.last=u,this.updates++}finally{s.setRenderTarget(T),s.setClearColor(E,I),i.overrideMaterial=y,i.children.forEach((D,P)=>D.visible=p[P])}}};ye();var Bx=`
 varying vec2 st;
 varying vec3 wp;
 uniform vec4 screenArea;
 void main(){
  st=(uv-screenArea.xy)/screenArea.zw;
  wp=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`,zx=`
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
`,ol=class{constructor(e){this.w=e,this.active=!0,this.key="",this.last=-1e3,this.takes=0;let t=s=>{let[r,a,o,c]=e.data.print[s];return he(new nt(r,1-a-c,o,c))},i=e.uniforms;this.form={screenArea:t("screen"),crestArea:t("crest"),goArea:t("go"),atlas:i.signMap,partners:e.boards.panel,slate:i.matchMap,fixture:i.fixtureMap,secondDate:i.coventryMap,domestic:e.boards.domesticFlag,continental:e.boards.continental,rows:e.boards.rows,seconds:e.boards.clock,feed:he(null),showFeed:he(0),hdr:i.hdr,exposure:i.exposure,night:i.night,dusk:i.dusk,content:e.boards.rings[0].content},this.material=new Qe({uniforms:this.form,name:"Corner video wall",vertexShader:Bx,fragmentShader:zx,side:rt}),this.camera=new Yt(36,1.6,.31,1096),this.targets=[new H(53.85,21.16,-78.29),new H(-53.85,21.16,-78.29),new H(56.963,21.019,79.945),new H(-115.184,10.209,-9.418),new H(-115.184,10.209,9.418),new H(-56.735,1.493,-10.16),new H(-56.735,1.493,10.16),new H(-3.899,39.81,-128.339),new H(.152,39.81,-128.339)],this.center=new H}update(){let e=this.w,t=e.camera,i=this.form,{renderer:s,scene:r,quality:a,compact:o}=e,c=a==="high",l=a==="low"||o&&!c,u=t.position,d=i.content.value.x,h=i.content.value.w,g=d*8.5+h,x=t.projectionMatrix.elements[5]*e.canvas.height,w=0;for(let y of this.targets){if(y.x<-108!=(u.x<-95&&u.y<45))continue;let T=y.y>38;if(T&&(u.y<37||u.y>42.5||u.z>-121))continue;let E=y.y<2;if(E&&(u.y>3.6||u.x<-65||u.x>-52||u.z*y.z<0))continue;let I=this.center.copy(y).project(t),D=(T?.839:E?.869:y.x<-108?3.3:7.98)/Math.max(.31,y.distanceTo(u));Math.abs(I.x)>1+D||Math.abs(I.y)>1+D||I.z>1||I.z<-1||(w=Math.max(w,x*D))}if(i.showFeed.value=+(this.active&&!!this.target),e.boards.domestic&&(d===0||e.boards.coventry&&d===2||h<.35)||e.boards.match&&(d%3===0||h<.444)||!this.active||w<12||u.y>74||e.inMotion||d%4===0&&h<1.21)return;let f=c?960:l?320:640,m=[d,e.boards.match,e.boards.domesticFlag.value,e.timeOfDay,e.roof,f,e.boards.layoutMode.value].join("/");if(m===this.key&&Math.abs(this.last-g)<(l?1.08:w>324?.11:w>128?.2:.43))return;this.target?.width!==f&&(this.target?.dispose(),this.target=new _t(f,f*.625,{generateMipmaps:!0,minFilter:ai,magFilter:yt}));let b=this.camera,M=d%4,v=h/8.5;M===0&&(b.position.set(-68.7,30.95,0),b.lookAt(6,3,-11+v*16),b.fov=33),M===1&&(b.position.set(-3.65,20.23,91.02),b.lookAt(3-9*v,7,0),b.fov=41-v*9),M===2&&(b.position.set(34.12,1.87,-49.3),b.lookAt(-12.6,6,7+v*16.1),b.fov=46),M===3&&(b.position.set(-43+v*24,3.68,57.5),b.lookAt(5,6,-3),b.fov=37+v*7),b.updateProjectionMatrix(),b.updateMatrixWorld();let S=s.getRenderTarget(),_=i.hdr.value,p=r.children.filter(y=>y.visible&&(y.material===this.material||y.userData?.outside||e.ext.includes(y)&&y.userData.group!=="Cladding"||e.woodland.nodes.includes(y)||e.grass.levels.some(T=>T.o===y)));for(let y of p)y.visible=!1;try{i.hdr.value=0,s.setRenderTarget(this.target),s.clear(),s.render(r,b)}finally{s.setRenderTarget(S),i.hdr.value=_;for(let y of p)y.visible=!0}i.feed.value=this.target.texture,i.showFeed.value=1,this.last=g,this.key=m,this.takes++}};ye();function Td(){return{localMap:he(null),localMatrix:he(new Je),nearSize:he(0),localCube:he(null),probeAt:he(new H),probeMin:he(new H),probeMax:he(new H),probeMix:he(0),probeMip:he(7)}}var Vx={field:[[0,5.85,0],[-53,-.24,-76],[53,32,76]],lowerWest:[[-37.2,2.67,0],[-44.4,-.04,-54],[43,27,54]],club:[[-57.4,1.57,0],[-65.13,0,-2.04],[-43.2,3.07,2.04]],lounge:[[-60.1,1.55,-5.88],[-64.26,.05,-10.62],[-53.28,3.05,-2.03]],arcade:[[0,9.29,-157.2],[-17.91,5.07,-196],[17.91,21.56,-126.4]],hotel:[[2,18.3,-209.3],[-85,4.62,-286],[85,72,-184.01]],gate:[[-124,10.3,0],[-225,4.82,-82],[-94.3,69,82]],east:[[127,12.9,0],[94.3,4.82,-82],[226,69,82]],south:[[0,10.36,143.7],[-104,5.01,110.5],[104,67,225]]};function Gx(n){return n.y<3.49&&n.x<-52.65&&n.x>-65&&n.z<-2.03&&n.z>-10.68?"lounge":n.y<4.5&&n.x<-43.52&&n.x>-71&&Math.abs(n.z)<3.4?"club":n.z<-122&&n.y<26&&Math.abs(n.x)<19.5&&n.z>-193?"arcade":n.z<-128?"hotel":n.z>116?"south":n.x<-96?"gate":n.x>96?"east":n.y<12.21&&n.x<-18&&Math.abs(n.z)<50?"lowerWest":"field"}var ll=class{constructor(e){this.world=e,this.cam=new fi(-12,12,12,-12,.5,209.5),this.center=new H(1e4,1e4,1e4),this.depthMat=new Ti({side:rt}),this.depthMat.colorWrite=!1,this.invalidate()}invalidate(){this.region=null,this.center.setScalar(1e4);let e=this.world.uniforms;e.nearSize.value=0,e.probeMix.value=0}update(e){let{uniforms:t,compact:i,quality:s,inMotion:r,timeOfDay:a,roof:o}=this.world,c=s==="high";if(s==="low"||i&&!c||this.world.scrubbing){t.nearSize.value=0,t.probeMix.value=0;return}a==="cloud"||a==="night"||e.y>60||e.lengthSq()>84e3?t.nearSize.value=0:this.center.distanceToSquared(e)>14.44&&!r?this.renderDepth(e,c?3072:2048):this.center.distanceToSquared(e)>162?t.nearSize.value=0:this.near&&(t.nearSize.value=this.near.width);let l=Gx(e);this.region!==l?(t.probeMix.value=0,r||this.capture(l,c?256:128)):t.probeMix.value=1}renderDepth(e,t){let{renderer:i,scene:s,uniforms:r,woodland:a,roof:o,masts:c}=this.world,l=this.cam;if(this.near?.width!==t){this.near?.dispose();let f=new Bt(t,t,It);f.minFilter=f.magFilter=$e,this.near=new _t(t,t,{depthTexture:f,depthBuffer:!0,minFilter:$e,magFilter:$e,generateMipmaps:!1})}this.center.copy(e);let u=this.center.clone(),d=r.sun.value;l.position.copy(u).addScaledVector(d,145),l.lookAt(u);let h=24/t;for(let f of[new H(1,0,0),new H(0,1,0)]){f.applyQuaternion(l.quaternion);let m=l.position.dot(f);l.position.addScaledVector(f,Math.round(m/h)*h-m)}l.updateMatrixWorld(!0);let g=s.children.map(f=>f.visible),x=i.getRenderTarget(),w=s.overrideMaterial;try{for(let f of s.children){let m=f.userData,b=(m.lvl===0||m.lvl===1)&&f.count>0&&f.name.startsWith("Seat_L");f.visible=b||!!m.group&&(!m.event||f.visible)&&(!m.skipShadow||m.style==="net"&&f.visible)&&(o||!c.includes(f))}s.overrideMaterial=this.depthMat,i.setRenderTarget(this.near),i.clear(),i.render(s,l),a.outside&&a.drawShadows(l)}finally{s.children.forEach((f,m)=>f.visible=g[m]),s.overrideMaterial=w,i.setRenderTarget(x)}r.localMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r.localMap.value=this.near.depthTexture,r.nearSize.value=t}capture(e,t){let{renderer:i,scene:s,uniforms:r,grass:a,lens:o}=this.world,c=r.hdr.value;this.cube?.width!==t&&(this.cube?.dispose(),this.cube=new Kn(t,{type:o.hdr?jt:zt,minFilter:ai,magFilter:yt,generateMipmaps:!0,depthBuffer:!0}),this.probe=new En(.227,1342,this.cube));let[l,u,d]=Vx[e];this.probe.position.fromArray(l);let h=a.levels.map(g=>g.o.visible);for(let{o:g}of a.levels)g.visible=!1;r.probeMix.value=0,r.localCube.value=null,r.hdr.value=1;try{this.probe.update(i,s)}finally{r.hdr.value=c,a.levels.forEach((g,x)=>g.o.visible=h[x])}r.probeAt.value.fromArray(l),r.probeMin.value.fromArray(u),r.probeMax.value.fromArray(d),r.probeMip.value=Math.log2(t),r.localCube.value=this.cube.texture,r.probeMix.value=1,this.region=e}};ye();var fh=[{id:"asahiCov",title:"\u8D5B\u524D \xB7 Asahi",bg:"#071626",accent:"#deeaf3",count:27,speed:.854},{id:"silver",title:"\u8FDB\u7403 \xB7 GOAL",bg:"#d8e4ef",accent:"#1a3562",count:27,speed:-1.15},{id:"hospitality",title:"\u7EC8\u573A\u524D \xB7 Hospitality",bg:"#052e54",accent:"#ffc791",count:18,speed:1.072}];var dh=[{id:"abu",title:"\u8D5B\u524D \xB7 Experience Abu Dhabi",bg:"#0051c5",accent:"#15baf7",count:25,speed:1.04},{id:"ohana",title:"\u70ED\u8EAB \xB7 Yas Residences",bg:"#525660",accent:"#a6cde3",count:19,speed:-.73},{id:"mo",title:"\u73AF\u5C4F \xB7 Mandarin Oriental",bg:"#032939",accent:"#ffffff",count:27,speed:.97},{id:"goal",title:"\u8FDB\u7403 \xB7 GOAL",bg:"#002675",accent:"#14c1dd",count:26,speed:-1.1}];ye();var Ad=`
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
`;ye();var Ed=`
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
`;var Cd=[{id:"ucl",title:"UEFA Champions League",bg:"#0824a3",accent:"#05b8f6",count:23,speed:1.04},{id:"heineken",title:"Heineken",bg:"#007439",accent:"#40c76d",count:22,speed:-.86},{id:"ps5",title:"PlayStation 5",bg:"#0041bb",accent:"#23aafa",count:25,speed:1.16},{id:"lays",title:"Lay\u2019s",bg:"#ffd024",accent:"#ed2028",count:20,speed:-.89},{id:"fedex",title:"FedEx",bg:"#f9fafa",accent:"#fa6a21",count:27,speed:.87},{id:"mastercard",title:"Mastercard",bg:"#100f10",accent:"#ff4317",count:23,speed:-.97},{id:"crypto",title:"Crypto.com",bg:"#072751",accent:"#2874ce",count:22,speed:1.03},{id:"bet365",title:"bet365",bg:"#027b5b",accent:"#ffde1d",count:27,speed:-.94},{id:"hyundai",title:"Hyundai",bg:"#002c5f",accent:"#4a9beb",count:21,speed:.91},{id:"qatar",title:"Qatar Airways",bg:"#5c0632",accent:"#a25780",count:25,speed:-.93}];ye();var Rd=`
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
`,Ct=8.5,Un=(n,e)=>(n%e+e)%e,$s=vn.map((n,e)=>e).filter(n=>!vn[n].archiveOnly),Pd=vn.findIndex(n=>n.id==="qnet"),Yx=vn.findIndex(n=>n.id==="midea"),ph=n=>new H(...new st(n).convertLinearToSRGB().toArray()),hl=n=>n.map(e=>({...e,color:ph(e.accent),tint:ph(e.bg).multiplyScalar(.65).addScaledVector(ph(e.accent),.35)})),Zx=hl(fh),jx=fh.map((n,e)=>e),Jx=hl(dh),$x=dh.map((n,e)=>e),mh=hl(vn),Dd=hl(Cd),Kx=Dd.map((n,e)=>e),cl=class{constructor(e){this.clock=he(0),this.elapsed=0,this.sequence=$s,this.palette=mh,this.match=!1,this.domestic=!1,this.coventry=!1,this.domesticFlag=he(0),this.props=[],this.warm=null,this.continental=he(0),this.rows=he(vn.length),this.pinned=!1,this.isPinned=he(0),this.panels=[],this.panel=he(e.uniforms.panelMap.value),this.steps=he(e.uniforms.stairMap.value),this.active=!matchMedia("(prefers-reduced-motion: reduce)").matches,this.t=0,this.last=0,this.title="",this.layoutMode=he(0),this.entries=$s.map(t=>vn[t]),this.duration=$s.length*Ct,this.archive=!1,this.world=e,this.channels=new Map,this.rings=[0,1,2,3].map(()=>({phase:he(0),colorA:he(new H),colorB:he(new H),content:he(new nt),nextContent:he(new nt)})),this.paint(0)}material(e){if(this.channels.has(e))return this.channels.get(e);let t=gh.indexOf(e),i=this.rings[t<3?0:t-2],s=this.world.uniforms,r=new Qe({name:"LED "+e,side:rt,uniforms:{...i,layoutMode:this.layoutMode,channel:he(t),graphics:t===5?this.steps:this.panel,programTime:this.clock,domestic:this.domesticFlag,continental:this.continental,pinned:this.isPinned,rows:this.rows,hdr:s.hdr,exposure:s.exposure,night:s.night,dusk:s.dusk},vertexShader:Id,fragmentShader:vh});return this.channels.set(e,r),r}advance(e){if(this.active&&this.last){let t=Math.min(.287,Math.max(0,(e-this.last)*.001));this.pinned||this.archive?(this.t=Math.floor(this.t/Ct)*Ct+Un(this.t+t,Ct),this.elapsed+=t):this.t=Un(this.t+t,this.duration)}this.last=e,this.paint(this.t)}competition(e,t=!1,i=!1){let s=this.world.uniforms;this.match=!!e,this.continental.value=+this.match,this.domestic=!e&&!!t,this.coventry=this.domestic&&!!i,this.domesticFlag.value=this.coventry?2:+this.domestic,this.sequence=this.match?Kx:this.coventry?jx:this.domestic?$x:$s,this.palette=this.match?Dd:this.coventry?Zx:this.domestic?Jx:mh,this.rows.value=this.match||this.domestic?16:vn.length,this.entries=this.sequence.map(r=>this.palette[r]),this.duration=this.entries.length*Ct,this.archive=!1,s.historical.value=this.domestic?2:0,s.activeStencil.value=this.domestic?s.apronMap.value:s.touchlineMap.value,this.panel.value=this.match?s.euroMap.value:this.domestic?s.premierMap.value:s.panelMap.value,this.steps.value=this.match?s.euroMap.value:this.domestic?s.premierMap.value:s.stairMap.value,this.pinned=!1,this.isPinned.value=0;for(let[r,a,o]of this.panels)r.visible=this.domestic?o:a===this.match||r.userData.group.startsWith("Sideline \u2022");this.warm=null,this.index=-1,this.last=0,this.t=1.31,this.elapsed=this.t,this.paint(this.t),this.world.local?.invalidate(),this.world.timeOfDay!=="night"&&this.world.formShadows?.()}lock(e){let t=!!e&&!this.archive;t!==this.pinned&&(this.t=this.sequence.indexOf(this.index)*Ct+Un(this.t,Ct),Un(this.t,Ct)>Ct-1.25&&(this.t=Math.floor(this.t/Ct)*Ct+.06)),this.pinned=t,this.isPinned.value=+t,this.elapsed=this.t,this.last=0,this.paint(this.t)}report(e){e&&(this.match||this.domestic)&&this.competition(!1),this.archive=!!e,this.world.uniforms.historical.value=this.domestic?2:+this.archive,this.archive&&(this.pinned=!1,this.isPinned.value=0,this.t=$s.indexOf(Pd)*Ct+1.31),this.elapsed=this.t,this.index=-1,this.paint(this.t)}defaultCue(e){return $s.findIndex(t=>mh[t].id===e)*Ct+1.31}select(e){this.archive&&this.report(!1);let t=this.sequence.indexOf(e);t<0||(this.t=t*Ct+1.31,this.elapsed=this.t,this.paint(this.t))}change(e){this.archive&&this.report(!1),this.select(this.sequence[Un(this.sequence.indexOf(this.index)+e,this.sequence.length)])}medlock(){if(this.marquee)return this.marquee;let e=this.world.uniforms,t=s=>{let[r,a,o,c]=this.world.data.print[s];return he(new nt(r,1-a-c,o,c))},i={med0:t("med0"),med1:t("med1"),seal:t("crest"),atlas:e.signMap,seconds:this.clock,hdr:e.hdr,exposure:e.exposure,night:e.night};return this.marquee=new Qe({name:"Medlock Square LED",uniforms:i,side:rt,vertexShader:Id,fragmentShader:`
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
   `}),this.marquee}paint(e){let t=this.sequence,i=this.palette;this.clock.value=this.pinned||this.archive?this.elapsed:e,this.rings.forEach((s,r)=>{let a=this.pinned||this.match||this.domestic?e:r===2?e+Ct*13:r===1?e+Ct*.025:e,o=Un(a,Ct),c=o/Ct,l=Math.floor(a/Ct),u=t[Un(l,t.length)],d=t[Un(l+1,t.length)];this.archive&&(u=d=r===1||r===2?Yx:Pd),this.pinned&&(d=u);let h=i[u],g=i[d],x=this.archive||this.pinned?0:Ai.smoothstep(o,Ct-1.25,Ct);if(s.content.value.set(u,h.count,h.speed,o),s.nextContent.value.set(d,g.count,g.speed,o-Ct),s.colorA.value.copy(h.color),s.colorB.value.copy(g.color),s.phase.value=x,r===0){this.world.uniforms.boardLight.value.copy(h.tint).lerp(g.tint,x);let w=x>.5?g.title:h.title,f=x>.5?d:u;if(this.index!==f){let m=this.domestic&&f<(this.coventry?1:2);if(m!==this.warm){for(let[b,M]of this.props)b.visible=M?m&&!(this.coventry&&b.userData.group==="Warm up \u2022 cones"):this.domestic;this.warm!==null&&this.world.local&&(this.world.timeOfDay==="night"?this.world.local.invalidate():this.world.formShadows()),this.warm=m}this.index=f,this.title=w,this.onchange?.(w,f)}}})}};ye();ye();var Qx=`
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
`,ul=class{constructor(e,t){this.cam=t,this.s=new ri,this.uniforms={source:he(null),strideUV:he(new Xe),first:he(1)},this.mat=new Qe({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 x;void main(){x=position.xy*.5+.5;gl_Position=vec4(position,1.);}",fragmentShader:Qx});let i=new ft(e,this.mat);i.frustumCulled=!1,this.s.add(i),this.targets=[]}resize(e,t){for(let i of this.targets)i.dispose();this.targets=[];for(let i of[4,8,16,32]){let s=new _t(Math.max(1,Math.floor(e/i)),Math.max(1,Math.floor(t/i)),{depthBuffer:!1,type:jt,magFilter:yt,minFilter:yt});this.targets.push(s)}}apply(e,t,i){let s=this.uniforms;for(let r=0;r<this.targets.length;r++){let a=this.targets[r],o=r?this.targets[r-1]:t;s.first.value=+(r===0),s.source.value=o.texture,s.strideUV.value.set((r?1:1.7)/o.width,(r?1:1.7)/o.height),e.setRenderTarget(a),e.render(this.s,this.cam),i["halo"+r].value=a.texture}}};function ey(n){let e=new di,t=[],i=[],s=[];e.setAttribute("position",new wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[o,c]of n.data.lights.entries()){t.push(...Jt(c).toArray()),i.push(o*23.3%7.05);let l=n.data.beams?.[o]||[-c[0]*.01,-c[1]*.01,-.723,.9,0];s.push(...Jt(l).normalize().toArray(),l[3])}e.setAttribute("lens",new At(new Float32Array(t),3)),e.setAttribute("id",new At(new Float32Array(i),1)),e.setAttribute("axisAndEnergy",new At(new Float32Array(s),4)),e.instanceCount=i.length;let r=new Qe({uniforms:n.uniforms,transparent:!0,depthWrite:!1,blending:Tr,vertexShader:`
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
   }`}),a=new ft(e,r);a.name="LED banks \xB7 lens bloom",a.frustumCulled=!1,a.renderOrder=154,n.scene.add(a)}var ty=`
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
`,fl=class{constructor(e){this.w=e,this.renderer=e.renderer,this.active=!0,this.bokeh=!0,this.haze=!0;let t=e.renderer.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.maxHDR=this.hdr&&t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)?.[0]||0,this.halo=!0,ey(e);let i=new ui;i.setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3)),this.inputs={...e.uniforms,halo0:he(null),halo1:he(null),halo2:he(null),halo3:he(null),haloAmount:he(1),frame:he(null),depth:he(null),cam:he(e.camera.matrixWorld),origin:he(e.camera.position),barrel:he(new Xe),params:he(new nt),imageSize:he(new Xe),focusDist:he(4),aperture:he(0),aoStrength:he(1),haze:he(1)},this.m=new Qe({depthTest:!1,depthWrite:!1,uniforms:this.inputs,vertexShader:"varying vec2 screenUV;void main(){screenUV=.5+.5*position.xy;gl_Position=vec4(position,1.);}",fragmentShader:ty}),this.mesh=new ft(i,this.m),this.mesh.frustumCulled=!1,this.finalScene=new ri,this.finalScene.add(this.mesh),this.camera=new fi(-1,1,1,-1,0,1),this.halation=new ul(i,this.camera)}resize(e,t,i){this.fb&&(this.fb.depthTexture?.dispose(),this.fb.dispose());let s=new Bt(e,t,It);s.minFilter=$e,s.magFilter=$e,this.fb=new _t(e,t,{samples:i,type:this.hdr?jt:zt,depthTexture:s,depthBuffer:!0}),this.hdr&&this.halation.resize(e,t),this.inputs.frame.value=this.fb.texture,this.inputs.depth.value=s}draw(){let e=this.w,t=e.camera,i=this.renderer,s=this.inputs;if(!this.active||e.quality==="low"||e.compact&&e.quality!=="high")return s.hdr.value=0,i.render(e.scene,t);s.hdr.value=+this.hdr,s.haloAmount.value=+this.halo;let[r,a]=i.getDrawingBufferSize(s.imageSize.value).toArray(),o=r*a>56e5?0:Math.min(e.quality==="high"?4:2,this.hdr?this.maxHDR:i.capabilities.maxSamples);(!this.fb||this.fb.width!==r||this.fb.height!==a||this.fb.samples!==o)&&this.resize(r,a,o);let c=1/t.projectionMatrix.elements[5];s.params.value.set(t.near,t.far,c*t.aspect,c),s.barrel.value.set(t.zoom,t.userData.radial||0),s.haze.value=this.haze?1:0;let l=t.position.y<.225&&Math.abs(t.position.x)<41,u=t.fov<47&&t.position.y<.138&&t.position.y>.064&&t.matrixWorld.elements[9]<-.041;s.focusDist.value=u?57:t.position.y<.086?.184:.742,s.aperture.value=l&&this.bokeh?u?137e-6:t.position.y<.086?.0077:.00355:0,t.position.y<.043&&t.fov<35&&(s.focusDist.value=.085,s.aperture.value=this.bokeh?.0091:0),e.water.mode==="spray"&&t.position.y<.216&&Math.hypot(t.position.x+11.54,t.position.z-10.6)<.76&&(s.focusDist.value=Math.hypot(t.position.x+11.54,t.position.y-.104,t.position.z-10.6),s.aperture.value=this.bokeh?.0057:0),i.setRenderTarget(this.fb),i.clear(),i.render(e.scene,t),e.stats={calls:i.info.render.calls,tri:i.info.render.triangles,blades:e.grass.lastCount},this.hdr&&this.halo&&this.halation.apply(i,this.fb,s),i.setRenderTarget(null),i.render(this.finalScene,this.camera),s.hdr.value=0}};ye();var iy=`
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
}`,ny=`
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
}`;function Ld(n,e){n.count=e.length,n.visible=e.length>0;for(let t=0;t<n.count;t++){let i=e[t];n.setMatrixAt(t,i.matrix),n.setColorAt(t,i.tone)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}var dl=class{constructor(e){this.world=e,this.nodes=[],this.shadows=[],this.last=new H(0,7e3,0),this.outside=!1;let t=e.data.trees||[],i=t.length,s=new qt;this.instances=t.map(([r,a,o,c,l,u,d,h,g])=>(s.position.set(r,o,-a),s.rotation.y=c,s.scale.set(l,d,u),s.updateMatrix(),{x:r,y:o,z:-a,matrix:s.matrix.clone(),tone:new st().setRGB(h,g,.79+.21*g)}));for(let{group:r,material:a,geometry:o}of e.data.geos)if(r.startsWith("Tree_L")){let c=+r.slice(-1),l=a==="leaves",u=new Qe({name:a,side:rt,defines:l?{LEAVES:1}:{},uniforms:e.uniforms,vertexShader:iy,fragmentShader:ny}),d=new Si(o,u,i);if(d.name=r+" "+a,d.frustumCulled=!1,d.instanceMatrix.setUsage(ci),d.instanceColor=new At(new Float32Array(3*i),3),d.userData.lvl=c,d.visible=!1,this.nodes.push(d),e.scene.add(d),c===1){let h=new Ti({side:rt,...l?{map:e.maps.leafMap.value,alphaTest:.39}:{}});h.colorWrite=!1;let g=new Si(o,h,i);Ld(g,this.instances.filter(x=>Math.abs(x.x)<282&&Math.abs(x.z)<280)),g.frustumCulled=!1,g.visible=!1,this.shadows.push(g),e.scene.add(g)}}}setView(e,t,i=!1){let s=this.world;if(!t){this.outside=!1;for(let d of this.nodes)d.visible=!1;return}if(!i&&this.outside&&e.distanceToSquared(this.last)<2.36&&s.quality===this.quality)return;this.outside=!0,this.quality=s.quality,this.last.copy(e);let r=s.quality==="high",a=s.quality==="low"||s.compact&&!r,o=(r?36:a?10:21)**2,c=(r?136:a?61:96)**2,l=(a?596:1044)**2,u=[[],[],[]];for(let d of this.instances){let h=(d.x-e.x)**2+(d.y+4-e.y)**2+(d.z-e.z)**2;h<l&&u[h<o?0:h<c?1:2].push(d)}for(let d of this.nodes)Ld(d,u[d.userData.lvl])}drawShadows(e){let{renderer:t,scene:i}=this.world;i.overrideMaterial=null;let s=t.autoClear;t.autoClear=!1;for(let r of i.children)r.visible=!1;for(let r of this.shadows)r.visible=!0;t.render(i,e),t.autoClear=s}};ye();ye();var pl=class{constructor(e){this.w=e,this.fields={microDepth:he(null),microTransform:he(new Je),microTexel:he(0),activeEye:he(new H)},this.cam=new fi(-.357,.357,.357,-.357,.01,1.97),this.centre=new H,this.lamp=new H(.7,.784,.253).normalize(),this.root=new ri,this.last=-9}add(e){let{g:t,o:i}=e,s=new Qe({uniforms:i.material.uniforms,defines:{...i.material.defines,GRASS_SHADOW:1},vertexShader:i.material.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",colorWrite:!1,side:rt,depthWrite:!0,depthTest:!0}),r=new ft(t,s);r.frustumCulled=!1,r.name="Turf \u2022 self-shadow",this.root.add(r)}update(e,t,i){let s=this.w,{renderer:r,uniforms:a}=s,{microDepth:o,microTransform:c,microTexel:l,activeEye:u}=this.fields;if(!i||e.y>.49||Math.abs(e.x)>41.4||Math.abs(e.z)>60.9||s.scrubbing){l.value=0;return}let d=t?2048:1280,h=a.night.value>.6||a.diffuseSky.value>.1?this.lamp:a.sun.value,g=a.clockTime.value,x=h.x+" "+h.z;if(l.value>0&&u.value.distanceToSquared(e)<144e-6&&x===this.key&&Math.abs(g-this.last)<.118&&d===this.map?.width)return;this.last=g,this.key=x,u.value.copy(e);let w=this.centre.copy(e);w.y=.012;let f=this.cam;f.position.copy(w).addScaledVector(h,.99),f.lookAt(w);for(let b of[new H(1,0,0),new H(0,1,0)]){b.applyQuaternion(f.quaternion);let M=b.dot(f.position),v=.714/d;f.position.addScaledVector(b,Math.round(M/v)*v-M)}if(f.updateMatrixWorld(!0),this.map?.width!==d){this.map?.depthTexture.dispose(),this.map?.dispose();let b=new Bt(d,d,It);b.magFilter=b.minFilter=$e,this.map=new _t(d,d,{depthTexture:b,depthBuffer:!0,minFilter:$e,magFilter:$e,generateMipmaps:!1})}let m=r.getRenderTarget();try{r.setRenderTarget(this.map),r.clear(),r.render(this.root,f)}finally{r.setRenderTarget(m)}o.value=this.map.depthTexture,c.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),l.value=1/d}},Nd=`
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
}`;ye();var sy=`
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
`;function Ud(n,e){let{g:t,o:i}=n,s=new di,r=[],a=[],o=[],c=[],l=[],u=[],d=(M,v,S)=>M.array[v*M.itemSize+S],{seed:h,blade:g,position:x,patchOrigin:w}=t.attributes,f=(n.steps+1)*(n.bands+1);for(let M=0;M<n.count;M++){let v=M*f;if((d(h,v,3)*17.47+d(h,v,0)*13.19)%1<.818)continue;let _=l.length/2;for(let[p,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){l.push(p,y),a.push(d(x,v,0),.668+.316*((d(h,v,1)*12.83+d(h,v,2)*9.13)%1),d(x,v,2)),r.push(d(h,v,2)*1.386-.693,d(g,v,1),d(g,v,2),d(g,v,3));for(let T=0;T<4;T++)o.push(d(h,v,T))}c.push(_,_+1,_+2,_,_+2,_+3),u.push(M)}s.setIndex(c);for(let[M,v,S]of[["position",a,3],["blade",r,4],["seed",o,4],["corner",l,2]])s.setAttribute(M,new wt(v,S));s.setAttribute("patchOrigin",w);let m=new Qe({uniforms:i.material.uniforms,defines:{...i.material.defines,BEAD:1},vertexShader:i.material.vertexShader,fragmentShader:sy,transparent:!0,depthTest:!0,depthWrite:!1,side:rt,forceSinglePass:!0}),b=new ft(s,m);return b.name="Dew \u2022 ryegrass",b.frustumCulled=!1,b.renderOrder=146,b.visible=!1,b.userData.skipShadow=!0,e.add(b),{node:b,edge:u}}var ry=`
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
`,ay=`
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
`;function oy(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function ly(n,e,t,i,s=1){let r=oy(i),a=new di,o=[],c=[],l=[],u=[];for(let d=0;d<e;){let h=r()*n,g=r()*n,x=r()*.68,w=r()*.74,f=t>1?2+Math.floor(r()*4):1;for(let m=0;m<f&&d<e;m++,d++){let b=r()*6.28318,M=Math.cos(b),v=Math.sin(b),S=r(),_=38e-5+965e-6*r(),p=x+.32*r(),y=w+.26*r(),T=r(),E=o.length/3;for(let I=0;I<=t;I++){for(let D=0;D<=s;D++)o.push(h+M*.0026,I/t,g+v*.0026),c.push(2*D/s-1,_,M,v),l.push(p,y,S,T);if(I<t)for(let D=0;D<s;D++){let P=E+(s+1)*I+D,U=P+s+1;u.push(P,U,P+1,U,U+1,P+1)}}}}return a.setIndex(u),a.setAttribute("position",new wt(o,3)),a.setAttribute("blade",new wt(c,4)),a.setAttribute("seed",new wt(l,4)),a.setAttribute("patchOrigin",new At(new Float32Array(1024),2).setUsage(ci)),a}var ml=class{constructor(e){this.w=e,this.levels=[],this.vp=new Je,this.frustum=new hn,this.bounds=new hi,this.wind=he(.35),this.shadows=new pl(e),this.active=!0,this.lastCount=0}init(){for(let[e,[t,i,s,r,a,o,c,l=1]]of[[.25,3580,4,0,0,1.65,1],[.625,3524,2,1.103,1.596,4.85,1.86],[1.65,2330,1,3.54,4.79,13.4,2.53],[.25,3580,8,0,0,1.65,1,2],[.25,3390,3,0,0,.443,1.31]].entries()){let u=e===3,d=e===4,h=ly(t,i,s,95646+(u?0:e)*8641,l),g=he(new nt(r,a,o,c)),x=new Qe({defines:u?{RIBBED:1}:d?{THATCH:1}:{},uniforms:{...this.w.uniforms,...this.shadows.fields,ring:g,wind:this.wind,cellSize:he(t)},vertexShader:ry,fragmentShader:ay,side:rt}),w=new ft(h,x);w.frustumCulled=!1,w.name="Mown ryegrass \xB7 tier "+e;let f={index:e,cell:t,count:i,steps:s,min:r,near:a,far:o,thickness:c,bands:l,g:h,o:w,ring:g};this.w.scene.add(w),this.levels.push(f),(u||d)&&this.shadows.add(f)}}update(e){this.lastCount=0;let t=e.position;if(!this.active||t.y>=13.5||t.x>55||t.x<-55||Math.abs(t.z)>74){for(let o of this.levels)o.o.visible=!1,o.dew&&(o.dew.node.visible=!1);return}this.levels.length||this.init();let i=this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=this.frustum.setFromProjectionMatrix(i),r=this.w.quality==="high",a=this.w.compact&&!r||this.w.quality==="low";for(let o of this.levels){let{index:c,cell:l,count:u,steps:d,min:h,near:g,far:x,thickness:w,bands:f,g:m,o:b}=o;o.dew&&(o.dew.node.visible=!1);let M=a?.76:1,v=x*M,S=c===3?2:Math.ceil(v/l),_=Math.floor(t.x/l),p=Math.floor(t.z/l),y=m.attributes.patchOrigin,T=0;o.ring.value.set(h*M,g*M,v,w*(a?1.4:1));let E=this.bounds;if(t.y<v)for(let I=-S;I<=S;I++)for(let D=-S;D<=S;D++){let P=(_+I)*l,U=(p+D)*l;if(P>41||P+l<-41||U>60.5||U+l<-60.5)continue;let V=Math.hypot(P+l*.5-t.x,U+l*.5-t.z,t.y);if(V>v+l*.72||V<h*.74*M-l*.72)continue;let X=t.y<.49&&V<(a?.265:r?.532:.433);c===3&&!X||c===0&&X||c===4&&a||(E.min.set(P-.02,-.001,U-.02),E.max.set(P+l+.02,.031,U+l+.02),!(c<3&&!s.intersectsBox(E)||a&&!s.intersectsBox(E))&&y.setXY(T++,P,U))}if(m.instanceCount=T,b.visible=T>0,T){y.clearUpdateRanges(),y.addUpdateRange(0,T*2),y.needsUpdate=!0;let D=Math.floor(u*(r?1:a?.37:.75));if(m.setDrawRange(0,D*d*6*f),this.lastCount+=T*D,(c===0||c===3)&&this.w.uniforms.damp.value>.01&&t.y<.93){o.dew||(o.dew=Ud(o,this.w.scene));let{edge:P,node:U}=o.dew,V=P.findIndex(X=>X>=D);U.geometry.setDrawRange(0,6*(V<0?P.length:V)),U.geometry.instanceCount=T,U.visible=!0}}}this.shadows.update(t,r,!a&&this.levels[3].o.visible)}};ye();var Ks={radiusM:.0955,emitterM:.105,vertical:24.6,velocity:20.47,drag:.288,baseM:.021,heads:[[-34.65,-53,45,78,1,.252],[-34.65,-31.8,0,169,2,.734],[-34.65,-10.6,0,169,3,.334],[-34.65,10.6,0,169,0,.052],[-34.65,31.8,0,169,1,.888],[-34.65,53,-45,78,2,.842],[34.65,-53,135,78,0,.914],[34.65,-31.8,180,169,1,.104],[34.65,-10.6,180,169,2,.412],[34.65,10.6,180,169,3,.838],[34.65,31.8,180,169,0,.382],[34.65,53,225,78,1,.044],[-11.55,-53.14,90,143,3,.824],[11.55,-53.14,90,143,1,.722],[-11.55,53.14,-90,143,2,.738],[11.55,53.14,-90,143,0,.872],[-11.54,-31.8,-36,360,3,.124],[-11.54,-10.6,-36,360,0,.505],[-11.54,10.6,-36,360,1,.982],[-11.54,31.8,-36,360,0,.588],[11.54,-31.8,155,360,3,.312],[11.54,-10.6,155,360,2,.154],[11.54,10.6,155,360,1,.114],[11.54,31.8,155,360,0,.192]]};ye();var Fd=`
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
}`;var xh=Math.PI/180,hy=n=>n-Math.floor(n),uy=Ks.heads.map(([n,e,t,i,s,r],a)=>({p:new H(n,0,-e),a:t*xh,arc:i*xh,index:s,phase:r,rate:1/(25+a%7*2.2),id:a})),fy=(n,e)=>{let t=n.phase+n.rate*e;return n.arc>5.99?n.a+Math.PI*2*t:n.a+.5*n.arc*(1-4*Math.abs(hy(t)-.5))},gl=new qt,dy=n=>()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,vl=class{constructor(e){this.world=e,this.nodes=[],this.zone=0,this.mode="dry",this.uniforms=e.uniforms,this.seconds=0,this.last=0,this.count=0,this.paused=matchMedia("(prefers-reduced-motion: reduce)").matches,this.meshes=e.data.geos.filter(t=>t.group.startsWith("Rotor \u2022")),this.samples=[],this.drawing=new Xe,this.sprayParams={...e.uniforms,flow:he(1),seconds:he(0),pointScale:he(1),screenSize:he(this.drawing),hydraulics:he(new nt(Ks.velocity,Ks.vertical*xh,Ks.drag,Ks.emitterM))}}get running(){return this.mode==="spray"&&!this.paused}set(e,t=this.zone,i=this.seconds){this.mode=["damp","spray"].includes(e)?e:"dry",this.uniforms.sprinkling.value=+(this.mode==="spray"),this.zone=Math.min(3,Math.max(0,Math.round(t)||0)),this.seconds=i,this.last=0,this.uniforms.damp.value=this.mode==="dry"?0:this.mode==="spray"?.77:1,this.mode==="spray"&&(this.nodes.length||this.create(),this.selection=uy.filter(s=>s.index===this.zone),this.uniforms.emitters.value.forEach((s,r)=>{let a=this.selection[r]?.p;s.set(a?a.x:300,a?a.z:300)}),this.level=""),this.update()}advance(e){this.running&&this.last&&(this.seconds+=Math.min(.154,Math.max(0,(e-this.last)*.001))),this.last=e}create(){let e=this.world,t=this.meshes.map(({group:a,material:o,geometry:c})=>{let l=a.endsWith("head");c.deleteAttribute("irradiance"),c.deleteAttribute("spotsLight"),c.setAttribute("spotsLight",new At(new Uint8Array(96).map((g,x)=>x%4===0?204:x%4===1?109:0),4,!0));let u=e.paint(o),d=new Qe({name:"Rotors \u2022 "+o,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,side:rt,defines:{ROTOR:1},uniforms:u.uniforms});d.defaultAttributeValues=u.defaultAttributeValues;let h=new Si(c,d,24);return h.frustumCulled=!1,h.name=a+" / "+o,h.userData.key=l?"head":"body",h.userData.skipShadow=!0,h.instanceMatrix.setUsage(ci),h}),i=new Qe({name:"Droplets \u2022 drag and wind",uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,side:rt,forceSinglePass:!0,vertexShader:Fd,fragmentShader:Od}),s=new ft(new di,i);s.name="Irrigation \u2022 moving jets",s.frustumCulled=!1,s.renderOrder=149,s.userData.skipShadow=!0;let r=new ft(new di,new Qe({uniforms:this.sprayParams,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:kd,fragmentShader:Bd,side:rt,forceSinglePass:!0}));r.name="Irrigation \u2022 orifices",r.frustumCulled=!1,r.renderOrder=148,r.userData.skipShadow=!0,this.core=r,this.mist=s,this.nodes=[...t,s,r];for(let a of this.nodes)a.visible=!1,e.scene.add(a)}buildSpray(e){this.level=e;let t=e==="high"?13440:e==="low"?3192:7350,{selection:i}=this,s=new di,r={origin:[3],sweep:[4],dice:[4],grain:[4]},a=t*i.length;for(let g in r)r[g].push(new Float32Array(a*r[g][0]));let o=0;for(let g of i){let x=dy(15808+g.id*2713);for(let w=0;w<t;w++){let[f,m,b]=g.p.toArray();r.origin[1].set([f,m,b],3*o),r.sweep[1].set([g.a,g.arc,g.phase,g.rate],4*o);for(let M=0;M<4;M++)r.dice[1][o*4+M]=x(),r.grain[1][o*4+M]=x();o++}}s.setAttribute("position",new wt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);for(let[g,[x,w]]of Object.entries(r))s.setAttribute(g,new At(w,x));s.instanceCount=a;let c=new di,l=[],u=[],d=e==="low"?22:57,h=e==="low"?8:15;for(let g=0;g<=1;g++)for(let x=0;x<=d;x++)for(let w=0;w<=h;w++){let f=l.length/3,m=f+h+1;l.push(x/d,w/h,g),x<d&&w<h&&u.push(f,m,m+1,f,m+1,f+1)}c.setAttribute("position",new wt(l,3)),c.setIndex(u),c.setAttribute("origin",new At(new Float32Array(i.flatMap(g=>g.p.toArray())),3)),c.setAttribute("sweep",new At(new Float32Array(i.flatMap(g=>[g.a,g.arc,g.phase,g.rate])),4)),c.instanceCount=i.length,this.core.geometry.dispose(),this.core.geometry=c,this.mist.geometry.dispose(),this.mist.geometry=s,this.sprayParams.pointScale.value=Math.pow(8032/t,.71),this.count=a}update(){if(!this.nodes.length)return;let e=this.world,t=e.camera.position;if(!(this.mode==="spray"&&Math.abs(t.x)<173&&Math.abs(t.z)<206&&t.y<186)){this.nodes.forEach(r=>r.visible=!1);return}this.mist.visible=this.core.visible=!0;let s=e.quality==="high"?"high":e.compact||e.quality==="low"?"low":"auto";s!==this.level&&this.buildSpray(s),this.sprayParams.seconds.value=this.seconds,e.renderer.getDrawingBufferSize(this.drawing);for(let r of this.nodes){if(r===this.mist||r===this.core)continue;let a=0;for(let o of this.selection)o.p.distanceToSquared(t)>9025||(gl.position.copy(o.p),gl.rotation.y=r.userData.key==="head"?fy(o,this.seconds):0,gl.updateMatrix(),r.setMatrixAt(a++,gl.matrix));r.count=a,r.visible=a>0,r.instanceMatrix.needsUpdate=!0}}encode(e){this.mode!=="dry"&&(e.set("water",this.mode),this.mode==="spray"&&(e.set("zone",this.zone),e.set("spray",this.seconds.toFixed(3)),this.paused&&e.set("freeze","1")))}restore(e){this.paused=e.get("freeze")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches,this.set(e.get("water"),+e.get("zone"),Math.min(86400,Math.max(0,+e.get("spray")||0)))}};ye();var xl=class{constructor(e){this.w=e;let t=new qt;this.units=e.data.cabinets.map(([[s,r,a],o,c,l,u,d,h])=>(t.position.set(s,a,-r),t.rotation.y=o,t.scale.set(c,1,1),t.updateMatrix(),{p:new H(s,a+.451,-r),m:t.matrix.clone(),bank:l,group:u,door:d,id:h})),this.nodes=[];let i=new Map;this.last=new H(5e3,5e3,5e3),this.batch={frame:[],drivers:[],hinge:[],lattice:[]};for(let{geometry:s,material:r,group:a}of e.data.geos){if(!a.startsWith("Cabinet \u2022"))continue;s.deleteAttribute("irradiance"),s.deleteAttribute("spotsLight");let o=a.split(" \u2022 ")[1];if(!i.has(r)){let l=e.paint(r),u=new Qe({side:rt,uniforms:l.uniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,defines:{CABINET:1}});u.defaultAttributeValues=l.defaultAttributeValues,i.set(r,u)}let c=new Si(s,i.get(r),this.units.length);c.name=a+" / "+r,c.userData.group=a,c.userData.style=r,c.userData.event=!0,c.visible=!1,c.frustumCulled=!1,c.count=0,c.instanceMatrix.setUsage(ci),this.nodes.push({o:c,type:o}),e.scene.add(c)}}draw(e){let t=this.w,i=e.position,s=[t.boards.domestic,t.boards.match,t.quality,Math.round(e.fov*1.5)].join("/");if(s===this.key&&i.distanceToSquared(this.last)<.064)return;this.key=s,this.last.copy(i);let a=(t.quality==="high"?1.32:t.quality==="low"||t.compact?.68:1)*Ai.clamp(.42/Math.tan(e.fov*Math.PI/360),.89,2.9),o=Math.max(2.1,3.86*a),c=13.3*a,l=this.batch;for(let u of Object.values(l))u.length=0;for(let u of this.units){if(u.group.startsWith("UEFA")&&!t.boards.match&&!t.boards.domestic||t.boards.domestic&&(u.bank===2||u.group==="UEFA \u2022 NW access"||u.group==="Sideline \u2022 NW returns"))continue;let d=i.distanceToSquared(u.p);d<c*c&&(l.frame.push(u),u.door?l.hinge.push(u):l.drivers.push(u)),d<o*o&&l.lattice.push(u)}for(let{o:u,type:d}of this.nodes){let h=l[d];if(u.count=h.length,u.visible=u.count>0,!!u.count){for(let g=0;g<h.length;g++)u.setMatrixAt(g,h[g].m);u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,u.count*16),u.instanceMatrix.needsUpdate=!0}}}};ye();var zd={"manchester.jpg":1536,"breaks-log.jpg":1728,"sky-log.jpg":2048,"gold-log.jpg":2048,"overcast-log.jpg":1280,"pitch.jpg":2048,"perimeter.png":2736,"atlas.png":2560,"frontage.png":2048,"pennant.png":1024,"stairs.png":2040,"touchline.png":1536,"foliage.webp":1024,"premier.png":2048,"fixture.png":1024,"apron.png":1536,"europe.png":2048,"match.jpg":1080,"fieldlight.png":1456};var _h={coventryMap:"coventry.png",premierMap:"premier.png",fixtureMap:"fixture.png",apronMap:"apron.png",euroMap:"europe.png",matchMap:"match.jpg",oak:"oak.jpg",touchlineMap:"touchline.png",frontageMap:"frontage.png",hide:"hide.jpg",flagCloth:"pennant.png",stairMap:"stairs.png",leafMap:"foliage.webp",woodland:"woodland.jpg",photometry:"flood.png",fieldLight:"fieldlight.png",panelMap:"perimeter.png",skyDay:"sky-log.jpg",skyGold:"gold-log.jpg",skyCloud:"overcast-log.jpg",skyBreaks:"breaks-log.jpg",signMap:"atlas.png",micro:"fibres.jpg",pitchMap:"pitch.jpg",stone:"stone.jpg",stoneN:"stoneN.jpg",wall:"wall.jpg",wallN:"wallN.jpg",steel:"steel.jpg",steelN:"steelN.jpg",paving:"paving.jpg",brick:"brick.jpg",turf:"turf.jpg",turfN:"turfN.jpg",terrain:"manchester.jpg"},my=new Set(["turf","turfN","hide","oak","stone","stoneN","steel","steelN","wall","wallN"]),bh=()=>matchMedia("(max-width: 720px), (pointer:coarse)").matches;function yh(n,e,t){let i=_h[n],s=t&&my.has(n)?"hd/"+i:e&&!t&&Object.hasOwn(zd,i)?"s-"+i:i;return Qi&&!Qi[s]?i:s}function Vd(n,e,t){let i=!["fixtureMap","coventryMap","apronMap","matchMap","touchlineMap","frontageMap","signMap","pitchMap","flagCloth"].includes(n);return td(e,i,Math.min(t,["signMap","pitchMap"].includes(n)?16:12))}async function yl(n,e=16,t=bh()){let i=0,s={},r=["fieldLight","pitchMap","signMap","panelMap","skyDay","turf","leafMap","terrain"],a=[...new Set([...r,...Object.keys(_h)])];return await Promise.all(a.map(async o=>{s[o]=await Vd(o,yh(o,t,!1),e),n(++i/a.length)})),s}async function Gd(n,e){let t=++n.materialPass,i=n.renderer.capabilities.getMaxAnisotropy(),s=Object.keys(_h).filter(a=>(a==="fieldLight"?n.solar.src:n.maps[a].value).name!==yh(a,n.compact,e));n.enhanced=!1,n.enhancing=e;async function r(){for(;s.length&&t===n.materialPass;){let a=s.shift(),o=await Vd(a,yh(a,n.compact,e),i);if(t!==n.materialPass){o.dispose();return}let c=a==="fieldLight"?n.solar.src:n.maps[a].value;a==="fieldLight"&&(n.solar.src=o,n.solar.kernel.uniforms.source.value=o,n.solar.last=null),(a!=="fieldLight"||!n.solar.last)&&(n.maps[a].value=o),c.dispose();let l=n.boards;n.uniforms.activeStencil.value===c&&(n.uniforms.activeStencil.value=o),l.panel.value===c&&(l.panel.value=o),l.steps.value===c&&(l.steps.value=o)}}try{await Promise.all(Array.from({length:n.compact?2:3},r)),t===n.materialPass&&(n.enhanced=e,n.wall.key="",n.local.invalidate(),n.solar.update(!1))}finally{t===n.materialPass&&(n.enhancing=!1,n.draw())}}var gy=/^Roof|Tension ring|Standing seams|Service gantries|Masts and forestays/,vy=/Ramp|Helical ramps|Cladding|Gatehouse|South identity|Medlock|City Square|Outside|Tree|Neighbourhood|Tram|Piazza|Campus|Trucks/,xy=/Lower terracing|Club tier|extension|risers|Undercroft|Corner screens|Press booths/,JM=new qt,yy=[[53,139,222],[255,255,252],[29,53,78],[42,129,198]];var $M=Math.PI*2;function _y(n){let e=new Float32Array(n.chairs*16),t=new Float32Array(n.chairs*3);for(let i of n.locations){let s=i.index,r=s*16,a=Math.cos(i.a),o=Math.sin(i.a);e[r]=a,e[r+2]=-o,e[r+5]=1,e[r+8]=o,e[r+10]=a,e[r+12]=i.x,e[r+13]=i.y,e[r+14]=i.z,e[r+15]=1;let c=(1+.046*Math.sin(s*43.54)+.017*Math.sin(s*5412.73)+.031*Math.cos(i.id*2.181))/255,l=yy[i.flags&3];for(let u=0;u<3;u++)t[s*3+u]=l[u]*c}return{mat:e,colors:t}}var wh=class{constructor(e){this.world=e,this.nodes=[],this.last=new H(500,500,500);let t=e.data;this.cache=_y(t),this.populations=[[],[],[],[],[],[],[]],this.heading=new H(0,0,1),this.focus=0,this.width=0,this.cutDetail=new Uint8Array(t.chairs),this.scores=new Float32Array(t.chairs),this.candidates=[],this.unfold=new Map,this.chosen=-1,this.needsPose=!1,this.hinge=new Je,this.turn=new Je,this.anchor=new Je;for(let{group:i,material:s,geometry:r}of t.geos)if(i.startsWith("Seat_L")){let a=+i.slice(-1),o=i.includes("Sky"),c=i.includes("Club")||o,l=c?1640:[4100,27e3,t.chairs][a],u=new Si(r,e.paint(s),l);if(u.frustumCulled=!1,u.count=0,u.instanceMatrix.setUsage(ci),t.instanceLight&&u.geometry.setAttribute("irradiance",new At(new Uint8Array(l*4),4,!0).setUsage(ci)),t.instanceLights&&u.geometry.setAttribute("spotsLight",new At(new Uint8Array(l*4),4,!0).setUsage(ci)),s==="shell"&&t.backLight&&u.geometry.setAttribute("reverseLight",new At(new Uint8Array(l*4),4,!0).setUsage(ci)),s==="shell"&&(u.instanceColor=new At(new Float32Array(l*3),3).setUsage(ci)),s==="number"){let d=r.attributes.uv,h=t.print.s18;for(let g=0;g<d.count;g++)d.setXY(g,(d.getX(g)-h[0])/h[2]>.5?1:0,(d.getY(g)-(1-h[1]-h[3]))/h[3]>.5?1:0);u.geometry.setAttribute("labelRect",new At(new Float32Array(l*4),4))}u.userData.pan=i.includes("Pan"),u.userData.club=c,u.userData.skySeat=o,u.userData.lvl=a,u.userData.skipShadow=!0,u.name=i+" "+s,e.scene.add(u),this.nodes.push(u)}}pose(e=-1,t=.016,i=!1){let s=this.chosen;this.chosen=e,e>=0&&!this.unfold.has(e)&&this.unfold.set(e,0),this.needsPose=!1;for(let[r,a]of this.unfold){let o=e===r?i?1:Math.min(1,a+t*1.89):i?0:Math.max(0,a-t*2.27);this.needsPose||(this.needsPose=o>0&&o<1),(a!==o||s!==e)&&this.applyOne(r,o),!o&&e!==r?this.unfold.delete(r):this.unfold.set(r,o)}}applyOne(e,t){let i=this.turn.makeRotationX(1.415*(t*t*(3-2*t)));this.hinge.makeTranslation(0,.359,0).multiply(i),this.hinge.multiply(this.anchor.makeTranslation(0,-.359,0)),this.anchor.fromArray(this.cache.mat,e*16).multiply(this.hinge);for(let s of this.nodes){if(!s.userData.pan||!s.count||!s.lookup)continue;let r=s.lookup.indexOf(e);r<0||(s.setMatrixAt(r,this.anchor),s.instanceMatrix.addUpdateRange(r*16,16),s.instanceMatrix.needsUpdate=!0)}}setView(e,t=!1){let{data:i,compact:s,quality:r,camera:a,renderer:o}=this.world,c=r==="high",l=r==="low"||s&&!c,u=o.domElement,d=u.width,h=u.height,g=a.projectionMatrix.elements[5],x=.5*h*g,w=a.matrixWorld.elements,f=-w[8],m=-w[9],b=-w[10],M=this.heading,v=g>3.35,S=M.x*f+M.y*m+M.z*b,_=this.last.distanceToSquared(e);if(!t&&d===this.width&&_<(v?.126:.619)&&Math.abs(x-this.focus)<.057*x&&S>1-Math.min(.046,(v?.0036:.029)/(g*g)))return;this.last.copy(e),this.heading.set(f,m,b),this.focus=x,this.width=d;let p=this.populations;p.forEach(Y=>Y.length=0);let y=Math.min(184,Math.max(c?11.5:l?4.3:7.2,x/(c?66:l?148:95)*(1+Math.min(.72,Math.max(0,g-4)*.061)))),T=Math.min(265,Math.max(c?62:l?18:36,x/(c?13.7:l?38.7:21.7))),E=1.36/g,I=E*a.aspect,D=this.candidates,P=this.scores,U=this.cutDetail;D.length=0;for(let Y of i.locations){let O=Y.index,j=Y.flags&3;if(Y.flags&8)continue;let re=Y.x-e.x,ge=Y.y+.57-e.y,De=Y.z-e.z,ee=re*re+ge*ge+De*De,B=f*re+m*ge+b*De,q=Math.abs(w[0]*re+w[1]*ge+w[2]*De),z=Math.abs(w[4]*re+w[5]*ge+w[6]*De),k=B>-.75&&q<B*I+1.14&&z<B*E+1.18,K=k||ee<13.21||this.chosen===O,oe=k?Math.max(.46,B*.62+Math.sqrt(ee)*.38):Math.sqrt(ee),ae=(j>1?1.38:1)*y*(U[O]===2?1.135:1);if(K&&(oe<ae||this.chosen===O)){let me=Math.max(.1,B/g),Le=me*a.aspect,Fe=Math.max(0,q-Le-.26,z-me-.376),Re=Math.max(q/(.32+Le),z/(.35+me)),et=v?Math.min(1.68,.96+Re*.12)+Math.min(1.8,Fe*.96):1;P[O]=this.chosen===O?-1:oe*et+(Fe>0&&v?192:0)+(k?0:23),D.push(O)}else p[1].length<26988&&(ee<395||k&&oe<T*(U[O]===1?1.134:1))?(p[j>1?3+j:1].push(O),U[O]=1):(p[2].push(O),U[O]=0)}let V=c?1184:l?v?309:226:v?684:427;D.length>V&&D.sort((Y,O)=>P[Y]-P[O]);for(let Y=0;Y<D.length;Y++){let O=D[Y],j=i.locations[O].flags&3;Y<V?(p[j>1?1+j:0].push(O),U[O]=2):p[1].length<26988?(p[j>1?3+j:1].push(O),U[O]=1):(p[2].push(O),U[O]=0)}let{mat:X,colors:W}=this.cache;for(let Y of this.nodes){let O=p[Y.userData.club?(Y.userData.skySeat?4:3)+2*Y.userData.lvl:Y.userData.lvl],j=O.length;if(Y.lookup=O,Y.count=j,Y.visible=j>0,!j)continue;let re=Y.geometry.getAttribute("irradiance"),ge=Y.geometry.getAttribute("reverseLight"),De=Y.geometry.getAttribute("spotsLight"),ee=Y.instanceMatrix.array,B=Y.instanceColor?.array,q=Y.geometry.getAttribute("labelRect");for(let z=0;z<j;z++){let k=O[z],K=k*16;for(let oe=0;oe<16;oe++)ee[z*16+oe]=X[K+oe];if(re){let oe=i.instanceLight;re.array[z*4]=oe[k*4],re.array[z*4+1]=oe[k*4+1],re.array[z*4+2]=oe[k*4+2],re.array[z*4+3]=oe[k*4+3]}if(ge){let oe=i.backLight;for(let ae=0;ae<4;ae++)ge.array[4*z+ae]=oe[4*k+ae]}if(De){let oe=i.instanceLights;for(let ae=0;ae<4;ae++)De.array[4*z+ae]=oe[4*k+ae]}if(B&&(B[z*3]=W[k*3],B[z*3+1]=W[k*3+1],B[z*3+2]=W[k*3+2]),q){let[oe,ae,me,Le]=i.print["s"+i.locations[k].no];q.setXYZW(z,oe,1-ae-Le,me,Le)}}for(let z of[Y.instanceMatrix,Y.instanceColor,q,re,ge,De])z&&(z.clearUpdateRanges(),z.addUpdateRange(0,j*z.itemSize),z.needsUpdate=!0)}for(let[Y,O]of this.unfold)this.applyOne(Y,O)}};async function Hd(n,e,t,i){let s=bh(),r=new Ho({canvas:n,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.setClearColor(8106973);let a=r.capabilities.getMaxAnisotropy(),o={};i??(i=await yl(f=>t(.65+.24*f),a,s));for(let[f,m]of Object.entries(i))m.anisotropy=Math.min(a,m.anisotropy),o[f]=he(m);let c=new ri,l=new Yt(56,1,.044,1800),u=new fi(-180,180,184,-184,4,622),d={...o,...Td(),clarity:he(0),hdr:he(0),exposure:he(0),historical:he(0),activeStencil:he(o.touchlineMap.value),damp:he(0),sprinkling:he(0),emitters:he(Array.from({length:8},()=>new Xe(300,300))),boardLight:he(new H),hasFlood:he(+!!e.flood),dawn:he(0),diffuseSky:he(0),breaks:he(0),skyClock:he(0),dusk:he(0),night:he(0),sun:he(new H(-.58,1,.23).normalize()),clockTime:he(0),shadeColor:he(new H(1,1,1)),closedRoof:he(1),detailLevel:he(1),depthSun:he(null),sunMatrix:he(new Je),sunSize:he(2048)},h={materialPass:0,enhancing:!1,enhanced:!1,renderer:r,scene:c,camera:l,canvas:n,data:e,maps:o,uniforms:d,compact:s,quality:"auto",timeOfDay:"day",paint:Md(d,o),masts:[],ext:[],static:[],nav:[],lights:[],roof:!0,autoCap:s?1.28:1.7,rendered:0};c.add(Sd(d)),h.boards=new cl(h),h.perimeterLight=new il(h,vh),h.movingSky=!matchMedia("(prefers-reduced-motion: reduce)").matches,h.skyLast=0,h.solar=new al(h),h.observation=null,h.scrubbing=!1,h.wall=new ol(h),h.nets=[],h.grass=new ml(h),h.water=new vl(h),h.lens=new fl(h);for(let{group:f,material:m,geometry:b}of e.geos){if(m==="paint"||f.startsWith("Cabinet \u2022")||f.startsWith("Seat_L")||f.startsWith("Tree_L")||f.startsWith("Rotor \u2022"))continue;let M=new ft(b,f==="Medlock \u2022 terminal LED"&&m==="led"?h.boards.medlock():m==="score"?h.wall.material:gh.includes(m)?h.boards.material(m):h.paint(m));if(M.name=f+" / "+m,M.userData.group=f,M.userData.style=m,M.renderOrder=m==="glass"?2:m==="poly"?4:0,gy.test(f)&&h.masts.push(M),vy.test(f)&&h.ext.push(M),xy.test(f)&&["base","concrete"].includes(m)&&h.nav.push(M),M.userData.skipShadow=["glass","poly","net","warm","lamp","beacon","sign","led","score","strip","paint","grass","poster","graphic","domprint","terrain"].includes(m),c.add(M),h.static.push(M),f.startsWith("UEFA \u2022")||f.startsWith("Club \u2022")||f.startsWith("Sideline \u2022")){let v=f.startsWith("UEFA \u2022"),S=f==="UEFA \u2022 centre panels"||f==="UEFA \u2022 corner return"||!v&&f!=="Club \u2022 centre fascia"&&!f.startsWith("Sideline \u2022");M.userData.event=!0,M.visible=!v,h.boards.panels.push([M,v,S])}if((f.startsWith("September \u2022")||f.startsWith("Warm up \u2022"))&&(M.userData.event=!0,M.visible=!1,h.boards.props.push([M,f.startsWith("Warm up \u2022")])),f.startsWith("Net \u2022 ")){let v=M.clone();v.rotation.y=Math.PI,c.add(v),h.static.push(v),h.nets.push({obj:M,twin:v,detail:f.endsWith("match")})}}h.cases=new xl(h),h.woodland=new dl(h),h.local=new ll(h),h.seating=new wh(h),h.seating.setView(e.spots.home.eye,!0);let g=new Ti({side:rt});g.colorWrite=!1;let x=new Je,w;return h.formShadows=function(){h.local.invalidate();let f=h.quality,m=h.scrubbing?Math.min(2048,s?1024:2048):f==="low"?1536:s&&f!=="high"?2048:f==="high"?Math.min(r.capabilities.maxTextureSize,6144):4096;(!w||w.width!==m)&&(w&&(w.depthTexture.dispose(),w.dispose()),w=new _t(m,m,{minFilter:$e,magFilter:$e,depthBuffer:!0}),w.depthTexture=new Bt(m,m,It),w.depthTexture.minFilter=$e,w.depthTexture.magFilter=$e),u.position.copy(d.sun.value).multiplyScalar(313),u.position.y+=8,u.lookAt(0,8,0),u.updateMatrixWorld(!0),d.sunMatrix.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),d.sunSize.value=m,c.overrideMaterial=g;let b=c.children.map(M=>M.visible);for(let M of c.children)M.visible=!!M.userData.group&&(!M.userData.event||M.visible)&&!M.userData.skipShadow&&(!h.masts.includes(M)||h.roof);r.setRenderTarget(w),r.clear(),r.render(c,u),h.woodland.drawShadows(u),c.children.forEach((M,v)=>M.visible=b[v]),r.setRenderTarget(null),c.overrideMaterial=null,d.depthSun.value=w.depthTexture,h.solar.update(h.scrubbing)},h.setObservation=function(f,m,b=!1){let M=Zr(f,m);return h.observation=M,h.scrubbing=b,h.timeOfDay="solar",d.sun.value.fromArray(M.sun),d.dusk.value=M.dusk,d.dawn.value=M.dawn,d.night.value=M.night,d.diffuseSky.value=0,d.breaks.value=0,h.skyLast=0,h.formShadows(),M},h.setTime=function(f){h.solar.last&&h.solar.reset(),h.observation=null,h.scrubbing=!1,h.timeOfDay=f,h.local.invalidate(),d.dawn.value=+(f==="dawn"),d.night.value=+(f==="night"),d.dusk.value=+(f==="gold"||f==="dawn"),d.diffuseSky.value=f==="breaks"?.723:+(f==="cloud"),d.breaks.value=+(f==="breaks"),h.skyLast=0,d.sun.value.set(...f==="breaks"?Zr("2026-09-20",705).sun:f==="gold"?[-.992,.532,-.135]:f==="dawn"?[.91,.49,-.36]:[-.864,.937,.344]).normalize(),(f!=="night"||!w)&&h.formShadows()},h.setRoof=function(f){h.roof=f,d.closedRoof.value=+f,h.masts.forEach(m=>m.visible=f),h.formShadows()},h.size=function(){let f=n.clientWidth,m=n.clientHeight,b={auto:h.autoCap,high:Math.min(2.35,Math.max(1.55,devicePixelRatio)),low:.89}[h.quality],M=Math.max(.65,Math.min(b,Math.sqrt((h.quality==="high"?95e5:h.compact?195e4:46e5)/(f*m))));l.aspect=f/m,l.updateProjectionMatrix(),r.setPixelRatio(M),r.setSize(f,m,!1)},h.draw=function(){let f=l.userData.newsLens&&h.lens.active&&h.quality!=="low"&&(!h.compact||h.quality==="high"),m=f?(1+l.aspect**2)*Math.tan(l.fov*Math.PI/360)**2:0,b=f?Math.min(l.userData.newsLens,.056/Math.max(.01,m)):0,M=1;if(b>0)for(let I=0;I<5;I++)M=1-b*m/(M*M);l.userData.radial=b,l.zoom!==M&&(l.zoom=M,l.updateProjectionMatrix());let v=l.position;d.clarity.value=(1-d.diffuseSky.value)*(1-d.dusk.value)*(1-d.night.value)*(h.boards.coventry?1:h.observation?.61:.39);let _=v.y<.24&&v.y>.064&&l.fov<47&&l.matrixWorld.elements[9]<-.04?.172:v.y<.24?.019:Math.abs(v.x)<33&&Math.abs(v.z)<50||v.y>15&&l.fov<44?.325:v.y>81?.53:.129;l.near!==_&&(l.near=_,l.updateProjectionMatrix());let p=v.y<32&&Math.abs(v.x)<75&&Math.abs(v.z)<100;h.ext.forEach(I=>I.visible=!p||I.userData.group==="Cladding");let y=Math.tan(l.fov*Math.PI/360),T=h.quality==="high"?18:s?8.4:12.5,E=I=>Math.hypot(Math.max(0,Math.abs(v.x)-3.75),v.y-1.26,v.z-I)*y<T;for(let{obj:I,twin:D,detail:P}of h.nets)I.visible=P===E(53.69),D.visible=P===E(-53.69);h.woodland.setView(v,!p),l.updateMatrixWorld(),h.cases.draw(l),h.seating.setView(v),h.perimeterLight.update(),h.grass.update(l),h.water.update(),h.local.update(v),h.wall.update(),h.lens.draw(),h.rendered++},h.setQuality=async function(f){h.quality=f,h.size(),h.formShadows(),h.seating.setView(l.position,!0),h.draw(),(f==="high"&&!h.enhanced||f!=="high"&&(h.enhanced||h.enhancing))&&await Gd(h,f==="high")},h.size(),h.setTime("day"),t(.94),h}ye();function by(n,e=!1,t=!1){let i=["#6ea5c7","#6090b5","#49759a","#5481a8","#507ba2"],s=([u,d])=>[u,-d];function r([u,d]){return[u.toFixed(2),d.toFixed(2)].join(",")}function a(u,d){return u.map(h=>h*d)}let o="";for(let u of this.blocks){let d=u.edge.map(s),h=u.layer===0?[.83,.83]:u.layer===1?[.972,.954]:u.layer===2?[.997,1.007]:[1.023,1.085],g=d.map((w,f)=>a(w,h[+(f>=2)])),x=n===u.id;if(o+='<polygon data-block="'+u.id+'" points="'+g.map(r).join(" ")+'" fill="'+(x?"#ffda76":e?"#e0f1fb":i[u.layer])+'" stroke="'+(e?"#30455b":"#0c253b")+'" stroke-width="'+(e?1.7:1.13)+'"><title>'+Wr[u.zone]+" \xB7 "+Ln(u.id)+" \u533A</title></polygon>",!e){let[w,f]=g.reduce(([b,M],v)=>[b+v[0]*.25,M+v[1]*.25],[0,0]);if(u.layer===1&&u.zone%2===1)continue;let m=+u.layer==1?4.02:4.65;o+='<text x="'+w+'" y="'+(f+m*.345)+'" fill="'+(x?"#122438":"#0a2034")+'" text-anchor="middle" font-size="'+m+'" font-weight="700">'+Ln(u.id)+"</text>"}}let c="";if(n&&this.parts.has(n)){let u=this.parts.get(n).edge.map(s),[d,h]=u.reduce(([g,x],w)=>[g+w[0]*.25,x+w[1]*.25],[0,0]);e&&(c='<circle r="13" cx="'+d+'" cy="'+h+'" fill="#ffdc6c" stroke="#07182f" stroke-width="4"/>')}let l=e?'transform="rotate(90)"':"";return'<svg role="img" aria-label="\u4E3B\u573A\u5206\u533A\u5E73\u9762\u56FE" viewBox="'+(e?"-140 -105 280 210":"-136 -146 272 292")+'" xmlns="http://www.w3.org/2000/svg" style="font-family:Num,sans-serif"><g '+l+">"+o+'<rect x="-31" y="-47" width="62" height="94" rx="2" fill="#51826b" stroke="#e1efe9" stroke-width="1.5"/><g fill="none" stroke="#e1efe9" stroke-width="1.16"><path d="M-31 0H31M-18 -47V-32H18V-47M-18 47V32H18V47M-7 -47V-42H7V-47M-7 47V42H7V47"/><circle r="8.4"/></g>'+c+"</g>"+(e?"":'<g font-size="8" fill="#d8ecfc" font-family="system-ui,sans-serif" text-anchor="middle"><text y="-135">\u74DC\u8FEA\u5965\u62C9\u770B\u53F0 \xB7 \u5317</text><text y="141">\u5357\u770B\u53F0</text><text transform="translate(-117 0) rotate(-90)">\u79D1\u6797\xB7\u8D1D\u5C14\u770B\u53F0 \xB7 \u897F</text><text transform="translate(117 0) rotate(90)">\u4E1C\u770B\u53F0</text></g>')+"</svg>"}function Mh(n){return by.bind(n)}var bl=n=>n.flags&8?"\u8F6E\u6905\u4F4D":n.flags&16?"\u966A\u540C\u5EA7":"\u5EA7",_l=(n,e,t)=>Math.max(e,Math.min(t,n));function wy(n,e){let t=[...n.rows.values()],i=t.flat(),s=i[Math.floor(i.length/2)].a,r=Math.cos(s),a=Math.sin(s),o=f=>(f.z*a-f.x*r)/.509,c=i.map(o),l=Math.min(...c),d=Math.max(...c)-l+5,h=t.length+4,g=1/Math.max(1,Math.round(t.length/10)),x=f=>o(f)-l+2.5,w="";for(let f=0;f<t.length;f++){let m=t[f],b=3+f,M=m[0].row;(Number.isInteger(f*g)||e.row===M)&&(w+='<text x="1.1" y="'+(b+.3)+'" text-anchor="middle" fill="'+(e.row===M?"#ffd970":"#a3c6db")+'" font-size="1">'+M+"</text>");for(let v of m){let S=x(v).toFixed(2),_=v===e,p=!!(v.flags&8);_&&(w+='<circle id="seatDot" fill="none" stroke="#ffe598" stroke-width=".14" cx="'+S+'" cy="'+b+'" r=".61"/>');let y=_?"#ffd35c":p?"#41efcb":v.flags&16?"#ffe3ac":(v.flags&3)==1?"#deeffe":"#7db7de";w+='<circle data-place="'+v.index+'" cx="'+S+'" cy="'+b+'" r="'+(p||_?.435:.372)+'" fill="'+y+'"><title>'+M+" \u6392 \xB7 "+v.no+" "+bl(v)+"</title></circle>"}}return'<svg viewBox="0 0 '+d+" "+h+'" role="img" aria-label="\u6309\u5B9E\u9645\u4F4D\u7F6E\u6392\u5217\u7684\u533A\u5185\u5EA7\u4F4D" style="font-family:Num,sans-serif"><text x="'+d/2+'" y="1.4" text-anchor="middle" fill="#cedfea" font-size="1.17" font-family="system-ui">\u2191\u3000\u7403 \u573A\u3000\u2191</text>'+w+"</svg>"}function My(n,e){let[t,i,s]=n.wheelchair,a=n.rows.get(t).filter(o=>o.flags&24).map(o=>'<button class="'+(e===o?"active":"")+'" data-bay="'+o.no+'" aria-pressed="'+(e===o)+'" aria-label="'+o.no+" \u53F7"+bl(o)+'">'+(o.flags&8?'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="4" r="2"/><path d="M9 7L10 13H17L20 20H22M10 10H15M6 10A6 6 0 1 0 15 16"/></svg>':"")+o.no+"</button>").join("");return'<div class="bayMap"><div class="bayHead"><span>\u8F6E\u6905\u4F4D\u4E0E\u76F8\u90BB\u966A\u540C\u5EA7</span><span>'+s+' \u7EC4</span></div><div class="bayGrid">'+a+'</div><div class="bayQuick"><span>\u5317\u770B\u53F0\u65B0\u589E\u5E73\u53F0</span>'+[233,240].map(o=>'<button data-bsection="'+o+'" class="'+(n.id===o?"active":"")+'">'+o+" \u533A</button>").join("")+"</div></div>"}function Sy(n,e,t){let i=e.querySelector("#mapPlan");if(!i)return;let s=i.querySelector("svg"),r=s.viewBox.baseVal,a={x:r.x,y:r.y,w:r.width,h:r.height},o=n.viewport||{x:r.x+r.width/2,y:r.y+r.height/2,z:1};n.viewport=o;function c(){let w=a.w/o.z,f=a.h/o.z;o.x=_l(o.x,a.x+w/2,a.x+a.w-w/2),o.y=_l(o.y,a.y+f/2,a.y+a.h-f/2),s.setAttribute("viewBox",[o.x-w/2,o.y-f/2,w,f].join(" ")),i.classList.toggle("zoomed",o.z>1)}c();let l=(w,f)=>new DOMPoint(w,f).matrixTransform(s.getScreenCTM().inverse()),u=(w,f=o)=>{let m=_l(o.z*w,1,n.mode===1?8:4.8),b=1-o.z/m;o.x+=(f.x-o.x)*b,o.y+=(f.y-o.y)*b,o.z=m,c()};i.querySelector('[data-zoom="1"]').onclick=()=>{let f=s.querySelector(n.mode===1?"#seatDot":'[data-block="'+n.id+'"]')?.getBBox();u(1.76,f&&o.z===1?{x:f.x+f.width/2,y:f.y+f.height/2}:o)},i.querySelector('[data-zoom="-1"]').onclick=()=>u(1/1.76),s.addEventListener("wheel",w=>{w.preventDefault(),u(Math.exp(_l(-w.deltaY*.003,-.53,.53)),l(w.clientX,w.clientY))},{passive:!1});let d,h=!1,g=new Map;function x(){let[w,f]=g.values();return{x:(w.x+f.x)/2,y:(w.y+f.y)/2,d:Math.max(1,Math.hypot(w.x-f.x,w.y-f.y))}}s.onpointerdown=w=>{w.button===0&&(s.setPointerCapture(w.pointerId),d={x:w.clientX,y:w.clientY,target:w.target},h=g.size>0,g.set(w.pointerId,d))},s.onpointermove=w=>{let f=g.get(w.pointerId);if(!f||!h&&Math.hypot(d.x-w.clientX,d.y-w.clientY)<4)return;h=!0;let m=g.size===2?x():f,b={x:w.clientX,y:w.clientY};g.set(w.pointerId,b);let M=g.size===2?x():b,v=l(m.x,m.y),S=l(M.x,M.y);M.d&&u(M.d/m.d,v),o.x+=v.x-S.x,o.y+=v.y-S.y,c()},s.onpointercancel=w=>{h=!0,g.delete(w.pointerId)},s.onpointerup=w=>{if(!g.delete(w.pointerId)||h||g.size)return;let f=d.target.closest("[data-block]");if(f){n.setBlock(+f.dataset.block),n.mode=1,t();return}if(n.mode===1){let m=l(w.clientX,w.clientY),b,M=.71;for(let v of s.querySelectorAll("[data-place]")){let S=(v.cx.baseVal.value-m.x)**2+(v.cy.baseVal.value-m.y)**2;S<M&&(b=v,M=S)}if(b){let v=n.data.locations[+b.dataset.place];n.row=v.row,n.place=v.no,t()}}}}var wl=class{constructor(e,t){this.data=e,this.show=Mh(e),this.onSelect=t,this.id=126,this.row=4,this.place=12,this.mode=0}setBlock(e){this.id=e,this.row=-1,this.place=-1,this.viewport=null}draw(e){e&&(this.id=e.id,this.row=e.row,this.place=e.no,this.viewport=null,this.mode===2&&!(e.flags&24)&&(this.mode=1));let t=this.mode===2;t&&!this.data.parts.get(this.id).wheelchair&&this.setBlock(233);let i=this.data.parts.get(this.id),s=t?[i.wheelchair[0]]:[...i.rows.keys()];s.includes(this.row)||(this.row=s[Math.floor(s.length*.5)]);let r=i.rows.get(this.row).filter(x=>!t||x.flags&24),a=this.selected=r.find(x=>x.no===this.place)||r[t?0:Math.floor(r.length*.5)];this.place=a.no;let o=document.getElementById("panelBody"),c=(x,w,f,m,b=!1)=>"<label>"+x+'<select id="'+w+'">'+f.map(M=>'<option value="'+M+'" '+(M===m?"selected":"")+">"+(b?Ln(M):M)+"</option>").join("")+"</select></label>",l='<div class="switcher mapMode">'+["\u5168\u573A\u5206\u533A","\u533A\u5185\u9009\u5EA7","\u65E0\u969C\u788D"].map((x,w)=>'<button class="'+(this.mode===w?"active":"")+'" data-mmode="'+w+'" aria-pressed="'+(this.mode===w)+'">'+x+"</button>").join("")+"</div>",u=t?My(i,a):'<div id="mapPlan">'+(this.mode===1?wy(i,a):this.show(i.id))+'<div class="mapMagnify"><button data-zoom="1" aria-label="\u653E\u5927\u5EA7\u4F4D\u56FE">+</button><button data-zoom="-1" aria-label="\u7F29\u5C0F\u5EA7\u4F4D\u56FE">\u2212</button></div></div>',d=[...this.data.parts.keys()].filter(x=>!t||this.data.parts.get(x).wheelchair).sort((x,w)=>x-w),h=t?"\u5E73\u53F0\u4F4D\u7F6E\u53CA\u6392\u5EA7\u53F7\u4E3A\u6A21\u62DF\u503C\uFF0C\u4E0D\u80FD\u7528\u4E8E\u8D2D\u7968\u6216\u73B0\u573A\u5BFC\u822A\u3002":(this.mode===0?"\u70B9\u9009\u5206\u533A\u67E5\u770B\u6BCF\u4E2A\u5EA7\u4F4D\u3002":"\u70B9\u9009\u5EA7\u4F4D\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002")+"\u6392\u5EA7\u53F7\u4E3A\u6A21\u578B\u7F16\u53F7\u3002",g=o.scrollTop;o.innerHTML=l+u+'<div class="standhead"><strong>'+Wr[i.zone]+"</strong><span>"+Ko[i.layer]+" \xB7 "+Ln(i.id)+' \u533A</span></div><div class="fields">'+c("\u533A\u57DF","chooseBlock",d,i.id,!0)+c("\u6392","chooseRow",s,this.row)+c(a.flags&24?bl(a):"\u5EA7","choosePlace",r.map(x=>x.no),this.place)+'</div><button class="primary" id="enterSeat">'+(a.flags&24?"\u4ECE\u8FD9\u4E2A"+bl(a)+"\u770B\u7403":"\u4ECE\u8FD9\u4E2A\u5EA7\u4F4D\u770B\u7403")+'</button><p class="small">'+h+"</p>",o.scrollTop=g,Sy(this,o,()=>this.draw());for(let x of o.querySelectorAll("[data-mmode],[data-bay],[data-bsection]"))x.onclick=()=>{let{mmode:w,bay:f,bsection:m}=x.dataset;w!==void 0?(this.viewport=null,this.mode=+w,this.mode===2&&!(a.flags&24)&&(this.row=-1,this.place=-1)):f?this.place=+f:this.setBlock(+m),this.draw(),x.matches(":focus-visible")&&o.querySelector(".mapMode .active")?.focus({preventScroll:!0})};for(let[x,w]of[["chooseBlock","id"],["chooseRow","row"],["choosePlace","place"]]){let f=o.querySelector("#"+x);f.onchange=()=>{w==="id"?this.setBlock(+f.value):(this[w]=+f.value,this.viewport=null),this.draw(),o.querySelector("#"+x).focus({preventScroll:!0})}}o.querySelector("#enterSeat").onclick=()=>this.onSelect(this.selected)}};ye();var Wd=Ai.lerp,Ty=[["\u5C4B\u9876\u5F27\u7EBF","aerial",11,[-218,-185,138],[-98,-269,169],[0,2,15],[0,9,11],43,47],["\u87BA\u65CB\u5761\u9053","spiral",8,[135,-49,9.6],[134,-19,10.3],[102,-25,13.3],[88,-18,30],63,57],["\u7403\u5458\u901A\u9053","walkout",11,[-54.4,.05,1.63],[-38.3,.03,1.6],[-37,-.08,1.47],[-9,.02,4.18],61,67],["\u4E2D\u7EBF\u8349\u53F6","grass",8,[1.28,-.261,.061],[1.69,-.228,.078],[2.52,1.71,.172],[2.84,2.22,.254],46,55],["\u7403\u95E8\u540E\u65B9","goal",9,[-8.9,-54.5,1.1],[-4.8,-54.08,1.51],[-3.51,-49,1.53],[1.02,-44,3.41],58,64],["\u5357\u770B\u53F0","southdeck",9,[-4.1,-92.9,16.76],[-4.1,-92.9,16.76],[38,17,9.22],[-31,18,8.56],51,48],["\u573A\u8FB9\u53CC\u6392\u5C4F","ledGlow",7,[37.241,15.853,.319],[37.059,14.801,.253],[40.092,11.12,.368],[40.06,9.2,.382],34.7,32.6],["\u7403\u573A\u4E2D\u5FC3","pitch",12,[2.41,-5.2,1.49],[-7.3,7.8,1.7],[37,-30,6.32],[29,27,12.88],66,60],["\u9876\u68DA\u6841\u67B6","cables",9,[54.7,-62.2,56],[61,-24.6,49.3],[14,-4.5,21.28],[31,8.34,19.6],58,61],["\u5305\u53A2\u6A61\u6728\u5427\u53F0","suite",7,[-2.803,130.721,39.619],[-2.843,127.836,39.59],[-2.778,126.511,39.364],[-2.057,125.274,39.297],58,58],["\u63A8\u62C9\u95E8\u5916","boxDoor",6,[-2.102,126.477,39.656],[-2.211,124.786,39.697],[-3.043,68.41,30.294],[-1.667,21,5.01],61,44],["\u5317\u770B\u53F0\u5168\u666F","northbox",9,[-1.55,117,36.82],[1.49,117,36.82],[-3.1,-13,2.91],[2.91,3.64,1.32],47,38],["\u4E1C\u770B\u53F0","home",9,[-68,0,17.82],[-68,0,17.82],[0,0,11.3],[.01,0,6.7],43,59]],Ml=class{constructor(e,t){this.nav=e,this.onChange=t,this.shots=Ty,this.index=0,this.elapsed=0}start(){let e=this.nav;e.stop(),this.index=0,this.elapsed=0,e.w.roof||e.w.setRoof(!0),e.held=!1,e.seat=null,e.tour=!0,e.standing=!1,this.show(0)}show(e){this.index=(e+this.shots.length)%this.shots.length,this.elapsed=0;let t=this.nav,[i,s]=this.shots[this.index];t.mode="view",t.id=s,t.seat=null,t.tween=null,this.shot(),this.onChange(this.index,i),t.change(),t.draw()}shot(){let e=this.nav,[t,i,s,r,a,o,c,l,u]=this.shots[this.index],d=Math.min(1,this.elapsed/s),h=.31*d*d*(3-2*d)+.69*d,g=Jt(r).lerp(Jt(a),h),x=Jt(o).lerp(Jt(c),h),w=e.camera.aspect,f=w<1?Math.min(1.68,1/w):1;if(i==="aerial"){let b=Math.atan2(r[0],-r[1]),M=Math.atan2(a[0],-a[1]),v=Wd(b,M,h),S=284*Math.max(1,1.01/w);g.x=Math.sin(v)*S,g.z=Math.cos(v)*S,g.y+=(S-284)*.49}let m=Wd(l,u,h);if(i!=="aerial"&&(m=360/Math.PI*Math.atan(Math.tan(m*Math.PI/360)*f)),e.apply(e.aim({eye:g,target:x,fov:m})),!e.reduced){let b=1-Math.min(1,(s-this.elapsed)/.38)+(1-Math.min(1,this.elapsed/.38));document.getElementById("flash").style.opacity=this.index===0&&this.elapsed<.5?0:Math.min(1,b)}}update(e){!this.nav.tour||this.nav.held||(this.elapsed+=e,this.elapsed>=this.shots[this.index][2]?this.show(this.index+1):this.shot())}stop(e=!0){let t=this.nav;t.tour=!1,t.held=!1,document.getElementById("flash").style.opacity=0,e?t.go(t.id):(t.change(),t.draw())}};var Be=n=>document.getElementById(n),Ay=n=>document.querySelector(n),Sh=n=>[...document.querySelectorAll(n)],Ri=Ai.clamp,Ht=(n,e=2600)=>{Be("notice").textContent=n,Be("notice").classList.add("on"),clearTimeout(Ht.timer),Ht.timer=setTimeout(()=>Be("notice").classList.remove("on"),e)},jr=n=>{Be("loadbar").style.transform="scaleX("+Math.max(.03,n)+")",Be("loadText").textContent=n<.39?"\u6B63\u5728\u8F7D\u5165\u7403\u573A":n<.64?"\u6B63\u5728\u642D\u5EFA\u770B\u53F0":n<.91?"\u6B63\u5728\u94FA\u8BBE\u8349\u76AE\u548C\u6750\u8D28":"\u6B63\u5728\u70B9\u4EAE\u7403\u573A"},nn=()=>{Be("seatHover").hidden=!0,Be("screen").classList.remove("seat")},qd=async n=>{try{return await navigator.clipboard.writeText(n),!0}catch{let e=document.createElement("textarea");e.value=n,e.style.cssText="position:fixed;left:-10000px;opacity:.01",document.body.append(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return e.remove(),t}},Sl=n=>Ln(n.id)+" \u533A \xB7 "+n.row+" \u6392 \xB7 "+n.no+(n.flags&8?" \u53F7\u8F6E\u6905\u4F4D":n.flags&16?" \u53F7\u966A\u540C\u5EA7":" \u5EA7"),as=()=>Be("tips").classList.add("faded"),zi=(n,e,t)=>'<button data-act="'+n+'">'+(t?en(t):"")+e+"</button>",Ey='<p>\u62D6\u52A8\u753B\u9762\u73AF\u987E\u3002\u6307\u5411\u60F3\u770B\u7684\u4F4D\u7F6E\u6EDA\u52A8\u6EDA\u8F6E\uFF0C\u6216\u7528\u53CC\u6307\u634F\u5408\u3001\u5F20\u5F00\u653E\u5927\u7F29\u5C0F\u3002\u70B9\u4E00\u628A\u5EA7\u6905\u5C31\u80FD\u5165\u5EA7\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5F00\u300C\u9009\u5EA7\u300D\u4ECE\u5206\u533A\u56FE\u8FDB\u5165\u3002</p><p>\u300C\u6C89\u6D78\u770B\u53F0\u300D\u4F1A\u6536\u8D77\u754C\u9762\uFF0C\u4FDD\u7559\u6362\u5EA7\u548C\u7AD9\u7ACB\u6309\u94AE\u3002\u9E1F\u77B0\u65F6\u53EF\u8F6C\u52A8\u7403\u573A\uFF0C\u53F3\u952E\u62D6\u52A8\u6216\u53CC\u6307\u5E73\u79FB\uFF0C\u9690\u85CF\u5C4B\u9876\u540E\u53EF\u76F4\u63A5\u70B9\u9009\u770B\u53F0\u3002</p><details><summary>\u5206\u4EAB\u89C6\u89D2\u4E0E\u5305\u53A2\u6F2B\u6E38</summary><p>\u9009\u62E9\u300C\u673A\u4F4D\u300D\uFF0C\u641C\u7D22\u300C\u5305\u53A2\u300D\uFF0C\u53EF\u4EE5\u4ECE\u6728\u9970\u9762\u9910\u5385\u8D70\u5230\u9633\u53F0\uFF0C\u518D\u70B9\u300C\u9633\u53F0\u5165\u5EA7\u300D\u3002\u70B9\u5206\u4EAB\u56FE\u6807\uFF0C\u6216\u5728\u300C\u66F4\u591A\u300D\u91CC\u9009\u300C\u5206\u4EAB\u300D\uFF0C\u53EF\u4EE5\u590D\u5236\u94FE\u63A5\u3001\u4FDD\u5B58\u5E26\u4E8C\u7EF4\u7801\u7684\u89C6\u89D2\u5361\u3002\u9884\u8BBE\u673A\u4F4D\u4F1A\u9002\u5E94\u5BF9\u65B9\u5C4F\u5E55\uFF0C\u624B\u52A8\u53D8\u7126\u540E\u4F1A\u4FDD\u7559\u4F60\u7684\u6784\u56FE\u3002\u7535\u8111\u79BB\u7EBF\u7248\u4E5F\u80FD\u5BFC\u51FA\u89C6\u89D2\u7801\u3002</p></details><details><summary>\u952E\u76D8\u63A7\u5236</summary><ul><li>\u65B9\u5411\u952E\u73AF\u987E\uFF0C\u6309 \uFF0B \u6216 \uFF0D \u7F29\u653E</li><li>\u5165\u5EA7\u540E\u7528 A / D \u5DE6\u53F3\u6362\u5EA7\uFF0CW / S \u524D\u540E\u6362\u6392\uFF0C\u7A7A\u683C\u7AD9\u7ACB\u6216\u5750\u4E0B</li><li>R \u56DE\u6B63\uFF0CH \u9690\u85CF\u754C\u9762\uFF0CF \u5168\u5C4F\uFF0CEsc \u8FD4\u56DE</li><li>\u6309 1\u30012\u30013 \u5207\u6362\u65E5\u5149\u3001\u9EC4\u660F\u548C\u591C\u573A\uFF0C4 \u662F\u6668\u5149\uFF0C5 \u662F\u9634\u5929\uFF0C6 \u662F\u4E91\u9699\u5149</li></ul></details><details><summary>\u65E5\u7167\u65F6\u95F4</summary><p>\u300C\u4E91\u9699\u5149\u300D\u6309 9 \u6708 20 \u65E5\u66FC\u5F7B\u65AF\u7279\u4E0A\u5348 11 \u70B9 45 \u5206\u7684\u592A\u9633\u89D2\u5EA6\u8BBE\u7F6E\u3002\u4E91\u5F71\u4E0E\u6F2B\u5C04\u5F3A\u5EA6\u4E3A\u6A21\u62DF\uFF0C\u753B\u9762\u8BBE\u7F6E\u53EF\u6682\u505C\u6D41\u52A8\u3002\u8FD9\u4E2A\u6A21\u5F0F\u4F7F\u7528<a href="https://polyhaven.com/a/farm_field_puresky" target="_blank" rel="noopener">\u771F\u5B9E\u5168\u666F\u5929\u7A7A</a>\u3002</p><p>\u70B9\u51FB\u9876\u90E8\u65F6\u949F\u6216\u6309 G\uFF0C\u9009\u62E9\u8D5B\u5B63\u5185\u7684\u65E5\u671F\u5E76\u62D6\u52A8\u65F6\u95F4\u6761\u3002\u64AD\u653E\u952E\u53EF\u6F14\u793A\u4E00\u65E5\u7684\u9634\u5F71\u53D8\u5316\uFF0C\u6536\u8D77\u540E\u4FDD\u7559\u5F53\u524D\u5149\u7167\u3002\u5207\u6362\u5176\u4ED6\u5149\u7167\u5373\u53EF\u9000\u51FA\u3002</p><p>\u65F6\u95F4\u91C7\u7528\u66FC\u5F7B\u65AF\u7279\u5F53\u5730\u65F6\u95F4\u3002\u592A\u9633\u65B9\u4F4D\u7531\u573A\u5730\u5750\u6807\u548C <a target="_blank" rel="noopener" href="https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF">\u592A\u9633\u4F4D\u7F6E\u516C\u5F0F</a>\u4F30\u7B97\uFF0C\u5C4B\u9876\u548C\u534A\u900F\u660E\u677F\u7684\u9634\u5F71\u968F\u89D2\u5EA6\u53D8\u5316\u3002\u5929\u7A7A\u4E3A\u6A21\u62DF\u6674\u5929\uFF0C\u4E0D\u663E\u793A\u5386\u53F2\u5929\u6C14\u3002</p></details><details><summary>\u8349\u576A\u4E0E\u6D12\u6C34</summary><p>\u5728\u300C\u673A\u4F4D\u300D\u4E2D\u9009\u62E9\u300C\u8D5B\u524D\u6D12\u6C34\u300D\u4E0B\u7684\u89C6\u89D2\uFF0C\u6216\u6253\u5F00\u753B\u9762\u8BBE\u7F6E\uFF0C\u5728\u300C\u8349\u576A\u300D\u91CC\u5207\u6362\u5E72\u71E5\u3001\u6D12\u6C34\u548C\u6E7F\u6DA6\u3002\u6D12\u6C34\u65F6\u53EF\u5355\u72EC\u5207\u6362\u5206\u533A\u3001\u5B9A\u683C\u6C34\u6EF4\u3002\u56DE\u5230\u300C\u5E72\u71E5\u300D\u4F1A\u6536\u8D77\u55B7\u5934\u3002\u5206\u4EAB\u89C6\u89D2\u65F6\u4F1A\u8BB0\u4F4F\u5206\u533A\u548C\u6C34\u5F27\u65B9\u5411\u3002</p><p>\u4FF1\u4E50\u90E8<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/f23hdo4c/2021-mancity-annual-report.pdf#page=83">\u5E74\u62A5</a>\u8BB0\u8F7D\u4E86 2021 \u5E74\u66F4\u65B0\u704C\u6E89\u7CFB\u7EDF\u7684\u5DE5\u7A0B\u3002\u6A21\u578B\u91C7\u7528 16 \u4E2A\u8FB9\u7F18\u55B7\u5934\u4E0E 8 \u4E2A\u573A\u5185\u55B7\u5934\uFF0C\u6309\u56DB\u7EC4\u8F6E\u6362\u5C55\u793A\u3002\u5E03\u7F6E\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.pitchcare.com/blogs/news/man-city-benefits-from-upgraded-irrigation-system-thanks-to-investment-in-toro">\u65E9\u671F\u573A\u5730\u62A5\u9053</a>\u548C<a target="_blank" rel="noopener" href="https://media.toro.com/CatalogDocuments/Product%20Literature/835_55_ss.pdf">\u540C\u7C7B\u8BBE\u5907\u53C2\u6570</a>\u4F30\u7B97\uFF0C\u73B0\u5F79\u55B7\u5934\u578B\u53F7\u3001\u6570\u91CF\u548C\u7CBE\u786E\u4F4D\u7F6E\u5C1A\u672A\u6838\u5B9E\u3002</p></details><details><summary>\u5BFB\u627E\u673A\u4F4D</summary><p>\u70B9\u51FB\u201C\u673A\u4F4D\u201D\uFF0C\u6216\u6309 / \u6253\u5F00\u641C\u7D22\u3002\u8F93\u5165 316 \u53EF\u627E\u5230\u5357\u770B\u53F0\u4E0A\u5C42\u901A\u9053\uFF0C\u8F93\u5165\u201C\u706F\u73E0\u201D\u80FD\u76F4\u8FBE\u573A\u8FB9\u53D1\u5149\u6A21\u7EC4\u3002\u7F29\u7565\u56FE\u6765\u81EA\u6A21\u578B\uFF0C\u90E8\u5206\u793A\u4F8B\u91C7\u7528\u4E0D\u540C\u65F6\u95F4\u7684\u5149\u7EBF\u3002</p></details><details><summary>\u573A\u8FB9 LED \u4E0E\u8F6E\u64AD</summary><p>\u897F\u770B\u53F0\u8F6C\u64AD\u89C6\u7EBF\u53EF\u770B\u5230\u53CC\u6392\u5927\u5C4F\u62FC\u63A5\u3002\u573A\u8FB9\u673A\u4F4D\u4E0B\u65B9\u6709\u64AD\u653E\u6761\uFF0C\u53EF\u4EE5\u6682\u505C\u3001\u62D6\u52A8\u3001\u4E0A\u4E00\u7EC4\u6216\u4E0B\u4E00\u7EC4\uFF0C\u70B9\u54C1\u724C\u540D\u53EF\u6253\u5F00\u53C2\u8003\u8D44\u6599\u3002\u4E5F\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u6682\u505C\u3001\u5207\u6362\u5E7F\u544A\u6216\u5355\u72EC\u67E5\u770B\u4E24\u6392\u5C4F\u5E55\u3002\u4E1C\u4FA7\u697C\u68AF\u7ACB\u9762\u548C\u770B\u53F0\u73AF\u5E26\u4E5F\u4F1A\u8054\u52A8\u3002\u89D2\u90E8\u5927\u5C4F\u8F6E\u64AD\u672C\u6A21\u578B\u7684\u56DB\u8DEF\u865A\u62DF\u673A\u4F4D\uFF0C\u753B\u9762\u8BBE\u7F6E\u91CC\u53EF\u4EE5\u5355\u72EC\u5173\u95ED\u3002</p><p>\u300C\u5C4F\u5E55\u8054\u8C03\u300D\u53C2\u8003<a target="_blank" rel="noopener" href="https://unilumin.de/manchester-city.html">\u8BBE\u5907\u5546\u7684\u9879\u76EE\u7167\u7247</a>\u3002\u300C\u8349\u9762\u53CD\u5149\u300D\u5C55\u793A\u96E8\u540E\u8349\u53F6\u968F\u5E7F\u544A\u4EAE\u5EA6\u548C\u989C\u8272\u53D8\u5316\u7684\u6548\u679C\u3002\u4E24\u4E2A\u955C\u5934\u9ED8\u8BA4\u5FAA\u73AF\u5F53\u524D\u7247\u6BB5\uFF0C\u53EF\u4EE5\u5728\u753B\u9762\u8BBE\u7F6E\u91CC\u89E3\u9664\u5FAA\u73AF\u3002</p><p>\u6807\u51C6\u5C4F\u91C7\u7528 <a href="https://www.unilumin.de/usport-x" target="_blank" rel="noopener">Usport X 6</a> \u7684 6.25 \u6BEB\u7C73\u70B9\u8DDD\uFF0C\u5355\u4E2A\u7BB1\u4F53\u4E3A 1.6 \xD7 0.9 \u7C73\u3002\u53CC\u6392\u5C4F\u9762\u79EF\u7EA6 496 \u5E73\u65B9\u7C73\u3002<a href="https://www.coliseum-online.com/unilumin-led-work-does-the-talking/" target="_blank" rel="noopener">20 \u5BF9\u6D3B\u52A8\u95E8</a>\u7684\u6570\u91CF\u6765\u81EA\u5382\u5546\u91C7\u8BBF\uFF0C\u4F4D\u7F6E\u3001\u7BB1\u4F53\u603B\u6570\u3001\u4E94\u91D1\u548C\u90E8\u5206\u80CC\u677F\u7ED3\u6784\u4E3A\u4F30\u7B97\u3002</p><p>\u5728 <strong>\u82F1\u8D85</strong> \u4E2D\u53EF\u770B<a href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-pl-20-sep-63925501" target="_blank" rel="noopener">\u66FC\u57CE\u5BF9\u6851\u5FB7\u5170\u7684\u8D5B\u524D\u3001\u70ED\u8EAB\u3001\u6BD4\u8D5B\u548C\u8FDB\u7403\u753B\u9762</a>\u3002\u8F6E\u64AD\u653E\u5230\u6BD4\u8D5B\u65F6\u4F1A\u6536\u8D77\u4E34\u65F6\u7403\u95E8\u548C\u7EF3\u680F\u3002\u897F\u5317\u89D2\u901A\u9053\u53C2\u8003<a target="_blank" rel="noopener" href="https://www.mancity.com/meta/media/rproprrk/etihad.png">\u8D5B\u524D\u7167\u7247</a>\u4FDD\u7559\u4E00\u6BB5\u5F00\u53E3\uFF0C\u4FA7\u9762\u53EF\u770B\u5230\u4E09\u5757\u5370\u5237\u724C\u3002\u955C\u5934\u5217\u8868\u91CC\u7684\u7279\u5199\u4F1A\u9ED8\u8BA4\u5FAA\u73AF\u6240\u5728\u7247\u6BB5\u3002</p><p>\u6839\u636E <a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-bournemouth-match-gallery-pl-23-aug-63923072">\u4F2F\u6069\u8305\u65AF\u6BD4\u8D5B\u76F8\u518C</a>\u3001<a target="_blank" rel="noopener" href="https://www.mancity.com/news/mens/city-v-sunderland-match-gallery-6-dec-63900622">\u6851\u5FB7\u5170\u6BD4\u8D5B\u76F8\u518C</a>\u3001\u4FF1\u4E50\u90E8\u7684 LED \u516C\u544A\u53CA\u5408\u4F5C\u65B9\u540D\u5F55\u91CD\u5236\u3002\u6BCF\u573A\u7684\u6295\u653E\u54C1\u724C\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u52A8\u6001\u56FE\u5F62\u5747\u4F1A\u53D8\u5316\u3002\u672C\u7248\u4E3A\u72EC\u7ACB\u6A21\u62DF\uFF0C\u672A\u4F7F\u7528\u4EFB\u4F55\u6BD4\u8D5B\u5F55\u50CF\u3002</p><p>\u76F8\u518C\u4E2D\u80FD\u770B\u5230 Etihad\u3001Joie\u3001Revolut \u548C Asahi \u7684\u573A\u8FB9\u6807\u8BC6\u3002\u54C1\u724C\u9009\u62E9\u6846\u4E0B\u65B9\u53EF\u67E5\u770B\u5BF9\u5E94\u53C2\u8003\u8D44\u6599\u3002\u52A8\u6001\u6548\u679C\u3001\u65F6\u957F\u3001\u90E8\u5206\u7248\u9762\u53CA\u672A\u786E\u8BA4\u7684\u54C1\u724C\u7EC4\u5408\u4E3A\u6A21\u62DF\u7F16\u6392\u3002</p><p>\u300C\u6B27\u51A0\u300D\u4EE5 <a href="https://www.mancity.com/news/mens/city-v-aek-athens-match-gallery-ucl-20-oct-63928096" target="_blank" rel="noopener">2026 \u5E74\u66FC\u57CE\u5BF9\u9635\u96C5\u5178 AEK</a> \u4E3A\u53C2\u8003\u3002\u8D5B\u524D\u84DD\u8272\u73AF\u5C4F\u548C\u9ED1\u5E95\u5F69\u6761\u6765\u81EA\u4FF1\u4E50\u90E8\u76F8\u518C\u3002\u573A\u8FB9\u7EC4\u5408\u6839\u636E <a href="https://www.uefa.com/newsfiles/UCL/2027/2049591_LU.pdf" target="_blank" rel="noopener">\u6B27\u8DB3\u8054\u5B98\u65B9\u540D\u5355\u9875</a> \u7684 9 \u4E2A\u5408\u4F5C\u54C1\u724C\u6A21\u62DF\u3002\u89D2\u5C4F\u4F1A\u5728\u5BF9\u9635\u56FE\u4E0E\u6A21\u578B\u5185\u7684\u673A\u4F4D\u4E4B\u95F4\u5207\u6362\u3002</p><p>\u9009\u62E9\u300C\u5355\u6761\u5FAA\u73AF\u300D\u53EF\u4FDD\u7559\u6EDA\u52A8\u5E76\u53CD\u590D\u67E5\u770B\u67D0\u4E2A\u54C1\u724C\uFF0C\u5173\u95ED\u300C\u52A8\u6001\u5E7F\u544A\u5C4F\u300D\u53EF\u4EE5\u5B9A\u683C\u3002\u70B9\u51FB\u300C\u5E74\u62A5\u573A\u666F\u300D\u4F1A\u5207\u5230\u591C\u573A\uFF0C\u5728 2026/27 \u770B\u53F0\u4E0A\u91CD\u73B0 2024/25 \u5E74\u62A5\u7B2C 31 \u9875\u7684 QNET \u53CC\u6392\u5C4F\u3001Midea \u73AF\u5C4F\u4E0E\u6280\u672F\u533A\u5730\u9762\u6807\u8BC6\u3002\u9000\u51FA\u540E\u7EE7\u7EED\u5E38\u89C4\u8F6E\u64AD\u3002</p></details><details><summary>\u6A21\u578B\u8BF4\u660E</summary><p>\u72EC\u7ACB\u5236\u4F5C\u7684\u7403\u8FF7\u4E09\u7EF4\u5BFC\u89C8\uFF0C\u53C2\u7167 2026/27 \u8D5B\u5B63\u7684\u7403\u573A\u5E03\u5C40\u3002\u6A21\u578B\u6309\u82F1\u8D85\u516C\u5E03\u7684 61,038 \u4E2A\u89C2\u8D5B\u4F4D\u7F6E\u642D\u5EFA\uFF0C\u542B\u6A21\u62DF\u8F6E\u6905\u4F4D\u548C\u966A\u540C\u5EA7\u3002\u65E0\u969C\u788D\u5165\u53E3\u53EF\u5207\u6362\u81F3 233 \u533A\u3001240 \u533A\u7B49\u5E73\u53F0\u3002\u90E8\u5206\u7ED3\u6784\u3001\u5EA7\u4F4D\u5206\u5E03\u548C\u6750\u8D28\u6839\u636E\u516C\u5F00\u8D44\u6599\u4F30\u7B97\u3002\u5206\u533A\u53EF\u7528\u4E8E\u6BD4\u8F83\u89C6\u7EBF\uFF0C\u5177\u4F53\u8D2D\u7968\u8BF7\u4EE5\u4FF1\u4E50\u90E8\u4E3A\u51C6\u3002</p><p>\u5728\u300C\u5BF9\u9762\u770B\u53F0\u7279\u5199\u300D\u91CC\uFF0C\u4ECE\u897F\u770B\u53F0\u653E\u5927\u5230 6 \u533A 15 \u6392 13 \u53F7\u3002\u7EE7\u7EED\u62C9\u8FD1\uFF0C\u89C6\u573A\u6700\u5C0F\u4E3A 1.5\xB0\u3002\u70B9\u753B\u9762\u4E2D\u7684\u6905\u5B50\u5C31\u80FD\u4ECE\u90A3\u91CC\u770B\u7403\u3002</p><p>\u5728\u56DB\u4E2A\u5EA7\u6905\u7279\u5199\u673A\u4F4D\uFF0C\u53F3\u4E0B\u89D2\u53EF\u4EE5\u653E\u4E0B\u548C\u6536\u8D77\u5EA7\u57AB\u3002\u300C\u5317\u770B\u53F0\u8F6F\u5305\u5EA7\u300D\u53C2\u8003 <a target="_blank" rel="noopener" href="https://www.mancity.com/hospitality/cross-bar">Cross Bar</a> \u670D\u52A1\u8BF4\u660E\u548C\u770B\u53F0\u56FE\u4E2D\u7684\u659C\u7EBF\u533A\u57DF\u3002\u8F6F\u5305\u6750\u8D28\u3001\u961F\u5FBD\u7EC6\u8282\u548C\u6392\u53F7\u4E3A\u6A21\u62DF\u3002\u5305\u53A2\u5EA7\u6905\u9020\u578B\u53C2\u8003 <a href="https://evertaut.co.uk/case-studies-details/manchester-city-football-club/" rel="noopener" target="_blank">\u66FC\u57CE\u9AD8\u80CC\u5EA7\u6905\u6848\u4F8B</a>\uFF0C\u5177\u4F53\u6392\u5E03\u4E3A\u4F30\u7B97\u3002</p><p>\u4E09\u7EF4\u8349\u53F6\u4F1A\u968F\u89C6\u8DDD\u5206\u5C42\u52A0\u8F7D\uFF0C\u8FDC\u5904\u7528\u8349\u76AE\u6750\u8D28\u4FDD\u7559\u4FEE\u526A\u6761\u7EB9\u3002\u5149\u7EBF\u4E3A\u6A21\u62DF\u6548\u679C\u3002\u5207\u6362\u81F3\u9AD8\u6E05\u6A21\u5F0F\u53EF\u4EE5\u52A0\u8F7D\u9AD8\u5206\u8FA8\u7387\u7EC6\u8282\u3002</p></details><details><summary>\u8D44\u6599\u6765\u6E90\u4E0E\u7F72\u540D</summary><ul>'+[["\u5317\u770B\u53F0\u89C2\u8D5B\u5305\u53A2","https://www.mancity.com/hospitality/pitch-view-rooms"],["\u5317\u770B\u53F0\u5BA2\u623F\u4E0E\u9762\u79EF","https://www.radissonhotels.com/en-us/hotels/radisson-blu-medlock-manchester/meeting-events"],["\u5317\u770B\u53F0\u62C9\u7D22","https://www.daverbarandcable.co.uk/projects/etihad-stadium-north-stand-manchester"],["\u900F\u5149\u5C4B\u9762\u4E0E\u767E\u53F6\u7CFB\u7EDF","https://www.arielplastics.com/~/media/Files/Daylight-Systems-Document-Library/Marketing-Documents/Stadia---Technical-Guide.pdf#page=12"],["\u5357\u770B\u53F0\u6B63\u9762\u4E0E\u5E7F\u544A","https://www.mancity.com/news/mens/city-v-coventry-match-gallery-pl-5-sep-63924208"],["\u9AD8\u7A97\u4E0E\u652F\u627F\u7ED3\u6784","https://www.usmodernist.org/AJUK/AJUK-2002-05-16.PDF#page=31"],["\u6B27\u8DB3\u8054\u573A\u8FB9\u5C4F\u6807\u51C6","https://documents.uefa.com/r/Regulations-of-the-UEFA-Champions-League-2026/27/Article-74-Pitch-perimeter-advertising-boards-requirements-Online"],["\u82F1\u8D85\u573A\u9986\u5BB9\u91CF","https://www.premierleague.com/en/news/4725666"],["\u65E0\u969C\u788D\u89C2\u8D5B\u6307\u5357","https://www.mancity.com/meta/media/qjpefmyj/etihad-access-statement-2627.pdf#page=21"],["\u5C4F\u5E55\u8BBE\u5907","https://www.unilumin.com/news/company-news/unilumin-joins-manchester-citys-asia-pre-season-tour-led-solutions-light-up-hong-kongs-kai-tak-sports-park.html"],["\u66FC\u57CE\u5B98\u65B9\u770B\u53F0\u56FE","https://www.mancity.com/meta/media/yevl4oh1/new-desktop-gold-price-map-2627.pdf"],["\u5317\u770B\u53F0\u7167\u7247","https://www.mancity.com/news/mens/north-stand-expansion-test-event-pass-man-city-63914903"],["\u573A\u8FB9\u53CC\u6392\u5C4F","https://www.mancity.com/news/club/manchester-city-has-today-announced-the-renewal-of-its-global-partnership-with-unilumin-63799261"],["\u4E1C\u770B\u53F0\u53F0\u9636\u5C4F","https://www.mancity.com/news/club/stair-media-partnership-man-city-63863540"],["\u66FC\u57CE\u5408\u4F5C\u540D\u5355","https://www.mancity.com/club/partners"],["\u4FF1\u4E50\u90E8\u5E74\u62A5","https://www.mancity.com/meta/media/acait4ww/mcfc_annual_report_2025.pdf#page=61"],["\u66FC\u57CE\u5B98\u65B9\u961F\u5FBD","https://www.mancity.com/dist/images/logos/crest.svg"],["Arup \u7403\u573A\u7ED3\u6784\u8D44\u6599","https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-2003-issue-1.pdf#page=27"],["Populous \u5317\u770B\u53F0\u6269\u5EFA","https://populous.com/showcases/etihad-stadium-expansion"],["\u73AF\u5883\u7F72\u6FC0\u5149\u96F7\u8FBE\u8D44\u6599","https://www.data.gov.uk/dataset/f0db0249-f17b-4036-9e65-309148c97ce4/national-lidar-programme-licence-info"],["Poly Haven \u5929\u7A7A\u548C\u6750\u8D28 \xB7 CC0","https://polyhaven.com/"],["ambientCG \u8349\u76AE\u5FAE\u8868\u9762 \xB7 CC0","https://ambientcg.com/view?id=Grass001"]].map(([n,e])=>'<li><a target="_blank" rel="noopener noreferrer" href="'+e+'">'+n+"</a></li>").join("")+'</ul><p class="small">Contains Ordnance Survey data \xA9 Crown copyright and database right 2026.<br>\xA9 Environment Agency copyright and/or database right 2022. All rights reserved. <a target="_blank" rel="noopener" href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a></p><p class="small">\u6807\u8BC6\u548C\u5546\u6807\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\u3002\u672C\u4F5C\u54C1\u672A\u83B7\u4FF1\u4E50\u90E8\u5B98\u65B9\u80CC\u4E66\u3002\u6A21\u578B\u4F7F\u7528 Blender \u548C Three.js \u5236\u4F5C\u3002</p></details><details><summary>\u6570\u636E\u4E0E\u5F00\u6E90\u8BB8\u53EF</summary><pre id="terms"></pre></details>',Cy=["low","auto","high"],Th=["day","gold","night","dawn","cloud","breaks"],Ry=["ArrowUp","ArrowDown","ArrowRight","ArrowLeft"],Iy=()=>new URLSearchParams(location.hash.slice(1)),Ah=n=>Math.round(n*1e4)/1e4,Xd=(n,e)=>{n.classList.toggle("active",e),n.setAttribute("aria-pressed",String(e))},Py=()=>Qi||["localhost","127.0.0.1","[::1]"].includes(location.hostname)?"https://fengyankai509-maker.github.io/etihad-stadium-3d/":location.href.split("#")[0].split("?")[0];async function Dy(){ad();let n=Be("screen");Be("retry").onclick=()=>location.reload();let e=R=>{Be("loading").style.opacity="1",Be("loading").hidden=!1,Be("loadText").textContent=R,Be("retry").hidden=!1,Be("loading").querySelector(".rule").hidden=!0};if(n.addEventListener("webglcontextlost",R=>{R.preventDefault(),e("\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\u3002\u8BF7\u91CD\u65B0\u8F7D\u5165\u5E76\u4F7F\u7528\u6D41\u7545\u6A21\u5F0F\u3002")}),!n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"})){e("\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Safari\u3001Chrome \u6216 Edge\uFF0C\u5E76\u6253\u5F00\u56FE\u5F62\u52A0\u901F\u3002");return}jr(.13),await Vr();let t=.13,i=0,[s,r]=await Promise.all([id(R=>{t=R,jr(t+.25*i)}),yl(R=>{i=R,jr(t+.25*i)})]);await Vr();let a=await Hd(n,s,jr,r),o,c,l="",u=null,d=!0,h=!1,g=0,x=0,w=null,f=null,m=Mh(s),b=new wl(s,R=>Y(R)),M=Be("panel"),v=Be("panelBody"),S=new Set,_=new tl(a,P),p=(R=!1)=>{document.body.classList.toggle("clean",R||h),document.body.classList.toggle("seated",h),Be("seatBar").hidden=!h,nn()},y=0,T=md(a,P,Le,ae);a.boards.onchange=(R,N)=>{T.sync();let ue=Be("programme");ue&&document.activeElement!==ue&&(ue.value=N),Be("evidence")&&(Be("evidence").innerHTML=oh(a.boards));let Ce=Be("cue");Ce&&(Ce.style.backgroundColor=a.boards.entries[N].bg,Ce.textContent=String(N+1).padStart(2,"0"))};let E=!1;function I(){let R=s.spots[o.id]?.seat;return Array.isArray(R)&&!o.tour?s.lookup.get(R[0]*1e4+R[1]*100+R[2]):null}function D(){let R=o.seat?o.standing?null:o.seat:E?I():null;return R&&!(R.flags&8)?R.index:-1}function P(){d=!0,clearTimeout(y),g||(g=requestAnimationFrame(U))}function U(R){g=0;let N=Math.min(.095,Math.max(0,(R-(x||R))*.001));if(x=R,!!o){if(S.size&&!l){let ue=+S.has("ArrowRight")-S.has("ArrowLeft"),Ce=+S.has("ArrowUp")-S.has("ArrowDown");(ue||Ce)&&o.rotate(-ue*N*330,Ce*N*320)}if(o.tour&&c&&c.update(N),(o.tween||d||o.tour&&!o.held)&&(o.update(R),T.dragging||a.boards.advance(R),T.tick(),a.water.advance(R),a.uniforms.clockTime.value=R*.001,a.movingSky&&a.timeOfDay==="breaks"?(a.skyLast&&(a.uniforms.skyClock.value+=Ri((R-a.skyLast)*.001,0,.236)),a.skyLast=R):a.skyLast=0,a.seating.pose(D(),Math.max(.012,N),o.reduced),a.inMotion=!!o.tween||a.seating.needsPose,a.draw(),d=!1),o.tween||o.tour&&!o.held||S.size||a.seating.needsPose)P();else{x=0;let ue=a.camera.position,Ce=a.boards.active&&Math.abs(ue.x)<95&&Math.abs(ue.z)<128&&ue.y<87,Ge=a.water.running&&Math.abs(ue.x)<173&&Math.abs(ue.z)<206&&ue.y<186;if((Ce||Ge||a.timeOfDay==="breaks"&&a.movingSky)&&!document.hidden&&!o.held){let ce=a.quality==="low"?12:a.compact?18:30;y=setTimeout(P,Math.max(2,1e3/ce-(performance.now()-R)-7))}}}}let V={coventry:["suite","\u8D70\u8FDB\u5305\u53A2"],lodge:["suite","\u8D70\u8FDB\u5305\u53A2"],suite:["boxDoor","\u8D70\u5411\u9633\u53F0"],boxDoor:["roomSeat","\u9633\u53F0\u5165\u5EA7"],roomSeat:["privateBar","\u56DE\u671B\u5305\u53A2"],privateBar:["tap","\u8D70\u8FD1\u5427\u53F0"],tap:["terrace","\u6765\u5230\u9732\u53F0"],terrace:["coventry","\u8D5B\u524D\u5168\u666F"]};function X(){if(!o)return;let R=o.seat,N=o.id,[ue,Ce]=Hs[N]||["\u4F0A\u8482\u54C8\u5FB7\u7403\u573A","\u81EA\u7531\u89C6\u89D2"],Ge=!!R,ce=R?.id??{northbox:236,southdeck:115,upperWalk:316,upperExit:316,upperDoor:316,upperReturn:305,southUpper:316,southName:316,letterSide:316,southMark:318,home:126,topStep:305,louvres:326,lightSlot:305,cityMosaic:105,eastCloth:305,fanBanner:304,westCloth:328,detail:6,longLens:6,clubSeat:126,skySeat:136,skyRows:136,northLine:135,skylineRow:132,september:132,railGate:32,switchBox:32,runoff:32,bench:26,goal:16,walkout:26,corner:11}[N];if(R){let Ie=s.parts.get(R.id);ue=Wr[Ie.zone],Ce=Sl(R),u=R,Be("seatLabel").textContent=Sl(R)}Be("location").textContent=ue,Be("locRow").textContent=Ce,Be("locTag").textContent=Ge?Ko[s.parts.get(R.id).layer]+" \xB7 "+(o.standing?"\u7AD9\u7ACB":"\u5C31\u5EA7"):o.tour?"\u7403\u573A\u5BFC\u89C8":"\u5F53\u524D\u89C6\u89D2",Be("miniMap").innerHTML=m(ce,!0);for(let Ie of Sh("#nav button")){let ze=o.tour?"tour":o.mode==="orbit"?"aerial":Ge?"map":N==="home"?"home":"views";Xd(Ie,(Ie.dataset.act||Ie.dataset.panel)===(l||ze))}_.sync(!!l||h||o.tour),T.show(o,!!l||_.shown||h);for(let Ie of Sh("[data-time]"))Xd(Ie,Ie.dataset.time===a.timeOfDay);Be("seatActions").hidden=!Ge||o.tour||!!l,Be("tourActions").hidden=!o.tour||!!l,Be("fold").hidden=!I()||!!l||Ge,Be("fold").querySelector("span").textContent=E?"\u6536\u8D77\u5EA7\u57AB":"\u653E\u4E0B\u5EA7\u57AB",Be("fold").setAttribute("aria-pressed",String(E)),Be("roof").hidden=o.mode!=="orbit"||o.tour||!!l;let ut=V[N];Be("suiteStep").hidden=!ut||o.tour||!!l||_.shown||h,ut&&(Be("suiteStep").querySelector("span").textContent=ut[1],as()),Be("roof").querySelector("span").textContent=a.roof?"\u9690\u85CF\u5C4B\u9876":"\u663E\u793A\u5C4B\u9876";for(let Ie of Sh('[data-act="stand"] span'))Ie.textContent=o.standing?"\u5750\u4E0B":"\u7AD9\u7ACB";document.body.classList.toggle("viewing",o.tour),ns(Ay('[data-act="hold"]'),o.held?"play":"pause"),(Ge||o.tour||l)&&as(),nn()}o=new $o(a,X,P),c=new Ml(o,(R,N)=>{Be("chapter").textContent=Ln(R+1,2)+"\u3000"+N});function W(){l&&(M.querySelector(".viewTools")?.remove(),M.hidden=!0,Be("dimmer").hidden=!0,l="",v.replaceChildren(),f?.isConnected&&f.focus({preventScroll:!0}),f=null,X(),P())}function Y(R,N=!1){W(),o.stop(),o.sit(R,N)}function O(){h&&(h=!1,p(!1),X())}function j(R){E=!1,W(),O(),s.spots[R]&&(["southName","letterSide","southMark","southUpper","eastCloth","westCloth","fanBanner"].includes(R)&&a.boards.match&&(a.boards.competition(!1),a.wall.key=""),(R==="southDusk"||R==="kickoff")&&re(sh(R)),R==="dew"&&a.water.set("damp"),Object.hasOwn(Ws,R)&&(a.boards.competition(!1),a.boards.layoutMode.value=1,a.boards.select(a.boards.entries.findIndex(N=>N.id===Ws[R])),a.boards.lock(!0),a.wall.key="",a.water.set("damp"),re("night")),qr.includes(R)&&(a.water.set("spray",0,0),R==="spray"&&re("gold"),R==="watering"&&re("night"),a.wall.key=""),Object.hasOwn(mn,R)&&(a.boards.competition(!1,!0,!0),a.boards.layoutMode.value=0,a.boards.t=a.boards.elapsed=mn[R],a.boards.paint(a.boards.t),a.boards.lock(R!=="coventry"),a.wall.key="",a.water.set("dry"),_.restore(new URLSearchParams({date:"2026-09-05",minute:"761"}))),Object.hasOwn(is,R)&&(a.boards.competition(!1,!0),a.boards.layoutMode.value=0,a.boards.t=is[R],a.boards.paint(a.boards.t),a.boards.lock(R!=="september"),a.wall.key="",a.water.set("dry"),re(["september","railGate","switchBox","runoff","sponsorPaint","academy","bollards"].includes(R)?"breaks":"day"),a.uniforms.skyClock.value=0,a.skyLast=0),Object.hasOwn(gn,R)&&(a.boards.competition(!0),a.boards.t=a.boards.elapsed=gn[R],a.boards.paint(a.boards.t),a.wall.key="",re("night")),o.base.set(0,13,0),o.go(R))}function re(R){Th.includes(R)&&(_.close(!1),R!==a.timeOfDay&&a.setTime(R),X(),P())}function ge(){nn(),S.clear(),o.pointers.clear()}function De(){if(W(),h){O();return}o.stop();let R=o.seat||u||s.lookup.get(126*1e4+700+10);if(!R){let N=[...s.parts.get(126).rows.values()][5];R=N[Math.floor(N.length*.5)]}h=!0,p(),Y(R),X()}function ee(R){if(!o.seat)return;let N={left:[-1,0],right:[1,0],forward:[0,-1],back:[0,1]};o.changePlace(...N[R])||Ht("\u5DF2\u5230\u672C\u533A\u8FB9\u7F18\uFF0C\u53EF\u7528\u5EA7\u4F4D\u56FE\u5207\u6362\u5206\u533A")}function B(R,N,ue){return'<div class="switcher">'+R.map(([Ce,Ge,ce])=>"<button "+ue+'="'+Ce+'" class="'+(Ce===N?"active":"")+'">'+(ce?en(ce):"")+Ge+"</button>").join("")+"</div>"}let q=(R,N,ue)=>'<div class="simple">'+R+'<button data-toggle="'+N+'" role="switch" aria-checked="'+ue+'" class="'+(ue?"active":"")+'">'+(ue?"\u5DF2\u5F00\u542F":"\u5DF2\u5173\u95ED")+"</button></div>";function z(){let R=a.water;return'<div class="cleanline"><h3>\u8349\u576A</h3></div>'+B([["dry","\u5E72\u71E5"],["spray","\u6D12\u6C34","drop"],["damp","\u6E7F\u6DA6"]],R.mode,"data-ground")+(R.mode==="spray"?B([["0","\u4E00\u533A"],["1","\u4E8C\u533A"],["2","\u4E09\u533A"],["3","\u56DB\u533A"]],String(R.zone),"data-zone")+'<div class="actRow">'+zi("freeze",R.paused?"\u7EE7\u7EED\u6D12\u6C34":"\u5B9A\u683C\u6C34\u6EF4",R.paused?"play":"pause")+zi("startJet","\u55B7\u5934\u8FD1\u666F","target")+'</div><p class="small">\u55B7\u5934\u5206\u533A\u4E3A\u6A21\u62DF\u5E03\u5C40\u3002\u8FD1\u666F\u673A\u4F4D\u5BF9\u51C6\u4E00\u533A\uFF0C\u5207\u6362\u706F\u5149\u53EF\u89C2\u5BDF\u6C34\u96FE\u53D8\u5316\u3002</p>':"")+q("\u4E09\u7EF4\u8349\u53F6","turf",a.grass.active)+'<div class="line"></div>'}function k(){let R=a.quality,N='<div class="cleanline"><h3>\u6E32\u67D3\u753B\u8D28</h3></div>'+B([["low","\u6D41\u7545"],["auto","\u81EA\u52A8"],["high","\u8D85\u6E05"]],R,"data-quality")+'<p class="small">'+(R==="high"?a.enhanced?"\u5DF2\u8F7D\u5165 4K \u6750\u8D28\u4E0E\u7CBE\u7EC6\u9634\u5F71":"\u6B63\u5728\u8F7D\u5165 4K \u8868\u9762\u7EC6\u8282\u2026":R==="low"?"\u51CF\u5C11\u8FDC\u5904\u7EC6\u8282\u548C\u6E32\u67D3\u5F00\u9500\uFF0C\u4FDD\u7559\u7ACB\u4F53\u8349\u53F6\u3002":"\u6839\u636E\u8BBE\u5907\u5206\u8FA8\u7387\u9009\u62E9\u753B\u8D28\u3002\u8D85\u6E05\u6A21\u5F0F\u4F1A\u52A0\u8F7D\u989D\u5916\u7684 4K \u6750\u8D28\u3002")+'</p><div class="line"></div><div class="lightRange"><label for="compensate">\u66DD\u5149\u8865\u507F</label><output id="evReadout">'+a.uniforms.exposure.value.toFixed(1)+' EV</output><input id="compensate" type="range" min="-1.4" max="1.4" step="0.1" value="'+a.uniforms.exposure.value+'"><button class="evReset" data-act="ev0">\u590D\u4F4D</button></div><div class="line"></div>'+(a.timeOfDay==="breaks"?q("\u6D41\u52A8\u4E91\u5F71","drift",a.movingSky)+'<div class="line"></div>':"")+q("\u52A8\u6001\u5E7F\u544A\u5C4F","ads",a.boards.active)+B([["club","\u4E3B\u573A"],["premier","\u82F1\u8D85"],["cup","\u6B27\u51A0"],["archive","\u5E74\u62A5"]],a.boards.match?"cup":a.boards.domestic?"premier":a.boards.archive?"archive":"club","data-act")+(a.boards.domestic?B([["cov","\u8003\u6587\u5782 \xB7 9/5"],["sun","\u6851\u5FB7\u5170 \xB7 9/20"]],a.boards.coventry?"cov":"sun","data-act"):"")+'<div class="actRow adControl">'+zi("adBefore","\u4E0A\u4E00\u7EC4","prev")+'<div class="programPicker"><span id="cue" aria-hidden="true" style="background:'+a.boards.entries[a.boards.index].bg+'">'+String(a.boards.index+1).padStart(2,"0")+'</span><select aria-label="\u9009\u62E9\u8F6E\u64AD\u753B\u9762" id="programme">'+a.boards.entries.map((Ge,ce)=>'<option value="'+ce+'" '+(ce===a.boards.index?"selected":"")+">"+Ge.title+(a.boards.match?"":{6:" \xB7 \u91D1",12:" \xB7 \u6D45\u84DD",15:" \xB7 \u961F\u5FBD"}[ce]||"")+"</option>").join("")+"</select>"+en("down")+"</div>"+zi("adNext","\u4E0B\u4E00\u7EC4","next")+'</div><div class="adNotes" id="evidence">'+oh(a.boards)+"</div>"+B([["adAuto","\u81EA\u52A8"],["adSingle","\u5206\u6392"],["adDouble","\u62FC\u63A5"]],["adAuto","adSingle","adDouble"][a.boards.layoutMode.value],"data-act")+'<p class="small">'+(a.boards.coventry?"\u66FC\u57CE \xD7 \u8003\u6587\u5782 \xB7 2026.09.05<br>\u53CC\u6392 Asahi\u3001\u6B22\u8FCE\u8BED\u3001GOAL\u3001\u793C\u9047\u5E7F\u544A\u53CA\u5927\u5C4F\u4EBA\u6570\u53C2\u8003\u540C\u573A\u7167\u7247\u3002\u8096\u50CF\u4EE5\u961F\u5FBD\u66FF\u4EE3\uFF0C\u64AD\u51FA\u65F6\u5E8F\u53CA\u753B\u9762\u8854\u63A5\u4E3A\u6A21\u62DF\u3002":a.boards.domestic?"\u66FC\u57CE \xD7 \u6851\u5FB7\u5170 \xB7 2026.09.20<br>\u573A\u8FB9\u3001\u73AF\u5C4F\u3001\u89D2\u5C4F\u6765\u81EA\u540C\u573A\u4E0D\u540C\u7167\u7247\u3002\u8D44\u6599\u672A\u663E\u793A\u7684\u5C4F\u5E55\u3001\u987A\u5E8F\u3001\u65F6\u957F\u548C\u8F6C\u573A\u4E3A\u6A21\u62DF\u3002":a.boards.match?"\u66FC\u57CE \xD7 \u96C5\u5178 AEK \xB7 2026.10.20<br>9 \u4E2A\u54C1\u724C\u6765\u81EA\u5B98\u65B9\u540D\u5355\u9875\u3002\u73AF\u5C4F\u53C2\u8003\u5B9E\u62CD\uFF0C\u573A\u8FB9\u7EC4\u5408\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u3002":a.boards.archive?"\u4FF1\u4E50\u90E8\u5E74\u62A5\u7B2C 31 \u9875 \xB7 QNET \u573A\u8FB9\u5C4F\u548C Midea \u73AF\u5C4F\u3002":"\u81EA\u52A8\u6A21\u5F0F\u4F1A\u6309\u89C6\u89D2\u62FC\u63A5\u53CC\u6392\u5C4F\u3002\u54C1\u724C\u540D\u4E0B\u65B9\u53EF\u67E5\u6765\u6E90\uFF0C\u52A8\u753B\u548C\u987A\u5E8F\u4E3A\u6A21\u62DF\u7F16\u6392\u3002")+'</p><div class="line"></div>'+z()+q("\u89D2\u5C4F \xB7 \u573A\u5185\u8F6C\u64AD","wall",a.wall.active)+q("\u955C\u5934\u4E0E\u63A5\u89E6\u9634\u5F71","film",a.lens.active)+(a.lens.hdr?q("\u706F\u5149\u8F89\u5149","halo",a.lens.halo):"")+q("\u5FAE\u8DDD\u666F\u6DF1","dof",a.lens.bokeh)+q("\u7A7A\u6C14\u900F\u5149","haze",a.lens.haze)+(o.mode==="orbit"?q("\u5C4B\u9876\u7ED3\u6784","roof",a.roof):"")+'<div class="line"></div><div class="actRow">'+zi("capture","\u62CD\u7167","camera")+zi("share","\u5206\u4EAB","share")+zi("help","\u5E2E\u52A9","info")+'</div><div class="actRow">'+zi("hide","\u9690\u85CF\u754C\u9762","hide")+zi("full","\u5168\u5C4F","full")+"</div>",ue=v.scrollTop;v.innerHTML=N,v.scrollTop=ue;let Ce=Be("programme");Ce.onchange=()=>{let Ge=a.boards.archive;a.boards.select(+Ce.value),Ge&&k(),P()},Ce.onblur=()=>{Ce.value=a.boards.index}}function K(){let R=new URLSearchParams,N=o.seat;R.set("v",o.id),E&&I()&&R.set("fold","1"),R.set("l",a.timeOfDay),_.encode(R),a.water.encode(R),(qr.includes(o.id)||o.id==="dew"||Object.hasOwn(Ws,o.id))&&!R.has("water")&&R.set("water","dry"),a.uniforms.exposure.value&&R.set("ev",a.uniforms.exposure.value),a.timeOfDay==="breaks"&&(R.set("sky",a.uniforms.skyClock.value.toFixed(2)),a.movingSky||R.set("drift",0)),a.boards.archive&&R.set("archive","2025"),a.boards.match?R.set("match","ucl"):a.boards.domestic?R.set("match",a.boards.coventry?"cov":"sun"):(Object.hasOwn(is,o.id)||Object.hasOwn(mn,o.id)||Object.hasOwn(gn,o.id))&&R.set("match","club"),a.boards.pinned&&(R.set("lock","1"),R.set("elapsed",a.boards.elapsed.toFixed(2))),a.wall.active||R.set("tv","0"),R.set("led",a.boards.t.toFixed(2)),a.boards.active||R.set("pause","1"),a.boards.layoutMode.value&&R.set("bands",a.boards.layoutMode.value),N&&(R.set("s",[N.id,N.row,N.no].join(".")),o.standing&&R.set("up","1")),o.mode==="orbit"&&(R.set("o",[o.radius,o.base.x,o.base.z].map(Ah).join(",")),a.roof||R.set("roof","0"));let ue=!o.atPreset();return o.mode!=="orbit"&&!N&&ue&&R.set("p",o.eye.toArray().map(Ah).join(",")),ue&&R.set("a",[o.az,o.tilt,o.fov].map(Ah).join(",")),h&&R.set("seat","1"),Py()+"#"+R.toString().replaceAll("%2C",",")}function oe(){let R=Iy();if(!R.has("v"))return;E=R.get("fold")==="1";let N=Ws[R.get("v")];if(Object.hasOwn(Ws,R.get("v"))&&(R.has("water")||R.set("water","damp"),R.has("l")||R.set("l","night"),!R.has("led")&&!R.has("match")&&!R.has("archive"))){R.has("bands")||R.set("bands","1");let pe=a.boards.defaultCue(N);R.set("led",pe),R.has("lock")||R.set("lock","1")}R.get("v")==="southDusk"&&!R.has("l")&&R.set("l","gold"),R.get("v")==="dew"&&!R.has("water")&&R.set("water","damp"),qr.includes(R.get("v"))&&!R.has("water")&&R.set("water","spray"),a.water.restore(R),a.wall.key="",a.movingSky=R.get("drift")!=="0"&&!o.reduced,a.skyLast=0,a.uniforms.skyClock.value=Ri(+R.get("sky")||0,0,36e5),a.uniforms.exposure.value=Ri(+R.get("ev")||0,-1.4,1.4);let ue=R.get("v"),Ce=R.get("archive")==="2025",Ge=!Ce&&(R.get("match")==="ucl"||!R.has("match")&&Object.hasOwn(gn,ue));Ge&&Object.hasOwn(gn,ue)&&!R.has("led")&&R.set("led",gn[ue]);let ce=!Ce&&(R.get("match")==="cov"||!R.has("match")&&Object.hasOwn(mn,ue)),ut=ce||!Ce&&(R.get("match")==="sun"||!R.has("match")&&Object.hasOwn(is,ue));(Ge||ut||Ge!==a.boards.match||ut!==a.boards.domestic)&&a.boards.competition(Ge,ut,ce);let Ie=ce?mn:is;if(ut&&Object.hasOwn(Ie,ue)&&!R.has("led")&&(R.set("led",Ie[ue]),!R.has("lock")&&ue!=="september"&&ue!=="coventry"&&R.set("lock",1)),ce&&!R.has("l")&&(R.set("l","solar"),R.set("date","2026-09-05"),R.set("minute","761")),(a.boards.archive||Ce&&!Ge)&&a.boards.report(!Ge&&Ce),a.wall.active=R.get("tv")!=="0",a.boards.active=R.get("pause")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,a.boards.lock(!1),R.has("led")){let pe=Ri(+R.get("led")||0,0,a.boards.duration-.001);a.boards.t=pe,a.boards.last=0,a.boards.elapsed=pe,a.boards.paint(pe),R.get("lock")==="1"&&!a.boards.archive&&(a.boards.lock(!0),a.boards.t=pe,a.boards.elapsed=Ri(+R.get("elapsed")||pe,0,36e5),a.boards.paint(pe))}a.boards.layoutMode.value=Ri(Math.round(+R.get("bands"))||0,0,2);let ze=R.get("s")?.split(".").map(Number),L=ze?.length===3?s.lookup.get(ze[0]*1e4+ze[1]*100+ze[2]):null;L?(o.standing=R.get("up")==="1",o.sit(L,!0),h=R.get("seat")==="1",p(h)):Object.hasOwn(s.spots,R.get("v"))&&o.go(R.get("v"),!0);function A(pe){let xe=R.get(pe)?.split(",").map(Number);return xe?.length===3&&xe.every(ie=>Number.isFinite(ie)&&Math.abs(ie)<2200)?xe:null}let Z=A("a"),le=A("o"),ne=A("p");Z&&(o.az=Z[0],o.tilt=Ri(Z[1],-1.57,1.565),o.fov=Ri(Z[2],1.5,103)),o.mode==="orbit"&&le?(o.radius=Ri(le[0],60,1470),o.base.x=Ri(le[1],-125,125),o.base.z=Ri(le[2],-174,174),a.roof!==(R.get("roof")!=="0")&&a.setRoof(R.get("roof")!=="0")):!L&&ne&&ne[1]>.018&&ne[1]<330&&Math.abs(ne[0])<501&&Math.abs(ne[2])<501&&o.eye.fromArray(ne),R.get("l")==="solar"?_.restore(R):re(R.get("l")||(Ge?"night":Object.hasOwn(mn,ue)?"day":sh(ue))),X(),P()}function ae(R){if(_.playing&&_.stop(),l===R){W();return}l||(f=document.activeElement),o.tour&&!o.held&&(o.held=!0),ge(),l=R,M.hidden=!1,Be("dimmer").hidden=!1,M.classList.toggle("right",["settings","help","share","capture"].includes(R)),Be("panelTitle").textContent={map:"\u9009\u62E9\u5EA7\u4F4D",views:"\u5207\u6362\u673A\u4F4D",settings:"\u753B\u9762\u8BBE\u7F6E",help:"\u6E38\u89C8\u6307\u5357",share:"\u5206\u4EAB\u5F53\u524D\u89C6\u89D2",capture:"\u62CD\u6444\u7403\u573A"}[R],M.querySelector(".viewTools")?.remove(),v.replaceChildren(),R==="map"&&(!u&&o.id==="northbox"?b.id=236:!u&&o.id==="southdeck"?b.id=115:!u&&["upperWalk","upperExit","upperDoor","southUpper","southName","letterSide","southMark","upperReturn"].includes(o.id)&&(b.id=o.id==="upperReturn"?305:o.id==="southMark"?318:316),b.draw(o.seat||u)),R==="views"&&hd(v,s,o.id),R==="settings"&&k(),R==="help"&&(v.innerHTML=Ey,Be("terms").textContent=Be("acknowledgments")?.textContent||""),R==="share"&&Xh({url:K(),w:a,host:v,inline:Qi,btn:zi,copy:qd,toast:Ht}),v.scrollTop=0,X()}async function me(R){if(Cy.includes(R)&&!(a.quality===R&&R!=="high"))try{let N=a.setQuality(R);l==="settings"&&k(),await N,a.quality===R&&Ht(R==="high"?"4K \u6750\u8D28\u5DF2\u8F7D\u5165":R==="low"?"\u5DF2\u5207\u6362\u81F3\u6D41\u7545\u6A21\u5F0F":"\u5DF2\u5207\u6362\u81F3\u81EA\u52A8\u753B\u8D28")}catch{console.warn("High detail maps unavailable"),Ht("\u6709\u9AD8\u6E05\u6750\u8D28\u672A\u8F7D\u5165\uFF0C\u6B63\u5728\u4F7F\u7528\u57FA\u7840\u6750\u8D28\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{l==="settings"&&k(),P()}}function Le(R){R==="roof"?a.setRoof(!a.roof):R==="drift"?(a.movingSky=!a.movingSky,a.skyLast=0):R==="ads"?(a.boards.active=!a.boards.active,a.boards.last=0):R==="lock"?a.boards.lock(!a.boards.pinned):R==="wall"?(a.wall.active=!a.wall.active,a.wall.key=""):R==="turf"?a.grass.active=!a.grass.active:R==="dof"?a.lens.bokeh=!a.lens.bokeh:R==="film"?a.lens.active=!a.lens.active:R==="halo"?a.lens.halo=!a.lens.halo:R==="haze"&&(a.lens.haze=!a.lens.haze),["film","haze","halo","dof"].includes(R)&&a.quality==="low"&&Ht("\u5207\u56DE\u81EA\u52A8\u6216\u8D85\u6E05\u753B\u8D28\u5373\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),["film","haze","halo","dof"].includes(R)&&a.compact&&a.quality==="auto"&&Ht("\u5728\u89E6\u5C4F\u8BBE\u5907\u4E0A\u9009\u62E9\u8D85\u6E05\u753B\u8D28\u53EF\u67E5\u770B\u955C\u5934\u6548\u679C"),l==="settings"&&k(),X(),P()}async function Fe(){W(),o.tour&&(o.held=!0),X(),Ht("\u6B63\u5728\u751F\u6210\u65E0\u754C\u9762\u7167\u7247\u2026"),await Vr();let R=a.renderer,N=new Xe;R.getDrawingBufferSize(N);let ue=a.compact?2290:3840;ue=Math.min(ue,R.capabilities.maxTextureSize);let Ce=Math.min(3.6,ue/Math.max(n.clientWidth,n.clientHeight)),Ge=R.getPixelRatio(),ce;try{Ce>Ge&&R.setPixelRatio(Ce),o.update(performance.now()),a.draw(),ce=await new Promise(L=>n.toBlob(L,"image/jpeg",.96))}finally{R.setPixelRatio(Ge),a.size(),P()}if(!ce){Ht("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247");return}w&&URL.revokeObjectURL(w),w=URL.createObjectURL(ce);let Ie="Etihad-"+(o.seat?"seat-"+[o.seat.id,o.seat.row,o.seat.no].join("-"):o.id)+"-"+a.timeOfDay+".jpg",ze=document.createElement("a");ze.href=w,ze.download=Ie,a.compact?(ae("capture"),v.innerHTML='<img alt="\u5F53\u524D\u7403\u573A\u89C6\u89D2" class="preview"><div class="actRow">'+zi("download","\u4FDD\u5B58\u7167\u7247","camera")+'</div><p class="small">\u4E5F\u53EF\u4EE5\u957F\u6309\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C\u3002</p>',v.querySelector("img").src=w,v.querySelector("button").onclick=()=>ze.click()):ze.click(),Ht("\u5DF2\u62CD\u6444 "+(o.seat?Sl(o.seat):Hs[o.id]?.[0]||"\u7403\u573A"))}async function Re(){try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():document.documentElement.webkitRequestFullscreen?document.documentElement.webkitRequestFullscreen():(p(!0),Ht("\u5DF2\u9690\u85CF\u64CD\u4F5C\u680F\u3002\u70B9\u53F3\u4E0B\u89D2\u53EF\u6062\u590D\u3002"))}catch{p(!0),Ht("\u5DF2\u5207\u6362\u81F3\u65E0\u754C\u9762\u89C6\u56FE")}}function et(R){if(as(),nn(),R==="suiteStep"&&V[o.id])return j(V[o.id][0]);if(R==="solar"){_.shown?_.close():(o.tour&&c.stop(),_.open()),X(),P();return}if(R==="fold"&&I()){E=!E,X(),P();return}if(R==="close")return W();if(R==="ev0"){a.uniforms.exposure.value=0,k(),P();return}if(R==="freeze"){a.water.paused=!a.water.paused,a.water.last=0,k(),P();return}if(R==="startJet")return j("jet");if(R==="club"||R==="cup"||R==="premier"||R==="cov"||R==="sun"){let N=R==="cup",ue=R==="premier"||R==="cov"||R==="sun",Ce=R==="cov"||R==="premier"&&a.boards.coventry;(a.boards.match!==N||a.boards.domestic!==ue||Ce!==a.boards.coventry||a.boards.archive)&&(a.boards.competition(N,ue,Ce),a.wall.key="",N&&re("night")),k(),X(),P();return}if(R==="archive"){let N=!a.boards.archive;a.boards.report(N),a.wall.key="",N?(a.boards.layoutMode.value=0,j("home"),re("night"),Ht("2024/25 \u5E74\u62A5\u573A\u666F \xB7 \u573A\u8FB9 QNET\uFF0C\u73AF\u5C4F Midea",4e3)):(k(),P(),Ht("\u5DF2\u6062\u590D\u5E38\u89C4\u5E7F\u544A\u7F16\u6392"));return}if(R==="adBefore"||R==="adNext"){let N=a.boards.archive;a.boards.change(R==="adNext"?1:-1),N&&k(),P();return}if(["adAuto","adSingle","adDouble"].includes(R)){a.boards.layoutMode.value=["adAuto","adSingle","adDouble"].indexOf(R),k(),P();return}if(R==="help"||R==="share")return ae(R);if(R==="mapSeat")return ae("map");if(R==="copy")return qd(Be("shareField").value).then(N=>{N?Ht("\u89C6\u89D2\u5DF2\u590D\u5236"):(Be("shareField").select(),Ht("\u5DF2\u9009\u4E2D\u89C6\u89D2\uFF0C\u8BF7\u624B\u52A8\u590D\u5236"))});if(R==="openCode"){let N=Be("shareCode").value.trim();if(!N.includes("#v=")||N.length>620){Ht("\u8BF7\u586B\u5165\u5B8C\u6574\u7684\u89C6\u89D2\u7801");return}let ue=N.slice(N.indexOf("#"));W(),ue===location.hash?oe():location.hash=ue;return}if(R==="capture")return Fe().catch(()=>Ht("\u65E0\u6CD5\u5BFC\u51FA\u7167\u7247\uFF0C\u53EF\u4EE5\u5C1D\u8BD5\u6D41\u7545\u753B\u8D28"));if(R==="full")return W(),Re();if(R==="hide"){W(),O(),p(!document.body.classList.contains("clean"));return}if(R==="immerse")return De();if(R==="aerial"||R==="home")return j(R);if(R==="tour"){_.close(),W(),O(),o.tour?c.stop():c.start();return}if(R==="hold"){o.held=!o.held,Be("flash").style.opacity=0,X(),P();return}if(R==="prev"||R==="next"){c.show(c.index+(R==="prev"?-1:1)),Be("flash").style.opacity=0;return}if(R==="in"||R==="out")return o.zoom(R==="in"?-.215:.215);if(R==="reset"){o.reset(),X();return}if(R==="roof")return Le("roof");if(["left","right","forward","back"].includes(R))return ee(R);if(R==="stand"&&o.seat){o.standing=!o.standing,o.sit(o.seat),X();return}}v.addEventListener("input",R=>{R.target.id==="compensate"&&(a.uniforms.exposure.value=+R.target.value,Be("evReadout").textContent=(+R.target.value).toFixed(1)+" EV",P())}),document.addEventListener("click",R=>{let N=R.target.closest("button");if(!N)return;let ue=N.dataset;if(ue.led)return T.action(ue.led);if(ue.act)return et(ue.act);if(ue.panel)return ae(ue.panel);if(ue.time)return re(ue.time);if(ue.spot)return j(ue.spot);if(ue.ground||ue.zone){a.water.set(ue.ground||"spray",+(ue.zone??a.water.zone)),a.wall.key="",k(),P();return}if(ue.quality)return me(ue.quality);if(ue.toggle)return Le(ue.toggle)}),Be("dimmer").onclick=W,n.oncontextmenu=R=>R.preventDefault();let pt=!1,ht=null,Xt=0,mt=o.pointers;function Pt(){let[R,N]=[...mt.values()];return{x:(R.x+N.x)/2,y:(R.y+N.y)/2,d:Math.max(1,Math.hypot(R.x-N.x,R.y-N.y))}}function Ft(R,N){if(h||o.tour||document.body.classList.contains("clean")||o.tween||l)return;let ue=o.pick(R,N);if(!ue)return nn();let Ce=Be("seatHover");if(ue.b<55||ue.a<72||ue.a>innerWidth-72)return nn();Ce.hidden=!1,Ce.style.left=ue.a+"px",Ce.style.top=ue.b-18+"px",Ce.firstElementChild.textContent=Sl(ue.p),n.classList.add("seat")}n.addEventListener("pointerdown",R=>{R.button!==0&&R.button!==2||(n.focus({preventScroll:!0}),n.setPointerCapture(R.pointerId),mt.size?pt=!0:(pt=!1,ht={x:R.clientX,y:R.clientY,t:performance.now()}),nn(),mt.set(R.pointerId,{x:R.clientX,y:R.clientY}))}),n.addEventListener("pointermove",R=>{let N=R.clientX,ue=R.clientY,Ce=mt.get(R.pointerId);if(!Ce){R.pointerType==="mouse"&&performance.now()-Xt>48&&(Xt=performance.now(),Ft(N,ue));return}ht&&Math.hypot(ht.x-N,ht.y-ue)>4.5&&(pt=!0);let Ge=mt.size===2,ce=Ge?Pt():null;if(mt.set(R.pointerId,{x:N,y:ue}),!!pt)if(as(),Ge){let ut=Pt();o.mode==="orbit"&&o.pan(ut.x-ce.x,ut.y-ce.y),o.zoom(Math.log(ce.d/ut.d),ce,ut)}else mt.size===1&&(R.buttons&2||R.shiftKey?o.pan(N-Ce.x,ue-Ce.y):o.rotate(N-Ce.x,ue-Ce.y))}),n.addEventListener("pointerup",R=>{let N=ht&&!pt&&mt.size===1&&performance.now()-ht.t<520&&R.button===0;if(mt.delete(R.pointerId),mt.size||(ht=null),N&&!h&&!o.tour&&!o.tween){let ue=o.pick(R.clientX,R.clientY);ue&&ue.p!==o.seat&&Y(ue.p)}}),n.addEventListener("pointercancel",ge),n.addEventListener("pointerleave",nn),n.addEventListener("wheel",R=>{R.preventDefault(),as(),nn(),o.zoom(Ri(R.deltaY*(R.deltaMode===1?.03:R.ctrlKey?.011:.00119),-.39,.39),{x:R.clientX,y:R.clientY})},{passive:!1}),addEventListener("keydown",R=>{if(R.key==="Escape"){l?W():_.shown&&!h?_.close():h?O():document.body.classList.contains("clean")?p(!1):o.tour?c.stop():o.go("home");return}if(l||R.ctrlKey||R.altKey||R.metaKey||R.target.matches("input,select,textarea"))return;if(R.key==="/"&&!h){R.preventDefault(),ae("views"),Be("findView").focus();return}if(Ry.includes(R.key)){R.preventDefault(),S.add(R.key),as(),nn(),P();return}if(R.key===" "&&R.target.matches("button:focus-visible"))return;let N=R.key.toLowerCase(),ue={r:"reset",g:"solar",h:"hide",f:"full","+":"in","=":"in","-":"out",a:"left",d:"right",s:"back",w:"forward"," ":"stand"}[N];ue?(R.preventDefault(),(!R.repeat||["in","out"].includes(ue))&&et(ue)):Th[+N-1]&&re(Th[+N-1])}),addEventListener("keyup",R=>S.delete(R.key)),addEventListener("blur",ge),addEventListener("hashchange",()=>{W(),O(),o.stop(),oe()}),addEventListener("resize",()=>{let R=o.atPreset(),N=a.camera.aspect;a.size(),R&&Math.abs(N-a.camera.aspect)>1e-4&&o.apply(o.aim(o.preset(o.id))),o.mode==="orbit"&&!o.tween&&(o.radius=Math.max(o.radius,213/a.camera.aspect)),X(),P()}),document.addEventListener("visibilitychange",()=>{ge(),x=0,a.boards.last=0,a.water.last=0,clearTimeout(y),document.hidden||P()}),oe(),X(),o.update(performance.now()),a.draw(),jr(1),await Vr(),document.body.dataset.ready="yes",Be("loading").style.opacity=0,setTimeout(()=>Be("loading").hidden=!0,375),setTimeout(as,7200),P(),globalThis.STADIUM_CHECK&&globalThis.STADIUM_CHECK({w:a,nav:o,tour:c,dial:_,plan:b,positionURL:K,restore:oe,travel:j,draw:P,refresh:X,enterSeat:Y})}Dy().catch(n=>{document.body.dataset.ready="error",Be("loading").hidden=!1,Be("loading").style.opacity="1",Be("loadText").textContent="\u7403\u573A\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u56FE\u5F62\u52A0\u901F\u6216\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",Be("retry").hidden=!1,console.error(n?.stack||n?.message||"Loading interrupted")});})();
