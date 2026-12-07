var Yx=Object.defineProperty;var Cs=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Jx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},$x=(n,e)=>{for(var t in e)Yx(n,t,{get:e[t],enumerable:!0})};function Zx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ag(){let n=oa("canvas");return n.style.display="block",n}function Mo(...n){let e="THREE."+n.shift();ca?ca("log",e,...n):console.log(e,...n)}function og(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=og(n);let e="THREE."+n.shift();if(ca)ca("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=og(n);let e="THREE."+n.shift();if(ca)ca("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mr(...n){let e=n.join(" ");e in kp||(kp[e]=!0,Pe(...n))}function cg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Oi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function _d(n,e){return(n%e+e)%e}function eb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tb(n,e,t){return n!==e?(t-n)/(e-n):0}function _o(n,e,t){return(1-t)*n+t*e}function nb(n,e,t,i){return _o(n,e,1-Math.exp(-t*i))}function ib(n,e=1){return e-Math.abs(_d(n,e*2)-e)}function sb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ab(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ob(n,e){return n+Math.random()*(e-n)}function cb(n){return n*(.5-Math.random())}function lb(n){n!==void 0&&(Bp=n);let e=Bp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hb(n){return n*bo}function ub(n){return n*br}function db(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*x,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*x,o*l);break;case"ZYZ":n.set(c*x,c*p,o*h,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(n,e){if(e.constructor===Float32Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Md(n,e){if(e.constructor===Float32Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function mb(){let n={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vn]:{primaries:e,whitePoint:i,transfer:yo,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),n}function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}function vu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Ru(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hr.fromArray(n,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),c=e.dot(hr),l=t.dot(hr),h=i.dot(hr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function $p(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Ib(n,e,t,i,s,r,a,o){let c;if(e.side===Sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ni,o),c===null)return null;$c.copy(o),$c.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($c);return l<t.near||l>t.far?null:{distance:l,point:$c.clone(),object:n}}function Zc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,jc),n.getVertexPosition(c,Kc),n.getVertexPosition(l,Yc);let h=Ib(n,e,t,i,jc,Kc,Yc,em);if(h){let d=new N;Us.getBarycoord(em,jc,Kc,Yc,d),s&&(h.uv=Us.getInterpolatedAttribute(s,o,c,l,d,new Ve)),r&&(h.uv1=Us.getInterpolatedAttribute(r,o,c,l,d,new Ve)),a&&(h.normal=Us.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};Us.getNormal(jc,Kc,Yc,f.normal),h.face=f,h.barycoord=d}return h}function il(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),t.distanceSqToSegment(yl,Ml,Uu,hm)>i)return;Uu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Uu);if(!(l<e.near||l>e.far))return{distance:l,point:hm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function pm(n,e,t,i,s,r,a){let o=Hu.distanceSqToPoint(n);if(o<t){let c=new N;Hu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mm(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Cr(n[t]);for(let s in i)e[s]=i[s]}return e}function mm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ub(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}function Fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Bb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function gm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function zb(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}function dg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Hb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Gb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=dg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Hb(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function xm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function bm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Vb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return zs;case"color":return Bo;case"quaternion":return ls;case"bool":case"boolean":return os;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Wb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vb(n.type);if(n.times===void 0){let i=[],s=[];zb(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),xo(n.settings)&&(t.settings={inTangents:Fs(n.settings.inTangents,Float32Array),outTangents:Fs(n.settings.outTangents,Float32Array)}),t}function _m(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Tm(n,e){return n.distance-e.distance}function ju(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ju(r[a],e,t,!0)}}function wd(n,e,t,i){let s=e_(i);switch(t){case ud:return n*e;case Hl:return n*e/s.components*s.byteLength;case Gl:return n*e/s.components*s.byteLength;case Gs:return n*e*2/s.components*s.byteLength;case Vl:return n*e*2/s.components*s.byteLength;case dd:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case Wl:return n*e*4/s.components*s.byteLength;case Ko:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Kl:return Math.max(n,16)*Math.max(e,8)/4;case ql:case jl:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case Jl:case Zl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $l:case Zo:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bh:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qo:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e_(n){switch(n){case Nn:case od:return{byteLength:1,components:1};case Ca:case cd:case Si:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case Mi:case kl:case Hn:return{byteLength:4,components:1};case ld:case hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var wm,Yu,Am,jo,Rm,Sa,ni,Sn,mn,Er,Ea,fs,Ju,$u,Cm,Tr,Pm,Im,Lm,Dm,Nm,Fm,Um,Om,Zu,Qu,km,Bm,zm,Hm,Gm,Vm,Wm,qm,Xm,hl,ul,dl,sa,fl,pl,ml,gl,Fl,jm,Km,Ui,ed,td,nd,Ta,id,sd,rd,Bu,Ym,ad,wr,wa,Aa,Ul,kn,ei,ra,Lt,Ol,Ar,qt,Ra,ii,Nn,od,cd,Ca,kl,Mi,Hn,Si,Bl,zl,Rr,ld,hd,ud,dd,si,ns,ps,Hl,Gl,Gs,Vl,Wl,Ko,Yo,Jo,$o,ql,Xl,jl,Kl,Yl,Jl,$l,Zl,Ql,Zo,eh,th,nh,ih,sh,rh,ah,oh,ch,lh,hh,uh,dh,fh,ph,mh,gh,xh,bh,_h,Qo,vh,ec,tc,Jm,gr,xr,cl,zu,fr,pr,vo,yh,$m,fd,nc,Pa,Zm,ic,Qm,ms,lt,vn,yo,ht,ll,eg,tg,ng,ig,pd,sg,rg,md,gd,xd,bd,ti,aa,kp,ca,lg,vi,dn,Bp,bo,br,Sh,Ve,Bt,N,mu,zp,He,gu,Hp,Gp,Je,Vr,xl,gb,la,xb,bu,Xt,pt,bl,Bn,So,_l,ze,Wr,gi,bb,_b,Ps,Oc,Un,Vp,Wp,Pn,ha,vb,qp,qr,Yi,kc,co,yb,Mb,Xp,jp,Kp,Yp,Sb,Xr,_u,Et,St,Eb,ua,hg,Is,Bc,Re,fn,Eo,_r,xi,Ji,yu,$i,jr,Kr,Jp,Mu,Su,Eu,Tu,wu,Au,Us,Dt,Zi,bi,zc,Yr,Jr,$r,Ls,Ds,lr,lo,Hc,Gc,hr,kt,Vc,Tb,rn,To,wo,ot,wb,ho,Cu,In,Ab,Qn,Pu,Zr,On,uo,en,Nt,da,_n,fa,Iu,Rb,Cb,_i,Pb,yn,Qi,Lu,Wc,qc,Os,Xe,Zp,ur,Xc,Qp,jc,Kc,Yc,Du,Jc,em,$c,Se,fo,tm,nm,Lb,im,Qc,Nu,sm,Fu,Ao,pa,ma,rm,Db,Ro,is,Qr,am,el,om,Nb,po,mo,vr,dr,Fb,tl,ks,cm,vl,Bs,yl,Ml,lm,go,nl,Uu,hm,ss,um,dm,Co,Po,ga,fm,Hu,sl,rl,Io,Lo,zn,rs,Do,No,jt,Fo,xa,Uo,Sl,Oo,pn,yi,Ln,ug,Ob,kb,Di,El,as,Mn,Rt,Tl,wl,Ni,Al,ko,Rl,Cl,Dn,os,Bo,cs,Pl,ls,hs,zs,yr,Li,ba,fg,Fi,es,Gu,_a,ea,Il,zo,Hs,va,Ou,vm,ym,ya,al,ol,Ii,Ho,Ns,Mm,Sm,It,Vu,Go,Wu,Mr,Sr,qu,us,Vo,ds,ku,Wo,ta,na,Ma,Ll,Dl,Ed,qb,Td,Xb,jb,Kb,Yb,Jb,$b,Zb,Xu,mt,Nl,Qb,qo,Em,Xo,Ku,Ad=Cs(()=>{wm=0,Yu=1,Am=2,jo=1,Rm=2,Sa=3,ni=0,Sn=1,mn=2,Er=0,Ea=1,fs=2,Ju=3,$u=4,Cm=5,Tr=100,Pm=101,Im=102,Lm=103,Dm=104,Nm=200,Fm=201,Um=202,Om=203,Zu=204,Qu=205,km=206,Bm=207,zm=208,Hm=209,Gm=210,Vm=211,Wm=212,qm=213,Xm=214,hl=0,ul=1,dl=2,sa=3,fl=4,pl=5,ml=6,gl=7,Fl=0,jm=1,Km=2,Ui=0,ed=1,td=2,nd=3,Ta=4,id=5,sd=6,rd=7,Bu="attached",Ym="detached",ad=300,wr=301,wa=302,Aa=303,Ul=304,kn=1e3,ei=1001,ra=1002,Lt=1003,Ol=1004,Ar=1005,qt=1006,Ra=1007,ii=1008,Nn=1009,od=1010,cd=1011,Ca=1012,kl=1013,Mi=1014,Hn=1015,Si=1016,Bl=1017,zl=1018,Rr=1020,ld=35902,hd=35899,ud=1021,dd=1022,si=1023,ns=1026,ps=1027,Hl=1028,Gl=1029,Gs=1030,Vl=1031,Wl=1033,Ko=33776,Yo=33777,Jo=33778,$o=33779,ql=35840,Xl=35841,jl=35842,Kl=35843,Yl=36196,Jl=37492,$l=37496,Zl=37488,Ql=37489,Zo=37490,eh=37491,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,ah=37813,oh=37814,ch=37815,lh=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,xh=36495,bh=36283,_h=36284,Qo=36285,vh=36286,ec=2200,tc=2201,Jm=2202,gr=2300,xr=2301,cl=2302,zu=2303,fr=2400,pr=2401,vo=2402,yh=2500,$m=2501,fd=0,nc=1,Pa=2,Zm=3200,ic=0,Qm=1,ms="",lt="srgb",vn="srgb-linear",yo="linear",ht="srgb",ll=7680,eg=519,tg=512,ng=513,ig=514,pd=515,sg=516,rg=517,md=518,gd=519,xd=35044,bd="300 es",ti=2e3,aa=2001;kp={},ca=null;lg={[hl]:hl,[dl]:ml,[fl]:fl,[sa]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:sa},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bp=1234567,bo=Math.PI/180,br=180/Math.PI;Sh={DEG2RAD:bo,RAD2DEG:br,generateUUID:Oi,clamp:Qe,euclideanModulo:_d,mapLinear:eb,inverseLerp:tb,lerp:_o,damp:nb,pingpong:ib,smoothstep:sb,smootherstep:rb,randInt:ab,randFloat:ob,randFloatSpread:cb,seededRandom:lb,degToRad:hb,radToDeg:ub,isPowerOfTwo:db,ceilPowerOfTwo:fb,floorPowerOfTwo:vd,setQuaternionFromProperEuler:pb,normalize:Md,denormalize:yd},Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(d!==S||c!==f||l!==p||h!==x){let g=c*f+l*p+h*x+d*S;g<0&&(f=-f,p=-p,x=-x,S=-S,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b,c=c*m+f*o,l=l*m+p*o,h=h*m+x*o,d=d*m+S*o}else{c=c*m+f*o,l=l*m+p*o,h=h*m+x*o,d=d*m+S*o;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*p-l*f,e[t+1]=c*x+h*f+l*d-o*p,e[t+2]=l*x+h*p+o*f-c*d,e[t+3]=h*x-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),f=c(i/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d-f*p*x;break;case"YXZ":this._x=f*h*d+l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d+f*p*x;break;case"ZXY":this._x=f*h*d-l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d-f*p*x;break;case"ZYX":this._x=f*h*d-l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d+f*p*x;break;case"YZX":this._x=f*h*d+l*p*x,this._y=l*p*d+f*h*x,this._z=l*h*x-f*p*d,this._w=l*h*d-f*p*x;break;case"XZY":this._x=f*h*d-l*p*x,this._y=l*p*d-f*h*x,this._z=l*h*x+f*p*d,this._w=l*h*d+f*p*x;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new N,zp=new Bt,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],p=i[5],x=i[8],S=s[0],g=s[3],m=s[6],M=s[1],b=s[4],u=s[7],y=s[2],T=s[5],_=s[8];return r[0]=a*S+o*M+c*y,r[3]=a*g+o*b+c*T,r[6]=a*m+o*u+c*_,r[1]=l*S+h*M+d*y,r[4]=l*g+h*b+d*T,r[7]=l*m+h*u+d*_,r[2]=f*S+p*M+x*y,r[5]=f*g+p*b+x*T,r[8]=f*m+p*u+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,x=t*d+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=d*S,e[1]=(s*l-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=f*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*c-l*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new He,Hp=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je=mb();xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=oa("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gb=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xu(s[a].image)):r.push(xu(s[a]))}else r=xu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};xb=0,bu=new N,Xt=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=qt,a=ii,o=si,c=Nn,l=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=Oi(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=ad;Xt.DEFAULT_ANISOTROPY=1;pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],x=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,u=(p+1)/2,y=(m+1)/2,T=(h+f)/4,_=(d+S)/4,E=(x+g)/4;return b>u&&b>y?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=_/i):u>y?u<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(u),i=T/s,r=E/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=_/r,s=E/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(d-S)/M,this.z=(f-h)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},So=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_l=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ze=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,d,f,p,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,f,p,x,S,g)}set(e,t,i,s,r,a,o,c,l,h,d,f,p,x,S,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=x,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*d,x=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=f-S*l,t[9]=-o*c,t[2]=S-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*d,x=l*h,S=l*d;t[0]=f+S*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=S+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*d,x=l*h,S=l*d;t[0]=f-S*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=S-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*d,x=o*h,S=o*d;t[0]=c*h,t[4]=x*l-p,t[8]=f*l+S,t[1]=c*d,t[5]=S*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=S-f*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+x,t[10]=f-S*d}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+S,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=S*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bb,e,_b)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ps.crossVectors(i,Un),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ps.crossVectors(i,Un)),Ps.normalize(),Oc.crossVectors(Un,Ps),s[0]=Ps.x,s[4]=Oc.x,s[8]=Un.x,s[1]=Ps.y,s[5]=Oc.y,s[9]=Un.y,s[2]=Ps.z,s[6]=Oc.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],p=i[13],x=i[2],S=i[6],g=i[10],m=i[14],M=i[3],b=i[7],u=i[11],y=i[15],T=s[0],_=s[4],E=s[8],L=s[12],R=s[1],P=s[5],O=s[9],F=s[13],I=s[2],k=s[6],B=s[10],H=s[14],ee=s[3],X=s[7],J=s[11],ie=s[15];return r[0]=a*T+o*R+c*I+l*ee,r[4]=a*_+o*P+c*k+l*X,r[8]=a*E+o*O+c*B+l*J,r[12]=a*L+o*F+c*H+l*ie,r[1]=h*T+d*R+f*I+p*ee,r[5]=h*_+d*P+f*k+p*X,r[9]=h*E+d*O+f*B+p*J,r[13]=h*L+d*F+f*H+p*ie,r[2]=x*T+S*R+g*I+m*ee,r[6]=x*_+S*P+g*k+m*X,r[10]=x*E+S*O+g*B+m*J,r[14]=x*L+S*F+g*H+m*ie,r[3]=M*T+b*R+u*I+y*ee,r[7]=M*_+b*P+u*k+y*X,r[11]=M*E+b*O+u*B+y*J,r[15]=M*L+b*F+u*H+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],p=e[14],x=e[3],S=e[7],g=e[11],m=e[15],M=c*p-l*f,b=o*p-l*d,u=o*f-c*d,y=a*p-l*h,T=a*f-c*h,_=a*d-o*h;return t*(S*M-g*b+m*u)-i*(x*M-g*y+m*T)+s*(x*b-S*y+m*_)-r*(x*u-S*T+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],p=e[11],x=e[12],S=e[13],g=e[14],m=e[15],M=t*o-i*a,b=t*c-s*a,u=t*l-r*a,y=i*c-s*o,T=i*l-r*o,_=s*l-r*c,E=h*S-d*x,L=h*g-f*x,R=h*m-p*x,P=d*g-f*S,O=d*m-p*S,F=f*m-p*g,I=M*F-b*O+u*P+y*R-T*L+_*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(o*F-c*O+l*P)*k,e[1]=(s*O-i*F-r*P)*k,e[2]=(S*_-g*T+m*y)*k,e[3]=(f*T-d*_-p*y)*k,e[4]=(c*R-a*F-l*L)*k,e[5]=(t*F-s*R+r*L)*k,e[6]=(g*u-x*_-m*b)*k,e[7]=(h*_-f*u+p*b)*k,e[8]=(a*O-o*R+l*E)*k,e[9]=(i*R-t*O-r*E)*k,e[10]=(x*T-S*u+m*M)*k,e[11]=(d*u-h*T-p*M)*k,e[12]=(o*L-a*P-c*E)*k,e[13]=(t*P-i*L+s*E)*k,e[14]=(S*b-x*y-g*M)*k,e[15]=(h*y-d*b+f*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,x=r*d,S=a*h,g=a*d,m=o*d,M=c*l,b=c*h,u=c*d,y=i.x,T=i.y,_=i.z;return s[0]=(1-(S+m))*y,s[1]=(p+u)*y,s[2]=(x-b)*y,s[3]=0,s[4]=(p-u)*T,s[5]=(1-(f+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(x+b)*_,s[9]=(g-M)*_,s[10]=(1-(f+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let l=1/a,h=1/o,d=1/c;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===ti)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===aa)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===ti)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===aa)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wr=new N,gi=new ze,bb=new N(0,0,0),_b=new N(1,1,1),Ps=new N,Oc=new N,Un=new N,Vp=new ze,Wp=new Bt,Pn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vb=0,qp=new N,qr=new Bt,Yi=new ze,kc=new N,co=new N,yb=new N,Mb=new Bt,Xp=new N(1,0,0),jp=new N(0,1,0),Kp=new N(0,0,1),Yp={type:"added"},Sb={type:"removed"},Xr={type:"childadded",child:null},_u={type:"childremoved",child:null},Et=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Pn,i=new Bt,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new He}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(jp,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,t){return qp.copy(e).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(jp,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kc.copy(e):kc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(co,kc,this.up):Yi.lookAt(kc,co,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Yi),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sb),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yp),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,yb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new N(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;St=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eb={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,i),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Bc={h:0,s:0,l:0};Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=_d(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=vu(a,r,e+1/3),this.g=vu(a,r,e),this.b=vu(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let i=hg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Je.workingToColorSpace(fn.copy(this),e),Math.round(Qe(fn.r*255,0,255))*65536+Math.round(Qe(fn.g*255,0,255))*256+Math.round(Qe(fn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=lt){Je.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(Bc);let i=_o(Is.h,Bc.h,t),s=_o(Is.s,Bc.s,t),r=_o(Is.l,Bc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Re;Re.NAMES=hg;Eo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_r=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new N,Ji=new N,yu=new N,$i=new N,jr=new N,Kr=new N,Jp=new N,Mu=new N,Su=new N,Eu=new N,Tu=new pt,wu=new pt,Au=new pt,Us=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Ji.subVectors(i,t),yu.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Ji),c=xi.dot(yu),l=Ji.dot(Ji),h=Ji.dot(yu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Tu.setScalar(0),wu.setScalar(0),Au.setScalar(0),Tu.fromBufferAttribute(e,t),wu.fromBufferAttribute(e,i),Au.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tu,r.x),a.addScaledVector(wu,r.y),a.addScaledVector(Au,r.z),a}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Ji.subVectors(e,t),xi.cross(Ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;jr.subVectors(s,i),Kr.subVectors(r,i),Mu.subVectors(e,i);let c=jr.dot(Mu),l=Kr.dot(Mu);if(c<=0&&l<=0)return t.copy(i);Su.subVectors(e,s);let h=jr.dot(Su),d=Kr.dot(Su);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(jr,a);Eu.subVectors(e,r);let p=jr.dot(Eu),x=Kr.dot(Eu);if(x>=0&&p<=x)return t.copy(r);let S=p*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Kr,o);let g=h*x-p*d;if(g<=0&&d-h>=0&&p-x>=0)return Jp.subVectors(r,s),o=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(Jp,o);let m=1/(g+S+f);return a=S*m,o=f*m,t.copy(i).addScaledVector(jr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zc.copy(i.boundingBox)),zc.applyMatrix4(e.matrixWorld),this.union(zc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Hc.subVectors(this.max,lo),Yr.subVectors(e.a,lo),Jr.subVectors(e.b,lo),$r.subVectors(e.c,lo),Ls.subVectors(Jr,Yr),Ds.subVectors($r,Jr),lr.subVectors(Yr,$r);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-lr.z,lr.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,lr.z,0,-lr.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-lr.y,lr.x,0];return!Ru(t,Yr,Jr,$r,Hc)||(t=[1,0,0,0,1,0,0,0,1],!Ru(t,Yr,Jr,$r,Hc))?!1:(Gc.crossVectors(Ls,Ds),t=[Gc.x,Gc.y,Gc.z],Ru(t,Yr,Jr,$r,Hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,zc=new Dt,Yr=new N,Jr=new N,$r=new N,Ls=new N,Ds=new N,lr=new N,lo=new N,Hc=new N,Gc=new N,hr=new N;kt=new N,Vc=new Ve,Tb=0,rn=class extends vi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}},To=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},wo=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ot=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},wb=new Dt,ho=new N,Cu=new N,In=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(Cu)),this.expandByPoint(ho.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ab=0,Qn=new ze,Pu=new Et,Zr=new N,On=new Dt,uo=new Dt,en=new N,Nt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zx(e)?wo:To)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(On.min,uo.min),On.expandByPoint(en),en.addVectors(On.max,uo.max),On.expandByPoint(en)):(On.expandByPoint(uo.min),On.expandByPoint(uo.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(Zr.fromBufferAttribute(e,l),en.add(Zr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new N,c[L]=new N;let h=new N,d=new N,f=new N,p=new Ve,x=new Ve,S=new Ve,g=new N,m=new N;function M(L,R,P){l[L]=l[R]=l[P]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),S.fromBufferAttribute(r,P),d.sub(h),f.sub(h),x.sub(p),S.sub(p);let O=1/(x.x*S.y-S.x*x.y);isFinite(O)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar(O),m.copy(f).multiplyScalar(x.x).addScaledVector(d,-S.x).multiplyScalar(O),o[L].add(g),o[R].add(g),o[P].add(g),c[L].add(m),c[R].add(m),c[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,R=b.length;L<R;++L){let P=b[L],O=P.start,F=P.count;for(let I=O,k=O+F;I<k;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let u=new N,y=new N,T=new N,_=new N;function E(L){T.fromBufferAttribute(s,L),_.copy(T);let R=o[L];u.copy(R),u.sub(T.multiplyScalar(T.dot(R))).normalize(),y.crossVectors(_,R);let O=y.dot(c[L])<0?-1:1;a.setXYZW(L,u.x,u.y,u.z,O)}for(let L=0,R=i.count;L<R;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let m=0;m<h;m++)f[x++]=l[p++]}return new rn(f,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xd,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$p(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};_n=new N,fa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Mh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.data.array)}},Iu=new N,Rb=new N,Cb=new He,_i=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Iu.subVectors(i,t).cross(Rb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cb.getNormalMatrix(e),s=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pb=0,yn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Ea,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Qu,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=new N,Lu=new N,Wc=new N,qc=new N,Os=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lu.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),qc.copy(this.origin).sub(Lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wc),o=qc.dot(this.direction),c=-qc.dot(Wc),l=qc.lengthSq(),h=Math.abs(1-a*a),d,f,p,x;if(h>0)if(d=a*c-o,f=a*o-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let S=1/h;d*=S,f*=S,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lu).addScaledVector(Wc,f),p}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,S=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,b=i.z-a.z,u=Math.abs(c),y=Math.abs(l),T=Math.abs(h),_,E,L,R,P,O,F,I,k,B,H,ee;if(u>=y&&u>=T?(L=c,O=d,k=x,ee=m,c>=0?(_=l,E=h,R=f,P=p,F=S,I=g,B=M,H=b):(_=h,E=l,R=p,P=f,F=g,I=S,B=b,H=M)):y>=T?(L=l,O=f,k=S,ee=M,l>=0?(_=h,E=c,R=p,P=d,F=g,I=x,B=b,H=m):(_=c,E=h,R=d,P=p,F=x,I=g,B=m,H=b)):(L=h,O=p,k=g,ee=b,h>=0?(_=c,E=l,R=d,P=f,F=x,I=S,B=m,H=M):(_=l,E=c,R=f,P=d,F=S,I=x,B=M,H=m)),L===0)return null;let X=_/L,J=E/L,ie=1/L,be=R-X*O,Oe=P-J*O,K=F-X*k,ae=I-J*k,_e=B-X*ee,Ae=H-J*ee,ge=_e*ae-Ae*K,ke=be*Ae-Oe*_e,Tt=K*Oe-ae*be;if(s){if(ge<0||ke<0||Tt<0)return null}else if((ge<0||ke<0||Tt<0)&&(ge>0||ke>0||Tt>0))return null;let Ne=ge+ke+Tt;if(Ne===0)return null;let at=ie*(ge*O+ke*k+Tt*ee);return(Ne>0?at<0:at>0)?null:this.at(at/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zp=new ze,ur=new Os,Xc=new In,Qp=new N,jc=new N,Kc=new N,Yc=new N,Du=new N,Jc=new N,em=new N,$c=new N,Se=class extends Et{constructor(e=new Nt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Du.fromBufferAttribute(d,e),a?Jc.addScaledVector(Du,h):Jc.addScaledVector(Du.sub(t),h))}t.add(Jc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(r),ur.copy(e.ray).recast(e.near),!(Xc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Xc,Qp)===null||ur.origin.distanceToSquared(Qp)>(e.far-e.near)**2))&&(Zp.copy(r).invert(),ur.copy(e.ray).applyMatrix4(Zp),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let g=f[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let u=M,y=b;u<y;u+=3){let T=o.getX(u),_=o.getX(u+1),E=o.getX(u+2);s=Zc(this,m,e,i,l,h,d,T,_,E),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=x,m=S;g<m;g+=3){let M=o.getX(g),b=o.getX(g+1),u=o.getX(g+2);s=Zc(this,a,e,i,l,h,d,M,b,u),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let g=f[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let u=M,y=b;u<y;u+=3){let T=u,_=u+1,E=u+2;s=Zc(this,m,e,i,l,h,d,T,_,E),s&&(s.faceIndex=Math.floor(u/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=x,m=S;g<m;g+=3){let M=g,b=g+1,u=g+2;s=Zc(this,a,e,i,l,h,d,M,b,u),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};fo=new pt,tm=new pt,nm=new pt,Lb=new pt,im=new ze,Qc=new N,Nu=new In,sm=new ze,Fu=new Os,Ao=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bu,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Qc),this.boundingBox.expandByPoint(Qc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Qc),this.boundingSphere.expandByPoint(Qc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nu.copy(this.boundingSphere),Nu.applyMatrix4(s),e.ray.intersectsSphere(Nu)!==!1&&(sm.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(sm),!(this.boundingBox!==null&&Fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;tm.fromBufferAttribute(s.attributes.skinIndex,e),nm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fo.copy(t),t.set(0,0,0,0)):(fo.set(t.x,t.y,t.z,1),t.set(0,0,0)),fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=nm.getComponent(r);if(a!==0){let o=tm.getComponent(r);im.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Lb.copy(fo).applyMatrix4(im),a)}}return t.isVector4&&(t.w=fo.w),t.applyMatrix4(this.bindMatrixInverse)}},pa=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ma=class extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Lt,h=Lt,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rm=new ze,Db=new ze,Ro=class n{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Db;rm.multiplyMatrices(o,t[r]),rm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ma(t,e,e,si,Hn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new pa),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},is=class extends rn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new ze,am=new ze,el=[],om=new Dt,Nb=new ze,po=new Se,mo=new In,vr=class extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),om.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(om)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),mo.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),am.multiplyMatrices(i,Qr),po.matrixWorld=am,po.raycast(e,el);for(let a=0,o=el.length;a<o;a++){let c=el[a];c.instanceId=r,c.object=this,t.push(c)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Hl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new In,Fb=new Ve(.5,.5),tl=new N,ks=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],x=r[8],S=r[9],g=r[10],m=r[11],M=r[12],b=r[13],u=r[14],y=r[15];if(s[0].setComponents(l-a,p-h,m-x,y-M).normalize(),s[1].setComponents(l+a,p+h,m+x,y+M).normalize(),s[2].setComponents(l+o,p+d,m+S,y+b).normalize(),s[3].setComponents(l-o,p-d,m-S,y-b).normalize(),i)s[4].setComponents(c,f,g,u).normalize(),s[5].setComponents(l-c,p-f,m-g,y-u).normalize();else if(s[4].setComponents(l-c,p-f,m-g,y-u).normalize(),t===ti)s[5].setComponents(l+c,p+f,m+g,y+u).normalize();else if(t===aa)s[5].setComponents(c,f,g,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=Fb.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cm=new ze,vl=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ks),i[s].setFromProjectionMatrix(cm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Bs=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yl=new N,Ml=new N,lm=new ze,go=new Os,nl=new In,Uu=new N,hm=new N,ss=class extends Et{constructor(e=new Nt,t=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yl.distanceTo(Ml);e.setAttribute("lineDistance",new ot(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;lm.copy(s).invert(),go.copy(e.ray).applyMatrix4(lm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=p,g=x-1;S<g;S+=l){let m=h.getX(S),M=h.getX(S+1),b=il(this,e,go,c,m,M,S);b&&t.push(b)}if(this.isLineLoop){let S=h.getX(x-1),g=h.getX(p),m=il(this,e,go,c,S,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=p,g=x-1;S<g;S+=l){let m=il(this,e,go,c,S,S+1,S);m&&t.push(m)}if(this.isLineLoop){let S=il(this,e,go,c,x-1,p,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};um=new N,dm=new N,Co=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)um.fromBufferAttribute(t,s),dm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+um.distanceTo(dm);e.setAttribute("lineDistance",new ot(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ga=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fm=new ze,Hu=new Os,sl=new In,rl=new N,Io=class extends Et{constructor(e=new Nt,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;fm.copy(s).invert(),Hu.copy(e.ray).applyMatrix4(fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,S=p;x<S;x++){let g=l.getX(x);rl.fromBufferAttribute(d,g),pm(rl,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,S=p;x<S;x++)rl.fromBufferAttribute(d,x),pm(rl,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Lo=class extends Xt{constructor(e=[],t=wr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zn=class extends Xt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rs=class extends Xt{constructor(e,t,i=Mi,s,r,a,o=Lt,c=Lt,l,h=ns,d=1){if(h!==ns&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends rs{constructor(e,t=Mi,i=wr,s,r,a=Lt,o=Lt,c,l=ns){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function x(S,g,m,M,b,u,y,T,_,E,L){let R=u/_,P=y/E,O=u/2,F=y/2,I=T/2,k=_+1,B=E+1,H=0,ee=0,X=new N;for(let J=0;J<B;J++){let ie=J*P-F;for(let be=0;be<k;be++){let Oe=be*R-O;X[S]=Oe*M,X[g]=ie*b,X[m]=I,l.push(X.x,X.y,X.z),X[S]=0,X[g]=0,X[m]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(be/_),d.push(1-J/E),H+=1}}for(let J=0;J<E;J++)for(let ie=0;ie<_;ie++){let be=f+ie+k*J,Oe=f+ie+k*(J+1),K=f+(ie+1)+k*(J+1),ae=f+(ie+1)+k*J;c.push(be,Oe,ae),c.push(Oe,K,ae),ee+=6}o.addGroup(p,ee,L),p+=ee,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Fo=class n extends Nt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,f=t,p=2*d+f,x=i*2+r,S=s+1,g=new N,m=new N;for(let M=0;M<=x;M++){let b=0,u=0,y=0,T=0;if(M<=i){let L=M/i,R=L*Math.PI/2;u=-h-e*Math.cos(R),y=e*Math.sin(R),T=-e*Math.cos(R),b=L*d}else if(M<=i+r){let L=(M-i)/r;u=-h+L*t,y=e,T=0,b=d+L*f}else{let L=(M-i-r)/i,R=L*Math.PI/2;u=h+e*Math.sin(R),y=e*Math.cos(R),T=e*Math.sin(R),b=d+f+L*d}let _=Math.max(0,Math.min(1,b/p)),E=0;M===0?E=.5/s:M===x&&(E=-.5/s);for(let L=0;L<=s;L++){let R=L/s,P=R*Math.PI*2,O=Math.sin(P),F=Math.cos(P);m.x=-y*F,m.y=u,m.z=y*O,o.push(m.x,m.y,m.z),g.set(-y*F,T,y*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+E,_)}if(M>0){let L=(M-1)*S;for(let R=0;R<s;R++){let P=L+R,O=L+R+1,F=M*S+R,I=M*S+R+1;a.push(P,O,F),a.push(O,I,F)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xa=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],x=0,S=[],g=i/2,m=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function M(){let u=new N,y=new N,T=0,_=(t-e)/i;for(let E=0;E<=r;E++){let L=[],R=E/r,P=R*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,I=F*c+o,k=Math.sin(I),B=Math.cos(I);y.x=P*k,y.y=-R*i+g,y.z=P*B,d.push(y.x,y.y,y.z),u.set(k,_,B).normalize(),f.push(u.x,u.y,u.z),p.push(F,1-R),L.push(x++)}S.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=S[L][E],P=S[L+1][E],O=S[L+1][E+1],F=S[L][E+1];(e>0||L!==0)&&(h.push(R,P,F),T+=3),(t>0||L!==r-1)&&(h.push(P,O,F),T+=3)}l.addGroup(m,T,0),m+=T}function b(u){let y=x,T=new Ve,_=new N,E=0,L=u===!0?e:t,R=u===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),x++;let P=x;for(let O=0;O<=s;O++){let I=O/s*c+o,k=Math.cos(I),B=Math.sin(I);_.x=L*B,_.y=g*R,_.z=L*k,d.push(_.x,_.y,_.z),f.push(0,R,0),T.x=k*.5+.5,T.y=B*.5*R+.5,p.push(T.x,T.y),x++}for(let O=0;O<s;O++){let F=y+O,I=P+O;u===!0?h.push(I,I+1,F):h.push(I+1,I,F),E+=3}l.addGroup(m,E,u===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uo=class n extends xa{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new N,u=new N,y=new N;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],u),p(t[T+2],y),c(b,u,y,M)}function c(M,b,u,y){let T=y+1,_=[];for(let E=0;E<=T;E++){_[E]=[];let L=M.clone().lerp(u,E/T),R=b.clone().lerp(u,E/T),P=T-E;for(let O=0;O<=P;O++)O===0&&E===T?_[E][O]=L:_[E][O]=L.clone().lerp(R,O/P)}for(let E=0;E<T;E++)for(let L=0;L<2*(T-E)-1;L++){let R=Math.floor(L/2);L%2===0?(f(_[E][R+1]),f(_[E+1][R]),f(_[E][R])):(f(_[E][R+1]),f(_[E+1][R+1]),f(_[E+1][R]))}}function l(M){let b=new N;for(let u=0;u<r.length;u+=3)b.x=r[u+0],b.y=r[u+1],b.z=r[u+2],b.normalize().multiplyScalar(M),r[u+0]=b.x,r[u+1]=b.y,r[u+2]=b.z}function h(){let M=new N;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let u=g(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;a.push(u,1-y)}x(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],u=a[M+2],y=a[M+4],T=Math.max(b,u,y),_=Math.min(b,u,y);T>.9&&_<.1&&(b<.2&&(a[M+0]+=1),u<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,b){let u=M*3;b.x=e[u+0],b.y=e[u+1],b.z=e[u+2]}function x(){let M=new N,b=new N,u=new N,y=new N,T=new Ve,_=new Ve,E=new Ve;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),u.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),y.copy(M).add(b).add(u).divideScalar(3);let P=g(y);S(T,R+0,M,P),S(_,R+2,b,P),S(E,R+4,u,P)}}function S(M,b,u,y){y<0&&M.x===1&&(a[b]=M.x-1),u.x===0&&u.z===0&&(a[b]=y/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Oo=class n extends Sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pn=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,p=[],x=[],S=[],g=[];for(let m=0;m<h;m++){let M=m*f-a;for(let b=0;b<l;b++){let u=b*d-r;x.push(u,-M,0),S.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let b=M+l*m,u=M+l*(m+1),y=M+1+l*(m+1),T=M+1+l*m;p.push(b,u,T),p.push(u,y,T)}this.setIndex(p),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},yi=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/s,p=new N,x=new Ve;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}d+=f}for(let S=0;S<s;S++){let g=S*(i+1);for(let m=0;m<i;m++){let M=m+g,b=M,u=M+i+1,y=M+i+2,T=M+1;o.push(b,u,T),o.push(u,y,T)}}this.setIndex(o),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ln=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new N,f=new N,p=[],x=[],S=[],g=[];for(let m=0;m<=i;m++){let M=[],b=m/i,u=a+b*o,y=e*Math.cos(u),T=Math.sqrt(e*e-y*y),_=0;m===0&&a===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;d.x=-T*Math.cos(R),d.y=y,d.z=T*Math.sin(R),x.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),g.push(L+_,1-b),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let b=h[m][M+1],u=h[m][M],y=h[m+1][M],T=h[m+1][M+1];(m!==0||a>0)&&p.push(b,u,T),(m!==i-1||c<Math.PI)&&p.push(u,y,T)}this.setIndex(p),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(S,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};ug={clone:Cr,merge:gn},Ob=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ob,this.fragmentShader=kb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Ub(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},as=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends as{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Rt=class extends yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tl=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pr:r=e,o=2*t-i;break;case vo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pr:a=e,c=2*i-t;break;case vo:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),S=x*x,g=S*x,m=-f*g+2*f*S-f*x,M=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*x+1,b=(-1-p)*g+(1.5+p)*S+.5*x,u=p*g-p*S;for(let y=0;y!==o;++y)r[y]=m*a[h+y]+M*a[l+y]+b*a[c+y]+u*a[d+y];return r}},ko=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Rl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends Ni{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-t)/(s-t),S=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*S+a[c+g]*x;return r}let f=o*2,p=e-1;for(let x=0;x!==o;++x){let S=a[l+x],g=a[c+x],m=p*f+x*2,M=d[m],b=d[m+1],u=e*f+x*2,y=h[u],T=h[u+1],_=Gb(i,t,M,y,s);r[x]=dg(_,S,b,T,g)}return r}};Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),xo(e.settings)&&(i.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;xo(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;xo(this.settings)&&(bm(this.settings.inTangents,e),bm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Qx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,f=d-i,p=d+i;for(let x=0;x!==i;++x){let S=t[d+x];if(S!==t[f+x]||S!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=xr;os=class extends Dn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=gr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;Bo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="color";cs=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};cs.prototype.ValueTypeName="number";Pl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ls=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;hs=class extends Dn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=gr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;zs=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};zs.prototype.ValueTypeName="vector";yr=class{constructor(e="",t=-1,i=[],s=yh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Wb(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Dn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Bb(c);c=gm(c,1,h),l=gm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new cs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Li={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(_m(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!_m(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};ba=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fg=new ba,Fi=class{constructor(e){this.manager=e!==void 0?e:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";es={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:i,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=es[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,S=0,g=new ReadableStream({start(m){M();function M(){d.read().then(({done:b,value:u})=>{if(b)m.close();else{S+=u.byteLength;let y=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:p});for(let T=0,_=h.length;T<_;T++){let E=h[T];E.onProgress&&E.onProgress(y)}m.enqueue(u),M()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Gu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{Li.add(`file:${e}`,l);let h=es[e];delete es[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=es[e];if(h===void 0)throw this.manager.itemError(e),l;delete es[e];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ea=new WeakMap,Il=class extends Fi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ea.get(a);d===void 0&&(d=[],ea.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=oa("img");function c(){h(),t&&t(this);let d=ea.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}ea.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Li.remove(`image:${e}`);let f=ea.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(d)}ea.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},zo=class extends Fi{constructor(e){super(e)}load(e,t,i,s){let r=new Xt,a=new Il(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Hs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends Hs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ou=new ze,vm=new N,ym=new N,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=new N,ol=new Bt,Ii=new N,Ho=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(al,ol,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new N,Mm=new Ve,Sm=new Ve,It=class extends Ho{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,Sm),t.subVectors(Sm,Mm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vu=class extends ya{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Go=class extends Hs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wu=class extends ya{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0}},Mr=class extends Hs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sr=class extends Ho{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends ya{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new qu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Vo=class extends Hs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ku=new WeakMap,Wo=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ku.has(a)===!0?(s&&s(ku.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ku.set(c,l),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ta=-90,na=1,Ma=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(ta,na,e,t);s.layers=this.layers,this.add(s);let r=new It(ta,na,e,t);r.layers=this.layers,this.add(r);let a=new It(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new It(ta,na,e,t);o.layers=this.layers,this.add(o);let c=new It(ta,na,e,t);c.layers=this.layers,this.add(c);let l=new It(ta,na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ll=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Bt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,i),Bt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Ed="\\[\\]\\.:\\/",qb=new RegExp("["+Ed+"]","g"),Td="[^"+Ed+"]",Xb="[^"+Ed.replace("\\.","")+"]",jb=/((?:WC+[\/:])*)/.source.replace("WC",Td),Kb=/(WCOD+)?/.source.replace("WCOD",Xb),Yb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),Jb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),$b=new RegExp("^"+jb+Kb+Yb+Jb+"$"),Zb=["material","materials","bones","map"],Xu=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qb,"")}static parseTrackName(e){let t=$b.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Xu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Nl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:fr,endingEnd:fr};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=tc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case $m:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case yh:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Jm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===ec){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=pr,s.endingEnd=pr):(e?s.endingStart=this.zeroSlopeAtStart?pr:fr:s.endingStart=vo,t?s.endingEnd=this.zeroSlopeAtEnd?pr:fr:s.endingEnd=vo)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},Qb=new Float32Array(1),qo=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==r;++d){let f=s[d],p=f.name,x=h[p];if(x!==void 0)++x.referenceCount,a[d]=x;else{if(x=a[d],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,p));continue}let S=t&&t._propertyBindings[d].binding.parsedPath;x=new Dl(mt.create(i,p,S),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,p),a[d]=x}o[d].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ko(new Float32Array(2),new Float32Array(2),1,Qb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?yr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=yh),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===i)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Nl(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?yr.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},Em=new ze,Xo=class{constructor(e,t,i=0,s=1/0){this.ray=new Os(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Em),this}intersectObject(e,t=!0,i=[]){return ju(e,this,i,t),i.sort(Tm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ju(e[s],this,i,t);return i.sort(Tm),i}};Ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Fg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n_(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],S=d[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let S=d[p];n.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function Oy(n,e,t,i,s,r){let a=new Re(0),o=s===!0?0:1,c,l,h=null,d=0,f=null;function p(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let u=M.backgroundBlurriness>0;b=e.get(b,u)}return b}function x(M){let b=!1,u=p(M);u===null?g(a,o):u&&u.isColor&&(g(u,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,b){let u=p(b);u&&u.isCubeTexture?(l===void 0&&(l=new Se(new jt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Cr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=u,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(b.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ug),l.material.toneMapped=Je.getTransfer(u.colorSpace)!==ht,(h!==u||d!==u.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new Se(new pn(2,2),new Di({name:"BackgroundMaterial",uniforms:Cr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Je.getTransfer(u.colorSpace)!==ht,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||d!==u.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=u,d=u.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,b){M.getRGB(Eh,Sd(n)),t.buffers.color.setClear(Eh.r,Eh.g,Eh.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:x,addToRenderList:S,dispose:m}}function ky(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(P,O,F,I,k){let B=!1,H=d(P,I,F,O);r!==H&&(r=H,l(r.object)),B=p(P,I,F,k),B&&x(P,I,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,u(P,O,F,I),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,O,F,I){let k=I.wireframe===!0,B=i[O.id];B===void 0&&(B={},i[O.id]=B);let H=P.isInstancedMesh===!0?P.id:0,ee=B[H];ee===void 0&&(ee={},B[H]=ee);let X=ee[F.id];X===void 0&&(X={},ee[F.id]=X);let J=X[k];return J===void 0&&(J=f(c()),X[k]=J),J}function f(P){let O=[],F=[],I=[];for(let k=0;k<t;k++)O[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:I,object:P,attributes:{},index:null}}function p(P,O,F,I){let k=r.attributes,B=O.attributes,H=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let ie=k[X],be=B[X];if(be===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),ie===void 0||ie.attribute!==be||be&&ie.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function x(P,O,F,I){let k={},B=O.attributes,H=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let ie=B[X];ie===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let be={};be.attribute=ie,ie&&ie.data&&(be.data=ie.data),k[X]=be,H++}r.attributes=k,r.attributesNum=H,r.index=I}function S(){let P=r.newAttributes;for(let O=0,F=P.length;O<F;O++)P[O]=0}function g(P){m(P,0)}function m(P,O){let F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),k[P]!==O&&(n.vertexAttribDivisor(P,O),k[P]=O)}function M(){let P=r.newAttributes,O=r.enabledAttributes;for(let F=0,I=O.length;F<I;F++)O[F]!==P[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function b(P,O,F,I,k,B,H){H===!0?n.vertexAttribIPointer(P,O,F,k,B):n.vertexAttribPointer(P,O,F,I,k,B)}function u(P,O,F,I){S();let k=I.attributes,B=F.getAttributes(),H=O.defaultAttributeValues;for(let ee in B){let X=B[ee];if(X.location>=0){let J=k[ee];if(J===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let ie=J.normalized,be=J.itemSize,Oe=e.get(J);if(Oe===void 0)continue;let K=Oe.buffer,ae=Oe.type,_e=Oe.bytesPerElement,Ae=ae===n.INT||ae===n.UNSIGNED_INT||J.gpuType===kl;if(J.isInterleavedBufferAttribute){let ge=J.data,ke=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Tt=J.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)m(X.location+Ne,ge.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)g(X.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ne=0;Ne<X.locationSize;Ne++)b(X.location+Ne,be/X.locationSize,ae,ie,ke*_e,(Tt+be/X.locationSize*Ne)*_e,Ae)}else{if(J.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge,J.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ge=0;ge<X.locationSize;ge++)b(X.location+ge,be/X.locationSize,ae,ie,be*_e,be/X.locationSize*ge*_e,Ae)}}else if(H!==void 0){let ie=H[ee];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}M()}function y(){L();for(let P in i){let O=i[P];for(let F in O){let I=O[F];for(let k in I){let B=I[k];for(let H in B)h(B[H].object),delete B[H];delete I[k]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let F in O){let I=O[F];for(let k in I){let B=I[k];for(let H in B)h(B[H].object),delete B[H];delete I[k]}}delete i[P.id]}function _(P){for(let O in i){let F=i[O];for(let I in F){let k=F[I];if(k[P.id]===void 0)continue;let B=k[P.id];for(let H in B)h(B[H].object),delete B[H];delete k[P.id]}}}function E(P){for(let O in i){let F=i[O],I=P.isInstancedMesh===!0?P.id:0,k=F[I];if(k!==void 0){for(let B in k){let H=k[B];for(let ee in H)h(H[ee].object),delete H[ee];delete k[B]}delete F[I],Object.keys(F).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function By(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==Hn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Pe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),u=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:u,maxSamples:y,samples:T}}function Hy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new _i,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let M=r?0:i,b=M*4,u=m.clippingState||null;c.value=u,u=h(x,f,b,p);for(let y=0;y!==b;++y)u[y]=t[y];m.clippingState=u,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,p,x){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let m=p+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,u=p;b!==S;++b,u+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(g,u),g[u+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}function mg(n,e,t){return new ac(n,{minFilter:ii,generateMipmaps:e,type:Si,colorSpace:vn,depthBuffer:t})}function oc(n,e,t){return new Di({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Sn,blending:Er,depthTest:!1,depthWrite:!1})}function jy(){return oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Og}u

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
	`)}function Ky(){return oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function Yy(){return oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vy}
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
	`)}function gg(){return oc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xg(){return oc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Aa||p===Ul)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new ac(x.height);return S.fromEquirectangularTexture(n,f),e.set(f,S),f.addEventListener("dispose",l),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Aa||p===Ul,S=p===wr||p===wa;if(x||S){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new wh(n)),g=x?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return x&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new wh(n)),g=x?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,p){return p===Aa?f.mapping=wr:p===Ul&&(f.mapping=wa),f}function c(f){let p=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&p++;return p===x}function l(f){let p=f.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function $y(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mr("WebGLRenderer: "+i+" extension not supported."),s}}}function Zy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(x){let S=x.attributes;for(let g in S)e.update(S[g],n.ARRAY_BUFFER)}function d(x){let S=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=S!==null?S.array.length:g.array.length/3-1,b=g.count>=65535?wo:To,u=new b(Math.ceil(M/3)*6,1),y=u.array;if(S!==null){let _=S.array;m=S.version;for(let E=0,L=0;E<M;E+=3){let R=_[E+0],P=_[E+1],O=_[E+2];y[L++]=R,y[L++]=P,y[L++]=P,y[L++]=O,y[L++]=O,y[L++]=R}}else{m=g.version;for(let _=0,E=0;_<M;_+=3){let L=_+0,R=_+1,P=_+2;y[E++]=L,y[E++]=R,y[E++]=R,y[E++]=P,y[E++]=P,y[E++]=L}}u.version=m;let T=r.get(x);T&&e.remove(T),r.set(x,u)}function f(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function Qy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let S=0;for(let g=0;g<p;g++)S+=f[g];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function eM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tM(n,e,t){let i=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),S===!0&&(b=3);let u=o.attributes.position.count*b,y=1;u>e.maxTextureSize&&(y=Math.ceil(u/e.maxTextureSize),u=e.maxTextureSize);let T=new Float32Array(u*y*4*d),_=new So(T,u,y,d);_.type=Hn,_.needsUpdate=!0;let E=b*4;for(let R=0;R<d;R++){let P=g[R],O=m[R],F=M[R],I=u*y*4*R;for(let k=0;k<P.count;k++){let B=k*E;p===!0&&(s.fromBufferAttribute(P,k),T[I+B+0]=s.x,T[I+B+1]=s.y,T[I+B+2]=s.z,T[I+B+3]=0),x===!0&&(s.fromBufferAttribute(O,k),T[I+B+4]=s.x,T[I+B+5]=s.y,T[I+B+6]=s.z,T[I+B+7]=0),S===!0&&(s.fromBufferAttribute(F,k),T[I+B+8]=s.x,T[I+B+9]=s.y,T[I+B+10]=s.z,T[I+B+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new Ve(u,y)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function nM(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function sM(n,e,t,i,s,r){let a=new Bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Nt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(h,d),p=new Sr(-1,1,1,-1,0,1),x=null,S=null,g=!1,m,M=null,b=[],u=!1;this.setSize=function(y,T){a.setSize(y,T),o!==null&&o.setSize(y,T),c!==null&&c.setSize(y,T);for(let _=0;_<b.length;_++){let E=b[_];E.setSize&&E.setSize(y,T)}},this.setEffects=function(y){b=y,u=b.length>0&&b[0].isRenderPass===!0;let T=a.width,_=a.height;b.length>0&&o===null&&(o=new Bn(T,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(T,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new rs(T,_),r===!0&&(l.format=ps,l.type=Rr)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<b.length;L++){let R=b[L];R.setSize&&R.setSize(T,_),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(y,T){if(g||y.toneMapping===Ui&&b.length===0)return!1;if(M=T,T!==null){let _=T.width,E=T.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return u===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Ui,!0},this.hasRenderPass=function(){return u},this.end=function(y,T){y.toneMapping=m,g=!0;let _=a,E=o;for(let L=0;L<b.length;L++){let R=b[L];R.enabled!==!1&&(R.render(y,E,_,T),R.needsSwap!==!1&&(_=E,E=E===o?c:o))}if(x!==y.outputColorSpace||S!==y.toneMapping){x=y.outputColorSpace,S=y.toneMapping,d.defines={},Je.getTransfer(x)===ht&&(d.defines.SRGB_TRANSFER="");let L=iM[S];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(M),y.render(f,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function Da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bg[s];if(r===void 0&&(r=new Float32Array(s),bg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=_g[e];t===void 0&&(t=new Int32Array(e),_g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function lM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),Yt(t,i)}}function hM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;yg.set(i),n.uniformMatrix3fv(this.addr,!1,yg),Yt(t,i)}}function uM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;vg.set(i),n.uniformMatrix4fv(this.addr,!1,vg),Yt(t,i)}}function dM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=gd,n.needsUpdate=!0),n}function vM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rh(zg):r=Bg,t.setTexture2D(e||r,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vg,s)}function MM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rh(Hg):r=Wg,t.setTextureCube(e||r,s)}function SM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gg,s)}function EM(n){switch(n){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return cM;case 35674:return lM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return bM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function TM(n,e){n.uniform1fv(this.addr,e)}function wM(n,e){let t=Da(e,this.size,2);n.uniform2fv(this.addr,t)}function AM(n,e){let t=Da(e,this.size,3);n.uniform3fv(this.addr,t)}function RM(n,e){let t=Da(e,this.size,4);n.uniform4fv(this.addr,t)}function CM(n,e){let t=Da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PM(n,e){let t=Da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IM(n,e){let t=Da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function LM(n,e){n.uniform1iv(this.addr,e)}function DM(n,e){n.uniform2iv(this.addr,e)}function NM(n,e){n.uniform3iv(this.addr,e)}function FM(n,e){n.uniform4iv(this.addr,e)}function UM(n,e){n.uniform1uiv(this.addr,e)}function OM(n,e){n.uniform2uiv(this.addr,e)}function kM(n,e){n.uniform3uiv(this.addr,e)}function BM(n,e){n.uniform4uiv(this.addr,e)}function zM(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh(zg):a=Bg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function HM(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vg,r[a])}function GM(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rh(Hg):a=Wg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function VM(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gg,r[a])}function WM(n){switch(n){case 5126:return TM;case 35664:return wM;case 35665:return AM;case 35666:return RM;case 35674:return CM;case 35675:return PM;case 35676:return IM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return UM;case 36294:return OM;case 36295:return kM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return VM}}function Sg(n,e){n.seq.push(e),n.map[e.id]=e}function qM(n,e,t){let i=n.name,s=i.length;for(Rd.lastIndex=0;;){let r=Rd.exec(i),a=Rd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sg(t,l===void 0?new Pd(o,n,e):new Id(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Ld(o),Sg(t,d)),t=d}}}function Eg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function KM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function YM(n){Je._getMatrix(Tg,Je.workingColorSpace,n);let e=`mat3( ${Tg.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case yo:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+KM(n.getShaderSource(e),o)}else return r}function JM(n,e){let t=YM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ZM(n,e){let t=$M[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QM(){Je.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),e=Th.y.toFixed(4),t=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function tS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function rc(n){return n!==""}function Ag(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Dd(n){return n.replace(iS,sS)}function sS(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dd(t)}function Cg(n){return n.replace(rS,aS)}function aS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function cS(n){return oS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function hS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function dS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uS[n.combine]||"ENVMAP_BLENDING_NONE"}function fS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=cS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hS(t),d=dS(t),f=eS(t),p=tS(r),x=s.createProgram(),S,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rc).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rc).join(`
`),g.length>0&&(g+=`
`)):(S=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),g=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ui?ZM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,JM("linearToOutputTexel",t.outputColorSpace),QM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rc).join(`
`)),a=Dd(a),a=Ag(a,t),a=Rg(a,t),o=Dd(o),o=Ag(o,t),o=Rg(o,t),a=Cg(a),o=Cg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+S+a,b=m+g+o,u=Eg(s,s.VERTEX_SHADER,M),y=Eg(s,s.FRAGMENT_SHADER,b);s.attachShader(x,u),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(u)||"",F=s.getShaderInfoLog(y)||"",I=P.trim(),k=O.trim(),B=F.trim(),H=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,u,y);else{let X=wg(s,u,"vertex"),J=wg(s,y,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+J)}else I!==""?Pe("WebGLProgram: Program Info Log:",I):(k===""||B==="")&&(ee=!1);ee&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:k,prefix:S},fragmentShader:{log:B,prefix:g}})}s.deleteShader(u),s.deleteShader(y),_=new Ia(s,x),E=nS(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,XM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=u,this.fragmentShader=y,this}function mS(n){return n===Gs||n===Zo||n===Qo}function gS(n,e,t,i,s,r){let a=new ha,o=new Nd,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,E,L,R,P,O){let F=R.fog,I=P.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||k,B),ee=f[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=J!==void 0?J.length:0,be=0;I.morphAttributes.position!==void 0&&(be=1),I.morphAttributes.normal!==void 0&&(be=2),I.morphAttributes.color!==void 0&&(be=3);let Oe,K,ae,_e;if(ee){let ve=Bi[ee];Oe=ve.vertexShader,K=ve.fragmentShader}else{Oe=_.vertexShader,K=_.fragmentShader;let ve=o.getVertexShaderStage(_),ft=o.getFragmentShaderStage(_);o.update(_,ve,ft),ae=ve.id,_e=ft.id}let Ae=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,Ne=!!_.map,at=!!_.matcap,gt=!!H,tt=gt&&H.isPMREMTexture===!0,nn=!!_.aoMap,Vt=!!_.lightMap,Cn=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,Pi=!!_.displacementMap,$t=!!_.emissiveMap,Yn=!!_.metalnessMap,Jn=!!_.roughnessMap,$n=_.anisotropy>0,z=_.clearcoat>0,Zn=_.diffuseRoughness>0,yt=_.dispersion>0,Mt=_.retroreflectivity>0,xe=_.iridescence>0,Wt=_.sheen>0,Fe=_.transmission>0,Ge=$n&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,W=z&&!!_.clearcoatRoughnessMap,se=Zn&&!!_.diffuseRoughnessMap,ne=xe&&!!_.iridescenceMap,le=xe&&!!_.iridescenceThicknessMap,pe=Wt&&!!_.sheenColorMap,$=Wt&&!!_.sheenRoughnessMap,Z=!!_.specularMap,ue=!!_.specularColorMap,D=!!_.specularIntensityMap,Q=Fe&&!!_.transmissionMap,Y=Fe&&!!_.thicknessMap,de=!!_.gradientMap,oe=!!_.alphaMap,he=_.alphaTest>0,Ie=!!_.alphaHash,Ke=!!_.extensions,re=Ui;_.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(re=n.toneMapping);let De=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,je={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Oe,fragmentShader:K,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:at,envMap:gt,envMapMode:gt&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?De.length-1:null,envMapSize:tt?De[0].width:null,aoMap:nn,lightMap:Vt,bumpMap:Cn,normalMap:wt,displacementMap:Pi,emissiveMap:$t,normalMapObjectSpace:wt&&_.normalMapType===Qm,normalMapTangentSpace:wt&&_.normalMapType===ic,packedNormalMap:wt&&_.normalMapType===ic&&mS(_.normalMap.format),metalnessMap:Yn,roughnessMap:Jn,anisotropy:$n,anisotropyMap:Ge,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Zn,diffuseRoughnessMap:se,dispersion:yt,retroreflection:Mt,iridescence:xe,iridescenceMap:ne,iridescenceThicknessMap:le,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ue,specularIntensityMap:D,transmission:Fe,transmissionMap:Q,thicknessMap:Y,gradientMap:de,opaque:_.transparent===!1&&_.blending===Ea&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:he,alphaHash:Ie,combine:_.combine,mapUv:Ne&&p(_.map.channel),aoMapUv:nn&&p(_.aoMap.channel),lightMapUv:Vt&&p(_.lightMap.channel),bumpMapUv:Cn&&p(_.bumpMap.channel),normalMapUv:wt&&p(_.normalMap.channel),displacementMapUv:Pi&&p(_.displacementMap.channel),emissiveMapUv:$t&&p(_.emissiveMap.channel),metalnessMapUv:Yn&&p(_.metalnessMap.channel),roughnessMapUv:Jn&&p(_.roughnessMap.channel),anisotropyMapUv:Ge&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:D&&p(_.specularIntensityMap.channel),transmissionMapUv:Q&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:oe&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||$n),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ne||oe),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&Je.getTransfer(_.map.colorSpace)===ht,decodeVideoTextureEmissive:$t&&_.emissiveMap.isVideoTexture===!0&&Je.getTransfer(_.emissiveMap.colorSpace)===ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function S(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_),E.push(n.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let E=f[_.type],L;if(E){let R=Bi[E];L=ug.clone(R.uniforms)}else L=_.uniforms;return L}function b(_,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new fS(n,E,_,s),l.push(L),h.set(E,L)),L}function u(_){if(--_.usedTimes===0){let E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){o.remove(_)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:b,releaseProgram:u,releaseShaderCache:y,programs:l,dispose:T}}function xS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function bS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,S,g,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=x,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=g,M.group=m),e++,M}function c(f,p,x,S,g,m,M){M.reversedDepth===!0&&(g=-g);let b=o(f,p,x,S,g,m);x.transmission>0?i.push(b):x.transparent===!0?s.push(b):t.push(b)}function l(f,p,x,S,g,m){let M=o(f,p,x,S,g,m);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,p){t.length>1&&t.sort(f||bS),i.length>1&&i.sort(p||Ig),s.length>1&&s.sort(p||Ig)}function d(){for(let f=e,p=n.length;f<p;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function _S(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Lg,n.set(i,[a])):s>=r.length?(a=new Lg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function vS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Re};break;case"SpotLight":t={position:new N,direction:new N,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function yS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function SS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ES(n){let e=new vS,t=yS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new ze,a=new ze;function o(l){let h=0,d=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,x=0,S=0,g=0,m=0,M=0,b=0,u=0,y=0,T=0,_=0,E=0,L=0,R=0;l.sort(SS);for(let O=0,F=l.length;O<F;O++){let I=l[O],k=I.color,B=I.intensity,H=I.distance,ee=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Gs?ee=I.shadow.map.texture:ee=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*B,d+=k.g*B,f+=k.b*B;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],B);R++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,ie=t.get(I);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=ee;let be=J.getViewportCount();for(let Oe=0;Oe<be;Oe++)i.sunShadowMatrix[S+Oe]=J.getMatrix(Oe),i.sunShadowCascade[S+Oe]=J._cascadeData[Oe];S+=be,x++}i.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,ie=t.get(I);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=ee,i.directionalShadowMatrix[g]=I.shadow.matrix,y++}i.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[M]=X;let J=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,J.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=J.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=ee,_++}M++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(B),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=X,b++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let J=I.shadow,ie=t.get(I);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,ie.shadowCameraNear=J.camera.near,ie.shadowCameraFar=J.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=ee,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(B),X.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[u]=X,u++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==M||P.rectAreaLength!==b||P.hemiLength!==u||P.numSunShadows!==x||P.numDirectionalShadows!==y||P.numPointShadows!==T||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=b,i.point.length=m,i.hemi.length=u,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=M,P.rectAreaLength=b,P.hemiLength=u,P.numSunShadows=x,P.numDirectionalShadows=y,P.numPointShadows=T,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=R,i.version=MS++)}function c(l,h){let d=0,f=0,p=0,x=0,S=0,g=0,m=h.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){let u=l[M];if(u.isSunLight){let y=i.sun[d];y.direction.setFromMatrixPosition(u.matrixWorld),y.direction.transformDirection(m),d++}else if(u.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(u.matrixWorld),s.setFromMatrixPosition(u.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(u.isSpotLight){let y=i.spot[x];y.position.setFromMatrixPosition(u.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(u.matrixWorld),s.setFromMatrixPosition(u.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),x++}else if(u.isRectAreaLight){let y=i.rectArea[S];y.position.setFromMatrixPosition(u.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(u.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(u.width*.5,0,0),y.halfHeight.set(0,u.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),S++}else if(u.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(u.matrixWorld),y.position.applyMatrix4(m),p++}else if(u.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(u.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Dg(n){let e=new ES(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function TS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dg(n),e.set(s,[o])):r>=a.length?(o=new Dg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function PS(n,e,t){let i=new ks,s=new Ve,r=new Ve,a=new pt,o=new Tl,c=new wl,l={},h=t.maxTextureSize,d={[ni]:Sn,[Sn]:ni,[mn]:mn},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:wS,fragmentShader:AS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Se(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let m=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Rm&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Er),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=T.length;I<k;I++){let B=T[I],H=B.shadow;if(H===void 0){Pe("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sa){if(B.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Bn(s.x,s.y,{format:Gs,type:Si,minFilter:qt,magFilter:qt,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new rs(s.x,s.y,Hn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=ns,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else B.isPointLight?(H.map=new ac(s.x),H.map.depthTexture=new Do(s.x,Mi)):(H.map=new Bn(s.x,s.y),H.map.depthTexture=new rs(s.x,s.y,Mi)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=ns,this.type===jo?(H.map.depthTexture.compareFunction=X?md:pd,H.map.depthTexture.minFilter=qt,H.map.depthTexture.magFilter=qt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let J=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,E);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let be=0;be<J;be++){let Oe=H.getCamera(be);if(B.isPointLight){let K=H.camera,ae=H.matrix,_e=B.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),sc.setFromMatrixPosition(B.matrixWorld),K.position.copy(sc),Cd.copy(K.position),Cd.add(RS[be]),K.up.copy(CS[be]),K.lookAt(Cd),K.updateMatrixWorld(),ae.makeTranslation(-sc.x,-sc.y,-sc.z),Ng.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ng,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,be),n.clear();else{be===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(be);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}i=H.getFrustum(be),u(_,E,Oe,B,ie,this.type)}H.isPointLightShadow!==!0&&this.type===Sa&&M(H,E),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,P)};function M(T,_){let E=e.update(S);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bn(s.x,s.y,{format:Gs,type:Si}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,f,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,p,S,null)}function b(T,_,E,L){let R=null,P=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,F=_.uuid,I=l[O];I===void 0&&(I={},l[O]=I);let k=I[F];k===void 0&&(k=R.clone(),I[F]=k,_.addEventListener("dispose",y)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,L===Sa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function u(T,_,E,L,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Sa)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=e.update(T),k=T.material;if(Array.isArray(k)){let B=I.groups;for(let H=0,ee=B.length;H<ee;H++){let X=B[H],J=k[X.materialIndex];if(J&&J.visible){let ie=b(T,J,L,P);T.onBeforeShadow(n,T,_,E,I,ie,X),n.renderBufferDirect(E,null,I,ie,T,X),T.onAfterShadow(n,T,_,E,I,ie,X)}}}else if(k.visible){let B=b(T,k,L,P);T.onBeforeShadow(n,T,_,E,I,B,null),n.renderBufferDirect(E,null,I,B,T,null),T.onAfterShadow(n,T,_,E,I,B,null)}}let F=T.children;for(let I=0,k=F.length;I<k;I++)u(F[I],_,E,L,R,P)}function y(T){T.target.removeEventListener("dispose",y);for(let E in l){let L=l[E],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function IS(n,e){function t(){let D=!1,Q=new pt,Y=null,de=new pt(0,0,0,0);return{setMask:function(oe){Y!==oe&&!D&&(n.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){D=oe},setClear:function(oe,he,Ie,Ke,re){re===!0&&(oe*=Ke,he*=Ke,Ie*=Ke),Q.set(oe,he,Ie,Ke),de.equals(Q)===!1&&(n.clearColor(oe,he,Ie,Ke),de.copy(Q))},reset:function(){D=!1,Y=null,de.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,Y=null,de=null,oe=null;return{setReversed:function(he){if(Q!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Q=he;let Ke=oe;oe=null,this.setClear(Ke)}},getReversed:function(){return Q},setTest:function(he){he?ge(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(he){Y!==he&&!D&&(n.depthMask(he),Y=he)},setFunc:function(he){if(Q&&(he=lg[he]),de!==he){switch(he){case hl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){D=he},setClear:function(he){oe!==he&&(oe=he,Q&&(he=1-he),n.clearDepth(he))},reset:function(){D=!1,Y=null,de=null,oe=null,Q=!1}}}function s(){let D=!1,Q=null,Y=null,de=null,oe=null,he=null,Ie=null,Ke=null,re=null;return{setTest:function(De){D||(De?ge(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(De){Q!==De&&!D&&(n.stencilMask(De),Q=De)},setFunc:function(De,je,ve){(Y!==De||de!==je||oe!==ve)&&(n.stencilFunc(De,je,ve),Y=De,de=je,oe=ve)},setOp:function(De,je,ve){(he!==De||Ie!==je||Ke!==ve)&&(n.stencilOp(De,je,ve),he=De,Ie=je,Ke=ve)},setLocked:function(De){D=De},setClear:function(De){re!==De&&(n.clearStencil(De),re=De)},reset:function(){D=!1,Q=null,Y=null,de=null,oe=null,he=null,Ie=null,Ke=null,re=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},d={},f={},p=new WeakMap,x=[],S=null,g=!1,m=null,M=null,b=null,u=null,y=null,T=null,_=null,E=new Re(0,0,0),L=0,R=!1,P=null,O=null,F=null,I=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ee>=2);let J=null,ie={},be=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),K=new pt().fromArray(be),ae=new pt().fromArray(Oe);function _e(D,Q,Y,de){let oe=new Uint8Array(4),he=n.createTexture();n.bindTexture(D,he),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Y;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(Q+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return he}let Ae={};Ae[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(sa),Cn(!1),wt(Yu),ge(n.CULL_FACE),nn(Er);function ge(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Tt(D,Q){return f[D]!==Q?(n.bindFramebuffer(D,Q),f[D]=Q,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Q),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(D,Q){let Y=x,de=!1;if(D){Y=p.get(Q),Y===void 0&&(Y=[],p.set(Q,Y));let oe=D.textures;if(Y.length!==oe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=oe.length;he<Ie;he++)Y[he]=n.COLOR_ATTACHMENT0+he;Y.length=oe.length,de=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,de=!0);de&&n.drawBuffers(Y)}function at(D){return S!==D?(n.useProgram(D),S=D,!0):!1}let gt={[Tr]:n.FUNC_ADD,[Pm]:n.FUNC_SUBTRACT,[Im]:n.FUNC_REVERSE_SUBTRACT};gt[Lm]=n.MIN,gt[Dm]=n.MAX;let tt={[Nm]:n.ZERO,[Fm]:n.ONE,[Um]:n.SRC_COLOR,[Zu]:n.SRC_ALPHA,[Gm]:n.SRC_ALPHA_SATURATE,[zm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Om]:n.ONE_MINUS_SRC_COLOR,[Qu]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[Bm]:n.ONE_MINUS_DST_ALPHA,[Vm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Xm]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(D,Q,Y,de,oe,he,Ie,Ke,re,De){if(D===Er){g===!0&&(ke(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),D!==Cm){if(D!==m||De!==R){if((M!==Tr||y!==Tr)&&(n.blendEquation(n.FUNC_ADD),M=Tr,y=Tr),De)switch(D){case Ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case Ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ju:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}b=null,u=null,T=null,_=null,E.set(0,0,0),L=0,m=D,R=De}return}oe=oe||Q,he=he||Y,Ie=Ie||de,(Q!==M||oe!==y)&&(n.blendEquationSeparate(gt[Q],gt[oe]),M=Q,y=oe),(Y!==b||de!==u||he!==T||Ie!==_)&&(n.blendFuncSeparate(tt[Y],tt[de],tt[he],tt[Ie]),b=Y,u=de,T=he,_=Ie),(Ke.equals(E)===!1||re!==L)&&(n.blendColor(Ke.r,Ke.g,Ke.b,re),E.copy(Ke),L=re),m=D,R=!1}function Vt(D,Q){D.side===mn?ke(n.CULL_FACE):ge(n.CULL_FACE);let Y=D.side===Sn;Q&&(Y=!Y),Cn(Y),D.blending===Ea&&D.transparent===!1?nn(Er):nn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;o.setTest(de),de&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function wt(D){D!==wm?(ge(n.CULL_FACE),D!==O&&(D===Yu?n.cullFace(n.BACK):D===Am?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),O=D}function Pi(D){D!==F&&(H&&n.lineWidth(D),F=D)}function $t(D,Q,Y){D?(ge(n.POLYGON_OFFSET_FILL),(I!==Q||k!==Y)&&(I=Q,k=Y,a.getReversed()&&(Q=-Q,Y=-Y),n.polygonOffset(Q,Y))):ke(n.POLYGON_OFFSET_FILL)}function Yn(D){D?ge(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function Jn(D){D===void 0&&(D=n.TEXTURE0+B-1),J!==D&&(n.activeTexture(D),J=D)}function $n(D,Q,Y){Y===void 0&&(J===null?Y=n.TEXTURE0+B-1:Y=J);let de=ie[Y];de===void 0&&(de={type:void 0,texture:void 0},ie[Y]=de),(de.type!==D||de.texture!==Q)&&(J!==Y&&(n.activeTexture(Y),J=Y),n.bindTexture(D,Q||Ae[D]),de.type=D,de.texture=Q)}function z(){let D=ie[J];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Zn(){try{n.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function xe(){try{n.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ge(){try{n.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function W(){try{n.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function se(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function ne(D,Q){d[D]!==Q&&(n.pixelStorei(D,Q),d[D]=Q)}function le(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function pe(D){ae.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function $(D,Q){let Y=l.get(Q);Y===void 0&&(Y=new WeakMap,l.set(Q,Y));let de=Y.get(D);de===void 0&&(de=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,de,de),Y.set(D,de))}function Z(D,Q,Y){let oe=l.get(Q).get(D);c[oe]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,oe,Y),c[oe]=Y)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ie={},f={},c={},p=new WeakMap,x=[],S=null,g=!1,m=null,M=null,b=null,u=null,y=null,T=null,_=null,E=new Re(0,0,0),L=0,R=!1,P=null,O=null,F=null,I=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:ke,bindFramebuffer:Tt,drawBuffers:Ne,useProgram:at,setBlending:nn,setMaterial:Vt,setFlipSided:Cn,setCullFace:wt,setLineWidth:Pi,setPolygonOffset:$t,setScissorTest:Yn,activeTexture:Jn,bindTexture:$n,unbindTexture:z,compressedTexImage2D:Zn,compressedTexImage3D:yt,texImage2D:w,texImage3D:W,pixelStorei:ne,getParameter:se,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:Ge,texStorage3D:C,texSubImage2D:Mt,texSubImage3D:xe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Fe,scissor:le,viewport:pe,reset:ue}}function LS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,h=new WeakMap,d=new Set,f,p=new WeakMap,x=new Set,S=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):oa("canvas")}function M(C,w,W){let se=1,ne=Ge(C);if((ne.width>W||ne.height>W)&&(se=W/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(se*ne.width),pe=Math.floor(se*ne.height);f===void 0&&(f=m(le,pe));let $=w?m(le,pe):f;return $.width=le,$.height=pe,$.getContext("2d").drawImage(C,0,0,le,pe),Pe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+le+"x"+pe+")."),$}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function b(C){return C.generateMipmaps}function u(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,w,W,se,ne,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),W===n.SHORT&&pe&&($=pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),w===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),W===n.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),W===n.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),w===n.RGBA){let Z=le?yo:Je.getTransfer(ne);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Z===ht?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),W===n.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(C,w){let W;return C?w===null||w===Mi||w===Rr?W=n.DEPTH24_STENCIL8:w===Hn?W=n.DEPTH32F_STENCIL8:w===Ca&&(W=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mi||w===Rr?W=n.DEPTH_COMPONENT24:w===Hn?W=n.DEPTH_COMPONENT32F:w===Ca&&(W=n.DEPTH_COMPONENT16),W}function E(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Lt&&C.minFilter!==qt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);i.get(C).__ref=w,x.add(w),S.register(C,w,w)}function R(C){let w=i.get(C).__ref;w!==void 0&&(x.delete(w),S.unregister(w))}function P(C){F(C.target)}function O(C){I(C.target)}function F(C){C.removeEventListener("dispose",P),R(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",O),R(C),ee(C)}function k(){for(let C of x){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):F(w))}x.clear(),d.clear()}function B(C){let w=i.get(C);if(w.__webglInit===void 0)return;let W=C.source,se=p.get(W);if(se){let ne=se[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(C),Object.keys(se).length===0&&p.delete(W)}i.remove(C)}function H(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let W=C.source,se=p.get(W);delete se[w.__cacheKey],a.memory.textures--}function ee(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&F(W),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let le=0;le<w.__webglFramebuffer[ne].length;le++)n.deleteFramebuffer(w.__webglFramebuffer[ne][le]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=C.textures;for(let ne=0,le=se.length;ne<le;ne++){let pe=i.get(se[ne]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(C)}let X=0;function J(){X=0}function ie(){return X}function be(C){X=C}function Oe(){let C=X;return C>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ae(C,w){let W=i.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let se=C.image;if(se===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function _e(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function Ae(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Vt(W,C,w);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function ge(C,w){let W=i.get(C);if(C.version>0&&W.__version!==C.version){Cn(W,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let ke={[kn]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[ra]:n.MIRRORED_REPEAT},Tt={[Lt]:n.NEAREST,[Ol]:n.NEAREST_MIPMAP_NEAREST,[Ar]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Ra]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},Ne={[tg]:n.NEVER,[gd]:n.ALWAYS,[ng]:n.LESS,[pd]:n.LEQUAL,[ig]:n.EQUAL,[md]:n.GEQUAL,[sg]:n.GREATER,[rg]:n.NOTEQUAL};function at(C,w){if(w.type===Hn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qt||w.magFilter===Ra||w.magFilter===Ar||w.magFilter===ii||w.minFilter===qt||w.minFilter===Ra||w.minFilter===Ar||w.minFilter===ii)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ke[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ke[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ke[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Tt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Lt||w.minFilter!==Ar&&w.minFilter!==ii||w.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function gt(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),L(w));let se=w.source,ne=p.get(se);ne===void 0&&(ne={},p.set(se,ne));let le=K(w);if(le!==C.__cacheKey){ne[le]===void 0&&(ne[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[le].usedTimes++;let pe=ne[C.__cacheKey];pe!==void 0&&(ne[C.__cacheKey].usedTimes--,pe.usedTimes===0&&H(w)),C.__cacheKey=le,C.__webglTexture=ne[le].texture}return W}function tt(C,w,W){return Math.floor(Math.floor(C/W)/w)}function nn(C,w,W,se){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,se,w.data);else{le.sort((D,Q)=>D.start-Q.start);let pe=0;for(let D=1;D<le.length;D++){let Q=le[pe],Y=le[D],de=Q.start+Q.count,oe=tt(Y.start,w.width,4),he=tt(Q.start,w.width,4);Y.start<=de+1&&oe===he&&tt(Y.start+Y.count-1,w.width,4)===oe?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++pe,le[pe]=Y)}le.length=pe+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,Q=le.length;D<Q;D++){let Y=le[D],de=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),he=de%w.width,Ie=Math.floor(de/w.width),Ke=oe,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,he,Ie,Ke,re,W,se,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Vt(C,w,W){let se=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=n.TEXTURE_3D);let ne=gt(C,w),le=w.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+W);let pe=i.get(le);if(le.version!==pe.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=Je.getPrimaries(Je.workingColorSpace),De=w.colorSpace===ms?null:Je.getPrimaries(w.colorSpace),je=w.colorSpace===ms||re===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=M(w.image,!1,s.maxTextureSize);Z=Fe(w,Z);let ue=r.convert(w.format,w.colorSpace),D=r.convert(w.type),Q=T(w.internalFormat,ue,D,w.normalized,w.colorSpace,w.isVideoTexture);at(se,w);let Y,de=w.mipmaps,oe=w.isVideoTexture!==!0,he=pe.__version===void 0||ne===!0,Ie=le.dataReady,Ke=E(w,Z);if(w.isDepthTexture)Q=_(w.format===ps,w.type),he&&(oe?t.texStorage2D(n.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,Q,Z.width,Z.height,0,ue,D,null));else if(w.isDataTexture)if(de.length>0){oe&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,de[0].width,de[0].height);for(let re=0,De=de.length;re<De;re++)Y=de[re],oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,ue,D,Y.data):t.texImage2D(n.TEXTURE_2D,re,Q,Y.width,Y.height,0,ue,D,Y.data);w.generateMipmaps=!1}else oe?(he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,Z.width,Z.height),Ie&&nn(w,Z,ue,D)):t.texImage2D(n.TEXTURE_2D,0,Q,Z.width,Z.height,0,ue,D,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Q,de[0].width,de[0].height,Z.depth);for(let re=0,De=de.length;re<De;re++)if(Y=de[re],w.format!==si)if(ue!==null)if(oe){if(Ie)if(w.layerUpdates.size>0){let je=wd(Y.width,Y.height,w.format,w.type);for(let ve of w.layerUpdates){let ft=Y.data.subarray(ve*je/Y.data.BYTES_PER_ELEMENT,(ve+1)*je/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ve,Y.width,Y.height,1,ue,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ue,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Q,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ue,D,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Q,Y.width,Y.height,Z.depth,0,ue,D,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,Q,de[0].width,de[0].height);for(let re=0,De=de.length;re<De;re++)Y=de[re],w.format!==si?ue!==null?oe?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,ue,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Q,Y.width,Y.height,0,Y.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Y.width,Y.height,ue,D,Y.data):t.texImage2D(n.TEXTURE_2D,re,Q,Y.width,Y.height,0,ue,D,Y.data)}else if(w.isDataArrayTexture)if(oe){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Q,Z.width,Z.height,Z.depth),Ie)if(w.layerUpdates.size>0){let re=wd(Z.width,Z.height,w.format,w.type);for(let De of w.layerUpdates){let je=Z.data.subarray(De*re/Z.data.BYTES_PER_ELEMENT,(De+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,Z.width,Z.height,1,ue,D,je)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isData3DTexture)oe?(he&&t.texStorage3D(n.TEXTURE_3D,Ke,Q,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)):t.texImage3D(n.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(w.isFramebufferTexture){if(he)if(oe)t.texStorage2D(n.TEXTURE_2D,Ke,Q,Z.width,Z.height);else{let re=Z.width,De=Z.height;for(let je=0;je<Ke;je++)t.texImage2D(n.TEXTURE_2D,je,Q,re,De,0,ue,D,null),re>>=1,De>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),d.add(w),re.onpaint=De=>{let je=De.changedElements;for(let ve of d)je.includes(ve.image)&&(ve.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let je=n.RGBA,ve=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,ve,ft,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&he){let re=Ge(de[0]);t.texStorage2D(n.TEXTURE_2D,Ke,Q,re.width,re.height)}for(let re=0,De=de.length;re<De;re++)Y=de[re],oe?Ie&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ue,D,Y):t.texImage2D(n.TEXTURE_2D,re,Q,ue,D,Y);w.generateMipmaps=!1}else if(oe){if(he){let re=Ge(Z);t.texStorage2D(n.TEXTURE_2D,Ke,Q,re.width,re.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,D,Z)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,D,Z);b(w)&&w.mipmapsAutoUpdate===!0&&u(se),pe.__version=le.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Cn(C,w,W){if(w.image.length!==6)return;let se=gt(C,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let le=i.get(ne);if(ne.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let pe=Je.getPrimaries(Je.workingColorSpace),$=w.colorSpace===ms?null:Je.getPrimaries(w.colorSpace),Z=w.colorSpace===ms||pe===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let ve=0;ve<6;ve++)!ue&&!D?Q[ve]=M(w.image[ve],!0,s.maxCubemapSize):Q[ve]=D?w.image[ve].image:w.image[ve],Q[ve]=Fe(w,Q[ve]);let Y=Q[0],de=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),he=T(w.internalFormat,de,oe,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,Ke=le.__version===void 0||se===!0,re=ne.dataReady,De=E(w,Y);at(n.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(he=_(w.format===ps,w.type),Ke)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,Y.width,Y.height,0,de,oe,null)}else if(ue){Ie&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,Y.width,Y.height);for(let ve=0;ve<6;ve++){je=Q[ve].mipmaps;for(let ft=0;ft<je.length;ft++){let Zt=je[ft];w.format!==si?de!==null?Ie?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,0,0,Zt.width,Zt.height,de,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,he,Zt.width,Zt.height,0,Zt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,0,0,Zt.width,Zt.height,de,oe,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft,he,Zt.width,Zt.height,0,de,oe,Zt.data)}}}else{if(je=w.mipmaps,Ie&&Ke){je.length>0&&De++;let ve=Ge(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,he,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(D){Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Q[ve].width,Q[ve].height,de,oe,Q[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,Q[ve].width,Q[ve].height,0,de,oe,Q[ve].data);for(let ft=0;ft<je.length;ft++){let As=je[ft].image[ve].image;Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,0,0,As.width,As.height,de,oe,As.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,he,As.width,As.height,0,de,oe,As.data)}}else{Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de,oe,Q[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,de,oe,Q[ve]);for(let ft=0;ft<je.length;ft++){let Zt=je[ft];Ie?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,0,0,de,oe,Zt.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ft+1,he,de,oe,Zt.image[ve])}}}b(w)&&w.mipmapsAutoUpdate===!0&&u(n.TEXTURE_CUBE_MAP),le.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,W,se,ne,le){let pe=r.convert(W.format,W.colorSpace),$=r.convert(W.type),Z=T(W.internalFormat,pe,$,W.normalized,W.colorSpace),ue=i.get(w),D=i.get(W);if(D.__renderTarget=w,!ue.__hasExternalTextures){let Q=Math.max(1,w.width>>le),Y=Math.max(1,w.height>>le);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,le,Z,Q,Y,w.depth,0,pe,$,null):t.texImage2D(ne,le,Z,Q,Y,0,pe,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,D.__webglTexture,0,Mt(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(C,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let se=w.depthTexture,ne=se&&se.isDepthTexture?se.type:null,le=_(w.stencilBuffer,ne),pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(w),le,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,C)}else{let se=w.textures;for(let ne=0;ne<se.length;ne++){let le=se[ne],pe=r.convert(le.format,le.colorSpace),$=r.convert(le.type),Z=T(le.internalFormat,pe,$,le.normalized,le.colorSpace);xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(w),Z,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(w),Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(C,w,W){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(w.depthTexture);ne.__renderTarget=w;let le=se?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),se?ge(w.depthTexture,0):ae(w.depthTexture,0);let pe=ne.__webglTexture,$=Mt(w),Z=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=w.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ns)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,pe,0);else if(w.depthTexture.format===ps)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yn(C){let w=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=se}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)$t(w.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?$t(w.__webglFramebuffer[0],C,0):$t(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=n.createRenderbuffer(),Pi(w.__webglDepthbuffer[se],C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Pi(w.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(C,w,W){let se=i.get(C);w!==void 0&&wt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Yn(C)}function $n(C){let w=C.texture,W=i.get(C),se=i.get(w);C.addEventListener("dispose",O),L(C);let ne=C.textures,le=C.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=w.version,a.memory.textures++),le){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let Z=0;Z<w.mipmaps.length;Z++)W.__webglFramebuffer[$][Z]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let $=0,Z=ne.length;$<Z;$++){let ue=i.get(ne[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){let Z=ne[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ue=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),Q=T(Z.internalFormat,ue,D,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),Y=Mt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),at(n.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)wt(W.__webglFramebuffer[$][Z],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else wt(W.__webglFramebuffer[$],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(w)?u(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,Z=ne.length;$<Z;$++){let ue=ne[$],D=i.get(ue),Q=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),at(Q,ue),wt(W.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+$,Q,0),b(ue)&&u(Q)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),at($,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)wt(W.__webglFramebuffer[Z],C,w,n.COLOR_ATTACHMENT0,$,Z);else wt(W.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,$,0);b(w)?u($):w.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Yn(C)}function z(C){let w=C.textures;for(let W=0,se=w.length;W<se;W++){let ne=w[W];if(b(ne)&&ne.mipmapsAutoUpdate===!0){let le=y(C),pe=i.get(ne).__webglTexture;t.bindTexture(le,pe),u(le),t.unbindTexture()}}}let Zn=[];function yt(C){if(C.samples>0){if(xe(C)===!1){let w=C.textures,W=C.width,se=C.height,ne=n.COLOR_BUFFER_BIT,le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),$=w.length>1;if($)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let D=i.get(w[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,ne,n.NEAREST),c===!0&&(Zn.length=0,Zn.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Zn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let D=i.get(w[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Mt(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Fe(C,w){let W=C.colorSpace,se=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==vn&&W!==ms&&(Je.getTransfer(W)===ht?(se!==si||ne!==Nn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",W)),w}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=J,this.getTextureUnits=ie,this.setTextureUnits=be,this.setTexture2D=ae,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=ge,this.rebindTextures=Jn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Yn,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xe,this.dispose=k}function DS(n,e){function t(i,s=ms){let r,a=Je.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===od)return n.BYTE;if(i===cd)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===dd)return n.RGB;if(i===si)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Gs)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Ko||i===Yo||i===Jo||i===$o)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===Xl||i===jl||i===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Jl||i===$l||i===Zl||i===Ql||i===Zo||i===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Jl)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return r.COMPRESSED_RG11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===ch||i===lh||i===hh||i===uh||i===dh||i===fh||i===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mh)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bh||i===_h||i===Qo||i===vh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function OS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Sd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,b,u){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,u)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),b=M.envMap,u=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(US.makeRotationFromEuler(u)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kS(n,e,t,i){let s={},r={};function a(M,b){let u=b.program;i.uniformBlockBinding(M,u,s[M.id])}function o(M,b){let u=s[M.id];u===void 0&&(x(M),u=c(M),s[M.id]=u,M.addEventListener("dispose",g));let y=b.program;i.updateUBOMapping(M,y);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let b=n.createBuffer(),u=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,u,y),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(M){let b=s[M.id],u=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,_=u.length;T<_;T++){let E=u[T];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)h(E[L],T,L,y);else h(E,T,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,u,y){if(f(M,b,u,y)===!0){let T=M.__offset,_=M.value;if(Array.isArray(_)){let E=0;for(let L=0;L<_.length;L++){let R=_[L],P=S(R,!0);d(R,M.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,b,u){typeof M=="number"||typeof M=="boolean"?b[u]=M:M.isMatrix3?(b[u]=M.elements[0],b[u+1]=M.elements[1],b[u+2]=M.elements[2],b[u+3]=0,b[u+4]=M.elements[3],b[u+5]=M.elements[4],b[u+6]=M.elements[5],b[u+7]=0,b[u+8]=M.elements[6],b[u+9]=M.elements[7],b[u+10]=M.elements[8],b[u+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-u),u):M.toArray(b,u)}function f(M,b,u,y){let T=M.value,_=b+"_"+u;if(Array.isArray(T)){y[_]===void 0&&(y[_]=[]);let E=y[_],L=!1;for(let R=0;R<T.length;R++)p(T[R],E,R)===!0&&(L=!0);return L}return p(T,y,_)}function p(M,b,u){if(b[u]===void 0)return typeof M=="number"||typeof M=="boolean"?b[u]=M:ArrayBuffer.isView(M)?b[u]=M.slice():b[u]=M.clone(),!0;{let y=b[u];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return b[u]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function x(M){let b=M.uniforms,u=0,y=16;for(let _=0,E=b.length;_<E;_++){let L=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,P=L.length;R<P;R++){let O=L[R],F=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(b[_])||Array.isArray(O.value),k=u;for(let H=0,ee=F.length;H<ee;H++){let X=F[H],J=S(X,I),ie=u%y,be=ie%J.boundary,Oe=ie+be;u+=be,Oe!==0&&y-Oe<J.storage&&(u+=y-Oe),H===0&&(k=u),u+=J.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((u-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let T=u%y;return T>0&&(u+=y-T),M.__size=u,M.__cache={},this}function S(M,b){let u={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(u.boundary=4,u.storage=4):M.isVector2?(u.boundary=8,u.storage=8):M.isVector3||M.isColor?(u.boundary=16,u.storage=12):M.isVector4?(u.boundary=16,u.storage=16):M.isMatrix3?(u.boundary=16,u.storage=48):M.isMatrix4?(u.boundary=16,u.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(u.boundary=16,u.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(u.boundary=16,u.storage=Math.ceil(u.storage/16)*16),u}function g(M){let b=M.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function zS(){return ki===null&&(ki=new ma(BS,16,16,Gs,Si),ki.name="DFG_LUT",ki.minFilter=qt,ki.magFilter=qt,ki.wrapS=ei,ki.wrapT=ei,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var i_,s_,r_,a_,o_,c_,l_,h_,u_,d_,f_,p_,m_,g_,x_,b_,__,v_,y_,M_,S_,E_,T_,w_,A_,R_,C_,P_,I_,L_,D_,N_,F_,U_,O_,k_,B_,z_,H_,G_,V_,W_,q_,X_,j_,K_,Y_,J_,$_,Z_,Q_,ev,tv,nv,iv,sv,rv,av,ov,cv,lv,hv,uv,dv,fv,pv,mv,gv,xv,bv,_v,vv,yv,Mv,Sv,Ev,Tv,wv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Fv,Uv,Ov,kv,Bv,zv,Hv,Gv,Vv,Wv,qv,Xv,jv,Kv,Yv,Jv,$v,Zv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,hy,uy,dy,fy,py,my,gy,xy,by,_y,vy,yy,My,Sy,Ey,Ty,wy,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Fy,Ye,ye,Bi,Eh,Uy,Ug,ac,pg,Gy,Vy,Og,kg,Wy,qy,Xy,wh,iM,Bg,zg,Hg,Gg,Vg,Wg,bg,_g,vg,yg,Mg,Pd,Id,Ld,Rd,Ia,XM,jM,Tg,$M,Th,iS,rS,oS,lS,uS,pS,Nd,Fd,MS,wS,AS,RS,CS,Ng,sc,Cd,NS,FS,Ud,Od,US,qg,BS,ki,La,cc=Cs(()=>{Ad();Ad();i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,h_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,x_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L_="gl_FragColor = linearToOutputTexel( gl_FragColor );",D_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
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
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,_y=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,yy=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,wy=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:a_,alphatest_fragment:o_,alphatest_pars_fragment:c_,aomap_fragment:l_,aomap_pars_fragment:h_,batching_pars_vertex:u_,batching_vertex:d_,begin_vertex:f_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:x_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:v_,clipping_planes_vertex:y_,color_fragment:M_,color_pars_fragment:S_,color_pars_vertex:E_,color_vertex:T_,common:w_,defaultnormal_vertex:A_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:P_,emissivemap_pars_fragment:I_,colorspace_fragment:L_,colorspace_pars_fragment:D_,envmap_fragment:N_,envmap_common_pars_fragment:F_,envmap_pars_fragment:U_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:K_,envmap_vertex:k_,fog_vertex:B_,fog_pars_vertex:z_,fog_fragment:H_,fog_pars_fragment:G_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:W_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:X_,lights_pars_begin:j_,lights_toon_fragment:Y_,lights_toon_pars_fragment:J_,lights_phong_fragment:$_,lights_phong_pars_fragment:Z_,lights_physical_fragment:Q_,lights_physical_pars_fragment:ev,lights_fragment_begin:tv,lights_fragment_maps:nv,lights_fragment_end:iv,lightprobes_pars_fragment:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:ov,logdepthbuf_vertex:cv,map_fragment:lv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:dv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:xv,morphtarget_pars_vertex:bv,morphtarget_vertex:_v,normal_fragment_begin:vv,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:Sv,normal_vertex:Ev,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Cv,opaque_fragment:Pv,packing:Iv,premultiplied_alpha_fragment:Lv,project_vertex:Dv,dithering_fragment:Nv,dithering_pars_fragment:Fv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:Hv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Wv,skinnormal_vertex:qv,specularmap_fragment:Xv,specularmap_pars_fragment:jv,tonemapping_fragment:Kv,tonemapping_pars_fragment:Yv,transmission_fragment:Jv,transmission_pars_fragment:$v,uv_pars_fragment:Zv,uv_pars_vertex:Qv,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:ay,cube_frag:oy,depth_vert:cy,depth_frag:ly,distance_vert:hy,distance_frag:uy,equirect_vert:dy,equirect_frag:fy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:by,meshlambert_frag:_y,meshmatcap_vert:vy,meshmatcap_frag:yy,meshnormal_vert:My,meshnormal_frag:Sy,meshphong_vert:Ey,meshphong_frag:Ty,meshphysical_vert:wy,meshphysical_frag:Ay,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Py,points_frag:Iy,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Ny,sprite_frag:Fy},ye={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Bi={basic:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:gn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:gn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:gn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:gn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:gn([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:gn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:gn([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:gn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:gn([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:gn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:gn([ye.lights,ye.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Bi.physical={uniforms:gn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};Eh={r:0,b:0,g:0},Uy=new ze,Ug=new He;Ug.set(-1,0,0,0,1,0,0,0,1);ac=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Er});r.uniforms.tEquirect.value=t;let a=new Se(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=qt),new Ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pg=256,Gy=3,Vy=20,Og=256,kg=16,Wy=3,qy=new N,Xy=new Re,wh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new Se(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=qy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(Xy));let g=new Ma(i,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=x,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pg,vd(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===wa?this._setSize(e.image.length===0?pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mg(e,!1,!1),i=Math.log2(e)-Gy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wr||e.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=Ky());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Og*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};iM={[ed]:"LINEAR_TONE_MAPPING",[td]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[sd]:"AGX_TONE_MAPPING",[rd]:"NEUTRAL_TONE_MAPPING",[id]:"CUSTOM_TONE_MAPPING"};Bg=new Xt,zg=new rs(1,1),Hg=new Do(1),Gg=new So,Vg=new _l,Wg=new Lo,bg=[],_g=[],vg=new Float32Array(16),yg=new Float32Array(9),Mg=new Float32Array(4);Pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=EM(t.type)}},Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WM(t.type)}},Ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;Ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);qM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};XM=37297,jM=0;Tg=new He;$M={[ed]:"Linear",[td]:"Reinhard",[nd]:"Cineon",[Ta]:"ACESFilmic",[sd]:"AgX",[rd]:"Neutral",[id]:"Custom"};Th=new N;iS=/^[ \t]*#include +<([\w\d./]+)>/gm;rS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oS={[jo]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};lS={[wa]:"ENVMAP_MODE_REFRACTION"};uS={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[jm]:"ENVMAP_BLENDING_MIX",[Km]:"ENVMAP_BLENDING_ADD"};pS=0,Nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fd(e),t.set(e,i)),i}},Fd=class{constructor(e){this.id=pS++,this.code=e,this.usedTimes=0}};MS=0;wS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AS=`uniform sampler2D shadow_pass;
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
}`,RS=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],CS=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ng=new ze,sc=new N,Cd=new N;NS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FS=`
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

}`,Ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Di({vertexShader:NS,fragmentShader:FS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,x=null,S=typeof XRWebGLBinding<"u",g=new Ud,m={},M=t.getContextAttributes(),b=null,u=null,y=[],T=[],_=new Ve,E=null,L=null,R=new It;R.viewport=new pt;let P=new It;P.viewport=new pt;let O=[R,P],F=new Ll,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=y[K];return ae===void 0&&(ae=new ua,y[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=y[K];return ae===void 0&&(ae=new ua,y[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=y[K];return ae===void 0&&(ae=new ua,y[K]=ae),ae.getHandSpace()};function B(K){let ae=T.indexOf(K.inputSource);if(ae===-1)return;let _e=y[ae];_e!==void 0&&(_e.update(K.inputSource,K.frame,l||a),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let K=0;K<y.length;K++){let ae=T[K];ae!==null&&(T[K]=null,y[K].disconnect(ae))}I=null,k=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(b),p=null,f=null,d=null,s=null,u=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?ps:ns,Ae=M.stencil?Rr:Mi);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Bn(f.textureWidth,f.textureHeight,{format:si,type:Nn,depthTexture:new rs(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),u=new Bn(p.framebufferWidth,p.framebufferHeight,{format:si,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(K){for(let ae=0;ae<K.removed.length;ae++){let _e=K.removed[ae],Ae=T.indexOf(_e);Ae>=0&&(T[Ae]=null,y[Ae].disconnect(_e))}for(let ae=0;ae<K.added.length;ae++){let _e=K.added[ae],Ae=T.indexOf(_e);if(Ae===-1){for(let ke=0;ke<y.length;ke++)if(ke>=T.length){T.push(_e),Ae=ke;break}else if(T[ke]===null){T[ke]=_e,Ae=ke;break}if(Ae===-1)break}let ge=y[Ae];ge&&ge.connect(_e)}}function X(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,_e=K.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),F.near=P.near=R.near=ae,F.far=P.far=R.far=_e,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=K.layers.mask|6,R.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Ae=K.parent,ge=F.cameras;X(F,Ae);for(let ke=0;ke<ge.length;ke++)X(ge[ke],Ae);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),J(K,F,Ae)};function J(K,ae,_e){_e===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=br*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(K){return m[K]};let ie=null;function be(K,ae){if(h=ae.getViewerPose(l||a),x=ae,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(u,p.framebuffer),e.setRenderTarget(u));let Ae=!1;_e.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let Ne=0;Ne<_e.length;Ne++){let at=_e[Ne],gt=null;if(p!==null)gt=p.getViewport(at);else{let nn=d.getViewSubImage(f,at);gt=nn.viewport,Ne===0&&(e.setRenderTargetTextures(u,nn.colorTexture,nn.depthStencilTexture),e.setRenderTarget(u))}let tt=O[Ne];tt===void 0&&(tt=new It,tt.layers.enable(Ne),tt.viewport=new pt,O[Ne]=tt),tt.matrix.fromArray(at.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(at.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(gt.x,gt.y,gt.width,gt.height),Ne===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(tt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Ne=d.getDepthInformation(_e[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,s.renderState)}if(ge&&ge.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<_e.length;Ne++){let at=_e[Ne].camera;if(at){let gt=m[at];gt||(gt=new No,m[at]=gt);let tt=d.getCameraImage(at);gt.sourceTexture=tt}}}}for(let _e=0;_e<y.length;_e++){let Ae=T[_e],ge=y[_e];Ae!==null&&ge!==void 0&&ge.update(Ae,ae,l||a)}ie&&ie(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),x=null}let Oe=new Fg;Oe.setAnimationLoop(be),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},US=new ze,qg=new He;qg.set(-1,0,0,0,1,0,0,0,1);BS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;La=class{constructor(e={}){let{canvas:t=ag(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Nn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=p,g=new Set([Wl,Vl,Gl]),m=new Set([Nn,Mi,Ca,Rr,Bl,zl]),M=new Uint32Array(4),b=new Int32Array(4),u={textures:[],min:[],max:[],resolution:[]},y=null,T=null,_=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,F=null,I=null,k=null;this._outputColorSpace=lt;let B=0,H=0,ee=null,X=-1,J=null,ie=new pt,be=new pt,Oe=null,K=new Re(0),ae=0,_e=t.width,Ae=t.height,ge=1,ke=null,Tt=null,Ne=new pt(0,0,_e,Ae),at=new pt(0,0,_e,Ae),gt=!1,tt=new ks,nn=new vl,Vt=!1,Cn=!1,wt=new ze,Pi=new N,$t=new pt,Yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function $n(){return ee===null?ge:1}let z=i;function Zn(A,U){return t.getContext(A,U)}let yt,Mt,xe,Wt,Fe,Ge,C,w,W,se,ne,le,pe,$,Z,ue,D,Q,Y,de,oe,he,Ie;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){let U="webgl2";if(z=Zn(U,A),z===null)throw Zn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be("WebGLRenderer: "+A.message),A}function Ke(){yt=new $y(z),yt.init(),oe=new DS(z,yt),Mt=new zy(z,yt,e,oe),xe=new IS(z,yt),Mt.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),F=z.createFramebuffer(),I=z.createFramebuffer(),k=z.createFramebuffer(),Wt=new eM(z),Fe=new xS,Ge=new LS(z,yt,xe,Fe,Mt,oe,Wt),C=new Jy(R),w=new n_(z),he=new ky(z,w),W=new Zy(z,w,Wt,he),se=new nM(z,W,w,he,Wt),Q=new tM(z,Mt,Ge),Z=new Hy(Fe),ne=new gS(R,C,yt,Mt,he,Z),le=new OS(R,Fe),pe=new _S,$=new TS(yt),D=new Oy(R,C,xe,se,x,c),ue=new PS(R,se,Mt),Ie=new kS(z,Wt,Mt,xe),Y=new By(z,yt,Wt),de=new Qy(z,yt,Wt),Wt.programs=ne.programs,R.capabilities=Mt,R.extensions=yt,R.properties=Fe,R.renderLists=pe,R.shadowMap=ue,R.state=xe,R.info=Wt}S!==Nn&&(L=new sM(S,t.width,t.height,o,s,r));let re=new Od(R,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(_e,Ae,!1))},this.getSize=function(A){return A.set(_e,Ae)},this.setSize=function(A,U,j=!0){if(re.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Ae=U,t.width=Math.floor(A*ge),t.height=Math.floor(U*ge),j===!0&&(t.style.width=A+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(_e*ge,Ae*ge).floor()},this.setDrawingBufferSize=function(A,U,j){_e=A,Ae=U,ge=j,t.width=Math.floor(A*j),t.height=Math.floor(U*j),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(S===Nn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,U,j,V){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,U,j,V),xe.viewport(ie.copy(Ne).multiplyScalar($n()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,U,j,V){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,U,j,V),xe.scissor(be.copy(at).multiplyScalar($n()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){xe.setScissorTest(gt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){Tt=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,j=!0){let V=0;if(A){let q=!1;if(ee!==null){let me=ee.texture.format;q=g.has(me)}if(q){let me=ee.texture.type,Ee=m.has(me),fe=D.getClearColor(),Me=D.getClearAlpha(),Ce=fe.r,qe=fe.g,nt=fe.b;Ee?(M[0]=Ce,M[1]=qe,M[2]=nt,M[3]=Me,z.clearBufferuiv(z.COLOR,0,M)):(b[0]=Ce,b[1]=qe,b[2]=nt,b[3]=Me,z.clearBufferiv(z.COLOR,0,b))}else V|=z.COLOR_BUFFER_BIT}U&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),D.dispose(),pe.dispose(),$.dispose(),Ge.dispose(),Fe.dispose(),C.dispose(),se.dispose(),W.dispose(),he.dispose(),Ie.dispose(),ne.dispose(),re.dispose(),re.removeEventListener("sessionstart",Rp),re.removeEventListener("sessionend",Cp),ar.stop()};function De(A){A.preventDefault(),Mo("WebGLRenderer: Context Lost."),P=!0}function je(){Mo("WebGLRenderer: Context Restored."),P=!1;let A=Wt.autoReset,U=ue.enabled,j=ue.autoUpdate,V=ue.needsUpdate,q=ue.type;Ke(),Wt.autoReset=A,ue.enabled=U,ue.autoUpdate=j,ue.needsUpdate=V,ue.type=q}function ve(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let U=A.target;U.removeEventListener("dispose",ft),Zt(U)}function Zt(A){As(A),Fe.remove(A)}function As(A){let U=Fe.get(A).programs;U!==void 0&&(U.forEach(function(j){ne.releaseProgram(j)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,j,V,q,me){U===null&&(U=Yn);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,fe=Xx(A,U,j,V,q);xe.setMaterial(V,Ee);let Me=j.index,Ce=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(j),Me===void 0)return;Ce=2}let qe=j.drawRange,nt=j.attributes.position,Te=qe.start*Ce,it=(qe.start+qe.count)*Ce;me!==null&&(Te=Math.max(Te,me.start*Ce),it=Math.min(it,(me.start+me.count)*Ce)),Me!==null?(Te=Math.max(Te,0),it=Math.min(it,Me.count)):nt!=null&&(Te=Math.max(Te,0),it=Math.min(it,nt.count));let Ot=it-Te;if(Ot<0||Ot===1/0)return;he.setup(q,V,fe,j,Me);let _t,xt=Y;if(Me!==null&&(_t=w.get(Me),xt=de,xt.setIndex(_t)),q.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*$n()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(q.isLine){let hn=V.linewidth;hn===void 0&&(hn=1),xe.setLineWidth(hn*$n()),q.isLineSegments?xt.setMode(z.LINES):q.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else q.isPoints?xt.setMode(z.POINTS):q.isSprite&&xt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let hn=q._multiDrawStarts,we=q._multiDrawCounts,bn=q._multiDrawCount,ct=Me?w.get(Me).bytesPerElement:1,or=Fe.get(V).currentProgram.getUniforms();for(let un=0;un<bn;un++)or.setValue(z,"_gl_DrawID",un),xt.render(hn[un]/ct,we[un])}else if(q.isInstancedMesh)xt.renderInstances(Te,Ot,q.count);else if(j.isInstancedBufferGeometry){let hn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,we=Math.min(j.instanceCount,hn);xt.renderInstances(Te,Ot,we)}else xt.render(Te,Ot)};function Ap(A,U,j,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),Vt===!0&&Z.setState(A,j,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,oo(A,U,V),A.side=ni,A.needsUpdate=!0,oo(A,U,V),A.side=mn):oo(A,U,V)}this.compile=function(A,U,j=null){j===null&&(j=A),O!==null&&O.renderStart(A,U,j),T=$.get(j),T.init(U),E.push(T),j.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Cn=this.localClippingEnabled,Vt=Z.init(this.clippingPlanes,Cn),Vt===!0&&Z.setGlobalState(this.clippingPlanes,U),O!==null&&ue.render(T.state.shadowsArray,j,U);let V=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){let fe=me[Ee];Ap(fe,j,U,q),V.add(fe)}else Ap(me,j,U,q),V.add(me)}),T=E.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,U,j=null){let V=this.compile(A,U,j);return new Promise(q=>{function me(){if(V.forEach(function(Ee){let Me=Fe.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Ee)}),V.size===0){q(A);return}setTimeout(me,10)}yt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let fu=null;function Wx(A){fu&&fu(A)}function Rp(){ar.stop()}function Cp(){ar.start()}let ar=new Fg;ar.setAnimationLoop(Wx),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(A){fu=A,re.setAnimationLoop(A),A===null?ar.stop():ar.start()},re.addEventListener("sessionstart",Rp),re.addEventListener("sessionend",Cp),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(A,U);let j=re.enabled===!0&&re.isPresenting===!0,V=L!==null&&(ee===null||j)&&L.begin(R,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,ee),T=$.get(A,E.length),T.init(U),T.state.textureUnits=Ge.getTextureUnits(),E.push(T),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?nn.setFromArrayCamera(U):tt.setFromProjectionMatrix(wt,ti,U.reversedDepth),Cn=this.localClippingEnabled,Vt=Z.init(this.clippingPlanes,Cn),y=pe.get(A,_.length),y.init(),_.push(y),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&pu(Ee,U,-1/0,R.sortObjects)}pu(A,U,0,R.sortObjects),y.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&y.sort(ke,Tt),Jn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Jn&&D.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&Z.beginShadows();let q=T.state.shadowsArray;if(ue.render(q,A,U),Vt===!0&&Z.endShadows(),(V&&L.hasRenderPass())===!1){let Ee=y.opaque,fe=y.transmissive;if(T.setupLights(),U.isArrayCamera){let Me=U.cameras;if(fe.length>0)for(let Ce=0,qe=Me.length;Ce<qe;Ce++){let nt=Me[Ce];Ip(Ee,fe,A,nt)}Jn&&D.render(A);for(let Ce=0,qe=Me.length;Ce<qe;Ce++){let nt=Me[Ce];Pp(y,A,nt,nt.viewport)}}else fe.length>0&&Ip(Ee,fe,A,U),Jn&&D.render(A),Pp(y,A,U)}ee!==null&&H===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),V&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),he.resetDefaultState(),X=-1,J=null,E.pop(),E.length>0?(T=E[E.length-1],Ge.setTextureUnits(T.state.textureUnits),Vt===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,O!==null&&O.renderEnd()};function pu(A,U,j,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ee=U.isArrayCamera?nn:tt;if(!A.frustumCulled||A.intersectsFrustum(Ee)){V&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let fe=se.update(A),Me=A.material;Me.visible&&y.push(A,fe,Me,j,$t.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ee=U.isArrayCamera?nn:tt;if(!A.frustumCulled||A.intersectsFrustum(Ee)){let fe=se.update(A),Me=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(Me)){let Ce=fe.groups;for(let qe=0,nt=Ce.length;qe<nt;qe++){let Te=Ce[qe],it=Me[Te.materialIndex];it&&it.visible&&y.push(A,fe,it,j,$t.z,Te,U)}}else Me.visible&&y.push(A,fe,Me,j,$t.z,null,U)}}}let me=A.children;for(let Ee=0,fe=me.length;Ee<fe;Ee++)pu(me[Ee],U,j,V)}function Pp(A,U,j,V){let{opaque:q,transmissive:me,transparent:Ee}=A;T.setupLightsView(j),Vt===!0&&Z.setGlobalState(R.clippingPlanes,j),V&&xe.viewport(ie.copy(V)),q.length>0&&Fc(q,U,j),me.length>0&&Fc(me,U,j),Ee.length>0&&Fc(Ee,U,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ip(A,U,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Te=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Te?Si:Nn,minFilter:ii,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let me=T.state.transmissionRenderTarget[V.id],Ee=V.viewport||ie;me.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(K),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),Jn&&D.render(j);let qe=R.toneMapping;R.toneMapping=Ui;let nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Vt===!0&&Z.setGlobalState(R.clippingPlanes,V),Fc(A,j,V),Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let it=0,Ot=U.length;it<Ot;it++){let _t=U[it],{object:xt,geometry:hn,material:we,group:bn}=_t;if(we.side===mn&&xt.layers.test(V.layers)){let ct=we.side;we.side=Sn,we.needsUpdate=!0,Lp(xt,j,V,hn,we,bn),we.side=ct,we.needsUpdate=!0,Te=!0}}Te===!0&&(Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me))}R.setRenderTarget(fe,Me,Ce),R.setClearColor(K,ae),nt!==void 0&&(V.viewport=nt),R.toneMapping=qe}function Fc(A,U,j){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){let Ee=A[q],{object:fe,geometry:Me,group:Ce}=Ee,qe=Ee.material;qe.allowOverride===!0&&V!==null&&(qe=V),fe.layers.test(j.layers)&&Lp(fe,U,j,Me,qe,Ce)}}function Lp(A,U,j,V,q,me){O!==null&&q.isNodeMaterial&&O.setObject(A,q),A.onBeforeRender(R,U,j,V,q,me),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,U,j,V,A,me),q.transparent===!0&&q.side===mn&&q.forceSinglePass===!1?(q.side=Sn,q.needsUpdate=!0,R.renderBufferDirect(j,U,V,q,A,me),q.side=ni,q.needsUpdate=!0,R.renderBufferDirect(j,U,V,q,A,me),q.side=mn):R.renderBufferDirect(j,U,V,q,A,me),A.onAfterRender(R,U,j,V,q,me)}function Dp(A){let U=0;for(let j of A)j.texture!==null&&U++;return U}function oo(A,U,j){U.isScene!==!0&&(U=Yn);let V=Fe.get(A),q=T.state.lights,me=T.state.shadowsArray,Ee=q.state.version,fe=ne.getParameters(A,q.state,me,U,j,T.state.lightProbeGridArray),Me=ne.getProgramCacheKey(fe),Ce=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,qe),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",ft),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let nt=Ce.get(Me);if(nt!==void 0){if(V.currentProgram===nt&&V.lightsStateVersion===Ee)return Fp(A,fe),nt}else fe.uniforms=ne.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,j,fe),A.onBeforeCompile(fe,R),nt=ne.acquireProgram(fe,Me),Ce.set(Me,nt),V.uniforms=fe.uniforms;let Te=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Te.clippingPlanes=Z.uniform),Fp(A,fe),V.needsLights=Kx(A),V.lightsStateVersion=Ee,V.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Dp(T.state.lightProbeGridArray),V.currentProgram=nt,V.uniformsList=null,nt}function qx(A,U,j,V,q){let me=Fe.get(A),Ee=me.currentProgram.id+","+V+","+q,fe=me.programVariants.get(Ee);return fe===void 0?(fe=oo(A,U,j),me.programVariants.set(Ee,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=q),fe}function Np(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ia.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Fp(A,U){let j=Fe.get(A);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Xx(A,U,j,V,q){U.isScene!==!0&&(U=Yn),Ge.resetTextureUnits();let me=U.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,fe=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Je.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=C.get(V.envMap||Ee,Me),qe=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,nt=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!j.morphAttributes.position,it=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,_t=Ui;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(_t=R.toneMapping);let xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,hn=xt!==void 0?xt.length:0,we=Fe.get(V),bn=T.state.lights;if(Vt===!0&&(Cn===!0||A!==J)){let At=A===J&&V.id===X;Z.setState(V,A,At)}let ct=!1,or=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==bn.state.version||q.isBatchedMesh&&we.batching===!1||!q.isBatchedMesh&&we.batching===!0||q.isBatchedMesh&&we.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&we.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&we.instancing===!1||!q.isInstancedMesh&&we.instancing===!0||q.isSkinnedMesh&&we.skinning===!1||!q.isSkinnedMesh&&we.skinning===!0||q.isInstancedMesh&&we.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&we.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&we.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&we.instancingMorph===!1&&q.morphTexture!==null||we.envMap!==Ce||V.fog===!0&&we.fog!==me||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==qe||we.vertexTangents!==nt||we.morphTargets!==Te||we.morphNormals!==it||we.morphColors!==Ot||we.morphTargetsCount!==hn||we.numLightProbeGrids!==Dp(T.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==fe||we.toneMapping!==_t)&&(or=!0):(ct=!0,we.__version=V.version);let un=we.currentProgram;(ct===!0||or===!0)&&(un=or===!0?qx(V,U,q,fe,_t):oo(V,U,q),O&&V.isNodeMaterial&&O.onUpdateProgram(V,un,we));let Uc=!1,Rs=!1,cr=!1,rt=un.getUniforms(),sn=we.uniforms;if(xe.useProgram(un.program)&&(Uc=!0,Rs=!0,cr=!0),V.id!==X&&(X=V.id,Rs=!0),Uc||J!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(z,"projectionMatrix",A.projectionMatrix),rt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Qt=rt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,Pi.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&rt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Rs=!0,cr=!0)}if(we.needsLights&&(bn.state.sunShadowMap.length>0&&rt.setValue(z,"sunShadowMap",bn.state.sunShadowMap,Ge),bn.state.directionalShadowMap.length>0&&rt.setValue(z,"directionalShadowMap",bn.state.directionalShadowMap,Ge),bn.state.spotShadowMap.length>0&&rt.setValue(z,"spotShadowMap",bn.state.spotShadowMap,Ge),bn.state.pointShadowMap.length>0&&rt.setValue(z,"pointShadowMap",bn.state.pointShadowMap,Ge)),q.isSkinnedMesh){rt.setOptional(z,q,"bindMatrix"),rt.setOptional(z,q,"bindMatrixInverse");let At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),rt.setValue(z,"boneTexture",At.boneTexture,Ge))}q.isBatchedMesh&&(rt.setOptional(z,q,"batchingTexture"),rt.setValue(z,"batchingTexture",q._matricesTexture,Ge),rt.setOptional(z,q,"batchingIdTexture"),rt.setValue(z,"batchingIdTexture",q._indirectTexture,Ge),rt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(z,"batchingColorTexture",q._colorsTexture,Ge));let mi=j.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Q.update(q,j,un),(Rs||we.receiveShadow!==q.receiveShadow)&&(we.receiveShadow=q.receiveShadow,rt.setValue(z,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=zS()),Rs){if(rt.setValue(z,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&jx(sn,cr),me&&V.fog===!0&&le.refreshFogUniforms(sn,me),le.refreshMaterialUniforms(sn,V,ge,Ae,T.state.transmissionRenderTarget[A.id]),we.needsLights&&we.numLightProbeGrids>0){let At=u,Qt=0;for(let Ki of T.state.lightProbeGridArray)Ki.texture!==null&&(At.textures[Qt]=Ki.texture,At.min[Qt]=Ki.boundingBox.min,At.max[Qt]=Ki.boundingBox.max,At.resolution[Qt]=Ki.resolution,Qt++);for(let Ki in At)At[Ki].length=Qt;sn.probesSH.value=At.textures,sn.probesMin.value=At.min,sn.probesMax.value=At.max,sn.probesResolution.value=At.resolution}Ia.upload(z,Np(we),sn,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ia.upload(z,Np(we),sn,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(z,"center",q.center),rt.setValue(z,"modelViewMatrix",q.modelViewMatrix),rt.setValue(z,"normalMatrix",q.normalMatrix),rt.setValue(z,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let At=V.uniformsGroups;for(let Qt=0,Ki=At.length;Qt<Ki;Qt++){let Op=At[Qt];Ie.update(Op,un),Ie.bind(Op,un)}}return un}function jx(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Kx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,U,j){let V=Fe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=U,Fe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let j=Fe.get(A);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,j=0){ee=A,B=U,H=j;let V=null,q=!1,me=!1;if(A){let fe=Fe.get(A);if(fe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(z.FRAMEBUFFER,fe.__webglFramebuffer),ie.copy(A.viewport),be.copy(A.scissor),Oe=A.scissorTest,xe.viewport(ie),xe.scissor(be),xe.setScissorTest(Oe),X=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(A);else if(fe.__hasExternalTextures)Ge.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qe=A.depthTexture;if(fe.__boundDepthTexture!==qe){if(qe!==null&&Fe.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Ce=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?V=Ce[U][j]:V=Ce[U],q=!0):A.samples>0&&Ge.useMultisampledRTT(A)===!1?V=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[j]:V=Ce,ie.copy(A.viewport),be.copy(A.scissor),Oe=A.scissorTest}else ie.copy(Ne).multiplyScalar(ge).floor(),be.copy(at).multiplyScalar(ge).floor(),Oe=gt;if(j!==0&&(V=F),xe.bindFramebuffer(z.FRAMEBUFFER,V)&&xe.drawBuffers(A,V),xe.viewport(ie),xe.scissor(be),xe.setScissorTest(Oe),q){let fe=Fe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,j)}else if(me){let fe=U;for(let Me=0;Me<A.textures.length;Me++){let Ce=Fe.get(A.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,j,fe)}}else if(A!==null&&j!==0){let fe=Fe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,j)}X=-1};function Up(A){let U=Fe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Mt.textureFormatReadable(A.format),U.__typeReadable=Mt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,j,V,q,me,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(z.FRAMEBUFFER,Me);try{let Ce=A.textures[fe],qe=Ce.format,nt=Ce.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Te=Up(Ce);if(Te.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&j>=0&&j<=A.height-q&&z.readPixels(U,j,V,q,oe.convert(qe),oe.convert(nt),me)}finally{let Ce=ee!==null?Fe.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,U,j,V,q,me,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me)if(U>=0&&U<=A.width-V&&j>=0&&j<=A.height-q){xe.bindFramebuffer(z.FRAMEBUFFER,Me);let Ce=A.textures[fe],qe=Ce.format,nt=Ce.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+fe);let Te=Up(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(U,j,V,q,oe.convert(qe),oe.convert(nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ot=ee!==null?Fe.get(ee).__webglFramebuffer:null;xe.bindFramebuffer(z.FRAMEBUFFER,Ot);let _t=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cg(z,_t,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,it),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(it),z.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,j=0){let V=Math.pow(2,-j),q=Math.floor(A.image.width*V),me=Math.floor(A.image.height*V),Ee=U!==null?U.x:0,fe=U!==null?U.y:0;Ge.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ee,fe,q,me),xe.unbindTexture()},this.copyTextureToTexture=function(A,U,j=null,V=null,q=0,me=0){let Ee,fe,Me,Ce,qe,nt,Te,it,Ot,_t=A.isCompressedTexture?A.mipmaps[me]:A.image;if(j!==null)Ee=j.max.x-j.min.x,fe=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Ce=j.min.x,qe=j.min.y,nt=j.isBox3?j.min.z:0;else{let rt=Math.pow(2,-q);Ee=Math.floor(_t.width*rt),fe=Math.floor(_t.height*rt),A.isDataArrayTexture?Me=_t.depth:A.isData3DTexture?Me=Math.floor(_t.depth*rt):Me=1,Ce=0,qe=0,nt=0}V!==null?(Te=V.x,it=V.y,Ot=V.z):(Te=0,it=0,Ot=0);let xt=oe.convert(U.format),hn=oe.convert(U.type),we;U.isData3DTexture?(Ge.setTexture3D(U,0),we=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),we=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),we=z.TEXTURE_2D),xe.activeTexture(z.TEXTURE0),xe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let bn=xe.getParameter(z.UNPACK_ROW_LENGTH),ct=xe.getParameter(z.UNPACK_IMAGE_HEIGHT),or=xe.getParameter(z.UNPACK_SKIP_PIXELS),un=xe.getParameter(z.UNPACK_SKIP_ROWS),Uc=xe.getParameter(z.UNPACK_SKIP_IMAGES);xe.pixelStorei(z.UNPACK_ROW_LENGTH,_t.width),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_t.height),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(z.UNPACK_SKIP_ROWS,qe),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let Rs=A.isDataArrayTexture||A.isData3DTexture,cr=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let rt=Fe.get(A),sn=Fe.get(U),mi=Fe.get(rt.__renderTarget),At=Fe.get(sn.__renderTarget);xe.bindFramebuffer(z.READ_FRAMEBUFFER,mi.__webglFramebuffer),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Qt=0;Qt<Me;Qt++)Rs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,q,nt+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,me,Ot+Qt)),z.blitFramebuffer(Ce,qe,Ce+Ee,qe+fe,Te,it,Te+Ee,it+fe,z.DEPTH_BUFFER_BIT,z.NEAREST);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Fe.has(A)){let rt=Fe.get(A),sn=Fe.get(U);xe.bindFramebuffer(z.READ_FRAMEBUFFER,I),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<Me;mi++)Rs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.__webglTexture,q,nt+mi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rt.__webglTexture,q),cr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,me,Ot+mi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,me),q!==0?z.blitFramebuffer(Ce,qe,Ce+Ee,qe+fe,Te,it,Te+Ee,it+fe,z.COLOR_BUFFER_BIT,z.NEAREST):cr?z.copyTexSubImage3D(we,me,Te,it,Ot+mi,Ce,qe,Ee,fe):z.copyTexSubImage2D(we,me,Te,it,Ce,qe,Ee,fe);xe.bindFramebuffer(z.READ_FRAMEBUFFER,null),xe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else cr?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(we,me,Te,it,Ot,Ee,fe,Me,xt,hn,_t.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(we,me,Te,it,Ot,Ee,fe,Me,xt,_t.data):z.texSubImage3D(we,me,Te,it,Ot,Ee,fe,Me,xt,hn,_t):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,Te,it,Ee,fe,xt,hn,_t.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,Te,it,_t.width,_t.height,xt,_t.data):z.texSubImage2D(z.TEXTURE_2D,me,Te,it,Ee,fe,xt,hn,_t);xe.pixelStorei(z.UNPACK_ROW_LENGTH,bn),xe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),xe.pixelStorei(z.UNPACK_SKIP_PIXELS,or),xe.pixelStorei(z.UNPACK_SKIP_ROWS,un),xe.pixelStorei(z.UNPACK_SKIP_IMAGES,Uc),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(we),xe.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&Ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ge.setTextureCube(A,0):A.isData3DTexture?Ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ge.setTexture2DArray(A,0):Ge.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){B=0,H=0,ee=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}});function kd(n,e){if(e===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Pa||e===nc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Pa)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var jg=Cs(()=>{cc()});function Kg(n){let e=new Map,t=new Map,i=n.clone();return Yg(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Yg(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Yg(n.children[i],e.children[i],t)}var Jg=Cs(()=>{});function HS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Ct(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}function WS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new as({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),n.DefaultMaterial}function Pr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function zi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(i){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function XS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jS(n){let e,t=n.extensions&&n.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hd(t.attributes):e=n.indices+":"+Hd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Hd(n.targets[i]);return e}function Hd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function ff(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function KS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function JS(n,e,t){let i=e.attributes,s=new Dt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let h=ff(Na[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let S=ff(Na[f.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function e0(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=df[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Je.workingColorSpace!==vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),zi(n,e),JS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qS(n,e.targets,t):n})}var Ch,$e,Gd,Vd,Wd,qd,Xd,jd,Kd,Yd,Jd,$d,Zd,Qd,ef,tf,nf,sf,rf,Ph,af,t0,lc,$g,of,cf,lf,hf,Ih,GS,uf,ri,Na,Zg,Qg,Bd,df,Vs,VS,zd,YS,pf,n0=Cs(()=>{cc();jg();Jg();Ch=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Ph(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ph(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new af(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ds.extractUrlBase(e);a=ds.resolveURL(l,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new _a(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===t0){try{a[$e.KHR_BINARY_GLTF]=new of(e)}catch(d){s&&s(d);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case $e.KHR_MATERIALS_UNLIT:a[d]=new Vd;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[d]=new cf(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[d]=new lf;break;case $e.KHR_MESH_QUANTIZATION:a[d]=new hf;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};$e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gd=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],vn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new us(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mr(h),l.distance=d;break;case"spot":l=new Go(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Vd=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Xe}extendParams(e,t,i){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(r,r)}return Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,lt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qd=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,lt)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let i=Ct(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},sf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},rf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Ph=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,f,s.mode,s.filter),p})})}else return null}},af=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ri.TRIANGLES&&l.mode!==ri.TRIANGLE_STRIP&&l.mode!==ri.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let x of d){let S=new ze,g=new N,m=new Bt,M=new N(1,1,1),b=new vr(x.geometry,x.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,S.compose(g,m,M));let u=null;for(let y in c)if(y==="_COLOR_0"){let T=c[y];b.instanceColor=new is(T.array,T.itemSize,T.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(u===null){let _=b.geometry;u=new Nt,u.name=_.name;for(let E in _.attributes)u.setAttribute(E,_.attributes[E]);for(let E in _.morphAttributes)u.morphAttributes[E]=_.morphAttributes[E];_.index!==null&&u.setIndex(_.index),u.morphTargetsRelative=_.morphTargetsRelative;for(let E of _.groups)u.addGroup(E.start,E.count,E.materialIndex);_.boundingBox!==null&&(u.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(u.boundingSphere=_.boundingSphere.clone()),u.drawRange.start=_.drawRange.start,u.drawRange.count=_.drawRange.count,u.userData=Object.assign({},_.userData),b.geometry=u}let T=c[y];u.setAttribute(y,new is(T.array,T.itemSize,T.normalized))}Et.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},t0="glTF",lc=12,$g={JSON:1313821514,BIN:5130562},of=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==t0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lc,r=new DataView(e,lc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===$g.JSON){let l=new Uint8Array(e,lc+a,o);this.content=i.decode(l)}else if(c===$g.BIN){let l=lc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=df[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=df[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],p=Na[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let S=p.attributes[x],g=c[x];g!==void 0&&(S.normalized=g)}d(p)},o,l,vn,f)})})}},lf=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hf=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Ih=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(i-t)/h,f=d*d,p=f*d,x=e*l,S=x-l,g=-2*p+3*f,m=p-f,M=1-g,b=m-f+d;for(let u=0;u!==o;u++){let y=a[S+u+o],T=a[S+u+c]*h,_=a[x+u+o],E=a[x+u]*h;r[u]=M*y+b*T+g*_+m*E}return r}},GS=new Bt,uf=class extends Ih{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return GS.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zg={9728:Lt,9729:qt,9984:Ol,9985:Ra,9986:Ar,9987:ii},Qg={33071:ei,33648:ra,10497:kn},Bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},VS={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},zd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};YS=new ze,pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _a(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Pr(r,o,s),zi(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Bd[s.type],o=Na[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rn(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bd[s.type],l=Na[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,f=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,S,g;if(p&&p!==d){let m=Math.floor(f/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(M);b||(S=new l(o,m*p,s.count*p/h),b=new da(S,p/h),t.cache.add(M,b)),g=new fa(b,c,f%p/h,x)}else o===null?S=new l(s.count*c):S=new l(o,f,s.count*c),g=new rn(S,c,x);if(s.sparse!==void 0){let m=Bd.SCALAR,M=Na[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,u=s.sparse.values.byteOffset||0,y=new M(a[1],b,s.sparse.count*m),T=new l(a[2],u,s.sparse.count*c);o!==null&&(g=new rn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,E=y.length;_<E;_++){let L=y[_];if(g.setX(L,T[_*c]),c>=2&&g.setY(L,T[_*c+1]),c>=3&&g.setZ(L,T[_*c+2]),c>=4&&g.setW(L,T[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zg[f.magFilter]||qt,h.minFilter=Zg[f.minFilter]||ii,h.wrapS=Qg[f.wrapS]||kn,h.wrapT=Qg[f.wrapT]||kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,x){t.parse(f,p,x)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(p,x){let S=p;t.isImageBitmapLoader===!0&&(S=function(g){let m=new Xt(g);m.needsUpdate=!0,p(m)}),t.load(ds.resolveURL(f,r.path),S,void 0,x)})})}let d=h.then(function(f){return l===!0&&o.revokeObjectURL(c),zi(f,a),f.userData.mimeType=a.mimeType||KS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new ga,yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Bs,yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return as}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let d=s[$e.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],vn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,lt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);let h=r.alphaMode||zd.OPAQUE;if(h===zd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Xe&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Xe&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Xe){let d=r.emissiveFactor;o.emissive=new Re().setRGB(d[0],d[1],d[2],vn)}return r.emissiveTexture!==void 0&&a!==Xe&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),zi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Pr(s,d,r),d})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return e0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=jS(l),d=s[h];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=e0(new Nt,l,t),l.mode===ri.TRIANGLE_STRIP?f=f.then(p=>kd(p,nc)):l.mode===ri.TRIANGLE_FAN&&(f=f.then(p=>kd(p,Pa))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?WS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let p=0,x=h.length;p<x;p++){let S=h[p],g=a[p],m,M=l[p];if(g.mode===ri.TRIANGLES||g.mode===ri.TRIANGLE_STRIP||g.mode===ri.TRIANGLE_FAN||g.mode===void 0){let b=r.isSkinnedMesh===!0,u=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");b&&u===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&u?new Ao(S,M):new Se(S,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ri.LINES)m=new Co(S,M);else if(g.mode===ri.LINE_STRIP)m=new ss(S,M);else if(g.mode===ri.LINE_LOOP)m=new Po(S,M);else if(g.mode===ri.POINTS)m=new Io(S,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&XS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),zi(m,r),g.extensions&&Pr(s,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,x=d.length;p<x;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Pr(s,d[0],r),d[0];let f=new St;r.extensions&&Pr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=d.length;p<x;p++)f.add(d[p]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new It(Sh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),zi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let f=new ze;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ro(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){let p=s.channels[d],x=s.samplers[p.sampler],S=p.target,g=S.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;S.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(x),h.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let f=d[0],p=d[1],x=d[2],S=d[3],g=d[4],m=[];for(let b=0,u=f.length;b<u;b++){let y=f[b],T=p[b],_=x[b],E=S[b],L=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=i._createAnimationTracks(y,T,_,E,L);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let M=new yr(r,void 0,m);return zi(M,s),M})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,YS)});for(let p=0,x=d.length;p<x;p++)h.add(d[p]);if(h.userData.pivot!==void 0&&d.length>0){let p=h.userData.pivot,x=d[0];h.pivot=new N().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new pa:l.length>1?h=new St:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let d=0,f=l.length;d<f;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),zi(h,r),r.extensions&&Pr(i,h,r),r.matrix!==void 0){let d=new ze;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new St;i.name&&(r.name=s.createUniqueName(i.name)),zi(r,i),i.extensions&&Pr(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let f=c[h];f.parent!==null?r.add(Kg(f)):r.add(f)}let l=h=>{let d=new Map;for(let[f,p]of s.associations)(f instanceof yn||f instanceof Xt)&&d.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Vs[r.path]===Vs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Vs[r.path]){case Vs.weights:h=cs;break;case Vs.rotation:h=ls;break;case Vs.translation:case Vs.scale:h=zs;break;default:i.itemSize===1?h=cs:h=zs;break}let d=s.interpolation!==void 0?VS[s.interpolation]:xr,f=this._getArrayFromAccessor(i);for(let p=0,x=c.length;p<x;p++){let S=new h(c[p]+"."+Vs[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=ff(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ls?uf:Ih;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var i0,s0=Cs(()=>{i0=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var M=new Uint8Array(m.length),b=0;b<m.length;++b){var u=m.charCodeAt(b);M[b]=u>96?u-97:u>64?u-39:u+4}for(var y=0,b=0;b<m.length;++b)M[y++]=M[b]<60?i[M[b]]:(M[b]-60)*64+M[++b];return M.buffer.slice(0,y)}function c(m,M,b,u,y,T,_){var E=m.exports.sbrk,L=u+3&-4,R=E(L*y),P=E(T.length),O=new Uint8Array(m.exports.memory.buffer);O.set(T,P);var F=M(R,u,y,P,T.length);if(F==0&&_&&_(R,L,y),b.set(O.subarray(R,R+u*y)),E(R-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(m){var M={object:new Worker(m),pending:0,requests:{}};return M.object.onmessage=function(b){var u=b.data;M.pending-=u.count,M.requests[u.id][u.action](u.value),delete M.requests[u.id]},M}function x(m){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),b=new Blob([M],{type:"text/javascript"}),u=URL.createObjectURL(b),y=d.length;y<m;++y)d[y]=p(u);for(var y=m;y<d.length;++y)d[y].object.postMessage({});d.length=m,URL.revokeObjectURL(u)}function S(m,M,b,u,y){for(var T=d[0],_=1;_<d.length;++_)d[_].pending<T.pending&&(T=d[_]);return new Promise(function(E,L){var R=new Uint8Array(b),P=++f;T.pending+=m,T.requests[P]={resolve:E,reject:L},T.object.postMessage({id:P,count:m,size:M,source:R,mode:u,filter:y},[R.buffer])})}function g(m){var M=m.data;self.ready.then(function(b){if(!M.id)return self.close();try{var u=new Uint8Array(M.count*M.size);c(b,b.exports[M.mode],u,M.count,M.size,M.source,b.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:u},[u.buffer])}catch(y){self.postMessage({id:M.id,count:M.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,M,b,u,y){c(r,r.exports.meshopt_decodeVertexBuffer,m,M,b,u,r.exports[l[y]])},decodeIndexBuffer:function(m,M,b,u){c(r,r.exports.meshopt_decodeIndexBuffer,m,M,b,u)},decodeIndexSequence:function(m,M,b,u){c(r,r.exports.meshopt_decodeIndexSequence,m,M,b,u)},decodeGltfBuffer:function(m,M,b,u,y,T){c(r,r.exports[h[y]],m,M,b,u,r.exports[l[T]])},decodeGltfBufferAsync:function(m,M,b,u,y){return d.length>0?S(m,M,b,h[u],l[y]):a.then(function(){var T=new Uint8Array(m*M);return c(r,r.exports[h[u]],T,m,M,b,r.exports[l[y]]),T})}}})()});var Af={};$x(Af,{chime:()=>cn,emptyClick:()=>Ef,explosion:()=>kh,initAudio:()=>Mf,musicState:()=>eE,pauseMusic:()=>Fa,pop:()=>wf,reloadClick:()=>ka,setBattleDuck:()=>Uh,setMusic:()=>Dr,setVolume:()=>Oh,settings:()=>Gn,shot:()=>Oa,splat:()=>Tf,toggle:()=>Ua,uiTap:()=>Tn,unlock:()=>Ws});function l0(){try{localStorage.setItem(c0,JSON.stringify(Gn))}catch{}}function a0(n,e){let t=new Audio;return t.src=n,t.loop=e,t.preload=e?"auto":"none",t.setAttribute("playsinline",""),t.crossOrigin="anonymous",{el:t,gain:null}}function QS(){if(We)return We;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;We=new n,hc=We.createGain(),hc.connect(We.destination),Dh=We.createGain(),Dh.connect(hc),Ir=We.createGain(),Ir.connect(hc);let e=We.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=4,Ir.disconnect(),Ir.connect(e),e.connect(hc),Sf(),gf=We.createBuffer(1,We.sampleRate,We.sampleRate);let t=gf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;for(let i of[ai,...an])if(i)try{let s=We.createMediaElementSource(i.el);i.gain=We.createGain(),i.gain.gain.value=0,s.connect(i.gain),i.gain.connect(Dh)}catch{i.gain=null}return We}function Mf(n="audio/"){ai=a0(n+"menu.mp3",!0),an=[1,2,3].map(t=>a0(n+"battle"+t+".mp3",!1)),an.forEach((t,i)=>t.el.addEventListener("ended",()=>{En==="battle"&&Wn===i&&u0()})),document.addEventListener("visibilitychange",()=>{document.hidden?(d0(),We&&We.suspend().catch(()=>{})):(We&&We.resume().catch(()=>{}),yf||f0())});let e=()=>{Ws()};window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",e,{capture:!0})}function Ws(){if(QS(),We&&We.state!=="running"&&We.resume().catch(()=>{}),!xf){xf=!0;for(let n of[ai,...an]){if(!n||n===ai&&En==="menu"||En==="battle"&&an[Wn]===n)continue;let t=n.el.play();t&&t.then&&t.then(()=>{h0(n)||n.el.pause()}).catch(()=>{})}if(En!=="none"){let n=En;En="none",Dr(n)}}}function h0(n){return n===ai&&En==="menu"||En==="battle"&&an[Wn]===n}function Sf(){We&&(Dh.gain.value=Gn.musicOn?Gn.music:0,Ir.gain.value=Gn.sfxOn?Gn.sfx:0)}function Lr(n,e,t){if(!n)return;if(!n.gain){n.el.volume=Math.max(0,Math.min(1,e));return}let i=n.gain.gain,s=We.currentTime;i.cancelScheduledValues(s),i.setValueAtTime(i.value,s),i.linearRampToValueAtTime(e,s+t)}function Fh(n){if(yf||document.hidden)return;let e=n.el.play();e&&e.catch&&e.catch(()=>{})}function bf(n,e){setTimeout(()=>{h0(n)||n.el.pause()},e)}function u0(){let n;do n=Math.floor(Math.random()*an.length);while(an.length>1&&n===r0);let e=an[Wn];Wn=n,r0=n;let t=an[n];e&&e!==t&&(Lr(e,0,1),bf(e,1100));try{t.el.currentTime=0}catch{}We&&(Lr(t,0,.01),Lr(t,Nh,1.2)),Fh(t)}function Dr(n){if(n===En)return;let e=En;if(En=n,!!We){if(e==="menu"&&(Lr(ai,0,1),bf(ai,1100)),e==="battle"&&an[Wn]){let t=an[Wn];Lr(t,0,1),Wn=-1,bf(t,1100)}n==="menu"&&(Lr(ai,$S,1.2),Fh(ai)),n==="battle"&&(Nh=vf,u0())}}function Uh(n){Nh=n?ZS:vf,En==="battle"&&an[Wn]&&Lr(an[Wn],Nh,.6)}function d0(){ai&&ai.el.pause(),an.forEach(n=>n.el.pause())}function f0(){En==="menu"?Fh(ai):En==="battle"&&an[Wn]&&Fh(an[Wn])}function Fa(n){yf=n,n?d0():f0()}function Oh(n,e){Gn[n]=e,l0(),Sf()}function Ua(n){return Gn[n]=!Gn[n],l0(),Sf(),Gn[n]}function eE(){return{mode:En,cur:Wn,unlocked:xf,ctx:We?We.state:"none"}}function Hi(n,e,t=12){if(!We||We.state!=="running"||!Gn.sfxOn)return!1;let i=We.currentTime;return mf[n]&&i-mf[n]<e||_f>=t?!1:(mf[n]=i,!0)}function oi(n){_f++,setTimeout(()=>{_f--},n*1e3+30)}function p0(n,e,t,i,s){n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(t,e+i),n.gain.exponentialRampToValueAtTime(1e-4,e+i+s)}function Vn(n,e,t,i,s,r,a,o){let c=We.createBufferSource();c.buffer=gf,c.playbackRate.value=.8+Math.random()*.4;let l=We.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(s,n),r&&(l.Q.value=r),o&&l.frequency.exponentialRampToValueAtTime(o,n+e);let h=We.createGain();p0(h,n,t,.002,a??e),c.connect(l),l.connect(h),h.connect(Ir),c.start(n,Math.random()*.5),c.stop(n+e+.05)}function on(n,e,t,i,s,r,a=.002){let o=We.createOscillator();o.type=e,o.frequency.setValueAtTime(t,n),i!==t&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+s);let c=We.createGain();p0(c,n,r,a,s),o.connect(c),c.connect(Ir),o.start(n),o.stop(n+s+.05)}function Oa(n,e){if(n==="plasma")return tE();if(n==="launcher")return nE();let t=o0[n]||o0.pistol;if(!Hi("shot",t.gap))return;let i=We.currentTime,s=t.v*(e?.35:1);if(e){Vn(i,.07,s,"bandpass",1800,1.5,.06),on(i,"sine",160,80,.05,s*.4),oi(.1);return}Vn(i,t.d,s,t.nt,t.nf,t.q,t.d*.8),Vn(i,.03,s*.7,"highpass",4e3,.5,.025);let[r,a,o,c]=t.th;on(i,"sine",r,a,o,s*c),t.tail&&Vn(i+.05,.9,s*.25,"lowpass",900,.4,.85,200),oi(t.d+(t.tail?1:0))}function tE(){if(!Hi("shot",.05))return;let n=We.currentTime;on(n,"sawtooth",1400,180,.14,.18),on(n,"square",900,120,.1,.1),Vn(n,.05,.15,"highpass",3e3,.7,.04),oi(.16)}function nE(){if(!Hi("shot",.08))return;let n=We.currentTime;Vn(n,.5,.5,"bandpass",500,1.2,.45,2500),on(n,"sine",90,50,.2,.5),oi(.5)}function kh(n=1){if(!Hi("boom",.06,14))return;let e=We.currentTime;Vn(e,1.1*n,.9,"lowpass",1600,.6,1*n,120),on(e,"sine",110,30,.6*n,1),Vn(e,.06,.5,"highpass",2500,.5,.05),oi(1.2*n)}function ka(n){if(!Hi("reload"+(n?1:0),.15))return;let e=We.currentTime;on(e,"square",n?1700:1100,n?1300:800,.03,.12),Vn(e,.03,.2,"highpass",3e3,1,.025),n&&(on(e+.08,"square",2100,1500,.03,.12),Vn(e+.08,.03,.22,"highpass",3500,1,.025)),oi(.15)}function Ef(){if(!Hi("empty",.25))return;let n=We.currentTime;on(n,"square",2400,2e3,.02,.1),Vn(n,.02,.15,"highpass",5e3,1,.015),oi(.05)}function Tf(){if(!Hi("splat",.06))return;let n=We.currentTime;Vn(n,.12,.28,"lowpass",900,2,.1,250),on(n,"sine",300,120,.08,.15),oi(.13)}function wf(){if(!Hi("pop",.05))return;let n=We.currentTime;on(n,"sine",260,900,.09,.35),Vn(n,.18,.3,"lowpass",1200,1.5,.16,200),on(n+.05,"triangle",700,1400,.08,.15),oi(.2)}function cn(n="buy"){if(!Hi("chime"+n,n==="coin"?.07:.1))return;let e=We.currentTime;if(n==="coin"){on(e,"triangle",1800+Math.random()*200,1800,.08,.06),oi(.08);return}on(e,"triangle",988,988,.12,.22),on(e+.08,"triangle",1319,1319,.22,.22),on(e+.08,"sine",2637,2637,.18,.05),oi(.3)}function Tn(){if(!Hi("ui",.05))return;let n=We.currentTime;on(n,"sine",900,1300,.06,.12),oi(.06)}var c0,Lh,Gn,$S,vf,ZS,We,hc,Dh,Ir,gf,ai,an,Wn,r0,En,yf,xf,Nh,_f,mf,o0,m0=Cs(()=>{c0="tamakiAudio",Lh=(()=>{try{return JSON.parse(localStorage.getItem(c0))||{}}catch{return{}}})(),Gn={music:Lh.music??.7,sfx:Lh.sfx??1,musicOn:Lh.musicOn??!0,sfxOn:Lh.sfxOn??!0};$S=.45,vf=.26,ZS=.18,We=null,gf=null,ai=null,an=[],Wn=-1,r0=-1,En="none",yf=!1,xf=!1,Nh=vf;_f=0,mf={};o0={pistol:{gap:.05,v:.55,d:.16,nf:2600,nt:"bandpass",q:.9,th:[180,70,.08,.5]},magnum:{gap:.08,v:.8,d:.42,nf:1400,nt:"lowpass",q:.7,th:[120,40,.28,.9]},smg:{gap:.04,v:.38,d:.08,nf:3200,nt:"bandpass",q:1.1,th:[220,90,.05,.35]},ar:{gap:.045,v:.5,d:.16,nf:2e3,nt:"bandpass",q:.8,th:[150,55,.12,.65]},shotgun:{gap:.08,v:.9,d:.45,nf:1100,nt:"lowpass",q:.6,th:[95,35,.3,1]},sniper:{gap:.1,v:.9,d:.9,nf:3600,nt:"lowpass",q:.5,th:[130,35,.35,.9],tail:1}}});function dc(n,e,t,i,s=0,r=8){mc.push({cx:n,cz:e,hx:Math.max(.15,t),hz:Math.max(.15,i),cos:Math.cos(s),sin:Math.sin(s),top:r})}function rE(n,e=.92,t){let i=n.rotation.y;n.rotation.y=0,n.updateMatrixWorld(!0),Ft.setFromObject(n);let s=(Ft.max.x-Ft.min.x)*.5*e,r=(Ft.max.z-Ft.min.z)*.5*e,a=t??Math.max(.6,Ft.max.y);n.rotation.y=i,n.updateMatrixWorld(!0),dc(n.position.x,n.position.z,s,r,i,a)}function qs(n,e,t){for(let i=0;i<4;i++){let s=!1;for(let r of mc){let a=n-r.cx,o=e-r.cz,c=a*r.cos-o*r.sin,l=a*r.sin+o*r.cos,h=Math.max(-r.hx,Math.min(r.hx,c)),d=Math.max(-r.hz,Math.min(r.hz,l)),f=c-h,p=l-d,x=Math.hypot(f,p),S,g,m;if(x<1e-6){let M=r.hx-Math.abs(c),b=r.hz-Math.abs(l);M<b?(S=c>=0?1:-1,g=0,m=M+t):(S=0,g=l>=0?1:-1,m=b+t)}else if(x<t)S=f/x,g=p/x,m=t-x;else continue;n+=(S*r.cos+g*r.sin)*m,e+=(-S*r.sin+g*r.cos)*m,s=!0}if(!s)break}return n=Math.max(uc.minX+t,Math.min(uc.maxX-t,n)),e=Math.max(uc.minZ+t,Math.min(uc.maxZ-t,e)),{x:n,z:e}}function Ti(n,e){let t=qs(n.position.x,n.position.z,e);n.position.x=t.x,n.position.z=t.z}function qn(n,e,t,i,s=.9){let r=t-n,a=i-e,o=1.0001,c=null;for(let l of mc){if(s>l.top+.05)continue;let h=(n-l.cx)*l.cos-(e-l.cz)*l.sin,d=(n-l.cx)*l.sin+(e-l.cz)*l.cos,f=r*l.cos-a*l.sin,p=r*l.sin+a*l.cos,x=0,S=1,g=0,m=1;if(Math.abs(f)<1e-9){if(h<-l.hx||h>l.hx)continue}else{let M=(-l.hx-h)/f,b=(l.hx-h)/f,u=-1,y=1;if(M>b){let T=M;M=b,b=T,u=1,y=-1}if(M>x&&(x=M,g=0,m=u),S=Math.min(S,b),x>S)continue}if(Math.abs(p)<1e-9){if(d<-l.hz||d>l.hz)continue}else{let M=(-l.hz-d)/p,b=(l.hz-d)/p,u=-1,y=1;if(M>b){let T=M;M=b,b=T,u=1,y=-1}if(M>x&&(x=M,g=1,m=u),S=Math.min(S,b),x>S)continue}if(x<o&&x>=0&&x<=1){o=x;let M=g===0?m:0,b=g===1?m:0;c={t:x,x:n+r*x,z:e+a*x,nx:M*l.cos+b*l.sin,nz:-M*l.sin+b*l.cos}}}return c}function _s(n,e,t,i,s=.9){let r=qn(n,e,t,i,s);return!!(r&&r.t<.98)}function b0(n,e,t=11){let i=[];for(let r of Ba)Math.hypot(r.x-n,r.z-e)>=t&&i.push(r);let s=i.length?i:Ba.length?Ba:null;if(s){let r=s[Math.random()*s.length|0];return qs(r.x+(Math.random()-.5)*.8,r.z+(Math.random()-.5)*.8,.6)}return qs(n+12,e,.6)}function xc(n,e,t=14,i=26,s=.65){let r=null,a=-1/0;for(let o=0;o<32;o++){let c=Math.random()*Math.PI*2,l=t+Math.random()*(i-t),h=n+Math.cos(c)*l,d=e+Math.sin(c)*l,f=qs(h,d,s),p=Math.hypot(f.x-n,f.z-e);if(p<t-2.5||p>i+4||Math.hypot(f.x-h,f.z-d)>2.4)continue;let S=(_s(n,e,f.x,f.z,1)?0:6)+(p>=t&&p<=i?2:0)+Math.random();S>a&&(a=S,r=f)}return r||b0(n,e,t)}function zh(n,e,t,i,s=2.5){let r=t-n,a=i-e,o=Math.hypot(r,a)||1;r/=o,a/=o;let c=qn(n,e,n+r*s,e+a*s,.9);if(!c)return{x:r,z:a};let l=[],h=-c.nz,d=c.nx;for(let f of[1,-1]){let p=h*f,x=d*f;qn(n,e,n+p*s,e+x*s,.9)||l.push({x:p,z:x,pref:r*p+a*x+.15})}for(let f of[.6,-.6,1.15,-1.15,1.7,-1.7]){let p=Math.cos(f),x=Math.sin(f),S=r*p-a*x,g=r*x+a*p;qn(n,e,n+S*s,e+g*s,.9)||l.push({x:S,z:g,pref:1-Math.abs(f)*.28})}return l.sort((f,p)=>p.pref-f.pref),l.length?{x:l[0].x,z:l[0].z}:{x:c.nx,z:c.nz}}function Nf(n){n.updateMatrixWorld(!0),Ft.setFromObject(n),n.position.y-=Ft.min.y}function aE(n,e){n.updateMatrixWorld(!0),Ft.setFromObject(n);let t=[],i=new N;for(let[s,r]of e||[[0,0],[Ut*.12,0],[-Ut*.12,0],[0,Ut*.12],[0,-Ut*.12]]){i.set(n.position.x+s,Ft.max.y+4,n.position.z+r),Lf.set(i,sE);let a=Lf.intersectObject(n,!0);a.length&&t.push(a[0].point.y)}if(!t.length){Nf(n);return}t.sort((s,r)=>s-r),n.position.y-=t[t.length*.4|0]}function gs(n,{height:e,length:t,width:i}={}){let s=n.scene;s.updateMatrixWorld(!0),Ft.setFromObject(s);let r=Ft.getCenter(new N);s.position.sub(r),s.updateMatrixWorld(!0),Ft.setFromObject(s),Ft.getSize(xs);let a=1;return e?a=e/Math.max(xs.y,.001):t?a=t/Math.max(xs.x,xs.z,.001):i&&(a=i/Math.max(xs.x,xs.z,.001)),s.scale.multiplyScalar(a),s.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!1,o.frustumCulled=!0,o.material&&(o.material.side=ni,o.material.metalness=o.material.metalness??0,o.material.roughness=Math.min(o.material.roughness??1,.95)))}),s.updateMatrixWorld(!0),s}function oE(n,e){let t=n.clone(!0);if(e&&e!==16777215){let i=new Re(e);t.traverse(s=>{!s.isMesh||!s.material||(s.material=s.material.clone(),s.material.color.multiply(i))})}return t}function fc(n,e=256,t=1,i=1){let s=document.createElement("canvas");s.width=s.height=e,n(s.getContext("2d"),e);let r=new zn(s);return r.colorSpace=lt,r.wrapS=r.wrapT=kn,r.repeat.set(t,i),r.anisotropy=2,r.needsUpdate=!0,r}function gc(n,e){return n%2===0||e%2===0}function g0(n,e){return n%2===0&&e%2===0}function cE(n,e){return n===-3&&e===-3}function lE(n,e){return n===3&&e===3}function hE(n,e){let t=[{dix:1,diz:0,rot:Math.PI/2},{dix:-1,diz:0,rot:-Math.PI/2},{dix:0,diz:1,rot:0},{dix:0,diz:-1,rot:Math.PI}],i=t[0],s=-1e9;for(let r of t){if(!gc(n+r.dix,e+r.diz))continue;let a=n+r.dix,o=e+r.diz,l=(a===0||o===0?8:0)-(Math.abs(n)+Math.abs(e))*.1;l>s&&(s=l,i=r)}return i}function uE(){let n=new Rt({map:fc((a,o)=>{a.fillStyle="#3a3d42",a.fillRect(0,0,o,o);for(let c=0;c<120;c++)a.fillStyle=c%2?"#34373c":"#41454b",a.fillRect(Math.random()*o,Math.random()*o,4+Math.random()*10,2)},128,2,4)}),e=new Rt({map:fc((a,o)=>{a.fillStyle="#8a8680",a.fillRect(0,0,o,o),a.strokeStyle="#7a766f",a.lineWidth=2;for(let c=0;c<o;c+=32)a.beginPath(),a.moveTo(c,0),a.lineTo(c,o),a.stroke(),a.beginPath(),a.moveTo(0,c),a.lineTo(o,c),a.stroke()},128,1,4)}),t=new Rt({color:10131086}),i=new Xe({color:14070330}),s=new Rt({map:fc((a,o)=>{a.fillStyle="#4a433c",a.fillRect(0,0,o,o),a.strokeStyle="#3e3832",a.lineWidth=2;for(let c=0;c<o;c+=32)a.beginPath(),a.moveTo(c,0),a.lineTo(c,o),a.stroke(),a.beginPath(),a.moveTo(0,c),a.lineTo(o,c),a.stroke();for(let c=0;c<30;c++)a.fillStyle=c%2?"#524940":"#433c36",a.fillRect(Math.random()*o,Math.random()*o,6,6)},128,2,2)}),r=new Rt({map:fc((a,o)=>{a.fillStyle="#3a522f",a.fillRect(0,0,o,o);let c=a.getImageData(0,0,o,o),l=c.data;for(let h=0;h<l.length;h+=4){let d=(Math.random()-.5)*16;l[h]=Math.max(0,Math.min(255,58+d)),l[h+1]=Math.max(0,Math.min(255,82+d)),l[h+2]=Math.max(0,Math.min(255,47+d))}a.putImageData(c,0,0)},64,3,3)});return{asphalt:n,walk:e,curb:t,paint:i,lot:s,outside:r}}function dE(n,e){let t=new St,i=.012,s=new Se(new pn(Rf,Ut),n.asphalt);s.rotation.x=-Math.PI/2,s.position.y=i,t.add(s);let r=new Se(new pn(If,Ut),n.walk);r.rotation.x=-Math.PI/2,r.position.set(-(Rf+If)/2,i+.004,0),t.add(r);let a=r.clone();a.position.x*=-1,t.add(a);let o=new Se(new jt(.12,.12,Ut),n.curb);o.position.set(-Rf/2,.06,0),t.add(o);let c=o.clone();c.position.x*=-1,t.add(c);let l=new Se(new pn(.12,1.1),n.paint);l.rotation.x=-Math.PI/2,l.position.y=i+.008;for(let h=-Ut/2+1.1;h<Ut/2-.6;h+=2.2){let d=l.clone();d.position.z=h,t.add(d)}return e||(t.rotation.y=Math.PI/2),t}function fE(n,e,t){n.fillStyle=t.mortar,n.fillRect(0,0,e,e);let i=10,s=22;for(let r=0,a=0;r<e;r+=i,a++){let o=a%2*(s/2);for(let c=-s;c<e;c+=s){let l=Math.sin(c*12.3+r*7.1)*.5+.5;n.fillStyle=l>.66?t.brickA:l>.33?t.brickB:t.brickC,n.fillRect(c+o+1,r+1,s-2,i-2)}}}function pE(n,e){return fc((t,i)=>{fE(t,i,n);let s=e,r=28,a=36,o=18,c=28,l=(i-c-16)/s;for(let h=0;h<s;h++){let d=c+h*l+10;for(let f=16;f<i-16;f+=r+o){t.fillStyle="#2a2420",t.fillRect(f-2,d-2,r+4,a+4);let p=(f+h*17)%5!==0;t.fillStyle=p?n.window:"#1a1814",t.fillRect(f,d,r,a),p&&(t.fillStyle="rgba(255,220,140,.35)",t.fillRect(f,d,r,8)),t.strokeStyle="#3a332c",t.lineWidth=2,t.beginPath(),t.moveTo(f+r/2,d),t.lineTo(f+r/2,d+a),t.stroke(),t.beginPath(),t.moveTo(f,d+a/2),t.lineTo(f+r,d+a/2),t.stroke()}}t.fillStyle=n.base,t.fillRect(0,i-54,i,54),t.fillStyle=n.window;for(let h=12;h<i-12;h+=50)t.fillRect(h,i-46,40,32);t.fillStyle="#2a2420",t.fillRect(i/2-14,i-50,28,46)},256,1,1)}function Pf(n,e){let t=[{brickA:"#8a3a32",brickB:"#7a322c",brickC:"#9a4a40",mortar:"#6a4a42",window:"#ffc878",base:"#5a2c28",awning:"#2f6b55",neon:16762941},{brickA:"#6a3030",brickB:"#5a2828",brickC:"#7a3c3c",mortar:"#4a3030",window:"#ffd59a",base:"#3a2020",awning:"#1e5a62",neon:4122308},{brickA:"#a07952",brickB:"#8c6844",brickC:"#b08960",mortar:"#6e5840",window:"#ffe0a0",base:"#5a4430",awning:"#8a2a28",neon:16738890},{brickA:"#6a5a52",brickB:"#5a4c46",brickC:"#7a6a62",mortar:"#4a403c",window:"#e8d8a8",base:"#3a3430",awning:"#2f6b55",neon:16732120},{brickA:"#8a5a4a",brickB:"#7a4c40",brickC:"#9a6a58",mortar:"#5a4038",window:"#ffcc88",base:"#4a3028",awning:"#3a3a4a",neon:16769162}],i=t[n%t.length],s=2+n%2,r=e??6.4+n%3*.3,a=8.2,o=5.6+s*1.15,c=new St,l=new Rt({map:pE(i,s)}),h=new Se(new jt(r,o,a),l);h.position.y=o/2,c.add(h);let d=new Se(new jt(r+.15,.18,a+.15),new Rt({color:4867392}));if(d.position.y=o+.05,c.add(d),n%2===0){let b=new Se(new jt(.9,.55,.7),new Rt({color:9080466}));b.position.set(r*.2,o+.4,-a*.15),c.add(b)}let f=new Se(new jt(r*.92,.12,.85),new Rt({color:i.awning}));f.position.set(0,2.35,a/2+.3),c.add(f);let p=new Se(new jt(r*.92,.04,.86),new Rt({color:15918800}));p.position.set(0,2.28,a/2+.3),c.add(p);let x=new Se(new jt(.06,.9,.06),new Rt({color:2761760}));x.position.set(-r*.35,3.1,a/2+.15),c.add(x);let S=new Se(new jt(.12,.85,.5),new Rt({color:i.neon,emissive:i.neon,emissiveIntensity:.35}));S.position.set(-r*.35,2.7,a/2+.42),c.add(S);let g=new Rt({color:12855842,emissive:5902344,emissiveIntensity:.4});for(let b of[1,-1])for(let u of[-r*.28,r*.28]){let y=new Se(new Ln(.16,8,6),g);y.position.set(u,2.05,b*(a/2+.28)),c.add(y)}let m=f.clone();m.position.z*=-1,c.add(m);let M=p.clone();return M.position.z*=-1,c.add(M),c.userData.depth=a,c.userData.width=r,c.userData.height=o,c.traverse(b=>{b.isMesh&&(b.castShadow=b.receiveShadow=!1,b.frustumCulled=!0)}),c}function Ei(n,e,t,i,s,r={}){return e.position.x=t,e.position.z=i,e.rotation.y=s,n.add(e),r.surface?aE(e):Nf(e),r.collide&&rE(e,r.collidePad??.9,r.top),e}async function mE(n,e){mc.length=0,Ba.length=0,Cf.length=0;let t;try{t=await Promise.all(pc.map(F=>n(F)))}catch(F){return console.warn("map load failed",F),!1}let i={};pc.forEach((F,I)=>{i[F.split("/").pop().replace(".glb","")]=t[I]});let s=gs(i.map_crossroads,{width:Ut}),r=gs(i.map_plaza,{width:Ut*1.015}),a=gs(i.map_grass,{width:Ut*1.015}),o=gs(i.map_noodle,{height:7.1}),c=gs(i.map_bench,{length:1.85}),l=gs(i.map_fence,{height:1.25}),h=gs(i.map_taxi,{length:4.4}),d=gs(i.map_van,{length:5.2}),f=gs(i.map_police,{length:4.5});o.updateMatrixWorld(!0),Ft.setFromObject(o),Ft.getSize(xs);let p=xs.z,x=xs.x,S=uE(),g=Ut,m=new Se(new pn(220,220),S.outside);m.rotation.x=-Math.PI/2,m.position.y=-.03,e.add(m);let M=[16777215,16766132,16769162,16761032,15266047,16771280],b=0,u=0;for(let F=bs;F<=Gi;F++)for(let I=bs;I<=Gi;I++){let be=function(K,ae,_e=0){let Ae=g/2-ae/2-.12,ge=k+ee.dix*Ae+X*_e,ke=B+ee.diz*Ae+J*_e;Ei(e,K,ge,ke,ee.rot,{collide:!0,collidePad:1.02,top:9})},Oe=function(K,ae){let _e=g-K-.35;if(_e<1.2)return;let Ae=6.2,ge=Math.min(g*.9,ae*2+.4),ke=new St,Tt=new Se(new jt(ge,Ae,_e),new Rt({color:8014402}));Tt.position.y=Ae/2,ke.add(Tt);let Ne=new Se(new jt(ge+.12,.16,_e+.12),new Rt({color:4867392}));Ne.position.y=Ae+.05,ke.add(Ne);let at=g/2-_e/2-.08;Ei(e,ke,k-ee.dix*at,B-ee.diz*at,ee.rot,{collide:!0,collidePad:1,top:9})},k=I*g,B=F*g;if(g0(I,F)){Ei(e,s.clone(!0),k,B,0,{surface:!0});continue}if(gc(I,F)){let ae=dE(S,I===bs||I===0||I===Gi);ae.position.set(k,0,B),e.add(ae);continue}if(cE(I,F)){Ei(e,a.clone(!0),k,B,0,{surface:!0});continue}if(lE(I,F)){Ei(e,r.clone(!0),k,B,0,{surface:!0});continue}let H=new Se(new pn(g*1.01,g*1.01),S.lot);H.rotation.x=-Math.PI/2,H.position.set(k,.01,B),e.add(H);let ee=hE(I,F),X=-ee.diz,J=ee.dix;if((I*3+F*5+11)%5===0&&b<10){let K=oE(o,M[b++%M.length]);if(be(K,p,0),x<g*.72){let ae=Pf(u++,3.6),_e=x/2+ae.userData.width/2+.18;_e+ae.userData.width/2<g/2-.12&&be(ae,ae.userData.depth,_e)}Oe(p,Math.max(x,4)*.5)}else{let K=Pf(u++,4.15),ae=Pf(u++,4.15),Ae=K.userData.width/2+.08/2;be(K,K.userData.depth,-Ae),be(ae,ae.userData.depth,Ae)}}let y=-3*g,T=-3*g;Ei(e,c.clone(!0),y-2.2,T+1.4,Math.PI*.08,{collide:!0,collidePad:.85,top:.7}),Ei(e,c.clone(!0),y+2,T+1.8,-Math.PI*.5,{collide:!0,collidePad:.85,top:.7}),Ei(e,c.clone(!0),y-1.8,T-2.4,Math.PI*.5,{collide:!0,collidePad:.85,top:.7}),Ei(e,c.clone(!0),y+2.2,T-2,0,{collide:!0,collidePad:.85,top:.7}),Nf(l),l.updateMatrixWorld(!0),Ft.setFromObject(l);let _=Math.max(Ft.max.x-Ft.min.x,Ft.max.z-Ft.min.z,.8),E=(()=>{let F=null;return l.traverse(I=>{I.isMesh&&!F&&(F=I)}),F})(),L=[{x1:-ut,z1:-ut,x2:ut,z2:-ut},{x1:ut,z1:-ut,x2:ut,z2:ut},{x1:ut,z1:ut,x2:-ut,z2:ut},{x1:-ut,z1:ut,x2:-ut,z2:-ut}],R=[];for(let F of L){let I=F.x2-F.x1,k=F.z2-F.z1,B=Math.hypot(I,k),H=Math.atan2(-k,I),ee=Math.max(1,Math.round(B/Math.max(.6,_*.92)));for(let X=0;X<ee;X++){let J=(X+.5)/ee;R.push({x:F.x1+I*J,z:F.z1+k*J,rot:H})}}if(dc(0,-ut,ut+.2,.22,0,1.35),dc(0,ut,ut+.2,.22,0,1.35),dc(ut,0,.22,ut+.2,0,1.35),dc(-ut,0,.22,ut+.2,0,1.35),E){let F=new vr(E.geometry,E.material,R.length);F.frustumCulled=!1,F.castShadow=F.receiveShadow=!1;let I=l.position.y;for(let k=0;k<R.length;k++){let B=R[k];l.position.set(B.x,I,B.z),l.rotation.y=B.rot,l.updateMatrixWorld(!0),F.setMatrixAt(k,E.matrixWorld)}F.instanceMatrix.needsUpdate=!0,e.add(F)}else for(let F of R)Ei(e,l.clone(!0),F.x,F.z,F.rot,{collide:!0,collidePad:.7,top:1.35});function P(F,I,k,B,H){let ee=Ei(e,F.clone(!0),I,k,B,{collide:!0,collidePad:.9,top:H});Cf.push(ee)}let O=1.15;P(h,1*g+2.2,O,Math.PI/2,1.7),P(h,-2*g-2,-O,-Math.PI/2,1.7),P(d,-O,2*g+2.4,Math.PI,2.2),P(d,3*g-2,2*g+O,Math.PI/2,2.2),P(f,-1*g-2.2,-O,-Math.PI/2,1.6),P(f,O,-2*g-2.2,0,1.6),P(h,2*g+O,3*g-2,0,1.7),P(f,-3*g+2,1*g-O,-Math.PI/2,1.6);for(let F=bs;F<=Gi;F++)for(let I=bs;I<=Gi;I++){if(!gc(F,I)||g0(F,I))continue;let k=F*g,B=I*g;if(Math.hypot(k,B)<16)continue;let H=qs(k,B,.7);Math.hypot(H.x-k,H.z-B)<2.8&&Ba.push(H)}return x0(),window.__map={ARENA:iE,TILE:Ut,BOUNDS:uc,HALF:ut,obstacles:mc,spawns:Ba,cars:Cf,resolvePos:qs,constrain:Ti,spawnEnemyPos:b0,spawnAroundPlayer:xc,steerSeek:zh,segmentHit:qn,blockedBetween:_s,streetPads:Hh,navNodes:et,getNavNodes:Xs,nearestNav:za,navPath:Gh,snapToNav:Ha,buildStreetNav:x0,currentMapId:Df,MAPS:Bh},!0}function Hh(){let n=[];for(let e=bs;e<=Gi;e++)for(let t=bs;t<=Gi;t++){if(!gc(t,e))continue;let i=t*Ut,s=e*Ut,r=qs(i,s,.7);Math.hypot(r.x-i,r.z-s)<2.8&&n.push({x:r.x,z:r.z})}return n}function Xs(){return et}function x0(){et.length=0;let n=Object.create(null),e=(t,i)=>t+","+i;for(let t=bs;t<=Gi;t++)for(let i=bs;i<=Gi;i++){if(!gc(i,t))continue;let s=i*Ut,r=t*Ut,a=qs(s,r,.5),o=Math.hypot(a.x-s,a.z-r)<2.8?a.x:s,c=Math.hypot(a.x-s,a.z-r)<2.8?a.z:r;n[e(i,t)]=et.length,et.push({x:o,z:c,ix:i,iz:t,links:[]})}for(let t of et)for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=n[e(t.ix+i,t.iz+s)];if(r==null||t.links.includes(r))continue;t.links.push(r),et[r].links.includes(et.indexOf(t))}for(let t=0;t<et.length;t++)for(let i of et[t].links)et[i].links.includes(t)||et[i].links.push(t);return et}function za(n,e){let t=0,i=1e9;for(let s=0;s<et.length;s++){let r=(et[s].x-n)*(et[s].x-n)+(et[s].z-e)*(et[s].z-e);r<i&&(i=r,t=s)}return t}function Ha(n,e){if(!et.length)return{x:n,z:e};let t=et[za(n,e)];return{x:t.x,z:t.z}}function Gh(n,e,t,i){if(!et.length)return[{x:t,z:i}];let s=za(n,e),r=za(t,i);if(s===r)return[{x:et[r].x,z:et[r].z,i:r}];let a=et.length,o=[s],c=new Int32Array(a).fill(-1),l=new Float32Array(a).fill(1/0),h=new Float32Array(a).fill(1/0),d=new Uint8Array(a),f=g=>Math.hypot(et[g].x-et[r].x,et[g].z-et[r].z);for(l[s]=0,h[s]=f(s),d[s]=1;o.length;){let g=0;for(let M=1;M<o.length;M++)h[o[M]]<h[o[g]]&&(g=M);let m=o.splice(g,1)[0];if(d[m]=0,m===r)break;for(let M of et[m].links){let b=Math.hypot(et[M].x-et[m].x,et[M].z-et[m].z),u=l[m]+b;u+1e-6<l[M]&&(c[M]=m,l[M]=u,h[M]=u+f(M),d[M]||(o.push(M),d[M]=1))}}if(c[r]===-1&&s!==r)return[{x:et[r].x,z:et[r].z,i:r}];let p=[],x=r,S=0;for(;x!==-1&&S++<a+2;)p.push({x:et[x].x,z:et[x].z,i:x}),x=c[x];return p.reverse(),p}async function _0(n,e,t){let i=Bh[t]||Bh[Df]||Bh.city;return Df=i.id,i.load(n,e)}var Ut,pc,bs,Gi,If,Rf,ut,uc,iE,mc,Ba,Cf,Ft,xs,sE,Lf,lR,hR,uR,dR,fR,et,Bh,Df,v0=Cs(()=>{cc();Ut=9,pc=["models/map_crossroads.glb","models/map_plaza.glb","models/map_grass.glb","models/map_noodle.glb","models/map_bench.glb","models/map_fence.glb","models/map_taxi.glb","models/map_van.glb","models/map_police.glb"],bs=-4,Gi=4,If=Ut*.26,Rf=Ut-If*2,ut=(Gi+.5)*Ut,uc={minX:-ut+.15,maxX:ut-.15,minZ:-ut+.15,maxZ:ut-.15},iE=ut,mc=[],Ba=[],Cf=[],Ft=new Dt,xs=new N,sE=new N(0,-1,0),Lf=new Xo;Lf.far=80;lR=new ze,hR=new Bt,uR=new N,dR=new N,fR=new Pn;et=[];Bh={city:{id:"city",name:"Chinatown",files:pc,load:mE}},Df="city"});var hw=Jx(()=>{cc();n0();s0();m0();v0();var Jt=new URLSearchParams(location.search),G=n=>document.getElementById(n),gE=!Jt.has("noflip"),tn={tamaki:{name:"TAMAKI",file:"models/tamaki.glb",dance:"All_Night_Dance"},ruby:{name:"RUBY",file:"models/ruby.glb",dance:"FunnyDancing_01"},gold:{name:"GUARDIAN",file:"models/gold.glb",dance:"Hip_Hop_Dance"},commander:{name:"COMMANDER",file:"models/commander.glb",dance:"Breakdance_1990"},dizze:{name:"DIZZE",file:"models/dizze.glb",dance:"Pop_Dance_LSA2"},loftie:{name:"LOFTIE",file:"models/loftie.glb",dance:"Hip_Hop_Dance_2"},wuki:{name:"WUKI",file:"models/wuki.glb",dance:"Bass_Beats"}},up={tamaki:"#3ddc84",ruby:"#ff3b5c",gold:"#ffc83d",commander:"#5b8db8",dizze:"#ff6fb5",loftie:"#3ee6c4",wuki:"#ffe03d"},Ts=4,D0={m9:"pistol",glock:"pistol",deagle:"magnum",python:"magnum",mp5:"smg",type100:"smg",ak47:"ar",sig552:"ar",aug:"ar",high_power_ar:"ar",rifle:"plasma",mossberg:"shotgun",spas:"shotgun",aa12:"shotgun",tac_sniper:"sniper",barrett:"sniper",rpg7:"launcher",javelin:"launcher",m202:"launcher"},xE={beats:"wuki",pop:"dizze",break:"commander",hiphop:"loftie"};function N0(n){return n=xE[n]||n,tn[n]?n:"tamaki"}var Ue={m9:{name:"BERETTA",file:"models/m9.glb",dmg:1,rate:.2,pellets:1,spread:.025,mag:15,reload:.8,recoil:.15,range:8.5,splash:0,infinite:!1,price:0,ammoPrice:8,ammoPack:45,length:.34,startReserve:45},deagle:{name:"DEAGLE",file:"models/deagle.glb",dmg:3,rate:.45,pellets:1,spread:.015,mag:7,reload:1.1,recoil:.5,range:10,splash:0,infinite:!1,price:60,ammoPrice:20,ammoPack:21,length:.36,startReserve:21},rifle:{name:"PULSE RIFLE",file:"models/weapon.glb",dmg:2,rate:.11,pellets:1,spread:.03,mag:36,reload:1.2,recoil:.15,range:10,splash:0,infinite:!1,price:120,ammoPrice:25,ammoPack:60,length:.78,startReserve:90},ak47:{name:"AK-47",file:"models/ak47.glb",dmg:2,rate:.1,pellets:1,spread:.05,mag:30,reload:1.3,recoil:.3,range:10,splash:0,infinite:!1,price:180,ammoPrice:30,ammoPack:60,length:.82,startReserve:90},spas:{name:"SPAS-12",file:"models/spas.glb",dmg:1,rate:.6,pellets:6,spread:.14,mag:8,reload:1.5,recoil:.6,range:7,splash:0,infinite:!1,price:270,ammoPrice:40,ammoPack:16,length:.72,startReserve:24},aa12:{name:"AA-12",file:"models/aa12.glb",dmg:1,rate:.2,pellets:5,spread:.17,mag:20,reload:1.8,recoil:.4,range:7,splash:0,infinite:!1,price:420,ammoPrice:50,ammoPack:20,length:.72,startReserve:40},glock:{name:"GLOCK",file:"models/glock.glb",dmg:1,rate:.16,pellets:1,spread:.03,mag:17,reload:.75,recoil:.18,range:8,splash:0,infinite:!1,price:40,ammoPrice:15,ammoPack:51,length:.32,startReserve:51},python:{name:"PYTHON",file:"models/python.glb",dmg:4,rate:.6,pellets:1,spread:.012,mag:6,reload:1.4,recoil:.55,range:10,splash:0,infinite:!1,price:105,ammoPrice:25,ammoPack:18,length:.38,startReserve:24},mp5:{name:"MP5",file:"models/mp5.glb",dmg:1,rate:.075,pellets:1,spread:.045,mag:30,reload:1,recoil:.12,range:8.5,splash:0,infinite:!1,price:150,ammoPrice:25,ammoPack:90,length:.62,startReserve:90},sig552:{name:"SIG 552",file:"models/sig552.glb",dmg:2,rate:.09,pellets:1,spread:.035,mag:30,reload:1.2,recoil:.2,range:10,splash:0,infinite:!1,price:210,ammoPrice:30,ammoPack:60,length:.8,startReserve:90},aug:{name:"AUG",file:"models/aug.glb",dmg:2,rate:.1,pellets:1,spread:.03,mag:30,reload:1.15,recoil:.18,range:10.5,splash:0,infinite:!1,price:240,ammoPrice:30,ammoPack:60,length:.8,startReserve:90},high_power_ar:{name:"HIGH POWER AR",file:"models/halo_ar.glb",dmg:3,rate:.13,pellets:1,spread:.03,mag:30,reload:1.4,recoil:.28,range:11,splash:0,infinite:!1,price:300,ammoPrice:35,ammoPack:60,length:.8,startReserve:90},mossberg:{name:"MOSSBERG",file:"models/mossberg.glb",dmg:1,rate:.9,pellets:7,spread:.16,mag:6,reload:1.6,recoil:.7,range:7,splash:0,infinite:!1,price:225,ammoPrice:35,ammoPack:16,length:.7,startReserve:24},tac_sniper:{name:"TAC SNIPER",file:"models/tac_sniper.glb",dmg:6,rate:1,pellets:1,spread:.002,mag:5,reload:1.8,recoil:.8,range:14,splash:0,infinite:!1,price:480,ammoPrice:50,ammoPack:10,length:1.05,startReserve:15},barrett:{name:"BARRETT .50",file:"models/barrett.glb",dmg:9,rate:1.4,pellets:1,spread:.003,mag:8,reload:2.2,recoil:1,range:15,splash:0,infinite:!1,price:570,ammoPrice:60,ammoPack:8,length:1.15,startReserve:16},rpg7:{name:"RPG-7",file:"models/rpg7.glb",dmg:8,rate:1.6,pellets:1,spread:.02,mag:1,reload:1.8,recoil:.6,range:12,splash:2.2,infinite:!1,price:540,ammoPrice:70,ammoPack:3,length:.95,startReserve:4},javelin:{name:"JAVELIN",file:"models/javelin.glb",dmg:10,rate:2.2,pellets:1,spread:.06,mag:1,reload:2,recoil:.6,range:14,splash:2.6,infinite:!1,price:600,ammoPrice:80,ammoPack:3,length:1.1,startReserve:4},m202:{name:"M202",file:"models/m202.glb",dmg:4,rate:.4,pellets:1,spread:.03,mag:4,reload:2.6,recoil:.5,range:11,splash:1.8,infinite:!1,price:675,ammoPrice:90,ammoPack:4,length:.9,startReserve:8},type100:{name:"TYPE 100",file:"models/type100.glb",dmg:1,rate:.08,pellets:1,spread:.04,mag:30,reload:1.05,recoil:.14,range:9,splash:0,infinite:!1,price:165,ammoPrice:25,ammoPack:90,length:.68,startReserve:90}},Ci=["m9","deagle","rifle","ak47","spas","aa12","glock","python","mp5","type100","sig552","aug","high_power_ar","mossberg","tac_sniper","barrett","rpg7","javelin","m202"],eu={m9:[["LASER SIGHT",{laser:1}],["EXTENDED MAG",{mag:35}],["HOLLOW POINT",{dmg:2}]],glock:[["SWITCH",{rate:.45}],["EXTENDED MAG",{mag:50}],["QUICK MAG",{reload:.55}]],python:[["EXT CYLINDER",{mag:12}],["DOUBLE-SHOT MOD",{rate:.55}],["EXPLOSIVE ROUNDS",{splashSet:1.6}]],deagle:[["HOLLOW POINT",{dmg:2}],["LASER SIGHT",{laser:1}],["EXTENDO MAG",{mag:14}]],mp5:[["EXTENDO",{mag:55}],["SILENCER",{rate:.8}],["DOUBLE DAMAGE",{dmg:2}]],type100:[["EXTENDED MAG",{mag:60}],["FAST MAG",{reload:.55}],["LASER SIGHT",{laser:1}]],sig552:[["EXTENDO",{mag:45}],["FOREGRIP",{spread:.5,recoil:.5}],["DOUBLE DAMAGE",{dmg:2}]],aug:[["EXTENDO",{mag:50}],["LASER SIGHT",{laser:1,spread:.7}],["FOREGRIP",{spread:.6,recoil:.5}]],high_power_ar:[["MAG EXTENSION",{mag:60}],["GRENADE LAUNCHER",{gl:1}],["DOUBLE DAMAGE",{dmg:2}]],rifle:[["LASER SIGHT",{laser:1}],["EXTENDO",{mag:72}],["SWITCH",{rate:.6}]],ak47:[["EXTENDO",{mag:50}],["QUICK MAG",{reload:.6}],["FOREGRIP",{recoil:.4,spread:.75}]],mossberg:[["QUICK RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}],["SLUGS",{dmg:2}]],spas:[["FOREGRIP",{recoil:.4,spread:.75}],["EXTENDED TUBE",{mag:16}],["INCENDIARY",{burn:1}]],aa12:[["40 ROUND MAG",{mag:40}],["QUICK RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}]],tac_sniper:[["EXTENDED MAG",{mag:8}],["DOUBLE DAMAGE",{dmg:2}],["HQ SCOPE",{range:1.4}]],barrett:[["EXTENDED MAG",{mag:16}],["FIRE RATE UP",{rate:.65}],["HQ SCOPE",{range:1.4}]],javelin:[["FASTER LOCK-ON",{rate:.6,reload:.7}],["BIGGER EXPLOSION",{splash:1.6}],["TWIN MISSILES",{pellets:2}]],rpg7:[["STRONGER MISSILE",{dmg:1.8}],["FASTER RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}]],m202:[["8-ROCKET VOLLEY",{mag:8}],["BIGGER EXPLOSION",{splash:1.6}],["SWITCH MODULE",{rate:.6}]]},Yf=(n,e)=>{let t=Ue[n].price?Math.round(Ue[n].price/1.5):0,i=Math.max([60,140,300][e],Math.round((t||80)*[.8,1.8,3.6][e]/5)*5);return Math.round(i*[1.5,1.8,2.2][e]/5)*5},qi={m9:"pistol",glock:"pistol",deagle:"pistol",python:"pistol",mp5:"smg",type100:"smg",ak47:"rifle",sig552:"rifle",aug:"rifle",rifle:"rifle",high_power_ar:"rifle",mossberg:"shotgun",spas:"shotgun",aa12:"shotgun",tac_sniper:"sniper",barrett:"sniper",rpg7:"explosive",javelin:"explosive",m202:"explosive"},er={pistol:{name:"PISTOL",tag:"PST",color:"#ffd24a"},smg:{name:"SMG",tag:"SMG",color:"#4fb8ff"},rifle:{name:"RIFLE",tag:"AR",color:"#ff8a2a"},shotgun:{name:"SHOTGUN",tag:"SG",color:"#ff3b5c"},sniper:{name:"SNIPER",tag:"SNP",color:"#b06bff"},explosive:{name:"EXPLOSIVE",tag:"EXP",color:"#6f8f2a"}},Cc={spd:{name:"MOVE SPEED",base:50,max:5,desc:n=>"+"+n*8+"% move speed"},dmg:{name:"ATTACK DAMAGE",base:80,max:5,desc:n=>"+"+n*15+"% damage on every gun"},red:{name:"DAMAGE REDUCTION",base:70,max:5,desc:n=>"-"+n*6+"% damage taken"},coin:{name:"COIN DROP",base:60,max:5,desc:n=>"+"+n*20+"% coins from slimes"},hp:{name:"MAX HEALTH",base:60,max:5,desc:n=>"+"+n*25+" max HP"}},F0=(n,e)=>Math.round(Cc[n].base*Math.pow(1.9,e)*[1.5,1.8,2.2,2.6,3][e]/5)*5,$s=12,tu=[0,15,40,75,120,175,240,315,400,495,600,715],bE={blue:1,green:1,red:2,pink:2,yellow:2,purple:4,white:2},Jf={m9:1,glock:1,rifle:1,deagle:2,mp5:2,python:3,ak47:3,mossberg:3,type100:4,sig552:5,spas:5,aug:6,tac_sniper:7,high_power_ar:8,rpg7:8,aa12:9,javelin:10,barrett:11,m202:12},nu=n=>Jf[n]||1,$f=(n,e)=>Math.min($s,Math.max([2,5,8][e],nu(n)+[0,1,2][e])),so=n=>v.boost&&v.boost[n]||0,Br=()=>v.mode==="arena"?1:1+.15*so("dmg"),U0=()=>1+.2*so("coin"),Pc=[{name:"BASIC SHIELD I",kind:"Basic",max:50,price:105,color:4892927,css:"#4aa8ff"},{name:"BASIC SHIELD II",kind:"Basic",max:80,price:210,color:4892927,css:"#4aa8ff"},{name:"KNOCKBACK SHIELD I",kind:"Knockback",max:100,price:375,color:16724804,css:"#ff3344",push:{every:3,r:2.8,f:7,dmg:0}},{name:"KNOCKBACK SHIELD II",kind:"Knockback",max:120,price:610,color:16724804,css:"#ff3344",push:{every:1.8,r:3.4,f:10,dmg:1}},{name:"FLAME AURA SHIELD I",kind:"Flame Aura",max:140,price:1e3,color:16752672,css:"#ffa020",push:{every:1.8,r:3.4,f:10,dmg:1},burn:{r:3,dps:2}},{name:"FLAME AURA SHIELD II",kind:"Flame Aura",max:170,price:1585,color:16752672,css:"#ffa020",push:{every:1.4,r:3.8,f:12,dmg:2},burn:{r:3.8,dps:4}}],wi={none:{name:"DEFAULT",price:0,css:"linear-gradient(135deg,#777,#333)"},camo:{name:"CAMO GREEN",price:150,css:"repeating-linear-gradient(45deg,#4d6b2e 0 6px,#2f4419 6px 11px,#7a8f4a 11px 15px)"},neon:{name:"NEON PINK",price:200,css:"linear-gradient(135deg,#ff9ae6,#ff1aa8)"},chrome:{name:"CHROME",price:250,css:"linear-gradient(135deg,#fff,#9aa6b2 50%,#eef3f8)"},gold:{name:"GOLD",price:300,css:"linear-gradient(135deg,#fff2a8,#ffc83d 45%,#a8741a)"},galaxy:{name:"GALAXY",price:400,css:"radial-gradient(circle at 30% 30%,#ff8af0,#6a2bd8 40%,#0b0628 80%)"}},pi={get(n,e){try{let t=JSON.parse(localStorage.getItem(n));return t??e}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},Ss=pi.get("tamakiSkins",{owned:["none"],eq:{}});Ss.owned.includes("none")||Ss.owned.push("none");var An=pi.get("tamakiWKills",{}),Fr=[["first_blood","FIRST BLOOD","Slay your first slime"],["kills100","SLIME HUNTER","Slay 100 slimes (lifetime)"],["kills1000","SLIME SLAYER","Slay 1,000 slimes (lifetime)"],["wave5","WARMED UP","Reach wave 5"],["wave10","SURVIVOR","Reach wave 10"],["wave15","VETERAN","Reach wave 15"],["wave20","LEGEND","Reach wave 20"],["first_gun","NEW TOY","Buy a gun in the shop"],["arsenal","FULL ARSENAL","Carry 4 guns at once"],["maxed","FULLY LOADED","Buy all 3 upgrades on one gun"],["shield1","BUBBLE UP","Buy a Basic Shield"],["knock","BACK OFF!","Unlock the Knockback Shield"],["flame","TOO HOT TO TOUCH","Max out the Flame Aura Shield"],["boost","POWERED UP","Buy a player boost"],["skin","DRIP","Buy a gun skin"],["supply","RESUPPLY","Pick up an ammo box"],["medic","MEDIC!","Pick up a health drop"],["rich","MONEY BAGS","Hold 1,000 coins at once"],["sniper","SHARPSHOOTER","50 sniper kills (lifetime)"],["boom","KABOOM","50 launcher kills (lifetime)"]],Zs=pi.get("tamakiAch",{}),Ec=[];function js(n){Ec.push(n),Ec.length===1&&O0()}function O0(){let n=G("toast");!n||!Ec.length||(n.innerHTML=Ec[0],n.classList.add("on"),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>{Ec.shift(),O0()},350)},2300))}function ln(n){if(Zs[n])return;let e=Fr.find(t=>t[0]===n);if(e){Zs[n]=new Date().toISOString(),pi.set("tamakiAch",Zs),js("\u{1F3C6} <b>ACHIEVEMENT</b><br>"+e[1]);try{cn()}catch{}}}function y0(n){let e=0;for(let t in An)qi[t]===n&&(e+=An[t]);return e}function Xi(n){let e=Ue[n],t=Object.assign({},e,{laser:0,gl:0,burn:0}),i=v.upg&&v.upg[n]||[];return(eu[n]||[]).forEach(([,s],r)=>{if(i[r])for(let a in s){let o=s[a];a==="mag"||a==="pellets"?t[a]=o:a==="splashSet"?t.splash=o:a==="laser"?(t.laser=1,t.range*=1.25,t.spread*=.8):a==="gl"||a==="burn"?t[a]=1:t[a]*=o}}),t}var k0={blue:"models/enemy.glb",green:"models/green_slime.glb",red:"models/red_slime.glb",pink:"models/slime_pink.glb",yellow:"models/slime_yellow.glb",purple:"models/slime_purple.glb",white:"models/slime_white.glb"},Xn={blue:{h:1.25,hp:n=>2+Math.floor(n*.7),spd:1.7,spdW:.15,gold:[3,5],score:10,shadow:1.3,sc:.9,atk:8,color:5224703,face:0},green:{h:1.25,hp:n=>3+Math.floor(n*.6),spd:1.7,spdW:.15,gold:[5,8],score:14,shadow:1.3,sc:.9,atk:0,color:6750088,face:0},red:{h:1.4,hp:n=>5+Math.floor(n*1.1),spd:2.6,spdW:.22,gold:[8,12],score:20,shadow:1.6,sc:1.05,atk:12,color:16729190,face:0},pink:{h:1.3,hp:n=>3+Math.floor(n*.75),spd:1.5,spdW:.12,gold:[8,12],score:18,shadow:1.35,sc:.95,atk:0,color:16738997,face:0},yellow:{h:1.2,hp:n=>4+Math.floor(n*.85),spd:2.4,spdW:.16,gold:[10,15],score:22,shadow:1.9,sc:1.05,atk:0,color:16769354,fly:3.25,face:0},purple:{h:1.85,hp:n=>14+Math.floor(n*2.2),spd:.85,spdW:.06,gold:[16,22],score:32,shadow:2.3,sc:1.5,atk:16,color:10112511,tank:!0,face:0},white:{h:1.3,hp:n=>3+Math.floor(n*.7),spd:1.35,spdW:.11,gold:[6,10],score:16,shadow:1.35,sc:.95,atk:0,color:15921386,face:0}},dp=Object.keys(k0),_E=28,M0={green:1,pink:1,white:1},B0=G("c"),ro=new La({canvas:B0,antialias:!0,powerPreference:"high-performance"});ro.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ro.outputColorSpace=lt;ro.toneMapping=Ta;ro.toneMappingExposure=1.15;var ce=new _r,z0=9090784;ce.background=new Re(z0);ce.fog=new Eo(z0,80,320);var li=new It(42,1,.1,420);ce.add(new va(16777215,7044442,2.2));var H0=new us(16777215,2.2);H0.position.set(6,12,8);ce.add(H0);function vE(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#4a4e54",e.fillRect(0,0,256,256),e.fillStyle="#45494f",e.fillRect(0,0,128,128),e.fillRect(128,128,128,128),e.strokeStyle="rgba(0,0,0,.22)",e.lineWidth=2,e.strokeRect(0,0,256,256);let t=new zn(n);return t.wrapS=t.wrapT=kn,t.repeat.set(28,28),t.colorSpace=lt,t.anisotropy=4,t}var lu=new Se(new pn(200,200),new Rt({map:vE()}));lu.rotation.x=-Math.PI/2;lu.position.y=-.04;lu.visible=!1;ce.add(lu);var yE=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(0,0,0,.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new zn(n)})(),ME=new pn(1,1).rotateX(-Math.PI/2),SE=new Xe({map:yE,transparent:!0,depthWrite:!1});function fp(n){let e=new Se(ME,SE);return e.scale.set(n,1,n),e.position.y=.02,ce.add(e),e}var EE=new ba,TE=new Ch(EE).setMeshoptDecoder(i0),S0={},Vh=n=>new Promise((e,t)=>TE.load(n,e,i=>{S0[n]=i.total?i.loaded/i.total:0;let s=Object.values(S0),r=Math.round(s.reduce((a,o)=>a+o,0)/Math.max(1,Object.keys(tn).length+Object.keys(Ue).length+dp.length+pc.length)*100);G("loading").textContent=r+"%",v.phase==="loading"&&(G("tload").textContent="Loading "+r+"%")},t)),v={phase:"loading",score:0,wave:0,hp:100,maxHp:100,best:+(localStorage.getItem("tamakiBest")||0),shots:0,kills:0,coins:0,char:N0(Jt.get("char")||"tamaki"),slots:["m9"],equipped:"m9",ammo:{},upg:{},shopT:0,pending:null,shield:0,shieldMax:0,hitT:99,emoting:!1,boost:{},shStep:-1,waveBonus:0,charmT:0,charmFrom:null,charmImmune:0,sleepT:0,statusImmune:0,mode:Jt.has("spectate")||Jt.has("arena")||Jt.get("mode")==="arena"?"arena":"wave",spectate:Jt.has("spectate"),downT:0,arenaT:0,xp:0,level:1};function G0(){v.ammo={};for(let n of Ci){let e=Ue[n];v.ammo[n]={mag:e.mag,reserve:e.infinite?1/0:0}}v.ammo.m9.reserve=Ue.m9.startReserve}G0();window.__game=v;var Tc={},Es={},Ur={},Zf={},te,dt,bt=null,Wa=null,zt=[],hi=[],fi=[],Ai=[],jh=[],Ks=[];function wE(n){for(let e of n.tracks)if(/Hips\.position$/.test(e.name))for(let t=0;t<e.values.length;t+=3)e.values[t]=e.values[0],e.values[t+2]=e.values[2];return n}function AE(n,e){let t=e.scene,i=null;t.traverse(h=>{h.isMesh&&(h.frustumCulled=!1),h.isBone&&/RightHand$/.test(h.name)&&(i=h)});let s=new qo(t),r={};for(let h of e.animations){wE(h);let d=s.clipAction(h);r[h.name]=d}let a=r.Idle_9;a&&(a.play(),s.update(0),t.updateMatrixWorld(!0));let o=new Dt().setFromObject(t,!0),l=1.7/(o.max.y-o.min.y||1.7);return t.scale.multiplyScalar(l),t.position.y-=o.min.y*l,a&&a.stop(),s.stopAllAction(),{gltf:e,model:t,mixer:s,actions:r,hand:i}}function pp(n){return tn[n].dance}function Fn(n,e,t=.18,i=!1,s){let r=n.actions[e]||n.actions.Idle_9;if(r){if(s){if(s.loco===r)return;r.reset().setEffectiveWeight(1).fadeIn(t),i?(r.setLoop(ec,1),r.clampWhenFinished=!0):(r.setLoop(tc),r.clampWhenFinished=!1),r.play(),s.loco&&s.loco!==r&&s.loco.fadeOut(t),s.loco=r;return}Wa===r&&n===bt||(r.reset().setEffectiveWeight(1).fadeIn(t),i?(r.setLoop(ec,1),r.clampWhenFinished=!0):(r.setLoop(tc),r.clampWhenFinished=!1),r.play(),Wa&&Wa!==r&&Wa.fadeOut(t),Wa=r)}}function hu(n,e){n=N0(n),Tc[n]||(n="tamaki"),v.char=n,bt&&bt!==Tc[n]&&(te.remove(bt.model),bt.mixer.stopAllAction()),bt=Tc[n],bt.model.parent||te.add(bt.model),Wa=null,bt.mixer.stopAllAction(),e?Fn(bt,pp(n),.01):Fn(bt,"Idle_9",.01),G("hplbl").textContent=tn[n].name,G("badge").textContent=tn[n].name[0],document.documentElement.style.setProperty("--cc",up[n]||"#3ddc84"),document.querySelectorAll("#chars button").forEach(t=>t.classList.toggle("on",t.dataset.char===n))}var Kh=new WeakMap,RE=(()=>{let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#d8ecff"),t.addColorStop(.45,"#ffffff"),t.addColorStop(.5,"#8aa0b8"),t.addColorStop(.55,"#3a3028"),t.addColorStop(1,"#151210"),e.fillStyle=t,e.fillRect(0,0,256,128),e.fillStyle="rgba(255,255,255,.9)",e.fillRect(40,20,30,18),e.fillRect(170,30,40,12);let i=new zn(n);return i.mapping=Aa,i.colorSpace=lt,i})();function E0(n){let e=document.createElement("canvas");e.width=e.height=128,n(e.getContext("2d"));let t=new zn(e);return t.colorSpace=lt,t.wrapS=t.wrapT=kn,t}var Ff={};function V0(n){if(Ff[n])return Ff[n];let e=new as({envMap:RE,side:mn});if(n==="gold")e.color.set(16762941),e.metalness=1,e.roughness=.25,e.emissive.set(3810560);else if(n==="chrome")e.color.set(16054524),e.metalness=1,e.roughness=.1,e.emissive.set(1711394);else if(n==="neon")e.color.set(16732120),e.metalness=.2,e.roughness=.35,e.emissive.set(16718504),e.emissiveIntensity=.55;else if(n==="camo")e.map=E0(t=>{t.fillStyle="#4d6b2e",t.fillRect(0,0,128,128);let i=["#2f4419","#7a8f4a","#3b2f1c"];for(let s=0;s<40;s++)t.fillStyle=i[s%3],t.beginPath(),t.ellipse(Math.random()*128,Math.random()*128,6+Math.random()*14,4+Math.random()*8,Math.random()*3,0,7),t.fill()}),e.roughness=.9,e.metalness=0;else if(n==="galaxy"){let t=E0(i=>{let s=i.createLinearGradient(0,0,128,128);s.addColorStop(0,"#1a0640"),s.addColorStop(.5,"#6a2bd8"),s.addColorStop(1,"#ff4fd8"),i.fillStyle=s,i.fillRect(0,0,128,128);for(let r=0;r<90;r++)i.fillStyle="rgba(255,255,255,"+(.4+Math.random()*.6)+")",i.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)});e.map=t,e.emissiveMap=t,e.emissive.set(16777215),e.emissiveIntensity=.45,e.metalness=.3,e.roughness=.3}return Ff[n]=e}var W0={none:0,camo:25,neon:75,chrome:150,gold:300,galaxy:600},wc=(n,e)=>e==="none"||Ss.owned.includes(e)||(An[n]||0)>=W0[e],Or=n=>Ss.eq[n]&&wi[Ss.eq[n]]&&wc(n,Ss.eq[n])?Ss.eq[n]:"none";function q0(n){let e=Es[n];if(!e)return;let t=Or(n);e.traverse(i=>{i.isMesh&&(Kh.has(i)||Kh.set(i,i.material),i.material=t==="none"?Kh.get(i):V0(t))})}function CE(n,e){let t=Ue[n],i=new St,s=e.scene,r=new Dt().setFromObject(s),a=r.getSize(new N),o=r.getCenter(new N);s.position.sub(o);let c=new St;return c.add(s),c.scale.setScalar(t.length/Math.max(a.x,.01)),c.rotation.y=gE?Math.PI/2:-Math.PI/2,c.position.set(0,-.02,.16),i.add(c),i.userData.muzzle=new N(0,.03,.16+t.length*.52),i.visible=!1,ce.add(i),i}async function PE(){let n=Object.keys(tn),e=Ci,t=dp,[i,s,r]=await Promise.all([Promise.all(n.map(a=>Vh(tn[a].file))),Promise.all(e.map(a=>Vh(Ue[a].file))),Promise.all(t.map(a=>Vh(k0[a])))]);te=new St,ce.add(te),te.userData.shadow=fp(1.2),n.forEach((a,o)=>{Tc[a]=AE(a,i[o])}),e.forEach((a,o)=>{Es[a]=CE(a,s[o]),q0(a)}),t.forEach((a,o)=>{let c=r[o].scene,l=new Dt().setFromObject(c),h=l.getSize(new N),d=Xn[a].h,f=d/Math.max(h.y,.01);c.scale.setScalar(f),c.position.y=-l.min.y*f,c.traverse(p=>{!p.isMesh||!p.material||(p.material.emissive=new Re(0),p.material.side=mn,p.castShadow=p.receiveShadow=!1,p.frustumCulled=!1)}),Ur[a]=c,Zf[a]={h:d,r:Math.max(h.x,h.z)*f*.5}}),await _0(Vh,ce),hu(v.char,!0),dt=Es[v.equipped],X0(),v.phase="ready",G("startbtn").disabled=!1,G("startbtn").textContent="START",G("loading").textContent="",G("tload").textContent="Ready!",Jt.has("autostart")&&Dc()}var Rn={},Uf=null;function X0(n){if(!Uf){let o=new La({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});o.setSize(192,96),o.setPixelRatio(1),o.outputColorSpace=lt,o.setClearColor(3818836,1);let c=new _r;c.add(new Vo(16777215,2.2));let l=new us(16777215,2);l.position.set(2,3,3),c.add(l),Uf={r:o,sc:c,cam:new It(40,2,.01,20)}}let{r:e,sc:t,cam:i}=Uf,s=new Dt,r=new N,a=new N;for(let o of n?[n]:Ci){let c=Es[o].clone(!0);c.visible=!0,c.position.set(0,0,0),c.rotation.set(.2,.95,.15),t.add(c),c.updateMatrixWorld(!0),s.setFromObject(c),s.getSize(r),s.getCenter(a);let l=Math.max(r.x,r.y,r.z,.2);i.position.set(a.x+l*.42,a.y+l*.22,a.z+l*.78),i.lookAt(a),e.render(t,i),Rn[o]=e.domElement.toDataURL("image/png"),t.remove(c)}}var ui=new Se(new Ln(.95,16,12),new Xe({color:6737151,transparent:!0,opacity:.2,depthWrite:!1}));ui.visible=!1;ce.add(ui);var kr=new Ln(.11,8,6),j0=new Xe({color:16773754}),IE=new Xe({color:13959002}),LE=new Xe({color:5635871,transparent:!0,opacity:.45,blending:fs,depthWrite:!1}),DE=new Xe({color:8257338,transparent:!0,opacity:.35,blending:fs,depthWrite:!1}),NE=new yi(.28,.42,20).rotateX(-Math.PI/2),FE=new Xe({color:6749986,transparent:!0,opacity:.7,blending:fs,depthWrite:!1}),UE=new yi(.45,.62,24).rotateX(-Math.PI/2);function OE(n,e,t){let i=new Se(kr,IE);i.position.copy(n),i.scale.setScalar(2.2);let s=new Se(kr,LE);s.scale.setScalar(1.9),i.add(s),ce.add(i);let r=[.75,.55,.38].map(c=>{let l=new Se(kr,DE);return l.scale.setScalar(2.2*c),l.position.copy(n),ce.add(l),l}),a=new Se(NE,FE);a.position.set(n.x,.05,n.z),ce.add(a);let o=new Se(UE,new Xe({color:10354490,transparent:!0,opacity:0,blending:fs,depthWrite:!1}));o.position.set(t.x,.06,t.z),ce.add(o),fi.push({mesh:i,v:e.multiplyScalar(4.4),life:4,spit:{trail:r,ring:a,tgt:o,hist:[],t:0}})}function Nr(n,e){if(ce.remove(n.mesh),n.spit){for(let t of n.spit.trail)ce.remove(t);ce.remove(n.spit.ring),ce.remove(n.spit.tgt),n.spit.tgt.material.dispose()}if(n.kiss)for(let t of n.kiss.trail)ce.remove(t);if(n.puff)for(let t of n.puff.trail)ce.remove(t);if(n.smoke)for(let t of n.smoke)ce.remove(t);e&&Ri(n.mesh.position,n.puff?14210286:n.kiss?16738997:9240378,n.puff?10:n.kiss?14:12,3.2)}function Qf(n=16732067,e=1){let t=new St,i=new Xe({color:n,transparent:!0,depthWrite:!1,fog:!1}),s=new Ln(.16,8,6),r=new Se(s,i);r.position.set(-.1,.1,0);let a=new Se(s,i);a.position.set(.1,.1,0);let o=new Se(new Uo(.2,.28,6),i);return o.rotation.z=Math.PI,o.position.set(0,-.12,0),t.add(r,a,o),t.scale.setScalar(e),t}function kE(n,e,t){let i=Qf(16732067,1.15);i.position.copy(n),ce.add(i);let s=new Xe({color:16747220,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),r=[.7,.5,.32].map(a=>{let o=Qf(16747220,a);return o.children.forEach(c=>{c.material=s}),o.position.copy(n),ce.add(o),o});fi.push({mesh:i,v:e.multiplyScalar(5.2),life:3.5,kiss:{trail:r,hist:[],t:0,from:t}})}var BE=new Xe({color:15262968,transparent:!0,opacity:.72,depthWrite:!1,fog:!1}),zE=new Xe({color:13157600,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}),HE=new Ln(.28,10,8);function T0(n=1,e=BE){let t=new St,i=[[0,0,0,1],[.22,.12,.08,.7],[-.2,.08,-.1,.65],[.05,.2,-.16,.55],[-.08,-.1,.18,.5]];for(let[s,r,a,o]of i){let c=new Se(HE,e);c.position.set(s,r,a),c.scale.setScalar(o),t.add(c)}return t.scale.setScalar(n),t}function GE(n,e){let t=T0(1.15);t.position.copy(n),ce.add(t);let i=[.85,.62,.42].map(s=>{let r=T0(s,zE);return r.position.copy(n),ce.add(r),r});fi.push({mesh:t,v:e.multiplyScalar(2.55),life:4.6,puff:{trail:i,hist:[],t:0}})}var Yh=[],VE=new yi(.55,1,32).rotateX(-Math.PI/2),WE=new Ln(1,14,10);function Ms(n,e){return(e||jn).copy(n.obj.position).setY(n.obj.position.y+n.obj.scale.y*n.h*.5)}function qa(n,e,t,i,s={}){if(!e||e<=0)return 0;let r=s.color||16752704;kh(e>2.4?1.35:e>1.7?1:.7),Ri(n,r,16+Math.floor(e*3),5+e);let a=new Xe({color:16769162,transparent:!0,opacity:.9,side:mn,depthWrite:!1,fog:!1}),o=new Xe({color:r,transparent:!0,opacity:.38,depthWrite:!1,fog:!1}),c=new Se(VE,a);c.position.set(n.x,n.y+.05,n.z),c.scale.setScalar(.2),ce.add(c);let l=new Se(WE,o);l.position.copy(n),l.scale.setScalar(.2),ce.add(l),Yh.push({ring:c,sph:l,ringMat:a,sphMat:o,life:.62,max:.62,radius:e});let h=0;for(let d of zt){if(d.dying)continue;Ms(d,xn);let f=xn.distanceTo(n);if(f>e+d.r||_s(n.x,n.z,d.obj.position.x,d.obj.position.z,Math.max(.9,n.y)))continue;let p=1-Math.min(1,f/(e+d.r)),x=.35+.65*p*p;if(!d.tank){let S=d.obj.position.x-n.x,g=d.obj.position.z-n.z,m=Math.hypot(S,g)||1;d.kv={x:S/m*4*x,z:g/m*4*x}}vc(d,t*x,i),h++}if(v.mode==="arena")for(let d of Nc()){if(!d||d.downT>0)continue;Ms(d,xn);let f=xn.distanceTo(n);if(f>e+d.r||_s(n.x,n.z,d.obj.position.x,d.obj.position.z,Math.max(.9,n.y)))continue;let p=1-Math.min(1,f/(e+d.r)),x=.35+.65*p*p;Ux(d,t*x,s.src,i),h++}return h}function qE(n){for(let e=Yh.length-1;e>=0;e--){let t=Yh[e];t.life-=n;let i=1-Math.max(0,t.life)/t.max,s=t.radius*(.2+.8*i);t.ring.scale.setScalar(Math.max(.05,s)),t.sph.scale.setScalar(Math.max(.05,s)),t.ringMat.opacity=.9*(1-i),t.sphMat.opacity=.38*(1-i)*(1-i),t.life<=0&&(ce.remove(t.ring),ce.remove(t.sph),t.ringMat.dispose(),t.sphMat.dispose(),Yh.splice(e,1))}}function w0(n,e){let t=new Se(kr,new Xe({color:13157048,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}));if(t.position.copy(n),t.position.x+=(Math.random()-.5)*.16,t.position.z+=(Math.random()-.5)*.16,t.scale.setScalar(1.05+Math.random()*.7),ce.add(t),e.push(t),e.length>28){let i=e.shift();ce.remove(i),i.material&&i.material!==gp&&i.material.dispose?.()}}var K0=[];(function(){for(let e=0;e<5;e++){let t=Qf(16732067,.7);t.visible=!1,ce.add(t),K0.push(t)}})();function Of(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.clearRect(0,0,64,64),e.font="900 48px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#c9d8ff",e.strokeStyle="#2a3358",e.lineWidth=5,e.strokeText("Z",32,34),e.fillText("Z",32,34);let t=new zn(n);t.colorSpace=lt;let i=new Se(new pn(.32,.32),new Xe({map:t,transparent:!0,depthWrite:!1,fog:!1}));return i.visible=!1,ce.add(i),i}var Y0=[Of(),Of(),Of()];function J0(){return v.charmT>0||v.sleepT>0}function mp(){return!J0()&&(v.statusImmune||0)<=0&&(v.charmImmune||0)<=0}function $0(n){let e=G("sleeptint");e&&e.classList.toggle("on",!!n),Y0.forEach(t=>{t.visible=!!n})}function uu(n){let e=J0();v.charmT=0,v.charmFrom=null,v.sleepT=0,$0(!1),e&&!n&&(v.statusImmune=1.15,v.charmImmune=1.15)}function XE(n,e=2){return mp()?(v.charmT=e,v.charmFrom=n,v.charmImmune=0,v.statusImmune=0,!0):!1}function jE(n){return mp()?(v.sleepT=n??2+Math.random()*.5,$0(!0),!0):!1}function ep(){v.charmT>0&&uu()}function KE(){v.sleepT>0&&uu()}function Z0(n){n.carrying&&(n.carrying=!1,n.cargo&&(n.cargo.parent&&n.cargo.parent.remove(n.cargo),n.cargo=null),lx("blue",{x:n.obj.position.x+(Math.random()-.5)*.4,z:n.obj.position.z+(Math.random()-.5)*.4,y:n.obj.position.y-.35,falling:!0}))}var YE=new Xe({color:3800852}),gp=new Xe({color:16747050}),JE=new Xe({color:5595194}),$E=new Nt().setFromPoints([new N,new N(0,0,1)]),Ys=new ss($E,new Bs({color:16719904,transparent:!0,opacity:.85}));Ys.frustumCulled=!1;Ys.visible=!1;ce.add(Ys);var Xa=new Se(new Ln(.1,8,6),new Xe({color:16769162,transparent:!0,opacity:.9}));Xa.visible=!1;ce.add(Xa);var Jh=new Mr(16760928,0,4);ce.add(Jh);var ZE=new Ln(.07,5,4);function Ri(n,e,t=10,i=4){let s=new Xe({color:e,transparent:!0});for(let r=0;r<t;r++){let a=new Se(ZE,s);a.position.copy(n),a.userData.v=new N((Math.random()-.5)*2,Math.random()*1.5+.3,(Math.random()-.5)*2).multiplyScalar(i),a.userData.life=.45+Math.random()*.25,ce.add(a),jh.push(a)}}var QE=new xa(.16,.16,.05,12),eT=new Rt({color:16765514,emissive:6702080});function tT(n,e){let t=Math.min(e,10),i=Math.floor(e/t),s=e-i*t;for(let r=0;r<t;r++){let a=i+(s-- >0?1:0),o=new Se(QE,eT);o.rotation.x=Math.PI/2,o.position.copy(n),o.position.x+=(Math.random()-.5)*.5,o.position.z+=(Math.random()-.5)*.5,o.position.y=.35;let c=Math.random()*Math.PI*2;ce.add(o),a>1&&o.scale.setScalar(Math.min(1.8,1+(a-1)*.12)),Ai.push({mesh:o,v:new N(Math.cos(c)*2,3.5,Math.sin(c)*2),life:12,magnet:!1,val:a})}}var Wi=[],nT=(()=>{let n=new Oo(.16,1),e=n.attributes.position,t=[],i=new Re;for(let s=0;s<e.count;s++){let r=(Math.atan2(e.getZ(s),e.getX(s))/(Math.PI*2)+.5+e.getY(s)*1.6)%1;i.setHSL((r+1)%1,1,.62),t.push(i.r,i.g,i.b)}return n.setAttribute("color",new ot(t,3)),n})(),iT=new Xe({vertexColors:!0}),sT=new Ln(.27,8,6),Q0=new Xe({color:16777215,transparent:!0,opacity:.4,depthWrite:!1,blending:fs});function rT(n,e){for(let t=0;t<e;t++){if(Wi.length>=120){ex(1);continue}let i=new Se(nT,iT);i.add(new Se(sT,Q0)),i.position.set(n.x+(Math.random()-.5)*.6,.7,n.z+(Math.random()-.5)*.6);let s=Math.random()*Math.PI*2;ce.add(i),Wi.push({mesh:i,v:new N(Math.cos(s)*1.6,3,Math.sin(s)*1.6),baseY:.65,ph:Math.random()*6.28,life:30,magnet:!1,spd:4})}}function aT(){for(let n of Wi)ce.remove(n.mesh);Wi.length=0}function ex(n){if(v.mode==="arena"||v.level>=$s){tp();return}for(v.xp+=n;v.level<$s&&v.xp>=tu[v.level];)v.level++,oT();tp()}function oT(){let n=Object.keys(Jf).filter(i=>Jf[i]===v.level).map(i=>Ue[i].name),e=G("lvpop");e.innerHTML="LEVEL UP! <b>LV "+v.level+"</b>"+(n.length?"<small>NEW: "+n.join(" \xB7 ")+"</small>":""),e.classList.remove("go"),e.offsetWidth,e.classList.add("go");let t=G("xpbar");t.classList.remove("lvup"),t.offsetWidth,t.classList.add("lvup");for(let i=0;i<6;i++)Ri(jn.set(te.position.x,.9,te.position.z),new Re().setHSL(i/6,1,.6).getHex(),8,6);try{cn()}catch{}}function tp(){let n=v.level,e=v.mode!=="arena";if(G("xprow").style.display=e?"":"none",!e)return;let t=tu[n-1],i=n>=$s?t+1:tu[n],s=n>=$s?100:Math.max(0,Math.min(100,(v.xp-t)/(i-t)*100));G("xpfill").style.width=s+"%";let r=n>=$s?"LV MAX":"LV "+n;G("lvl").textContent!==r&&(G("lvl").textContent=r)}var tx=new jt(.5,.36,.36),kf={};function Bf(n,e,t,i){let s=document.createElement("canvas");s.width=128,s.height=96;let r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,128,96),r.strokeStyle="rgba(0,0,0,.55)",r.lineWidth=8,r.strokeRect(4,4,120,88),i?(r.fillStyle="#e01b2f",r.beginPath(),r.moveTo(64,80),r.bezierCurveTo(10,46,26,8,64,30),r.bezierCurveTo(102,8,118,46,64,80),r.fill()):(r.fillStyle=e,r.font="900 38px Arial Black, Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,64,50));let a=new zn(s);return a.colorSpace=lt,a}function nx(n){if(kf[n])return kf[n];let e=n==="health"?Bf("#ffffff","#e01b2f","",!0):n==="shield"?Bf("#1a4a7a","#bfe8ff","SH"):Bf(er[n].color,n==="explosive"||n==="sniper"?"#fff":"#1a1a1a",er[n].tag);return kf[n]=new Rt({map:e,emissive:2236962})}var np=new yi(.35,.5,20).rotateX(-Math.PI/2);function iu(n,e){let t=new Se(tx,nx(e));t.position.set(n.x,.45,n.z),ce.add(t);let i=new Se(np,new Xe({color:e==="health"?16724821:new Re(er[e].color),transparent:!0,opacity:.8,depthWrite:!1}));i.position.set(n.x,.04,n.z),ce.add(i),Ks.push({mesh:t,glow:i,kind:e,life:22,t:Math.random()*6})}function cT(n){if(Math.random()<.04){iu(n,"health");return}if(Math.random()<.16){let e=[...new Set(v.slots.filter(s=>!Ue[s].infinite).map(s=>qi[s]))],t=Object.keys(er),i=e.length&&Math.random()<.75?e[Math.floor(Math.random()*e.length)]:t[Math.floor(Math.random()*t.length)];iu(n,i)}}function lT(n){if(n.kind==="health"){if(v.hp>=v.maxHp)return!1;v.hp=Math.min(v.maxHp,v.hp+35),js('<span style="color:#ff4d6d">\u2764</span> +35 HP'),ln("medic")}else{let e=v.slots.filter(t=>qi[t]===n.kind&&!Ue[t].infinite);if(!e.length)return!1;for(let t of e)v.ammo[t].reserve+=Ue[t].ammoPack;js(`<span style="color:${er[n.kind].color}">\u25A0</span> ${er[n.kind].name} AMMO +`),ln("supply")}return cn(),vt(),!0}function ix(){for(let n of Ks)ce.remove(n.mesh),ce.remove(n.glow);Ks.length=0}window.__drop=n=>{let e=Math.random()*6.28;iu({x:te.position.x+Math.cos(e)*2.2,z:te.position.z+Math.sin(e)*2.2},n)};var vs=new Se(new yi(.9,1.05,40).rotateX(-Math.PI/2),new Xe({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));vs.visible=!1;ce.add(vs);var ys=new Se(new yi(.85,1,40).rotateX(-Math.PI/2),new Xe({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));ys.visible=!1;ce.add(ys);var zf=0,Wh=0,Hf=0,$a=new Se(new yi(.55,.7,24).rotateX(-Math.PI/2),new Xe({color:16724838,transparent:!0,opacity:.85,depthWrite:!1}));$a.visible=!1;ce.add($a);var Ze={mx:0,my:0,fire:!1,auto:!0,stickId:null,sx:0,sy:0},Za=G("stick"),sx=G("knob");B0.addEventListener("pointerdown",n=>{v.phase==="play"&&n.clientX<window.innerWidth*.55&&Ze.stickId===null&&(Ze.stickId=n.pointerId,Ze.sx=n.clientX,Ze.sy=n.clientY,Za.style.left=n.clientX+"px",Za.style.top=n.clientY+"px",Za.style.display="block",sx.style.transform="",G("stickhint").classList.add("hidden"))});window.addEventListener("pointermove",n=>{if(n.pointerId!==Ze.stickId)return;let e=n.clientX-Ze.sx,t=n.clientY-Ze.sy,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),Ze.mx=e/s,Ze.my=t/s,sx.style.transform=`translate(${e}px,${t}px)`});var rx=n=>{n.pointerId===Ze.stickId&&(Ze.stickId=null,Ze.mx=Ze.my=0,Za.style.display="none")};window.addEventListener("pointerup",rx);window.addEventListener("pointercancel",rx);var eo=G("fire");eo.addEventListener("pointerdown",n=>{n.preventDefault(),Ze.fire=!0,eo.classList.add("on")});var xp=()=>{Ze.fire=!1,eo.classList.remove("on")};eo.addEventListener("pointerup",xp);eo.addEventListener("pointercancel",xp);eo.addEventListener("pointerleave",xp);G("auto").addEventListener("pointerdown",n=>{n.preventDefault(),Ze.auto=!Ze.auto,G("auto").classList.toggle("on",Ze.auto)});G("reload").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Mx()});var Vi={};window.addEventListener("keydown",n=>{n.target&&/^(INPUT|TEXTAREA)$/.test(n.target.tagName)||(Vi[n.code]=!0,n.code==="Space"&&(Ze.fire=!0),n.code==="KeyP"&&bp(),(n.code==="KeyE"||n.code==="KeyQ")&&(v.spectate&&v.phase==="play"?n.repeat||Ic(n.code==="KeyE"?1:-1):_p()),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&v.spectate&&v.phase==="play"&&(n.preventDefault(),n.repeat||Ic(n.code==="ArrowRight"?1:-1)),n.code==="Tab"&&(n.preventDefault(),!n.repeat&&v.phase==="play"&&!st.open&&Tp(null)),n.code==="KeyG"&&vp(),n.code==="KeyR"&&!n.repeat&&Mx())});window.addEventListener("keyup",n=>{Vi[n.code]=!1,n.code==="Space"&&(Ze.fire=!1),n.code==="Tab"&&st.open&&(n.preventDefault(),rr(!0))});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("touchmove",n=>{v.phase==="shop"||n.target&&n.target.closest&&n.target.closest("#shop, .menuscreen input, .panel, .scrolly")||n.preventDefault()},{passive:!1});document.addEventListener("dblclick",n=>n.preventDefault());function Hr(n){["hud","fire","auto","swap","reload","emote","stickhint","pause","ammo"].forEach(r=>G(r).classList.toggle("hidden",!n)),n||(Za.style.display="none",Ze.stickId=null,Ze.mx=Ze.my=0,Ze.fire=!1);let e=v.mode==="arena",t=e&&v.spectate;t&&n&&["fire","auto","swap","reload","emote","stickhint","ammo"].forEach(r=>{let a=G(r);a&&a.classList.add("hidden")});let i=G("arenahud");i&&i.classList.toggle("hidden",!(n&&e));let s=G("stats");if(s&&s.classList.toggle("hidden",!!(n&&e)),["specbar","specprev","specnext"].forEach(r=>{let a=G(r);a&&a.classList.toggle("hidden",!(n&&t))}),!n||!t){let r=G("downmsg");r&&!e&&r.classList.add("hidden")}}function Dc(){Sp(!0);for(let n of zt)ce.remove(n.obj),n.shadow&&ce.remove(n.shadow);zt.length=0;for(let n of hi)ce.remove(n.mesh);hi.length=0;for(let n of fi)Nr(n);fi.length=0;for(let n of Ai)ce.remove(n.mesh);Ai.length=0,aT(),v.xp=Jt.has("lv")?tu[Math.max(0,Math.min($s,+Jt.get("lv"))-1)]:0,v.level=Jt.has("lv")?Math.max(1,Math.min($s,+Jt.get("lv"))):1,ix(),v.boost={},v.shStep=-1,v.maxHp=100,v.score=0,v.wave=0,v.hp=v.maxHp,v.shots=0,v.kills=0,v.coins=Jt.has("coins")?+Jt.get("coins"):0,v.upg={},v.slots=["m9"],v.equipped="m9",v.pending=null,v.shield=0,v.shieldMax=0,v.hitT=99,v.emoting=!1,uu(!0),v.charmImmune=0,v.statusImmune=0,G0(),te.position.set(0,0,0),te.rotation.y=0,hu(v.char,!1),tr("m9"),["start","over","paused","shop"].forEach(n=>G(n).classList.add("hidden")),sr(null),rr(!1),v.mode!=="arena"&&localStorage.setItem("tamakiGames",+(localStorage.getItem("tamakiGames")||0)+1),Fa(!1),Dr("battle"),Hr(!0),vt(),v.phase="play",v.mode==="arena"?ZT():cx()}G("startbtn").addEventListener("click",Dc);G("restart").addEventListener("click",Dc);G("prest").addEventListener("click",Dc);G("resume").addEventListener("click",()=>{v.phase==="pause"&&ax()});G("pause").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),bp()});G("emote").addEventListener("pointerdown",n=>{n.preventDefault(),vp()});G("skip").addEventListener("click",ux);document.querySelectorAll("#shoptabs button").forEach(n=>{n.addEventListener("click",()=>{Js=n.dataset.tab,Qs=null,Tn(),ji(!0)})});document.querySelectorAll("#chars button").forEach(n=>{n.addEventListener("click",()=>{(v.phase==="ready"||v.phase==="loading")&&hu(n.dataset.char,!0)})});function bp(){v.phase==="play"?(v.phase="pause",Ze.fire=!1,Za.style.display="none",Ze.stickId=null,Ze.mx=Ze.my=0,G("paused").classList.remove("hidden"),rr(!1),Fa(!0),Gr()):v.phase==="pause"&&ax()}function ax(){G("paused").classList.add("hidden"),Fa(!1),v.phase="play"}function tr(n){for(let e of Ci)Es[e]&&(Es[e].visible=!1);v.equipped=n,wn=0,dt=Es[n],dt&&(dt.visible=v.phase!=="ready"&&v.phase!=="dead"&&v.downT<=0&&!v.spectate),vt()}function _p(){if(v.phase!=="play"&&v.phase!=="shop"||v.slots.length<2)return;let n=v.slots.indexOf(v.equipped);ka(!1),tr(v.slots[(n+1)%v.slots.length])}function vp(){v.phase==="play"&&(v.emoting=!0,G("emote").classList.add("on"),bt&&Fn(bt,pp(v.char),.12))}function Gf(){v.slots.every(e=>{let t=v.ammo[e],i=Ue[e];return t.mag<=0&&t.reserve<=0&&!i.infinite})&&(v.slots.includes("m9")||(v.slots.length<Ts?v.slots.push("m9"):v.slots[v.slots.indexOf(v.equipped)]="m9"),tr("m9"),Px())}function Vf(n){if(v.phase!=="play"||v.downT>0)return;if(v.hitT=0,v.mode!=="arena"&&(n*=1-.06*so("red")),v.shield>0){let t=Math.min(v.shield,n);v.shield-=t,n-=t}n>0&&(v.hp-=n);let e=G("hpbar");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit"),vt(),G("flash").style.opacity=1,setTimeout(()=>G("flash").style.opacity=0,120),v.hp<=0&&(v.mode==="arena"?Gt&&hp(Gt,"world",null):uT())}function ox(n){let e=Ue[n];if(v.slots.includes(n))return!0;if(v.slots.length<Ts)return v.slots.push(n),v.ammo[n].mag=Math.max(v.ammo[n].mag,Xi(n).mag),v.ammo[n].reserve=e.infinite?1/0:Math.max(v.ammo[n].reserve,e.startReserve),tr(n),!0;let t=v.equipped,i=v.slots.indexOf(t);return v.ammo[t].mag=0,v.ammo[t].reserve=0,v.slots[i]=n,v.ammo[n].mag=Math.max(v.ammo[n].mag,Xi(n).mag),v.ammo[n].reserve=e.infinite?1/0:Math.max(v.ammo[n].reserve,e.startReserve),tr(n),!0}function hT(n){if(Jt.has("fast"))return{blue:2,green:0,red:0,pink:0,yellow:0,purple:0,white:0};let e=Math.min(60,12+n*5),t={blue:0,green:0,red:0,pink:0,yellow:0,purple:0,white:0};n>=2&&(t.green=Math.min(1+Math.floor((n-2)*.7),Math.floor(e*.24))),n>=3&&(t.pink=Math.min(1+Math.floor((n-3)*.5),3)),n>=4&&(t.white=Math.min(1+Math.floor((n-4)*.5),3)),n>=4&&(t.red=Math.min(1+Math.floor((n-4)*.7),Math.floor(e*.2))),n>=5&&(t.yellow=Math.min(1+Math.floor((n-5)*.4),2)),n>=6&&(t.purple=Math.min(1+Math.floor((n-6)*.35),2));let i=t.green+t.red+t.pink+t.yellow+t.purple+t.white;return t.blue=Math.max(0,e-i),t}var di=[],_c=0;function cx(){if(v.mode==="arena")return;Cx()&&(v.slots.includes("m9")||(v.slots.length<Ts?v.slots.push("m9"):v.slots[0]="m9"),v.ammo.m9.mag=Ue.m9.mag,v.ammo.m9.reserve=Math.max(v.ammo.m9.reserve,Ue.m9.startReserve),tr("m9")),v.wave++;let n=hT(v.wave);for(let t of[5,10,15,20])v.wave>=t&&ln("wave"+t);di=[];for(let t of dp)for(let i=0;i<(n[t]||0);i++)di.push(t);for(let t=di.length-1;t>0;t--){let i=Math.floor(Math.random()*(t+1));[di[t],di[i]]=[di[i],di[t]]}_c=.8;let e=G("wavebanner");e.textContent="WAVE "+v.wave,e.style.opacity=1,setTimeout(()=>e.style.opacity=0,1400),vt()}function lx(n,e){let t=Xn[n]||Xn.blue,i=Ur[n]||Ur.blue,s=new St,r=i.clone(!0);r.traverse(f=>{f.isMesh&&f.material&&(f.material=f.material.clone())}),s.add(r);let a=e||xc(te.position.x,te.position.z,14,26,.65),o=t.fly||0;s.position.set(a.x,e&&e.y!=null?e.y:o,a.z);let c=t.sc+Math.random()*.2+Math.min(v.wave*.025,.25);s.scale.setScalar(c),ce.add(s);let l=t.hp(v.wave),h=t.spd+Math.random()*.4+v.wave*t.spdW,d={obj:s,model:r,kind:n,hp:l,maxHp:l,speed:h,tank:!!t.tank,fly:o,phase:Math.random()*6,hitT:0,r:Zf[n].r*c,h:Zf[n].h,shadow:fp(t.shadow*c),dying:0,atkCd:.5+Math.random(),falling:!!(e&&e.falling),vy:(e&&e.falling,0),yaw:null,rush:0};if(n==="yellow"){let f=Ur.blue.clone(!0);f.scale.setScalar(.55),f.position.set(0,-.28,0),f.traverse(p=>{p.isMesh&&p.material&&(p.material=p.material.clone(),p.frustumCulled=!1)}),s.add(f),d.carrying=!0,d.cargo=f,d.dropIn=1.6+Math.random()*1.2}return zt.push(d),d}function vc(n,e,t){if(!n.dying&&(t&&(n.lastBy=t),n.hp-=e,n.hitT=.12,n.hp>0&&Tf(),n.hp<=0)){wf();let i=jn.copy(n.obj.position).setY(n.obj.scale.y*n.h*.5);n.dying=.35,n.kind==="yellow"&&n.carrying&&Z0(n),v.charmFrom===n&&ep();let s=Xn[n.kind]||Xn.blue;v.score+=s.score*v.wave,v.kills++;let r=s.gold[0]+Math.floor(Math.random()*(s.gold[1]-s.gold[0]+1)),a=Math.max(1,Math.round(r*(1+(v.wave-1)*.2)*U0()));tT(i,a),cT(i),v.mode!=="arena"&&rT(i,bE[n.kind]||1);let o=n.lastBy;o&&Ue[o]&&(An[o]=(An[o]||0)+1,pi.set("tamakiWKills",An)),ln("first_blood");let c=+(localStorage.getItem("tamakiKills")||0)+v.kills;c>=100&&ln("kills100"),c>=1e3&&ln("kills1000"),o&&qi[o]==="sniper"&&y0("sniper")>=50&&ln("sniper"),o&&qi[o]==="explosive"&&y0("explosive")>=50&&ln("boom"),Ri(i,(Xn[n.kind]||Xn.blue).color,16,5),vt()}}var Ac={};function Wf(n,e){if(Ac[n]===e)return;let t=Ac[n]===void 0;Ac[n]=e;let i=G(n);i.textContent=e,t||(i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"))}function vt(){tp(),Wf("score",v.score),Wf("wave",v.wave),Wf("coin",v.coins);let n=Math.max(0,v.hp/v.maxHp*100);G("hpfill").style.width=n+"%",G("hpghost").style.width=n+"%",G("hptext").textContent=Math.max(0,Math.ceil(v.hp)),G("hpbar").classList.toggle("low",n<=30);let e=v.shieldMax>0;G("shbar").classList.toggle("hidden",!e),G("shfill").style.width=e?Math.max(0,v.shield/v.shieldMax*100)+"%":"0",v.mode==="arena"&&(G("hplbl").textContent=ir());let t=Ue[v.equipped],i=v.ammo[v.equipped],s=Xi(v.equipped);G("ammoname").textContent=t.name;let r=i.reserve===1/0?"\u221E":i.reserve,a=(wn>0?"R":i.mag)+"/"+r;Ac.ammo!==a&&(Ac.ammo=a,G("ammocount").innerHTML=wn>0?'<b style="font-size:22px">RELOAD</b>':"<b>"+i.mag+"</b><i> / "+r+"</i>"),G("ammo").classList.toggle("reloading",wn>0),G("ammocount").classList.toggle("low",wn<=0&&i.mag<=Math.max(1,Math.floor(s.mag*.25))),G("ammocount").classList.toggle("empty",i.mag<=0&&i.reserve<=0&&!t.infinite);let o=G("reload");if(o){let c=wn>0,l=!t.infinite&&i.reserve<=0;o.classList.toggle("on",c),o.classList.toggle("disabled",!c&&(i.mag>=s.mag||l))}}function uT(){uu(!0),v.phase="dead";let n=G("overtitle");n&&(n.textContent="GAME OVER");let e=G("oversub");e&&e.classList.remove("hidden");let t=G("overboard");t&&t.classList.add("hidden"),dt&&(dt.visible=!1),Fn(bt,"Dead",.1,!0),Hr(!1),Ze.fire=!1;for(let i of zt){let s=i.obj.position.x-te.position.x,r=i.obj.position.z-te.position.z,a=Math.hypot(s,r)||1;i.obj.position.x+=s/a*2.5,i.obj.position.z+=r/a*2.5}v.score>v.best&&(v.best=v.score,localStorage.setItem("tamakiBest",v.best)),localStorage.setItem("tamakiKills",+(localStorage.getItem("tamakiKills")||0)+v.kills),Dr("none"),setTimeout(()=>{G("fscore").textContent=v.score,G("fwave").textContent=v.wave,G("best").textContent="Best: "+v.best+" \xB7 Coins: "+v.coins,G("over").classList.remove("hidden")},1800)}var Qs=null,Js="pistols",ja=null,dT={pistols:["m9","glock","deagle","python"],smgs:["mp5","type100"],rifles:["ak47","sig552","aug","rifle","high_power_ar"],shotguns:["mossberg","spas","aa12"],snipers:["tac_sniper","barrett"],launchers:["rpg7","javelin","m202"],player:[],shields:[]},fT=["pistols","smgs","rifles","shotguns","snipers","launchers"];function hx(){if(v.mode==="arena")return;v.phase="shop",v.shopT=Jt.has("fast")?8:30,Qs=null,Js="pistols",ja=null;let n=Math.round((10+v.wave*8)*U0());v.coins+=n,v.waveBonus=n,v.coins>=1e3&&ln("rich"),Hr(!1),G("pause").classList.add("hidden"),Ze.fire=!1,ji(!0),Uh(!0),G("shop").classList.remove("hidden"),vt()}function ux(){G("shop").classList.add("hidden"),Qs=null,Uh(!1),Hr(!0),v.phase="play",cx()}var ci=n=>(Math.round(n*100)/100).toString();function pT(n,e){let t=v.upg[n],i=(t||[]).slice();i[e]=1,v.upg[n]=i;let s=Xi(n);return t===void 0?delete v.upg[n]:v.upg[n]=t,s}function ji(n){G("shopcoin").textContent=v.coins,document.querySelectorAll("#shoptabs button").forEach(r=>r.classList.toggle("on",r.dataset.tab===Js));let e=G("shoprow"),t=G("shopside"),i=n?0:e.scrollTop;e.innerHTML="";let s=fT.includes(Js);e.classList.toggle("guns",s),G("shopmsg").textContent=(v.waveBonus?"Wave "+v.wave+" clear bonus +"+v.waveBonus+" \u{1FA99} \xB7 ":"")+"LV "+v.level+" \xB7 "+(v.slots.length>=Ts?"Four guns max \xB7 a 5th replaces your equipped "+Ue[v.equipped].name:"Carrying "+v.slots.length+" / "+Ts+" guns"),s?mT(e):Js==="player"?bT(e):Js==="shields"&&_T(e),xT(t),e.scrollTop=i}function mT(n){let e=dT[Js];e.includes(ja)||(ja=e.find(t=>v.slots.includes(t))||e[0]);for(let t of e){let i=Xi(t),s=Ue[t],r=v.slots.includes(t),a=v.ammo[t],o=(v.upg[t]||[]).filter(Boolean).length,c=document.createElement("div");c.className="gcard"+(r?" owned":""),c.dataset.gun=t;let l=i.pellets>1?`${ci(i.dmg*Br())}\xD7${i.pellets} dmg \xB7 ${(1/i.rate).toFixed(1)}/s \xB7 mag ${i.mag}`:`${ci(i.dmg*Br())} dmg \xB7 ${(1/i.rate).toFixed(1)}/s \xB7 mag ${i.mag}`,h;if(r)s.infinite?h='<button class="gbtn" disabled>OWNED \xB7 \u221E AMMO</button>':h=`<button class="gbtn ammo" data-ammo="${t}" ${v.coins<s.ammoPrice?"disabled":""}>AMMO +${s.ammoPack} \xB7 ${s.ammoPrice}</button>`;else{let d=v.slots.length>=Ts,f=Qs===t?"TAP AGAIN: REPLACE "+Ue[v.equipped].name:(s.price===0?"TAKE":"BUY  "+s.price)+(d?" \u21C4 "+Ue[v.equipped].name:"");h=v.level<nu(t)?`<button class="gbtn lock" disabled>\u{1F512} LV ${nu(t)}</button>`:`<button class="gbtn buy" data-buy="${t}" ${s.price>v.coins?"disabled":""}>${f}</button>`}c.innerHTML=`<div class="gtop"><div class="gimg">${Rn[t]?`<img alt="" src="${Rn[t]}">`:""}</div><div class="ginfo"><div class="gname">${s.name}${r?' <span class="gown">OWNED</span>':""}</div><div class="gline">${l}</div><div class="gline">${r?"Ammo "+a.mag+" / "+(a.reserve===1/0?"\u221E":a.reserve):s.infinite?"Infinite reserve":"Not owned"}</div>`+h+`</div></div><div class="gups"><div class="guphd">UPGRADES <span>${o}/3</span></div>${gT(t)}</div>`,n.appendChild(c)}n.querySelectorAll("[data-upg]").forEach(t=>t.addEventListener("click",()=>xx(t.dataset.upg,+t.dataset.tier))),n.querySelectorAll("[data-buy]").forEach(t=>t.addEventListener("click",()=>{ja=t.dataset.buy,mx(t.dataset.buy)})),n.querySelectorAll("[data-ammo]").forEach(t=>t.addEventListener("click",()=>{ja=t.dataset.ammo,gx(t.dataset.ammo)}))}function gT(n){let e=v.slots.includes(n),t=v.upg[n]||[];return(eu[n]||[]).map(([i],s)=>{let r=!!t[s],a=s===0||!!t[s-1],o=Yf(n,s),c,l="";r?(c='<button class="gub done" disabled>\u2713 OWNED</button>',l="has"):v.level<$f(n,s)?(c=`<button class="gub lock" disabled>\u{1F512} LV ${$f(n,s)}</button>`,l="locked"):e?a?c=`<button class="gub" data-upg="${n}" data-tier="${s}" ${v.coins<o?"disabled":""}>BUY ${o}</button>`:(c=`<button class="gub lock" disabled>\u{1F512} TIER ${["I","II"][s-1]}</button>`,l="locked"):(c=`<button class="gub lock" disabled>\u{1F512} ${o}</button>`,l="locked");let h=Xi(n),d=pT(n,s),f=[];d.dmg!==h.dmg&&f.push("DMG "+ci(h.dmg*Br())+"\u2192"+ci(d.dmg*Br())),d.rate!==h.rate&&f.push("RATE "+ci(1/h.rate)+"\u2192"+ci(1/d.rate)+"/s"),d.mag!==h.mag&&f.push("MAG "+h.mag+"\u2192"+d.mag),d.reload!==h.reload&&f.push("RELOAD "+ci(h.reload)+"\u2192"+ci(d.reload)+"s"),d.range!==h.range&&f.push("RANGE "+ci(h.range)+"\u2192"+ci(d.range)),d.spread!==h.spread&&!f.length&&f.push("ACCURACY +"),d.splash!==h.splash&&f.push("BLAST "+ci(h.splash)+"\u2192"+ci(d.splash)),d.pellets!==h.pellets&&f.push("SHOTS "+h.pellets+"\u2192"+d.pellets),d.gl&&!h.gl&&f.push("+GRENADE LAUNCHER"),d.burn&&!h.burn&&f.push("+FIRE ROUNDS");let p=r?"Active":f.join(" \xB7 ");return`<div class="gup ${l}"><span class="gtier">${["I","II","III"][s]}</span><div class="gupt"><b>${i}</b><small>${p}</small></div>${c}</div>`}).join("")}function xT(n){n.innerHTML="",n.classList.add("hidden")}function bT(n){let e=document.createElement("div");e.className="card wide";let t=v.hp<v.maxHp&&v.coins>=25;e.innerHTML=`<b>\u2764 HEALTH</b><div class="meta">Restore +50 HP<br>Now ${Math.max(0,Math.ceil(v.hp))} / ${v.maxHp}</div><button class="util" data-hp="1" ${t?"":"disabled"}>+50 HP  25</button>`,n.appendChild(e);for(let i in Cc){let s=Cc[i],r=so(i),a=r>=s.max,o=F0(i,r),c=document.createElement("div");c.className="card wide"+(r?" owned":""),c.innerHTML=`<b>${s.name}</b><div class="pips">${Array.from({length:s.max},(l,h)=>`<i class="${h<r?"on":""}"></i>`).join("")}<span>TIER ${r}/${s.max}</span></div><div class="meta">Now: ${r?s.desc(r):"none"}${a?"":"<br>Next: "+s.desc(r+1)}</div><button class="boost" data-boost="${i}" ${a||v.coins<o?"disabled":""}>${a?"MAXED":"TIER "+(r+1)+"  "+o}</button>`,n.appendChild(c)}n.querySelectorAll("[data-hp]").forEach(i=>i.addEventListener("click",px)),n.querySelectorAll("[data-boost]").forEach(i=>i.addEventListener("click",()=>fx(i.dataset.boost)))}function _T(n){Pc.forEach((i,s)=>{let r=v.shStep>=s,a=v.shStep+1===s,o=document.createElement("div");o.className="card wide shcard"+(r?" owned":"")+(!r&&!a?" locked":""),o.style.setProperty("--shc",i.css);let c=i.burn?"Absorbs "+i.max+" dmg \xB7 pushes slimes back \xB7 burns slimes near you":i.push?"Absorbs "+i.max+" dmg \xB7 auto-pushes nearby slimes back"+(i.push.dmg?" harder & more often":""):"Absorbs "+i.max+" damage \xB7 recharges after 4s";o.innerHTML=`<b><span class="dot"></span>${i.name}</b><div class="meta">STEP ${s+1} / ${Pc.length}<br>${c}</div><button class="util" data-shstep="${s}" ${!a||v.coins<i.price?"disabled":""}>${r?v.shStep===s?"\u2713 ACTIVE":"\u2713 DONE":a?"UPGRADE  "+i.price:"\u{1F512} LOCKED"}</button>`,n.appendChild(o)});let e=20+v.wave*2,t=document.createElement("div");t.className="card wide",t.innerHTML=`<b>SHIELD REFILL</b><div class="meta">${v.shieldMax?Math.ceil(v.shield)+" / "+v.shieldMax:"Buy a shield first"}</div><button class="util" data-sh="refill" ${v.shieldMax&&v.shield<v.shieldMax&&v.coins>=e?"":"disabled"}>REFILL  ${e}</button>`,n.appendChild(t),n.querySelectorAll("[data-shstep]").forEach(i=>i.addEventListener("click",()=>ip(+i.dataset.shstep))),n.querySelectorAll("[data-sh]").forEach(i=>i.addEventListener("click",()=>ip("refill")))}function dx(n,e){!Ue[n]||!wi[e]||!wc(n,e)||(Ss.eq[n]=e,pi.set("tamakiSkins",Ss),q0(n),X0(n))}function fx(n){let e=so(n),t=F0(n,e);!Cc[n]||e>=Cc[n].max||v.coins<t||(v.coins-=t,v.boost[n]=e+1,cn(),ln("boost"),n==="hp"&&(v.maxHp+=25,v.hp+=25),ji(),vt())}function px(){v.coins<25||v.hp>=v.maxHp||(v.coins-=25,v.hp=Math.min(v.maxHp,v.hp+50),cn(),ji(),vt())}function ip(n){if(n==="refill"){let e=20+v.wave*2;if(!v.shieldMax||v.shield>=v.shieldMax||v.coins<e)return;v.coins-=e,v.shield=v.shieldMax}else{let e=+n,t=Pc[e];if(!t||e!==v.shStep+1||v.coins<t.price)return;v.coins-=t.price,v.shStep=e,v.shieldMax=t.max,v.shield=t.max,ln("shield1"),t.push&&ln("knock"),e===Pc.length-1&&ln("flame")}cn(),ji(),vt()}function mx(n){let e=Ue[n];if(!(v.slots.includes(n)||v.coins<e.price||v.level<nu(n))){if(v.slots.length>=Ts&&Qs!==n){Qs=n,ji();return}v.coins-=e.price,Qs=null,ox(n),cn(),e.price>0&&ln("first_gun"),v.slots.length>=4&&ln("arsenal"),ji(),vt()}}function gx(n){let e=Ue[n];!v.slots.includes(n)||e.infinite||v.coins<e.ammoPrice||(v.coins-=e.ammoPrice,v.ammo[n].reserve+=e.ammoPack,cn(),ji(),vt())}function xx(n,e){if(!eu[n]||!eu[n][e]||!v.slots.includes(n))return;let t=v.upg[n]?v.upg[n].slice():[];t[e]||e>0&&!t[e-1]||v.coins<Yf(n,e)||v.level<$f(n,e)||(v.coins-=Yf(n,e),t[e]=1,v.upg[n]=t,cn(),t.filter(Boolean).length>=3&&ln("maxed"),ja=n,ji(),vt())}window.__shopUpgrade=xx;window.__shopBuy=mx;window.__shopAmmo=gx;window.__shopHealth=px;window.__shopShield=ip;window.__shopBoost=fx;window.__equipSkin=dx;window.__ach=Zs;window.__wKills=An;window.__setShopTab=n=>{Js=n,Qs=null,ji(!0)};window.__openShop=hx;window.__swap=_p;window.__emote=vp;window.__pause=bp;var xn=new N,jn=new N,su=new N,bx=new Bt,_x=new N,vT=new N(0,9.6,6.2),qh=new N,ru=new Pn,vx=new N(0,.02,-.05),bc=0,qf=0,Xf=0,jf=0,Pt=null,yc=0,wn=0,yx=1;function $h(n){wn=n,yx=n,ka(!1)}function yT(){if(v.phase!=="play"||v.sleepT>0||wn>0)return!1;let n=Xi(v.equipped),e=v.ammo[v.equipped],t=Ue[v.equipped];return!(e.mag>=n.mag||!t.infinite&&e.reserve<=0)}function Mx(){return yT()?($h(Xi(v.equipped).reload),vt(),!0):!1}function Ka(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}function MT(n){let e=v.phase==="play",t=e&&v.downT<=0&&!v.spectate;v.phase==="shop"&&(v.shopT-=n,G("shoptimer").textContent=Math.max(0,Math.ceil(v.shopT)),v.shopT<=0&&ux());let i=Ze.mx,s=Ze.my;(Vi.KeyA||Vi.ArrowLeft)&&(i-=1),(Vi.KeyD||Vi.ArrowRight)&&(i+=1),(Vi.KeyW||Vi.ArrowUp)&&(s-=1),(Vi.KeyS||Vi.ArrowDown)&&(s+=1);let r=Math.min(1,Math.hypot(i,s)),a=!1,o=e&&v.sleepT>0;if(e&&v.sleepT>0)v.sleepT-=n,v.sleepT<=0&&KE();else if(e&&v.charmT>0){v.charmT-=n;let b=v.charmFrom;if(!b||b.dying)ep();else{let u=b.obj.position.x-te.position.x,y=b.obj.position.z-te.position.z,T=Math.hypot(u,y)||1,_=3.3,E=u/T*_,L=y/T*_;if(r>.12){let R=Math.hypot(i,s);E+=i/R*r*1.3,L+=s/R*r*1.3}te.position.x+=E*n,te.position.z+=L*n,Ti(te,.45),yc=Math.atan2(u,y),a=!0}v.charmT<=0&&ep()}else if(t&&r>.12){let b=Math.hypot(i,s),u=i/b*r,y=s/b*r,T=(r>.6?5.2:2.4)*(1+.08*so("spd"));te.position.x+=u*T*n,te.position.z+=y*T*n,Ti(te,.45),yc=Math.atan2(u,y),a=!0}e&&(v.charmImmune=Math.max(0,(v.charmImmune||0)-n),v.statusImmune=Math.max(0,(v.statusImmune||0)-n));let c=v.charmT>0;K0.forEach((b,u)=>{if(b.visible=c,!c)return;let y=performance.now()/1e3*2.6+u*1.26;b.position.set(te.position.x+Math.cos(y)*.45,1.55+Math.sin(y*1.7+u)*.22,te.position.z+Math.sin(y)*.45),b.rotation.y+=n*4});let l=v.sleepT>0;Y0.forEach((b,u)=>{if(b.visible=l,!l)return;let y=performance.now()/1e3*1.6+u*.9;b.position.set(te.position.x+.15+u*.18,1.85+u*.22+Math.sin(y)*.08,te.position.z+.1),b.lookAt(li.position),b.material.opacity=.55+.45*Math.abs(Math.sin(y*2))});let h=v.mode==="arena"?Ue[v.equipped]:Xi(v.equipped);Pt=null;let d=h.range*h.range;if(t&&v.mode==="arena")for(let b of ao()){if(b.isPlayer)continue;let u=b.obj.position.x-te.position.x,y=b.obj.position.z-te.position.z,T=u*u+y*y;T<d&&Lx(Gt||{obj:te,downT:0},b)&&(d=T,Pt=b)}else if(t)for(let b of zt){if(b.dying)continue;let u=b.obj.position.x-te.position.x,y=b.obj.position.z-te.position.z,T=u*u+y*y,_=b.obj.position.y+b.obj.scale.y*b.h*.5;T<d&&!_s(te.position.x,te.position.z,b.obj.position.x,b.obj.position.z,Math.max(.9,_*.7))&&(d=T,Pt=b)}let f=v.ammo[v.equipped],p=t&&!o&&wn<=0&&(f.mag>0||h.infinite),x=e&&p&&(Ze.fire||Ze.auto&&Pt);if(x&&Pt&&(yc=Math.atan2(Pt.obj.position.x-te.position.x,Pt.obj.position.z-te.position.z)),v.phase!=="dead"&&(te.rotation.y=Ka(te.rotation.y,yc,Math.min(1,n*14))),t&&((x||a)&&(v.emoting=!1,G("emote").classList.remove("on")),v.emoting?Fn(bt,pp(v.char)):x?Fn(bt,"Run_and_Shoot"):Fn(bt,a?r>.6?"Running":"Walking":"Idle_9")),v.phase!=="pause"&&(!v.spectate&&bt&&bt.mixer.update(n),v.mode==="arena"))for(let b of Kn)b.char&&b.char.mixer.update(n);te.userData.shadow&&te.userData.shadow.position.set(te.position.x,.02,te.position.z),e&&v.shieldMax>0&&(v.hitT+=n,v.hitT>=4&&v.shield<v.shieldMax&&(v.shield=Math.min(v.shieldMax,v.shield+28*n),vt()));let S=Pc[v.shStep],g=!!S&&v.phase!=="ready"&&v.phase!=="dead";if(vs.visible=g&&!!(S.push||S.burn),g&&(ui.material.color.setHex(S.color),vs.visible)){let b=(S.burn||S.push).r;vs.material.color.setHex(S.color),vs.position.set(te.position.x,.05,te.position.z),vs.scale.setScalar(b*(1+Math.sin(performance.now()/180)*.03)),vs.material.opacity=S.burn?.45+Math.sin(performance.now()/90)*.2:.45}if(e&&S&&S.push&&(zf-=n,zf<=0&&zt.some(b=>!b.dying&&Math.hypot(b.obj.position.x-te.position.x,b.obj.position.z-te.position.z)<S.push.r+b.r))){zf=S.push.every,Wh=.45;for(let b of zt){if(b.dying)continue;let u=b.obj.position.x-te.position.x,y=b.obj.position.z-te.position.z,T=Math.hypot(u,y)||.01;T<S.push.r+b.r&&(b.kv={x:u/T*S.push.f,z:y/T*S.push.f},S.push.dmg&&vc(b,S.push.dmg+v.wave*.1,null))}kh(.4)}if(Wh>0&&S){Wh-=n;let b=1-Math.max(0,Wh)/.45;ys.visible=!0,ys.material.color.setHex(S.color),ys.position.set(te.position.x,.07,te.position.z),ys.scale.setScalar(.5+b*S.push.r*1.1),ys.material.opacity=.9*(1-b)}else ys.visible=!1;if(e&&S&&S.burn&&(Hf-=n,Hf<=0)){Hf=.5;for(let b of zt){if(b.dying)continue;Math.hypot(b.obj.position.x-te.position.x,b.obj.position.z-te.position.z)<S.burn.r+b.r&&(Ri(xn.copy(b.obj.position).setY(.5),16752672,3,2),vc(b,(S.burn.dps+v.wave*.2)*.5,null))}}if(v.phase!=="pause")for(let b=Ks.length-1;b>=0;b--){let u=Ks[b];u.t+=n,u.life-=n,u.mesh.rotation.y+=n*1.6,u.mesh.position.y=.45+Math.sin(u.t*3)*.1,u.glow.material.opacity=u.life<4?Math.sin(u.t*18)>0?.8:.1:.8;let y=Math.hypot(te.position.x-u.mesh.position.x,te.position.z-u.mesh.position.z);if(e&&y<.9&&lT(u)){ce.remove(u.mesh),ce.remove(u.glow),Ks.splice(b,1);continue}u.life<=0&&(ce.remove(u.mesh),ce.remove(u.glow),Ks.splice(b,1))}if(ui){let b=v.shield>0&&v.phase!=="ready"&&v.phase!=="dead";ui.visible=b,b&&(ui.position.copy(te.position),ui.position.y=.9,ui.scale.setScalar(1.05+Math.sin(performance.now()/250)*.05),ui.material.opacity=.15+.1*(v.shield/Math.max(1,v.shieldMax)))}if(bt&&dt&&bt.hand){te.updateMatrixWorld(!0),bt.hand.matrixWorld.decompose(su,bx,_x);let b=te.rotation.y+(x?0:.15),u=x?0:.35;ru.set(u,b,0,"YXZ"),dt.quaternion.setFromEuler(ru),dt.position.copy(su).add(vx.clone().applyQuaternion(dt.quaternion)),dt.visible=v.phase!=="ready"&&v.phase!=="dead"&&v.downT<=0&&!v.spectate}if(wn>0)if(wn-=n,wn<=0){let b=Math.max(0,h.mag-f.mag);if(h.infinite)f.mag=Math.max(f.mag,h.mag);else{let u=Math.min(b,f.reserve);f.mag+=u,f.reserve-=u}ka(!0),vt()}else{let b=G("ringfg");b&&(b.style.strokeDashoffset=(88*Math.max(0,wn/yx)).toFixed(1))}if(Xf-=n,x&&Xf<=0&&f.mag>0){Xf=h.rate,f.mag--,Oa(D0[v.equipped],v.equipped==="mp5"&&v.upg.mp5&&v.upg.mp5[1]),(!h.infinite&&f.mag<=0&&f.reserve>0||h.infinite&&f.mag<=0)&&$h(h.reload),vt();let b=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld),u;Pt?u=Ms(Pt,xn).sub(b).normalize().clone():u=new N(Math.sin(te.rotation.y),0,Math.cos(te.rotation.y));let y=new N().crossVectors(u,new N(0,1,0)).normalize(),T=new N().crossVectors(y,u).normalize();for(let _=0;_<Tx(v.equipped);_++){let E=u.clone(),L=h.spread*(1+bc);(h.pellets>1||L)&&(E.addScaledVector(y,(Math.random()-.5)*2*L),E.addScaledVector(T,(Math.random()-.5)*2*L*.5),E.normalize());let R=v.equipped==="javelin",P=!R&&(qi[v.equipped]==="explosive"||h.splash>=1.7),O=v.equipped==="rifle",F=new Se(R?new Fo(.07,.38,3,6):kr,R||P?gp:O?YE:j0);F.position.copy(b),ce.add(F),R?F.scale.set(1,1,1):P?F.scale.set(1.6,1.6,1.6):O&&F.scale.setScalar(1.35);let I=Ex(v.equipped),k=h.splash,B=v.equipped;if(R){let H=Pt?Ms(Pt,new N).setY(.15):b.clone().addScaledVector(new N(Math.sin(te.rotation.y),0,Math.cos(te.rotation.y)),Math.min(10,h.range));H.y=.15;let ee=b.clone(),X=H,J=ee.clone().add(new N(0,11,0)).addScaledVector(new N(X.x-ee.x,0,X.z-ee.z).normalize(),1.2),ie=X.clone().add(new N(0,9,0)),be=ee.distanceTo(X);hi.push({mesh:F,kind:"javelin",t:0,dur:Math.min(1.55,Math.max(.95,.85+be*.035)),p0:ee,p1:J,p2:ie,p3:X,lockE:Pt,dmg:I,splash:k,wid:B,smoke:[],smokeT:0,life:2.2,src:"player"})}else{let H=P?22:32;hi.push({mesh:F,v:E.multiplyScalar(H),life:h.range*1.15/H,dmg:I,splash:k,burn:h.burn,wid:B,kind:P?"rocket":"bullet",smoke:P?[]:null,smokeT:0,src:"player",origin:b.clone()})}}bc=Math.min(2,bc+h.recoil),Xa.position.copy(b),Xa.visible=!0,Xa.scale.setScalar(.8+Math.random()*.6),jf=.05,Jh.position.copy(b),Jh.intensity=6,v.shots++,v.mode==="arena"&&wx(te.position.x,te.position.z),Gf()}else e&&(Ze.fire||Ze.auto&&Pt)&&f.mag<=0&&f.reserve>0&&wn<=0?($h(h.reload),vt()):e&&Ze.fire&&f.mag<=0&&wn<=0&&!h.infinite&&f.reserve<=0?(Ef(),Gf()):e&&Gf();if(jf-=n,jf<=0&&(Xa.visible=!1,Jh.intensity=0),bc=Math.max(0,bc-n*2.5),qf-=n,h.gl&&x&&qf<=0&&dt){qf=3,Oa("launcher");let b=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld),u=Pt?Ms(Pt,xn).sub(b).normalize().clone():new N(Math.sin(te.rotation.y),0,Math.cos(te.rotation.y));u.y=Math.max(.35,u.y+.45),u.normalize();let y=new Se(kr,JE);y.scale.setScalar(1.9),y.position.copy(b),ce.add(y),hi.push({mesh:y,v:u.multiplyScalar(16),life:1.8,dmg:(6+v.wave*.5)*Br(),splash:2.4,wid:v.equipped,kind:"nade",grav:18,src:"player"})}let m=!!(h.laser&&dt&&dt.visible&&(v.phase==="play"||v.phase==="shop"));if(Ys.visible=m,m){let b=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld);Ys.position.copy(b);let u=Pt?Ms(Pt,xn):xn.set(b.x+Math.sin(te.rotation.y)*h.range,b.y,b.z+Math.cos(te.rotation.y)*h.range),y=qn(b.x,b.z,u.x,u.z,Math.max(b.y,u.y));y&&u.set(y.x,b.y,y.z),Ys.lookAt(u),Ys.scale.set(1,1,Math.max(.1,b.distanceTo(u)))}if(v.phase!=="pause"){for(let b=hi.length-1;b>=0;b--){let u=hi[b];u.life-=n;let y=u.mesh.position.x,T=u.mesh.position.z,_=u.mesh.position.y;if(u.kind==="javelin"){u.t+=n/u.dur;let R=Math.min(1,u.t);u.lockE&&!u.lockE.dying&&(u.p3.set(u.lockE.obj.position.x,.15,u.lockE.obj.position.z),u.p2.set(u.p3.x,9,u.p3.z));let P=1-R,O=u.p0.x*P*P*P+3*u.p1.x*P*P*R+3*u.p2.x*P*R*R+u.p3.x*R*R*R,F=u.p0.y*P*P*P+3*u.p1.y*P*P*R+3*u.p2.y*P*R*R+u.p3.y*R*R*R,I=u.p0.z*P*P*P+3*u.p1.z*P*P*R+3*u.p2.z*P*R*R+u.p3.z*R*R*R;u.mesh.position.set(O,F,I);let k=Math.min(1,R+.02),B=1-k;if(u.mesh.lookAt(u.p0.x*B*B*B+3*u.p1.x*B*B*k+3*u.p2.x*B*k*k+u.p3.x*k*k*k,u.p0.y*B*B*B+3*u.p1.y*B*B*k+3*u.p2.y*B*k*k+u.p3.y*k*k*k,u.p0.z*B*B*B+3*u.p1.z*B*B*k+3*u.p2.z*B*k*k+u.p3.z*k*k*k),u.smokeT=(u.smokeT||0)-n,u.smokeT<=0&&(u.smokeT=.03,w0(u.mesh.position,u.smoke)),R>=1){qa(u.mesh.position,u.splash,u.dmg,u.wid,{color:16742944}),u.smoke&&u.smoke.forEach(H=>ce.remove(H)),ce.remove(u.mesh),hi.splice(b,1);continue}}else u.grav&&(u.v.y-=u.grav*n),u.mesh.position.addScaledVector(u.v,n),(u.kind==="rocket"||u.kind==="nade")&&(u.smokeT=(u.smokeT||0)-n,u.kind==="rocket"&&u.smoke&&u.smokeT<=0&&(u.smokeT=.04,w0(u.mesh.position,u.smoke)));let E=!1,L=u.kind==="javelin"&&u.mesh.position.y>3?null:qn(y,T,u.mesh.position.x,u.mesh.position.z,u.mesh.position.y);for(let R of zt)if(!R.dying&&(Ms(R,jn),u.mesh.position.distanceToSquared(jn)<(R.r+.22)**2)){if(L&&Math.hypot(L.x-y,L.z-T)<Math.hypot(jn.x-y,jn.z-T)-R.r)break;E=!0,R.tank||(xn.subVectors(R.obj.position,te.position).setY(0).normalize(),R.obj.position.addScaledVector(xn,.2)),u.burn&&(R.burn=3,R.burnBy=u.wid),u.splash?qa(u.mesh.position,u.splash,u.dmg,u.wid):(Ri(u.mesh.position,8378623,5,3),vc(R,u.dmg,u.wid));break}!E&&v.mode==="arena"&&(E=sw(u,y,T,L)),!E&&L&&(E=!0,u.mesh.position.set(L.x,u.mesh.position.y,L.z),u.splash?qa(u.mesh.position,u.splash,u.dmg,u.wid,{color:16764006}):Ri(u.mesh.position,16764006,6,3)),!E&&u.kind==="nade"&&u.mesh.position.y<=.12&&(E=!0,u.mesh.position.y=.12,qa(u.mesh.position,u.splash,u.dmg,u.wid)),!E&&u.life<=0&&u.splash&&(E=!0,qa(u.mesh.position,u.splash,u.dmg,u.wid)),(E||u.life<=0)&&(u.smoke&&u.smoke.forEach(R=>ce.remove(R)),ce.remove(u.mesh),hi.splice(b,1))}for(let b=fi.length-1;b>=0;b--){let u=fi[b];if(u.life-=n,u.mesh.position.addScaledVector(u.v,n),u.spit){let P=u.spit;P.t+=n,P.hist.unshift(u.mesh.position.clone()),P.hist.length>9&&(P.hist.length=9),P.trail.forEach((O,F)=>{let I=P.hist[Math.min(P.hist.length-1,(F+1)*2)];I&&O.position.copy(I)}),u.mesh.scale.setScalar(2.2*(1+Math.sin(P.t*22)*.1)),P.ring.position.set(u.mesh.position.x,.05,u.mesh.position.z),P.tgt.material.opacity=Math.min(.85,P.t*2)*(.6+.4*Math.abs(Math.sin(P.t*10)))}if(u.kiss){let P=u.kiss;P.t+=n,P.hist.unshift(u.mesh.position.clone()),P.hist.length>9&&(P.hist.length=9),P.trail.forEach((O,F)=>{let I=P.hist[Math.min(P.hist.length-1,(F+1)*2)];I&&O.position.copy(I)}),u.mesh.rotation.z=Math.sin(P.t*8)*.35,u.mesh.rotation.y+=n*6}if(u.puff){let P=u.puff;P.t+=n,u.mesh.position.y+=Math.sin(P.t*3)*n*.25;let O=1+Math.sin(P.t*5)*.12;u.mesh.scale.setScalar(O),u.mesh.rotation.y+=n*1.4,P.hist.unshift(u.mesh.position.clone()),P.hist.length>10&&(P.hist.length=10),P.trail.forEach((F,I)=>{let k=P.hist[Math.min(P.hist.length-1,(I+1)*2)];k&&(F.position.copy(k),F.scale.setScalar(.85-I*.18))})}let y=u.mesh.position.y,T=u.puff&&y>.85?null:qn(u.mesh.position.x-u.v.x*n,u.mesh.position.z-u.v.z*n,u.mesh.position.x,u.mesh.position.z,y);if(T){u.mesh.position.set(T.x,u.mesh.position.y,T.z),Nr(u,!0),fi.splice(b,1);continue}let _=u.mesh.position.x-te.position.x,E=u.mesh.position.z-te.position.z,L=u.mesh.position.y-.9,R=u.puff?1.15:u.kiss?1.05:.7;if(e&&_*_+E*E+L*L<R*R){u.kiss?(XE(u.kiss.from,2),Nr(u,!0)):u.puff?(Vf(8+v.wave*.4),Math.random()<.3&&jE(),Nr(u,!0)):(Vf(10),Nr(u,!0)),fi.splice(b,1);continue}(u.life<=0||u.mesh.position.y<0)&&(Nr(u,u.mesh.position.y<0),fi.splice(b,1))}}if(e&&v.mode!=="arena"){if(ou>0&&(ou-=n),Px(),di.length){if(_c-=n,_c<=0)if(zt.filter(b=>!b.dying).length>=_E)_c=.35;else{let b=di.pop(),u=y=>zt.filter(T=>T.kind===y&&!T.dying).length;b==="yellow"&&u("yellow")>=2&&(b="blue"),b==="purple"&&u("purple")>=2&&(di.unshift("purple"),b="blue"),b==="white"&&u("white")>=3&&(b="blue"),lx(b),_c=Math.max(.18,.52-v.wave*.025)}}else if(zt.length===0){for(let b of Ai)b.magnet=!0;for(let b of Wi)b.magnet=!0,b.spd=Math.max(b.spd,9);Ai.length===0&&Wi.length===0&&hx()}}v.mode==="arena"&&tw(n);let M=performance.now()/1e3;if(v.phase!=="pause"&&v.mode!=="arena")for(let b=zt.length-1;b>=0;b--){let u=zt[b],y=u.obj;if(u.dying){u.dying-=n;let B=Math.max(0,u.dying/.35);y.scale.multiplyScalar(.9),y.scale.y=Math.max(.001,y.scale.x*B),u.dying<=0&&(ce.remove(y),ce.remove(u.shadow),zt.splice(b,1));continue}if(u.burn>0&&v.phase==="play"&&(u.burn-=n,u.burnT=(u.burnT||0)-n,u.burnT<=0&&(u.burnT=.5,Ri(xn.copy(y.position).setY(.5),16738816,4,2),vc(u,(.6+v.wave*.1)*Br(),u.burnBy),u.dying)))continue;let T=te.position.x-y.position.x,_=te.position.z-y.position.z,E=Math.hypot(T,_)||.001;u.phase+=n*u.speed*(u.fly?4.4:3.2);let L=Math.abs(Math.sin(u.phase)),R=Ur[u.kind].scale;u.falling?(u.vy=(u.vy||0)-18*n,y.position.y+=u.vy*n,y.position.y<=0&&(y.position.y=0,u.falling=!1,u.vy=0,u.fly=0)):u.fly?(y.position.y=u.fly+Math.sin(u.phase)*.28,u.model.position.y=Ur[u.kind].position.y,u.model.scale.set(R.x*(1+L*.05),R.y,R.z*(1+L*.05))):(u.model.position.y=Ur[u.kind].position.y+L*(u.tank?.16:.42),u.model.scale.set(R.x*(1+(1-L)*.16),R.y*(.84+L*.22),R.z*(1+(1-L)*.16)));let P=0;if(e&&!u.falling){if(u.kind==="green"||u.kind==="white"){let ee=u.kind==="white"?7.4:8.2;E>ee+1?P=u.speed*(.4+L*.8):E<ee-1.2?P=-u.speed*.9:P=0;let X=.32,J=-_/E*u.speed*X*n,ie=T/E*u.speed*X*n;if(qn(y.position.x,y.position.z,y.position.x+J,y.position.z+ie,.9)||(y.position.x+=J,y.position.z+=ie),u.atkCd-=n,u.atkCd<=0&&E<(u.kind==="white"?13:14))if(_s(y.position.x,y.position.z,te.position.x,te.position.z,1))u.atkCd=.4;else if(u.kind==="white"){u.atkCd=2.4+Math.random()*.7;let be=y.position.clone();be.y=u.h*y.scale.y*.75;let Oe=new N(te.position.x-y.position.x,1-be.y,te.position.z-y.position.z).normalize();GE(be,Oe)}else{u.atkCd=1.7+Math.random()*.5;let be=y.position.clone();be.y=u.h*y.scale.y*.7;let Oe=new N(te.position.x-y.position.x,.9-be.y,te.position.z-y.position.z).normalize();OE(be,Oe,te.position)}}else if(u.kind==="pink"){E>5.8+1?P=u.speed*(.4+L*.8):E<5.8-1?P=-u.speed*.8:P=0;let X=-_/E*u.speed*.3*n,J=T/E*u.speed*.3*n;if(qn(y.position.x,y.position.z,y.position.x+X,y.position.z+J,.9)||(y.position.x+=X,y.position.z+=J),u.atkCd-=n,u.atkCd<=0&&E<12&&mp())if(_s(y.position.x,y.position.z,te.position.x,te.position.z,1))u.atkCd=.35;else{u.atkCd=4.2+Math.random()*.8;let ie=y.position.clone();ie.y=u.h*y.scale.y*.7;let be=new N(te.position.x-y.position.x,1.1-ie.y,te.position.z-y.position.z).normalize();kE(ie,be,u)}}else u.kind==="yellow"?(E>4?P=u.speed*.85:P=u.speed*.15,u.dropIn=(u.dropIn||0)-n,u.carrying&&(u.dropIn<=0||E<4)&&Z0(u)):E>u.r+.35&&(P=u.speed*(.4+L*(u.tank?.35:.9)));let B=u.fly?{x:T/E,z:_/E}:zh(y.position.x,y.position.z,te.position.x,te.position.z,2.6);E>22?u.rush=1.55:E<16&&(u.rush=0);let H=u.rush||1;y.position.x+=B.x*P*H*n,y.position.z+=B.z*P*H*n}if(u.kv&&!u.tank){y.position.x+=u.kv.x*n,y.position.z+=u.kv.z*n;let B=Math.exp(-6*n);u.kv.x*=B,u.kv.z*=B,Math.abs(u.kv.x)+Math.abs(u.kv.z)<.05&&(u.kv=null)}else u.kv&&u.tank&&(u.kv=null);Ti(y,u.r);let O=Xn[u.kind]&&Xn[u.kind].face||0,F=Math.atan2(T,_)+O;u.yaw=u.yaw==null?F:Ka(u.yaw,F,Math.min(1,n*8)),y.rotation.y=u.yaw;for(let B of zt){if(B===u||B.dying||u.fly&&!B.fly||!u.fly&&B.fly)continue;let H=y.position.x-B.obj.position.x,ee=y.position.z-B.obj.position.z,X=Math.hypot(H,ee),J=u.r+B.r+.28;X>.001&&X<J&&(y.position.x+=H/X*(J-X)*.65,y.position.z+=ee/X*(J-X)*.65)}if(Ti(y,u.r),e&&!u.fly&&!u.falling&&!u.dying&&zt.filter(H=>!H.dying).length+di.length<=4&&E>24){let H=xc(te.position.x,te.position.z,14,20,u.r);Ri(xn.copy(y.position).setY(.4),13228287,8,3),y.position.x=H.x,y.position.z=H.z,Ri(xn.copy(y.position).setY(.4),13228287,8,3)}u.shadow.position.set(y.position.x,.02,y.position.z);let I=(Xn[u.kind]||Xn.blue).shadow*y.scale.x*(u.fly?1.15:1-L*.3);u.shadow.scale.setScalar(I*(u.fly?Math.max(.55,1.15-y.position.y*.05):1)),M0[u.kind]||(u.atkCd-=n),e&&!u.fly&&!u.falling&&!M0[u.kind]&&E<u.r+.55&&u.atkCd<=0&&(u.atkCd=u.tank?1.05:.8,Vf((Xn[u.kind]&&Xn[u.kind].atk||8)+v.wave),u.tank?(te.position.x-=T/E*.25,te.position.z-=_/E*.25):(te.position.x-=T/E*.6,te.position.z-=_/E*.6),Ti(te,.45)),u.hitT-=n;let k=u.hitT>0?1:0;u.model.traverse(B=>{B.isMesh&&B.material.emissive.setRGB(k,k,k)})}if(v.phase!=="pause")for(let b=Ai.length-1;b>=0;b--){let u=Ai[b];u.life-=n,u.mesh.rotation.z+=n*4,(u.v.y||u.mesh.position.y>.28)&&(u.v.y-=12*n,u.mesh.position.addScaledVector(u.v,n),u.mesh.position.y<.28&&(u.mesh.position.y=.28,u.v.set(0,0,0)));let y=te.position.x-u.mesh.position.x,T=te.position.z-u.mesh.position.z,_=Math.hypot(y,T);e&&_<2.6&&(u.magnet=!0),u.magnet&&(u.mesh.position.x+=y/Math.max(_,.05)*10*n,u.mesh.position.z+=T/Math.max(_,.05)*10*n,u.mesh.position.y+=(.7-u.mesh.position.y)*8*n),e&&_<.7?(v.coins+=u.val||1,v.coins>=1e3&&ln("rich"),ce.remove(u.mesh),Ai.splice(b,1),vt(),cn("coin")):u.life<=0&&(ce.remove(u.mesh),Ai.splice(b,1))}if(Q0.color.setHSL(M*.5%1,1,.7),v.phase!=="pause")for(let b=Wi.length-1;b>=0;b--){let u=Wi[b];u.life-=n,u.mesh.rotation.y+=n*5,u.mesh.rotation.x+=n*2.3,u.v.y||u.mesh.position.y>u.baseY+.05?(u.v.y-=10*n,u.mesh.position.addScaledVector(u.v,n),u.mesh.position.y<u.baseY&&u.v.y<0&&(u.mesh.position.y=u.baseY,u.v.set(0,0,0))):u.mesh.position.y=u.baseY+Math.sin(M*3+u.ph)*.1;let y=te.position.x-u.mesh.position.x,T=te.position.z-u.mesh.position.z,_=Math.hypot(y,T);e&&_<3.4&&(u.magnet=!0),u.magnet&&(u.spd=Math.min(15,u.spd+n*18),u.mesh.position.x+=y/Math.max(_,.05)*u.spd*n,u.mesh.position.z+=T/Math.max(_,.05)*u.spd*n,u.mesh.position.y+=(.8-u.mesh.position.y)*8*n,u.v.set(0,0,0)),e&&_<.7?(ce.remove(u.mesh),Wi.splice(b,1),ex(1)):u.life<=0&&(ce.remove(u.mesh),Wi.splice(b,1))}$a.visible=!!Pt&&e,Pt&&($a.position.set(Pt.obj.position.x,.04,Pt.obj.position.z),$a.scale.setScalar(Pt.obj.scale.x*(1+Math.sin(M*8)*.06))),v.phase!=="pause"&&qE(n);for(let b=jh.length-1;b>=0&&v.phase!=="pause";b--){let u=jh[b];u.userData.life-=n,u.userData.v.y-=9*n,u.position.addScaledVector(u.userData.v,n),(u.userData.life<=0||u.position.y<0)&&(ce.remove(u),jh.splice(b,1))}if(v.phase==="ready")li.position.set(-1,1.45,4.2),li.lookAt(-1.35,.95,0),dt&&(dt.visible=!1);else if(Jt.has("cam")){let[b,u,y,T]=Jt.get("cam").split(",").map(Number);li.position.set(te.position.x+b,u,te.position.z+y),li.lookAt(te.position.x,Number.isFinite(T)?T:1.1,te.position.z)}else{let b=v.mode==="arena"&&v.spectate?$T():te;qh.lerp(xn.copy(b.position),Math.min(1,n*6)),li.position.copy(qh).add(vT),li.lookAt(qh.x,.5,qh.z-.3)}}var sp=Object.keys(tn),ST=["glock","deagle","mp5","ak47","aug","spas","tac_sniper","rpg7"],Sx=18,A0=3,ET=30,TT=16,wT=22,rp=36,R0={m9:15,glock:15,deagle:34,mp5:13,ak47:17,aug:17,spas:16,tac_sniper:50,rpg7:120};function Ex(n){return v.mode==="arena"?R0[n]!=null?R0[n]:Ue[n].dmg:Xi(n).dmg*Br()}function Tx(n){return v.mode==="arena"&&n==="spas"?8:Ue[n].pellets}function AT(n,e,t){return v.mode!=="arena"||n!=="spas"||t<=4?e:e*(1-.85*Math.min(1,(t-4)/8))}var Zh=null;function wx(n,e){Zh={x:n,z:e,at:performance.now()}}var ap=1e3,Xh=[30,18,8,-8,-12,-16,-18],Kf=[{id:"slayer",name:"SLIME SLAYER",min:1700,emblem:"gold"},{id:"super",name:"SUPER SLIME",min:1400,emblem:"plat"},{id:"slime",name:"SLIME",min:1150,emblem:"silver"},{id:"little",name:"LITTLE SLIME",min:0,emblem:"bronze"}],Qa=[{id:"rookie",name:"ROOKIE",ach:null},{id:"blood",name:"FIRST BLOOD",ach:"first_blood"},{id:"hunter",name:"HUNTER",ach:"kills100"},{id:"survivor",name:"SURVIVOR",ach:"wave10"},{id:"legend",name:"LEGEND",ach:"wave20"},{id:"arsenal",name:"ARSENAL",ach:"arsenal"},{id:"drip",name:"DRIP",ach:"skin"},{id:"kaboom",name:"KABOOM",ach:"boom"},{id:"slayercard",name:"SLAYER",ach:"kills1000"}];function Ax(n){return n=String(n||"").replace(/[^\w \-.'!]/g,"").replace(/\s+/g," ").trim(),n.slice(0,16)||"PLAYER"}function RT(){let n={player:ap};for(let t of Object.keys(tn))n[t]=ap;let e=pi.get("tamakiSR",{});return Object.assign(n,e)}var au=RT();function CT(){pi.set("tamakiSR",au)}function nr(n){return Math.max(0,+(au[n]!=null?au[n]:ap))}function ws(n){return Kf.find(e=>n>=e.min)||Kf[Kf.length-1]}function zr(n,e){let t=ws(n);return`<span class="emb ${t.emblem}${e?" "+e:""}" title="${t.name}">S</span>`}function PT(){let n=pi.get("tamakiProfile",{})||{},e=tn[n.favorite]?n.favorite:"tamaki",t=Array.isArray(n.showcase)?n.showcase.filter(s=>Ue[s]).slice(0,3):["m9"],i=Qa.some(s=>s.id===n.card)?n.card:"rookie";return{name:Ax(n.name||"PLAYER"),favorite:e,showcase:t,card:i}}var Ht=PT();function Rc(){pi.set("tamakiProfile",Ht)}function C0(n){return!n.ach||!!Zs[n.ach]}function ir(){return Ht.name||"PLAYER"}function Mc(){return pi.get("tamakiArena",{wins:0,kills:0,matches:0,best:0})}function IT(n){pi.set("tamakiArena",n)}function Rx(){let n=Mc(),e=G("arenarecord");e&&(e.textContent=`SEASON  ${n.wins||0}W \xB7 ${n.matches||0}M \xB7 ${n.kills||0} KILLS`)}var Kn=[],Gt=null,to=[],Ya=[],no=!1,io=0,Sc=null,Ga=-1,ou=0;function du(n){let e=Es[n],t=e.clone(!0);return t.userData.muzzle=e.userData.muzzle.clone(),t.visible=!1,ce.add(t),t}function LT(n){for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1)),i=n[e];n[e]=n[t],n[t]=i}return n}function DT(n){let e=Math.random()*n.points.length|0;return n.points.length>1&&e===n.lastI&&(e=(e+1+(Math.random()*(n.points.length-1)|0))%n.points.length),n.lastI=e,e}function NT(n,e){let t=document.createElement("canvas");t.width=256,t.height=48;let i=t.getContext("2d");i.clearRect(0,0,256,48),i.font="800 22px system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=6,i.strokeStyle="#000",i.fillStyle=e||"#fff",i.strokeText(n,128,24),i.fillText(n,128,24);let s=new zn(t);s.colorSpace=lt;let r=new Se(new pn(1.4,.26),new Xe({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.userData.tex=s,r.userData.cv=t,r}function Cx(){return v.slots.every(n=>{let e=v.ammo[n],t=Ue[n];return e.mag<=0&&e.reserve<=0&&!t.infinite})}function Px(){if(v.mode==="arena"||!Cx()||ou>0||Ks.some(e=>e.kind==="pistol"))return;let n=xc(te.position.x,te.position.z,8,12,.65);iu(n,"pistol"),ou=14,js('<span style="color:#ffd24a">\u25A0</span> AMMO DROP NEARBY')}function Nc(){let n=[];Gt&&!v.spectate&&n.push(Gt);for(let e of Kn)n.push(e);return n}function ao(){return Nc().filter(n=>n.downT<=0)}function op(n){let e=Xs(),t=e&&e.length?e:window.__map&&window.__map.spawns&&window.__map.spawns.length?window.__map.spawns:Hh(),i=t[0]||{x:0,z:12},s=-1;for(let r of t){let a=1e9;for(let o of n){let c=Math.hypot(r.x-o.x,r.z-o.z);c<a&&(a=c)}a>s&&(s=a,i=r)}return{x:i.x,z:i.z}}function cu(n,e){for(let t in n.guns)n.guns[t]&&(n.guns[t].visible=!1);n.equipped=e,n.reloadT=0,n.weaponHold=n.guns[e]||(n.guns[e]=du(e)),n.weaponHold.visible=n.downT<=0}function FT(n,e){let t=Ue[e];if(n.ammo[e]||(n.ammo[e]={mag:0,reserve:0}),n.slots.includes(e)){n.ammo[e].mag=Math.max(n.ammo[e].mag,t.mag),n.ammo[e].reserve=Math.max(n.ammo[e].reserve,t.startReserve||0),cu(n,e);return}if(n.slots.length>=Ts){let i=Math.max(0,n.slots.indexOf(n.equipped));n.slots[i]=e}else n.slots.push(e);n.ammo[e].mag=t.mag,n.ammo[e].reserve=t.startReserve||0,n.guns[e]||(n.guns[e]=du(e)),cu(n,e)}function UT(n,e){let t=Tc[n],i=new St;t.model.parent&&t.model.parent.remove(t.model),i.add(t.model),i.position.set(e.x,0,e.z),ce.add(i),t.mixer.stopAllAction();let s={id:n,charId:n,name:tn[n].name,isPlayer:!1,srKey:n,obj:i,char:t,loco:null,h:1.7,r:.45,hp:100,maxHp:100,shield:0,shieldMax:0,slots:["m9"],equipped:"m9",ammo:{},guns:{},weaponHold:null,fireCd:0,reloadT:0,bloom:0,downT:0,kills:0,deaths:0,yaw:Math.random()*Math.PI*2,wander:null,aimId:null,reactT:0,path:null,pathI:0,goalX:null,goalZ:null,moveAcc:0,moveDist:0,stuckLong:0,standoffT:0,strafeSign:Math.random()<.5?1:-1,lostT:99,rearming:!1,speed:4.6,shadow:fp(1.1)};for(let o of Ci)s.ammo[o]={mag:0,reserve:0};s.ammo.m9={mag:15,reserve:45},s.guns.m9=du("m9"),cu(s,"m9");let r=nr(n),a=ws(r);return s.plate=NT(s.name+"  "+r,a.id==="slayer"?"#ffd24a":up[n]||"#fff"),s.plate.position.y=2.05,i.add(s.plate),Fn(t,"Idle_9",.01,!1,s),i.rotation.y=s.yaw,s}function OT(n){return n=Math.max(0,Math.ceil(n)),(n/60|0)+":"+String(n%60).padStart(2,"0")}function yp(){let n=G("arenaboard");if(!n)return;let e=Nc().slice().sort((i,s)=>s.kills-i.kills||i.deaths-s.deaths);n.innerHTML=e.map(i=>{let s=nr(i.srKey),r=ws(s),a=i.isPlayer?ir():i.name,o=r.id==="slayer"?" tier-slayer":"";return`<div class="ar${i.isPlayer?" me":""}">${zr(s)}<span class="nm${o}">${a}</span><span class="srn">${s}</span><span class="fr">${i.kills}</span></div>`}).join("");let t=G("arenatimer");t&&(t.textContent=OT(v.arenaT))}function kT(n,e,t){let i=n?n.isPlayer?ir():n.name:"\u2014",s=e.isPlayer?ir():e.name,r=t&&Ue[t]?Ue[t].name:"",a=r?`${i} [${r}] ${s}`:`${i} \xD7 ${s}`;Ya.unshift(a),Ya.length>5&&(Ya.length=5);let o=G("arenafeed");o&&(o.innerHTML=Ya.map(c=>`<div>${c}</div>`).join(""))}function cp(n){let e=DT(n),t=Ha(n.points[e].x,n.points[e].z);n.ready=!0,n.mesh&&(n.mesh.position.set(t.x,n.kind==="gun"?.55:.45,t.z),n.mesh.visible=!0),n.glow&&(n.glow.position.set(t.x,.04,t.z),n.glow.visible=!0)}function BT(n){n.ready=!1,n.mesh&&(n.mesh.visible=!1),n.glow&&(n.glow.visible=!1)}function zT(){Ix();let n=Xs()&&Xs().length?Xs().map(a=>({x:a.x,z:a.z})):Hh().map(a=>Ha(a.x,a.z)),e=new Set,t=LT(n.filter(a=>{let o=a.x.toFixed(1)+","+a.z.toFixed(1);return e.has(o)?!1:(e.add(o),!0)})),i=a=>t.splice(0,a),s=a=>new Xe({color:a,transparent:!0,opacity:.85,depthWrite:!1});for(let a of ST){let o={kind:"gun",id:a,points:i(3),lastI:-1,t:0,ready:!1,mesh:du(a),glow:new Se(np,s(16769126))};o.mesh.rotation.set(.15,0,.2),ce.add(o.glow),to.push(o),cp(o)}let r=[{kind:"health",delay:rp,color:16724821},{kind:"ammo",delay:wT,color:16765514},{kind:"shield",delay:rp,color:6737151}];for(let a of r){let o=a.kind==="ammo"?"pistol":a.kind,c=new Se(tx,nx(o==="pistol"?"pistol":o)),l=new Se(np,s(a.color));ce.add(c),ce.add(l);let h={kind:a.kind,delay:a.delay,points:i(3),lastI:-1,t:0,ready:!1,mesh:c,glow:l};to.push(h),cp(h)}}function Ix(){for(let n of to)n.mesh&&ce.remove(n.mesh),n.glow&&ce.remove(n.glow);to.length=0}function HT(n){let e=n.isPlayer?v.ammo:n.ammo,t=n.isPlayer?v.slots:n.slots,i=0;for(let s of t){let r=Ue[s];!r||r.infinite||(e[s].reserve+=r.ammoPack||30,i++)}return n.isPlayer&&vt(),i}function GT(n,e){if(n.kind==="gun")e.isPlayer?ox(n.id):FT(e,n.id),e.isPlayer&&(js(Ue[n.id].name),cn());else if(n.kind==="health"){if(e.isPlayer){if(v.hp>=v.maxHp)return!1;v.hp=Math.min(v.maxHp,v.hp+40),vt()}else{if(e.hp>=e.maxHp)return!1;e.hp=Math.min(e.maxHp,e.hp+40)}e.isPlayer&&(js('<span style="color:#ff4d6d">\u2764</span> +40 HP'),cn())}else if(n.kind==="shield")e.isPlayer?(v.shieldMax=Math.max(v.shieldMax||0,50),v.shield=Math.min(v.shieldMax,v.shield+40),vt()):(e.shieldMax=Math.max(e.shieldMax||0,50),e.shield=Math.min(e.shieldMax,e.shield+40)),e.isPlayer&&(js('<span style="color:#66ccff">\u{1F6E1}</span> +40 SHIELD'),cn());else if(n.kind==="ammo"){if(!HT(e))return!1;e.isPlayer&&(js('<span style="color:#ffd24a">\u25A0</span> AMMO +'),cn())}return BT(n),n.t=n.delay||(n.kind==="gun"?TT:rp),!0}function VT(n){let e=ao();for(let t of to){if(!t.ready){t.t-=n,t.t<=0&&cp(t);continue}t.mesh&&t.kind==="gun"&&(t.mesh.rotation.y+=n*1.4,t.mesh.position.y=.55+Math.sin(performance.now()/400)*.08);let i=t.mesh.position.x,s=t.mesh.position.z;for(let r of e){let a=r.obj.position;if(Math.hypot(a.x-i,a.z-s)<1.15){GT(t,r);break}}}}function Lx(n,e){if(!n||!e||e.downT>0)return!1;let t=e.obj.position.x-n.obj.position.x,i=e.obj.position.z-n.obj.position.z,s=Math.hypot(t,i);return s>Sx||s<.2?!1:!_s(n.obj.position.x,n.obj.position.z,e.obj.position.x,e.obj.position.z,1)}function WT(n){let e=Ue[n.equipped],t=n.ammo[n.equipped];if(!e||!t||t.mag<=0||n.reloadT>0||n.fireCd>0||!n.weaponHold)return;n.fireCd=e.rate,t.mag--,Oa(D0[n.equipped]),t.mag<=0&&t.reserve>0&&(n.reloadT=e.reload);let i=n.weaponHold.userData.muzzle.clone().applyMatrix4(n.weaponHold.matrixWorld),s=n.aimId?Nc().find(l=>(l.isPlayer?"player":l.id)===n.aimId&&l.downT<=0):null,r;s?r=Ms(s,xn).sub(i).normalize().clone():r=new N(Math.sin(n.obj.rotation.y),0,Math.cos(n.obj.rotation.y));let a=.08+Math.random()*.07;r.applyAxisAngle(new N(0,1,0),(Math.random()-.5)*2*a);let o=new N().crossVectors(r,new N(0,1,0)).normalize(),c=new N().crossVectors(o,r).normalize();for(let l=0;l<Tx(n.equipped);l++){let h=r.clone(),d=e.spread*(1+n.bloom);(e.pellets>1||d)&&(h.addScaledVector(o,(Math.random()-.5)*2*d),h.addScaledVector(c,(Math.random()-.5)*2*d*.5),h.normalize());let f=qi[n.equipped]==="explosive"||e.splash>=1.7,p=new Se(kr,f?gp:j0);p.position.copy(i),ce.add(p),f&&p.scale.setScalar(1.6);let x=f?22:32;hi.push({mesh:p,v:h.multiplyScalar(x),life:e.range*1.15/x,dmg:Ex(n.equipped),splash:e.splash,wid:n.equipped,kind:f?"rocket":"bullet",smoke:f?[]:null,smokeT:0,src:n.id,origin:i.clone()})}n.bloom=Math.min(2,n.bloom+e.recoil),wx(n.obj.position.x,n.obj.position.z)}function qT(n){let e=Ue[n.equipped],t=n.ammo[n.equipped];!e||n.reloadT>0||t.mag>=e.mag||t.reserve<=0||(n.reloadT=e.reload)}function Dx(n){let e=0;for(let t of n.slots){let i=n.ammo[t];i&&(e+=(i.mag||0)+(i.reserve||0))}return e}function XT(n){let e=n.ammo[n.equipped],t=Ue[n.equipped];if(!e||!t)return!0;let i=(e.mag||0)+(e.reserve||0);return i<=0||i<=Math.max(4,Math.floor(t.mag*.25))?!0:Dx(n)<=0}function P0(n,e,t){let i=null,s=1e9;for(let r of to){if(!r.mesh||t&&!r.ready||e&&e.length&&e.indexOf(r.kind)<0&&!(r.kind==="gun"&&e.indexOf("gun")>=0))continue;let a=Math.hypot(r.mesh.position.x-n.obj.position.x,r.mesh.position.z-n.obj.position.z);a<s&&(s=a,i=r)}return i}function lp(n,e,t){let i=Ha(e,t);n.goalX=i.x,n.goalZ=i.z,n.path=Gh(n.obj.position.x,n.obj.position.z,i.x,i.z),n.pathI=0}function jT(n){let e=Xs();if(!e||!e.length)return;let t=za(n.obj.position.x,n.obj.position.z),i=e[t],s=i&&i.links||[];if(!s.length)return;let r=n.path&&n.path[n.pathI]?n.path[n.pathI].i:-1,a=s.filter(h=>h!==r),o=(a.length?a:s)[Math.random()*(a.length||s.length)|0],c=e[o],l=n.goalX!=null?Gh(c.x,c.z,n.goalX,n.goalZ):[];n.path=[{x:c.x,z:c.z,i:o}].concat(l),n.pathI=0}function Nx(n,e,t,i,s,r){let a=zh(n.position.x,n.position.z,e,t,2.5),o=1.35,c=qn(n.position.x,n.position.z,n.position.x+a.x*o,n.position.z+a.z*o,.9);if(c){let h=-c.nz,d=c.nx,f=e-n.position.x,p=t-n.position.z,x=h*f+d*p>=0?1:-1,S=h*x,g=d*x;qn(n.position.x,n.position.z,n.position.x+S*o,n.position.z+g*o,.9)&&(S=-S,g=-g),a={x:S,z:g}}let l=Math.hypot(a.x,a.z)||1;n.position.x+=a.x/l*i*s,n.position.z+=a.z/l*i*s,Ti(n,r)}function KT(n,e,t){if(!n.path||n.pathI>=n.path.length)if(n.goalX!=null&&Math.hypot(n.goalX-n.obj.position.x,n.goalZ-n.obj.position.z)>1.2)lp(n,n.goalX,n.goalZ);else return!1;let i=n.path[Math.min(n.pathI,n.path.length-1)];if(!i)return!1;if(Math.hypot(i.x-n.obj.position.x,i.z-n.obj.position.z)<1.35&&(n.pathI++,n.pathI>=n.path.length))return n.goalX!=null&&Math.hypot(n.goalX-n.obj.position.x,n.goalZ-n.obj.position.z)>1.2;let s=n.path[Math.min(n.pathI,n.path.length-1)]||i;return Nx(n.obj,s.x,s.z,e,t,.45),!0}function Va(n,e){let t=Xs();if(!t||!t.length)return Ha((n||0)+(Math.random()-.5)*18,(e||0)+(Math.random()-.5)*18);let i=t.filter(o=>Math.abs(o.x)<30&&Math.abs(o.z)<30),s=i.length?i:t;if(n==null)return s[Math.random()*s.length|0];let r=[];for(let o of s){let c=Math.hypot(o.x-n,o.z-e);c>6&&c<28&&r.push(o)}let a=r.length?r:s;return a[Math.random()*a.length|0]}function YT(n,e){if(n.downT>0){n.downT-=e,n.weaponHold&&(n.weaponHold.visible=!1),n.downT<=0?Fx(n):Fn(n.char,"Dead",.08,!0,n);return}if(n.fireCd-=e,n.bloom=Math.max(0,n.bloom-e*2.5),n.reloadT>0&&(n.reloadT-=e,n.reloadT<=0)){let y=Ue[n.equipped],T=n.ammo[n.equipped],_=Math.max(0,y.mag-T.mag),E=Math.min(_,T.reserve);T.mag+=E,T.reserve-=E}let t=n.ammo[n.equipped],i=Ue[n.equipped];t&&t.mag<=0&&t.reserve>0&&n.reloadT<=0&&qT(n);let s=ao().filter(y=>y!==n),r=null,a=Sx+1;for(let y of s){let T=Math.hypot(y.obj.position.x-n.obj.position.x,y.obj.position.z-n.obj.position.z);T<a&&Lx(n,y)&&(r=y,a=T)}let o=r?r.isPlayer?"player":r.id:null;if(r){if(n.lostX=r.obj.position.x,n.lostZ=r.obj.position.z,n.lostT=0,o!==n.aimId){let y=n.aimId!==o;n.aimId=o,y&&(n.reactT=.18+Math.random()*.18)}}else n.lostT=(n.lostT||0)+e,n.lostT>2.2&&(n.aimId=null);n.reactT>0&&(n.reactT-=e);let c=Dx(n)<=0,l=c||XT(n),h=n.hp+n.shield<40,d=i&&i.range||8,f=!!(r&&n.reactT<=0&&n.reloadT<=0&&t&&t.mag>0&&a<=d*1.12);f?n.standoffT=0:r&&t&&t.mag>0&&!f?n.standoffT=(n.standoffT||0)+e:n.standoffT=0;let p=null,x=null,S=!1,g=n.speed;if(l){S=!0,g=n.speed+.7;let T=P0(n,c?["ammo","gun"]:["ammo","gun"],!0);T?(p=T.mesh.position.x,x=T.mesh.position.z,n.rearming=!0):((!n.wander||Math.hypot((n.wander.x||0)-n.obj.position.x,(n.wander.z||0)-n.obj.position.z)<1.6)&&(n.wander=Va(n.obj.position.x,n.obj.position.z)),n.wander&&(p=n.wander.x,x=n.wander.z),n.rearming=!0)}else n.rearming=!1;if(!S&&h){let y=P0(n,["health","shield"],!0);y&&(p=y.mesh.position.x,x=y.mesh.position.z,S=!0)}if(!S&&r){let y=Math.atan2(r.obj.position.x-n.obj.position.x,r.obj.position.z-n.obj.position.z);if(n.yaw=Ka(n.yaw,y,Math.min(1,e*9)),n.standoffT>1.5){n.strafeSign=-(n.strafeSign||1),n.standoffT=0;let T=Va(n.obj.position.x+Math.cos(y)*8,n.obj.position.z-Math.sin(y)*8);p=T.x,x=T.z}else if(a>d*.85)p=r.obj.position.x,x=r.obj.position.z;else if(a<3&&qi[n.equipped]!=="shotgun")p=n.obj.position.x-Math.sin(y)*5,x=n.obj.position.z-Math.cos(y)*5;else{n.strafeSign||(n.strafeSign=Math.random()<.5?1:-1);let T=Va(r.obj.position.x+Math.cos(y)*n.strafeSign*8,r.obj.position.z-Math.sin(y)*n.strafeSign*8);p=T.x,x=T.z}}else if(!S&&n.lostT<2.2&&n.lostX!=null)p=n.lostX,x=n.lostZ,n.yaw=Ka(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*6));else if(S)p!=null&&(n.yaw=Ka(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*7)));else{let y=Zh&&performance.now()-Zh.at<8e3?Zh:null;if(!n.wander||Math.hypot((n.wander.x||0)-n.obj.position.x,(n.wander.z||0)-n.obj.position.z)<1.6){let T=y?y.x:s[0]?s[0].obj.position.x:n.obj.position.x,_=y?y.z:s[0]?s[0].obj.position.z:n.obj.position.z;n.wander=Va(T,_)}p=n.wander.x,x=n.wander.z,n.yaw=Ka(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*6))}p!=null&&(n.goalX!=null&&Math.hypot(n.goalX-p,n.goalZ-x)<2.2||lp(n,p,x));let m=n.obj.position.x,M=n.obj.position.z;if(!KT(n,g,e)&&p!=null&&Nx(n.obj,p,x,g,e,.45),n.obj.rotation.y=n.yaw,n.shadow&&n.shadow.position.set(n.obj.position.x,.02,n.obj.position.z),n.moveAcc=(n.moveAcc||0)+e,n.stuckX==null&&(n.stuckX=m,n.stuckZ=M),n.moveAcc>=1){if(Math.hypot(n.obj.position.x-(n.stuckX||m),n.obj.position.z-(n.stuckZ||M))<.5){if(n.stuckLong=(n.stuckLong||0)+n.moveAcc,jT(n),n.stuckLong>=2.5){let T=Va(n.obj.position.x,n.obj.position.z);T&&(n.obj.position.x=T.x,n.obj.position.z=T.z,Ti(n.obj,.45)),n.wander=Va(T?T.x:n.obj.position.x,T?T.z:n.obj.position.z),n.wander&&lp(n,n.wander.x,n.wander.z),n.stuckLong=0}}else n.stuckLong=0;n.moveAcc=0,n.stuckX=n.obj.position.x,n.stuckZ=n.obj.position.z}f&&WT(n);let u=Math.hypot(n.obj.position.x-m,n.obj.position.z-M)>.002;Fn(n.char,f?"Run_and_Shoot":u?"Running":"Idle_9",.12,!1,n),n.char&&n.weaponHold&&n.char.hand&&(n.obj.updateMatrixWorld(!0),n.char.hand.matrixWorld.decompose(su,bx,_x),ru.set(f?0:.35,n.obj.rotation.y+(f?0:.15),0,"YXZ"),n.weaponHold.quaternion.setFromEuler(ru),n.weaponHold.position.copy(su).add(vx.clone().applyQuaternion(n.weaponHold.quaternion)),n.weaponHold.visible=!0),n.plate&&n.plate.lookAt(li.position)}function JT(n){if(n.shield=0,n.shieldMax=0,n.isPlayer){for(let e of Ci)v.ammo[e]={mag:0,reserve:0};v.ammo.m9={mag:15,reserve:45},v.slots=["m9"],v.shield=0,v.shieldMax=0,ui&&(ui.visible=!1),tr("m9")}else{for(let e of Ci)n.ammo[e]={mag:0,reserve:0};n.ammo.m9={mag:15,reserve:45},n.slots=["m9"],cu(n,"m9")}}function Fx(n){let e=ao().map(i=>i.obj.position),t=op(e);n.obj.position.set(t.x,0,t.z),n.downT=0,n.hp=n.maxHp||100,n.obj.visible=!0,JT(n),n.isPlayer?(v.downT=0,v.hp=v.maxHp,te.position.set(t.x,0,t.z),G("downmsg").classList.add("hidden"),dt&&(dt.visible=!0),Fn(bt,"Idle_9",.05),vt()):(n.weaponHold&&(n.weaponHold.visible=!0),Fn(n.char,"Idle_9",.05,!1,n))}function Ux(n,e,t,i){if(!(!n||n.downT>0||no))if(n.isPlayer){let s=v.hp;if(v.phase!=="play"||v.downT>0)return;if(v.hitT=0,v.shield>0){let a=Math.min(v.shield,e);v.shield-=a,e-=a}e>0&&(v.hp-=e);let r=G("hpbar");r.classList.remove("hit"),r.offsetWidth,r.classList.add("hit"),vt(),G("flash").style.opacity=1,setTimeout(()=>G("flash").style.opacity=0,120),v.hp<=0&&s>0&&hp(n,t,i)}else{if(n.shield>0){let s=Math.min(n.shield,e);n.shield-=s,e-=s}n.hp-=e,n.hp<=0&&hp(n,t,i)}}function hp(n,e,t){if(n.downT>0)return;n.downT=A0,n.deaths++,n.hp=0;let i=e==="player"?Gt:Kn.find(s=>s.id===e);i&&i!==n&&i.kills++,n.isPlayer?(v.downT=A0,v.hp=0,dt&&(dt.visible=!1),Fn(bt,"Dead",.1,!0),G("downmsg").classList.remove("hidden"),G("downmsg").textContent="RESPAWNING 3",vt()):(n.weaponHold&&(n.weaponHold.visible=!1),Fn(n.char,"Dead",.1,!0,n)),kT(i&&i!==n?i:null,n,t),yp(),i&&i!==n&&i.kills>=ET&&Ox()}function $T(){return v.spectate&&Kn[io]?Kn[io].obj:te}function Ic(n){Kn.length&&(io=(io+n+Kn.length)%Kn.length,Mp())}function Mp(){let n=Kn[io],e=G("speclbl");if(!n||!e)return;let t=nr(n.srKey),i=ws(t),s=i.id==="slayer"?" tier-slayer":"";if(e.innerHTML=`${zr(t)} <span class="${s}">${n.name}</span> \xB7 ${i.name} \xB7 SR ${t}`,v.spectate){G("hplbl").textContent=n.name,G("badge").textContent=n.name[0],document.documentElement.style.setProperty("--cc",up[n.charId]||"#3ddc84");let r=Math.max(0,n.hp/(n.maxHp||100)*100);G("hpfill").style.width=r+"%",G("hpghost").style.width=r+"%",G("hptext").textContent=Math.max(0,Math.ceil(n.hp)),G("hpbar").classList.toggle("low",r<=30)}}function ZT(){Sp(!0),no=!1,v.mode="arena",v.arenaT=Jt.has("fast")?45:420,v.downT=0,Ya=[];let n=G("arenafeed");n&&(n.innerHTML="");let e=v.spectate?sp.slice():sp.filter(s=>s!==v.char),t=[];if(v.spectate)bt&&bt.model.parent===te&&te.remove(bt.model),dt&&(dt.visible=!1),te.userData.shadow&&(te.userData.shadow.visible=!1);else{te.userData.shadow&&(te.userData.shadow.visible=!0);let s=op([{x:0,z:0}]);te.position.set(s.x,0,s.z),t.push(te.position),Gt={id:"player",charId:v.char,name:ir(),isPlayer:!0,srKey:"player",obj:te,h:1.7,r:.45,downT:0,kills:0,deaths:0,hp:100,maxHp:100,shield:0},G("hplbl").textContent=ir()}for(let s of e){let r=op(t),a=UT(s,r);t.push(a.obj.position),Kn.push(a)}v.spectate&&(io=0,Mp()),zT(),yp();let i=G("wavebanner");i.textContent=v.spectate?"SPECTATE":"ARENA",i.style.opacity=1,setTimeout(()=>i.style.opacity=0,1400),Hr(!0),vt()}function Sp(n){for(let e of Kn){e.weaponHold&&(e.weaponHold.visible=!1);for(let t in e.guns)e.guns[t]&&ce.remove(e.guns[t]);e.shadow&&ce.remove(e.shadow),e.char&&e.char.model.parent===e.obj&&e.obj.remove(e.char.model),ce.remove(e.obj)}Kn.length=0,Ix(),Gt=null,Ya=[],no=!1,v.downT=0,te&&te.userData.shadow&&(te.userData.shadow.visible=!0),["arenahud","downmsg","specbar","specprev","specnext"].forEach(e=>{let t=G(e);t&&t.classList.add("hidden")}),n||(v.spectate=!1)}function QT(){return Nc().slice().sort((n,e)=>e.kills-n.kills||n.deaths-e.deaths||(n.name||"").localeCompare(e.name||""))}var ew=!1;function Ox(){if(no||ew)return;no=!0,v.phase="dead",Hr(!1),Ze.fire=!1,Dr("none");let n=QT(),e=[];if(n.forEach((i,s)=>{let r=nr(i.srKey),a=Xh[s]!=null?Xh[s]:Xh[Xh.length-1],o=Math.max(0,r+a);au[i.srKey]=o,e.push({f:i,i:s,before:r,after:o,delta:o-r})}),CT(),!v.spectate&&Gt){let i=Mc();i.matches=(i.matches||0)+1,i.kills=(i.kills||0)+Gt.kills,Gt.kills>(i.best||0)&&(i.best=Gt.kills),n[0]===Gt&&(i.wins=(i.wins||0)+1),IT(i),Rx()}G("overtitle").textContent=v.spectate?"ARENA RESULTS":n[0]&&n[0].isPlayer?"VICTORY":"ARENA OVER",G("oversub").classList.add("hidden"),G("best").textContent=v.spectate?"All-AI match":`SEASON  ${Mc().wins}W \xB7 ${Mc().matches}M \xB7 ${Mc().kills} KILLS`;let t=G("overboard");t.classList.remove("hidden"),t.innerHTML=e.map(({f:i,i:s,after:r,delta:a})=>{let o=r,c=ws(o),l=i.isPlayer?ir():i.name,h=c.id==="slayer"?" tier-slayer":"",d=(a>=0?"+":"")+a;return`<div class="ar${i.isPlayer?" me":""}"><span class="pl">${s+1}</span>${zr(o)}<span class="nm${h}">${l}</span><span class="fr">${i.kills}</span><span class="srd${a<0?" neg":""}">${d}</span><span>SR ${o}</span></div>`}).join(""),setTimeout(()=>G("over").classList.remove("hidden"),600)}function tw(n){if(!(v.mode!=="arena"||no||v.phase==="dead")&&v.phase==="play"){if(v.arenaT-=n,v.arenaT<=0){v.arenaT=0,Ox();return}for(let t of Kn)YT(t,n);let e=ao();for(let t=0;t<e.length;t++)for(let i=t+1;i<e.length;i++){let s=e[t],r=e[i],a=s.obj.position.x-r.obj.position.x,o=s.obj.position.z-r.obj.position.z,c=Math.hypot(a,o),l=s.r+r.r+.12;if(c>0&&c<l){let h=(l-c)*.5,d=a/c,f=o/c;s.obj.position.x+=d*h,s.obj.position.z+=f*h,r.obj.position.x-=d*h,r.obj.position.z-=f*h,Ti(s.obj,.45),Ti(r.obj,.45)}}if(VT(n),Gt&&Gt.downT>0){Gt.downT-=n,v.downT=Gt.downT;let t=G("downmsg");t&&(t.textContent="RESPAWNING "+Math.max(1,Math.ceil(Gt.downT))),Gt.downT<=0&&Fx(Gt)}yp(),v.spectate&&Mp()}}function nw(){let n=nr("player"),e=ws(n),t=Qa.find(a=>a.id===Ht.card)||Qa[0],i=e.id==="slayer"?" tier-slayer":"",s=tn[Ht.favorite]?tn[Ht.favorite].name:"TAMAKI",r=(Ht.showcase||[]).map(a=>{if(!Ue[a])return"";let o=wi[Or(a)]?wi[Or(a)].name:"DEFAULT";return`<div class="sg">${Rn[a]?`<img alt="" src="${Rn[a]}">`:""}<b>${Ue[a].name}</b><b>${o}</b></div>`}).join("");return`<div class="slimecard"><div class="sc-banner ncard-${t.id}">${t.name}</div><div class="sc-body"><div class="sc-row">${zr(n,"lg")}<div class="sc-meta"><div class="sc-name${i}">${ir()}</div><div class="sc-tier${i}">${e.name}</div><div class="sc-sr">SR ${n}</div></div><div class="sc-fav">FAVE<br>${s}</div></div><div class="sc-guns">${r||'<div class="sg"><b>NO GUNS</b></div>'}</div></div></div>`}function Ja(){Ht.card=C0(Qa.find(r=>r.id===Ht.card)||Qa[0])?Ht.card:"rookie",G("profcard").innerHTML=nw();let n=G("pname");n&&document.activeElement!==n&&(n.value=Ht.name);let e=G("favrow");e.innerHTML="";for(let r of Object.keys(tn)){let a=document.createElement("button");a.className=r===Ht.favorite?"on":"",a.textContent=tn[r].name,a.addEventListener("click",()=>{Ht.favorite=r,Rc(),Tn(),Ja()}),e.appendChild(a)}let t=G("showrow");t.innerHTML="";for(let r=0;r<3;r++){let a=Ht.showcase[r],o=document.createElement("button");o.className=Ga===r?"on":"",o.innerHTML=a&&Ue[a]?`${Rn[a]?`<img alt="" src="${Rn[a]}">`:""}<b>${Ue[a].name}</b>`:"<b>+ GUN</b>",o.addEventListener("click",()=>{Ga=Ga===r?-1:r,Ja()}),t.appendChild(o)}let i=G("gunpick");if(Ga>=0){i.classList.remove("hidden"),i.innerHTML="";for(let r of Ci){let a=document.createElement("button");a.innerHTML=`${Rn[r]?`<img alt="" src="${Rn[r]}">`:""}<b>${Ue[r].name}</b>`,a.addEventListener("click",()=>{let o=Ht.showcase.slice(0,3);for(;o.length<3;)o.push(null);o[Ga]=r,Ht.showcase=o.filter(Boolean).filter((c,l,h)=>h.indexOf(c)===l).slice(0,3),Ga=-1,Rc(),Tn(),Ja()}),i.appendChild(a)}}else i.classList.add("hidden"),i.innerHTML="";let s=G("cardrow");s.innerHTML="";for(let r of Qa){let a=C0(r),o=document.createElement("button");o.className="ncpick ncard-"+r.id+(Ht.card===r.id?" on":"")+(a?"":" lock");let c=r.ach&&Fr.find(l=>l[0]===r.ach);o.textContent=a?r.name:"\u{1F512} "+(c?c[1]:r.name),o.addEventListener("click",()=>{a&&(Ht.card=r.id,Rc(),Tn(),Ja())}),s.appendChild(o)}}function iw(){let n=G("speclobby");n&&(n.innerHTML=sp.map(e=>{let t=nr(e),i=ws(t),s=i.id==="slayer"?" tier-slayer":"";return`<div class="specard">${zr(t,"lg")}<div><b class="${s}">${tn[e].name}</b><span>${i.name}</span><span>SR ${t}</span></div></div>`}).join(""))}function kx(){let n=v.mode==="arena"?"ARENA":"WAVE MODE",e=G("startmode");e&&(e.textContent=n+"  \xB7  Tamaki : Slime Slayer");let t=G("startbtn");t&&!t.disabled&&(t.textContent=v.mode==="arena"?"START ARENA":"START WAVE");let i=nr("player"),s=ws(i),r=G("startsr");r&&(r.innerHTML=`${zr(i,"lg")} <span>YOUR SR ${i}</span> <span class="${s.id==="slayer"?"tier-slayer":""}">${s.name}</span>`),document.querySelectorAll("#chars button").forEach(a=>{let o=a.dataset.char,c=nr(o),l=ws(c),h=tn[o]?tn[o].name:o;a.innerHTML=`${h}<small>${zr(c)} AI SR ${c}</small>`,a.classList.toggle("on",o===v.char)})}function sw(n,e,t,i){let s=ao();for(let r of s){let a=r.isPlayer?"player":r.id;if(!(n.src&&n.src===a)&&(Ms(r,jn),n.mesh.position.distanceToSquared(jn)<(r.r+.22)**2)){if(i&&Math.hypot(i.x-e,i.z-t)<Math.hypot(jn.x-e,jn.z-t)-r.r)break;if(n.splash)qa(n.mesh.position,n.splash,n.dmg,n.wid,{src:n.src});else{Ri(n.mesh.position,8378623,5,3);let o=n.origin?Math.hypot(jn.x-n.origin.x,jn.z-n.origin.z):0;Ux(r,AT(n.wid,n.dmg,o),n.src,n.wid)}return!0}}return!1}var I0={title:"title",menu:"menu",start:"start",stats:"stats-screen",armory:"armory-screen",achievements:"achievements-screen",settings:"settings-screen",profile:"profile-screen",spectate:"spectate-screen"},Ep="title";function sr(n){for(let e in I0)G(I0[e]).classList.toggle("hidden",e!==n);Ep=n,n&&Dr("menu"),n==="stats"&&rw(),n==="armory"&&Qh(),n==="achievements"&&cw(),n==="settings"&&Gr(),n==="menu"&&Rx(),n==="start"&&(v.spectate=!1,kx()),n==="profile"&&Ja(),n==="spectate"&&iw()}var Le={r:null,sc:null,cam:null,obj:null,id:"m9",rotY:.6,rotX:.15,drag:null,vel:.4};function rw(){let n=Object.values(An).reduce((i,s)=>i+s,0);G("statsum").innerHTML=[["BEST SCORE",+(localStorage.getItem("tamakiBest")||0)],["GAMES",+(localStorage.getItem("tamakiGames")||0)],["SLIMES SLAIN",+(localStorage.getItem("tamakiKills")||0)],["GUN KILLS",n],["ACHIEVEMENTS",Fr.filter(i=>Zs[i[0]]).length+"/"+Fr.length]].map(([i,s])=>`<div><small>${i}</small><b>${s}</b></div>`).join("");let e=G("statlist");e.innerHTML="";let t=Math.max(1,...Ci.map(i=>An[i]||0));for(let i of Ci.slice().sort((s,r)=>(An[r]||0)-(An[s]||0))){let s=document.createElement("div");s.className="srowgun",s.innerHTML=(Rn[i]?`<img alt="" src="${Rn[i]}">`:"")+`<span><b>${Ue[i].name}</b><i style="width:${(An[i]||0)/t*100}%"></i></span><em>${An[i]||0}</em>`,e.appendChild(s)}}function Qh(){let n=G("armgrid");n.innerHTML="";for(let s of Ci){let r=An[s]||0,a=Object.keys(wi).filter(c=>wc(s,c)).length,o=document.createElement("button");o.className="armgun"+(s===Le.id?" on":""),o.innerHTML=(Rn[s]?`<img alt="" src="${Rn[s]}">`:'<div class="noimg"></div>')+`<b>${Ue[s].name}</b><span class="slain">\u2620 ${r} slain</span><span class="sk">${a}/${Object.keys(wi).length} skins</span>`,o.addEventListener("click",()=>{Le.id=s,Le.preview=null,Tn(),Qh()}),n.appendChild(o)}let e=Le.id,t=An[e]||0,i=Le.preview&&wi[Le.preview]?Le.preview:Or(e);aw(e,i),G("vhint").textContent=wc(e,i)?"\u25C0 drag to spin \u25B6":"\u{1F512} PREVIEW: "+wi[i].name+" \xB7 drag to spin",G("vname").innerHTML=`${Ue[e].name} <small>\u2620 ${t} slain</small>`,G("vinfo").innerHTML=`<div class="st"><span>CLASS</span><b style="color:${er[qi[e]].color}">${er[qi[e]].name}</b></div><div class="st"><span>EQUIPPED</span><b>${wi[Or(e)].name}</b></div>`,G("vskins").innerHTML=Object.keys(wi).map(s=>{let r=wi[s],a=wc(e,s),o=Or(e)===s,c=W0[s],l=Math.min(100,t/Math.max(1,c)*100),h=o?'<button class="skb eq" disabled>\u2713 EQUIPPED</button>':a?`<button class="skb" data-skeq="${s}">EQUIP</button>`:`<span class="skreq">\u{1F512} ${t}/${c}</span>`;return`<div class="skrow ${a?"":"locked"} ${i===s?"view":""}" data-skview="${s}"><i class="sw" style="background:${r.css}"></i><div class="skt"><b>${r.name}</b>${a?"<small>"+(c?"Unlocked":"Base finish")+"</small>":`<small>Slay ${c} slimes with this gun</small><div class="skbar"><i style="width:${l}%"></i></div>`}</div>${h}</div>`}).join(""),G("vskins").querySelectorAll("[data-skview]").forEach(s=>s.addEventListener("click",r=>{r.target.closest("[data-skeq]")||(Le.preview=s.dataset.skview,Tn(),Qh())})),G("vskins").querySelectorAll("[data-skeq]").forEach(s=>s.addEventListener("click",()=>{dx(e,s.dataset.skeq),Le.preview=null,cn(),Qh()}))}function aw(n,e){let t=G("viewer");if(!Le.r){Le.r=new La({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"}),Le.r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Le.r.outputColorSpace=lt,Le.r.toneMapping=Ta,Le.sc=new _r,Le.sc.add(new va(16777215,5588070,2.4));let d=new us(16777215,2.2);d.position.set(2,3,4),Le.sc.add(d),Le.cam=new It(35,1,.01,50),t.addEventListener("pointerdown",p=>{p.preventDefault(),Le.drag={x:p.clientX,y:p.clientY,id:p.pointerId},Le.vel=0;try{t.setPointerCapture(p.pointerId)}catch{}}),t.addEventListener("pointermove",p=>{if(!Le.drag||p.pointerId!==Le.drag.id)return;let x=p.clientX-Le.drag.x,S=p.clientY-Le.drag.y;Le.drag.x=p.clientX,Le.drag.y=p.clientY,Le.rotY+=x*.012,Le.rotX=Math.max(-.9,Math.min(.9,Le.rotX+S*.01)),Le.vel=x*.6});let f=()=>{Le.drag=null};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("touchmove",p=>p.preventDefault(),{passive:!1})}Le.obj&&Le.sc.remove(Le.obj);let i=Es[n];if(!i)return;let s=i.clone(!0);s.visible=!0;let r=e||Or(n);{let d=[];i.traverse(p=>{p.isMesh&&d.push(p)});let f=0;s.traverse(p=>{if(p.isMesh){let x=d[f++],S=x&&Kh.get(x)||p.material;p.material=r==="none"?S:V0(r)}})}s.position.set(0,0,0),s.rotation.set(0,0,0),s.updateMatrixWorld(!0);let a=new Dt().setFromObject(s),o=a.getCenter(new N),c=a.getSize(new N),l=new St;s.position.sub(o),l.add(s);let h=Math.max(c.x,c.y,c.z,.2);Le.cam.position.set(0,h*.15,h*1.9),Le.cam.lookAt(0,0,0),Le.sc.add(l),Le.obj=l,Le.id=n}function ow(n){if(Ep!=="armory"||!Le.r||!Le.obj)return;let e=G("viewer"),t=e.clientWidth,i=e.clientHeight;!t||!i||((e.width!==Math.round(t*Le.r.getPixelRatio())||e.height!==Math.round(i*Le.r.getPixelRatio()))&&(Le.r.setSize(t,i,!1),Le.cam.aspect=t/i,Le.cam.updateProjectionMatrix()),Le.drag||(Le.rotY+=n*(.5+Le.vel),Le.vel*=Math.exp(-n*2)),Le.obj.rotation.set(Le.rotX,Le.rotY,0),Le.r.render(Le.sc,Le.cam))}function cw(){let n=Fr.filter(e=>Zs[e[0]]).length;G("achcount").textContent=n+" / "+Fr.length+" unlocked",G("achlist").innerHTML=Fr.map(([e,t,i])=>{let s=Zs[e];return`<div class="ach ${s?"got":""}"><div class="ico">${s?"\u{1F3C6}":"\u{1F512}"}</div><div><b>${t}</b><span>${i}</span>${s?`<em>Earned ${new Date(s).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}</em>`:'<em class="no">Not earned yet</em>'}</div></div>`}).join("")}window.__viewer=Le;function Bx(){Sp();let n=G("overtitle");n&&(n.textContent="GAME OVER");let e=G("oversub");e&&e.classList.remove("hidden");let t=G("overboard");t&&t.classList.add("hidden");for(let i of zt)ce.remove(i.obj),i.shadow&&ce.remove(i.shadow);zt.length=0;for(let i of hi)ce.remove(i.mesh);hi.length=0;for(let i of fi)Nr(i);fi.length=0;for(let i of Ai)ce.remove(i.mesh);Ai.length=0,ix(),vs.visible=!1,ys.visible=!1,(v.phase==="play"||v.phase==="pause"||v.phase==="shop")&&localStorage.setItem("tamakiKills",+(localStorage.getItem("tamakiKills")||0)+v.kills),v.kills=0,di=[],rr(!1),["over","paused","shop"].forEach(i=>G(i).classList.add("hidden")),Hr(!1),Ys.visible=!1,$a.visible=!1,v.phase="ready",v.shield=0,v.shStep=-1,ui.visible=!1,te.position.set(0,0,0),te.rotation.y=0,yc=0,hu(v.char,!0),dt&&(dt.visible=!1),Fa(!1),sr("menu")}function Gr(){let n=Gn;G("pmus").textContent="MUSIC: "+(n.musicOn?"ON":"OFF"),G("psfx").textContent="SFX: "+(n.sfxOn?"ON":"OFF"),G("tmus").textContent=n.musicOn?"ON":"OFF",G("tsfx").textContent=n.sfxOn?"ON":"OFF",G("volmusic").value=Math.round(n.music*100),G("volsfx").value=Math.round(n.sfx*100)}G("enterbtn").addEventListener("click",n=>{n.stopPropagation(),Ws(),Tn(),sr("menu")});G("title").addEventListener("click",()=>{Ws(),Tn(),sr("menu")});document.querySelectorAll("[data-go]").forEach(n=>n.addEventListener("click",()=>{Ws(),Tn(),sr(n.dataset.go)}));document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>{v.mode=n.dataset.mode,v.spectate=!1,kx()}));G("specstart").addEventListener("click",()=>{Ws(),Tn(),v.mode="arena",v.spectate=!0,Dc()});G("specprev").addEventListener("pointerdown",n=>{n.preventDefault(),Ic(-1)});G("specnext").addEventListener("pointerdown",n=>{n.preventDefault(),Ic(1)});window.addEventListener("pointerdown",n=>{v.spectate&&v.phase==="play"&&(n.target&&n.target.closest&&n.target.closest("#pause, #specbar, #specprev, #specnext, .screen, .menuscreen")||(Sc={x:n.clientX,y:n.clientY,id:n.pointerId}))});window.addEventListener("pointerup",n=>{if(!Sc||n.pointerId!==Sc.id)return;let e=n.clientX-Sc.x;Sc=null,Math.abs(e)>50&&Ic(e<0?1:-1)});G("pname").addEventListener("input",()=>{Ht.name=G("pname").value.slice(0,16),Rc()});G("pname").addEventListener("change",()=>{Ht.name=Ax(G("pname").value),Rc(),G("pname").value=Ht.name,Ja()});document.querySelectorAll("[data-back]").forEach(n=>n.addEventListener("click",()=>{Tn(),sr(n.dataset.back)}));G("overmenu").addEventListener("click",Bx);G("pmenu").addEventListener("click",Bx);G("pmus").addEventListener("click",()=>{Ua("musicOn"),Gr()});G("psfx").addEventListener("click",()=>{Ua("sfxOn"),Gr()});G("tmus").addEventListener("click",()=>{Ua("musicOn"),Gr()});G("tsfx").addEventListener("click",()=>{Ua("sfxOn"),Gr(),Tn()});G("volmusic").addEventListener("input",n=>Oh("music",n.target.value/100));G("volsfx").addEventListener("input",n=>Oh("sfx",n.target.value/100));G("volsfx").addEventListener("change",()=>Oa("pistol"));["startbtn","restart","prest"].forEach(n=>G(n).addEventListener("pointerdown",()=>Ws()));(function(){let e=G("fx"),t=["\u{1F496}","\u2728","\u{1F49B}","\u{1F49A}","\u2665","\u2726","\u2605","\u{1F497}","\u2665","\u2726"],i=["#ff6fb5","#fff27a","#5dff9b","#ffffff"];for(let s=0;s<26;s++){let r=document.createElement("span");r.textContent=t[s%t.length],r.style.left=Math.random()*100+"%",r.style.fontSize=14+Math.random()*22+"px",r.style.color=i[s%i.length];let a=6+Math.random()*7;r.style.animationDuration=a+"s",r.style.animationDelay=-Math.random()*a+"s",e.appendChild(r)}})();Mf("audio/");Gr();Jt.has("autostart")?sr(null):sr("title");var st={open:!1,sel:-1,origin:null,pid:null,timer:null,down:null},lw=[-90,0,90,180];function zx(){let n=G("wring");n.querySelectorAll(".wslot").forEach(i=>i.remove());let e=n.clientWidth*.36,t=n.clientWidth/2;for(let i=0;i<Ts;i++){let s=v.slots[i],r=document.createElement("div");r.className="wslot"+(s?"":" empty")+(s===v.equipped?" cur":"")+(i===st.sel?" sel":""),r.dataset.slot=i;let a=lw[i]*Math.PI/180;if(r.style.left=t+Math.cos(a)*e+"px",r.style.top=t+Math.sin(a)*e+"px",s){let o=v.ammo[s],c=o.reserve===1/0?"\u221E":o.reserve;r.innerHTML=(Rn[s]?`<img alt="" src="${Rn[s]}">`:"")+`<b>${Ue[s].name}</b><span>${o.mag} / ${c}</span>`}else r.innerHTML="<b>EMPTY</b><span>\u2014</span>";r.addEventListener("pointerup",o=>{v.slots[i]&&(o.stopPropagation(),st.sel=i,rr(!0))}),n.appendChild(r)}G("wcenter").textContent=v.slots[st.sel]?Ue[v.slots[st.sel]].name:"WEAPONS"}function Tp(n){v.phase!=="play"||st.open||(st.open=!0,st.origin=n,st.sel=v.slots.indexOf(v.equipped),G("wheel").classList.remove("hidden"),zx())}function Hx(n,e){if(!st.open)return;let t=-1,i=document.elementFromPoint(n,e),s=i&&i.closest&&i.closest(".wslot");if(s)t=+s.dataset.slot;else{let r=st.origin||{x:innerWidth/2,y:innerHeight/2},a=n-r.x,o=e-r.y;Math.hypot(a,o)>24&&(t=((Math.round(Math.atan2(o,a)*180/Math.PI/90)+1)%4+4)%4)}t>=0&&v.slots[t]&&t!==st.sel&&(st.sel=t,Tn(),zx())}function rr(n){if(!st.open)return;st.open=!1,G("wheel").classList.add("hidden");let e=v.slots[st.sel];n&&e&&e!==v.equipped&&(tr(e),ka(!1))}var Lc=G("swap");Lc.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation();try{Lc.setPointerCapture(n.pointerId)}catch{}st.down={id:n.pointerId,x:n.clientX,y:n.clientY},clearTimeout(st.timer),st.timer=setTimeout(()=>{st.down&&Tp({x:st.down.x,y:st.down.y})},300)});Lc.addEventListener("pointermove",n=>{st.down&&n.pointerId===st.down.id&&Hx(n.clientX,n.clientY)});var Gx=n=>{!st.down||n.pointerId!==st.down.id||(clearTimeout(st.timer),st.down=null,st.open?rr(!0):n.type==="pointerup"&&_p())};Lc.addEventListener("pointerup",Gx);Lc.addEventListener("pointercancel",Gx);window.addEventListener("mousemove",n=>{st.open&&!st.down&&Hx(n.clientX,n.clientY)});G("wheel").addEventListener("pointerup",n=>{st.open&&!st.down&&n.pointerType==="mouse"&&rr(!0)});window.__wheel={open:n=>Tp(n||null),close:rr,state:st};window.__audio=Af;function wp(){let n=window.innerWidth,e=window.innerHeight;ro.setSize(n,e,!1),li.aspect=n/e,li.fov=n>e?42:60,li.updateProjectionMatrix()}window.addEventListener("resize",wp);window.addEventListener("orientationchange",()=>setTimeout(wp,200));wp();var L0=performance.now();function Vx(n){let e=Math.min(.05,(n-L0)/1e3);L0=n,st.open&&v.phase==="play"&&(e*=.12),te&&MT(e),Ep==="armory"&&ow(e),ro.render(ce,li),requestAnimationFrame(Vx)}requestAnimationFrame(Vx);PE().catch(n=>{console.error(n),G("loading").textContent="Failed to load: "+n.message})});export default hw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
