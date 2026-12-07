var ub=Object.defineProperty;var Ls=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var db=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},fb=(n,e)=>{for(var t in e)ub(n,t,{get:e[t],enumerable:!0})};function pb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vg(){let n=xa("canvas");return n.style.display="block",n}function Lo(...n){let e="THREE."+n.shift();ba?ba("log",e,...n):console.log(e,...n)}function yg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=yg(n);let e="THREE."+n.shift();if(ba)ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=yg(n);let e="THREE."+n.shift();if(ba)ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function br(...n){let e=n.join(" ");e in Zp||(Zp[e]=!0,Pe(...n))}function Mg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Oi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Id(n,e){return(n%e+e)%e}function gb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xb(n,e,t){return n!==e?(t-n)/(e-n):0}function Co(n,e,t){return(1-t)*n+t*e}function bb(n,e,t,i){return Co(n,e,1-Math.exp(-t*i))}function _b(n,e=1){return e-Math.abs(Id(n,e*2)-e)}function vb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Mb(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sb(n,e){return n+Math.random()*(e-n)}function Eb(n){return n*(.5-Math.random())}function Tb(n){n!==void 0&&(Qp=n);let e=Qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wb(n){return n*da}function Ab(n){return n*yr}function Rb(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pb(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*x,c*p,o*l);break;case"YXY":n.set(c*p,o*u,c*x,o*l);break;case"ZYZ":n.set(c*x,c*p,o*u,o*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(n,e){if(e.constructor===Float32Array)return n;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nd(n,e){if(e.constructor===Float32Array)return n;let t=Fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function Ib(){let n={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=fa(s.r),s.g=fa(s.g),s.b=fa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sn]:{primaries:e,whitePoint:i,transfer:Io,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),n}function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}function Iu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Bu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),u=i.dot(fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function um(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Oi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function jb(n,e,t,i,s,r,a,o){let c;if(e.side===wn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===si,o),c===null)return null;cl.copy(o),cl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cl);return l<t.near||l>t.far?null:{distance:l,point:cl.clone(),object:n}}function ll(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,sl),n.getVertexPosition(c,rl),n.getVertexPosition(l,al);let u=jb(n,e,t,i,sl,rl,al,pm);if(u){let d=new D;is.getBarycoord(pm,sl,rl,al,d),s&&(u.uv=is.getInterpolatedAttribute(s,o,c,l,d,new ze)),r&&(u.uv1=is.getInterpolatedAttribute(r,o,c,l,d,new ze)),a&&(u.normal=is.getInterpolatedAttribute(a,o,c,l,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};is.getNormal(sl,rl,al,f.normal),u.face=f,u.barycoord=d}return u}function pl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Fl.fromBufferAttribute(o,s),Ul.fromBufferAttribute(o,r),t.distanceSqToSegment(Fl,Ul,ju,Em)>i)return;ju.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ju);if(!(l<e.near||l>e.far))return{distance:l,point:Em.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function Rm(n,e,t,i,s,r,a){let o=Qu.distanceSqToPoint(n);if(o<t){let c=new D;Qu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Cm(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let s in i)e[s]=i[s]}return e}function Cm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}function ks(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ro(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function t_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Pm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function n_(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}function wg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function i_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function s_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=wg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=i_(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Im(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function r_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Hs;case"color":return Jo;case"quaternion":return fs;case"bool":case"boolean":return us;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function a_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r_(n.type);if(n.times===void 0){let i=[],s=[];n_(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ro(n.settings)&&(t.settings={inTangents:ks(n.settings.inTangents,Float32Array),outTangents:ks(n.settings.outTangents,Float32Array)}),t}function Dm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Bm(n,e){return n.distance-e.distance}function rd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)rd(r[a],e,t,!0)}}function kd(n,e,t,i){let s=g_(i);switch(t){case Sd:return n*e;case eh:return n*e/s.components*s.byteLength;case th:return n*e/s.components*s.byteLength;case Vs:return n*e*2/s.components*s.byteLength;case nh:return n*e*2/s.components*s.byteLength;case Ed:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case ih:return n*e*4/s.components*s.byteLength;case ac:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(n,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case ch:case lh:case uh:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hh:case hc:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rh:case Ch:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uc:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g_(n){switch(n){case Un:case _d:return{byteLength:1,components:1};case ka:case vd:case Ti:return{byteLength:2,components:1};case Zl:case Ql:return{byteLength:2,components:4};case Ei:case $l:case qn:return{byteLength:4,components:1};case yd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var zm,od,Hm,sc,Gm,La,si,wn,tn,Pr,Da,xs,cd,ld,Vm,Ir,Wm,qm,Xm,jm,Km,Ym,Jm,$m,hd,ud,Zm,Qm,eg,tg,ng,ig,sg,rg,ag,El,Tl,wl,pa,Al,Rl,Cl,Pl,rc,og,cg,Ui,dd,fd,pd,Na,md,gd,xd,$u,lg,bd,Lr,Fa,Ua,Yl,Gn,ti,ma,Dt,Jl,Dr,Xt,Oa,ri,Un,_d,vd,ka,$l,Ei,qn,Ti,Zl,Ql,Nr,yd,Md,Sd,Ed,ai,rs,bs,eh,th,Vs,nh,ih,ac,oc,cc,lc,sh,rh,ah,oh,ch,lh,hh,uh,dh,hc,fh,ph,mh,gh,xh,bh,_h,vh,yh,Mh,Sh,Eh,Th,wh,Ah,Rh,Ch,Ph,Ih,Lh,uc,Dh,dc,fc,hg,_r,vr,Ml,Zu,gr,xr,Po,Nh,ug,Td,pc,Ba,dg,za,fg,_s,lt,Sn,Io,ht,Sl,pg,mg,gg,xg,wd,bg,_g,Ad,Rd,Cd,Pd,ni,ga,Zp,ba,Sg,Si,mn,Qp,da,yr,Uh,ze,Bt,D,wu,em,Ve,Au,tm,nm,Je,Zr,Il,Lb,_a,Db,Cu,jt,pt,Ll,Vn,Do,Dl,Ge,Qr,_i,Nb,Fb,Ds,Kc,zn,im,sm,En,va,Ub,rm,ea,$i,Yc,vo,Ob,kb,am,om,cm,lm,Bb,ta,Pu,Et,yt,zb,ya,Eg,Ns,Jc,Te,gn,No,Mr,vi,Zi,Lu,Qi,na,ia,hm,Du,Nu,Fu,Uu,Ou,ku,is,Nt,es,yi,$c,sa,ra,aa,Fs,Us,dr,yo,Zc,Qc,fr,kt,el,Hb,on,Fo,Uo,st,Gb,Mo,zu,Dn,Vb,ei,Hu,oa,Hn,So,en,Rt,Ma,Mn,Sa,Gu,Wb,qb,Mi,Xb,xn,ts,Vu,tl,nl,Bs,He,dm,pr,il,fm,sl,rl,al,Wu,ol,pm,cl,Se,Eo,mm,gm,Kb,xm,hl,qu,bm,Xu,Oo,Ea,Ta,_m,Yb,ko,as,ca,vm,ul,ym,Jb,To,wo,Sr,mr,$b,dl,zs,Mm,Nl,os,Fl,Ul,Sm,Ao,fl,ju,Em,cs,Tm,wm,Er,Bo,wa,Am,Qu,ml,gl,zo,Ho,Wn,ls,Go,Vo,zt,Wo,Tr,wr,qo,Ol,xl,bl,Ku,_l,Xo,jo,bn,ii,Nn,Tg,Qb,e_,Di,kl,hs,Tn,Ko,Ct,Bl,zl,Ni,Hl,Yo,Gl,Vl,Fn,us,Jo,ds,Wl,fs,ps,Hs,Ar,Li,Aa,Ag,Fi,ns,ed,Ra,la,ql,$o,Gs,Ca,Yu,Nm,Fm,Pa,vl,yl,Ii,Zo,Os,Um,Om,Lt,td,Qo,nd,Rr,Cr,id,ms,ec,gs,Ju,tc,ha,ua,Ia,Xl,jl,Ud,o_,Od,c_,l_,h_,u_,d_,f_,p_,sd,mt,Kl,m_,nc,km,ic,ad,Bd=Ls(()=>{zm=0,od=1,Hm=2,sc=1,Gm=2,La=3,si=0,wn=1,tn=2,Pr=0,Da=1,xs=2,cd=3,ld=4,Vm=5,Ir=100,Wm=101,qm=102,Xm=103,jm=104,Km=200,Ym=201,Jm=202,$m=203,hd=204,ud=205,Zm=206,Qm=207,eg=208,tg=209,ng=210,ig=211,sg=212,rg=213,ag=214,El=0,Tl=1,wl=2,pa=3,Al=4,Rl=5,Cl=6,Pl=7,rc=0,og=1,cg=2,Ui=0,dd=1,fd=2,pd=3,Na=4,md=5,gd=6,xd=7,$u="attached",lg="detached",bd=300,Lr=301,Fa=302,Ua=303,Yl=304,Gn=1e3,ti=1001,ma=1002,Dt=1003,Jl=1004,Dr=1005,Xt=1006,Oa=1007,ri=1008,Un=1009,_d=1010,vd=1011,ka=1012,$l=1013,Ei=1014,qn=1015,Ti=1016,Zl=1017,Ql=1018,Nr=1020,yd=35902,Md=35899,Sd=1021,Ed=1022,ai=1023,rs=1026,bs=1027,eh=1028,th=1029,Vs=1030,nh=1031,ih=1033,ac=33776,oc=33777,cc=33778,lc=33779,sh=35840,rh=35841,ah=35842,oh=35843,ch=36196,lh=37492,hh=37496,uh=37488,dh=37489,hc=37490,fh=37491,ph=37808,mh=37809,gh=37810,xh=37811,bh=37812,_h=37813,vh=37814,yh=37815,Mh=37816,Sh=37817,Eh=37818,Th=37819,wh=37820,Ah=37821,Rh=36492,Ch=36494,Ph=36495,Ih=36283,Lh=36284,uc=36285,Dh=36286,dc=2200,fc=2201,hg=2202,_r=2300,vr=2301,Ml=2302,Zu=2303,gr=2400,xr=2401,Po=2402,Nh=2500,ug=2501,Td=0,pc=1,Ba=2,dg=3200,za=0,fg=1,_s="",lt="srgb",Sn="srgb-linear",Io="linear",ht="srgb",Sl=7680,pg=519,mg=512,gg=513,xg=514,wd=515,bg=516,_g=517,Ad=518,Rd=519,Cd=35044,Pd="300 es",ni=2e3,ga=2001;Zp={},ba=null;Sg={[El]:El,[wl]:Cl,[Al]:Al,[pa]:Rl,[Tl]:Tl,[Cl]:wl,[Pl]:Pl,[Rl]:pa},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,da=Math.PI/180,yr=180/Math.PI;Uh={DEG2RAD:da,RAD2DEG:yr,generateUUID:Oi,clamp:Qe,euclideanModulo:Id,mapLinear:gb,inverseLerp:xb,lerp:Co,damp:bb,pingpong:_b,smoothstep:vb,smootherstep:yb,randInt:Mb,randFloat:Sb,randFloatSpread:Eb,seededRandom:Tb,degToRad:wb,radToDeg:Ab,isPowerOfTwo:Rb,ceilPowerOfTwo:Cb,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Pb,normalize:Nd,denormalize:Dd},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(d!==S||c!==f||l!==p||u!==x){let g=c*f+l*p+u*x+d*S;g<0&&(f=-f,p=-p,x=-x,S=-S,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);m=Math.sin(m*M)/_,o=Math.sin(o*M)/_,c=c*m+f*o,l=l*m+p*o,u=u*m+x*o,d=d*m+S*o}else{c=c*m+f*o,l=l*m+p*o,u=u*m+x*o,d=d*m+S*o;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*d+c*p-l*f,e[t+1]=c*x+u*f+l*d-o*p,e[t+2]=l*x+u*p+o*f-c*d,e[t+3]=u*x-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d-f*p*x;break;case"YXZ":this._x=f*u*d+l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d+f*p*x;break;case"ZXY":this._x=f*u*d-l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d-f*p*x;break;case"ZYX":this._x=f*u*d-l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d+f*p*x;break;case"YZX":this._x=f*u*d+l*p*x,this._y=l*p*d+f*u*x,this._z=l*u*x-f*p*d,this._w=l*u*d-f*p*x;break;case"XZY":this._x=f*u*d-l*p*x,this._y=l*p*d-f*u*x,this._z=l*u*x+f*p*d,this._w=l*u*d+f*p*x;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wu.copy(this).projectOnVector(e),this.sub(wu)}reflect(e){return this.sub(wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new D,em=new Bt,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],p=i[5],x=i[8],S=s[0],g=s[3],m=s[6],M=s[1],_=s[4],h=s[7],y=s[2],T=s[5],v=s[8];return r[0]=a*S+o*M+c*y,r[3]=a*g+o*_+c*T,r[6]=a*m+o*h+c*v,r[1]=l*S+u*M+d*y,r[4]=l*g+u*_+d*T,r[7]=l*m+u*h+d*v,r[2]=f*S+p*M+x*y,r[5]=f*g+p*_+x*T,r[8]=f*m+p*h+x*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*r,p=l*r-a*c,x=t*d+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=d*S,e[1]=(s*l-u*i)*S,e[2]=(o*i-s*a)*S,e[3]=f*S,e[4]=(u*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*c-l*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Au.makeScale(e,t)),this}rotate(e){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Au.makeRotation(-e)),this}translate(e,t){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Au=new Ve,tm=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je=Ib();Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zr===void 0&&(Zr=xa("canvas")),Zr.width=e.width,Zr.height=e.height;let s=Zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ss(t[i]/255)*255):t[i]=ss(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lb=0,_a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ru(s[a].image)):r.push(Ru(s[a]))}else r=Ru(s);i.url=r}return t||(e.images[this.uuid]=i),i}};Db=0,Cu=new D,jt=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ti,s=ti,r=Xt,a=ri,o=ai,c=Un,l=n.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Oi(),this.name="",this.source=new _a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cu).x}get height(){return this.source.getSize(Cu).y}get depth(){return this.source.getSize(Cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=bd;jt.DEFAULT_ANISOTROPY=1;pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],x=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+S)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,h=(p+1)/2,y=(m+1)/2,T=(u+f)/4,v=(d+S)/4,E=(x+g)/4;return _>h&&_>y?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=v/i):h>y?h<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(h),i=T/s,r=E/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=v/r,s=E/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(d-S)*(d-S)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(d-S)/M,this.z=(f-u)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _a(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Do=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Dl=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ge=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,d,f,p,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,d,f,p,x,S,g)}set(e,t,i,s,r,a,o,c,l,u,d,f,p,x,S,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=x,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*d,x=o*u,S=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+x*l,t[5]=f-S*l,t[9]=-o*c,t[2]=S-f*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*d,x=l*u,S=l*d;t[0]=f+S*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=S+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*d,x=l*u,S=l*d;t[0]=f-S*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=S-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*d,x=o*u,S=o*d;t[0]=c*u,t[4]=x*l-p,t[8]=f*l+S,t[1]=c*d,t[5]=S*l+f,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*u,t[4]=S-f*d,t[8]=x*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+x,t[10]=f-S*d}else if(e.order==="XZY"){let f=a*c,p=a*l,x=o*c,S=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+S,t[5]=a*u,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*u,t[10]=S*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nb,e,Fb)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ds.crossVectors(i,zn),Ds.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ds.crossVectors(i,zn)),Ds.normalize(),Kc.crossVectors(zn,Ds),s[0]=Ds.x,s[4]=Kc.x,s[8]=zn.x,s[1]=Ds.y,s[5]=Kc.y,s[9]=zn.y,s[2]=Ds.z,s[6]=Kc.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],p=i[13],x=i[2],S=i[6],g=i[10],m=i[14],M=i[3],_=i[7],h=i[11],y=i[15],T=s[0],v=s[4],E=s[8],L=s[12],R=s[1],P=s[5],O=s[9],F=s[13],I=s[2],k=s[6],H=s[10],z=s[14],Q=s[3],X=s[7],$=s[11],ie=s[15];return r[0]=a*T+o*R+c*I+l*Q,r[4]=a*v+o*P+c*k+l*X,r[8]=a*E+o*O+c*H+l*$,r[12]=a*L+o*F+c*z+l*ie,r[1]=u*T+d*R+f*I+p*Q,r[5]=u*v+d*P+f*k+p*X,r[9]=u*E+d*O+f*H+p*$,r[13]=u*L+d*F+f*z+p*ie,r[2]=x*T+S*R+g*I+m*Q,r[6]=x*v+S*P+g*k+m*X,r[10]=x*E+S*O+g*H+m*$,r[14]=x*L+S*F+g*z+m*ie,r[3]=M*T+_*R+h*I+y*Q,r[7]=M*v+_*P+h*k+y*X,r[11]=M*E+_*O+h*H+y*$,r[15]=M*L+_*F+h*z+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],x=e[3],S=e[7],g=e[11],m=e[15],M=c*p-l*f,_=o*p-l*d,h=o*f-c*d,y=a*p-l*u,T=a*f-c*u,v=a*d-o*u;return t*(S*M-g*_+m*h)-i*(x*M-g*y+m*T)+s*(x*_-S*y+m*v)-r*(x*h-S*T+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],x=e[12],S=e[13],g=e[14],m=e[15],M=t*o-i*a,_=t*c-s*a,h=t*l-r*a,y=i*c-s*o,T=i*l-r*o,v=s*l-r*c,E=u*S-d*x,L=u*g-f*x,R=u*m-p*x,P=d*g-f*S,O=d*m-p*S,F=f*m-p*g,I=M*F-_*O+h*P+y*R-T*L+v*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(o*F-c*O+l*P)*k,e[1]=(s*O-i*F-r*P)*k,e[2]=(S*v-g*T+m*y)*k,e[3]=(f*T-d*v-p*y)*k,e[4]=(c*R-a*F-l*L)*k,e[5]=(t*F-s*R+r*L)*k,e[6]=(g*h-x*v-m*_)*k,e[7]=(u*v-f*h+p*_)*k,e[8]=(a*O-o*R+l*E)*k,e[9]=(i*R-t*O-r*E)*k,e[10]=(x*T-S*h+m*M)*k,e[11]=(d*h-u*T-p*M)*k,e[12]=(o*L-a*P-c*E)*k,e[13]=(t*P-i*L+s*E)*k,e[14]=(S*_-x*y-g*M)*k,e[15]=(u*y-d*_+f*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,f=r*l,p=r*u,x=r*d,S=a*u,g=a*d,m=o*d,M=c*l,_=c*u,h=c*d,y=i.x,T=i.y,v=i.z;return s[0]=(1-(S+m))*y,s[1]=(p+h)*y,s[2]=(x-_)*y,s[3]=0,s[4]=(p-h)*T,s[5]=(1-(f+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(x+_)*v,s[9]=(g-M)*v,s[10]=(1-(f+S))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Qr.set(s[0],s[1],s[2]).length(),o=Qr.set(s[4],s[5],s[6]).length(),c=Qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let l=1/a,u=1/o,d=1/c;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,t.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ni,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===ni)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ga)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ni,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===ni)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===ga)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Qr=new D,_i=new Ge,Nb=new D(0,0,0),Fb=new D(1,1,1),Ds=new D,Kc=new D,zn=new D,im=new Ge,sm=new Bt,En=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(im,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ub=0,rm=new D,ea=new Bt,$i=new Ge,Yc=new D,vo=new D,Ob=new D,kb=new Bt,am=new D(1,0,0),om=new D(0,1,0),cm=new D(0,0,1),lm={type:"added"},Bb={type:"removed"},ta={type:"childadded",child:null},Pu={type:"childremoved",child:null},Et=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new En,i=new Bt,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ve}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(cm,e)}translateOnAxis(e,t){return rm.copy(e).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yc.copy(e):Yc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(vo,Yc,this.up):$i.lookAt(Yc,vo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),ea.setFromRotationMatrix($i),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lm),ta.child=e,this.dispatchEvent(ta),ta.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bb),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lm),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,Ob),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,kb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},zb={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,i),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Jc={h:0,s:0,l:0};Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Id(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Iu(a,r,e+1/3),this.g=Iu(a,r,e),this.b=Iu(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=lt){function i(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let i=Eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=fa(e.r),this.g=fa(e.g),this.b=fa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Je.workingToColorSpace(gn.copy(this),e),Math.round(Qe(gn.r*255,0,255))*65536+Math.round(Qe(gn.g*255,0,255))*256+Math.round(Qe(gn.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=lt){Je.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Jc);let i=Co(Ns.h,Jc.h,t),s=Co(Ns.s,Jc.s,t),r=Co(Ns.l,Jc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Te;Te.NAMES=Eg;No=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new D,Zi=new D,Lu=new D,Qi=new D,na=new D,ia=new D,hm=new D,Du=new D,Nu=new D,Fu=new D,Uu=new pt,Ou=new pt,ku=new pt,is=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vi.subVectors(s,t),Zi.subVectors(i,t),Lu.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Zi),c=vi.dot(Lu),l=Zi.dot(Zi),u=Zi.dot(Lu),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(a,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Uu.setScalar(0),Ou.setScalar(0),ku.setScalar(0),Uu.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,i),ku.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uu,r.x),a.addScaledVector(Ou,r.y),a.addScaledVector(ku,r.z),a}static isFrontFacing(e,t,i,s){return vi.subVectors(i,t),Zi.subVectors(e,t),vi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,i),ia.subVectors(r,i),Du.subVectors(e,i);let c=na.dot(Du),l=ia.dot(Du);if(c<=0&&l<=0)return t.copy(i);Nu.subVectors(e,s);let u=na.dot(Nu),d=ia.dot(Nu);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(na,a);Fu.subVectors(e,r);let p=na.dot(Fu),x=ia.dot(Fu);if(x>=0&&p<=x)return t.copy(r);let S=p*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(ia,o);let g=u*x-p*d;if(g<=0&&d-u>=0&&p-x>=0)return hm.subVectors(r,s),o=(d-u)/(d-u+(p-x)),t.copy(s).addScaledVector(hm,o);let m=1/(g+S+f);return a=S*m,o=f*m,t.copy(i).addScaledVector(na,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Zc.subVectors(this.max,yo),sa.subVectors(e.a,yo),ra.subVectors(e.b,yo),aa.subVectors(e.c,yo),Fs.subVectors(ra,sa),Us.subVectors(aa,ra),dr.subVectors(sa,aa);let t=[0,-Fs.z,Fs.y,0,-Us.z,Us.y,0,-dr.z,dr.y,Fs.z,0,-Fs.x,Us.z,0,-Us.x,dr.z,0,-dr.x,-Fs.y,Fs.x,0,-Us.y,Us.x,0,-dr.y,dr.x,0];return!Bu(t,sa,ra,aa,Zc)||(t=[1,0,0,0,1,0,0,0,1],!Bu(t,sa,ra,aa,Zc))?!1:(Qc.crossVectors(Fs,Us),t=[Qc.x,Qc.y,Qc.z],Bu(t,sa,ra,aa,Zc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,$c=new Nt,sa=new D,ra=new D,aa=new D,Fs=new D,Us=new D,dr=new D,yo=new D,Zc=new D,Qc=new D,fr=new D;kt=new D,el=new ze,Hb=0,on=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.array)}},Fo=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Uo=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}},st=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gb=new Nt,Mo=new D,zu=new D,Dn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(zu)),this.expandByPoint(Mo.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vb=0,ei=new Ge,Hu=new Et,oa=new D,Hn=new Nt,So=new Nt,en=new D,Rt=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pb(e)?Uo:Fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Hu.lookAt(e),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Hn.min,So.min),Hn.expandByPoint(en),en.addVectors(Hn.max,So.max),Hn.expandByPoint(en)):(Hn.expandByPoint(So.min),Hn.expandByPoint(So.max))}Hn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)en.fromBufferAttribute(o,l),c&&(oa.fromBufferAttribute(e,l),en.add(oa)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new D,c[L]=new D;let u=new D,d=new D,f=new D,p=new ze,x=new ze,S=new ze,g=new D,m=new D;function M(L,R,P){l[L]=l[R]=l[P]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,R),S.fromBufferAttribute(r,P),d.sub(u),f.sub(u),x.sub(p),S.sub(p);let O=1/(x.x*S.y-S.x*x.y);isFinite(O)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar(O),m.copy(f).multiplyScalar(x.x).addScaledVector(d,-S.x).multiplyScalar(O),o[L].add(g),o[R].add(g),o[P].add(g),c[L].add(m),c[R].add(m),c[P].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,R=_.length;L<R;++L){let P=_[L],O=P.start,F=P.count;for(let I=O,k=O+F;I<k;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let h=new D,y=new D,T=new D,v=new D;function E(L){T.fromBufferAttribute(s,L),v.copy(T);let R=o[L];h.copy(R),h.sub(T.multiplyScalar(T.dot(R))).normalize(),y.crossVectors(v,R);let O=y.dot(c[L])<0?-1:1;a.setXYZW(L,h.x,h.y,h.z,O)}for(let L=0,R=i.count;L<R;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),p=0,x=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*u;for(let m=0;m<u;m++)f[x++]=l[p++]}return new on(f,u,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cd,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Mn=new D,Sa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Fh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nd(e,this.data.array)}},Gu=new D,Wb=new D,qb=new Ve,Mi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gu.subVectors(i,t).cross(Wb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qb.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xb=0,xn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Da,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=ud,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ts=new D,Vu=new D,tl=new D,nl=new D,Bs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vu.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(Vu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tl),o=nl.dot(this.direction),c=-nl.dot(tl),l=nl.lengthSq(),u=Math.abs(1-a*a),d,f,p,x;if(u>0)if(d=a*c-o,f=a*o-c,x=r*u,d>=0)if(f>=-x)if(f<=x){let S=1/u;d*=S,f*=S,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vu).addScaledVector(tl,f),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,S=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,_=i.z-a.z,h=Math.abs(c),y=Math.abs(l),T=Math.abs(u),v,E,L,R,P,O,F,I,k,H,z,Q;if(h>=y&&h>=T?(L=c,O=d,k=x,Q=m,c>=0?(v=l,E=u,R=f,P=p,F=S,I=g,H=M,z=_):(v=u,E=l,R=p,P=f,F=g,I=S,H=_,z=M)):y>=T?(L=l,O=f,k=S,Q=M,l>=0?(v=u,E=c,R=p,P=d,F=g,I=x,H=_,z=m):(v=c,E=u,R=d,P=p,F=x,I=g,H=m,z=_)):(L=u,O=p,k=g,Q=_,u>=0?(v=c,E=l,R=d,P=f,F=x,I=S,H=m,z=M):(v=l,E=c,R=f,P=d,F=S,I=x,H=M,z=m)),L===0)return null;let X=v/L,$=E/L,ie=1/L,ye=R-X*O,De=P-$*O,Y=F-X*k,oe=I-$*k,be=H-X*Q,Re=z-$*Q,ge=be*oe-Re*Y,ke=ye*Re-De*be,Tt=Y*De-oe*ye;if(s){if(ge<0||ke<0||Tt<0)return null}else if((ge<0||ke<0||Tt<0)&&(ge>0||ke>0||Tt>0))return null;let Fe=ge+ke+Tt;if(Fe===0)return null;let ot=ie*(ge*O+ke*k+Tt*Q);return(Fe>0?ot<0:ot>0)?null:this.at(ot/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dm=new Ge,pr=new Bs,il=new Dn,fm=new D,sl=new D,rl=new D,al=new D,Wu=new D,ol=new D,pm=new D,cl=new D,Se=class extends Et{constructor(e=new Rt,t=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Wu.fromBufferAttribute(d,e),a?ol.addScaledVector(Wu,u):ol.addScaledVector(Wu.sub(t),u))}t.add(ol)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(il.containsPoint(pr.origin)===!1&&(pr.intersectSphere(il,fm)===null||pr.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(dm.copy(r).invert(),pr.copy(e.ray).applyMatrix4(dm),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let g=f[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let h=M,y=_;h<y;h+=3){let T=o.getX(h),v=o.getX(h+1),E=o.getX(h+2);s=ll(this,m,e,i,l,u,d,T,v,E),s&&(s.faceIndex=Math.floor(h/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=x,m=S;g<m;g+=3){let M=o.getX(g),_=o.getX(g+1),h=o.getX(g+2);s=ll(this,a,e,i,l,u,d,M,_,h),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let g=f[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let h=M,y=_;h<y;h+=3){let T=h,v=h+1,E=h+2;s=ll(this,m,e,i,l,u,d,T,v,E),s&&(s.faceIndex=Math.floor(h/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=x,m=S;g<m;g+=3){let M=g,_=g+1,h=g+2;s=ll(this,a,e,i,l,u,d,M,_,h),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Eo=new pt,mm=new pt,gm=new pt,Kb=new pt,xm=new Ge,hl=new D,qu=new Dn,bm=new Ge,Xu=new Bs,Oo=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$u,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingBox.expandByPoint(hl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hl),this.boundingSphere.expandByPoint(hl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qu.copy(this.boundingSphere),qu.applyMatrix4(s),e.ray.intersectsSphere(qu)!==!1&&(bm.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(bm),!(this.boundingBox!==null&&Xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;mm.fromBufferAttribute(s.attributes.skinIndex,e),gm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Eo.copy(t),t.set(0,0,0,0)):(Eo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Eo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gm.getComponent(r);if(a!==0){let o=mm.getComponent(r);xm.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Kb.copy(Eo).applyMatrix4(xm),a)}}return t.isVector4&&(t.w=Eo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ta=class extends jt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Dt,u=Dt,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_m=new Ge,Yb=new Ge,ko=class n{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ge;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Yb;_m.multiplyMatrices(o,t[r]),_m.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ta(t,e,e,ai,qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},as=class extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ca=new Ge,vm=new Ge,ul=[],ym=new Nt,Jb=new Ge,To=new Se,wo=new Dn,Sr=class extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),ym.copy(e.boundingBox).applyMatrix4(ca),this.boundingBox.union(ym)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ca),wo.copy(e.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ca),vm.multiplyMatrices(i,ca),To.matrixWorld=vm,To.raycast(e,ul);for(let a=0,o=ul.length;a<o;a++){let c=ul[a];c.instanceId=r,c.object=this,t.push(c)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,eh,qn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new Dn,$b=new ze(.5,.5),dl=new D,zs=class{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],x=r[8],S=r[9],g=r[10],m=r[11],M=r[12],_=r[13],h=r[14],y=r[15];if(s[0].setComponents(l-a,p-u,m-x,y-M).normalize(),s[1].setComponents(l+a,p+u,m+x,y+M).normalize(),s[2].setComponents(l+o,p+d,m+S,y+_).normalize(),s[3].setComponents(l-o,p-d,m-S,y-_).normalize(),i)s[4].setComponents(c,f,g,h).normalize(),s[5].setComponents(l-c,p-f,m-g,y-h).normalize();else if(s[4].setComponents(l-c,p-f,m-g,y-h).normalize(),t===ni)s[5].setComponents(l+c,p+f,m+g,y+h).normalize();else if(t===ga)s[5].setComponents(c,f,g,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=$b.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(dl.x=s.normal.x>0?e.max.x:e.min.x,dl.y=s.normal.y>0?e.max.y:e.min.y,dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new Ge,Nl=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zs),i[s].setFromProjectionMatrix(Mm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},os=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fl=new D,Ul=new D,Sm=new Ge,Ao=new Bs,fl=new Dn,ju=new D,Em=new D,cs=class extends Et{constructor(e=new Rt,t=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Fl.fromBufferAttribute(t,s-1),Ul.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Fl.distanceTo(Ul);e.setAttribute("lineDistance",new st(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Sm.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Sm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let S=p,g=x-1;S<g;S+=l){let m=u.getX(S),M=u.getX(S+1),_=pl(this,e,Ao,c,m,M,S);_&&t.push(_)}if(this.isLineLoop){let S=u.getX(x-1),g=u.getX(p),m=pl(this,e,Ao,c,S,g,x-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=p,g=x-1;S<g;S+=l){let m=pl(this,e,Ao,c,S,S+1,S);m&&t.push(m)}if(this.isLineLoop){let S=pl(this,e,Ao,c,x-1,p,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Tm=new D,wm=new D,Er=class extends cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Tm.fromBufferAttribute(t,s),wm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tm.distanceTo(wm);e.setAttribute("lineDistance",new st(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends cs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wa=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Am=new Ge,Qu=new Bs,ml=new Dn,gl=new D,zo=class extends Et{constructor(e=new Rt,t=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;Am.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Am);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let x=f,S=p;x<S;x++){let g=l.getX(x);gl.fromBufferAttribute(d,g),Rm(gl,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,S=p;x<S;x++)gl.fromBufferAttribute(d,x),Rm(gl,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ho=class extends jt{constructor(e=[],t=Lr,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wn=class extends jt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends jt{constructor(e,t,i=Ei,s,r,a,o=Dt,c=Dt,l,u=rs,d=1){if(u!==rs&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Go=class extends ls{constructor(e,t=Ei,i=Lr,s,r,a=Dt,o=Dt,c,l=rs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vo=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function x(S,g,m,M,_,h,y,T,v,E,L){let R=h/v,P=y/E,O=h/2,F=y/2,I=T/2,k=v+1,H=E+1,z=0,Q=0,X=new D;for(let $=0;$<H;$++){let ie=$*P-F;for(let ye=0;ye<k;ye++){let De=ye*R-O;X[S]=De*M,X[g]=ie*_,X[m]=I,l.push(X.x,X.y,X.z),X[S]=0,X[g]=0,X[m]=T>0?1:-1,u.push(X.x,X.y,X.z),d.push(ye/v),d.push(1-$/E),z+=1}}for(let $=0;$<E;$++)for(let ie=0;ie<v;ie++){let ye=f+ie+k*$,De=f+ie+k*($+1),Y=f+(ie+1)+k*($+1),oe=f+(ie+1)+k*$;c.push(ye,De,oe),c.push(De,Y,oe),Q+=6}o.addGroup(p,Q,L),p+=Q,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wo=class n extends Rt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,d=Math.PI/2*e,f=t,p=2*d+f,x=i*2+r,S=s+1,g=new D,m=new D;for(let M=0;M<=x;M++){let _=0,h=0,y=0,T=0;if(M<=i){let L=M/i,R=L*Math.PI/2;h=-u-e*Math.cos(R),y=e*Math.sin(R),T=-e*Math.cos(R),_=L*d}else if(M<=i+r){let L=(M-i)/r;h=-u+L*t,y=e,T=0,_=d+L*f}else{let L=(M-i-r)/i,R=L*Math.PI/2;h=u+e*Math.sin(R),y=e*Math.cos(R),T=e*Math.sin(R),_=d+f+L*d}let v=Math.max(0,Math.min(1,_/p)),E=0;M===0?E=.5/s:M===x&&(E=-.5/s);for(let L=0;L<=s;L++){let R=L/s,P=R*Math.PI*2,O=Math.sin(P),F=Math.cos(P);m.x=-y*F,m.y=h,m.z=y*O,o.push(m.x,m.y,m.z),g.set(-y*F,T,y*O),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+E,v)}if(M>0){let L=(M-1)*S;for(let R=0;R<s;R++){let P=L+R,O=L+R+1,F=M*S+R,I=M*S+R+1;a.push(P,O,F),a.push(O,I,F)}}}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tr=class n extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new D,u=new ze;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=i+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wr=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],x=0,S=[],g=i/2,m=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(p,2));function M(){let h=new D,y=new D,T=0,v=(t-e)/i;for(let E=0;E<=r;E++){let L=[],R=E/r,P=R*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,I=F*c+o,k=Math.sin(I),H=Math.cos(I);y.x=P*k,y.y=-R*i+g,y.z=P*H,d.push(y.x,y.y,y.z),h.set(k,v,H).normalize(),f.push(h.x,h.y,h.z),p.push(F,1-R),L.push(x++)}S.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=S[L][E],P=S[L+1][E],O=S[L+1][E+1],F=S[L][E+1];(e>0||L!==0)&&(u.push(R,P,F),T+=3),(t>0||L!==r-1)&&(u.push(P,O,F),T+=3)}l.addGroup(m,T,0),m+=T}function _(h){let y=x,T=new ze,v=new D,E=0,L=h===!0?e:t,R=h===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),x++;let P=x;for(let O=0;O<=s;O++){let I=O/s*c+o,k=Math.cos(I),H=Math.sin(I);v.x=L*H,v.y=g*R,v.z=L*k,d.push(v.x,v.y,v.z),f.push(0,R,0),T.x=k*.5+.5,T.y=H*.5*R+.5,p.push(T.x,T.y),x++}for(let O=0;O<s;O++){let F=y+O,I=P+O;h===!0?u.push(I,I+1,F):u.push(I+1,I,F),E+=3}l.addGroup(m,E,h===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qo=class n extends wr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ol=class n extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new D,h=new D,y=new D;for(let T=0;T<t.length;T+=3)p(t[T+0],_),p(t[T+1],h),p(t[T+2],y),c(_,h,y,M)}function c(M,_,h,y){let T=y+1,v=[];for(let E=0;E<=T;E++){v[E]=[];let L=M.clone().lerp(h,E/T),R=_.clone().lerp(h,E/T),P=T-E;for(let O=0;O<=P;O++)O===0&&E===T?v[E][O]=L:v[E][O]=L.clone().lerp(R,O/P)}for(let E=0;E<T;E++)for(let L=0;L<2*(T-E)-1;L++){let R=Math.floor(L/2);L%2===0?(f(v[E][R+1]),f(v[E+1][R]),f(v[E][R])):(f(v[E][R+1]),f(v[E+1][R+1]),f(v[E+1][R]))}}function l(M){let _=new D;for(let h=0;h<r.length;h+=3)_.x=r[h+0],_.y=r[h+1],_.z=r[h+2],_.normalize().multiplyScalar(M),r[h+0]=_.x,r[h+1]=_.y,r[h+2]=_.z}function u(){let M=new D;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let h=g(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;a.push(h,1-y)}x(),d()}function d(){for(let M=0;M<a.length;M+=6){let _=a[M+0],h=a[M+2],y=a[M+4],T=Math.max(_,h,y),v=Math.min(_,h,y);T>.9&&v<.1&&(_<.2&&(a[M+0]+=1),h<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,_){let h=M*3;_.x=e[h+0],_.y=e[h+1],_.z=e[h+2]}function x(){let M=new D,_=new D,h=new D,y=new D,T=new ze,v=new ze,E=new ze;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),h.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),y.copy(M).add(_).add(h).divideScalar(3);let P=g(y);S(T,R+0,M,P),S(v,R+2,_,P),S(E,R+4,h,P)}}function S(M,_,h,y){y<0&&M.x===1&&(a[_]=M.x-1),h.x===0&&h.z===0&&(a[_]=y/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},xl=new D,bl=new D,Ku=new D,_l=new is,Xo=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(da*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),f=new Map,p=[];for(let x=0;x<c;x+=3){a?(l[0]=a.getX(x),l[1]=a.getX(x+1),l[2]=a.getX(x+2)):(l[0]=x,l[1]=x+1,l[2]=x+2);let{a:S,b:g,c:m}=_l;if(S.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),_l.getNormal(Ku),d[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let _=(M+1)%3,h=d[M],y=d[_],T=_l[u[M]],v=_l[u[_]],E=`${h}_${y}`,L=`${y}_${h}`,R=f.get(L);R?(Ku.dot(R.normal)<=r&&(p.push(T.x,T.y,T.z),p.push(v.x,v.y,v.z)),f.set(L,null)):f.has(E)||f.set(E,{index0:l[M],index1:l[_],normal:Ku.clone()})}}for(let x of f.values())if(x){let{index0:S,index1:g}=x;xl.fromBufferAttribute(o,S),bl.fromBufferAttribute(o,g),p.push(xl.x,xl.y,xl.z),p.push(bl.x,bl.y,bl.z)}this.setAttribute("position",new st(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},jo=class n extends Ol{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bn=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=e/o,f=t/c,p=[],x=[],S=[],g=[];for(let m=0;m<u;m++){let M=m*f-a;for(let _=0;_<l;_++){let h=_*d-r;x.push(h,-M,0),S.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let _=M+l*m,h=M+l*(m+1),y=M+1+l*(m+1),T=M+1+l*m;p.push(_,h,T),p.push(h,y,T)}this.setIndex(p),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ii=class n extends Rt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,f=(t-e)/s,p=new D,x=new ze;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}d+=f}for(let S=0;S<s;S++){let g=S*(i+1);for(let m=0;m<i;m++){let M=m+g,_=M,h=M+i+1,y=M+i+2,T=M+1;o.push(_,h,T),o.push(h,y,T)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nn=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new D,f=new D,p=[],x=[],S=[],g=[];for(let m=0;m<=i;m++){let M=[],_=m/i,h=a+_*o,y=e*Math.cos(h),T=Math.sqrt(e*e-y*y),v=0;m===0&&a===0?v=.5/t:m===i&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;d.x=-T*Math.cos(R),d.y=y,d.z=T*Math.sin(R),x.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),g.push(L+v,1-_),M.push(l++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let _=u[m][M+1],h=u[m][M],y=u[m+1][M],T=u[m+1][M+1];(m!==0||a>0)&&p.push(_,h,T),(m!==i-1||c<Math.PI)&&p.push(h,y,T)}this.setIndex(p),this.setAttribute("position",new st(x,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};Tg={clone:Fr,merge:_n},Qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qb,this.fragmentShader=e_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Zb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},kl=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hs=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends hs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){br('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ko=class extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ni=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gr,endingEnd:gr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xr:r=e,o=2*t-i;break;case Po:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xr:a=e,c=2*i-t;break;case Po:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),S=x*x,g=S*x,m=-f*g+2*f*S-f*x,M=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*x+1,_=(-1-p)*g+(1.5+p)*S+.5*x,h=p*g-p*S;for(let y=0;y!==o;++y)r[y]=m*a[u+y]+M*a[l+y]+_*a[c+y]+h*a[d+y];return r}},Yo=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Gl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends Ni{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),S=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*S+a[c+g]*x;return r}let f=o*2,p=e-1;for(let x=0;x!==o;++x){let S=a[l+x],g=a[c+x],m=p*f+x*2,M=d[m],_=d[m+1],h=e*f+x*2,y=u[h],T=u[h+1],v=s_(i,t,M,y,s);r[x]=wg(v,S,_,T,g)}return r}};Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ro(e.settings)&&(i.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break;case Zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return Zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ro(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ro(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Be("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&mb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ml,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,f=d-i,p=d+i;for(let x=0;x!==i;++x){let S=t[d+x];if(S!==t[f+x]||S!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=vr;us=class extends Fn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=_r;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Jo.prototype.ValueTypeName="color";ds=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};ds.prototype.ValueTypeName="number";Wl=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},fs=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;ps=class extends Fn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=_r;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;Hs=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Hs.prototype.ValueTypeName="vector";Ar=class{constructor(e="",t=-1,i=[],s=Nh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(a_(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Fn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=t_(c);c=Pm(c,1,u),l=Pm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ds(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Li={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Dm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Dm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Aa=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ag=new Aa,Fi=class{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";ns={},ed=class extends Error{constructor(e,t){super(e),this.response=t}},Ra=class extends Fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:i,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ns[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,S=0,g=new ReadableStream({start(m){M();function M(){d.read().then(({done:_,value:h})=>{if(_)m.close();else{S+=h.byteLength;let y=new ProgressEvent("progress",{lengthComputable:x,loaded:S,total:p});for(let T=0,v=u.length;T<v;T++){let E=u[T];E.onProgress&&E.onProgress(y)}m.enqueue(h),M()}},_=>{m.error(_)})}}});return new Response(g)}else throw new ed(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(x=>p.decode(x))}}}).then(l=>{Li.add(`file:${e}`,l);let u=ns[e];delete ns[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=ns[e];if(u===void 0)throw this.manager.itemError(e),l;delete ns[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},la=new WeakMap,ql=class extends Fi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=la.get(a);d===void 0&&(d=[],la.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=xa("img");function c(){u(),t&&t(this);let d=la.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}la.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Li.remove(`image:${e}`);let f=la.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(d)}la.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},$o=class extends Fi{constructor(e){super(e)}load(e,t,i,s){let r=new jt,a=new ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends Gs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yu=new Ge,Nm=new D,Fm=new D,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ga||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vl=new D,yl=new Bt,Ii=new D,Zo=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vl,yl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(vl,yl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vl,yl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new D,Um=new ze,Om=new ze,Lt=class extends Zo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Om),t.subVectors(Om,Um)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends Pa{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qo=class extends Gs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nd=class extends Pa{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0}},Rr=class extends Gs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cr=class extends Zo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends Pa{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ec=class extends Gs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ju=new WeakMap,tc=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Ju.has(a)===!0?(s&&s(Ju.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ju.set(c,l),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ha=-90,ua=1,Ia=class extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(ha,ua,e,t);s.layers=this.layers,this.add(s);let r=new Lt(ha,ua,e,t);r.layers=this.layers,this.add(r);let a=new Lt(ha,ua,e,t);a.layers=this.layers,this.add(a);let o=new Lt(ha,ua,e,t);o.layers=this.layers,this.add(o);let c=new Lt(ha,ua,e,t);c.layers=this.layers,this.add(c);let l=new Lt(ha,ua,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Xl=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},jl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Bt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,i),Bt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Ud="\\[\\]\\.:\\/",o_=new RegExp("["+Ud+"]","g"),Od="[^"+Ud+"]",c_="[^"+Ud.replace("\\.","")+"]",l_=/((?:WC+[\/:])*)/.source.replace("WC",Od),h_=/(WCOD+)?/.source.replace("WCOD",c_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),f_=new RegExp("^"+l_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],sd=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(e){let t=f_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=sd;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Kl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:gr,endingEnd:gr};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=fc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ug:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Nh:default:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===hg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===dc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=xr,s.endingEnd=xr):(e?s.endingStart=this.zeroSlopeAtStart?xr:gr:s.endingStart=Po,t?s.endingEnd=this.zeroSlopeAtEnd?xr:gr:s.endingEnd=Po)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},m_=new Float32Array(1),nc=class extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let d=0;d!==r;++d){let f=s[d],p=f.name,x=u[p];if(x!==void 0)++x.referenceCount,a[d]=x;else{if(x=a[d],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,p));continue}let S=t&&t._propertyBindings[d].binding.parsedPath;x=new jl(mt.create(i,p,S),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,p),a[d]=x}o[d].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Yo(new Float32Array(2),new Float32Array(2),1,m_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ar.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Nh),c!==void 0){let d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===i)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Kl(this,a,t,i);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ar.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},km=new Ge,ic=class{constructor(e,t,i=0,s=1/0){this.ray=new Bs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(km),this}intersectObject(e,t=!0,i=[]){return rd(e,this,i,t),i.sort(Bm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)rd(e[s],this,i,t);return i.sort(Bm),i}};ad=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Yg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function b_(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],S=d[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let S=d[p];n.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function Qy(n,e,t,i,s,r){let a=new Te(0),o=s===!0?0:1,c,l,u=null,d=0,f=null;function p(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){let h=M.backgroundBlurriness>0;_=e.get(_,h)}return _}function x(M){let _=!1,h=p(M);h===null?g(a,o):h&&h.isColor&&(g(h,1),_=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,_){let h=p(_);h&&h.isCubeTexture?(l===void 0&&(l=new Se(new zt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Fr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=h,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(_.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jg),l.material.toneMapped=Je.getTransfer(h.colorSpace)!==ht,(u!==h||d!==h.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=h,d=h.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new Se(new bn(2,2),new Di({name:"BackgroundMaterial",uniforms:Fr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(h.colorSpace)!==ht,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||d!==h.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=h,d=h.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,_){M.getRGB(Oh,Fd(n)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:x,addToRenderList:S,dispose:m}}function eM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(P,O,F,I,k){let H=!1,z=d(P,I,F,O);r!==z&&(r=z,l(r.object)),H=p(P,I,F,k),H&&x(P,I,F,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,h(P,O,F,I),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,O,F,I){let k=I.wireframe===!0,H=i[O.id];H===void 0&&(H={},i[O.id]=H);let z=P.isInstancedMesh===!0?P.id:0,Q=H[z];Q===void 0&&(Q={},H[z]=Q);let X=Q[F.id];X===void 0&&(X={},Q[F.id]=X);let $=X[k];return $===void 0&&($=f(c()),X[k]=$),$}function f(P){let O=[],F=[],I=[];for(let k=0;k<t;k++)O[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:I,object:P,attributes:{},index:null}}function p(P,O,F,I){let k=r.attributes,H=O.attributes,z=0,Q=F.getAttributes();for(let X in Q)if(Q[X].location>=0){let ie=k[X],ye=H[X];if(ye===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),ie===void 0||ie.attribute!==ye||ye&&ie.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function x(P,O,F,I){let k={},H=O.attributes,z=0,Q=F.getAttributes();for(let X in Q)if(Q[X].location>=0){let ie=H[X];ie===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let ye={};ye.attribute=ie,ie&&ie.data&&(ye.data=ie.data),k[X]=ye,z++}r.attributes=k,r.attributesNum=z,r.index=I}function S(){let P=r.newAttributes;for(let O=0,F=P.length;O<F;O++)P[O]=0}function g(P){m(P,0)}function m(P,O){let F=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;F[P]=1,I[P]===0&&(n.enableVertexAttribArray(P),I[P]=1),k[P]!==O&&(n.vertexAttribDivisor(P,O),k[P]=O)}function M(){let P=r.newAttributes,O=r.enabledAttributes;for(let F=0,I=O.length;F<I;F++)O[F]!==P[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function _(P,O,F,I,k,H,z){z===!0?n.vertexAttribIPointer(P,O,F,k,H):n.vertexAttribPointer(P,O,F,I,k,H)}function h(P,O,F,I){S();let k=I.attributes,H=F.getAttributes(),z=O.defaultAttributeValues;for(let Q in H){let X=H[Q];if(X.location>=0){let $=k[Q];if($===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let ie=$.normalized,ye=$.itemSize,De=e.get($);if(De===void 0)continue;let Y=De.buffer,oe=De.type,be=De.bytesPerElement,Re=oe===n.INT||oe===n.UNSIGNED_INT||$.gpuType===$l;if($.isInterleavedBufferAttribute){let ge=$.data,ke=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Tt=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)m(X.location+Fe,ge.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)g(X.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Fe=0;Fe<X.locationSize;Fe++)_(X.location+Fe,ye/X.locationSize,oe,ie,ke*be,(Tt+ye/X.locationSize*Fe)*be,Re)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge,$.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ge=0;ge<X.locationSize;ge++)_(X.location+ge,ye/X.locationSize,oe,ie,ye*be,ye/X.locationSize*ge*be,Re)}}else if(z!==void 0){let ie=z[Q];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}M()}function y(){L();for(let P in i){let O=i[P];for(let F in O){let I=O[F];for(let k in I){let H=I[k];for(let z in H)u(H[z].object),delete H[z];delete I[k]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;let O=i[P.id];for(let F in O){let I=O[F];for(let k in I){let H=I[k];for(let z in H)u(H[z].object),delete H[z];delete I[k]}}delete i[P.id]}function v(P){for(let O in i){let F=i[O];for(let I in F){let k=F[I];if(k[P.id]===void 0)continue;let H=k[P.id];for(let z in H)u(H[z].object),delete H[z];delete k[P.id]}}}function E(P){for(let O in i){let F=i[O],I=P.isInstancedMesh===!0?P.id:0,k=F[I];if(k!==void 0){for(let H in k){let z=k[H];for(let Q in z)u(z[Q].object),delete z[Q];delete k[H]}delete F[I],Object.keys(F).length===0&&delete i[O]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function tM(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ai&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Un&&v!==qn&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Pe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),h=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:h,maxSamples:y,samples:T}}function iM(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Mi,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let M=r?0:i,_=M*4,h=m.clippingState||null;c.value=h,h=u(x,f,_,p);for(let y=0;y!==_;++y)h[y]=t[y];m.clippingState=h,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,x){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,x!==!0||g===null){let m=p+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,h=p;_!==S;++_,h+=4)a.copy(d[_]).applyMatrix4(M,o),a.normal.toArray(g,h),g[h+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}function Cg(n,e,t){return new xc(n,{minFilter:ri,generateMipmaps:e,type:Ti,colorSpace:Sn,depthBuffer:t})}function bc(n,e,t){return new Di({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:wn,blending:Pr,depthTest:!1,depthWrite:!1})}function lM(){return bc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$g}u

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
	`)}function hM(){return bc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zg}},`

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
	`)}function uM(){return bc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rM}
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
	`)}function Pg(){return bc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ig(){return bc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ua||p===Yl)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new xc(x.height);return S.fromEquirectangularTexture(n,f),e.set(f,S),f.addEventListener("dispose",l),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Ua||p===Yl,S=p===Lr||p===Fa;if(x||S){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Bh(n)),g=x?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return x&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new Bh(n)),g=x?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===Ua?f.mapping=Lr:p===Yl&&(f.mapping=Fa),f}function c(f){let p=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&p++;return p===x}function l(f){let p=f.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&br("WebGLRenderer: "+i+" extension not supported."),s}}}function pM(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(x){let S=x.attributes;for(let g in S)e.update(S[g],n.ARRAY_BUFFER)}function d(x){let S=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=S!==null?S.array.length:g.array.length/3-1,_=g.count>=65535?Uo:Fo,h=new _(Math.ceil(M/3)*6,1),y=h.array;if(S!==null){let v=S.array;m=S.version;for(let E=0,L=0;E<M;E+=3){let R=v[E+0],P=v[E+1],O=v[E+2];y[L++]=R,y[L++]=P,y[L++]=P,y[L++]=O,y[L++]=O,y[L++]=R}}else{m=g.version;for(let v=0,E=0;v<M;v+=3){let L=v+0,R=v+1,P=v+2;y[E++]=L,y[E++]=R,y[E++]=R,y[E++]=P,y[E++]=P,y[E++]=L}}h.version=m;let T=r.get(x);T&&e.remove(T),r.set(x,h)}function f(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function mM(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function l(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*a,p),t.update(f,i,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let S=0;for(let g=0;g<p;g++)S+=f[g];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function gM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xM(n,e,t){let i=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),S===!0&&(_=3);let h=o.attributes.position.count*_,y=1;h>e.maxTextureSize&&(y=Math.ceil(h/e.maxTextureSize),h=e.maxTextureSize);let T=new Float32Array(h*y*4*d),v=new Do(T,h,y,d);v.type=qn,v.needsUpdate=!0;let E=_*4;for(let R=0;R<d;R++){let P=g[R],O=m[R],F=M[R],I=h*y*4*R;for(let k=0;k<P.count;k++){let H=k*E;p===!0&&(s.fromBufferAttribute(P,k),T[I+H+0]=s.x,T[I+H+1]=s.y,T[I+H+2]=s.z,T[I+H+3]=0),x===!0&&(s.fromBufferAttribute(O,k),T[I+H+4]=s.x,T[I+H+5]=s.y,T[I+H+6]=s.z,T[I+H+7]=0),S===!0&&(s.fromBufferAttribute(F,k),T[I+H+8]=s.x,T[I+H+9]=s.y,T[I+H+10]=s.z,T[I+H+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:v,size:new ze(h,y)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function bM(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function vM(n,e,t,i,s,r){let a=new Vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Rt;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));let d=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(u,d),p=new Cr(-1,1,1,-1,0,1),x=null,S=null,g=!1,m,M=null,_=[],h=!1;this.setSize=function(y,T){a.setSize(y,T),o!==null&&o.setSize(y,T),c!==null&&c.setSize(y,T);for(let v=0;v<_.length;v++){let E=_[v];E.setSize&&E.setSize(y,T)}},this.setEffects=function(y){_=y,h=_.length>0&&_[0].isRenderPass===!0;let T=a.width,v=a.height;_.length>0&&o===null&&(o=new Vn(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ls(T,v),r===!0&&(l.format=bs,l.type=Nr)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<_.length;L++){let R=_[L];R.setSize&&R.setSize(T,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(y,T){if(g||y.toneMapping===Ui&&_.length===0)return!1;if(M=T,T!==null){let v=T.width,E=T.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return h===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Ui,!0},this.hasRenderPass=function(){return h},this.end=function(y,T){y.toneMapping=m,g=!0;let v=a,E=o;for(let L=0;L<_.length;L++){let R=_[L];R.enabled!==!1&&(R.render(y,E,v,T),R.needsSwap!==!1&&(v=E,E=E===o?c:o))}if(x!==y.outputColorSpace||S!==y.toneMapping){x=y.outputColorSpace,S=y.toneMapping,d.defines={},Je.getTransfer(x)===ht&&(d.defines.SRGB_TRANSFER="");let L=_M[S];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(M),y.render(f,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function Va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lg[s];if(r===void 0&&(r=new Float32Array(s),Lg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zh(n,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function SM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function TM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Ug.set(i),n.uniformMatrix2fv(this.addr,!1,Ug),Yt(t,i)}}function wM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Fg.set(i),n.uniformMatrix3fv(this.addr,!1,Fg),Yt(t,i)}}function AM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,i))return;Ng.set(i),n.uniformMatrix4fv(this.addr,!1,Ng),Yt(t,i)}}function RM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function IM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function LM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Hh(n){return n.version===0&&(n.compareFunction=Rd,n.needsUpdate=!0),n}function UM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hh(e0):r=Qg,t.setTexture2D(e||r,s)}function OM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||i0,s)}function kM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hh(t0):r=s0,t.setTextureCube(e||r,s)}function BM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||n0,s)}function zM(n){switch(n){case 5126:return yM;case 35664:return MM;case 35665:return SM;case 35666:return EM;case 35674:return TM;case 35675:return wM;case 35676:return AM;case 5124:case 35670:return RM;case 35667:case 35671:return CM;case 35668:case 35672:return PM;case 35669:case 35673:return IM;case 5125:return LM;case 36294:return DM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return BM}}function HM(n,e){n.uniform1fv(this.addr,e)}function GM(n,e){let t=Va(e,this.size,2);n.uniform2fv(this.addr,t)}function VM(n,e){let t=Va(e,this.size,3);n.uniform3fv(this.addr,t)}function WM(n,e){let t=Va(e,this.size,4);n.uniform4fv(this.addr,t)}function qM(n,e){let t=Va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function XM(n,e){let t=Va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jM(n,e){let t=Va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KM(n,e){n.uniform1iv(this.addr,e)}function YM(n,e){n.uniform2iv(this.addr,e)}function JM(n,e){n.uniform3iv(this.addr,e)}function $M(n,e){n.uniform4iv(this.addr,e)}function ZM(n,e){n.uniform1uiv(this.addr,e)}function QM(n,e){n.uniform2uiv(this.addr,e)}function eS(n,e){n.uniform3uiv(this.addr,e)}function tS(n,e){n.uniform4uiv(this.addr,e)}function nS(n,e,t){let i=this.cache,s=e.length,r=zh(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hh(e0):a=Qg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iS(n,e,t){let i=this.cache,s=e.length,r=zh(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||i0,r[a])}function sS(n,e,t){let i=this.cache,s=e.length,r=zh(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hh(t0):a=s0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rS(n,e,t){let i=this.cache,s=e.length,r=zh(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||n0,r[a])}function aS(n){switch(n){case 5126:return HM;case 35664:return GM;case 35665:return VM;case 35666:return WM;case 35674:return qM;case 35675:return XM;case 35676:return jM;case 5124:case 35670:return KM;case 35667:case 35671:return YM;case 35668:case 35672:return JM;case 35669:case 35673:return $M;case 5125:return ZM;case 36294:return QM;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return sS;case 36289:case 36303:case 36311:case 36292:return rS}}function Og(n,e){n.seq.push(e),n.map[e.id]=e}function oS(n,e,t){let i=n.name,s=i.length;for(zd.lastIndex=0;;){let r=zd.exec(i),a=zd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Og(t,l===void 0?new Gd(o,n,e):new Vd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wd(o),Og(t,d)),t=d}}}function kg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function hS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function uS(n){Je._getMatrix(Bg,Je.workingColorSpace,n);let e=`mat3( ${Bg.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Io:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hS(n.getShaderSource(e),o)}else return r}function dS(n,e){let t=uS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function pS(n,e){let t=fS[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function mS(){Je.getLuminanceCoefficients(kh);let n=kh.x.toFixed(4),e=kh.y.toFixed(4),t=kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function xS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gc(n){return n!==""}function Hg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function qd(n){return n.replace(_S,vS)}function vS(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}function Vg(n){return n.replace(yS,MS)}function MS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ES(n){return SS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function wS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function RS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":AS[n.combine]||"ENVMAP_BLENDING_NONE"}function CS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ES(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wS(t),d=RS(t),f=gS(t),p=xS(r),x=s.createProgram(),S,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gc).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gc).join(`
`),g.length>0&&(g+=`
`)):(S=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),g=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ui?pS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,dS("linearToOutputTexel",t.outputColorSpace),mS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),a=qd(a),a=Hg(a,t),a=Gg(a,t),o=qd(o),o=Hg(o,t),o=Gg(o,t),a=Vg(a),o=Vg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+S+a,_=m+g+o,h=kg(s,s.VERTEX_SHADER,M),y=kg(s,s.FRAGMENT_SHADER,_);s.attachShader(x,h),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(h)||"",F=s.getShaderInfoLog(y)||"",I=P.trim(),k=O.trim(),H=F.trim(),z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,h,y);else{let X=zg(s,h,"vertex"),$=zg(s,y,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+$)}else I!==""?Pe("WebGLProgram: Program Info Log:",I):(k===""||H==="")&&(Q=!1);Q&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:S},fragmentShader:{log:H,prefix:g}})}s.deleteShader(h),s.deleteShader(y),v=new Ha(s,x),E=bS(s,x)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,cS)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=h,this.fragmentShader=y,this}function IS(n){return n===Vs||n===hc||n===uc}function LS(n,e,t,i,s,r){let a=new va,o=new Xd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,E,L,R,P,O){let F=R.fog,I=P.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||k,H),Q=f[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Pe("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=$!==void 0?$.length:0,ye=0;I.morphAttributes.position!==void 0&&(ye=1),I.morphAttributes.normal!==void 0&&(ye=2),I.morphAttributes.color!==void 0&&(ye=3);let De,Y,oe,be;if(Q){let _e=Bi[Q];De=_e.vertexShader,Y=_e.fragmentShader}else{De=v.vertexShader,Y=v.fragmentShader;let _e=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,_e,ft),oe=_e.id,be=ft.id}let Re=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,Fe=!!v.map,ot=!!v.matcap,gt=!!z,tt=gt&&z.isPMREMTexture===!0,rn=!!v.aoMap,Wt=!!v.lightMap,Ln=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,Pi=!!v.displacementMap,$t=!!v.emissiveMap,Jn=!!v.metalnessMap,$n=!!v.roughnessMap,Zn=v.anisotropy>0,B=v.clearcoat>0,Qn=v.diffuseRoughness>0,Mt=v.dispersion>0,St=v.retroreflectivity>0,xe=v.iridescence>0,qt=v.sheen>0,Ue=v.transmission>0,We=Zn&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,w=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,se=Qn&&!!v.diffuseRoughnessMap,ne=xe&&!!v.iridescenceMap,le=xe&&!!v.iridescenceThicknessMap,pe=qt&&!!v.sheenColorMap,Z=qt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,ue=!!v.specularColorMap,N=!!v.specularIntensityMap,te=Ue&&!!v.transmissionMap,J=Ue&&!!v.thicknessMap,de=!!v.gradientMap,ce=!!v.alphaMap,he=v.alphaTest>0,Ie=!!v.alphaHash,Ke=!!v.extensions,ae=Ui;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ne=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,je={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:Y,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:ot,envMap:gt,envMapMode:gt&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ne.length-1:null,envMapSize:tt?Ne[0].width:null,aoMap:rn,lightMap:Wt,bumpMap:Ln,normalMap:wt,displacementMap:Pi,emissiveMap:$t,normalMapObjectSpace:wt&&v.normalMapType===fg,normalMapTangentSpace:wt&&v.normalMapType===za,packedNormalMap:wt&&v.normalMapType===za&&IS(v.normalMap.format),metalnessMap:Jn,roughnessMap:$n,anisotropy:Zn,anisotropyMap:We,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Qn,diffuseRoughnessMap:se,dispersion:Mt,retroreflection:St,iridescence:xe,iridescenceMap:ne,iridescenceThicknessMap:le,sheen:qt,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:ue,specularIntensityMap:N,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:de,opaque:v.transparent===!1&&v.blending===Da&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:he,alphaHash:Ie,combine:v.combine,mapUv:Fe&&p(v.map.channel),aoMapUv:rn&&p(v.aoMap.channel),lightMapUv:Wt&&p(v.lightMap.channel),bumpMapUv:Ln&&p(v.bumpMap.channel),normalMapUv:wt&&p(v.normalMap.channel),displacementMapUv:Pi&&p(v.displacementMap.channel),emissiveMapUv:$t&&p(v.emissiveMap.channel),metalnessMapUv:Jn&&p(v.metalnessMap.channel),roughnessMapUv:$n&&p(v.roughnessMap.channel),anisotropyMapUv:We&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:te&&p(v.transmissionMap.channel),thicknessMapUv:J&&p(v.thicknessMap.channel),alphaMapUv:ce&&p(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||Zn),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Fe||ce),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:$t&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function S(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)E.push(L),E.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(E,v),m(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let E=f[v.type],L;if(E){let R=Bi[E];L=Tg.clone(R.uniforms)}else L=v.uniforms;return L}function _(v,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new CS(n,E,v,s),l.push(L),u.set(E,L)),L}function h(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:_,releaseProgram:h,releaseShaderCache:y,programs:l,dispose:T}}function DS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,S,g,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=x,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=g,M.group=m),e++,M}function c(f,p,x,S,g,m,M){M.reversedDepth===!0&&(g=-g);let _=o(f,p,x,S,g,m);x.transmission>0?i.push(_):x.transparent===!0?s.push(_):t.push(_)}function l(f,p,x,S,g,m){let M=o(f,p,x,S,g,m);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(f,p){t.length>1&&t.sort(f||NS),i.length>1&&i.sort(p||qg),s.length>1&&s.sort(p||qg)}function d(){for(let f=e,p=n.length;f<p;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function FS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xg,n.set(i,[a])):s>=r.length?(a=new Xg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function US(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function OS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function BS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zS(n){let e=new US,t=OS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new Ge,a=new Ge;function o(l){let u=0,d=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let p=0,x=0,S=0,g=0,m=0,M=0,_=0,h=0,y=0,T=0,v=0,E=0,L=0,R=0;l.sort(BS);for(let O=0,F=l.length;O<F;O++){let I=l[O],k=I.color,H=I.intensity,z=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Vs?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*H,d+=k.g*H,f+=k.b*H;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],H);R++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,ie=t.get(I);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=Q;let ye=$.getViewportCount();for(let De=0;De<ye;De++)i.sunShadowMatrix[S+De]=$.getMatrix(De),i.sunShadowCascade[S+De]=$._cascadeData[De];S+=ye,x++}i.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,ie=t.get(I);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=I.shadow.matrix,y++}i.directional[g]=X,g++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(H),X.distance=z,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[M]=X;let $=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,$.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=$.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=Q,v++}M++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(H),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=X,_++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let $=I.shadow,ie=t.get(I);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=X,m++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(H),X.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[h]=X,h++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==M||P.rectAreaLength!==_||P.hemiLength!==h||P.numSunShadows!==x||P.numDirectionalShadows!==y||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==E||P.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=_,i.point.length=m,i.hemi.length=h,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=M,P.rectAreaLength=_,P.hemiLength=h,P.numSunShadows=x,P.numDirectionalShadows=y,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=E,P.numLightProbes=R,i.version=kS++)}function c(l,u){let d=0,f=0,p=0,x=0,S=0,g=0,m=u.matrixWorldInverse;for(let M=0,_=l.length;M<_;M++){let h=l[M];if(h.isSunLight){let y=i.sun[d];y.direction.setFromMatrixPosition(h.matrixWorld),y.direction.transformDirection(m),d++}else if(h.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(h.matrixWorld),s.setFromMatrixPosition(h.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(h.isSpotLight){let y=i.spot[x];y.position.setFromMatrixPosition(h.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(h.matrixWorld),s.setFromMatrixPosition(h.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),x++}else if(h.isRectAreaLight){let y=i.rectArea[S];y.position.setFromMatrixPosition(h.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(h.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(h.width*.5,0,0),y.halfHeight.set(0,h.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),S++}else if(h.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(h.matrixWorld),y.position.applyMatrix4(m),p++}else if(h.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(h.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function jg(n){let e=new zS(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function HS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new jg(n),e.set(s,[o])):r>=a.length?(o=new jg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function XS(n,e,t){let i=new zs,s=new ze,r=new ze,a=new pt,o=new Bl,c=new zl,l={},u=t.maxTextureSize,d={[si]:wn,[wn]:si,[tn]:tn},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:GS,fragmentShader:VS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Rt;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Se(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let m=this.type;this.render=function(T,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Gm&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Pr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=m!==this.type;F&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=T.length;I<k;I++){let H=T[I],z=H.shadow;if(z===void 0){Pe("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===La){if(H.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Vn(s.x,s.y,{format:Vs,type:Ti,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ls(s.x,s.y,qn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=rs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt}else H.isPointLight?(z.map=new xc(s.x),z.map.depthTexture=new Go(s.x,Ei)):(z.map=new Vn(s.x,s.y),z.map.depthTexture=new ls(s.x,s.y,Ei)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=rs,this.type===sc?(z.map.depthTexture.compareFunction=X?Ad:wd,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,E);let ie=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let ye=0;ye<$;ye++){let De=z.getCamera(ye);if(H.isPointLight){let Y=z.camera,oe=z.matrix,be=H.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),mc.setFromMatrixPosition(H.matrixWorld),Y.position.copy(mc),Hd.copy(Y.position),Hd.add(WS[ye]),Y.up.copy(qS[ye]),Y.lookAt(Hd),Y.updateMatrixWorld(),oe.makeTranslation(-mc.x,-mc.y,-mc.z),Kg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Kg,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(ye);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}i=z.getFrustum(ye),h(v,E,De,H,ie,this.type)}z.isPointLightShadow!==!0&&this.type===La&&M(z,E),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,P)};function M(T,v){let E=e.update(S);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vn(s.x,s.y,{format:Vs,type:Ti}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,E,f,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,E,p,S,null)}function _(T,v,E,L){let R=null,P=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=E.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,F=v.uuid,I=l[O];I===void 0&&(I={},l[O]=I);let k=I[F];k===void 0&&(k=R.clone(),I[F]=k,v.addEventListener("dispose",y)),R=k}if(R.visible=v.visible,R.wireframe=v.wireframe,L===La?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function h(T,v,E,L,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===La)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=e.update(T),k=T.material;if(Array.isArray(k)){let H=I.groups;for(let z=0,Q=H.length;z<Q;z++){let X=H[z],$=k[X.materialIndex];if($&&$.visible){let ie=_(T,$,L,P);T.onBeforeShadow(n,T,v,E,I,ie,X),n.renderBufferDirect(E,null,I,ie,T,X),T.onAfterShadow(n,T,v,E,I,ie,X)}}}else if(k.visible){let H=_(T,k,L,P);T.onBeforeShadow(n,T,v,E,I,H,null),n.renderBufferDirect(E,null,I,H,T,null),T.onAfterShadow(n,T,v,E,I,H,null)}}let F=T.children;for(let I=0,k=F.length;I<k;I++)h(F[I],v,E,L,R,P)}function y(T){T.target.removeEventListener("dispose",y);for(let E in l){let L=l[E],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function jS(n,e){function t(){let N=!1,te=new pt,J=null,de=new pt(0,0,0,0);return{setMask:function(ce){J!==ce&&!N&&(n.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){N=ce},setClear:function(ce,he,Ie,Ke,ae){ae===!0&&(ce*=Ke,he*=Ke,Ie*=Ke),te.set(ce,he,Ie,Ke),de.equals(te)===!1&&(n.clearColor(ce,he,Ie,Ke),de.copy(te))},reset:function(){N=!1,J=null,de.set(-1,0,0,0)}}}function i(){let N=!1,te=!1,J=null,de=null,ce=null;return{setReversed:function(he){if(te!==he){let Ie=e.get("EXT_clip_control");he?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),te=he;let Ke=ce;ce=null,this.setClear(Ke)}},getReversed:function(){return te},setTest:function(he){he?ge(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(he){J!==he&&!N&&(n.depthMask(he),J=he)},setFunc:function(he){if(te&&(he=Sg[he]),de!==he){switch(he){case El:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case pa:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=he}},setLocked:function(he){N=he},setClear:function(he){ce!==he&&(ce=he,te&&(he=1-he),n.clearDepth(he))},reset:function(){N=!1,J=null,de=null,ce=null,te=!1}}}function s(){let N=!1,te=null,J=null,de=null,ce=null,he=null,Ie=null,Ke=null,ae=null;return{setTest:function(Ne){N||(Ne?ge(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!N&&(n.stencilMask(Ne),te=Ne)},setFunc:function(Ne,je,_e){(J!==Ne||de!==je||ce!==_e)&&(n.stencilFunc(Ne,je,_e),J=Ne,de=je,ce=_e)},setOp:function(Ne,je,_e){(he!==Ne||Ie!==je||Ke!==_e)&&(n.stencilOp(Ne,je,_e),he=Ne,Ie=je,Ke=_e)},setLocked:function(Ne){N=Ne},setClear:function(Ne){ae!==Ne&&(n.clearStencil(Ne),ae=Ne)},reset:function(){N=!1,te=null,J=null,de=null,ce=null,he=null,Ie=null,Ke=null,ae=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,x=[],S=null,g=!1,m=null,M=null,_=null,h=null,y=null,T=null,v=null,E=new Te(0,0,0),L=0,R=!1,P=null,O=null,F=null,I=null,k=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Q>=2);let $=null,ie={},ye=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Y=new pt().fromArray(ye),oe=new pt().fromArray(De);function be(N,te,J,de){let ce=new Uint8Array(4),he=n.createTexture();n.bindTexture(N,he),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<J;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(te+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return he}let Re={};Re[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(n.DEPTH_TEST),a.setFunc(pa),Ln(!1),wt(od),ge(n.CULL_FACE),rn(Pr);function ge(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ke(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Tt(N,te){return f[N]!==te?(n.bindFramebuffer(N,te),f[N]=te,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Fe(N,te){let J=x,de=!1;if(N){J=p.get(te),J===void 0&&(J=[],p.set(te,J));let ce=N.textures;if(J.length!==ce.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ie=ce.length;he<Ie;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=ce.length,de=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,de=!0);de&&n.drawBuffers(J)}function ot(N){return S!==N?(n.useProgram(N),S=N,!0):!1}let gt={[Ir]:n.FUNC_ADD,[Wm]:n.FUNC_SUBTRACT,[qm]:n.FUNC_REVERSE_SUBTRACT};gt[Xm]=n.MIN,gt[jm]=n.MAX;let tt={[Km]:n.ZERO,[Ym]:n.ONE,[Jm]:n.SRC_COLOR,[hd]:n.SRC_ALPHA,[ng]:n.SRC_ALPHA_SATURATE,[eg]:n.DST_COLOR,[Zm]:n.DST_ALPHA,[$m]:n.ONE_MINUS_SRC_COLOR,[ud]:n.ONE_MINUS_SRC_ALPHA,[tg]:n.ONE_MINUS_DST_COLOR,[Qm]:n.ONE_MINUS_DST_ALPHA,[ig]:n.CONSTANT_COLOR,[sg]:n.ONE_MINUS_CONSTANT_COLOR,[rg]:n.CONSTANT_ALPHA,[ag]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(N,te,J,de,ce,he,Ie,Ke,ae,Ne){if(N===Pr){g===!0&&(ke(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),N!==Vm){if(N!==m||Ne!==R){if((M!==Ir||y!==Ir)&&(n.blendEquation(n.FUNC_ADD),M=Ir,y=Ir),Ne)switch(N){case Da:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case Da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cd:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}_=null,h=null,T=null,v=null,E.set(0,0,0),L=0,m=N,R=Ne}return}ce=ce||te,he=he||J,Ie=Ie||de,(te!==M||ce!==y)&&(n.blendEquationSeparate(gt[te],gt[ce]),M=te,y=ce),(J!==_||de!==h||he!==T||Ie!==v)&&(n.blendFuncSeparate(tt[J],tt[de],tt[he],tt[Ie]),_=J,h=de,T=he,v=Ie),(Ke.equals(E)===!1||ae!==L)&&(n.blendColor(Ke.r,Ke.g,Ke.b,ae),E.copy(Ke),L=ae),m=N,R=!1}function Wt(N,te){N.side===tn?ke(n.CULL_FACE):ge(n.CULL_FACE);let J=N.side===wn;te&&(J=!J),Ln(J),N.blending===Da&&N.transparent===!1?rn(Pr):rn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ln(N){P!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),P=N)}function wt(N){N!==zm?(ge(n.CULL_FACE),N!==O&&(N===od?n.cullFace(n.BACK):N===Hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),O=N}function Pi(N){N!==F&&(z&&n.lineWidth(N),F=N)}function $t(N,te,J){N?(ge(n.POLYGON_OFFSET_FILL),(I!==te||k!==J)&&(I=te,k=J,a.getReversed()&&(te=-te,J=-J),n.polygonOffset(te,J))):ke(n.POLYGON_OFFSET_FILL)}function Jn(N){N?ge(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function $n(N){N===void 0&&(N=n.TEXTURE0+H-1),$!==N&&(n.activeTexture(N),$=N)}function Zn(N,te,J){J===void 0&&($===null?J=n.TEXTURE0+H-1:J=$);let de=ie[J];de===void 0&&(de={type:void 0,texture:void 0},ie[J]=de),(de.type!==N||de.texture!==te)&&($!==J&&(n.activeTexture(J),$=J),n.bindTexture(N,te||Re[N]),de.type=N,de.texture=te)}function B(){let N=ie[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qn(){try{n.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function St(){try{n.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function xe(){try{n.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function We(){try{n.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function C(){try{n.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function w(){try{n.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function se(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ne(N,te){d[N]!==te&&(n.pixelStorei(N,te),d[N]=te)}function le(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function pe(N){oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function Z(N,te){let J=l.get(te);J===void 0&&(J=new WeakMap,l.set(te,J));let de=J.get(N);de===void 0&&(de=n.getUniformBlockIndex(te,N.name),n.uniformBlockBinding(te,de,de),J.set(N,de))}function ee(N,te,J){let ce=l.get(te).get(N);c[ce]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,J),c[ce]=J)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,ie={},f={},c={},p=new WeakMap,x=[],S=null,g=!1,m=null,M=null,_=null,h=null,y=null,T=null,v=null,E=new Te(0,0,0),L=0,R=!1,P=null,O=null,F=null,I=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:ke,bindFramebuffer:Tt,drawBuffers:Fe,useProgram:ot,setBlending:rn,setMaterial:Wt,setFlipSided:Ln,setCullFace:wt,setLineWidth:Pi,setPolygonOffset:$t,setScissorTest:Jn,activeTexture:$n,bindTexture:Zn,unbindTexture:B,compressedTexImage2D:Qn,compressedTexImage3D:Mt,texImage2D:w,texImage3D:W,pixelStorei:ne,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:ee,texStorage2D:We,texStorage3D:C,texSubImage2D:St,texSubImage3D:xe,compressedTexSubImage2D:qt,compressedTexSubImage3D:Ue,scissor:le,viewport:pe,reset:ue}}function KS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,d=new Set,f,p=new WeakMap,x=new Set,S=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):xa("canvas")}function M(C,w,W){let se=1,ne=We(C);if((ne.width>W||ne.height>W)&&(se=W/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(se*ne.width),pe=Math.floor(se*ne.height);f===void 0&&(f=m(le,pe));let Z=w?m(le,pe):f;return Z.width=le,Z.height=pe,Z.getContext("2d").drawImage(C,0,0,le,pe),Pe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+le+"x"+pe+")."),Z}else return"data"in C&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function _(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,w,W,se,ne,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8),W===n.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),W===n.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),w===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8),W===n.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),W===n.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),W===n.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let ee=le?Io:Je.getTransfer(ne);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=ee===ht?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),W===n.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(C,w){let W;return C?w===null||w===Ei||w===Nr?W=n.DEPTH24_STENCIL8:w===qn?W=n.DEPTH32F_STENCIL8:w===ka&&(W=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Nr?W=n.DEPTH_COMPONENT24:w===qn?W=n.DEPTH_COMPONENT32F:w===ka&&(W=n.DEPTH_COMPONENT16),W}function E(C,w){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Dt&&C.minFilter!==Xt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);i.get(C).__ref=w,x.add(w),S.register(C,w,w)}function R(C){let w=i.get(C).__ref;w!==void 0&&(x.delete(w),S.unregister(w))}function P(C){F(C.target)}function O(C){I(C.target)}function F(C){C.removeEventListener("dispose",P),R(C),H(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",O),R(C),Q(C)}function k(){for(let C of x){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):F(w))}x.clear(),d.clear()}function H(C){let w=i.get(C);if(w.__webglInit===void 0)return;let W=C.source,se=p.get(W);if(se){let ne=se[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(C),Object.keys(se).length===0&&p.delete(W)}i.remove(C)}function z(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let W=C.source,se=p.get(W);delete se[w.__cacheKey],a.memory.textures--}function Q(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&F(W),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let le=0;le<w.__webglFramebuffer[ne].length;le++)n.deleteFramebuffer(w.__webglFramebuffer[ne][le]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=C.textures;for(let ne=0,le=se.length;ne<le;ne++){let pe=i.get(se[ne]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(se[ne])}i.remove(C)}let X=0;function $(){X=0}function ie(){return X}function ye(C){X=C}function De(){let C=X;return C>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Y(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function oe(C,w){let W=i.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let se=C.image;if(se===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function be(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Wt(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function Re(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Wt(W,C,w);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function ge(C,w){let W=i.get(C);if(C.version>0&&W.__version!==C.version){Ln(W,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let ke={[Gn]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[ma]:n.MIRRORED_REPEAT},Tt={[Dt]:n.NEAREST,[Jl]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},Fe={[mg]:n.NEVER,[Rd]:n.ALWAYS,[gg]:n.LESS,[wd]:n.LEQUAL,[xg]:n.EQUAL,[Ad]:n.GEQUAL,[bg]:n.GREATER,[_g]:n.NOTEQUAL};function ot(C,w){if(w.type===qn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Xt||w.magFilter===Oa||w.magFilter===Dr||w.magFilter===ri||w.minFilter===Xt||w.minFilter===Oa||w.minFilter===Dr||w.minFilter===ri)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ke[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ke[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ke[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Tt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dt||w.minFilter!==Dr&&w.minFilter!==ri||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function gt(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),L(w));let se=w.source,ne=p.get(se);ne===void 0&&(ne={},p.set(se,ne));let le=Y(w);if(le!==C.__cacheKey){ne[le]===void 0&&(ne[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[le].usedTimes++;let pe=ne[C.__cacheKey];pe!==void 0&&(ne[C.__cacheKey].usedTimes--,pe.usedTimes===0&&z(w)),C.__cacheKey=le,C.__webglTexture=ne[le].texture}return W}function tt(C,w,W){return Math.floor(Math.floor(C/W)/w)}function rn(C,w,W,se){let le=C.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,se,w.data);else{le.sort((N,te)=>N.start-te.start);let pe=0;for(let N=1;N<le.length;N++){let te=le[pe],J=le[N],de=te.start+te.count,ce=tt(J.start,w.width,4),he=tt(te.start,w.width,4);J.start<=de+1&&ce===he&&tt(J.start+J.count-1,w.width,4)===ce?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,le[pe]=J)}le.length=pe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let N=0,te=le.length;N<te;N++){let J=le[N],de=Math.floor(J.start/4),ce=Math.ceil(J.count/4),he=de%w.width,Ie=Math.floor(de/w.width),Ke=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,he,Ie,Ke,ae,W,se,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Wt(C,w,W){let se=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=n.TEXTURE_3D);let ne=gt(C,w),le=w.source;t.bindTexture(se,C.__webglTexture,n.TEXTURE0+W);let pe=i.get(le);if(le.version!==pe.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ae=Je.getPrimaries(Je.workingColorSpace),Ne=w.colorSpace===_s?null:Je.getPrimaries(w.colorSpace),je=w.colorSpace===_s||ae===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=M(w.image,!1,s.maxTextureSize);ee=Ue(w,ee);let ue=r.convert(w.format,w.colorSpace),N=r.convert(w.type),te=T(w.internalFormat,ue,N,w.normalized,w.colorSpace,w.isVideoTexture);ot(se,w);let J,de=w.mipmaps,ce=w.isVideoTexture!==!0,he=pe.__version===void 0||ne===!0,Ie=le.dataReady,Ke=E(w,ee);if(w.isDepthTexture)te=v(w.format===bs,w.type),he&&(ce?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,N,null));else if(w.isDataTexture)if(de.length>0){ce&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)J=de[ae],ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,ue,N,J.data):t.texImage2D(n.TEXTURE_2D,ae,te,J.width,J.height,0,ue,N,J.data);w.generateMipmaps=!1}else ce?(he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height),Ie&&rn(w,ee,ue,N)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,N,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,de[0].width,de[0].height,ee.depth);for(let ae=0,Ne=de.length;ae<Ne;ae++)if(J=de[ae],w.format!==ai)if(ue!==null)if(ce){if(Ie)if(w.layerUpdates.size>0){let je=kd(J.width,J.height,w.format,w.type);for(let _e of w.layerUpdates){let ft=J.data.subarray(_e*je/J.data.BYTES_PER_ELEMENT,(_e+1)*je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,J.width,J.height,1,ue,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,J.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,ue,N,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,ue,N,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&he&&t.texStorage2D(n.TEXTURE_2D,Ke,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)J=de[ae],w.format!==ai?ue!==null?ce?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,te,J.width,J.height,0,J.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,ue,N,J.data):t.texImage2D(n.TEXTURE_2D,ae,te,J.width,J.height,0,ue,N,J.data)}else if(w.isDataArrayTexture)if(ce){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,te,ee.width,ee.height,ee.depth),Ie)if(w.layerUpdates.size>0){let ae=kd(ee.width,ee.height,w.format,w.type);for(let Ne of w.layerUpdates){let je=ee.data.subarray(Ne*ae/ee.data.BYTES_PER_ELEMENT,(Ne+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,ue,N,je)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(w.isData3DTexture)ce?(he&&t.texStorage3D(n.TEXTURE_3D,Ke,te,ee.width,ee.height,ee.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(w.isFramebufferTexture){if(he)if(ce)t.texStorage2D(n.TEXTURE_2D,Ke,te,ee.width,ee.height);else{let ae=ee.width,Ne=ee.height;for(let je=0;je<Ke;je++)t.texImage2D(n.TEXTURE_2D,je,te,ae,Ne,0,ue,N,null),ae>>=1,Ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),d.add(w),ae.onpaint=Ne=>{let je=Ne.changedElements;for(let _e of d)je.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let je=n.RGBA,_e=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,_e,ft,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ce&&he){let ae=We(de[0]);t.texStorage2D(n.TEXTURE_2D,Ke,te,ae.width,ae.height)}for(let ae=0,Ne=de.length;ae<Ne;ae++)J=de[ae],ce?Ie&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,N,J):t.texImage2D(n.TEXTURE_2D,ae,te,ue,N,J);w.generateMipmaps=!1}else if(ce){if(he){let ae=We(ee);t.texStorage2D(n.TEXTURE_2D,Ke,te,ae.width,ae.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,N,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,ue,N,ee);_(w)&&w.mipmapsAutoUpdate===!0&&h(se),pe.__version=le.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ln(C,w,W){if(w.image.length!==6)return;let se=gt(C,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let le=i.get(ne);if(ne.version!==le.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let pe=Je.getPrimaries(Je.workingColorSpace),Z=w.colorSpace===_s?null:Je.getPrimaries(w.colorSpace),ee=w.colorSpace===_s||pe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ue&&!N?te[_e]=M(w.image[_e],!0,s.maxCubemapSize):te[_e]=N?w.image[_e].image:w.image[_e],te[_e]=Ue(w,te[_e]);let J=te[0],de=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),he=T(w.internalFormat,de,ce,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,Ke=le.__version===void 0||se===!0,ae=ne.dataReady,Ne=E(w,J);ot(n.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(he=v(w.format===bs,w.type),Ke)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,J.width,J.height,0,de,ce,null)}else if(ue){Ie&&Ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,J.width,J.height);for(let _e=0;_e<6;_e++){je=te[_e].mipmaps;for(let ft=0;ft<je.length;ft++){let Zt=je[ft];w.format!==ai?de!==null?Ie?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Zt.width,Zt.height,de,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,he,Zt.width,Zt.height,0,Zt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Zt.width,Zt.height,de,ce,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,he,Zt.width,Zt.height,0,de,ce,Zt.data)}}}else{if(je=w.mipmaps,Ie&&Ke){je.length>0&&Ne++;let _e=We(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(N){Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,de,ce,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,te[_e].width,te[_e].height,0,de,ce,te[_e].data);for(let ft=0;ft<je.length;ft++){let Ps=je[ft].image[_e].image;Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,Ps.width,Ps.height,de,ce,Ps.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,he,Ps.width,Ps.height,0,de,ce,Ps.data)}}else{Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,ce,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,ce,te[_e]);for(let ft=0;ft<je.length;ft++){let Zt=je[ft];Ie?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,de,ce,Zt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,he,de,ce,Zt.image[_e])}}}_(w)&&w.mipmapsAutoUpdate===!0&&h(n.TEXTURE_CUBE_MAP),le.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,W,se,ne,le){let pe=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),ee=T(W.internalFormat,pe,Z,W.normalized,W.colorSpace),ue=i.get(w),N=i.get(W);if(N.__renderTarget=w,!ue.__hasExternalTextures){let te=Math.max(1,w.width>>le),J=Math.max(1,w.height>>le);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,le,ee,te,J,w.depth,0,pe,Z,null):t.texImage2D(ne,le,ee,te,J,0,pe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ne,N.__webglTexture,0,St(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ne,N.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(C,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let se=w.depthTexture,ne=se&&se.isDepthTexture?se.type:null,le=v(w.stencilBuffer,ne),pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(w),le,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,C)}else{let se=w.textures;for(let ne=0;ne<se.length;ne++){let le=se[ne],pe=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),ee=T(le.internalFormat,pe,Z,le.normalized,le.colorSpace);xe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(w),ee,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(C,w,W){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(w.depthTexture);ne.__renderTarget=w;let le=se?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),se?ge(w.depthTexture,0):oe(w.depthTexture,0);let pe=ne.__webglTexture,Z=St(w),ee=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=w.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===rs)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else if(w.depthTexture.format===bs)xe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ee,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jn(C){let w=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=se}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)$t(w.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?$t(w.__webglFramebuffer[0],C,0):$t(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=n.createRenderbuffer(),Pi(w.__webglDepthbuffer[se],C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Pi(w.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $n(C,w,W){let se=i.get(C);w!==void 0&&wt(se.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Jn(C)}function Zn(C){let w=C.texture,W=i.get(C),se=i.get(w);C.addEventListener("dispose",O),L(C);let ne=C.textures,le=C.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=w.version,a.memory.textures++),le){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let ee=0;ee<w.mipmaps.length;ee++)W.__webglFramebuffer[Z][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)W.__webglFramebuffer[Z]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Z=0,ee=ne.length;Z<ee;Z++){let ue=i.get(ne[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<ne.length;Z++){let ee=ne[Z];W.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let ue=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=T(ee.internalFormat,ue,N,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),J=St(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),ot(n.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)wt(W.__webglFramebuffer[Z][ee],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else wt(W.__webglFramebuffer[Z],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);_(w)?h(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,ee=ne.length;Z<ee;Z++){let ue=ne[Z],N=i.get(ue),te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),ot(te,ue),wt(W.__webglFramebuffer,C,ue,n.COLOR_ATTACHMENT0+Z,te,0),_(ue)&&h(te)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),ot(Z,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)wt(W.__webglFramebuffer[ee],C,w,n.COLOR_ATTACHMENT0,Z,ee);else wt(W.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,Z,0);_(w)?h(Z):w.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Jn(C)}function B(C){let w=C.textures;for(let W=0,se=w.length;W<se;W++){let ne=w[W];if(_(ne)&&ne.mipmapsAutoUpdate===!0){let le=y(C),pe=i.get(ne).__webglTexture;t.bindTexture(le,pe),h(le),t.unbindTexture()}}}let Qn=[];function Mt(C){if(C.samples>0){if(xe(C)===!1){let w=C.textures,W=C.width,se=C.height,ne=n.COLOR_BUFFER_BIT,le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(C),Z=w.length>1;if(Z)for(let ue=0;ue<w.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<w.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let N=i.get(w[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,ne,n.NEAREST),c===!0&&(Qn.length=0,Qn.push(n.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<w.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let N=i.get(w[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function St(C){return Math.min(s.maxSamples,C.samples)}function xe(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ue(C,w){let W=C.colorSpace,se=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Sn&&W!==_s&&(Je.getTransfer(W)===ht?(se!==ai||ne!==Un)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",W)),w}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=$,this.getTextureUnits=ie,this.setTextureUnits=ye,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=Re,this.setTextureCube=ge,this.rebindTextures=$n,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Jn,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xe,this.dispose=k}function YS(n,e){function t(i,s=_s){let r,a=Je.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return n.BYTE;if(i===vd)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Sd)return n.ALPHA;if(i===Ed)return n.RGB;if(i===ai)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===th)return n.RED_INTEGER;if(i===Vs)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===ac||i===oc||i===cc||i===lc)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===ah||i===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===lh||i===hh||i===uh||i===dh||i===hc||i===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===lh)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uh)return r.COMPRESSED_R11_EAC;if(i===dh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hc)return r.COMPRESSED_RG11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ph||i===mh||i===gh||i===xh||i===bh||i===_h||i===vh||i===yh||i===Mh||i===Sh||i===Eh||i===Th||i===wh||i===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ph)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Th)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rh||i===Ch||i===Ph)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rh)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ih||i===Lh||i===uc||i===Dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ih)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function QS(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Fd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,_,h){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,h)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),_=M.envMap,h=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(h)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(r0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eE(n,e,t,i){let s={},r={};function a(M,_){let h=_.program;i.uniformBlockBinding(M,h,s[M.id])}function o(M,_){let h=s[M.id];h===void 0&&(x(M),h=c(M),s[M.id]=h,M.addEventListener("dispose",g));let y=_.program;i.updateUBOMapping(M,y);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let _=n.createBuffer(),h=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,h,y),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(M){let _=s[M.id],h=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,v=h.length;T<v;T++){let E=h[T];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)u(E[L],T,L,y);else u(E,T,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,_,h,y){if(f(M,_,h,y)===!0){let T=M.__offset,v=M.value;if(Array.isArray(v)){let E=0;for(let L=0;L<v.length;L++){let R=v[L],P=S(R,!0);d(R,M.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,_,h){typeof M=="number"||typeof M=="boolean"?_[h]=M:M.isMatrix3?(_[h]=M.elements[0],_[h+1]=M.elements[1],_[h+2]=M.elements[2],_[h+3]=0,_[h+4]=M.elements[3],_[h+5]=M.elements[4],_[h+6]=M.elements[5],_[h+7]=0,_[h+8]=M.elements[6],_[h+9]=M.elements[7],_[h+10]=M.elements[8],_[h+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-h),h):M.toArray(_,h)}function f(M,_,h,y){let T=M.value,v=_+"_"+h;if(Array.isArray(T)){y[v]===void 0&&(y[v]=[]);let E=y[v],L=!1;for(let R=0;R<T.length;R++)p(T[R],E,R)===!0&&(L=!0);return L}return p(T,y,v)}function p(M,_,h){if(_[h]===void 0)return typeof M=="number"||typeof M=="boolean"?_[h]=M:ArrayBuffer.isView(M)?_[h]=M.slice():_[h]=M.clone(),!0;{let y=_[h];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return _[h]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function x(M){let _=M.uniforms,h=0,y=16;for(let v=0,E=_.length;v<E;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,P=L.length;R<P;R++){let O=L[R],F=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(_[v])||Array.isArray(O.value),k=h;for(let z=0,Q=F.length;z<Q;z++){let X=F[z],$=S(X,I),ie=h%y,ye=ie%$.boundary,De=ie+ye;h+=ye,De!==0&&y-De<$.storage&&(h+=y-De),z===0&&(k=h),h+=$.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((h-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let T=h%y;return T>0&&(h+=y-T),M.__size=h,M.__cache={},this}function S(M,_){let h={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(h.boundary=4,h.storage=4):M.isVector2?(h.boundary=8,h.storage=8):M.isVector3||M.isColor?(h.boundary=16,h.storage=12):M.isVector4?(h.boundary=16,h.storage=16):M.isMatrix3?(h.boundary=16,h.storage=48):M.isMatrix4?(h.boundary=16,h.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(h.boundary=16,h.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(h.boundary=16,h.storage=Math.ceil(h.storage/16)*16),h}function g(M){let _=M.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function nE(){return ki===null&&(ki=new Ta(tE,16,16,Vs,Ti),ki.name="DFG_LUT",ki.minFilter=Xt,ki.magFilter=Xt,ki.wrapS=ti,ki.wrapT=ti,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var __,v_,y_,M_,S_,E_,T_,w_,A_,R_,C_,P_,I_,L_,D_,N_,F_,U_,O_,k_,B_,z_,H_,G_,V_,W_,q_,X_,j_,K_,Y_,J_,$_,Z_,Q_,ev,tv,nv,iv,sv,rv,av,ov,cv,lv,hv,uv,dv,fv,pv,mv,gv,xv,bv,_v,vv,yv,Mv,Sv,Ev,Tv,wv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Fv,Uv,Ov,kv,Bv,zv,Hv,Gv,Vv,Wv,qv,Xv,jv,Kv,Yv,Jv,$v,Zv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,hy,uy,dy,fy,py,my,gy,xy,by,_y,vy,yy,My,Sy,Ey,Ty,wy,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Fy,Uy,Oy,ky,By,zy,Hy,Gy,Vy,Wy,qy,Xy,jy,Ky,Yy,Jy,$y,Ye,ve,Bi,Oh,Zy,Jg,xc,Rg,sM,rM,$g,Zg,aM,oM,cM,Bh,_M,Qg,e0,t0,n0,i0,s0,Lg,Dg,Ng,Fg,Ug,Gd,Vd,Wd,zd,Ha,cS,lS,Bg,fS,kh,_S,yS,SS,TS,AS,PS,Xd,jd,kS,GS,VS,WS,qS,Kg,mc,Hd,JS,$S,Kd,Yd,ZS,r0,tE,ki,Ga,_c=Ls(()=>{Bd();Bd();__=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,w_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L_=`#ifdef USE_IRIDESCENCE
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
#endif`,D_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G_=`#define PI 3.141592653589793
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
} // validated`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`uniform sampler2D dfgLUT;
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
}`,xv=`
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Av=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform float backgroundBlurriness;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Xy=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:y_,alphamap_pars_fragment:M_,alphatest_fragment:S_,alphatest_pars_fragment:E_,aomap_fragment:T_,aomap_pars_fragment:w_,batching_pars_vertex:A_,batching_vertex:R_,begin_vertex:C_,beginnormal_vertex:P_,bsdfs:I_,iridescence_fragment:L_,bumpmap_pars_fragment:D_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:O_,color_fragment:k_,color_pars_fragment:B_,color_pars_vertex:z_,color_vertex:H_,common:G_,defaultnormal_vertex:V_,displacementmap_pars_vertex:W_,displacementmap_vertex:q_,emissivemap_fragment:X_,emissivemap_pars_fragment:j_,colorspace_fragment:K_,colorspace_pars_fragment:Y_,envmap_fragment:J_,envmap_common_pars_fragment:$_,envmap_pars_fragment:Z_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:hv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:cv,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:bv,lights_fragment_end:_v,lightprobes_pars_fragment:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Ev,map_fragment:Tv,map_pars_fragment:wv,map_particle_fragment:Av,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Fv,normal_fragment_begin:Uv,normal_fragment_maps:Ov,normal_pars_fragment:kv,normal_pars_vertex:Bv,normal_vertex:zv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:qv,opaque_fragment:Xv,packing:jv,premultiplied_alpha_fragment:Kv,project_vertex:Yv,dithering_fragment:Jv,dithering_pars_fragment:$v,roughnessmap_fragment:Zv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:ay,skinnormal_vertex:oy,specularmap_fragment:cy,specularmap_pars_fragment:ly,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:dy,transmission_pars_fragment:fy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:by,background_frag:_y,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:My,cube_frag:Sy,depth_vert:Ey,depth_frag:Ty,distance_vert:wy,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:Uy,meshmatcap_frag:Oy,meshnormal_vert:ky,meshnormal_frag:By,meshphong_vert:zy,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Wy,meshtoon_frag:qy,points_vert:Xy,points_frag:jy,shadow_vert:Ky,shadow_frag:Yy,sprite_vert:Jy,sprite_frag:$y},ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Bi={basic:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:_n([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:_n([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:_n([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:_n([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:_n([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:_n([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:_n([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:_n([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:_n([ve.common,ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:_n([ve.lights,ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Bi.physical={uniforms:_n([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};Oh={r:0,b:0,g:0},Zy=new Ge,Jg=new Ve;Jg.set(-1,0,0,0,1,0,0,0,1);xc=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Pr});r.uniforms.tEquirect.value=t;let a=new Se(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=Xt),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Rg=256,sM=3,rM=20,$g=256,Zg=16,aM=3,oM=new D,cM=new Te,Bh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new Se(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=oM}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(cM));let g=new Ia(i,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=x,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rg,Ld(e))}_fromTexture(e,t){e.mapping===Lr||e.mapping===Fa?this._setSize(e.image.length===0?Rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Cg(e,!1,!1),i=Math.log2(e)-sM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lr||e.mapping===Fa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lM(),this._integrationMaterial=hM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-aM)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/($g*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};_M={[dd]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};Qg=new jt,e0=new ls(1,1),t0=new Go(1),n0=new Do,i0=new Dl,s0=new Ho,Lg=[],Dg=[],Ng=new Float32Array(16),Fg=new Float32Array(9),Ug=new Float32Array(4);Gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},Vd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aS(t.type)}},Wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},zd=/(\w+)(\])?(\[|\.)?/g;Ha=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);oS(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};cS=37297,lS=0;Bg=new Ve;fS={[dd]:"Linear",[fd]:"Reinhard",[pd]:"Cineon",[Na]:"ACESFilmic",[gd]:"AgX",[xd]:"Neutral",[md]:"Custom"};kh=new D;_S=/^[ \t]*#include +<([\w\d./]+)>/gm;yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;SS={[sc]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};TS={[Fa]:"ENVMAP_MODE_REFRACTION"};AS={[rc]:"ENVMAP_BLENDING_MULTIPLY",[og]:"ENVMAP_BLENDING_MIX",[cg]:"ENVMAP_BLENDING_ADD"};PS=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jd(e),t.set(e,i)),i}},jd=class{constructor(e){this.id=PS++,this.code=e,this.usedTimes=0}};kS=0;GS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`,WS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],qS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kg=new Ge,mc=new D,Hd=new D;JS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$S=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Di({vertexShader:JS,fragmentShader:$S,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Se(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yd=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,x=null,S=typeof XRWebGLBinding<"u",g=new Kd,m={},M=t.getContextAttributes(),_=null,h=null,y=[],T=[],v=new ze,E=null,L=null,R=new Lt;R.viewport=new pt;let P=new Lt;P.viewport=new pt;let O=[R,P],F=new Xl,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=y[Y];return oe===void 0&&(oe=new ya,y[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=y[Y];return oe===void 0&&(oe=new ya,y[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=y[Y];return oe===void 0&&(oe=new ya,y[Y]=oe),oe.getHandSpace()};function H(Y){let oe=T.indexOf(Y.inputSource);if(oe===-1)return;let be=y[oe];be!==void 0&&(be.update(Y.inputSource,Y.frame,l||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<y.length;Y++){let oe=T[Y];oe!==null&&(T[Y]=null,y[Y].disconnect(oe))}I=null,k=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(_),p=null,f=null,d=null,s=null,h=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Re=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?bs:rs,Re=M.stencil?Nr:Ei);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),h=new Vn(f.textureWidth,f.textureHeight,{format:ai,type:Un,depthTexture:new ls(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),h=new Vn(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}h.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let oe=0;oe<Y.removed.length;oe++){let be=Y.removed[oe],Re=T.indexOf(be);Re>=0&&(T[Re]=null,y[Re].disconnect(be))}for(let oe=0;oe<Y.added.length;oe++){let be=Y.added[oe],Re=T.indexOf(be);if(Re===-1){for(let ke=0;ke<y.length;ke++)if(ke>=T.length){T.push(be),Re=ke;break}else if(T[ke]===null){T[ke]=be,Re=ke;break}if(Re===-1)break}let ge=y[Re];ge&&ge.connect(be)}}function X(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(be=g.depthFar)),F.near=P.near=R.near=oe,F.far=P.far=R.far=be,(I!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,k=F.far),F.layers.mask=Y.layers.mask|6,R.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Re=Y.parent,ge=F.cameras;X(F,Re);for(let ke=0;ke<ge.length;ke++)X(ge[ke],Re);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,F,Re)};function $(Y,oe,be){be===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return m[Y]};let ie=null;function ye(Y,oe){if(u=oe.getViewerPose(l||a),x=oe,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let Re=!1;be.length!==F.cameras.length&&(F.cameras.length=0,Re=!0);for(let Fe=0;Fe<be.length;Fe++){let ot=be[Fe],gt=null;if(p!==null)gt=p.getViewport(ot);else{let rn=d.getViewSubImage(f,ot);gt=rn.viewport,Fe===0&&(e.setRenderTargetTextures(h,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(h))}let tt=O[Fe];tt===void 0&&(tt=new Lt,tt.layers.enable(Fe),tt.viewport=new pt,O[Fe]=tt),tt.matrix.fromArray(ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(gt.x,gt.y,gt.width,gt.height),Fe===0&&(F.matrix.copy(tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Re===!0&&F.cameras.push(tt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Fe=d.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(ge&&ge.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<be.length;Fe++){let ot=be[Fe].camera;if(ot){let gt=m[ot];gt||(gt=new Vo,m[ot]=gt);let tt=d.getCameraImage(ot);gt.sourceTexture=tt}}}}for(let be=0;be<y.length;be++){let Re=T[be],ge=y[be];Re!==null&&ge!==void 0&&ge.update(Re,oe,l||a)}ie&&ie(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}let De=new Yg;De.setAnimationLoop(ye),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},ZS=new Ge,r0=new Ve;r0.set(-1,0,0,0,1,0,0,0,1);tE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;Ga=class{constructor(e={}){let{canvas:t=vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Un}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=p,g=new Set([ih,nh,th]),m=new Set([Un,Ei,ka,Nr,Zl,Ql]),M=new Uint32Array(4),_=new Int32Array(4),h={textures:[],min:[],max:[],resolution:[]},y=null,T=null,v=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,F=null,I=null,k=null;this._outputColorSpace=lt;let H=0,z=0,Q=null,X=-1,$=null,ie=new pt,ye=new pt,De=null,Y=new Te(0),oe=0,be=t.width,Re=t.height,ge=1,ke=null,Tt=null,Fe=new pt(0,0,be,Re),ot=new pt(0,0,be,Re),gt=!1,tt=new zs,rn=new Nl,Wt=!1,Ln=!1,wt=new Ge,Pi=new D,$t=new pt,Jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function Zn(){return Q===null?ge:1}let B=i;function Qn(A,U){return t.getContext(A,U)}let Mt,St,xe,qt,Ue,We,C,w,W,se,ne,le,pe,Z,ee,ue,N,te,J,de,ce,he,Ie;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let U="webgl2";if(B=Qn(U,A),B===null)throw Qn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(A){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Be("WebGLRenderer: "+A.message),A}function Ke(){Mt=new fM(B),Mt.init(),ce=new YS(B,Mt),St=new nM(B,Mt,e,ce),xe=new jS(B,Mt),St.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),F=B.createFramebuffer(),I=B.createFramebuffer(),k=B.createFramebuffer(),qt=new gM(B),Ue=new DS,We=new KS(B,Mt,xe,Ue,St,ce,qt),C=new dM(R),w=new b_(B),he=new eM(B,w),W=new pM(B,w,qt,he),se=new bM(B,W,w,he,qt),te=new xM(B,St,We),ee=new iM(Ue),ne=new LS(R,C,Mt,St,he,ee),le=new QS(R,Ue),pe=new FS,Z=new HS(Mt),N=new Qy(R,C,xe,se,x,c),ue=new XS(R,se,St),Ie=new eE(B,qt,St,xe),J=new tM(B,Mt,qt),de=new mM(B,Mt,qt),qt.programs=ne.programs,R.capabilities=St,R.extensions=Mt,R.properties=Ue,R.renderLists=pe,R.shadowMap=ue,R.state=xe,R.info=qt}S!==Un&&(L=new vM(S,t.width,t.height,o,s,r));let ae=new Yd(R,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(be,Re,!1))},this.getSize=function(A){return A.set(be,Re)},this.setSize=function(A,U,j=!0){if(ae.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,Re=U,t.width=Math.floor(A*ge),t.height=Math.floor(U*ge),j===!0&&(t.style.width=A+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(be*ge,Re*ge).floor()},this.setDrawingBufferSize=function(A,U,j){be=A,Re=U,ge=j,t.width=Math.floor(A*j),t.height=Math.floor(U*j),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(S===Un){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,U,j,V){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,U,j,V),xe.viewport(ie.copy(Fe).multiplyScalar(Zn()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,U,j,V){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,U,j,V),xe.scissor(ye.copy(ot).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){xe.setScissorTest(gt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){Tt=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,j=!0){let V=0;if(A){let q=!1;if(Q!==null){let me=Q.texture.format;q=g.has(me)}if(q){let me=Q.texture.type,Ee=m.has(me),fe=N.getClearColor(),Me=N.getClearAlpha(),Ce=fe.r,Xe=fe.g,nt=fe.b;Ee?(M[0]=Ce,M[1]=Xe,M[2]=nt,M[3]=Me,B.clearBufferuiv(B.COLOR,0,M)):(_[0]=Ce,_[1]=Xe,_[2]=nt,_[3]=Me,B.clearBufferiv(B.COLOR,0,_))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),N.dispose(),pe.dispose(),Z.dispose(),We.dispose(),Ue.dispose(),C.dispose(),se.dispose(),W.dispose(),he.dispose(),Ie.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gp),ae.removeEventListener("sessionend",Vp),lr.stop()};function Ne(A){A.preventDefault(),Lo("WebGLRenderer: Context Lost."),P=!0}function je(){Lo("WebGLRenderer: Context Restored."),P=!1;let A=qt.autoReset,U=ue.enabled,j=ue.autoUpdate,V=ue.needsUpdate,q=ue.type;Ke(),qt.autoReset=A,ue.enabled=U,ue.autoUpdate=j,ue.needsUpdate=V,ue.type=q}function _e(A){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let U=A.target;U.removeEventListener("dispose",ft),Zt(U)}function Zt(A){Ps(A),Ue.remove(A)}function Ps(A){let U=Ue.get(A).programs;U!==void 0&&(U.forEach(function(j){ne.releaseProgram(j)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,j,V,q,me){U===null&&(U=Jn);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,fe=cb(A,U,j,V,q);xe.setMaterial(V,Ee);let Me=j.index,Ce=1;if(V.wireframe===!0){if(Me=W.getWireframeAttribute(j),Me===void 0)return;Ce=2}let Xe=j.drawRange,nt=j.attributes.position,we=Xe.start*Ce,it=(Xe.start+Xe.count)*Ce;me!==null&&(we=Math.max(we,me.start*Ce),it=Math.min(it,(me.start+me.count)*Ce)),Me!==null?(we=Math.max(we,0),it=Math.min(it,Me.count)):nt!=null&&(we=Math.max(we,0),it=Math.min(it,nt.count));let Ot=it-we;if(Ot<0||Ot===1/0)return;he.setup(q,V,fe,j,Me);let vt,xt=J;if(Me!==null&&(vt=w.get(Me),xt=de,xt.setIndex(vt)),q.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*Zn()),xt.setMode(B.LINES)):xt.setMode(B.TRIANGLES);else if(q.isLine){let fn=V.linewidth;fn===void 0&&(fn=1),xe.setLineWidth(fn*Zn()),q.isLineSegments?xt.setMode(B.LINES):q.isLineLoop?xt.setMode(B.LINE_LOOP):xt.setMode(B.LINE_STRIP)}else q.isPoints?xt.setMode(B.POINTS):q.isSprite&&xt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let fn=q._multiDrawStarts,Ae=q._multiDrawCounts,yn=q._multiDrawCount,ct=Me?w.get(Me).bytesPerElement:1,hr=Ue.get(V).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)hr.setValue(B,"_gl_DrawID",pn),xt.render(fn[pn]/ct,Ae[pn])}else if(q.isInstancedMesh)xt.renderInstances(we,Ot,q.count);else if(j.isInstancedBufferGeometry){let fn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,fn);xt.renderInstances(we,Ot,Ae)}else xt.render(we,Ot)};function Hp(A,U,j,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),Wt===!0&&ee.setState(A,j,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=wn,A.needsUpdate=!0,_o(A,U,V),A.side=si,A.needsUpdate=!0,_o(A,U,V),A.side=tn):_o(A,U,V)}this.compile=function(A,U,j=null){j===null&&(j=A),O!==null&&O.renderStart(A,U,j),T=Z.get(j),T.init(U),E.push(T),j.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),A!==j&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),Ln=this.localClippingEnabled,Wt=ee.init(this.clippingPlanes,Ln),Wt===!0&&ee.setGlobalState(this.clippingPlanes,U),O!==null&&ue.render(T.state.shadowsArray,j,U);let V=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){let fe=me[Ee];Hp(fe,j,U,q),V.add(fe)}else Hp(me,j,U,q),V.add(me)}),T=E.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,U,j=null){let V=this.compile(A,U,j);return new Promise(q=>{function me(){if(V.forEach(function(Ee){let Me=Ue.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Ee)}),V.size===0){q(A);return}setTimeout(me,10)}Mt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Eu=null;function ab(A){Eu&&Eu(A)}function Gp(){lr.stop()}function Vp(){lr.start()}let lr=new Yg;lr.setAnimationLoop(ab),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(A){Eu=A,ae.setAnimationLoop(A),A===null?lr.stop():lr.start()},ae.addEventListener("sessionstart",Gp),ae.addEventListener("sessionend",Vp),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(A,U);let j=ae.enabled===!0&&ae.isPresenting===!0,V=L!==null&&(Q===null||j)&&L.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,Q),T=Z.get(A,E.length),T.init(U),T.state.textureUnits=We.getTextureUnits(),E.push(T),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?rn.setFromArrayCamera(U):tt.setFromProjectionMatrix(wt,ni,U.reversedDepth),Ln=this.localClippingEnabled,Wt=ee.init(this.clippingPlanes,Ln),y=pe.get(A,v.length),y.init(),v.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&Tu(Ee,U,-1/0,R.sortObjects)}Tu(A,U,0,R.sortObjects),y.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&y.sort(ke,Tt),$n=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,$n&&N.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&ee.beginShadows();let q=T.state.shadowsArray;if(ue.render(q,A,U),Wt===!0&&ee.endShadows(),(V&&L.hasRenderPass())===!1){let Ee=y.opaque,fe=y.transmissive;if(T.setupLights(),U.isArrayCamera){let Me=U.cameras;if(fe.length>0)for(let Ce=0,Xe=Me.length;Ce<Xe;Ce++){let nt=Me[Ce];qp(Ee,fe,A,nt)}$n&&N.render(A);for(let Ce=0,Xe=Me.length;Ce<Xe;Ce++){let nt=Me[Ce];Wp(y,A,nt,nt.viewport)}}else fe.length>0&&qp(Ee,fe,A,U),$n&&N.render(A),Wp(y,A,U)}Q!==null&&z===0&&(We.updateMultisampleRenderTarget(Q),We.updateRenderTargetMipmap(Q)),V&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),he.resetDefaultState(),X=-1,$=null,E.pop(),E.length>0?(T=E[E.length-1],We.setTextureUnits(T.state.textureUnits),Wt===!0&&ee.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?y=v[v.length-1]:y=null,O!==null&&O.renderEnd()};function Tu(A,U,j,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ee=U.isArrayCamera?rn:tt;if(!A.frustumCulled||A.intersectsFrustum(Ee)){V&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let fe=se.update(A),Me=A.material;Me.visible&&y.push(A,fe,Me,j,$t.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ee=U.isArrayCamera?rn:tt;if(!A.frustumCulled||A.intersectsFrustum(Ee)){let fe=se.update(A),Me=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(Me)){let Ce=fe.groups;for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){let we=Ce[Xe],it=Me[we.materialIndex];it&&it.visible&&y.push(A,fe,it,j,$t.z,we,U)}}else Me.visible&&y.push(A,fe,Me,j,$t.z,null,U)}}}let me=A.children;for(let Ee=0,fe=me.length;Ee<fe;Ee++)Tu(me[Ee],U,j,V)}function Wp(A,U,j,V){let{opaque:q,transmissive:me,transparent:Ee}=A;T.setupLightsView(j),Wt===!0&&ee.setGlobalState(R.clippingPlanes,j),V&&xe.viewport(ie.copy(V)),q.length>0&&Xc(q,U,j),me.length>0&&Xc(me,U,j),Ee.length>0&&Xc(Ee,U,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function qp(A,U,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let we=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Vn(1,1,{generateMipmaps:!0,type:we?Ti:Un,minFilter:ri,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let me=T.state.transmissionRenderTarget[V.id],Ee=V.viewport||ie;me.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(Y),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),$n&&N.render(j);let Xe=R.toneMapping;R.toneMapping=Ui;let nt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Wt===!0&&ee.setGlobalState(R.clippingPlanes,V),Xc(A,j,V),We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let it=0,Ot=U.length;it<Ot;it++){let vt=U[it],{object:xt,geometry:fn,material:Ae,group:yn}=vt;if(Ae.side===tn&&xt.layers.test(V.layers)){let ct=Ae.side;Ae.side=wn,Ae.needsUpdate=!0,Xp(xt,j,V,fn,Ae,yn),Ae.side=ct,Ae.needsUpdate=!0,we=!0}}we===!0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me))}R.setRenderTarget(fe,Me,Ce),R.setClearColor(Y,oe),nt!==void 0&&(V.viewport=nt),R.toneMapping=Xe}function Xc(A,U,j){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){let Ee=A[q],{object:fe,geometry:Me,group:Ce}=Ee,Xe=Ee.material;Xe.allowOverride===!0&&V!==null&&(Xe=V),fe.layers.test(j.layers)&&Xp(fe,U,j,Me,Xe,Ce)}}function Xp(A,U,j,V,q,me){O!==null&&q.isNodeMaterial&&O.setObject(A,q),A.onBeforeRender(R,U,j,V,q,me),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(R,U,j,V,A,me),q.transparent===!0&&q.side===tn&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,R.renderBufferDirect(j,U,V,q,A,me),q.side=si,q.needsUpdate=!0,R.renderBufferDirect(j,U,V,q,A,me),q.side=tn):R.renderBufferDirect(j,U,V,q,A,me),A.onAfterRender(R,U,j,V,q,me)}function jp(A){let U=0;for(let j of A)j.texture!==null&&U++;return U}function _o(A,U,j){U.isScene!==!0&&(U=Jn);let V=Ue.get(A),q=T.state.lights,me=T.state.shadowsArray,Ee=q.state.version,fe=ne.getParameters(A,q.state,me,U,j,T.state.lightProbeGridArray),Me=ne.getProgramCacheKey(fe),Ce=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Xe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=C.get(A.envMap||V.environment,Xe),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",ft),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let nt=Ce.get(Me);if(nt!==void 0){if(V.currentProgram===nt&&V.lightsStateVersion===Ee)return Yp(A,fe),nt}else fe.uniforms=ne.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,j,fe),A.onBeforeCompile(fe,R),nt=ne.acquireProgram(fe,Me),Ce.set(Me,nt),V.uniforms=fe.uniforms;let we=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(we.clippingPlanes=ee.uniform),Yp(A,fe),V.needsLights=hb(A),V.lightsStateVersion=Ee,V.needsLights&&(we.ambientLightColor.value=q.state.ambient,we.lightProbe.value=q.state.probe,we.sunLights.value=q.state.sun,we.sunLightShadows.value=q.state.sunShadow,we.directionalLights.value=q.state.directional,we.directionalLightShadows.value=q.state.directionalShadow,we.spotLights.value=q.state.spot,we.spotLightShadows.value=q.state.spotShadow,we.rectAreaLights.value=q.state.rectArea,we.ltc_1.value=q.state.rectAreaLTC1,we.ltc_2.value=q.state.rectAreaLTC2,we.pointLights.value=q.state.point,we.pointLightShadows.value=q.state.pointShadow,we.hemisphereLights.value=q.state.hemi,we.sunShadowMatrix.value=q.state.sunShadowMatrix,we.sunShadowCascade.value=q.state.sunShadowCascade,we.directionalShadowMatrix.value=q.state.directionalShadowMatrix,we.spotLightMatrix.value=q.state.spotLightMatrix,we.spotLightMap.value=q.state.spotLightMap,we.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=jp(T.state.lightProbeGridArray),V.currentProgram=nt,V.uniformsList=null,nt}function ob(A,U,j,V,q){let me=Ue.get(A),Ee=me.currentProgram.id+","+V+","+q,fe=me.programVariants.get(Ee);return fe===void 0?(fe=_o(A,U,j),me.programVariants.set(Ee,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=q),fe}function Kp(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ha.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Yp(A,U){let j=Ue.get(A);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function cb(A,U,j,V,q){U.isScene!==!0&&(U=Jn),We.resetTextureUnits();let me=U.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,fe=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Je.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=C.get(V.envMap||Ee,Me),Xe=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,nt=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!j.morphAttributes.position,it=!!j.morphAttributes.normal,Ot=!!j.morphAttributes.color,vt=Ui;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=R.toneMapping);let xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,fn=xt!==void 0?xt.length:0,Ae=Ue.get(V),yn=T.state.lights;if(Wt===!0&&(Ln===!0||A!==$)){let At=A===$&&V.id===X;ee.setState(V,A,At)}let ct=!1,hr=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==yn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ce||V.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Xe||Ae.vertexTangents!==nt||Ae.morphTargets!==we||Ae.morphNormals!==it||Ae.morphColors!==Ot||Ae.morphTargetsCount!==fn||Ae.numLightProbeGrids!==jp(T.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==fe||Ae.toneMapping!==vt)&&(hr=!0):(ct=!0,Ae.__version=V.version);let pn=Ae.currentProgram;(ct===!0||hr===!0)&&(pn=hr===!0?ob(V,U,q,fe,vt):_o(V,U,q),O&&V.isNodeMaterial&&O.onUpdateProgram(V,pn,Ae));let jc=!1,Is=!1,ur=!1,at=pn.getUniforms(),an=Ae.uniforms;if(xe.useProgram(pn.program)&&(jc=!0,Is=!0,ur=!0),V.id!==X&&(X=V.id,Is=!0),jc||$!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",A.projectionMatrix),at.setValue(B,"viewMatrix",A.matrixWorldInverse);let Qt=at.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,Pi.setFromMatrixPosition(A.matrixWorld)),St.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&at.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Is=!0,ur=!0)}if(Ae.needsLights&&(yn.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",yn.state.sunShadowMap,We),yn.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,We),yn.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",yn.state.spotShadowMap,We),yn.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",yn.state.pointShadowMap,We)),q.isSkinnedMesh){at.setOptional(B,q,"bindMatrix"),at.setOptional(B,q,"bindMatrixInverse");let At=q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),at.setValue(B,"boneTexture",At.boneTexture,We))}q.isBatchedMesh&&(at.setOptional(B,q,"batchingTexture"),at.setValue(B,"batchingTexture",q._matricesTexture,We),at.setOptional(B,q,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",q._indirectTexture,We),at.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",q._colorsTexture,We));let bi=j.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&te.update(q,j,pn),(Is||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,at.setValue(B,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=nE()),Is){if(at.setValue(B,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&lb(an,ur),me&&V.fog===!0&&le.refreshFogUniforms(an,me),le.refreshMaterialUniforms(an,V,ge,Re,T.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let At=h,Qt=0;for(let Ji of T.state.lightProbeGridArray)Ji.texture!==null&&(At.textures[Qt]=Ji.texture,At.min[Qt]=Ji.boundingBox.min,At.max[Qt]=Ji.boundingBox.max,At.resolution[Qt]=Ji.resolution,Qt++);for(let Ji in At)At[Ji].length=Qt;an.probesSH.value=At.textures,an.probesMin.value=At.min,an.probesMax.value=At.max,an.probesResolution.value=At.resolution}Ha.upload(B,Kp(Ae),an,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ha.upload(B,Kp(Ae),an,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&at.setValue(B,"center",q.center),at.setValue(B,"modelViewMatrix",q.modelViewMatrix),at.setValue(B,"normalMatrix",q.normalMatrix),at.setValue(B,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let At=V.uniformsGroups;for(let Qt=0,Ji=At.length;Qt<Ji;Qt++){let $p=At[Qt];Ie.update($p,pn),Ie.bind($p,pn)}}return pn}function lb(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function hb(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,U,j){let V=Ue.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=U,Ue.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let j=Ue.get(A);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,j=0){Q=A,H=U,z=j;let V=null,q=!1,me=!1;if(A){let fe=Ue.get(A);if(fe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,fe.__webglFramebuffer),ie.copy(A.viewport),ye.copy(A.scissor),De=A.scissorTest,xe.viewport(ie),xe.scissor(ye),xe.setScissorTest(De),X=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(fe.__hasExternalTextures)We.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xe=A.depthTexture;if(fe.__boundDepthTexture!==Xe){if(Xe!==null&&Ue.has(Xe)&&(A.width!==Xe.image.width||A.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Ce=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?V=Ce[U][j]:V=Ce[U],q=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?V=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[j]:V=Ce,ie.copy(A.viewport),ye.copy(A.scissor),De=A.scissorTest}else ie.copy(Fe).multiplyScalar(ge).floor(),ye.copy(ot).multiplyScalar(ge).floor(),De=gt;if(j!==0&&(V=F),xe.bindFramebuffer(B.FRAMEBUFFER,V)&&xe.drawBuffers(A,V),xe.viewport(ie),xe.scissor(ye),xe.setScissorTest(De),q){let fe=Ue.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,j)}else if(me){let fe=U;for(let Me=0;Me<A.textures.length;Me++){let Ce=Ue.get(A.textures[Me]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,j,fe)}}else if(A!==null&&j!==0){let fe=Ue.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,j)}X=-1};function Jp(A){let U=Ue.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=St.textureFormatReadable(A.format),U.__typeReadable=St.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,j,V,q,me,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me){xe.bindFramebuffer(B.FRAMEBUFFER,Me);try{let Ce=A.textures[fe],Xe=Ce.format,nt=Ce.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let we=Jp(Ce);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&j>=0&&j<=A.height-q&&B.readPixels(U,j,V,q,ce.convert(Xe),ce.convert(nt),me)}finally{let Ce=Q!==null?Ue.get(Q).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,U,j,V,q,me,Ee,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee],Array.isArray(Me)&&(Me=Me[0])),Me)if(U>=0&&U<=A.width-V&&j>=0&&j<=A.height-q){xe.bindFramebuffer(B.FRAMEBUFFER,Me);let Ce=A.textures[fe],Xe=Ce.format,nt=Ce.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let we=Jp(Ce);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(U,j,V,q,ce.convert(Xe),ce.convert(nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ot=Q!==null?Ue.get(Q).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Ot);let vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Mg(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,it),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(it),B.deleteSync(vt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,j=0){let V=Math.pow(2,-j),q=Math.floor(A.image.width*V),me=Math.floor(A.image.height*V),Ee=U!==null?U.x:0,fe=U!==null?U.y:0;We.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Ee,fe,q,me),xe.unbindTexture()},this.copyTextureToTexture=function(A,U,j=null,V=null,q=0,me=0){let Ee,fe,Me,Ce,Xe,nt,we,it,Ot,vt=A.isCompressedTexture?A.mipmaps[me]:A.image;if(j!==null)Ee=j.max.x-j.min.x,fe=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Ce=j.min.x,Xe=j.min.y,nt=j.isBox3?j.min.z:0;else{let at=Math.pow(2,-q);Ee=Math.floor(vt.width*at),fe=Math.floor(vt.height*at),A.isDataArrayTexture?Me=vt.depth:A.isData3DTexture?Me=Math.floor(vt.depth*at):Me=1,Ce=0,Xe=0,nt=0}V!==null?(we=V.x,it=V.y,Ot=V.z):(we=0,it=0,Ot=0);let xt=ce.convert(U.format),fn=ce.convert(U.type),Ae;U.isData3DTexture?(We.setTexture3D(U,0),Ae=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Ae=B.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Ae=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let yn=xe.getParameter(B.UNPACK_ROW_LENGTH),ct=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),hr=xe.getParameter(B.UNPACK_SKIP_PIXELS),pn=xe.getParameter(B.UNPACK_SKIP_ROWS),jc=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,vt.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,nt);let Is=A.isDataArrayTexture||A.isData3DTexture,ur=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let at=Ue.get(A),an=Ue.get(U),bi=Ue.get(at.__renderTarget),At=Ue.get(an.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,bi.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Qt=0;Qt<Me;Qt++)Is&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,q,nt+Qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,me,Ot+Qt)),B.blitFramebuffer(Ce,Xe,Ce+Ee,Xe+fe,we,it,we+Ee,it+fe,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Ue.has(A)){let at=Ue.get(A),an=Ue.get(U);xe.bindFramebuffer(B.READ_FRAMEBUFFER,I),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let bi=0;bi<Me;bi++)Is?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,q,nt+bi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,q),ur?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,me,Ot+bi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,me),q!==0?B.blitFramebuffer(Ce,Xe,Ce+Ee,Xe+fe,we,it,we+Ee,it+fe,B.COLOR_BUFFER_BIT,B.NEAREST):ur?B.copyTexSubImage3D(Ae,me,we,it,Ot+bi,Ce,Xe,Ee,fe):B.copyTexSubImage2D(Ae,me,we,it,Ce,Xe,Ee,fe);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ur?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ae,me,we,it,Ot,Ee,fe,Me,xt,fn,vt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,me,we,it,Ot,Ee,fe,Me,xt,vt.data):B.texSubImage3D(Ae,me,we,it,Ot,Ee,fe,Me,xt,fn,vt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,we,it,Ee,fe,xt,fn,vt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,we,it,vt.width,vt.height,xt,vt.data):B.texSubImage2D(B.TEXTURE_2D,me,we,it,Ee,fe,xt,fn,vt);xe.pixelStorei(B.UNPACK_ROW_LENGTH,yn),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,hr),xe.pixelStorei(B.UNPACK_SKIP_ROWS,pn),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,jc),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ae),xe.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){H=0,z=0,Q=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}});function Jd(n,e){if(e===Td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ba||e===pc){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ba)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var o0=Ls(()=>{_c()});function c0(n){let e=new Map,t=new Map,i=n.clone();return l0(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function l0(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)l0(n.children[i],e.children[i],t)}var h0=Ls(()=>{});function iE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Pt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}function aE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new hs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:si})),n.DefaultMaterial}function Ur(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function zi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oE(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(i){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function cE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lE(n){let e,t=n.extensions&&n.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qd(t.attributes):e=n.indices+":"+Qd(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Qd(n.targets[i]);return e}function Qd(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Tf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function dE(n,e,t){let i=e.attributes,s=new Nt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let u=Tf(Wa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let S=Tf(Wa[f.componentType]);c.multiplyScalar(S)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function p0(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=Ef[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Je.workingColorSpace!==Sn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),zi(n,e),dE(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oE(n,e.targets,t):n})}var Gh,$e,ef,tf,nf,sf,rf,af,of,cf,lf,hf,uf,df,ff,pf,mf,gf,xf,Vh,bf,m0,vc,u0,_f,vf,yf,Mf,Wh,sE,Sf,oi,Wa,d0,f0,$d,Ef,Ws,rE,Zd,uE,wf,g0=Ls(()=>{_c();o0();h0();Gh=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Vh(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vh(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);a=gs.resolveURL(l,this.path)}else a=gs.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ra(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===m0){try{a[$e.KHR_BINARY_GLTF]=new _f(e)}catch(d){s&&s(d);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new wf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case $e.KHR_MATERIALS_UNLIT:a[d]=new tf;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[d]=new vf(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[d]=new yf;break;case $e.KHR_MESH_QUANTIZATION:a[d]=new Mf;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};$e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ef=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Te(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Sn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ms(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Rr(u),l.distance=d;break;case"spot":l=new Qo(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},tf=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return He}extendParams(e,t,i){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(r,r)}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Sn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,lt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],Sn),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],Sn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,lt)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Tn:null}extendMaterialParams(e,t){let i=Pt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},xf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Vh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(p),u,d,f,s.mode,s.filter),p})})}else return null}},bf=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==oi.TRIANGLES&&l.mode!==oi.TRIANGLE_STRIP&&l.mode!==oi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let x of d){let S=new Ge,g=new D,m=new Bt,M=new D(1,1,1),_=new Sr(x.geometry,x.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,S.compose(g,m,M));let h=null;for(let y in c)if(y==="_COLOR_0"){let T=c[y];_.instanceColor=new as(T.array,T.itemSize,T.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(h===null){let v=_.geometry;h=new Rt,h.name=v.name;for(let E in v.attributes)h.setAttribute(E,v.attributes[E]);for(let E in v.morphAttributes)h.morphAttributes[E]=v.morphAttributes[E];v.index!==null&&h.setIndex(v.index),h.morphTargetsRelative=v.morphTargetsRelative;for(let E of v.groups)h.addGroup(E.start,E.count,E.materialIndex);v.boundingBox!==null&&(h.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(h.boundingSphere=v.boundingSphere.clone()),h.drawRange.start=v.drawRange.start,h.drawRange.count=v.drawRange.count,h.userData=Object.assign({},v.userData),_.geometry=h}let T=c[y];h.setAttribute(y,new as(T.array,T.itemSize,T.normalized))}Et.prototype.copy.call(_,x),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},m0="glTF",vc=12,u0={JSON:1313821514,BIN:5130562},_f=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vc,r=new DataView(e,vc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===u0.JSON){let l=new Uint8Array(e,vc+a,o);this.content=i.decode(l)}else if(c===u0.BIN){let l=vc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Ef[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Ef[u]||u.toLowerCase();if(a[u]!==void 0){let f=i.accessors[e.attributes[u]],p=Wa[f.componentType];l[d]=p.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(p){for(let x in p.attributes){let S=p.attributes[x],g=c[x];g!==void 0&&(S.normalized=g)}d(p)},o,l,Sn,f)})})}},yf=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mf=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Wh=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(i-t)/u,f=d*d,p=f*d,x=e*l,S=x-l,g=-2*p+3*f,m=p-f,M=1-g,_=m-f+d;for(let h=0;h!==o;h++){let y=a[S+h+o],T=a[S+h+c]*u,v=a[x+h+o],E=a[x+h]*u;r[h]=M*y+_*T+g*v+m*E}return r}},sE=new Bt,Sf=class extends Wh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return sE.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},d0={9728:Dt,9729:Xt,9984:Jl,9985:Oa,9986:Dr,9987:ri},f0={33071:ti,33648:ma,10497:Gn},$d={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rE={CUBICSPLINE:void 0,LINEAR:vr,STEP:_r},Zd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};uE=new Ge,wf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new $o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new tc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ra(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ur(r,o,s),zi(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$d[s.type],o=Wa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new on(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$d[s.type],l=Wa[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,S,g;if(p&&p!==d){let m=Math.floor(f/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(M);_||(S=new l(o,m*p,s.count*p/u),_=new Ma(S,p/u),t.cache.add(M,_)),g=new Sa(_,c,f%p/u,x)}else o===null?S=new l(s.count*c):S=new l(o,f,s.count*c),g=new on(S,c,x);if(s.sparse!==void 0){let m=$d.SCALAR,M=Wa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,h=s.sparse.values.byteOffset||0,y=new M(a[1],_,s.sparse.count*m),T=new l(a[2],h,s.sparse.count*c);o!==null&&(g=new on(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,E=y.length;v<E;v++){let L=y[v];if(g.setX(L,T[v*c]),c>=2&&g.setY(L,T[v*c+1]),c>=3&&g.setZ(L,T[v*c+2]),c>=4&&g.setW(L,T[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=d0[f.magFilter]||Xt,u.minFilter=d0[f.minFilter]||ri,u.wrapS=f0[f.wrapS]||Gn,u.wrapT=f0[f.wrapT]||Gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Dt&&u.minFilter!==Xt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,x){t.parse(f,p,x)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(p,x){let S=p;t.isImageBitmapLoader===!0&&(S=function(g){let m=new jt(g);m.needsUpdate=!0,p(m)}),t.load(gs.resolveURL(f,r.path),S,void 0,x)})})}let d=u.then(function(f){return l===!0&&o.revokeObjectURL(c),zi(f,a),f.userData.mimeType=a.mimeType||hE(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=d,d}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new wa,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new os,xn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return hs}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){let d=s[$e.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Sn),o.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,lt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=tn);let u=r.alphaMode||Zd.OPAQUE;if(u===Zd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Zd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==He&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==He&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==He){let d=r.emissiveFactor;o.emissive=new Te().setRGB(d[0],d[1],d[2],Sn)}return r.emissiveTexture!==void 0&&a!==He&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),zi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ur(s,d,r),d})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return p0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=lE(l),d=s[u];if(d)a.push(d.promise);else{let f;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=p0(new Rt,l,t),l.mode===oi.TRIANGLE_STRIP?f=f.then(p=>Jd(p,pc)):l.mode===oi.TRIANGLE_FAN&&(f=f.then(p=>Jd(p,Ba))),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?aE(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let p=0,x=u.length;p<x;p++){let S=u[p],g=a[p],m,M=l[p];if(g.mode===oi.TRIANGLES||g.mode===oi.TRIANGLE_STRIP||g.mode===oi.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,h=S.hasAttribute("skinIndex")&&S.hasAttribute("skinWeight");_&&h===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&h?new Oo(S,M):new Se(S,M),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===oi.LINES)m=new Er(S,M);else if(g.mode===oi.LINE_STRIP)m=new cs(S,M);else if(g.mode===oi.LINE_LOOP)m=new Bo(S,M);else if(g.mode===oi.POINTS)m=new zo(S,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&cE(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),zi(m,r),g.extensions&&Ur(s,m,g),t.assignFinalMaterial(m),d.push(m)}for(let p=0,x=d.length;p<x;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&Ur(s,d[0],r),d[0];let f=new yt;r.extensions&&Ur(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=d.length;p<x;p++)f.add(d[p]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Lt(Uh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Cr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),zi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let f=new Ge;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let p=s.channels[d],x=s.samplers[p.sampler],S=p.target,g=S.node,m=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;S.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",M)),l.push(x),u.push(S))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],x=d[2],S=d[3],g=d[4],m=[];for(let _=0,h=f.length;_<h;_++){let y=f[_],T=p[_],v=x[_],E=S[_],L=g[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=i._createAnimationTracks(y,T,v,E,L);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let M=new Ar(r,void 0,m);return zi(M,s),M})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,uE)});for(let p=0,x=d.length;p<x;p++)u.add(d[p]);if(u.userData.pivot!==void 0&&d.length>0){let p=u.userData.pivot,x=d[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Ea:l.length>1?u=new yt:l.length===1?u=l[0]:u=new Et,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),zi(u,r),r.extensions&&Ur(i,u,r),r.matrix!==void 0){let d=new Ge;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new yt;i.name&&(r.name=s.createUniqueName(i.name)),zi(r,i),i.extensions&&Ur(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let f=c[u];f.parent!==null?r.add(c0(f)):r.add(f)}let l=u=>{let d=new Map;for(let[f,p]of s.associations)(f instanceof xn||f instanceof jt)&&d.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&d.set(f,p)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Ws[r.path]===Ws.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ws[r.path]){case Ws.weights:u=ds;break;case Ws.rotation:u=fs;break;case Ws.translation:case Ws.scale:u=Hs;break;default:i.itemSize===1?u=ds:u=Hs;break}let d=s.interpolation!==void 0?rE[s.interpolation]:vr,f=this._getArrayFromAccessor(i);for(let p=0,x=c.length;p<x;p++){let S=new u(c[p]+"."+Ws[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Tf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof fs?Sf:Wh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var x0,b0=Ls(()=>{x0=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var M=new Uint8Array(m.length),_=0;_<m.length;++_){var h=m.charCodeAt(_);M[_]=h>96?h-97:h>64?h-39:h+4}for(var y=0,_=0;_<m.length;++_)M[y++]=M[_]<60?i[M[_]]:(M[_]-60)*64+M[++_];return M.buffer.slice(0,y)}function c(m,M,_,h,y,T,v){var E=m.exports.sbrk,L=h+3&-4,R=E(L*y),P=E(T.length),O=new Uint8Array(m.exports.memory.buffer);O.set(T,P);var F=M(R,h,y,P,T.length);if(F==0&&v&&v(R,L,y),_.set(O.subarray(R,R+h*y)),E(R-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(m){var M={object:new Worker(m),pending:0,requests:{}};return M.object.onmessage=function(_){var h=_.data;M.pending-=h.count,M.requests[h.id][h.action](h.value),delete M.requests[h.id]},M}function x(m){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),_=new Blob([M],{type:"text/javascript"}),h=URL.createObjectURL(_),y=d.length;y<m;++y)d[y]=p(h);for(var y=m;y<d.length;++y)d[y].object.postMessage({});d.length=m,URL.revokeObjectURL(h)}function S(m,M,_,h,y){for(var T=d[0],v=1;v<d.length;++v)d[v].pending<T.pending&&(T=d[v]);return new Promise(function(E,L){var R=new Uint8Array(_),P=++f;T.pending+=m,T.requests[P]={resolve:E,reject:L},T.object.postMessage({id:P,count:m,size:M,source:R,mode:h,filter:y},[R.buffer])})}function g(m){var M=m.data;self.ready.then(function(_){if(!M.id)return self.close();try{var h=new Uint8Array(M.count*M.size);c(_,_.exports[M.mode],h,M.count,M.size,M.source,_.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:h},[h.buffer])}catch(y){self.postMessage({id:M.id,count:M.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(m){x(m)},decodeVertexBuffer:function(m,M,_,h,y){c(r,r.exports.meshopt_decodeVertexBuffer,m,M,_,h,r.exports[l[y]])},decodeIndexBuffer:function(m,M,_,h){c(r,r.exports.meshopt_decodeIndexBuffer,m,M,_,h)},decodeIndexSequence:function(m,M,_,h){c(r,r.exports.meshopt_decodeIndexSequence,m,M,_,h)},decodeGltfBuffer:function(m,M,_,h,y,T){c(r,r.exports[u[y]],m,M,_,h,r.exports[l[T]])},decodeGltfBufferAsync:function(m,M,_,h,y){return d.length>0?S(m,M,_,u[h],l[y]):a.then(function(){var T=new Uint8Array(m*M);return c(r,r.exports[u[h]],T,m,M,_,r.exports[l[y]]),T})}}})()});var Bf={};fb(Bf,{chime:()=>nn,emptyClick:()=>Uf,explosion:()=>Ka,initAudio:()=>Nf,musicState:()=>gE,pauseMusic:()=>qa,pop:()=>kf,reloadClick:()=>Ya,setBattleDuck:()=>Yh,setMusic:()=>Br,setVolume:()=>Jh,settings:()=>Xn,shot:()=>ja,splat:()=>Of,toggle:()=>Xa,uiTap:()=>Rn,unlock:()=>qs});function S0(){try{localStorage.setItem(M0,JSON.stringify(Xn))}catch{}}function v0(n,e){let t=new Audio;return t.src=n,t.loop=e,t.preload=e?"auto":"none",t.setAttribute("playsinline",""),t.crossOrigin="anonymous",{el:t,gain:null}}function mE(){if(qe)return qe;let n=window.AudioContext||window.webkitAudioContext;if(!n)return null;qe=new n,yc=qe.createGain(),yc.connect(qe.destination),Xh=qe.createGain(),Xh.connect(yc),Or=qe.createGain(),Or.connect(yc);let e=qe.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=4,Or.disconnect(),Or.connect(e),e.connect(yc),Ff(),Rf=qe.createBuffer(1,qe.sampleRate,qe.sampleRate);let t=Rf.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;for(let i of[ci,...cn])if(i)try{let s=qe.createMediaElementSource(i.el);i.gain=qe.createGain(),i.gain.gain.value=0,s.connect(i.gain),i.gain.connect(Xh)}catch{i.gain=null}return qe}function Nf(n="audio/"){ci=v0(n+"menu.mp3",!0),cn=[1,2,3].map(t=>v0(n+"battle"+t+".mp3",!1)),cn.forEach((t,i)=>t.el.addEventListener("ended",()=>{An==="battle"&&Kn===i&&T0()})),document.addEventListener("visibilitychange",()=>{document.hidden?(w0(),qe&&qe.suspend().catch(()=>{})):(qe&&qe.resume().catch(()=>{}),Df||A0())});let e=()=>{qs()};window.addEventListener("pointerdown",e,{capture:!0}),window.addEventListener("keydown",e,{capture:!0})}function qs(){if(mE(),qe&&qe.state!=="running"&&qe.resume().catch(()=>{}),!Cf){Cf=!0;for(let n of[ci,...cn]){if(!n||n===ci&&An==="menu"||An==="battle"&&cn[Kn]===n)continue;let t=n.el.play();t&&t.then&&t.then(()=>{E0(n)||n.el.pause()}).catch(()=>{})}if(An!=="none"){let n=An;An="none",Br(n)}}}function E0(n){return n===ci&&An==="menu"||An==="battle"&&cn[Kn]===n}function Ff(){qe&&(Xh.gain.value=Xn.musicOn?Xn.music:0,Or.gain.value=Xn.sfxOn?Xn.sfx:0)}function kr(n,e,t){if(!n)return;if(!n.gain){n.el.volume=Math.max(0,Math.min(1,e));return}let i=n.gain.gain,s=qe.currentTime;i.cancelScheduledValues(s),i.setValueAtTime(i.value,s),i.linearRampToValueAtTime(e,s+t)}function Kh(n){if(Df||document.hidden)return;let e=n.el.play();e&&e.catch&&e.catch(()=>{})}function Pf(n,e){setTimeout(()=>{E0(n)||n.el.pause()},e)}function T0(){let n;do n=Math.floor(Math.random()*cn.length);while(cn.length>1&&n===_0);let e=cn[Kn];Kn=n,_0=n;let t=cn[n];e&&e!==t&&(kr(e,0,1),Pf(e,1100));try{t.el.currentTime=0}catch{}qe&&(kr(t,0,.01),kr(t,jh,1.2)),Kh(t)}function Br(n){if(n===An)return;let e=An;if(An=n,!!qe){if(e==="menu"&&(kr(ci,0,1),Pf(ci,1100)),e==="battle"&&cn[Kn]){let t=cn[Kn];kr(t,0,1),Kn=-1,Pf(t,1100)}n==="menu"&&(kr(ci,fE,1.2),Kh(ci)),n==="battle"&&(jh=Lf,T0())}}function Yh(n){jh=n?pE:Lf,An==="battle"&&cn[Kn]&&kr(cn[Kn],jh,.6)}function w0(){ci&&ci.el.pause(),cn.forEach(n=>n.el.pause())}function A0(){An==="menu"?Kh(ci):An==="battle"&&cn[Kn]&&Kh(cn[Kn])}function qa(n){Df=n,n?w0():A0()}function Jh(n,e){Xn[n]=e,S0(),Ff()}function Xa(n){return Xn[n]=!Xn[n],S0(),Ff(),Xn[n]}function gE(){return{mode:An,cur:Kn,unlocked:Cf,ctx:qe?qe.state:"none"}}function Hi(n,e,t=12){if(!qe||qe.state!=="running"||!Xn.sfxOn)return!1;let i=qe.currentTime;return Af[n]&&i-Af[n]<e||If>=t?!1:(Af[n]=i,!0)}function li(n){If++,setTimeout(()=>{If--},n*1e3+30)}function R0(n,e,t,i,s){n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(t,e+i),n.gain.exponentialRampToValueAtTime(1e-4,e+i+s)}function jn(n,e,t,i,s,r,a,o){let c=qe.createBufferSource();c.buffer=Rf,c.playbackRate.value=.8+Math.random()*.4;let l=qe.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(s,n),r&&(l.Q.value=r),o&&l.frequency.exponentialRampToValueAtTime(o,n+e);let u=qe.createGain();R0(u,n,t,.002,a??e),c.connect(l),l.connect(u),u.connect(Or),c.start(n,Math.random()*.5),c.stop(n+e+.05)}function ln(n,e,t,i,s,r,a=.002){let o=qe.createOscillator();o.type=e,o.frequency.setValueAtTime(t,n),i!==t&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+s);let c=qe.createGain();R0(c,n,r,a,s),o.connect(c),c.connect(Or),o.start(n),o.stop(n+s+.05)}function ja(n,e){if(n==="plasma")return xE();if(n==="launcher")return bE();let t=y0[n]||y0.pistol;if(!Hi("shot",t.gap))return;let i=qe.currentTime,s=t.v*(e?.35:1);if(e){jn(i,.07,s,"bandpass",1800,1.5,.06),ln(i,"sine",160,80,.05,s*.4),li(.1);return}jn(i,t.d,s,t.nt,t.nf,t.q,t.d*.8),jn(i,.03,s*.7,"highpass",4e3,.5,.025);let[r,a,o,c]=t.th;ln(i,"sine",r,a,o,s*c),t.tail&&jn(i+.05,.9,s*.25,"lowpass",900,.4,.85,200),li(t.d+(t.tail?1:0))}function xE(){if(!Hi("shot",.05))return;let n=qe.currentTime;ln(n,"sawtooth",1400,180,.14,.18),ln(n,"square",900,120,.1,.1),jn(n,.05,.15,"highpass",3e3,.7,.04),li(.16)}function bE(){if(!Hi("shot",.08))return;let n=qe.currentTime;jn(n,.5,.5,"bandpass",500,1.2,.45,2500),ln(n,"sine",90,50,.2,.5),li(.5)}function Ka(n=1){if(!Hi("boom",.06,14))return;let e=qe.currentTime;jn(e,1.1*n,.9,"lowpass",1600,.6,1*n,120),ln(e,"sine",110,30,.6*n,1),jn(e,.06,.5,"highpass",2500,.5,.05),li(1.2*n)}function Ya(n){if(!Hi("reload"+(n?1:0),.15))return;let e=qe.currentTime;ln(e,"square",n?1700:1100,n?1300:800,.03,.12),jn(e,.03,.2,"highpass",3e3,1,.025),n&&(ln(e+.08,"square",2100,1500,.03,.12),jn(e+.08,.03,.22,"highpass",3500,1,.025)),li(.15)}function Uf(){if(!Hi("empty",.25))return;let n=qe.currentTime;ln(n,"square",2400,2e3,.02,.1),jn(n,.02,.15,"highpass",5e3,1,.015),li(.05)}function Of(){if(!Hi("splat",.06))return;let n=qe.currentTime;jn(n,.12,.28,"lowpass",900,2,.1,250),ln(n,"sine",300,120,.08,.15),li(.13)}function kf(){if(!Hi("pop",.05))return;let n=qe.currentTime;ln(n,"sine",260,900,.09,.35),jn(n,.18,.3,"lowpass",1200,1.5,.16,200),ln(n+.05,"triangle",700,1400,.08,.15),li(.2)}function nn(n="buy"){if(!Hi("chime"+n,n==="coin"?.07:.1))return;let e=qe.currentTime;if(n==="coin"){ln(e,"triangle",1800+Math.random()*200,1800,.08,.06),li(.08);return}ln(e,"triangle",988,988,.12,.22),ln(e+.08,"triangle",1319,1319,.22,.22),ln(e+.08,"sine",2637,2637,.18,.05),li(.3)}function Rn(){if(!Hi("ui",.05))return;let n=qe.currentTime;ln(n,"sine",900,1300,.06,.12),li(.06)}var M0,qh,Xn,fE,Lf,pE,qe,yc,Xh,Or,Rf,ci,cn,Kn,_0,An,Df,Cf,jh,If,Af,y0,C0=Ls(()=>{M0="tamakiAudio",qh=(()=>{try{return JSON.parse(localStorage.getItem(M0))||{}}catch{return{}}})(),Xn={music:qh.music??.7,sfx:qh.sfx??1,musicOn:qh.musicOn??!0,sfxOn:qh.sfxOn??!0};fE=.45,Lf=.26,pE=.18,qe=null,Rf=null,ci=null,cn=[],Kn=-1,_0=-1,An="none",Df=!1,Cf=!1,jh=Lf;If=0,Af={};y0={pistol:{gap:.05,v:.55,d:.16,nf:2600,nt:"bandpass",q:.9,th:[180,70,.08,.5]},magnum:{gap:.08,v:.8,d:.42,nf:1400,nt:"lowpass",q:.7,th:[120,40,.28,.9]},smg:{gap:.04,v:.38,d:.08,nf:3200,nt:"bandpass",q:1.1,th:[220,90,.05,.35]},ar:{gap:.045,v:.5,d:.16,nf:2e3,nt:"bandpass",q:.8,th:[150,55,.12,.65]},shotgun:{gap:.08,v:.9,d:.45,nf:1100,nt:"lowpass",q:.6,th:[95,35,.3,1]},sniper:{gap:.1,v:.9,d:.9,nf:3600,nt:"lowpass",q:.5,th:[130,35,.35,.9],tail:1}}});function Sc(n,e,t,i,s=0,r=8){wc.push({cx:n,cz:e,hx:Math.max(.15,t),hz:Math.max(.15,i),cos:Math.cos(s),sin:Math.sin(s),top:r})}function yE(n,e=.92,t){let i=n.rotation.y;n.rotation.y=0,n.updateMatrixWorld(!0),Ft.setFromObject(n);let s=(Ft.max.x-Ft.min.x)*.5*e,r=(Ft.max.z-Ft.min.z)*.5*e,a=t??Math.max(.6,Ft.max.y);n.rotation.y=i,n.updateMatrixWorld(!0),Sc(n.position.x,n.position.z,s,r,i,a)}function Xs(n,e,t){for(let i=0;i<4;i++){let s=!1;for(let r of wc){let a=n-r.cx,o=e-r.cz,c=a*r.cos-o*r.sin,l=a*r.sin+o*r.cos,u=Math.max(-r.hx,Math.min(r.hx,c)),d=Math.max(-r.hz,Math.min(r.hz,l)),f=c-u,p=l-d,x=Math.hypot(f,p),S,g,m;if(x<1e-6){let M=r.hx-Math.abs(c),_=r.hz-Math.abs(l);M<_?(S=c>=0?1:-1,g=0,m=M+t):(S=0,g=l>=0?1:-1,m=_+t)}else if(x<t)S=f/x,g=p/x,m=t-x;else continue;n+=(S*r.cos+g*r.sin)*m,e+=(-S*r.sin+g*r.cos)*m,s=!0}if(!s)break}return n=Math.max(Mc.minX+t,Math.min(Mc.maxX-t,n)),e=Math.max(Mc.minZ+t,Math.min(Mc.maxZ-t,e)),{x:n,z:e}}function hi(n,e){let t=Xs(n.position.x,n.position.z,e);n.position.x=t.x,n.position.z=t.z}function On(n,e,t,i,s=.9){let r=t-n,a=i-e,o=1.0001,c=null;for(let l of wc){if(s>l.top+.05)continue;let u=(n-l.cx)*l.cos-(e-l.cz)*l.sin,d=(n-l.cx)*l.sin+(e-l.cz)*l.cos,f=r*l.cos-a*l.sin,p=r*l.sin+a*l.cos,x=0,S=1,g=0,m=1;if(Math.abs(f)<1e-9){if(u<-l.hx||u>l.hx)continue}else{let M=(-l.hx-u)/f,_=(l.hx-u)/f,h=-1,y=1;if(M>_){let T=M;M=_,_=T,h=1,y=-1}if(M>x&&(x=M,g=0,m=h),S=Math.min(S,_),x>S)continue}if(Math.abs(p)<1e-9){if(d<-l.hz||d>l.hz)continue}else{let M=(-l.hz-d)/p,_=(l.hz-d)/p,h=-1,y=1;if(M>_){let T=M;M=_,_=T,h=1,y=-1}if(M>x&&(x=M,g=1,m=h),S=Math.min(S,_),x>S)continue}if(x<o&&x>=0&&x<=1){o=x;let M=g===0?m:0,_=g===1?m:0;c={t:x,x:n+r*x,z:e+a*x,nx:M*l.cos+_*l.sin,nz:-M*l.sin+_*l.cos}}}return c}function Vi(n,e,t,i,s=.9){let r=On(n,e,t,i,s);return!!(r&&r.t<.98)}function L0(n,e,t=11){let i=[];for(let r of Ja)Math.hypot(r.x-n,r.z-e)>=t&&i.push(r);let s=i.length?i:Ja.length?Ja:null;if(s){let r=s[Math.random()*s.length|0];return Xs(r.x+(Math.random()-.5)*.8,r.z+(Math.random()-.5)*.8,.6)}return Xs(n+12,e,.6)}function Rc(n,e,t=14,i=26,s=.65){let r=null,a=-1/0;for(let o=0;o<32;o++){let c=Math.random()*Math.PI*2,l=t+Math.random()*(i-t),u=n+Math.cos(c)*l,d=e+Math.sin(c)*l,f=Xs(u,d,s),p=Math.hypot(f.x-n,f.z-e);if(p<t-2.5||p>i+4||Math.hypot(f.x-u,f.z-d)>2.4)continue;let S=(Vi(n,e,f.x,f.z,1)?0:6)+(p>=t&&p<=i?2:0)+Math.random();S>a&&(a=S,r=f)}return r||L0(n,e,t)}function Zh(n,e,t,i,s=2.5){let r=t-n,a=i-e,o=Math.hypot(r,a)||1;r/=o,a/=o;let c=On(n,e,n+r*s,e+a*s,.9);if(!c)return{x:r,z:a};let l=[],u=-c.nz,d=c.nx;for(let f of[1,-1]){let p=u*f,x=d*f;On(n,e,n+p*s,e+x*s,.9)||l.push({x:p,z:x,pref:r*p+a*x+.15})}for(let f of[.6,-.6,1.15,-1.15,1.7,-1.7]){let p=Math.cos(f),x=Math.sin(f),S=r*p-a*x,g=r*x+a*p;On(n,e,n+S*s,e+g*s,.9)||l.push({x:S,z:g,pref:1-Math.abs(f)*.28})}return l.sort((f,p)=>p.pref-f.pref),l.length?{x:l[0].x,z:l[0].z}:{x:c.nx,z:c.nz}}function Xf(n){n.updateMatrixWorld(!0),Ft.setFromObject(n),n.position.y-=Ft.min.y}function ME(n,e){n.updateMatrixWorld(!0),Ft.setFromObject(n);let t=[],i=new D;for(let[s,r]of e||[[0,0],[Ut*.12,0],[-Ut*.12,0],[0,Ut*.12],[0,-Ut*.12]]){i.set(n.position.x+s,Ft.max.y+4,n.position.z+r),Wf.set(i,vE);let a=Wf.intersectObject(n,!0);a.length&&t.push(a[0].point.y)}if(!t.length){Xf(n);return}t.sort((s,r)=>s-r),n.position.y-=t[t.length*.4|0]}function vs(n,{height:e,length:t,width:i}={}){let s=n.scene;s.updateMatrixWorld(!0),Ft.setFromObject(s);let r=Ft.getCenter(new D);s.position.sub(r),s.updateMatrixWorld(!0),Ft.setFromObject(s),Ft.getSize(ys);let a=1;return e?a=e/Math.max(ys.y,.001):t?a=t/Math.max(ys.x,ys.z,.001):i&&(a=i/Math.max(ys.x,ys.z,.001)),s.scale.multiplyScalar(a),s.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!1,o.frustumCulled=!0,o.material&&(o.material.side=si,o.material.metalness=o.material.metalness??0,o.material.roughness=Math.min(o.material.roughness??1,.95)))}),s.updateMatrixWorld(!0),s}function SE(n,e){let t=n.clone(!0);if(e&&e!==16777215){let i=new Te(e);t.traverse(s=>{!s.isMesh||!s.material||(s.material=s.material.clone(),s.material.color.multiply(i))})}return t}function Ec(n,e=256,t=1,i=1){let s=document.createElement("canvas");s.width=s.height=e,n(s.getContext("2d"),e);let r=new Wn(s);return r.colorSpace=lt,r.wrapS=r.wrapT=Gn,r.repeat.set(t,i),r.anisotropy=2,r.needsUpdate=!0,r}function Ac(n,e){return n%2===0||e%2===0}function P0(n,e){return n%2===0&&e%2===0}function EE(n,e){return n===-3&&e===-3}function TE(n,e){return n===3&&e===3}function wE(n,e){let t=[{dix:1,diz:0,rot:Math.PI/2},{dix:-1,diz:0,rot:-Math.PI/2},{dix:0,diz:1,rot:0},{dix:0,diz:-1,rot:Math.PI}],i=t[0],s=-1e9;for(let r of t){if(!Ac(n+r.dix,e+r.diz))continue;let a=n+r.dix,o=e+r.diz,l=(a===0||o===0?8:0)-(Math.abs(n)+Math.abs(e))*.1;l>s&&(s=l,i=r)}return i}function AE(){let n=new Ct({map:Ec((a,o)=>{a.fillStyle="#3a3d42",a.fillRect(0,0,o,o);for(let c=0;c<120;c++)a.fillStyle=c%2?"#34373c":"#41454b",a.fillRect(Math.random()*o,Math.random()*o,4+Math.random()*10,2)},128,2,4)}),e=new Ct({map:Ec((a,o)=>{a.fillStyle="#8a8680",a.fillRect(0,0,o,o),a.strokeStyle="#7a766f",a.lineWidth=2;for(let c=0;c<o;c+=32)a.beginPath(),a.moveTo(c,0),a.lineTo(c,o),a.stroke(),a.beginPath(),a.moveTo(0,c),a.lineTo(o,c),a.stroke()},128,1,4)}),t=new Ct({color:10131086}),i=new He({color:14070330}),s=new Ct({map:Ec((a,o)=>{a.fillStyle="#4a433c",a.fillRect(0,0,o,o),a.strokeStyle="#3e3832",a.lineWidth=2;for(let c=0;c<o;c+=32)a.beginPath(),a.moveTo(c,0),a.lineTo(c,o),a.stroke(),a.beginPath(),a.moveTo(0,c),a.lineTo(o,c),a.stroke();for(let c=0;c<30;c++)a.fillStyle=c%2?"#524940":"#433c36",a.fillRect(Math.random()*o,Math.random()*o,6,6)},128,2,2)}),r=new Ct({map:Ec((a,o)=>{a.fillStyle="#3a522f",a.fillRect(0,0,o,o);let c=a.getImageData(0,0,o,o),l=c.data;for(let u=0;u<l.length;u+=4){let d=(Math.random()-.5)*16;l[u]=Math.max(0,Math.min(255,58+d)),l[u+1]=Math.max(0,Math.min(255,82+d)),l[u+2]=Math.max(0,Math.min(255,47+d))}a.putImageData(c,0,0)},64,3,3)});return{asphalt:n,walk:e,curb:t,paint:i,lot:s,outside:r}}function RE(n,e){let t=new yt,i=.012,s=new Se(new bn(zf,Ut),n.asphalt);s.rotation.x=-Math.PI/2,s.position.y=i,t.add(s);let r=new Se(new bn(Vf,Ut),n.walk);r.rotation.x=-Math.PI/2,r.position.set(-(zf+Vf)/2,i+.004,0),t.add(r);let a=r.clone();a.position.x*=-1,t.add(a);let o=new Se(new zt(.12,.12,Ut),n.curb);o.position.set(-zf/2,.06,0),t.add(o);let c=o.clone();c.position.x*=-1,t.add(c);let l=new Se(new bn(.12,1.1),n.paint);l.rotation.x=-Math.PI/2,l.position.y=i+.008;for(let u=-Ut/2+1.1;u<Ut/2-.6;u+=2.2){let d=l.clone();d.position.z=u,t.add(d)}return e||(t.rotation.y=Math.PI/2),t}function CE(n,e,t){n.fillStyle=t.mortar,n.fillRect(0,0,e,e);let i=10,s=22;for(let r=0,a=0;r<e;r+=i,a++){let o=a%2*(s/2);for(let c=-s;c<e;c+=s){let l=Math.sin(c*12.3+r*7.1)*.5+.5;n.fillStyle=l>.66?t.brickA:l>.33?t.brickB:t.brickC,n.fillRect(c+o+1,r+1,s-2,i-2)}}}function PE(n,e){return Ec((t,i)=>{CE(t,i,n);let s=e,r=28,a=36,o=18,c=28,l=(i-c-16)/s;for(let u=0;u<s;u++){let d=c+u*l+10;for(let f=16;f<i-16;f+=r+o){t.fillStyle="#2a2420",t.fillRect(f-2,d-2,r+4,a+4);let p=(f+u*17)%5!==0;t.fillStyle=p?n.window:"#1a1814",t.fillRect(f,d,r,a),p&&(t.fillStyle="rgba(255,220,140,.35)",t.fillRect(f,d,r,8)),t.strokeStyle="#3a332c",t.lineWidth=2,t.beginPath(),t.moveTo(f+r/2,d),t.lineTo(f+r/2,d+a),t.stroke(),t.beginPath(),t.moveTo(f,d+a/2),t.lineTo(f+r,d+a/2),t.stroke()}}t.fillStyle=n.base,t.fillRect(0,i-54,i,54),t.fillStyle=n.window;for(let u=12;u<i-12;u+=50)t.fillRect(u,i-46,40,32);t.fillStyle="#2a2420",t.fillRect(i/2-14,i-50,28,46)},256,1,1)}function Gf(n,e){let t=[{brickA:"#8a3a32",brickB:"#7a322c",brickC:"#9a4a40",mortar:"#6a4a42",window:"#ffc878",base:"#5a2c28",awning:"#2f6b55",neon:16762941},{brickA:"#6a3030",brickB:"#5a2828",brickC:"#7a3c3c",mortar:"#4a3030",window:"#ffd59a",base:"#3a2020",awning:"#1e5a62",neon:4122308},{brickA:"#a07952",brickB:"#8c6844",brickC:"#b08960",mortar:"#6e5840",window:"#ffe0a0",base:"#5a4430",awning:"#8a2a28",neon:16738890},{brickA:"#6a5a52",brickB:"#5a4c46",brickC:"#7a6a62",mortar:"#4a403c",window:"#e8d8a8",base:"#3a3430",awning:"#2f6b55",neon:16732120},{brickA:"#8a5a4a",brickB:"#7a4c40",brickC:"#9a6a58",mortar:"#5a4038",window:"#ffcc88",base:"#4a3028",awning:"#3a3a4a",neon:16769162}],i=t[n%t.length],s=2+n%2,r=e??6.4+n%3*.3,a=8.2,o=5.6+s*1.15,c=new yt,l=new Ct({map:PE(i,s)}),u=new Se(new zt(r,o,a),l);u.position.y=o/2,c.add(u);let d=new Se(new zt(r+.15,.18,a+.15),new Ct({color:4867392}));if(d.position.y=o+.05,c.add(d),n%2===0){let _=new Se(new zt(.9,.55,.7),new Ct({color:9080466}));_.position.set(r*.2,o+.4,-a*.15),c.add(_)}let f=new Se(new zt(r*.92,.12,.85),new Ct({color:i.awning}));f.position.set(0,2.35,a/2+.3),c.add(f);let p=new Se(new zt(r*.92,.04,.86),new Ct({color:15918800}));p.position.set(0,2.28,a/2+.3),c.add(p);let x=new Se(new zt(.06,.9,.06),new Ct({color:2761760}));x.position.set(-r*.35,3.1,a/2+.15),c.add(x);let S=new Se(new zt(.12,.85,.5),new Ct({color:i.neon,emissive:i.neon,emissiveIntensity:.35}));S.position.set(-r*.35,2.7,a/2+.42),c.add(S);let g=new Ct({color:12855842,emissive:5902344,emissiveIntensity:.4});for(let _ of[1,-1])for(let h of[-r*.28,r*.28]){let y=new Se(new Nn(.16,8,6),g);y.position.set(h,2.05,_*(a/2+.28)),c.add(y)}let m=f.clone();m.position.z*=-1,c.add(m);let M=p.clone();return M.position.z*=-1,c.add(M),c.userData.depth=a,c.userData.width=r,c.userData.height=o,c.traverse(_=>{_.isMesh&&(_.castShadow=_.receiveShadow=!1,_.frustumCulled=!0)}),c}function wi(n,e,t,i,s,r={}){return e.position.x=t,e.position.z=i,e.rotation.y=s,n.add(e),r.surface?ME(e):Xf(e),r.collide&&yE(e,r.collidePad??.9,r.top),e}async function IE(n,e){wc.length=0,Ja.length=0,Hf.length=0;let t;try{t=await Promise.all(Tc.map(F=>n(F)))}catch(F){return console.warn("map load failed",F),!1}let i={};Tc.forEach((F,I)=>{i[F.split("/").pop().replace(".glb","")]=t[I]});let s=vs(i.map_crossroads,{width:Ut}),r=vs(i.map_plaza,{width:Ut*1.015}),a=vs(i.map_grass,{width:Ut*1.015}),o=vs(i.map_noodle,{height:7.1}),c=vs(i.map_bench,{length:1.85}),l=vs(i.map_fence,{height:1.25}),u=vs(i.map_taxi,{length:4.4}),d=vs(i.map_van,{length:5.2}),f=vs(i.map_police,{length:4.5});o.updateMatrixWorld(!0),Ft.setFromObject(o),Ft.getSize(ys);let p=ys.z,x=ys.x,S=AE(),g=Ut,m=new Se(new bn(220,220),S.outside);m.rotation.x=-Math.PI/2,m.position.y=-.03,e.add(m);let M=[16777215,16766132,16769162,16761032,15266047,16771280],_=0,h=0;for(let F=Ms;F<=Gi;F++)for(let I=Ms;I<=Gi;I++){let ye=function(Y,oe,be=0){let Re=g/2-oe/2-.12,ge=k+Q.dix*Re+X*be,ke=H+Q.diz*Re+$*be;wi(e,Y,ge,ke,Q.rot,{collide:!0,collidePad:1.02,top:9})},De=function(Y,oe){let be=g-Y-.35;if(be<1.2)return;let Re=6.2,ge=Math.min(g*.9,oe*2+.4),ke=new yt,Tt=new Se(new zt(ge,Re,be),new Ct({color:8014402}));Tt.position.y=Re/2,ke.add(Tt);let Fe=new Se(new zt(ge+.12,.16,be+.12),new Ct({color:4867392}));Fe.position.y=Re+.05,ke.add(Fe);let ot=g/2-be/2-.08;wi(e,ke,k-Q.dix*ot,H-Q.diz*ot,Q.rot,{collide:!0,collidePad:1,top:9})},k=I*g,H=F*g;if(P0(I,F)){wi(e,s.clone(!0),k,H,0,{surface:!0});continue}if(Ac(I,F)){let oe=RE(S,I===Ms||I===0||I===Gi);oe.position.set(k,0,H),e.add(oe);continue}if(EE(I,F)){wi(e,a.clone(!0),k,H,0,{surface:!0});continue}if(TE(I,F)){wi(e,r.clone(!0),k,H,0,{surface:!0});continue}let z=new Se(new bn(g*1.01,g*1.01),S.lot);z.rotation.x=-Math.PI/2,z.position.set(k,.01,H),e.add(z);let Q=wE(I,F),X=-Q.diz,$=Q.dix;if((I*3+F*5+11)%5===0&&_<10){let Y=SE(o,M[_++%M.length]);if(ye(Y,p,0),x<g*.72){let oe=Gf(h++,3.6),be=x/2+oe.userData.width/2+.18;be+oe.userData.width/2<g/2-.12&&ye(oe,oe.userData.depth,be)}De(p,Math.max(x,4)*.5)}else{let Y=Gf(h++,4.15),oe=Gf(h++,4.15),Re=Y.userData.width/2+.08/2;ye(Y,Y.userData.depth,-Re),ye(oe,oe.userData.depth,Re)}}let y=-3*g,T=-3*g;wi(e,c.clone(!0),y-2.2,T+1.4,Math.PI*.08,{collide:!0,collidePad:.85,top:.7}),wi(e,c.clone(!0),y+2,T+1.8,-Math.PI*.5,{collide:!0,collidePad:.85,top:.7}),wi(e,c.clone(!0),y-1.8,T-2.4,Math.PI*.5,{collide:!0,collidePad:.85,top:.7}),wi(e,c.clone(!0),y+2.2,T-2,0,{collide:!0,collidePad:.85,top:.7}),Xf(l),l.updateMatrixWorld(!0),Ft.setFromObject(l);let v=Math.max(Ft.max.x-Ft.min.x,Ft.max.z-Ft.min.z,.8),E=(()=>{let F=null;return l.traverse(I=>{I.isMesh&&!F&&(F=I)}),F})(),L=[{x1:-ut,z1:-ut,x2:ut,z2:-ut},{x1:ut,z1:-ut,x2:ut,z2:ut},{x1:ut,z1:ut,x2:-ut,z2:ut},{x1:-ut,z1:ut,x2:-ut,z2:-ut}],R=[];for(let F of L){let I=F.x2-F.x1,k=F.z2-F.z1,H=Math.hypot(I,k),z=Math.atan2(-k,I),Q=Math.max(1,Math.round(H/Math.max(.6,v*.92)));for(let X=0;X<Q;X++){let $=(X+.5)/Q;R.push({x:F.x1+I*$,z:F.z1+k*$,rot:z})}}if(Sc(0,-ut,ut+.2,.22,0,1.35),Sc(0,ut,ut+.2,.22,0,1.35),Sc(ut,0,.22,ut+.2,0,1.35),Sc(-ut,0,.22,ut+.2,0,1.35),E){let F=new Sr(E.geometry,E.material,R.length);F.frustumCulled=!1,F.castShadow=F.receiveShadow=!1;let I=l.position.y;for(let k=0;k<R.length;k++){let H=R[k];l.position.set(H.x,I,H.z),l.rotation.y=H.rot,l.updateMatrixWorld(!0),F.setMatrixAt(k,E.matrixWorld)}F.instanceMatrix.needsUpdate=!0,e.add(F)}else for(let F of R)wi(e,l.clone(!0),F.x,F.z,F.rot,{collide:!0,collidePad:.7,top:1.35});function P(F,I,k,H,z){let Q=wi(e,F.clone(!0),I,k,H,{collide:!0,collidePad:.9,top:z});Hf.push(Q)}let O=1.15;P(u,1*g+2.2,O,Math.PI/2,1.7),P(u,-2*g-2,-O,-Math.PI/2,1.7),P(d,-O,2*g+2.4,Math.PI,2.2),P(d,3*g-2,2*g+O,Math.PI/2,2.2),P(f,-1*g-2.2,-O,-Math.PI/2,1.6),P(f,O,-2*g-2.2,0,1.6),P(u,2*g+O,3*g-2,0,1.7),P(f,-3*g+2,1*g-O,-Math.PI/2,1.6);for(let F=Ms;F<=Gi;F++)for(let I=Ms;I<=Gi;I++){if(!Ac(F,I)||P0(F,I))continue;let k=F*g,H=I*g;if(Math.hypot(k,H)<16)continue;let z=Xs(k,H,.7);Math.hypot(z.x-k,z.z-H)<2.8&&Ja.push(z)}return I0(),window.__map={ARENA:_E,TILE:Ut,BOUNDS:Mc,HALF:ut,obstacles:wc,spawns:Ja,cars:Hf,resolvePos:Xs,constrain:hi,spawnEnemyPos:L0,spawnAroundPlayer:Rc,steerSeek:Zh,segmentHit:On,blockedBetween:Vi,streetPads:Qh,navNodes:et,getNavNodes:js,nearestNav:$a,navPath:eu,snapToNav:Za,buildStreetNav:I0,currentMapId:qf,MAPS:$h},!0}function Qh(){let n=[];for(let e=Ms;e<=Gi;e++)for(let t=Ms;t<=Gi;t++){if(!Ac(t,e))continue;let i=t*Ut,s=e*Ut,r=Xs(i,s,.7);Math.hypot(r.x-i,r.z-s)<2.8&&n.push({x:r.x,z:r.z})}return n}function js(){return et}function I0(){et.length=0;let n=Object.create(null),e=(t,i)=>t+","+i;for(let t=Ms;t<=Gi;t++)for(let i=Ms;i<=Gi;i++){if(!Ac(i,t))continue;let s=i*Ut,r=t*Ut,a=Xs(s,r,.5),o=Math.hypot(a.x-s,a.z-r)<2.8?a.x:s,c=Math.hypot(a.x-s,a.z-r)<2.8?a.z:r;n[e(i,t)]=et.length,et.push({x:o,z:c,ix:i,iz:t,links:[]})}for(let t of et)for(let[i,s]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=n[e(t.ix+i,t.iz+s)];if(r==null||t.links.includes(r))continue;t.links.push(r),et[r].links.includes(et.indexOf(t))}for(let t=0;t<et.length;t++)for(let i of et[t].links)et[i].links.includes(t)||et[i].links.push(t);return et}function $a(n,e){let t=0,i=1e9;for(let s=0;s<et.length;s++){let r=(et[s].x-n)*(et[s].x-n)+(et[s].z-e)*(et[s].z-e);r<i&&(i=r,t=s)}return t}function Za(n,e){if(!et.length)return{x:n,z:e};let t=et[$a(n,e)];return{x:t.x,z:t.z}}function eu(n,e,t,i){if(!et.length)return[{x:t,z:i}];let s=$a(n,e),r=$a(t,i);if(s===r)return[{x:et[r].x,z:et[r].z,i:r}];let a=et.length,o=[s],c=new Int32Array(a).fill(-1),l=new Float32Array(a).fill(1/0),u=new Float32Array(a).fill(1/0),d=new Uint8Array(a),f=g=>Math.hypot(et[g].x-et[r].x,et[g].z-et[r].z);for(l[s]=0,u[s]=f(s),d[s]=1;o.length;){let g=0;for(let M=1;M<o.length;M++)u[o[M]]<u[o[g]]&&(g=M);let m=o.splice(g,1)[0];if(d[m]=0,m===r)break;for(let M of et[m].links){let _=Math.hypot(et[M].x-et[m].x,et[M].z-et[m].z),h=l[m]+_;h+1e-6<l[M]&&(c[M]=m,l[M]=h,u[M]=h+f(M),d[M]||(o.push(M),d[M]=1))}}if(c[r]===-1&&s!==r)return[{x:et[r].x,z:et[r].z,i:r}];let p=[],x=r,S=0;for(;x!==-1&&S++<a+2;)p.push({x:et[x].x,z:et[x].z,i:x}),x=c[x];return p.reverse(),p}async function D0(n,e,t){let i=$h[t]||$h[qf]||$h.city;return qf=i.id,i.load(n,e)}var Ut,Tc,Ms,Gi,Vf,zf,ut,Mc,_E,wc,Ja,Hf,Ft,ys,vE,Wf,UR,OR,kR,BR,zR,et,$h,qf,N0=Ls(()=>{_c();Ut=9,Tc=["models/map_crossroads.glb","models/map_plaza.glb","models/map_grass.glb","models/map_noodle.glb","models/map_bench.glb","models/map_fence.glb","models/map_taxi.glb","models/map_van.glb","models/map_police.glb"],Ms=-4,Gi=4,Vf=Ut*.26,zf=Ut-Vf*2,ut=(Gi+.5)*Ut,Mc={minX:-ut+.15,maxX:ut-.15,minZ:-ut+.15,maxZ:ut-.15},_E=ut,wc=[],Ja=[],Hf=[],Ft=new Nt,ys=new D,vE=new D(0,-1,0),Wf=new ic;Wf.far=80;UR=new Ge,OR=new Bt,kR=new D,BR=new D,zR=new En;et=[];$h={city:{id:"city",name:"Chinatown",files:Tc,load:IE}},qf="city"});var zw=db(()=>{_c();g0();b0();C0();N0();var Jt=new URLSearchParams(location.search),G=n=>document.getElementById(n),LE=!Jt.has("noflip"),sn={tamaki:{name:"TAMAKI",file:"models/tamaki.glb",dance:"All_Night_Dance"},ruby:{name:"RUBY",file:"models/ruby.glb",dance:"FunnyDancing_01"},gold:{name:"GUARDIAN",file:"models/gold.glb",dance:"Hip_Hop_Dance"},commander:{name:"COMMANDER",file:"models/commander.glb",dance:"Breakdance_1990"},dizze:{name:"DIZZE",file:"models/dizze.glb",dance:"Pop_Dance_LSA2"},loftie:{name:"LOFTIE",file:"models/loftie.glb",dance:"Hip_Hop_Dance_2"},wuki:{name:"WUKI",file:"models/wuki.glb",dance:"Bass_Beats"}},Sp={tamaki:"#3ddc84",ruby:"#ff3b5c",gold:"#ffc83d",commander:"#5b8db8",dizze:"#ff6fb5",loftie:"#3ee6c4",wuki:"#ffe03d"},Rs=4,K0={m9:"pistol",glock:"pistol",deagle:"magnum",python:"magnum",mp5:"smg",type100:"smg",ak47:"ar",sig552:"ar",aug:"ar",high_power_ar:"ar",rifle:"plasma",mossberg:"shotgun",spas:"shotgun",aa12:"shotgun",tac_sniper:"sniper",barrett:"sniper",rpg7:"launcher",javelin:"launcher",m202:"launcher"},DE={beats:"wuki",pop:"dizze",break:"commander",hiphop:"loftie"};function Y0(n){return n=DE[n]||n,sn[n]?n:"tamaki"}var Oe={m9:{name:"BERETTA",file:"models/m9.glb",dmg:1,rate:.2,pellets:1,spread:.025,mag:15,reload:.8,recoil:.15,range:8.5,splash:0,infinite:!1,price:0,ammoPrice:8,ammoPack:45,length:.34,startReserve:45},deagle:{name:"DEAGLE",file:"models/deagle.glb",dmg:3,rate:.45,pellets:1,spread:.015,mag:7,reload:1.1,recoil:.5,range:10,splash:0,infinite:!1,price:60,ammoPrice:20,ammoPack:21,length:.36,startReserve:21},rifle:{name:"PULSE RIFLE",file:"models/weapon.glb",dmg:2,rate:.11,pellets:1,spread:.03,mag:36,reload:1.2,recoil:.15,range:10,splash:0,infinite:!1,price:120,ammoPrice:25,ammoPack:60,length:.78,startReserve:90},ak47:{name:"AK-47",file:"models/ak47.glb",dmg:2,rate:.1,pellets:1,spread:.05,mag:30,reload:1.3,recoil:.3,range:10,splash:0,infinite:!1,price:180,ammoPrice:30,ammoPack:60,length:.82,startReserve:90},spas:{name:"SPAS-12",file:"models/spas.glb",dmg:1,rate:.6,pellets:6,spread:.14,mag:8,reload:1.5,recoil:.6,range:7,splash:0,infinite:!1,price:270,ammoPrice:40,ammoPack:16,length:.72,startReserve:24},aa12:{name:"AA-12",file:"models/aa12.glb",dmg:1,rate:.2,pellets:5,spread:.17,mag:20,reload:1.8,recoil:.4,range:7,splash:0,infinite:!1,price:420,ammoPrice:50,ammoPack:20,length:.72,startReserve:40},glock:{name:"GLOCK",file:"models/glock.glb",dmg:1,rate:.16,pellets:1,spread:.03,mag:17,reload:.75,recoil:.18,range:8,splash:0,infinite:!1,price:40,ammoPrice:15,ammoPack:51,length:.32,startReserve:51},python:{name:"PYTHON",file:"models/python.glb",dmg:4,rate:.6,pellets:1,spread:.012,mag:6,reload:1.4,recoil:.55,range:10,splash:0,infinite:!1,price:105,ammoPrice:25,ammoPack:18,length:.38,startReserve:24},mp5:{name:"MP5",file:"models/mp5.glb",dmg:1,rate:.075,pellets:1,spread:.045,mag:30,reload:1,recoil:.12,range:8.5,splash:0,infinite:!1,price:150,ammoPrice:25,ammoPack:90,length:.62,startReserve:90},sig552:{name:"SIG 552",file:"models/sig552.glb",dmg:2,rate:.09,pellets:1,spread:.035,mag:30,reload:1.2,recoil:.2,range:10,splash:0,infinite:!1,price:210,ammoPrice:30,ammoPack:60,length:.8,startReserve:90},aug:{name:"AUG",file:"models/aug.glb",dmg:2,rate:.1,pellets:1,spread:.03,mag:30,reload:1.15,recoil:.18,range:10.5,splash:0,infinite:!1,price:240,ammoPrice:30,ammoPack:60,length:.8,startReserve:90},high_power_ar:{name:"HIGH POWER AR",file:"models/halo_ar.glb",dmg:3,rate:.13,pellets:1,spread:.03,mag:30,reload:1.4,recoil:.28,range:11,splash:0,infinite:!1,price:300,ammoPrice:35,ammoPack:60,length:.8,startReserve:90},mossberg:{name:"MOSSBERG",file:"models/mossberg.glb",dmg:1,rate:.9,pellets:7,spread:.16,mag:6,reload:1.6,recoil:.7,range:7,splash:0,infinite:!1,price:225,ammoPrice:35,ammoPack:16,length:.7,startReserve:24},tac_sniper:{name:"TAC SNIPER",file:"models/tac_sniper.glb",dmg:6,rate:1,pellets:1,spread:.002,mag:5,reload:1.8,recoil:.8,range:14,splash:0,infinite:!1,price:480,ammoPrice:50,ammoPack:10,length:1.05,startReserve:15},barrett:{name:"BARRETT .50",file:"models/barrett.glb",dmg:9,rate:1.4,pellets:1,spread:.003,mag:8,reload:2.2,recoil:1,range:15,splash:0,infinite:!1,price:570,ammoPrice:60,ammoPack:8,length:1.15,startReserve:16},rpg7:{name:"RPG-7",file:"models/rpg7.glb",dmg:8,rate:1.6,pellets:1,spread:.02,mag:1,reload:1.8,recoil:.6,range:12,splash:2.2,infinite:!1,price:540,ammoPrice:70,ammoPack:3,length:.95,startReserve:4},javelin:{name:"JAVELIN",file:"models/javelin.glb",dmg:10,rate:2.2,pellets:1,spread:.06,mag:1,reload:2,recoil:.6,range:14,splash:2.6,infinite:!1,price:600,ammoPrice:80,ammoPack:3,length:1.1,startReserve:4},m202:{name:"M202",file:"models/m202.glb",dmg:4,rate:.4,pellets:1,spread:.03,mag:4,reload:2.6,recoil:.5,range:11,splash:1.8,infinite:!1,price:675,ammoPrice:90,ammoPack:4,length:.9,startReserve:8},type100:{name:"TYPE 100",file:"models/type100.glb",dmg:1,rate:.08,pellets:1,spread:.04,mag:30,reload:1.05,recoil:.14,range:9,splash:0,infinite:!1,price:165,ammoPrice:25,ammoPack:90,length:.68,startReserve:90}},Ci=["m9","deagle","rifle","ak47","spas","aa12","glock","python","mp5","type100","sig552","aug","high_power_ar","mossberg","tac_sniper","barrett","rpg7","javelin","m202"],du={m9:[["LASER SIGHT",{laser:1}],["EXTENDED MAG",{mag:35}],["HOLLOW POINT",{dmg:2}]],glock:[["SWITCH",{rate:.45}],["EXTENDED MAG",{mag:50}],["QUICK MAG",{reload:.55}]],python:[["EXT CYLINDER",{mag:12}],["DOUBLE-SHOT MOD",{rate:.55}],["EXPLOSIVE ROUNDS",{splashSet:1.6}]],deagle:[["HOLLOW POINT",{dmg:2}],["LASER SIGHT",{laser:1}],["EXTENDO MAG",{mag:14}]],mp5:[["EXTENDO",{mag:55}],["SILENCER",{rate:.8}],["DOUBLE DAMAGE",{dmg:2}]],type100:[["EXTENDED MAG",{mag:60}],["FAST MAG",{reload:.55}],["LASER SIGHT",{laser:1}]],sig552:[["EXTENDO",{mag:45}],["FOREGRIP",{spread:.5,recoil:.5}],["DOUBLE DAMAGE",{dmg:2}]],aug:[["EXTENDO",{mag:50}],["LASER SIGHT",{laser:1,spread:.7}],["FOREGRIP",{spread:.6,recoil:.5}]],high_power_ar:[["MAG EXTENSION",{mag:60}],["GRENADE LAUNCHER",{gl:1}],["DOUBLE DAMAGE",{dmg:2}]],rifle:[["LASER SIGHT",{laser:1}],["EXTENDO",{mag:72}],["SWITCH",{rate:.6}]],ak47:[["EXTENDO",{mag:50}],["QUICK MAG",{reload:.6}],["FOREGRIP",{recoil:.4,spread:.75}]],mossberg:[["QUICK RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}],["SLUGS",{dmg:2}]],spas:[["FOREGRIP",{recoil:.4,spread:.75}],["EXTENDED TUBE",{mag:16}],["INCENDIARY",{burn:1}]],aa12:[["40 ROUND MAG",{mag:40}],["QUICK RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}]],tac_sniper:[["EXTENDED MAG",{mag:8}],["DOUBLE DAMAGE",{dmg:2}],["HQ SCOPE",{range:1.4}]],barrett:[["EXTENDED MAG",{mag:16}],["FIRE RATE UP",{rate:.65}],["HQ SCOPE",{range:1.4}]],javelin:[["FASTER LOCK-ON",{rate:.6,reload:.7}],["BIGGER EXPLOSION",{splash:1.6}],["TWIN MISSILES",{pellets:2}]],rpg7:[["STRONGER MISSILE",{dmg:1.8}],["FASTER RELOAD",{reload:.55}],["LASER SIGHT",{laser:1}]],m202:[["8-ROCKET VOLLEY",{mag:8}],["BIGGER EXPLOSION",{splash:1.6}],["SWITCH MODULE",{rate:.6}]]},ap=(n,e)=>{let t=Oe[n].price?Math.round(Oe[n].price/1.5):0,i=Math.max([60,140,300][e],Math.round((t||80)*[.8,1.8,3.6][e]/5)*5);return Math.round(i*[1.5,1.8,2.2][e]/5)*5},ji={m9:"pistol",glock:"pistol",deagle:"pistol",python:"pistol",mp5:"smg",type100:"smg",ak47:"rifle",sig552:"rifle",aug:"rifle",rifle:"rifle",high_power_ar:"rifle",mossberg:"shotgun",spas:"shotgun",aa12:"shotgun",tac_sniper:"sniper",barrett:"sniper",rpg7:"explosive",javelin:"explosive",m202:"explosive"},ir={pistol:{name:"PISTOL",tag:"PST",color:"#ffd24a"},smg:{name:"SMG",tag:"SMG",color:"#4fb8ff"},rifle:{name:"RIFLE",tag:"AR",color:"#ff8a2a"},shotgun:{name:"SHOTGUN",tag:"SG",color:"#ff3b5c"},sniper:{name:"SNIPER",tag:"SNP",color:"#b06bff"},explosive:{name:"EXPLOSIVE",tag:"EXP",color:"#6f8f2a"}},zc={spd:{name:"MOVE SPEED",base:50,max:5,desc:n=>"+"+n*8+"% move speed"},dmg:{name:"ATTACK DAMAGE",base:80,max:5,desc:n=>"+"+n*15+"% damage on every gun"},red:{name:"DAMAGE REDUCTION",base:70,max:5,desc:n=>"-"+n*6+"% damage taken"},coin:{name:"COIN DROP",base:60,max:5,desc:n=>"+"+n*20+"% coins from slimes"},hp:{name:"MAX HEALTH",base:60,max:5,desc:n=>"+"+n*25+" max HP"}},J0=(n,e)=>Math.round(zc[n].base*Math.pow(1.9,e)*[1.5,1.8,2.2,2.6,3][e]/5)*5,Qs=12,fu=[0,15,40,75,120,175,240,315,400,495,600,715],NE={blue:1,green:1,red:2,pink:2,yellow:2,purple:4,white:2},op={m9:1,glock:1,rifle:1,deagle:2,mp5:2,python:3,ak47:3,mossberg:3,type100:4,sig552:5,spas:5,aug:6,tac_sniper:7,high_power_ar:8,rpg7:8,aa12:9,javelin:10,barrett:11,m202:12},pu=n=>op[n]||1,cp=(n,e)=>Math.min(Qs,Math.max([2,5,8][e],pu(n)+[0,1,2][e])),mo=n=>b.boost&&b.boost[n]||0,jr=()=>b.mode==="arena"?1:1+.15*mo("dmg"),$0=()=>1+.2*mo("coin"),Hc=[{name:"BASIC SHIELD I",kind:"Basic",max:50,price:105,color:4892927,css:"#4aa8ff"},{name:"BASIC SHIELD II",kind:"Basic",max:80,price:210,color:4892927,css:"#4aa8ff"},{name:"KNOCKBACK SHIELD I",kind:"Knockback",max:100,price:375,color:16724804,css:"#ff3344",push:{every:3,r:2.8,f:7,dmg:0}},{name:"KNOCKBACK SHIELD II",kind:"Knockback",max:120,price:610,color:16724804,css:"#ff3344",push:{every:1.8,r:3.4,f:10,dmg:1}},{name:"FLAME AURA SHIELD I",kind:"Flame Aura",max:140,price:1e3,color:16752672,css:"#ffa020",push:{every:1.8,r:3.4,f:10,dmg:1},burn:{r:3,dps:2}},{name:"FLAME AURA SHIELD II",kind:"Flame Aura",max:170,price:1585,color:16752672,css:"#ffa020",push:{every:1.4,r:3.8,f:12,dmg:2},burn:{r:3.8,dps:4}}],Ai={none:{name:"DEFAULT",price:0,css:"linear-gradient(135deg,#777,#333)"},camo:{name:"CAMO GREEN",price:150,css:"repeating-linear-gradient(45deg,#4d6b2e 0 6px,#2f4419 6px 11px,#7a8f4a 11px 15px)"},neon:{name:"NEON PINK",price:200,css:"linear-gradient(135deg,#ff9ae6,#ff1aa8)"},chrome:{name:"CHROME",price:250,css:"linear-gradient(135deg,#fff,#9aa6b2 50%,#eef3f8)"},gold:{name:"GOLD",price:300,css:"linear-gradient(135deg,#fff2a8,#ffc83d 45%,#a8741a)"},galaxy:{name:"GALAXY",price:400,css:"radial-gradient(circle at 30% 30%,#ff8af0,#6a2bd8 40%,#0b0628 80%)"}},xi={get(n,e){try{let t=JSON.parse(localStorage.getItem(n));return t??e}catch{return e}},set(n,e){try{localStorage.setItem(n,JSON.stringify(e))}catch{}}},ws=xi.get("tamakiSkins",{owned:["none"],eq:{}});ws.owned.includes("none")||ws.owned.push("none");var Pn=xi.get("tamakiWKills",{}),Gr=[["first_blood","FIRST BLOOD","Slay your first slime"],["kills100","SLIME HUNTER","Slay 100 slimes (lifetime)"],["kills1000","SLIME SLAYER","Slay 1,000 slimes (lifetime)"],["wave5","WARMED UP","Reach wave 5"],["wave10","SURVIVOR","Reach wave 10"],["wave15","VETERAN","Reach wave 15"],["wave20","LEGEND","Reach wave 20"],["first_gun","NEW TOY","Buy a gun in the shop"],["arsenal","FULL ARSENAL","Carry 4 guns at once"],["maxed","FULLY LOADED","Buy all 3 upgrades on one gun"],["shield1","BUBBLE UP","Buy a Basic Shield"],["knock","BACK OFF!","Unlock the Knockback Shield"],["flame","TOO HOT TO TOUCH","Max out the Flame Aura Shield"],["boost","POWERED UP","Buy a player boost"],["skin","DRIP","Buy a gun skin"],["supply","RESUPPLY","Pick up an ammo box"],["medic","MEDIC!","Pick up a health drop"],["rich","MONEY BAGS","Hold 1,000 coins at once"],["sniper","SHARPSHOOTER","50 sniper kills (lifetime)"],["boom","KABOOM","50 launcher kills (lifetime)"]],er=xi.get("tamakiAch",{}),Fc=[];function Ks(n){Fc.push(n),Fc.length===1&&Z0()}function Z0(){let n=G("toast");!n||!Fc.length||(n.innerHTML=Fc[0],n.classList.add("on"),setTimeout(()=>{n.classList.remove("on"),setTimeout(()=>{Fc.shift(),Z0()},350)},2300))}function dn(n){if(er[n])return;let e=Gr.find(t=>t[0]===n);if(e){er[n]=new Date().toISOString(),xi.set("tamakiAch",er),Ks("\u{1F3C6} <b>ACHIEVEMENT</b><br>"+e[1]);try{nn()}catch{}}}function F0(n){let e=0;for(let t in Pn)ji[t]===n&&(e+=Pn[t]);return e}function Ki(n){let e=Oe[n],t=Object.assign({},e,{laser:0,gl:0,burn:0}),i=b.upg&&b.upg[n]||[];return(du[n]||[]).forEach(([,s],r)=>{if(i[r])for(let a in s){let o=s[a];a==="mag"||a==="pellets"?t[a]=o:a==="splashSet"?t.splash=o:a==="laser"?(t.laser=1,t.range*=1.25,t.spread*=.8):a==="gl"||a==="burn"?t[a]=1:t[a]*=o}}),t}var Q0={blue:"models/enemy.glb",green:"models/green_slime.glb",red:"models/red_slime.glb",pink:"models/slime_pink.glb",yellow:"models/slime_yellow.glb",purple:"models/slime_purple.glb",white:"models/slime_white.glb"},kn={blue:{h:1.25,hp:n=>2+Math.floor(n*.7),spd:1.7,spdW:.15,gold:[3,5],score:10,shadow:1.3,sc:.9,atk:8,color:5224703,face:0},green:{h:1.25,hp:n=>3+Math.floor(n*.6),spd:1.7,spdW:.15,gold:[5,8],score:14,shadow:1.3,sc:.9,atk:0,color:6750088,face:0},red:{h:1.4,hp:n=>5+Math.floor(n*1.1),spd:2.6,spdW:.22,gold:[8,12],score:20,shadow:1.6,sc:1.05,atk:12,color:16729190,face:0},pink:{h:1.3,hp:n=>3+Math.floor(n*.75),spd:1.5,spdW:.12,gold:[8,12],score:18,shadow:1.35,sc:.95,atk:0,color:16738997,face:0},yellow:{h:1.2,hp:n=>4+Math.floor(n*.85),spd:2.4,spdW:.16,gold:[10,15],score:22,shadow:1.9,sc:1.05,atk:0,color:16769354,fly:3.25,face:0},purple:{h:1.85,hp:n=>14+Math.floor(n*2.2),spd:.85,spdW:.06,gold:[16,22],score:32,shadow:2.3,sc:1.5,atk:16,color:10112511,tank:!0,face:0},white:{h:1.3,hp:n=>3+Math.floor(n*.7),spd:1.35,spdW:.11,gold:[6,10],score:16,shadow:1.35,sc:.95,atk:0,color:15921386,face:0}},Ep=Object.keys(Q0),FE=28,U0={green:1,pink:1,white:1},ex=G("c"),go=new Ga({canvas:ex,antialias:!0,powerPreference:"high-performance"});go.setPixelRatio(Math.min(window.devicePixelRatio||1,2));go.outputColorSpace=lt;go.toneMapping=Na;go.toneMappingExposure=1.15;var re=new Mr,tx=9090784;re.background=new Te(tx);re.fog=new No(tx,80,320);var di=new Lt(42,1,.1,420);re.add(new Ca(16777215,7044442,2.2));var nx=new ms(16777215,2.2);nx.position.set(6,12,8);re.add(nx);function UE(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#4a4e54",e.fillRect(0,0,256,256),e.fillStyle="#45494f",e.fillRect(0,0,128,128),e.fillRect(128,128,128,128),e.strokeStyle="rgba(0,0,0,.22)",e.lineWidth=2,e.strokeRect(0,0,256,256);let t=new Wn(n);return t.wrapS=t.wrapT=Gn,t.repeat.set(28,28),t.colorSpace=lt,t.anisotropy=4,t}var yu=new Se(new bn(200,200),new Ct({map:UE()}));yu.rotation.x=-Math.PI/2;yu.position.y=-.04;yu.visible=!1;re.add(yu);var OE=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(0,0,0,.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Wn(n)})(),kE=new bn(1,1).rotateX(-Math.PI/2),BE=new He({map:OE,transparent:!0,depthWrite:!1});function Tp(n){let e=new Se(kE,BE);return e.scale.set(n,1,n),e.position.y=.02,re.add(e),e}var zE=new Aa,HE=new Gh(zE).setMeshoptDecoder(x0),O0={},tu=n=>new Promise((e,t)=>HE.load(n,e,i=>{O0[n]=i.total?i.loaded/i.total:0;let s=Object.values(O0),r=Math.round(s.reduce((a,o)=>a+o,0)/Math.max(1,Object.keys(sn).length+Object.keys(Oe).length+Ep.length+Tc.length)*100);G("loading").textContent=r+"%",b.phase==="loading"&&(G("tload").textContent="Loading "+r+"%")},t)),b={phase:"loading",score:0,wave:0,hp:100,maxHp:100,best:+(localStorage.getItem("tamakiBest")||0),shots:0,kills:0,coins:0,char:Y0(Jt.get("char")||"tamaki"),slots:["m9"],equipped:"m9",ammo:{},upg:{},shopT:0,pending:null,shield:0,shieldMax:0,hitT:99,emoting:!1,boost:{},shStep:-1,waveBonus:0,charmT:0,charmFrom:null,charmImmune:0,sleepT:0,statusImmune:0,mode:Jt.has("spectate")||Jt.has("arena")||Jt.get("mode")==="arena"?"arena":"wave",spectate:Jt.has("spectate"),downT:0,arenaT:0,xp:0,level:1,poisonT:0,poisonTick:0,freezeT:0,chill:[],fireT:0};function ix(){b.ammo={};for(let n of Ci){let e=Oe[n];b.ammo[n]={mag:e.mag,reserve:e.infinite?1/0:0}}b.ammo.m9.reserve=Oe.m9.startReserve}ix();window.__game=b;var Uc={},As={},tr={},lp={},K,dt,bt=null,to=null,Ht=[],fi=[],gi=[],Ri=[],ru=[],Ys=[];function GE(n){for(let e of n.tracks)if(/Hips\.position$/.test(e.name))for(let t=0;t<e.values.length;t+=3)e.values[t]=e.values[0],e.values[t+2]=e.values[2];return n}function VE(n,e){let t=e.scene,i=null;t.traverse(u=>{u.isMesh&&(u.frustumCulled=!1),u.isBone&&/RightHand$/.test(u.name)&&(i=u)});let s=new nc(t),r={};for(let u of e.animations){GE(u);let d=s.clipAction(u);r[u.name]=d}let a=r.Idle_9;a&&(a.play(),s.update(0),t.updateMatrixWorld(!0));let o=new Nt().setFromObject(t,!0),l=1.7/(o.max.y-o.min.y||1.7);return t.scale.multiplyScalar(l),t.position.y-=o.min.y*l,a&&a.stop(),s.stopAllAction(),{gltf:e,model:t,mixer:s,actions:r,hand:i}}function wp(n){return sn[n].dance}function Bn(n,e,t=.18,i=!1,s){let r=n.actions[e]||n.actions.Idle_9;if(r){if(s){if(s.loco===r)return;r.reset().setEffectiveWeight(1).fadeIn(t),i?(r.setLoop(dc,1),r.clampWhenFinished=!0):(r.setLoop(fc),r.clampWhenFinished=!1),r.play(),s.loco&&s.loco!==r&&s.loco.fadeOut(t),s.loco=r;return}to===r&&n===bt||(r.reset().setEffectiveWeight(1).fadeIn(t),i?(r.setLoop(dc,1),r.clampWhenFinished=!0):(r.setLoop(fc),r.clampWhenFinished=!1),r.play(),to&&to!==r&&to.fadeOut(t),to=r)}}function Mu(n,e){n=Y0(n),Uc[n]||(n="tamaki"),b.char=n,bt&&bt!==Uc[n]&&(K.remove(bt.model),bt.mixer.stopAllAction()),bt=Uc[n],bt.model.parent||K.add(bt.model),to=null,bt.mixer.stopAllAction(),e?Bn(bt,wp(n),.01):Bn(bt,"Idle_9",.01),G("hplbl").textContent=sn[n].name,G("badge").textContent=sn[n].name[0],document.documentElement.style.setProperty("--cc",Sp[n]||"#3ddc84"),document.querySelectorAll("#chars button").forEach(t=>t.classList.toggle("on",t.dataset.char===n))}var au=new WeakMap,WE=(()=>{let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#d8ecff"),t.addColorStop(.45,"#ffffff"),t.addColorStop(.5,"#8aa0b8"),t.addColorStop(.55,"#3a3028"),t.addColorStop(1,"#151210"),e.fillStyle=t,e.fillRect(0,0,256,128),e.fillStyle="rgba(255,255,255,.9)",e.fillRect(40,20,30,18),e.fillRect(170,30,40,12);let i=new Wn(n);return i.mapping=Ua,i.colorSpace=lt,i})();function k0(n){let e=document.createElement("canvas");e.width=e.height=128,n(e.getContext("2d"));let t=new Wn(e);return t.colorSpace=lt,t.wrapS=t.wrapT=Gn,t}var jf={};function sx(n){if(jf[n])return jf[n];let e=new hs({envMap:WE,side:tn});if(n==="gold")e.color.set(16762941),e.metalness=1,e.roughness=.25,e.emissive.set(3810560);else if(n==="chrome")e.color.set(16054524),e.metalness=1,e.roughness=.1,e.emissive.set(1711394);else if(n==="neon")e.color.set(16732120),e.metalness=.2,e.roughness=.35,e.emissive.set(16718504),e.emissiveIntensity=.55;else if(n==="camo")e.map=k0(t=>{t.fillStyle="#4d6b2e",t.fillRect(0,0,128,128);let i=["#2f4419","#7a8f4a","#3b2f1c"];for(let s=0;s<40;s++)t.fillStyle=i[s%3],t.beginPath(),t.ellipse(Math.random()*128,Math.random()*128,6+Math.random()*14,4+Math.random()*8,Math.random()*3,0,7),t.fill()}),e.roughness=.9,e.metalness=0;else if(n==="galaxy"){let t=k0(i=>{let s=i.createLinearGradient(0,0,128,128);s.addColorStop(0,"#1a0640"),s.addColorStop(.5,"#6a2bd8"),s.addColorStop(1,"#ff4fd8"),i.fillStyle=s,i.fillRect(0,0,128,128);for(let r=0;r<90;r++)i.fillStyle="rgba(255,255,255,"+(.4+Math.random()*.6)+")",i.fillRect(Math.random()*128,Math.random()*128,1.5,1.5)});e.map=t,e.emissiveMap=t,e.emissive.set(16777215),e.emissiveIntensity=.45,e.metalness=.3,e.roughness=.3}return jf[n]=e}var rx={none:0,camo:25,neon:75,chrome:150,gold:300,galaxy:600},Oc=(n,e)=>e==="none"||ws.owned.includes(e)||(Pn[n]||0)>=rx[e],Vr=n=>ws.eq[n]&&Ai[ws.eq[n]]&&Oc(n,ws.eq[n])?ws.eq[n]:"none";function ax(n){let e=As[n];if(!e)return;let t=Vr(n);e.traverse(i=>{i.isMesh&&(au.has(i)||au.set(i,i.material),i.material=t==="none"?au.get(i):sx(t))})}function qE(n,e){let t=Oe[n],i=new yt,s=e.scene,r=new Nt().setFromObject(s),a=r.getSize(new D),o=r.getCenter(new D);s.position.sub(o);let c=new yt;return c.add(s),c.scale.setScalar(t.length/Math.max(a.x,.01)),c.rotation.y=LE?Math.PI/2:-Math.PI/2,c.position.set(0,-.02,.16),i.add(c),i.userData.muzzle=new D(0,.03,.16+t.length*.52),i.visible=!1,re.add(i),i}async function XE(){let n=Object.keys(sn),e=Ci,t=Ep,[i,s,r]=await Promise.all([Promise.all(n.map(a=>tu(sn[a].file))),Promise.all(e.map(a=>tu(Oe[a].file))),Promise.all(t.map(a=>tu(Q0[a])))]);K=new yt,re.add(K),K.userData.shadow=Tp(1.2),n.forEach((a,o)=>{Uc[a]=VE(a,i[o])}),e.forEach((a,o)=>{As[a]=qE(a,s[o]),ax(a)}),t.forEach((a,o)=>{let c=r[o].scene,l=new Nt().setFromObject(c),u=l.getSize(new D),d=kn[a].h,f=d/Math.max(u.y,.01);c.scale.setScalar(f),c.position.y=-l.min.y*f,c.traverse(p=>{!p.isMesh||!p.material||(p.material.emissive=new Te(0),p.material.side=tn,p.castShadow=p.receiveShadow=!1,p.frustumCulled=!1)}),tr[a]=c,lp[a]={h:d,r:Math.max(u.x,u.z)*f*.5}}),await D0(tu,re),Mu(b.char,!0),dt=As[b.equipped],ox(),b.phase="ready",G("startbtn").disabled=!1,G("startbtn").textContent="START",G("loading").textContent="",G("tload").textContent="Ready!",Jt.has("autostart")&&Wc()}var In={},Kf=null;function ox(n){if(!Kf){let o=new Ga({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});o.setSize(192,96),o.setPixelRatio(1),o.outputColorSpace=lt,o.setClearColor(3818836,1);let c=new Mr;c.add(new ec(16777215,2.2));let l=new ms(16777215,2);l.position.set(2,3,3),c.add(l),Kf={r:o,sc:c,cam:new Lt(40,2,.01,20)}}let{r:e,sc:t,cam:i}=Kf,s=new Nt,r=new D,a=new D;for(let o of n?[n]:Ci){let c=As[o].clone(!0);c.visible=!0,c.position.set(0,0,0),c.rotation.set(.2,.95,.15),t.add(c),c.updateMatrixWorld(!0),s.setFromObject(c),s.getSize(r),s.getCenter(a);let l=Math.max(r.x,r.y,r.z,.2);i.position.set(a.x+l*.42,a.y+l*.22,a.z+l*.78),i.lookAt(a),e.render(t,i),In[o]=e.domElement.toDataURL("image/png"),t.remove(c)}}var pi=new Se(new Nn(.95,16,12),new He({color:6737151,transparent:!0,opacity:.2,depthWrite:!1}));pi.visible=!1;re.add(pi);var Wr=new Nn(.11,8,6),cx=new He({color:16773754}),jE=new He({color:13959002}),KE=new He({color:5635871,transparent:!0,opacity:.45,blending:xs,depthWrite:!1}),YE=new He({color:8257338,transparent:!0,opacity:.35,blending:xs,depthWrite:!1}),JE=new ii(.28,.42,20).rotateX(-Math.PI/2),$E=new He({color:6749986,transparent:!0,opacity:.7,blending:xs,depthWrite:!1}),ZE=new ii(.45,.62,24).rotateX(-Math.PI/2);function QE(n,e,t){let i=new Se(Wr,jE);i.position.copy(n),i.scale.setScalar(2.2);let s=new Se(Wr,KE);s.scale.setScalar(1.9),i.add(s),re.add(i);let r=[.75,.55,.38].map(c=>{let l=new Se(Wr,YE);return l.scale.setScalar(2.2*c),l.position.copy(n),re.add(l),l}),a=new Se(JE,$E);a.position.set(n.x,.05,n.z),re.add(a);let o=new Se(ZE,new He({color:10354490,transparent:!0,opacity:0,blending:xs,depthWrite:!1}));o.position.set(t.x,.06,t.z),re.add(o),gi.push({mesh:i,v:e.multiplyScalar(4.4),life:4,spit:{trail:r,ring:a,tgt:o,hist:[],t:0}})}function zr(n,e){if(re.remove(n.mesh),n.spit){for(let t of n.spit.trail)re.remove(t);re.remove(n.spit.ring),re.remove(n.spit.tgt),n.spit.tgt.material.dispose()}if(n.kiss)for(let t of n.kiss.trail)re.remove(t);if(n.puff)for(let t of n.puff.trail)re.remove(t);if(n.smoke)for(let t of n.smoke)re.remove(t);e&&vn(n.mesh.position,n.puff?14210286:n.kiss?16738997:9240378,n.puff?10:n.kiss?14:12,3.2)}function hp(n=16732067,e=1){let t=new yt,i=new He({color:n,transparent:!0,depthWrite:!1,fog:!1}),s=new Nn(.16,8,6),r=new Se(s,i);r.position.set(-.1,.1,0);let a=new Se(s,i);a.position.set(.1,.1,0);let o=new Se(new qo(.2,.28,6),i);return o.rotation.z=Math.PI,o.position.set(0,-.12,0),t.add(r,a,o),t.scale.setScalar(e),t}function eT(n,e,t){let i=hp(16732067,1.15);i.position.copy(n),re.add(i);let s=new He({color:16747220,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),r=[.7,.5,.32].map(a=>{let o=hp(16747220,a);return o.children.forEach(c=>{c.material=s}),o.position.copy(n),re.add(o),o});gi.push({mesh:i,v:e.multiplyScalar(5.2),life:3.5,kiss:{trail:r,hist:[],t:0,from:t}})}var tT=new He({color:15262968,transparent:!0,opacity:.72,depthWrite:!1,fog:!1}),nT=new He({color:13157600,transparent:!0,opacity:.4,depthWrite:!1,fog:!1}),iT=new Nn(.28,10,8);function B0(n=1,e=tT){let t=new yt,i=[[0,0,0,1],[.22,.12,.08,.7],[-.2,.08,-.1,.65],[.05,.2,-.16,.55],[-.08,-.1,.18,.5]];for(let[s,r,a,o]of i){let c=new Se(iT,e);c.position.set(s,r,a),c.scale.setScalar(o),t.add(c)}return t.scale.setScalar(n),t}function sT(n,e){let t=B0(1.15);t.position.copy(n),re.add(t);let i=[.85,.62,.42].map(s=>{let r=B0(s,nT);return r.position.copy(n),re.add(r),r});gi.push({mesh:t,v:e.multiplyScalar(2.55),life:4.6,puff:{trail:i,hist:[],t:0}})}var ou=[],rT=new ii(.55,1,32).rotateX(-Math.PI/2),aT=new Nn(1,14,10);function Ts(n,e){return(e||un).copy(n.obj.position).setY(n.obj.position.y+n.obj.scale.y*n.h*.5)}function Hr(n,e,t,i,s={}){if(!e||e<=0)return 0;let r=s.color||16752704;Ka(e>2.4?1.35:e>1.7?1:.7),vn(n,r,16+Math.floor(e*3),5+e);let a=new He({color:16769162,transparent:!0,opacity:.9,side:tn,depthWrite:!1,fog:!1}),o=new He({color:r,transparent:!0,opacity:.38,depthWrite:!1,fog:!1}),c=new Se(rT,a);c.position.set(n.x,n.y+.05,n.z),c.scale.setScalar(.2),re.add(c);let l=new Se(aT,o);l.position.copy(n),l.scale.setScalar(.2),re.add(l),ou.push({ring:c,sph:l,ringMat:a,sphMat:o,life:.62,max:.62,radius:e});let u=0;for(let d of Ht){if(d.dying)continue;Ts(d,hn);let f=hn.distanceTo(n);if(f>e+d.r||Vi(n.x,n.z,d.obj.position.x,d.obj.position.z,Math.max(.9,n.y)))continue;let p=1-Math.min(1,f/(e+d.r)),x=.35+.65*p*p;if(!d.tank){let S=d.obj.position.x-n.x,g=d.obj.position.z-n.z,m=Math.hypot(S,g)||1;d.kv={x:S/m*4*x,z:g/m*4*x}}Ic(d,t*x,i),u++}if(b.mode==="arena")for(let d of qc()){if(!d||d.downT>0)continue;Ts(d,hn);let f=hn.distanceTo(n);if(f>e+d.r||Vi(n.x,n.z,d.obj.position.x,d.obj.position.z,Math.max(.9,n.y)))continue;let p=1-Math.min(1,f/(e+d.r)),x=.35+.65*p*p;Zx(d,t*x,s.src,i),u++}return u}function oT(n){for(let e=ou.length-1;e>=0;e--){let t=ou[e];t.life-=n;let i=1-Math.max(0,t.life)/t.max,s=t.radius*(.2+.8*i);t.ring.scale.setScalar(Math.max(.05,s)),t.sph.scale.setScalar(Math.max(.05,s)),t.ringMat.opacity=.9*(1-i),t.sphMat.opacity=.38*(1-i)*(1-i),t.life<=0&&(re.remove(t.ring),re.remove(t.sph),t.ringMat.dispose(),t.sphMat.dispose(),ou.splice(e,1))}}function z0(n,e){let t=new Se(Wr,new He({color:13157048,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}));if(t.position.copy(n),t.position.x+=(Math.random()-.5)*.16,t.position.z+=(Math.random()-.5)*.16,t.scale.setScalar(1.05+Math.random()*.7),re.add(t),e.push(t),e.length>28){let i=e.shift();re.remove(i),i.material&&i.material!==Cp&&i.material.dispose?.()}}var lx=[];(function(){for(let e=0;e<5;e++){let t=hp(16732067,.7);t.visible=!1,re.add(t),lx.push(t)}})();function Yf(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.clearRect(0,0,64,64),e.font="900 48px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="#c9d8ff",e.strokeStyle="#2a3358",e.lineWidth=5,e.strokeText("Z",32,34),e.fillText("Z",32,34);let t=new Wn(n);t.colorSpace=lt;let i=new Se(new bn(.32,.32),new He({map:t,transparent:!0,depthWrite:!1,fog:!1}));return i.visible=!1,re.add(i),i}var hx=[Yf(),Yf(),Yf()];function ux(){return b.charmT>0||b.sleepT>0||b.freezeT>0||b.poisonT>0}function xo(){return!ux()&&(b.statusImmune||0)<=0&&(b.charmImmune||0)<=0}function dx(n){let e=G("sleeptint");e&&e.classList.toggle("on",!!n),hx.forEach(t=>{t.visible=!!n})}function Kr(n){let e=ux(),t=b.freezeT>0;if(b.charmT=0,b.charmFrom=null,b.sleepT=0,b.freezeT=0,b.poisonT=0,dx(!1),t&&!n)try{vn(un.set(K.position.x,.9,K.position.z),12578559,18,5)}catch{}e&&!n&&(b.statusImmune=t?2.4:1.15,b.charmImmune=b.statusImmune)}function cT(n,e=2){return xo()?(b.charmT=e,b.charmFrom=n,b.charmImmune=0,b.statusImmune=0,!0):!1}function lT(n){return xo()?(b.sleepT=n??2+Math.random()*.5,dx(!0),!0):!1}function up(){b.charmT>0&&Kr()}function hT(){b.sleepT>0&&Kr()}function uT(n=1.5){if(!xo())return!1;b.freezeT=n,b.chill=[],b.charmImmune=0,b.statusImmune=0;try{nn()}catch{}return!0}function dT(){xo()&&(b.chill.push(4),b.chill.length>=3&&uT(1.5))}function fT(n=4){return xo()?(b.poisonT=n,b.poisonTick=.5,b.charmImmune=0,b.statusImmune=0,!0):!1}var qr=new yt;{let n=new Se(new zt(1.2,2.05,1.2),new Ko({color:10479871,emissive:2781328,specular:16777215,shininess:90,transparent:!0,opacity:.5,depthWrite:!1}));n.position.y=1;let e=new Er(new Xo(n.geometry),new os({color:15334399}));e.position.y=1,qr.add(n,e),qr.visible=!1,re.add(qr)}var pT=new ii(.9,1,40).rotateX(-Math.PI/2),mT=new Tr(1,40).rotateX(-Math.PI/2);function fx(n,e,t,i){let s=new yt,r=new He({color:i,transparent:!0,opacity:.9,depthWrite:!1,side:tn}),a=new He({color:i,transparent:!0,opacity:.2,depthWrite:!1,side:tn}),o=new Se(mT,a);return s.add(new Se(pT,r),o),s.position.set(n,.07,e),s.scale.set(t,1,t),re.add(s),{g:s,disc:o,rm:r,dm:a}}function dp(n,e,t){let i=Math.max(.03,Math.min(1,e));n.disc.scale.set(i,1,i),n.rm.opacity=.55+.4*Math.abs(Math.sin(t*14)),n.dm.opacity=.16+.24*e}function Ap(n){re.remove(n.g),n.rm.dispose(),n.dm.dispose()}var Js=[];function Rp(n,e,t,i,s,r,a){let o=Object.assign({type:n,x:e,z:t,r:i,t:s,dur:s},a||{});if(n==="bolt"){let c=new Se(new wr(.16,.34,14,8),new He({color:16775088,transparent:!0,opacity:1,depthWrite:!1}));c.position.set(e,7,t),re.add(c),o.bolt=c}else o.tele=fx(e,t,i,r);Js.push(o)}var Xi=[],gT=new Tr(.62,14).rotateX(-Math.PI/2),xT=new Tr(.34,12).rotateX(-Math.PI/2),bT=new He({color:16734736,transparent:!0,opacity:.8,depthWrite:!1}),_T=new He({color:16769354,transparent:!0,opacity:.95,depthWrite:!1});function vT(n,e){Xi.length>=40&&re.remove(Xi.shift().mesh);let t=new Se(gT,bT),i=new Se(xT,_T);i.position.y=.01,t.add(i),t.position.set(n,.06,e),re.add(t),Xi.push({mesh:t,life:3.2,ph:Math.random()*6})}function yT(){for(let n of Js)n.tele&&Ap(n.tele),n.bolt&&re.remove(n.bolt);Js.length=0;for(let n of Xi)re.remove(n.mesh);Xi.length=0,b.chill=[],b.fireT=0,qr.visible=!1}function px(n){n.leap&&n.leap.tele&&Ap(n.leap.tele),n.leap=null,n.obj.position.y=0}function MT(n,e,t){let i=n.obj,s=performance.now()/1e3;if(n.leap){let r=n.leap;if(r.stage===0){r.t-=e;let o=tr.purple.scale;return n.model.scale.set(o.x*1.25,o.y*.6,o.z*1.25),dp(r.tele,1-r.t/.7,s),r.t<=0&&(r.stage=1,r.u=0,r.sx=i.position.x,r.sz=i.position.z),!0}r.u+=e/r.dur;let a=Math.min(1,r.u);if(i.position.x=r.sx+(r.tx-r.sx)*a,i.position.z=r.sz+(r.tz-r.sz)*a,i.position.y=Math.sin(Math.PI*a)*2.4,dp(r.tele,1,s),a>=1){let o=i.position.x,c=i.position.z;px(n),vn(hn.set(o,.3,c),11824127,14,5);try{Ka(.7)}catch{}if(b.phase==="play"&&Math.hypot(K.position.x-o,K.position.z-c)<1.75){Xr((kn.purple.atk||16)+b.wave);let l=K.position.x-o,u=K.position.z-c,d=Math.hypot(l,u)||1;K.position.x+=l/d*.8,K.position.z+=u/d*.8,hi(K,.45)}}return!0}if(n.leapCd=(n.leapCd==null?2+Math.random()*2:n.leapCd)-e,n.leapCd<=0&&t>3.2&&t<9.5){let r=K.position.x,a=K.position.z;return On(i.position.x,i.position.z,r,a,.9)?(n.leapCd=1,!1):(n.leap={stage:0,t:.7,dur:.7,tx:r,tz:a,tele:fx(r,a,1.75,11824127)},n.leapCd=4.5+Math.random()*1.5,!0)}return!1}function ST(n){if(b.mode==="arena")return;let e=n.obj.position.x,t=n.obj.position.z;if(n.leap&&px(n),n.kind==="red"&&Rp("boom",e,t,2.3,.65,16734736,{dmg:14+b.wave}),n.kind==="purple"&&!n.mini)for(let i=0;i<2;i++){let s=i*Math.PI+Math.random(),r=Np("purple",{x:e+Math.cos(s)*.9,z:t+Math.sin(s)*.9,y:.6,falling:!0});r.mini=!0,r.tank=!1,r.obj.scale.multiplyScalar(.5),r.r*=.5,r.hp=r.maxHp=Math.max(3,Math.round(r.maxHp*.28)),r.speed*=1.9}}var H0="";function ET(n,e){if(b.mode==="arena")return;let t=performance.now()/1e3;b.chill.length&&n>0&&(b.chill=b.chill.map(c=>c-n).filter(c=>c>0)),e&&b.poisonT>0&&n>0&&(b.poisonT-=n,b.poisonTick-=n,b.poisonTick<=0&&(b.poisonTick=.5,b.hp=Math.max(1,b.hp-(1.6+b.wave*.12)),vn(un.set(K.position.x,1.1,K.position.z),6750088,3,1.6),_t()),b.poisonT<=0&&(b.poisonT=1e-4,Kr()));let i=b.freezeT>0;qr.visible=i,i&&(qr.position.set(K.position.x,0,K.position.z),qr.rotation.y=t*.4),G("icetint").classList.toggle("on",i),G("poisontint").classList.toggle("on",b.poisonT>0);for(let c=Js.length-1;c>=0;c--){let l=Js[c];if(l.t-=n,l.type==="bolt"){l.bolt.material.opacity=Math.max(0,l.t/l.dur),l.t<=0&&(re.remove(l.bolt),Js.splice(c,1));continue}if(dp(l.tele,1-l.t/l.dur,t),l.t>0)continue;Ap(l.tele),Js.splice(c,1);let u=e&&Math.hypot(K.position.x-l.x,K.position.z-l.z)<l.r+.25;if(l.type==="boom")Hr(new D(l.x,.6,l.z),l.r,0,null,{color:16738848}),u&&!Vi(l.x,l.z,K.position.x,K.position.z,.9)&&Xr(l.dmg);else if(l.type==="thunder"){Rp("bolt",l.x,l.z,.4,.22,16775088),vn(un.set(l.x,.4,l.z),16769354,14,6);try{Ka(.7)}catch{}u&&Xr(l.dmg)}}for(let c=Xi.length-1;c>=0;c--){let l=Xi[c];l.life-=n;let u=l.life<.8?Math.max(.01,l.life/.8):1+Math.sin(t*12+l.ph)*.08;l.mesh.scale.set(u,1,u),l.life<=0&&(re.remove(l.mesh),Xi.splice(c,1))}if(e&&Xi.length&&(b.fireT-=n,b.fireT<=0)){for(let c of Xi)if(c.life>.4&&Math.hypot(K.position.x-c.mesh.position.x,K.position.z-c.mesh.position.z)<.8){b.fireT=.5,Xr(3+b.wave*.25),vn(un.set(K.position.x,.6,K.position.z),16738816,4,2.5);break}}let s="",r="",a="",o="";if(b.freezeT>0?(r="\u{1F9CA}",a="FROZEN",o="ice"):b.poisonT>0?(r="\u2620\uFE0F",a="POISONED",o="poison"):b.sleepT>0?(r="\u{1F4A4}",a="ASLEEP",o="sleep"):b.charmT>0?(r="\u{1F497}",a="CHARMED",o="charm"):b.chill.length>0&&(r="\u2744\uFE0F",a="CHILL "+b.chill.length+"/3",o="chill"),s=a,s!==H0){H0=s;let c=G("statusbar");c.className=a?o:"hidden",a&&(c.innerHTML="<span>"+r+"</span>"+a)}}function mx(n){n.carrying&&(n.carrying=!1,n.cargo&&(n.cargo.parent&&n.cargo.parent.remove(n.cargo),n.cargo=null),Np("blue",{x:n.obj.position.x+(Math.random()-.5)*.4,z:n.obj.position.z+(Math.random()-.5)*.4,y:n.obj.position.y-.35,falling:!0}))}var TT=new He({color:3800852}),Cp=new He({color:16747050}),wT=new He({color:5595194}),AT=new Rt().setFromPoints([new D,new D(0,0,1)]),$s=new cs(AT,new os({color:16719904,transparent:!0,opacity:.85}));$s.frustumCulled=!1;$s.visible=!1;re.add($s);var no=new Se(new Nn(.1,8,6),new He({color:16769162,transparent:!0,opacity:.9}));no.visible=!1;re.add(no);var cu=new Rr(16760928,0,4);re.add(cu);var RT=new Nn(.07,5,4);function vn(n,e,t=10,i=4){let s=new He({color:e,transparent:!0});for(let r=0;r<t;r++){let a=new Se(RT,s);a.position.copy(n),a.userData.v=new D((Math.random()-.5)*2,Math.random()*1.5+.3,(Math.random()-.5)*2).multiplyScalar(i),a.userData.life=.45+Math.random()*.25,re.add(a),ru.push(a)}}var CT=new wr(.16,.16,.05,12),PT=new Ct({color:16765514,emissive:6702080});function IT(n,e){let t=Math.min(e,10),i=Math.floor(e/t),s=e-i*t;for(let r=0;r<t;r++){let a=i+(s-- >0?1:0),o=new Se(CT,PT);o.rotation.x=Math.PI/2,o.position.copy(n),o.position.x+=(Math.random()-.5)*.5,o.position.z+=(Math.random()-.5)*.5,o.position.y=.35;let c=Math.random()*Math.PI*2;re.add(o),a>1&&o.scale.setScalar(Math.min(1.8,1+(a-1)*.12)),Ri.push({mesh:o,v:new D(Math.cos(c)*2,3.5,Math.sin(c)*2),life:12,magnet:!1,val:a})}}var qi=[],LT=(()=>{let n=new jo(.16,1),e=n.attributes.position,t=[],i=new Te;for(let s=0;s<e.count;s++){let r=(Math.atan2(e.getZ(s),e.getX(s))/(Math.PI*2)+.5+e.getY(s)*1.6)%1;i.setHSL((r+1)%1,1,.62),t.push(i.r,i.g,i.b)}return n.setAttribute("color",new st(t,3)),n})(),DT=new He({vertexColors:!0}),NT=new Nn(.27,8,6),gx=new He({color:16777215,transparent:!0,opacity:.4,depthWrite:!1,blending:xs});function FT(n,e){for(let t=0;t<e;t++){if(qi.length>=120){xx(1);continue}let i=new Se(LT,DT);i.add(new Se(NT,gx)),i.position.set(n.x+(Math.random()-.5)*.6,.7,n.z+(Math.random()-.5)*.6);let s=Math.random()*Math.PI*2;re.add(i),qi.push({mesh:i,v:new D(Math.cos(s)*1.6,3,Math.sin(s)*1.6),baseY:.65,ph:Math.random()*6.28,life:30,magnet:!1,spd:4})}}function UT(){for(let n of qi)re.remove(n.mesh);qi.length=0}function xx(n){if(b.mode==="arena"||b.level>=Qs){fp();return}for(b.xp+=n;b.level<Qs&&b.xp>=fu[b.level];)b.level++,OT();fp()}function OT(){let n=Object.keys(op).filter(i=>op[i]===b.level).map(i=>Oe[i].name),e=G("lvpop");e.innerHTML="LEVEL UP! <b>LV "+b.level+"</b>"+(n.length?"<small>NEW: "+n.join(" \xB7 ")+"</small>":""),e.classList.remove("go"),e.offsetWidth,e.classList.add("go");let t=G("xpbar");t.classList.remove("lvup"),t.offsetWidth,t.classList.add("lvup");for(let i=0;i<6;i++)vn(un.set(K.position.x,.9,K.position.z),new Te().setHSL(i/6,1,.6).getHex(),8,6);try{nn()}catch{}}function fp(){let n=b.level,e=b.mode!=="arena";if(G("xprow").style.display=e?"":"none",!e)return;let t=fu[n-1],i=n>=Qs?t+1:fu[n],s=n>=Qs?100:Math.max(0,Math.min(100,(b.xp-t)/(i-t)*100));G("xpfill").style.width=s+"%";let r=n>=Qs?"LV MAX":"LV "+n;G("lvl").textContent!==r&&(G("lvl").textContent=r)}var bx=new zt(.5,.36,.36),Jf={};function $f(n,e,t,i){let s=document.createElement("canvas");s.width=128,s.height=96;let r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,128,96),r.strokeStyle="rgba(0,0,0,.55)",r.lineWidth=8,r.strokeRect(4,4,120,88),i?(r.fillStyle="#e01b2f",r.beginPath(),r.moveTo(64,80),r.bezierCurveTo(10,46,26,8,64,30),r.bezierCurveTo(102,8,118,46,64,80),r.fill()):(r.fillStyle=e,r.font="900 38px Arial Black, Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,64,50));let a=new Wn(s);return a.colorSpace=lt,a}function _x(n){if(Jf[n])return Jf[n];let e=n==="health"?$f("#ffffff","#e01b2f","",!0):n==="shield"?$f("#1a4a7a","#bfe8ff","SH"):$f(ir[n].color,n==="explosive"||n==="sniper"?"#fff":"#1a1a1a",ir[n].tag);return Jf[n]=new Ct({map:e,emissive:2236962})}var pp=new ii(.35,.5,20).rotateX(-Math.PI/2);function mu(n,e){let t=new Se(bx,_x(e));t.position.set(n.x,.45,n.z),re.add(t);let i=new Se(pp,new He({color:e==="health"?16724821:new Te(ir[e].color),transparent:!0,opacity:.8,depthWrite:!1}));i.position.set(n.x,.04,n.z),re.add(i),Ys.push({mesh:t,glow:i,kind:e,life:22,t:Math.random()*6})}function kT(n){if(Math.random()<.04){mu(n,"health");return}if(Math.random()<.16){let e=[...new Set(b.slots.filter(s=>!Oe[s].infinite).map(s=>ji[s]))],t=Object.keys(ir),i=e.length&&Math.random()<.75?e[Math.floor(Math.random()*e.length)]:t[Math.floor(Math.random()*t.length)];mu(n,i)}}function BT(n){if(n.kind==="health"){if(b.hp>=b.maxHp)return!1;b.hp=Math.min(b.maxHp,b.hp+35),Ks('<span style="color:#ff4d6d">\u2764</span> +35 HP'),dn("medic")}else{let e=b.slots.filter(t=>ji[t]===n.kind&&!Oe[t].infinite);if(!e.length)return!1;for(let t of e)b.ammo[t].reserve+=Oe[t].ammoPack;Ks(`<span style="color:${ir[n.kind].color}">\u25A0</span> ${ir[n.kind].name} AMMO +`),dn("supply")}return nn(),_t(),!0}function vx(){for(let n of Ys)re.remove(n.mesh),re.remove(n.glow);Ys.length=0}window.__drop=n=>{let e=Math.random()*6.28;mu({x:K.position.x+Math.cos(e)*2.2,z:K.position.z+Math.sin(e)*2.2},n)};var Ss=new Se(new ii(.9,1.05,40).rotateX(-Math.PI/2),new He({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));Ss.visible=!1;re.add(Ss);var Es=new Se(new ii(.85,1,40).rotateX(-Math.PI/2),new He({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));Es.visible=!1;re.add(Es);var Zf=0,nu=0,Qf=0,oo=new Se(new ii(.55,.7,24).rotateX(-Math.PI/2),new He({color:16724838,transparent:!0,opacity:.85,depthWrite:!1}));oo.visible=!1;re.add(oo);var Ze={mx:0,my:0,fire:!1,auto:!0,stickId:null,sx:0,sy:0},co=G("stick"),yx=G("knob");ex.addEventListener("pointerdown",n=>{b.phase==="play"&&n.clientX<window.innerWidth*.55&&Ze.stickId===null&&(Ze.stickId=n.pointerId,Ze.sx=n.clientX,Ze.sy=n.clientY,co.style.left=n.clientX+"px",co.style.top=n.clientY+"px",co.style.display="block",yx.style.transform="",G("stickhint").classList.add("hidden"))});window.addEventListener("pointermove",n=>{if(n.pointerId!==Ze.stickId)return;let e=n.clientX-Ze.sx,t=n.clientY-Ze.sy,i=Math.hypot(e,t),s=50;i>s&&(e*=s/i,t*=s/i),Ze.mx=e/s,Ze.my=t/s,yx.style.transform=`translate(${e}px,${t}px)`});var Mx=n=>{n.pointerId===Ze.stickId&&(Ze.stickId=null,Ze.mx=Ze.my=0,co.style.display="none")};window.addEventListener("pointerup",Mx);window.addEventListener("pointercancel",Mx);var ho=G("fire");ho.addEventListener("pointerdown",n=>{n.preventDefault(),Ze.fire=!0,ho.classList.add("on")});var Pp=()=>{Ze.fire=!1,ho.classList.remove("on")};ho.addEventListener("pointerup",Pp);ho.addEventListener("pointercancel",Pp);ho.addEventListener("pointerleave",Pp);G("auto").addEventListener("pointerdown",n=>{n.preventDefault(),Ze.auto=!Ze.auto,G("auto").classList.toggle("on",Ze.auto)});G("reload").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),kx()});var Wi={};window.addEventListener("keydown",n=>{n.target&&/^(INPUT|TEXTAREA)$/.test(n.target.tagName)||(Wi[n.code]=!0,n.code==="Space"&&(Ze.fire=!0),n.code==="KeyP"&&Ip(),(n.code==="KeyE"||n.code==="KeyQ")&&(b.spectate&&b.phase==="play"?n.repeat||Gc(n.code==="KeyE"?1:-1):Lp()),(n.code==="ArrowLeft"||n.code==="ArrowRight")&&b.spectate&&b.phase==="play"&&(n.preventDefault(),n.repeat||Gc(n.code==="ArrowRight"?1:-1)),n.code==="Tab"&&(n.preventDefault(),!n.repeat&&b.phase==="play"&&!rt.open&&Bp(null)),n.code==="KeyG"&&Dp(),n.code==="KeyR"&&!n.repeat&&kx())});window.addEventListener("keyup",n=>{Wi[n.code]=!1,n.code==="Space"&&(Ze.fire=!1),n.code==="Tab"&&rt.open&&(n.preventDefault(),cr(!0))});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("touchmove",n=>{b.phase==="shop"||n.target&&n.target.closest&&n.target.closest("#shop, .menuscreen input, .panel, .scrolly")||n.preventDefault()},{passive:!1});document.addEventListener("dblclick",n=>n.preventDefault());function Jr(n){["hud","fire","auto","swap","reload","emote","stickhint","pause","ammo"].forEach(r=>G(r).classList.toggle("hidden",!n)),n||(co.style.display="none",Ze.stickId=null,Ze.mx=Ze.my=0,Ze.fire=!1);let e=b.mode==="arena",t=e&&b.spectate;t&&n&&["fire","auto","swap","reload","emote","stickhint","ammo"].forEach(r=>{let a=G(r);a&&a.classList.add("hidden")});let i=G("arenahud");i&&i.classList.toggle("hidden",!(n&&e));let s=G("stats");if(s&&s.classList.toggle("hidden",!!(n&&e)),["specbar","specprev","specnext"].forEach(r=>{let a=G(r);a&&a.classList.toggle("hidden",!(n&&t))}),!n||!t){let r=G("downmsg");r&&!e&&r.classList.add("hidden")}}function Wc(){Op(!0);for(let n of Ht)re.remove(n.obj),n.shadow&&re.remove(n.shadow);Ht.length=0;for(let n of fi)re.remove(n.mesh);fi.length=0;for(let n of gi)zr(n);gi.length=0;for(let n of Ri)re.remove(n.mesh);Ri.length=0,UT(),yT(),b.xp=Jt.has("lv")?fu[Math.max(0,Math.min(Qs,+Jt.get("lv"))-1)]:0,b.level=Jt.has("lv")?Math.max(1,Math.min(Qs,+Jt.get("lv"))):1,vx(),b.boost={},b.shStep=-1,b.maxHp=100,b.score=0,b.wave=0,b.hp=b.maxHp,b.shots=0,b.kills=0,b.coins=Jt.has("coins")?+Jt.get("coins"):0,b.upg={},b.slots=["m9"],b.equipped="m9",b.pending=null,b.shield=0,b.shieldMax=0,b.hitT=99,b.emoting=!1,Kr(!0),b.charmImmune=0,b.statusImmune=0,ix(),K.position.set(0,0,0),K.rotation.y=0,Mu(b.char,!1),sr("m9"),["start","over","paused","shop"].forEach(n=>G(n).classList.add("hidden")),or(null),cr(!1),b.mode!=="arena"&&localStorage.setItem("tamakiGames",+(localStorage.getItem("tamakiGames")||0)+1),qa(!1),Br("battle"),Jr(!0),_t(),b.phase="play",b.mode==="arena"?Rw():Tx()}G("startbtn").addEventListener("click",Wc);G("restart").addEventListener("click",Wc);G("prest").addEventListener("click",Wc);G("resume").addEventListener("click",()=>{b.phase==="pause"&&Sx()});G("pause").addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),Ip()});G("emote").addEventListener("pointerdown",n=>{n.preventDefault(),Dp()});G("skip").addEventListener("click",Ax);document.querySelectorAll("#shoptabs button").forEach(n=>{n.addEventListener("click",()=>{Zs=n.dataset.tab,nr=null,Rn(),Yi(!0)})});document.querySelectorAll("#chars button").forEach(n=>{n.addEventListener("click",()=>{(b.phase==="ready"||b.phase==="loading")&&Mu(n.dataset.char,!0)})});function Ip(){b.phase==="play"?(b.phase="pause",Ze.fire=!1,co.style.display="none",Ze.stickId=null,Ze.mx=Ze.my=0,G("paused").classList.remove("hidden"),cr(!1),qa(!0),$r()):b.phase==="pause"&&Sx()}function Sx(){G("paused").classList.add("hidden"),qa(!1),b.phase="play"}function sr(n){for(let e of Ci)As[e]&&(As[e].visible=!1);b.equipped=n,Cn=0,dt=As[n],dt&&(dt.visible=b.phase!=="ready"&&b.phase!=="dead"&&b.downT<=0&&!b.spectate),_t()}function Lp(){if(b.phase!=="play"&&b.phase!=="shop"||b.slots.length<2)return;let n=b.slots.indexOf(b.equipped);Ya(!1),sr(b.slots[(n+1)%b.slots.length])}function Dp(){b.phase==="play"&&(b.emoting=!0,G("emote").classList.add("on"),bt&&Bn(bt,wp(b.char),.12))}function ep(){b.slots.every(e=>{let t=b.ammo[e],i=Oe[e];return t.mag<=0&&t.reserve<=0&&!i.infinite})&&(b.slots.includes("m9")||(b.slots.length<Rs?b.slots.push("m9"):b.slots[b.slots.indexOf(b.equipped)]="m9"),sr("m9"),Xx())}function Xr(n){if(b.phase!=="play"||b.downT>0)return;if(b.hitT=0,b.mode!=="arena"&&(n*=1-.06*mo("red")),b.shield>0){let t=Math.min(b.shield,n);b.shield-=t,n-=t}n>0&&(b.hp-=n);let e=G("hpbar");e.classList.remove("hit"),e.offsetWidth,e.classList.add("hit"),_t(),G("flash").style.opacity=1,setTimeout(()=>G("flash").style.opacity=0,120),b.hp<=0&&(b.mode==="arena"?Vt&&Mp(Vt,"world",null):HT())}function Ex(n){let e=Oe[n];if(b.slots.includes(n))return!0;if(b.slots.length<Rs)return b.slots.push(n),b.ammo[n].mag=Math.max(b.ammo[n].mag,Ki(n).mag),b.ammo[n].reserve=e.infinite?1/0:Math.max(b.ammo[n].reserve,e.startReserve),sr(n),!0;let t=b.equipped,i=b.slots.indexOf(t);return b.ammo[t].mag=0,b.ammo[t].reserve=0,b.slots[i]=n,b.ammo[n].mag=Math.max(b.ammo[n].mag,Ki(n).mag),b.ammo[n].reserve=e.infinite?1/0:Math.max(b.ammo[n].reserve,e.startReserve),sr(n),!0}function zT(n){if(Jt.has("fast"))return{blue:2,green:0,red:0,pink:0,yellow:0,purple:0,white:0};let e=Math.min(60,12+n*5),t={blue:0,green:0,red:0,pink:0,yellow:0,purple:0,white:0};n>=2&&(t.green=Math.min(1+Math.floor((n-2)*.7),Math.floor(e*.24))),n>=3&&(t.pink=Math.min(1+Math.floor((n-3)*.5),3)),n>=4&&(t.white=Math.min(1+Math.floor((n-4)*.5),3)),n>=4&&(t.red=Math.min(1+Math.floor((n-4)*.7),Math.floor(e*.2))),n>=5&&(t.yellow=Math.min(1+Math.floor((n-5)*.4),2)),n>=6&&(t.purple=Math.min(1+Math.floor((n-6)*.35),2));let i=t.green+t.red+t.pink+t.yellow+t.purple+t.white;return t.blue=Math.max(0,e-i),t}var mi=[],Pc=0;function Tx(){if(b.mode==="arena")return;qx()&&(b.slots.includes("m9")||(b.slots.length<Rs?b.slots.push("m9"):b.slots[0]="m9"),b.ammo.m9.mag=Oe.m9.mag,b.ammo.m9.reserve=Math.max(b.ammo.m9.reserve,Oe.m9.startReserve),sr("m9")),b.wave++;let n=zT(b.wave);for(let t of[5,10,15,20])b.wave>=t&&dn("wave"+t);mi=[];for(let t of Ep)for(let i=0;i<(n[t]||0);i++)mi.push(t);for(let t=mi.length-1;t>0;t--){let i=Math.floor(Math.random()*(t+1));[mi[t],mi[i]]=[mi[i],mi[t]]}Pc=.8;let e=G("wavebanner");e.textContent="WAVE "+b.wave,e.style.opacity=1,setTimeout(()=>e.style.opacity=0,1400),_t()}function Np(n,e){let t=kn[n]||kn.blue,i=tr[n]||tr.blue,s=new yt,r=i.clone(!0);r.traverse(f=>{f.isMesh&&f.material&&(f.material=f.material.clone())}),s.add(r);let a=e||Rc(K.position.x,K.position.z,14,26,.65),o=t.fly||0;s.position.set(a.x,e&&e.y!=null?e.y:o,a.z);let c=t.sc+Math.random()*.2+Math.min(b.wave*.025,.25);s.scale.setScalar(c),re.add(s);let l=t.hp(b.wave),u=t.spd+Math.random()*.4+b.wave*t.spdW,d={obj:s,model:r,kind:n,hp:l,maxHp:l,speed:u,tank:!!t.tank,fly:o,phase:Math.random()*6,hitT:0,r:lp[n].r*c,h:lp[n].h,shadow:Tp(t.shadow*c),dying:0,atkCd:.5+Math.random(),falling:!!(e&&e.falling),vy:(e&&e.falling,0),yaw:null,rush:0};if(n==="yellow"){let f=tr.blue.clone(!0);f.scale.setScalar(.55),f.position.set(0,-.28,0),f.traverse(p=>{p.isMesh&&p.material&&(p.material=p.material.clone(),p.frustumCulled=!1)}),s.add(f),d.carrying=!0,d.cargo=f,d.dropIn=1.6+Math.random()*1.2}return Ht.push(d),d}function Ic(n,e,t){if(!n.dying&&(t&&(n.lastBy=t),n.hp-=e,n.hitT=.12,n.hp>0&&Of(),n.hp<=0)){kf();let i=un.copy(n.obj.position).setY(n.obj.scale.y*n.h*.5);n.dying=.35,n.kind==="yellow"&&n.carrying&&mx(n),b.charmFrom===n&&up();let s=kn[n.kind]||kn.blue;b.score+=s.score*b.wave,b.kills++;let r=s.gold[0]+Math.floor(Math.random()*(s.gold[1]-s.gold[0]+1)),a=Math.max(1,Math.round(r*(1+(b.wave-1)*.2)*$0()*(n.mini?.35:1)));IT(i,a),kT(i),b.mode!=="arena"&&FT(i,n.mini?1:NE[n.kind]||1);let o=n.lastBy;o&&Oe[o]&&(Pn[o]=(Pn[o]||0)+1,xi.set("tamakiWKills",Pn)),dn("first_blood");let c=+(localStorage.getItem("tamakiKills")||0)+b.kills;c>=100&&dn("kills100"),c>=1e3&&dn("kills1000"),o&&ji[o]==="sniper"&&F0("sniper")>=50&&dn("sniper"),o&&ji[o]==="explosive"&&F0("explosive")>=50&&dn("boom"),vn(i,(kn[n.kind]||kn.blue).color,16,5),_t(),ST(n)}}var kc={};function tp(n,e){if(kc[n]===e)return;let t=kc[n]===void 0;kc[n]=e;let i=G(n);i.textContent=e,t||(i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop"))}function _t(){fp(),tp("score",b.score),tp("wave",b.wave),tp("coin",b.coins);let n=Math.max(0,b.hp/b.maxHp*100);G("hpfill").style.width=n+"%",G("hpghost").style.width=n+"%",G("hptext").textContent=Math.max(0,Math.ceil(b.hp)),G("hpbar").classList.toggle("low",n<=30);let e=b.shieldMax>0;G("shbar").classList.toggle("hidden",!e),G("shfill").style.width=e?Math.max(0,b.shield/b.shieldMax*100)+"%":"0",b.mode==="arena"&&(G("hplbl").textContent=ar());let t=Oe[b.equipped],i=b.ammo[b.equipped],s=Ki(b.equipped);G("ammoname").textContent=t.name;let r=i.reserve===1/0?"\u221E":i.reserve,a=(Cn>0?"R":i.mag)+"/"+r;kc.ammo!==a&&(kc.ammo=a,G("ammocount").innerHTML=Cn>0?'<b style="font-size:22px">RELOAD</b>':"<b>"+i.mag+"</b><i> / "+r+"</i>"),G("ammo").classList.toggle("reloading",Cn>0),G("ammocount").classList.toggle("low",Cn<=0&&i.mag<=Math.max(1,Math.floor(s.mag*.25))),G("ammocount").classList.toggle("empty",i.mag<=0&&i.reserve<=0&&!t.infinite);let o=G("reload");if(o){let c=Cn>0,l=!t.infinite&&i.reserve<=0;o.classList.toggle("on",c),o.classList.toggle("disabled",!c&&(i.mag>=s.mag||l))}}function HT(){Kr(!0),Kr(!0),b.phase="dead";let n=G("overtitle");n&&(n.textContent="GAME OVER");let e=G("oversub");e&&e.classList.remove("hidden");let t=G("overboard");t&&t.classList.add("hidden"),dt&&(dt.visible=!1),Bn(bt,"Dead",.1,!0),Jr(!1),Ze.fire=!1;for(let i of Ht){let s=i.obj.position.x-K.position.x,r=i.obj.position.z-K.position.z,a=Math.hypot(s,r)||1;i.obj.position.x+=s/a*2.5,i.obj.position.z+=r/a*2.5}b.score>b.best&&(b.best=b.score,localStorage.setItem("tamakiBest",b.best)),localStorage.setItem("tamakiKills",+(localStorage.getItem("tamakiKills")||0)+b.kills),Br("none"),setTimeout(()=>{G("fscore").textContent=b.score,G("fwave").textContent=b.wave,G("best").textContent="Best: "+b.best+" \xB7 Coins: "+b.coins,G("over").classList.remove("hidden")},1800)}var nr=null,Zs="pistols",io=null,GT={pistols:["m9","glock","deagle","python"],smgs:["mp5","type100"],rifles:["ak47","sig552","aug","rifle","high_power_ar"],shotguns:["mossberg","spas","aa12"],snipers:["tac_sniper","barrett"],launchers:["rpg7","javelin","m202"],player:[],shields:[]},VT=["pistols","smgs","rifles","shotguns","snipers","launchers"];function wx(){if(b.mode==="arena")return;b.phase="shop",b.shopT=Jt.has("fast")?8:30,nr=null,Zs="pistols",io=null;let n=Math.round((10+b.wave*8)*$0());b.coins+=n,b.waveBonus=n,b.coins>=1e3&&dn("rich"),Jr(!1),G("pause").classList.add("hidden"),Ze.fire=!1,Yi(!0),Yh(!0),G("shop").classList.remove("hidden"),_t()}function Ax(){G("shop").classList.add("hidden"),nr=null,Yh(!1),Jr(!0),b.phase="play",Tx()}var ui=n=>(Math.round(n*100)/100).toString();function WT(n,e){let t=b.upg[n],i=(t||[]).slice();i[e]=1,b.upg[n]=i;let s=Ki(n);return t===void 0?delete b.upg[n]:b.upg[n]=t,s}function Yi(n){G("shopcoin").textContent=b.coins,document.querySelectorAll("#shoptabs button").forEach(r=>r.classList.toggle("on",r.dataset.tab===Zs));let e=G("shoprow"),t=G("shopside"),i=n?0:e.scrollTop;e.innerHTML="";let s=VT.includes(Zs);e.classList.toggle("guns",s),G("shopmsg").textContent=(b.waveBonus?"Wave "+b.wave+" clear bonus +"+b.waveBonus+" \u{1FA99} \xB7 ":"")+"LV "+b.level+" \xB7 "+(b.slots.length>=Rs?"Four guns max \xB7 a 5th replaces your equipped "+Oe[b.equipped].name:"Carrying "+b.slots.length+" / "+Rs+" guns"),s?qT(e):Zs==="player"?KT(e):Zs==="shields"&&YT(e),jT(t),e.scrollTop=i}function qT(n){let e=GT[Zs];e.includes(io)||(io=e.find(t=>b.slots.includes(t))||e[0]);for(let t of e){let i=Ki(t),s=Oe[t],r=b.slots.includes(t),a=b.ammo[t],o=(b.upg[t]||[]).filter(Boolean).length,c=document.createElement("div");c.className="gcard"+(r?" owned":""),c.dataset.gun=t;let l=i.pellets>1?`${ui(i.dmg*jr())}\xD7${i.pellets} dmg \xB7 ${(1/i.rate).toFixed(1)}/s \xB7 mag ${i.mag}`:`${ui(i.dmg*jr())} dmg \xB7 ${(1/i.rate).toFixed(1)}/s \xB7 mag ${i.mag}`,u;if(r)s.infinite?u='<button class="gbtn" disabled>OWNED \xB7 \u221E AMMO</button>':u=`<button class="gbtn ammo" data-ammo="${t}" ${b.coins<s.ammoPrice?"disabled":""}>AMMO +${s.ammoPack} \xB7 ${s.ammoPrice}</button>`;else{let d=b.slots.length>=Rs,f=nr===t?"TAP AGAIN: REPLACE "+Oe[b.equipped].name:(s.price===0?"TAKE":"BUY  "+s.price)+(d?" \u21C4 "+Oe[b.equipped].name:"");u=b.level<pu(t)?`<button class="gbtn lock" disabled>\u{1F512} LV ${pu(t)}</button>`:`<button class="gbtn buy" data-buy="${t}" ${s.price>b.coins?"disabled":""}>${f}</button>`}c.innerHTML=`<div class="gtop"><div class="gimg">${In[t]?`<img alt="" src="${In[t]}">`:""}</div><div class="ginfo"><div class="gname">${s.name}${r?' <span class="gown">OWNED</span>':""}</div><div class="gline">${l}</div><div class="gline">${r?"Ammo "+a.mag+" / "+(a.reserve===1/0?"\u221E":a.reserve):s.infinite?"Infinite reserve":"Not owned"}</div>`+u+`</div></div><div class="gups"><div class="guphd">UPGRADES <span>${o}/3</span></div>${XT(t)}</div>`,n.appendChild(c)}n.querySelectorAll("[data-upg]").forEach(t=>t.addEventListener("click",()=>Dx(t.dataset.upg,+t.dataset.tier))),n.querySelectorAll("[data-buy]").forEach(t=>t.addEventListener("click",()=>{io=t.dataset.buy,Ix(t.dataset.buy)})),n.querySelectorAll("[data-ammo]").forEach(t=>t.addEventListener("click",()=>{io=t.dataset.ammo,Lx(t.dataset.ammo)}))}function XT(n){let e=b.slots.includes(n),t=b.upg[n]||[];return(du[n]||[]).map(([i],s)=>{let r=!!t[s],a=s===0||!!t[s-1],o=ap(n,s),c,l="";r?(c='<button class="gub done" disabled>\u2713 OWNED</button>',l="has"):b.level<cp(n,s)?(c=`<button class="gub lock" disabled>\u{1F512} LV ${cp(n,s)}</button>`,l="locked"):e?a?c=`<button class="gub" data-upg="${n}" data-tier="${s}" ${b.coins<o?"disabled":""}>BUY ${o}</button>`:(c=`<button class="gub lock" disabled>\u{1F512} TIER ${["I","II"][s-1]}</button>`,l="locked"):(c=`<button class="gub lock" disabled>\u{1F512} ${o}</button>`,l="locked");let u=Ki(n),d=WT(n,s),f=[];d.dmg!==u.dmg&&f.push("DMG "+ui(u.dmg*jr())+"\u2192"+ui(d.dmg*jr())),d.rate!==u.rate&&f.push("RATE "+ui(1/u.rate)+"\u2192"+ui(1/d.rate)+"/s"),d.mag!==u.mag&&f.push("MAG "+u.mag+"\u2192"+d.mag),d.reload!==u.reload&&f.push("RELOAD "+ui(u.reload)+"\u2192"+ui(d.reload)+"s"),d.range!==u.range&&f.push("RANGE "+ui(u.range)+"\u2192"+ui(d.range)),d.spread!==u.spread&&!f.length&&f.push("ACCURACY +"),d.splash!==u.splash&&f.push("BLAST "+ui(u.splash)+"\u2192"+ui(d.splash)),d.pellets!==u.pellets&&f.push("SHOTS "+u.pellets+"\u2192"+d.pellets),d.gl&&!u.gl&&f.push("+GRENADE LAUNCHER"),d.burn&&!u.burn&&f.push("+FIRE ROUNDS");let p=r?"Active":f.join(" \xB7 ");return`<div class="gup ${l}"><span class="gtier">${["I","II","III"][s]}</span><div class="gupt"><b>${i}</b><small>${p}</small></div>${c}</div>`}).join("")}function jT(n){n.innerHTML="",n.classList.add("hidden")}function KT(n){let e=document.createElement("div");e.className="card wide";let t=b.hp<b.maxHp&&b.coins>=25;e.innerHTML=`<b>\u2764 HEALTH</b><div class="meta">Restore +50 HP<br>Now ${Math.max(0,Math.ceil(b.hp))} / ${b.maxHp}</div><button class="util" data-hp="1" ${t?"":"disabled"}>+50 HP  25</button>`,n.appendChild(e);for(let i in zc){let s=zc[i],r=mo(i),a=r>=s.max,o=J0(i,r),c=document.createElement("div");c.className="card wide"+(r?" owned":""),c.innerHTML=`<b>${s.name}</b><div class="pips">${Array.from({length:s.max},(l,u)=>`<i class="${u<r?"on":""}"></i>`).join("")}<span>TIER ${r}/${s.max}</span></div><div class="meta">Now: ${r?s.desc(r):"none"}${a?"":"<br>Next: "+s.desc(r+1)}</div><button class="boost" data-boost="${i}" ${a||b.coins<o?"disabled":""}>${a?"MAXED":"TIER "+(r+1)+"  "+o}</button>`,n.appendChild(c)}n.querySelectorAll("[data-hp]").forEach(i=>i.addEventListener("click",Px)),n.querySelectorAll("[data-boost]").forEach(i=>i.addEventListener("click",()=>Cx(i.dataset.boost)))}function YT(n){Hc.forEach((i,s)=>{let r=b.shStep>=s,a=b.shStep+1===s,o=document.createElement("div");o.className="card wide shcard"+(r?" owned":"")+(!r&&!a?" locked":""),o.style.setProperty("--shc",i.css);let c=i.burn?"Absorbs "+i.max+" dmg \xB7 pushes slimes back \xB7 burns slimes near you":i.push?"Absorbs "+i.max+" dmg \xB7 auto-pushes nearby slimes back"+(i.push.dmg?" harder & more often":""):"Absorbs "+i.max+" damage \xB7 recharges after 4s";o.innerHTML=`<b><span class="dot"></span>${i.name}</b><div class="meta">STEP ${s+1} / ${Hc.length}<br>${c}</div><button class="util" data-shstep="${s}" ${!a||b.coins<i.price?"disabled":""}>${r?b.shStep===s?"\u2713 ACTIVE":"\u2713 DONE":a?"UPGRADE  "+i.price:"\u{1F512} LOCKED"}</button>`,n.appendChild(o)});let e=20+b.wave*2,t=document.createElement("div");t.className="card wide",t.innerHTML=`<b>SHIELD REFILL</b><div class="meta">${b.shieldMax?Math.ceil(b.shield)+" / "+b.shieldMax:"Buy a shield first"}</div><button class="util" data-sh="refill" ${b.shieldMax&&b.shield<b.shieldMax&&b.coins>=e?"":"disabled"}>REFILL  ${e}</button>`,n.appendChild(t),n.querySelectorAll("[data-shstep]").forEach(i=>i.addEventListener("click",()=>mp(+i.dataset.shstep))),n.querySelectorAll("[data-sh]").forEach(i=>i.addEventListener("click",()=>mp("refill")))}function Rx(n,e){!Oe[n]||!Ai[e]||!Oc(n,e)||(ws.eq[n]=e,xi.set("tamakiSkins",ws),ax(n),ox(n))}function Cx(n){let e=mo(n),t=J0(n,e);!zc[n]||e>=zc[n].max||b.coins<t||(b.coins-=t,b.boost[n]=e+1,nn(),dn("boost"),n==="hp"&&(b.maxHp+=25,b.hp+=25),Yi(),_t())}function Px(){b.coins<25||b.hp>=b.maxHp||(b.coins-=25,b.hp=Math.min(b.maxHp,b.hp+50),nn(),Yi(),_t())}function mp(n){if(n==="refill"){let e=20+b.wave*2;if(!b.shieldMax||b.shield>=b.shieldMax||b.coins<e)return;b.coins-=e,b.shield=b.shieldMax}else{let e=+n,t=Hc[e];if(!t||e!==b.shStep+1||b.coins<t.price)return;b.coins-=t.price,b.shStep=e,b.shieldMax=t.max,b.shield=t.max,dn("shield1"),t.push&&dn("knock"),e===Hc.length-1&&dn("flame")}nn(),Yi(),_t()}function Ix(n){let e=Oe[n];if(!(b.slots.includes(n)||b.coins<e.price||b.level<pu(n))){if(b.slots.length>=Rs&&nr!==n){nr=n,Yi();return}b.coins-=e.price,nr=null,Ex(n),nn(),e.price>0&&dn("first_gun"),b.slots.length>=4&&dn("arsenal"),Yi(),_t()}}function Lx(n){let e=Oe[n];!b.slots.includes(n)||e.infinite||b.coins<e.ammoPrice||(b.coins-=e.ammoPrice,b.ammo[n].reserve+=e.ammoPack,nn(),Yi(),_t())}function Dx(n,e){if(!du[n]||!du[n][e]||!b.slots.includes(n))return;let t=b.upg[n]?b.upg[n].slice():[];t[e]||e>0&&!t[e-1]||b.coins<ap(n,e)||b.level<cp(n,e)||(b.coins-=ap(n,e),t[e]=1,b.upg[n]=t,nn(),t.filter(Boolean).length>=3&&dn("maxed"),io=n,Yi(),_t())}window.__shopUpgrade=Dx;window.__shopBuy=Ix;window.__shopAmmo=Lx;window.__shopHealth=Px;window.__shopShield=mp;window.__shopBoost=Cx;window.__equipSkin=Rx;window.__ach=er;window.__wKills=Pn;window.__setShopTab=n=>{Zs=n,nr=null,Yi(!0)};window.__openShop=wx;window.__swap=Lp;window.__emote=Dp;window.__pause=Ip;var hn=new D,un=new D,gu=new D,Nx=new Bt,Fx=new D,JT=new D(0,9.6,6.2),iu=new D,xu=new En,Ux=new D(0,.02,-.05),Cc=0,np=0,ip=0,sp=0,It=null,Lc=0,Cn=0,Ox=1;function lu(n){Cn=n,Ox=n,Ya(!1)}function $T(){if(b.phase!=="play"||b.sleepT>0||b.freezeT>0||Cn>0)return!1;let n=Ki(b.equipped),e=b.ammo[b.equipped],t=Oe[b.equipped];return!(e.mag>=n.mag||!t.infinite&&e.reserve<=0)}function kx(){return $T()?(lu(Ki(b.equipped).reload),_t(),!0):!1}function so(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*t}function ZT(n){let e=b.phase==="play",t=e&&b.downT<=0&&!b.spectate;b.phase==="shop"&&(b.shopT-=n,G("shoptimer").textContent=Math.max(0,Math.ceil(b.shopT)),b.shopT<=0&&Ax());let i=Ze.mx,s=Ze.my;(Wi.KeyA||Wi.ArrowLeft)&&(i-=1),(Wi.KeyD||Wi.ArrowRight)&&(i+=1),(Wi.KeyW||Wi.ArrowUp)&&(s-=1),(Wi.KeyS||Wi.ArrowDown)&&(s+=1);let r=Math.min(1,Math.hypot(i,s)),a=!1,o=e&&(b.sleepT>0||b.freezeT>0);if(e&&b.freezeT>0)b.freezeT-=n,b.freezeT<=0&&(b.freezeT=1e-4,Kr());else if(e&&b.sleepT>0)b.sleepT-=n,b.sleepT<=0&&hT();else if(e&&b.charmT>0){b.charmT-=n;let _=b.charmFrom;if(!_||_.dying)up();else{let h=_.obj.position.x-K.position.x,y=_.obj.position.z-K.position.z,T=Math.hypot(h,y)||1,v=3.3,E=h/T*v,L=y/T*v;if(r>.12){let R=Math.hypot(i,s);E+=i/R*r*1.3,L+=s/R*r*1.3}K.position.x+=E*n,K.position.z+=L*n,hi(K,.45),Lc=Math.atan2(h,y),a=!0}b.charmT<=0&&up()}else if(t&&r>.12){let _=Math.hypot(i,s),h=i/_*r,y=s/_*r,T=(r>.6?5.2:2.4)*(1+.08*mo("spd"));K.position.x+=h*T*n,K.position.z+=y*T*n,hi(K,.45),Lc=Math.atan2(h,y),a=!0}e&&(b.charmImmune=Math.max(0,(b.charmImmune||0)-n),b.statusImmune=Math.max(0,(b.statusImmune||0)-n));let c=b.charmT>0;lx.forEach((_,h)=>{if(_.visible=c,!c)return;let y=performance.now()/1e3*2.6+h*1.26;_.position.set(K.position.x+Math.cos(y)*.45,1.55+Math.sin(y*1.7+h)*.22,K.position.z+Math.sin(y)*.45),_.rotation.y+=n*4});let l=b.sleepT>0;hx.forEach((_,h)=>{if(_.visible=l,!l)return;let y=performance.now()/1e3*1.6+h*.9;_.position.set(K.position.x+.15+h*.18,1.85+h*.22+Math.sin(y)*.08,K.position.z+.1),_.lookAt(di.position),_.material.opacity=.55+.45*Math.abs(Math.sin(y*2))}),ET(b.phase==="pause"?0:n,e);let u=b.mode==="arena"?Oe[b.equipped]:Ki(b.equipped);It=null;let d=u.range*u.range;if(t&&b.mode==="arena")for(let _ of bo()){if(_.isPlayer)continue;let h=_.obj.position.x-K.position.x,y=_.obj.position.z-K.position.z,T=h*h+y*y;T<d&&Kx(Vt||{obj:K,downT:0},_)&&(d=T,It=_)}else if(t)for(let _ of Ht){if(_.dying)continue;let h=_.obj.position.x-K.position.x,y=_.obj.position.z-K.position.z,T=h*h+y*y,v=_.obj.position.y+_.obj.scale.y*_.h*.5;T<d&&!Vi(K.position.x,K.position.z,_.obj.position.x,_.obj.position.z,Math.max(.9,v*.7))&&(d=T,It=_)}let f=b.ammo[b.equipped],p=t&&!o&&Cn<=0&&(f.mag>0||u.infinite),x=e&&p&&(Ze.fire||Ze.auto&&It);if(x&&It&&(Lc=Math.atan2(It.obj.position.x-K.position.x,It.obj.position.z-K.position.z)),b.phase!=="dead"&&(K.rotation.y=so(K.rotation.y,Lc,Math.min(1,n*14))),t&&((x||a)&&(b.emoting=!1,G("emote").classList.remove("on")),b.emoting?Bn(bt,wp(b.char)):x?Bn(bt,"Run_and_Shoot"):Bn(bt,a?r>.6?"Running":"Walking":"Idle_9")),b.phase!=="pause"&&(!b.spectate&&bt&&bt.mixer.update(n),b.mode==="arena"))for(let _ of Yn)_.char&&_.char.mixer.update(n);K.userData.shadow&&K.userData.shadow.position.set(K.position.x,.02,K.position.z),e&&b.shieldMax>0&&(b.hitT+=n,b.hitT>=4&&b.shield<b.shieldMax&&(b.shield=Math.min(b.shieldMax,b.shield+28*n),_t()));let S=Hc[b.shStep],g=!!S&&b.phase!=="ready"&&b.phase!=="dead";if(Ss.visible=g&&!!(S.push||S.burn),g&&(pi.material.color.setHex(S.color),Ss.visible)){let _=(S.burn||S.push).r;Ss.material.color.setHex(S.color),Ss.position.set(K.position.x,.05,K.position.z),Ss.scale.setScalar(_*(1+Math.sin(performance.now()/180)*.03)),Ss.material.opacity=S.burn?.45+Math.sin(performance.now()/90)*.2:.45}if(e&&S&&S.push&&(Zf-=n,Zf<=0&&Ht.some(_=>!_.dying&&Math.hypot(_.obj.position.x-K.position.x,_.obj.position.z-K.position.z)<S.push.r+_.r))){Zf=S.push.every,nu=.45;for(let _ of Ht){if(_.dying)continue;let h=_.obj.position.x-K.position.x,y=_.obj.position.z-K.position.z,T=Math.hypot(h,y)||.01;T<S.push.r+_.r&&(_.kv={x:h/T*S.push.f,z:y/T*S.push.f},S.push.dmg&&Ic(_,S.push.dmg+b.wave*.1,null))}Ka(.4)}if(nu>0&&S){nu-=n;let _=1-Math.max(0,nu)/.45;Es.visible=!0,Es.material.color.setHex(S.color),Es.position.set(K.position.x,.07,K.position.z),Es.scale.setScalar(.5+_*S.push.r*1.1),Es.material.opacity=.9*(1-_)}else Es.visible=!1;if(e&&S&&S.burn&&(Qf-=n,Qf<=0)){Qf=.5;for(let _ of Ht){if(_.dying)continue;Math.hypot(_.obj.position.x-K.position.x,_.obj.position.z-K.position.z)<S.burn.r+_.r&&(vn(hn.copy(_.obj.position).setY(.5),16752672,3,2),Ic(_,(S.burn.dps+b.wave*.2)*.5,null))}}if(b.phase!=="pause")for(let _=Ys.length-1;_>=0;_--){let h=Ys[_];h.t+=n,h.life-=n,h.mesh.rotation.y+=n*1.6,h.mesh.position.y=.45+Math.sin(h.t*3)*.1,h.glow.material.opacity=h.life<4?Math.sin(h.t*18)>0?.8:.1:.8;let y=Math.hypot(K.position.x-h.mesh.position.x,K.position.z-h.mesh.position.z);if(e&&y<.9&&BT(h)){re.remove(h.mesh),re.remove(h.glow),Ys.splice(_,1);continue}h.life<=0&&(re.remove(h.mesh),re.remove(h.glow),Ys.splice(_,1))}if(pi){let _=b.shield>0&&b.phase!=="ready"&&b.phase!=="dead";pi.visible=_,_&&(pi.position.copy(K.position),pi.position.y=.9,pi.scale.setScalar(1.05+Math.sin(performance.now()/250)*.05),pi.material.opacity=.15+.1*(b.shield/Math.max(1,b.shieldMax)))}if(bt&&dt&&bt.hand){K.updateMatrixWorld(!0),bt.hand.matrixWorld.decompose(gu,Nx,Fx);let _=K.rotation.y+(x?0:.15),h=x?0:.35;xu.set(h,_,0,"YXZ"),dt.quaternion.setFromEuler(xu),dt.position.copy(gu).add(Ux.clone().applyQuaternion(dt.quaternion)),dt.visible=b.phase!=="ready"&&b.phase!=="dead"&&b.downT<=0&&!b.spectate}if(Cn>0)if(Cn-=n,Cn<=0){let _=Math.max(0,u.mag-f.mag);if(u.infinite)f.mag=Math.max(f.mag,u.mag);else{let h=Math.min(_,f.reserve);f.mag+=h,f.reserve-=h}Ya(!0),_t()}else{let _=G("ringfg");_&&(_.style.strokeDashoffset=(88*Math.max(0,Cn/Ox)).toFixed(1))}if(ip-=n,x&&ip<=0&&f.mag>0){ip=u.rate,f.mag--,ja(K0[b.equipped],b.equipped==="mp5"&&b.upg.mp5&&b.upg.mp5[1]),(!u.infinite&&f.mag<=0&&f.reserve>0||u.infinite&&f.mag<=0)&&lu(u.reload),_t();let _=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld),h;It?h=Ts(It,hn).sub(_).normalize().clone():h=new D(Math.sin(K.rotation.y),0,Math.cos(K.rotation.y));let y=new D().crossVectors(h,new D(0,1,0)).normalize(),T=new D().crossVectors(y,h).normalize();for(let v=0;v<Hx(b.equipped);v++){let E=h.clone(),L=u.spread*(1+Cc);(u.pellets>1||L)&&(E.addScaledVector(y,(Math.random()-.5)*2*L),E.addScaledVector(T,(Math.random()-.5)*2*L*.5),E.normalize());let R=b.equipped==="javelin",P=!R&&(ji[b.equipped]==="explosive"||u.splash>=1.7),O=b.equipped==="rifle",F=new Se(R?new Wo(.07,.38,3,6):Wr,R||P?Cp:O?TT:cx);F.position.copy(_),re.add(F),R?F.scale.set(1,1,1):P?F.scale.set(1.6,1.6,1.6):O&&F.scale.setScalar(1.35);let I=zx(b.equipped),k=u.splash,H=b.equipped;if(R){let z=It?Ts(It,new D).setY(.15):_.clone().addScaledVector(new D(Math.sin(K.rotation.y),0,Math.cos(K.rotation.y)),Math.min(10,u.range));z.y=.15;let Q=_.clone(),X=z,$=Q.clone().add(new D(0,11,0)).addScaledVector(new D(X.x-Q.x,0,X.z-Q.z).normalize(),1.2),ie=X.clone().add(new D(0,9,0)),ye=Q.distanceTo(X);fi.push({mesh:F,kind:"javelin",t:0,dur:Math.min(1.55,Math.max(.95,.85+ye*.035)),p0:Q,p1:$,p2:ie,p3:X,lockE:It,dmg:I,splash:k,wid:H,smoke:[],smokeT:0,life:2.2,src:"player"})}else{let z=P?22:32;fi.push({mesh:F,v:E.multiplyScalar(z),life:u.range*1.15/z,dmg:I,splash:k,burn:u.burn,wid:H,kind:P?"rocket":"bullet",smoke:P?[]:null,smokeT:0,src:"player",origin:_.clone()})}}Cc=Math.min(2,Cc+u.recoil),no.position.copy(_),no.visible=!0,no.scale.setScalar(.8+Math.random()*.6),sp=.05,cu.position.copy(_),cu.intensity=6,b.shots++,b.mode==="arena"&&Gx(K.position.x,K.position.z),ep()}else e&&(Ze.fire||Ze.auto&&It)&&f.mag<=0&&f.reserve>0&&Cn<=0?(lu(u.reload),_t()):e&&Ze.fire&&f.mag<=0&&Cn<=0&&!u.infinite&&f.reserve<=0?(Uf(),ep()):e&&ep();if(sp-=n,sp<=0&&(no.visible=!1,cu.intensity=0),Cc=Math.max(0,Cc-n*2.5),np-=n,u.gl&&x&&np<=0&&dt){np=3,ja("launcher");let _=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld),h=It?Ts(It,hn).sub(_).normalize().clone():new D(Math.sin(K.rotation.y),0,Math.cos(K.rotation.y));h.y=Math.max(.35,h.y+.45),h.normalize();let y=new Se(Wr,wT);y.scale.setScalar(1.9),y.position.copy(_),re.add(y),fi.push({mesh:y,v:h.multiplyScalar(16),life:1.8,dmg:(6+b.wave*.5)*jr(),splash:2.4,wid:b.equipped,kind:"nade",grav:18,src:"player"})}let m=!!(u.laser&&dt&&dt.visible&&(b.phase==="play"||b.phase==="shop"));if($s.visible=m,m){let _=dt.userData.muzzle.clone().applyMatrix4(dt.matrixWorld);$s.position.copy(_);let h=It?Ts(It,hn):hn.set(_.x+Math.sin(K.rotation.y)*u.range,_.y,_.z+Math.cos(K.rotation.y)*u.range),y=On(_.x,_.z,h.x,h.z,Math.max(_.y,h.y));y&&h.set(y.x,_.y,y.z),$s.lookAt(h),$s.scale.set(1,1,Math.max(.1,_.distanceTo(h)))}if(b.phase!=="pause"){for(let _=fi.length-1;_>=0;_--){let h=fi[_];h.life-=n;let y=h.mesh.position.x,T=h.mesh.position.z,v=h.mesh.position.y;if(h.kind==="javelin"){h.t+=n/h.dur;let R=Math.min(1,h.t);h.lockE&&!h.lockE.dying&&(h.p3.set(h.lockE.obj.position.x,.15,h.lockE.obj.position.z),h.p2.set(h.p3.x,9,h.p3.z));let P=1-R,O=h.p0.x*P*P*P+3*h.p1.x*P*P*R+3*h.p2.x*P*R*R+h.p3.x*R*R*R,F=h.p0.y*P*P*P+3*h.p1.y*P*P*R+3*h.p2.y*P*R*R+h.p3.y*R*R*R,I=h.p0.z*P*P*P+3*h.p1.z*P*P*R+3*h.p2.z*P*R*R+h.p3.z*R*R*R;h.mesh.position.set(O,F,I);let k=Math.min(1,R+.02),H=1-k;if(h.mesh.lookAt(h.p0.x*H*H*H+3*h.p1.x*H*H*k+3*h.p2.x*H*k*k+h.p3.x*k*k*k,h.p0.y*H*H*H+3*h.p1.y*H*H*k+3*h.p2.y*H*k*k+h.p3.y*k*k*k,h.p0.z*H*H*H+3*h.p1.z*H*H*k+3*h.p2.z*H*k*k+h.p3.z*k*k*k),h.smokeT=(h.smokeT||0)-n,h.smokeT<=0&&(h.smokeT=.03,z0(h.mesh.position,h.smoke)),R>=1){Hr(h.mesh.position,h.splash,h.dmg,h.wid,{color:16742944}),h.smoke&&h.smoke.forEach(z=>re.remove(z)),re.remove(h.mesh),fi.splice(_,1);continue}}else h.grav&&(h.v.y-=h.grav*n),h.mesh.position.addScaledVector(h.v,n),(h.kind==="rocket"||h.kind==="nade")&&(h.smokeT=(h.smokeT||0)-n,h.kind==="rocket"&&h.smoke&&h.smokeT<=0&&(h.smokeT=.04,z0(h.mesh.position,h.smoke)));let E=!1,L=h.kind==="javelin"&&h.mesh.position.y>3?null:On(y,T,h.mesh.position.x,h.mesh.position.z,h.mesh.position.y);for(let R of Ht)if(!R.dying&&(Ts(R,un),h.mesh.position.distanceToSquared(un)<(R.r+.22)**2)){if(L&&Math.hypot(L.x-y,L.z-T)<Math.hypot(un.x-y,un.z-T)-R.r)break;E=!0,R.tank||(hn.subVectors(R.obj.position,K.position).setY(0).normalize(),R.obj.position.addScaledVector(hn,.2)),h.burn&&(R.burn=3,R.burnBy=h.wid),h.splash?Hr(h.mesh.position,h.splash,h.dmg,h.wid):(vn(h.mesh.position,8378623,5,3),Ic(R,h.dmg,h.wid));break}!E&&b.mode==="arena"&&(E=Nw(h,y,T,L)),!E&&L&&(E=!0,h.mesh.position.set(L.x,h.mesh.position.y,L.z),h.splash?Hr(h.mesh.position,h.splash,h.dmg,h.wid,{color:16764006}):vn(h.mesh.position,16764006,6,3)),!E&&h.kind==="nade"&&h.mesh.position.y<=.12&&(E=!0,h.mesh.position.y=.12,Hr(h.mesh.position,h.splash,h.dmg,h.wid)),!E&&h.life<=0&&h.splash&&(E=!0,Hr(h.mesh.position,h.splash,h.dmg,h.wid)),(E||h.life<=0)&&(h.smoke&&h.smoke.forEach(R=>re.remove(R)),re.remove(h.mesh),fi.splice(_,1))}for(let _=gi.length-1;_>=0;_--){let h=gi[_];if(h.life-=n,h.mesh.position.addScaledVector(h.v,n),h.spit){let P=h.spit;P.t+=n,P.hist.unshift(h.mesh.position.clone()),P.hist.length>9&&(P.hist.length=9),P.trail.forEach((O,F)=>{let I=P.hist[Math.min(P.hist.length-1,(F+1)*2)];I&&O.position.copy(I)}),h.mesh.scale.setScalar(2.2*(1+Math.sin(P.t*22)*.1)),P.ring.position.set(h.mesh.position.x,.05,h.mesh.position.z),P.tgt.material.opacity=Math.min(.85,P.t*2)*(.6+.4*Math.abs(Math.sin(P.t*10)))}if(h.kiss){let P=h.kiss;P.t+=n,P.hist.unshift(h.mesh.position.clone()),P.hist.length>9&&(P.hist.length=9),P.trail.forEach((O,F)=>{let I=P.hist[Math.min(P.hist.length-1,(F+1)*2)];I&&O.position.copy(I)}),h.mesh.rotation.z=Math.sin(P.t*8)*.35,h.mesh.rotation.y+=n*6}if(h.puff){let P=h.puff;P.t+=n,h.mesh.position.y+=Math.sin(P.t*3)*n*.25;let O=1+Math.sin(P.t*5)*.12;h.mesh.scale.setScalar(O),h.mesh.rotation.y+=n*1.4,P.hist.unshift(h.mesh.position.clone()),P.hist.length>10&&(P.hist.length=10),P.trail.forEach((F,I)=>{let k=P.hist[Math.min(P.hist.length-1,(I+1)*2)];k&&(F.position.copy(k),F.scale.setScalar(.85-I*.18))})}let y=h.mesh.position.y,T=h.puff&&y>.85?null:On(h.mesh.position.x-h.v.x*n,h.mesh.position.z-h.v.z*n,h.mesh.position.x,h.mesh.position.z,y);if(T){h.mesh.position.set(T.x,h.mesh.position.y,T.z),zr(h,!0),gi.splice(_,1);continue}let v=h.mesh.position.x-K.position.x,E=h.mesh.position.z-K.position.z,L=h.mesh.position.y-.9,R=h.puff?1.15:h.kiss?1.05:.7;if(e&&v*v+E*E+L*L<R*R){h.kiss?(cT(h.kiss.from,2),zr(h,!0)):h.puff?(Xr(8+b.wave*.4),Math.random()<.3&&lT(),zr(h,!0)):(Xr(10),fT(4),zr(h,!0)),gi.splice(_,1);continue}(h.life<=0||h.mesh.position.y<0)&&(zr(h,h.mesh.position.y<0),gi.splice(_,1))}}if(e&&b.mode!=="arena"){if(_u>0&&(_u-=n),Xx(),mi.length){if(Pc-=n,Pc<=0)if(Ht.filter(_=>!_.dying).length>=FE)Pc=.35;else{let _=mi.pop(),h=y=>Ht.filter(T=>T.kind===y&&!T.dying).length;_==="yellow"&&h("yellow")>=2&&(_="blue"),_==="purple"&&h("purple")>=2&&(mi.unshift("purple"),_="blue"),_==="white"&&h("white")>=3&&(_="blue"),Np(_),Pc=Math.max(.18,.52-b.wave*.025)}}else if(Ht.length===0){for(let _ of Ri)_.magnet=!0;for(let _ of qi)_.magnet=!0,_.spd=Math.max(_.spd,9);Ri.length===0&&qi.length===0&&wx()}}b.mode==="arena"&&Iw(n);let M=performance.now()/1e3;if(b.phase!=="pause"&&b.mode!=="arena")for(let _=Ht.length-1;_>=0;_--){let h=Ht[_],y=h.obj;if(h.dying){h.dying-=n;let z=Math.max(0,h.dying/.35);y.scale.multiplyScalar(.9),y.scale.y=Math.max(.001,y.scale.x*z),h.dying<=0&&(re.remove(y),re.remove(h.shadow),Ht.splice(_,1));continue}if(h.burn>0&&b.phase==="play"&&(h.burn-=n,h.burnT=(h.burnT||0)-n,h.burnT<=0&&(h.burnT=.5,vn(hn.copy(y.position).setY(.5),16738816,4,2),Ic(h,(.6+b.wave*.1)*jr(),h.burnBy),h.dying)))continue;let T=K.position.x-y.position.x,v=K.position.z-y.position.z,E=Math.hypot(T,v)||.001;h.phase+=n*h.speed*(h.fly?4.4:3.2);let L=Math.abs(Math.sin(h.phase)),R=tr[h.kind].scale;h.falling?(h.vy=(h.vy||0)-18*n,y.position.y+=h.vy*n,y.position.y<=0&&(y.position.y=0,h.falling=!1,h.vy=0,h.fly=0)):h.fly?(y.position.y=h.fly+Math.sin(h.phase)*.28,h.model.position.y=tr[h.kind].position.y,h.model.scale.set(R.x*(1+L*.05),R.y,R.z*(1+L*.05))):(h.model.position.y=tr[h.kind].position.y+L*(h.tank?.16:.42),h.model.scale.set(R.x*(1+(1-L)*.16),R.y*(.84+L*.22),R.z*(1+(1-L)*.16)));let P=0,O=!1;if(e&&!h.falling&&h.kind==="purple"&&!h.mini&&(O=MT(h,n,E)),e&&!h.falling&&!O){if(h.kind==="green"||h.kind==="white"){let X=h.kind==="white"?7.4:8.2;E>X+1?P=h.speed*(.4+L*.8):E<X-1.2?P=-h.speed*.9:P=0;let $=.32,ie=-v/E*h.speed*$*n,ye=T/E*h.speed*$*n;if(On(y.position.x,y.position.z,y.position.x+ie,y.position.z+ye,.9)||(y.position.x+=ie,y.position.z+=ye),h.atkCd-=n,h.atkCd<=0&&E<(h.kind==="white"?13:14))if(Vi(y.position.x,y.position.z,K.position.x,K.position.z,1))h.atkCd=.4;else if(h.kind==="white"){h.atkCd=2.4+Math.random()*.7;let De=y.position.clone();De.y=h.h*y.scale.y*.75;let Y=new D(K.position.x-y.position.x,1-De.y,K.position.z-y.position.z).normalize();sT(De,Y)}else{h.atkCd=1.7+Math.random()*.5;let De=y.position.clone();De.y=h.h*y.scale.y*.7;let Y=new D(K.position.x-y.position.x,.9-De.y,K.position.z-y.position.z).normalize();QE(De,Y,K.position)}}else if(h.kind==="pink"){E>5.8+1?P=h.speed*(.4+L*.8):E<5.8-1?P=-h.speed*.8:P=0;let $=-v/E*h.speed*.3*n,ie=T/E*h.speed*.3*n;if(On(y.position.x,y.position.z,y.position.x+$,y.position.z+ie,.9)||(y.position.x+=$,y.position.z+=ie),h.atkCd-=n,h.atkCd<=0&&E<12&&xo())if(Vi(y.position.x,y.position.z,K.position.x,K.position.z,1))h.atkCd=.35;else{h.atkCd=4.2+Math.random()*.8;let ye=y.position.clone();ye.y=h.h*y.scale.y*.7;let De=new D(K.position.x-y.position.x,1.1-ye.y,K.position.z-y.position.z).normalize();eT(ye,De,h)}}else h.kind==="yellow"?(E>4?P=h.speed*.85:P=h.speed*.15,h.dropIn=(h.dropIn||0)-n,h.carrying&&(h.dropIn<=0||E<4)&&mx(h),h.thunderCd=(h.thunderCd==null?2.4+Math.random()*1.6:h.thunderCd)-n,h.thunderCd<=0&&E<15&&!h.carrying&&(Js.filter($=>$.type==="thunder").length<3?(Rp("thunder",K.position.x,K.position.z,1.5,1.15,16769354,{dmg:11+b.wave*.8}),h.thunderCd=5+Math.random()*1.5):h.thunderCd=1)):E>h.r+.35&&(P=h.speed*(.4+L*(h.tank?.35:.9)));let z=h.fly?{x:T/E,z:v/E}:Zh(y.position.x,y.position.z,K.position.x,K.position.z,2.6);E>22?h.rush=1.55:E<16&&(h.rush=0);let Q=h.rush||1;y.position.x+=z.x*P*Q*n,y.position.z+=z.z*P*Q*n}if(h.kv&&!h.tank){y.position.x+=h.kv.x*n,y.position.z+=h.kv.z*n;let z=Math.exp(-6*n);h.kv.x*=z,h.kv.z*=z,Math.abs(h.kv.x)+Math.abs(h.kv.z)<.05&&(h.kv=null)}else h.kv&&h.tank&&(h.kv=null);hi(y,h.r);let F=kn[h.kind]&&kn[h.kind].face||0,I=Math.atan2(T,v)+F;h.yaw=h.yaw==null?I:so(h.yaw,I,Math.min(1,n*8)),y.rotation.y=h.yaw;for(let z of Ht){if(z===h||z.dying||h.fly&&!z.fly||!h.fly&&z.fly)continue;let Q=y.position.x-z.obj.position.x,X=y.position.z-z.obj.position.z,$=Math.hypot(Q,X),ie=h.r+z.r+.28;$>.001&&$<ie&&(y.position.x+=Q/$*(ie-$)*.65,y.position.z+=X/$*(ie-$)*.65)}if(hi(y,h.r),e&&!h.fly&&!h.falling&&!h.dying&&Ht.filter(Q=>!Q.dying).length+mi.length<=4&&E>24){let Q=Rc(K.position.x,K.position.z,14,20,h.r);vn(hn.copy(y.position).setY(.4),13228287,8,3),y.position.x=Q.x,y.position.z=Q.z,vn(hn.copy(y.position).setY(.4),13228287,8,3)}h.kind==="red"&&e&&!h.falling&&(h.lx!=null&&(h.trailD=(h.trailD||0)+Math.hypot(y.position.x-h.lx,y.position.z-h.lz)),h.lx=y.position.x,h.lz=y.position.z,h.trailD>=.95&&(h.trailD=0,vT(y.position.x,y.position.z))),h.shadow.position.set(y.position.x,.02,y.position.z);let k=(kn[h.kind]||kn.blue).shadow*y.scale.x*(h.fly?1.15:1-L*.3);h.shadow.scale.setScalar(k*(h.fly?Math.max(.55,1.15-y.position.y*.05):1)),U0[h.kind]||(h.atkCd-=n),e&&!h.fly&&!h.falling&&!U0[h.kind]&&!h.leap&&E<h.r+.55&&h.atkCd<=0&&(h.atkCd=h.tank?1.05:.8,Xr((kn[h.kind]&&kn[h.kind].atk||8)*(h.mini?.7:1)+b.wave),h.kind==="blue"&&dT(),h.tank?(K.position.x-=T/E*.25,K.position.z-=v/E*.25):(K.position.x-=T/E*.6,K.position.z-=v/E*.6),hi(K,.45)),h.hitT-=n;let H=h.hitT>0?1:0;h.model.traverse(z=>{z.isMesh&&z.material.emissive.setRGB(H,H,H)})}if(b.phase!=="pause")for(let _=Ri.length-1;_>=0;_--){let h=Ri[_];h.life-=n,h.mesh.rotation.z+=n*4,(h.v.y||h.mesh.position.y>.28)&&(h.v.y-=12*n,h.mesh.position.addScaledVector(h.v,n),h.mesh.position.y<.28&&(h.mesh.position.y=.28,h.v.set(0,0,0)));let y=K.position.x-h.mesh.position.x,T=K.position.z-h.mesh.position.z,v=Math.hypot(y,T);e&&v<2.6&&(h.magnet=!0),h.magnet&&(h.mesh.position.x+=y/Math.max(v,.05)*10*n,h.mesh.position.z+=T/Math.max(v,.05)*10*n,h.mesh.position.y+=(.7-h.mesh.position.y)*8*n),e&&v<.7?(b.coins+=h.val||1,b.coins>=1e3&&dn("rich"),re.remove(h.mesh),Ri.splice(_,1),_t(),nn("coin")):h.life<=0&&(re.remove(h.mesh),Ri.splice(_,1))}if(gx.color.setHSL(M*.5%1,1,.7),b.phase!=="pause")for(let _=qi.length-1;_>=0;_--){let h=qi[_];h.life-=n,h.mesh.rotation.y+=n*5,h.mesh.rotation.x+=n*2.3,h.v.y||h.mesh.position.y>h.baseY+.05?(h.v.y-=10*n,h.mesh.position.addScaledVector(h.v,n),h.mesh.position.y<h.baseY&&h.v.y<0&&(h.mesh.position.y=h.baseY,h.v.set(0,0,0))):h.mesh.position.y=h.baseY+Math.sin(M*3+h.ph)*.1;let y=K.position.x-h.mesh.position.x,T=K.position.z-h.mesh.position.z,v=Math.hypot(y,T);e&&v<3.4&&(h.magnet=!0),h.magnet&&(h.spd=Math.min(15,h.spd+n*18),h.mesh.position.x+=y/Math.max(v,.05)*h.spd*n,h.mesh.position.z+=T/Math.max(v,.05)*h.spd*n,h.mesh.position.y+=(.8-h.mesh.position.y)*8*n,h.v.set(0,0,0)),e&&v<.7?(re.remove(h.mesh),qi.splice(_,1),xx(1)):h.life<=0&&(re.remove(h.mesh),qi.splice(_,1))}oo.visible=!!It&&e,It&&(oo.position.set(It.obj.position.x,.04,It.obj.position.z),oo.scale.setScalar(It.obj.scale.x*(1+Math.sin(M*8)*.06))),b.phase!=="pause"&&oT(n);for(let _=ru.length-1;_>=0&&b.phase!=="pause";_--){let h=ru[_];h.userData.life-=n,h.userData.v.y-=9*n,h.position.addScaledVector(h.userData.v,n),(h.userData.life<=0||h.position.y<0)&&(re.remove(h),ru.splice(_,1))}if(b.phase==="ready")di.position.set(-1,1.45,4.2),di.lookAt(-1.35,.95,0),dt&&(dt.visible=!1);else if(Jt.has("cam")){let[_,h,y,T]=Jt.get("cam").split(",").map(Number);di.position.set(K.position.x+_,h,K.position.z+y),di.lookAt(K.position.x,Number.isFinite(T)?T:1.1,K.position.z)}else{let _=b.mode==="arena"&&b.spectate?Aw():K;iu.lerp(hn.copy(_.position),Math.min(1,n*6)),di.position.copy(iu).add(JT),di.lookAt(iu.x,.5,iu.z-.3)}}var gp=Object.keys(sn),QT=["glock","deagle","mp5","ak47","aug","spas","tac_sniper","rpg7"],Bx=18,G0=3,ew=30,tw=16,nw=22,xp=36,V0={m9:15,glock:15,deagle:34,mp5:13,ak47:17,aug:17,spas:16,tac_sniper:50,rpg7:120};function zx(n){return b.mode==="arena"?V0[n]!=null?V0[n]:Oe[n].dmg:Ki(n).dmg*jr()}function Hx(n){return b.mode==="arena"&&n==="spas"?8:Oe[n].pellets}function iw(n,e,t){return b.mode!=="arena"||n!=="spas"||t<=4?e:e*(1-.85*Math.min(1,(t-4)/8))}var hu=null;function Gx(n,e){hu={x:n,z:e,at:performance.now()}}var bp=1e3,su=[30,18,8,-8,-12,-16,-18],rp=[{id:"slayer",name:"SLIME SLAYER",min:1700,emblem:"gold"},{id:"super",name:"SUPER SLIME",min:1400,emblem:"plat"},{id:"slime",name:"SLIME",min:1150,emblem:"silver"},{id:"little",name:"LITTLE SLIME",min:0,emblem:"bronze"}],lo=[{id:"rookie",name:"ROOKIE",ach:null},{id:"blood",name:"FIRST BLOOD",ach:"first_blood"},{id:"hunter",name:"HUNTER",ach:"kills100"},{id:"survivor",name:"SURVIVOR",ach:"wave10"},{id:"legend",name:"LEGEND",ach:"wave20"},{id:"arsenal",name:"ARSENAL",ach:"arsenal"},{id:"drip",name:"DRIP",ach:"skin"},{id:"kaboom",name:"KABOOM",ach:"boom"},{id:"slayercard",name:"SLAYER",ach:"kills1000"}];function Vx(n){return n=String(n||"").replace(/[^\w \-.'!]/g,"").replace(/\s+/g," ").trim(),n.slice(0,16)||"PLAYER"}function sw(){let n={player:bp};for(let t of Object.keys(sn))n[t]=bp;let e=xi.get("tamakiSR",{});return Object.assign(n,e)}var bu=sw();function rw(){xi.set("tamakiSR",bu)}function rr(n){return Math.max(0,+(bu[n]!=null?bu[n]:bp))}function Cs(n){return rp.find(e=>n>=e.min)||rp[rp.length-1]}function Yr(n,e){let t=Cs(n);return`<span class="emb ${t.emblem}${e?" "+e:""}" title="${t.name}">S</span>`}function aw(){let n=xi.get("tamakiProfile",{})||{},e=sn[n.favorite]?n.favorite:"tamaki",t=Array.isArray(n.showcase)?n.showcase.filter(s=>Oe[s]).slice(0,3):["m9"],i=lo.some(s=>s.id===n.card)?n.card:"rookie";return{name:Vx(n.name||"PLAYER"),favorite:e,showcase:t,card:i}}var Gt=aw();function Bc(){xi.set("tamakiProfile",Gt)}function W0(n){return!n.ach||!!er[n.ach]}function ar(){return Gt.name||"PLAYER"}function Dc(){return xi.get("tamakiArena",{wins:0,kills:0,matches:0,best:0})}function ow(n){xi.set("tamakiArena",n)}function Wx(){let n=Dc(),e=G("arenarecord");e&&(e.textContent=`SEASON  ${n.wins||0}W \xB7 ${n.matches||0}M \xB7 ${n.kills||0} KILLS`)}var Yn=[],Vt=null,uo=[],ro=[],fo=!1,po=0,Nc=null,Qa=-1,_u=0;function Su(n){let e=As[n],t=e.clone(!0);return t.userData.muzzle=e.userData.muzzle.clone(),t.visible=!1,re.add(t),t}function cw(n){for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1)),i=n[e];n[e]=n[t],n[t]=i}return n}function lw(n){let e=Math.random()*n.points.length|0;return n.points.length>1&&e===n.lastI&&(e=(e+1+(Math.random()*(n.points.length-1)|0))%n.points.length),n.lastI=e,e}function hw(n,e){let t=document.createElement("canvas");t.width=256,t.height=48;let i=t.getContext("2d");i.clearRect(0,0,256,48),i.font="800 22px system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineWidth=6,i.strokeStyle="#000",i.fillStyle=e||"#fff",i.strokeText(n,128,24),i.fillText(n,128,24);let s=new Wn(t);s.colorSpace=lt;let r=new Se(new bn(1.4,.26),new He({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.userData.tex=s,r.userData.cv=t,r}function qx(){return b.slots.every(n=>{let e=b.ammo[n],t=Oe[n];return e.mag<=0&&e.reserve<=0&&!t.infinite})}function Xx(){if(b.mode==="arena"||!qx()||_u>0||Ys.some(e=>e.kind==="pistol"))return;let n=Rc(K.position.x,K.position.z,8,12,.65);mu(n,"pistol"),_u=14,Ks('<span style="color:#ffd24a">\u25A0</span> AMMO DROP NEARBY')}function qc(){let n=[];Vt&&!b.spectate&&n.push(Vt);for(let e of Yn)n.push(e);return n}function bo(){return qc().filter(n=>n.downT<=0)}function _p(n){let e=js(),t=e&&e.length?e:window.__map&&window.__map.spawns&&window.__map.spawns.length?window.__map.spawns:Qh(),i=t[0]||{x:0,z:12},s=-1;for(let r of t){let a=1e9;for(let o of n){let c=Math.hypot(r.x-o.x,r.z-o.z);c<a&&(a=c)}a>s&&(s=a,i=r)}return{x:i.x,z:i.z}}function vu(n,e){for(let t in n.guns)n.guns[t]&&(n.guns[t].visible=!1);n.equipped=e,n.reloadT=0,n.weaponHold=n.guns[e]||(n.guns[e]=Su(e)),n.weaponHold.visible=n.downT<=0}function uw(n,e){let t=Oe[e];if(n.ammo[e]||(n.ammo[e]={mag:0,reserve:0}),n.slots.includes(e)){n.ammo[e].mag=Math.max(n.ammo[e].mag,t.mag),n.ammo[e].reserve=Math.max(n.ammo[e].reserve,t.startReserve||0),vu(n,e);return}if(n.slots.length>=Rs){let i=Math.max(0,n.slots.indexOf(n.equipped));n.slots[i]=e}else n.slots.push(e);n.ammo[e].mag=t.mag,n.ammo[e].reserve=t.startReserve||0,n.guns[e]||(n.guns[e]=Su(e)),vu(n,e)}function dw(n,e){let t=Uc[n],i=new yt;t.model.parent&&t.model.parent.remove(t.model),i.add(t.model),i.position.set(e.x,0,e.z),re.add(i),t.mixer.stopAllAction();let s={id:n,charId:n,name:sn[n].name,isPlayer:!1,srKey:n,obj:i,char:t,loco:null,h:1.7,r:.45,hp:100,maxHp:100,shield:0,shieldMax:0,slots:["m9"],equipped:"m9",ammo:{},guns:{},weaponHold:null,fireCd:0,reloadT:0,bloom:0,downT:0,kills:0,deaths:0,yaw:Math.random()*Math.PI*2,wander:null,aimId:null,reactT:0,path:null,pathI:0,goalX:null,goalZ:null,moveAcc:0,moveDist:0,stuckLong:0,standoffT:0,strafeSign:Math.random()<.5?1:-1,lostT:99,rearming:!1,speed:4.6,shadow:Tp(1.1)};for(let o of Ci)s.ammo[o]={mag:0,reserve:0};s.ammo.m9={mag:15,reserve:45},s.guns.m9=Su("m9"),vu(s,"m9");let r=rr(n),a=Cs(r);return s.plate=hw(s.name+"  "+r,a.id==="slayer"?"#ffd24a":Sp[n]||"#fff"),s.plate.position.y=2.05,i.add(s.plate),Bn(t,"Idle_9",.01,!1,s),i.rotation.y=s.yaw,s}function fw(n){return n=Math.max(0,Math.ceil(n)),(n/60|0)+":"+String(n%60).padStart(2,"0")}function Fp(){let n=G("arenaboard");if(!n)return;let e=qc().slice().sort((i,s)=>s.kills-i.kills||i.deaths-s.deaths);n.innerHTML=e.map(i=>{let s=rr(i.srKey),r=Cs(s),a=i.isPlayer?ar():i.name,o=r.id==="slayer"?" tier-slayer":"";return`<div class="ar${i.isPlayer?" me":""}">${Yr(s)}<span class="nm${o}">${a}</span><span class="srn">${s}</span><span class="fr">${i.kills}</span></div>`}).join("");let t=G("arenatimer");t&&(t.textContent=fw(b.arenaT))}function pw(n,e,t){let i=n?n.isPlayer?ar():n.name:"\u2014",s=e.isPlayer?ar():e.name,r=t&&Oe[t]?Oe[t].name:"",a=r?`${i} [${r}] ${s}`:`${i} \xD7 ${s}`;ro.unshift(a),ro.length>5&&(ro.length=5);let o=G("arenafeed");o&&(o.innerHTML=ro.map(c=>`<div>${c}</div>`).join(""))}function vp(n){let e=lw(n),t=Za(n.points[e].x,n.points[e].z);n.ready=!0,n.mesh&&(n.mesh.position.set(t.x,n.kind==="gun"?.55:.45,t.z),n.mesh.visible=!0),n.glow&&(n.glow.position.set(t.x,.04,t.z),n.glow.visible=!0)}function mw(n){n.ready=!1,n.mesh&&(n.mesh.visible=!1),n.glow&&(n.glow.visible=!1)}function gw(){jx();let n=js()&&js().length?js().map(a=>({x:a.x,z:a.z})):Qh().map(a=>Za(a.x,a.z)),e=new Set,t=cw(n.filter(a=>{let o=a.x.toFixed(1)+","+a.z.toFixed(1);return e.has(o)?!1:(e.add(o),!0)})),i=a=>t.splice(0,a),s=a=>new He({color:a,transparent:!0,opacity:.85,depthWrite:!1});for(let a of QT){let o={kind:"gun",id:a,points:i(3),lastI:-1,t:0,ready:!1,mesh:Su(a),glow:new Se(pp,s(16769126))};o.mesh.rotation.set(.15,0,.2),re.add(o.glow),uo.push(o),vp(o)}let r=[{kind:"health",delay:xp,color:16724821},{kind:"ammo",delay:nw,color:16765514},{kind:"shield",delay:xp,color:6737151}];for(let a of r){let o=a.kind==="ammo"?"pistol":a.kind,c=new Se(bx,_x(o==="pistol"?"pistol":o)),l=new Se(pp,s(a.color));re.add(c),re.add(l);let u={kind:a.kind,delay:a.delay,points:i(3),lastI:-1,t:0,ready:!1,mesh:c,glow:l};uo.push(u),vp(u)}}function jx(){for(let n of uo)n.mesh&&re.remove(n.mesh),n.glow&&re.remove(n.glow);uo.length=0}function xw(n){let e=n.isPlayer?b.ammo:n.ammo,t=n.isPlayer?b.slots:n.slots,i=0;for(let s of t){let r=Oe[s];!r||r.infinite||(e[s].reserve+=r.ammoPack||30,i++)}return n.isPlayer&&_t(),i}function bw(n,e){if(n.kind==="gun")e.isPlayer?Ex(n.id):uw(e,n.id),e.isPlayer&&(Ks(Oe[n.id].name),nn());else if(n.kind==="health"){if(e.isPlayer){if(b.hp>=b.maxHp)return!1;b.hp=Math.min(b.maxHp,b.hp+40),_t()}else{if(e.hp>=e.maxHp)return!1;e.hp=Math.min(e.maxHp,e.hp+40)}e.isPlayer&&(Ks('<span style="color:#ff4d6d">\u2764</span> +40 HP'),nn())}else if(n.kind==="shield")e.isPlayer?(b.shieldMax=Math.max(b.shieldMax||0,50),b.shield=Math.min(b.shieldMax,b.shield+40),_t()):(e.shieldMax=Math.max(e.shieldMax||0,50),e.shield=Math.min(e.shieldMax,e.shield+40)),e.isPlayer&&(Ks('<span style="color:#66ccff">\u{1F6E1}</span> +40 SHIELD'),nn());else if(n.kind==="ammo"){if(!xw(e))return!1;e.isPlayer&&(Ks('<span style="color:#ffd24a">\u25A0</span> AMMO +'),nn())}return mw(n),n.t=n.delay||(n.kind==="gun"?tw:xp),!0}function _w(n){let e=bo();for(let t of uo){if(!t.ready){t.t-=n,t.t<=0&&vp(t);continue}t.mesh&&t.kind==="gun"&&(t.mesh.rotation.y+=n*1.4,t.mesh.position.y=.55+Math.sin(performance.now()/400)*.08);let i=t.mesh.position.x,s=t.mesh.position.z;for(let r of e){let a=r.obj.position;if(Math.hypot(a.x-i,a.z-s)<1.15){bw(t,r);break}}}}function Kx(n,e){if(!n||!e||e.downT>0)return!1;let t=e.obj.position.x-n.obj.position.x,i=e.obj.position.z-n.obj.position.z,s=Math.hypot(t,i);return s>Bx||s<.2?!1:!Vi(n.obj.position.x,n.obj.position.z,e.obj.position.x,e.obj.position.z,1)}function vw(n){let e=Oe[n.equipped],t=n.ammo[n.equipped];if(!e||!t||t.mag<=0||n.reloadT>0||n.fireCd>0||!n.weaponHold)return;n.fireCd=e.rate,t.mag--,ja(K0[n.equipped]),t.mag<=0&&t.reserve>0&&(n.reloadT=e.reload);let i=n.weaponHold.userData.muzzle.clone().applyMatrix4(n.weaponHold.matrixWorld),s=n.aimId?qc().find(l=>(l.isPlayer?"player":l.id)===n.aimId&&l.downT<=0):null,r;s?r=Ts(s,hn).sub(i).normalize().clone():r=new D(Math.sin(n.obj.rotation.y),0,Math.cos(n.obj.rotation.y));let a=.08+Math.random()*.07;r.applyAxisAngle(new D(0,1,0),(Math.random()-.5)*2*a);let o=new D().crossVectors(r,new D(0,1,0)).normalize(),c=new D().crossVectors(o,r).normalize();for(let l=0;l<Hx(n.equipped);l++){let u=r.clone(),d=e.spread*(1+n.bloom);(e.pellets>1||d)&&(u.addScaledVector(o,(Math.random()-.5)*2*d),u.addScaledVector(c,(Math.random()-.5)*2*d*.5),u.normalize());let f=ji[n.equipped]==="explosive"||e.splash>=1.7,p=new Se(Wr,f?Cp:cx);p.position.copy(i),re.add(p),f&&p.scale.setScalar(1.6);let x=f?22:32;fi.push({mesh:p,v:u.multiplyScalar(x),life:e.range*1.15/x,dmg:zx(n.equipped),splash:e.splash,wid:n.equipped,kind:f?"rocket":"bullet",smoke:f?[]:null,smokeT:0,src:n.id,origin:i.clone()})}n.bloom=Math.min(2,n.bloom+e.recoil),Gx(n.obj.position.x,n.obj.position.z)}function yw(n){let e=Oe[n.equipped],t=n.ammo[n.equipped];!e||n.reloadT>0||t.mag>=e.mag||t.reserve<=0||(n.reloadT=e.reload)}function Yx(n){let e=0;for(let t of n.slots){let i=n.ammo[t];i&&(e+=(i.mag||0)+(i.reserve||0))}return e}function Mw(n){let e=n.ammo[n.equipped],t=Oe[n.equipped];if(!e||!t)return!0;let i=(e.mag||0)+(e.reserve||0);return i<=0||i<=Math.max(4,Math.floor(t.mag*.25))?!0:Yx(n)<=0}function q0(n,e,t){let i=null,s=1e9;for(let r of uo){if(!r.mesh||t&&!r.ready||e&&e.length&&e.indexOf(r.kind)<0&&!(r.kind==="gun"&&e.indexOf("gun")>=0))continue;let a=Math.hypot(r.mesh.position.x-n.obj.position.x,r.mesh.position.z-n.obj.position.z);a<s&&(s=a,i=r)}return i}function yp(n,e,t){let i=Za(e,t);n.goalX=i.x,n.goalZ=i.z,n.path=eu(n.obj.position.x,n.obj.position.z,i.x,i.z),n.pathI=0}function Sw(n){let e=js();if(!e||!e.length)return;let t=$a(n.obj.position.x,n.obj.position.z),i=e[t],s=i&&i.links||[];if(!s.length)return;let r=n.path&&n.path[n.pathI]?n.path[n.pathI].i:-1,a=s.filter(u=>u!==r),o=(a.length?a:s)[Math.random()*(a.length||s.length)|0],c=e[o],l=n.goalX!=null?eu(c.x,c.z,n.goalX,n.goalZ):[];n.path=[{x:c.x,z:c.z,i:o}].concat(l),n.pathI=0}function Jx(n,e,t,i,s,r){let a=Zh(n.position.x,n.position.z,e,t,2.5),o=1.35,c=On(n.position.x,n.position.z,n.position.x+a.x*o,n.position.z+a.z*o,.9);if(c){let u=-c.nz,d=c.nx,f=e-n.position.x,p=t-n.position.z,x=u*f+d*p>=0?1:-1,S=u*x,g=d*x;On(n.position.x,n.position.z,n.position.x+S*o,n.position.z+g*o,.9)&&(S=-S,g=-g),a={x:S,z:g}}let l=Math.hypot(a.x,a.z)||1;n.position.x+=a.x/l*i*s,n.position.z+=a.z/l*i*s,hi(n,r)}function Ew(n,e,t){if(!n.path||n.pathI>=n.path.length)if(n.goalX!=null&&Math.hypot(n.goalX-n.obj.position.x,n.goalZ-n.obj.position.z)>1.2)yp(n,n.goalX,n.goalZ);else return!1;let i=n.path[Math.min(n.pathI,n.path.length-1)];if(!i)return!1;if(Math.hypot(i.x-n.obj.position.x,i.z-n.obj.position.z)<1.35&&(n.pathI++,n.pathI>=n.path.length))return n.goalX!=null&&Math.hypot(n.goalX-n.obj.position.x,n.goalZ-n.obj.position.z)>1.2;let s=n.path[Math.min(n.pathI,n.path.length-1)]||i;return Jx(n.obj,s.x,s.z,e,t,.45),!0}function eo(n,e){let t=js();if(!t||!t.length)return Za((n||0)+(Math.random()-.5)*18,(e||0)+(Math.random()-.5)*18);let i=t.filter(o=>Math.abs(o.x)<30&&Math.abs(o.z)<30),s=i.length?i:t;if(n==null)return s[Math.random()*s.length|0];let r=[];for(let o of s){let c=Math.hypot(o.x-n,o.z-e);c>6&&c<28&&r.push(o)}let a=r.length?r:s;return a[Math.random()*a.length|0]}function Tw(n,e){if(n.downT>0){n.downT-=e,n.weaponHold&&(n.weaponHold.visible=!1),n.downT<=0?$x(n):Bn(n.char,"Dead",.08,!0,n);return}if(n.fireCd-=e,n.bloom=Math.max(0,n.bloom-e*2.5),n.reloadT>0&&(n.reloadT-=e,n.reloadT<=0)){let y=Oe[n.equipped],T=n.ammo[n.equipped],v=Math.max(0,y.mag-T.mag),E=Math.min(v,T.reserve);T.mag+=E,T.reserve-=E}let t=n.ammo[n.equipped],i=Oe[n.equipped];t&&t.mag<=0&&t.reserve>0&&n.reloadT<=0&&yw(n);let s=bo().filter(y=>y!==n),r=null,a=Bx+1;for(let y of s){let T=Math.hypot(y.obj.position.x-n.obj.position.x,y.obj.position.z-n.obj.position.z);T<a&&Kx(n,y)&&(r=y,a=T)}let o=r?r.isPlayer?"player":r.id:null;if(r){if(n.lostX=r.obj.position.x,n.lostZ=r.obj.position.z,n.lostT=0,o!==n.aimId){let y=n.aimId!==o;n.aimId=o,y&&(n.reactT=.18+Math.random()*.18)}}else n.lostT=(n.lostT||0)+e,n.lostT>2.2&&(n.aimId=null);n.reactT>0&&(n.reactT-=e);let c=Yx(n)<=0,l=c||Mw(n),u=n.hp+n.shield<40,d=i&&i.range||8,f=!!(r&&n.reactT<=0&&n.reloadT<=0&&t&&t.mag>0&&a<=d*1.12);f?n.standoffT=0:r&&t&&t.mag>0&&!f?n.standoffT=(n.standoffT||0)+e:n.standoffT=0;let p=null,x=null,S=!1,g=n.speed;if(l){S=!0,g=n.speed+.7;let T=q0(n,c?["ammo","gun"]:["ammo","gun"],!0);T?(p=T.mesh.position.x,x=T.mesh.position.z,n.rearming=!0):((!n.wander||Math.hypot((n.wander.x||0)-n.obj.position.x,(n.wander.z||0)-n.obj.position.z)<1.6)&&(n.wander=eo(n.obj.position.x,n.obj.position.z)),n.wander&&(p=n.wander.x,x=n.wander.z),n.rearming=!0)}else n.rearming=!1;if(!S&&u){let y=q0(n,["health","shield"],!0);y&&(p=y.mesh.position.x,x=y.mesh.position.z,S=!0)}if(!S&&r){let y=Math.atan2(r.obj.position.x-n.obj.position.x,r.obj.position.z-n.obj.position.z);if(n.yaw=so(n.yaw,y,Math.min(1,e*9)),n.standoffT>1.5){n.strafeSign=-(n.strafeSign||1),n.standoffT=0;let T=eo(n.obj.position.x+Math.cos(y)*8,n.obj.position.z-Math.sin(y)*8);p=T.x,x=T.z}else if(a>d*.85)p=r.obj.position.x,x=r.obj.position.z;else if(a<3&&ji[n.equipped]!=="shotgun")p=n.obj.position.x-Math.sin(y)*5,x=n.obj.position.z-Math.cos(y)*5;else{n.strafeSign||(n.strafeSign=Math.random()<.5?1:-1);let T=eo(r.obj.position.x+Math.cos(y)*n.strafeSign*8,r.obj.position.z-Math.sin(y)*n.strafeSign*8);p=T.x,x=T.z}}else if(!S&&n.lostT<2.2&&n.lostX!=null)p=n.lostX,x=n.lostZ,n.yaw=so(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*6));else if(S)p!=null&&(n.yaw=so(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*7)));else{let y=hu&&performance.now()-hu.at<8e3?hu:null;if(!n.wander||Math.hypot((n.wander.x||0)-n.obj.position.x,(n.wander.z||0)-n.obj.position.z)<1.6){let T=y?y.x:s[0]?s[0].obj.position.x:n.obj.position.x,v=y?y.z:s[0]?s[0].obj.position.z:n.obj.position.z;n.wander=eo(T,v)}p=n.wander.x,x=n.wander.z,n.yaw=so(n.yaw,Math.atan2(p-n.obj.position.x,x-n.obj.position.z),Math.min(1,e*6))}p!=null&&(n.goalX!=null&&Math.hypot(n.goalX-p,n.goalZ-x)<2.2||yp(n,p,x));let m=n.obj.position.x,M=n.obj.position.z;if(!Ew(n,g,e)&&p!=null&&Jx(n.obj,p,x,g,e,.45),n.obj.rotation.y=n.yaw,n.shadow&&n.shadow.position.set(n.obj.position.x,.02,n.obj.position.z),n.moveAcc=(n.moveAcc||0)+e,n.stuckX==null&&(n.stuckX=m,n.stuckZ=M),n.moveAcc>=1){if(Math.hypot(n.obj.position.x-(n.stuckX||m),n.obj.position.z-(n.stuckZ||M))<.5){if(n.stuckLong=(n.stuckLong||0)+n.moveAcc,Sw(n),n.stuckLong>=2.5){let T=eo(n.obj.position.x,n.obj.position.z);T&&(n.obj.position.x=T.x,n.obj.position.z=T.z,hi(n.obj,.45)),n.wander=eo(T?T.x:n.obj.position.x,T?T.z:n.obj.position.z),n.wander&&yp(n,n.wander.x,n.wander.z),n.stuckLong=0}}else n.stuckLong=0;n.moveAcc=0,n.stuckX=n.obj.position.x,n.stuckZ=n.obj.position.z}f&&vw(n);let h=Math.hypot(n.obj.position.x-m,n.obj.position.z-M)>.002;Bn(n.char,f?"Run_and_Shoot":h?"Running":"Idle_9",.12,!1,n),n.char&&n.weaponHold&&n.char.hand&&(n.obj.updateMatrixWorld(!0),n.char.hand.matrixWorld.decompose(gu,Nx,Fx),xu.set(f?0:.35,n.obj.rotation.y+(f?0:.15),0,"YXZ"),n.weaponHold.quaternion.setFromEuler(xu),n.weaponHold.position.copy(gu).add(Ux.clone().applyQuaternion(n.weaponHold.quaternion)),n.weaponHold.visible=!0),n.plate&&n.plate.lookAt(di.position)}function ww(n){if(n.shield=0,n.shieldMax=0,n.isPlayer){for(let e of Ci)b.ammo[e]={mag:0,reserve:0};b.ammo.m9={mag:15,reserve:45},b.slots=["m9"],b.shield=0,b.shieldMax=0,pi&&(pi.visible=!1),sr("m9")}else{for(let e of Ci)n.ammo[e]={mag:0,reserve:0};n.ammo.m9={mag:15,reserve:45},n.slots=["m9"],vu(n,"m9")}}function $x(n){let e=bo().map(i=>i.obj.position),t=_p(e);n.obj.position.set(t.x,0,t.z),n.downT=0,n.hp=n.maxHp||100,n.obj.visible=!0,ww(n),n.isPlayer?(b.downT=0,b.hp=b.maxHp,K.position.set(t.x,0,t.z),G("downmsg").classList.add("hidden"),dt&&(dt.visible=!0),Bn(bt,"Idle_9",.05),_t()):(n.weaponHold&&(n.weaponHold.visible=!0),Bn(n.char,"Idle_9",.05,!1,n))}function Zx(n,e,t,i){if(!(!n||n.downT>0||fo))if(n.isPlayer){let s=b.hp;if(b.phase!=="play"||b.downT>0)return;if(b.hitT=0,b.shield>0){let a=Math.min(b.shield,e);b.shield-=a,e-=a}e>0&&(b.hp-=e);let r=G("hpbar");r.classList.remove("hit"),r.offsetWidth,r.classList.add("hit"),_t(),G("flash").style.opacity=1,setTimeout(()=>G("flash").style.opacity=0,120),b.hp<=0&&s>0&&Mp(n,t,i)}else{if(n.shield>0){let s=Math.min(n.shield,e);n.shield-=s,e-=s}n.hp-=e,n.hp<=0&&Mp(n,t,i)}}function Mp(n,e,t){if(n.downT>0)return;n.downT=G0,n.deaths++,n.hp=0;let i=e==="player"?Vt:Yn.find(s=>s.id===e);i&&i!==n&&i.kills++,n.isPlayer?(b.downT=G0,b.hp=0,dt&&(dt.visible=!1),Bn(bt,"Dead",.1,!0),G("downmsg").classList.remove("hidden"),G("downmsg").textContent="RESPAWNING 3",_t()):(n.weaponHold&&(n.weaponHold.visible=!1),Bn(n.char,"Dead",.1,!0,n)),pw(i&&i!==n?i:null,n,t),Fp(),i&&i!==n&&i.kills>=ew&&Qx()}function Aw(){return b.spectate&&Yn[po]?Yn[po].obj:K}function Gc(n){Yn.length&&(po=(po+n+Yn.length)%Yn.length,Up())}function Up(){let n=Yn[po],e=G("speclbl");if(!n||!e)return;let t=rr(n.srKey),i=Cs(t),s=i.id==="slayer"?" tier-slayer":"";if(e.innerHTML=`${Yr(t)} <span class="${s}">${n.name}</span> \xB7 ${i.name} \xB7 SR ${t}`,b.spectate){G("hplbl").textContent=n.name,G("badge").textContent=n.name[0],document.documentElement.style.setProperty("--cc",Sp[n.charId]||"#3ddc84");let r=Math.max(0,n.hp/(n.maxHp||100)*100);G("hpfill").style.width=r+"%",G("hpghost").style.width=r+"%",G("hptext").textContent=Math.max(0,Math.ceil(n.hp)),G("hpbar").classList.toggle("low",r<=30)}}function Rw(){Op(!0),fo=!1,b.mode="arena",b.arenaT=Jt.has("fast")?45:420,b.downT=0,ro=[];let n=G("arenafeed");n&&(n.innerHTML="");let e=b.spectate?gp.slice():gp.filter(s=>s!==b.char),t=[];if(b.spectate)bt&&bt.model.parent===K&&K.remove(bt.model),dt&&(dt.visible=!1),K.userData.shadow&&(K.userData.shadow.visible=!1);else{K.userData.shadow&&(K.userData.shadow.visible=!0);let s=_p([{x:0,z:0}]);K.position.set(s.x,0,s.z),t.push(K.position),Vt={id:"player",charId:b.char,name:ar(),isPlayer:!0,srKey:"player",obj:K,h:1.7,r:.45,downT:0,kills:0,deaths:0,hp:100,maxHp:100,shield:0},G("hplbl").textContent=ar()}for(let s of e){let r=_p(t),a=dw(s,r);t.push(a.obj.position),Yn.push(a)}b.spectate&&(po=0,Up()),gw(),Fp();let i=G("wavebanner");i.textContent=b.spectate?"SPECTATE":"ARENA",i.style.opacity=1,setTimeout(()=>i.style.opacity=0,1400),Jr(!0),_t()}function Op(n){for(let e of Yn){e.weaponHold&&(e.weaponHold.visible=!1);for(let t in e.guns)e.guns[t]&&re.remove(e.guns[t]);e.shadow&&re.remove(e.shadow),e.char&&e.char.model.parent===e.obj&&e.obj.remove(e.char.model),re.remove(e.obj)}Yn.length=0,jx(),Vt=null,ro=[],fo=!1,b.downT=0,K&&K.userData.shadow&&(K.userData.shadow.visible=!0),["arenahud","downmsg","specbar","specprev","specnext"].forEach(e=>{let t=G(e);t&&t.classList.add("hidden")}),n||(b.spectate=!1)}function Cw(){return qc().slice().sort((n,e)=>e.kills-n.kills||n.deaths-e.deaths||(n.name||"").localeCompare(e.name||""))}var Pw=!1;function Qx(){if(fo||Pw)return;fo=!0,b.phase="dead",Jr(!1),Ze.fire=!1,Br("none");let n=Cw(),e=[];if(n.forEach((i,s)=>{let r=rr(i.srKey),a=su[s]!=null?su[s]:su[su.length-1],o=Math.max(0,r+a);bu[i.srKey]=o,e.push({f:i,i:s,before:r,after:o,delta:o-r})}),rw(),!b.spectate&&Vt){let i=Dc();i.matches=(i.matches||0)+1,i.kills=(i.kills||0)+Vt.kills,Vt.kills>(i.best||0)&&(i.best=Vt.kills),n[0]===Vt&&(i.wins=(i.wins||0)+1),ow(i),Wx()}G("overtitle").textContent=b.spectate?"ARENA RESULTS":n[0]&&n[0].isPlayer?"VICTORY":"ARENA OVER",G("oversub").classList.add("hidden"),G("best").textContent=b.spectate?"All-AI match":`SEASON  ${Dc().wins}W \xB7 ${Dc().matches}M \xB7 ${Dc().kills} KILLS`;let t=G("overboard");t.classList.remove("hidden"),t.innerHTML=e.map(({f:i,i:s,after:r,delta:a})=>{let o=r,c=Cs(o),l=i.isPlayer?ar():i.name,u=c.id==="slayer"?" tier-slayer":"",d=(a>=0?"+":"")+a;return`<div class="ar${i.isPlayer?" me":""}"><span class="pl">${s+1}</span>${Yr(o)}<span class="nm${u}">${l}</span><span class="fr">${i.kills}</span><span class="srd${a<0?" neg":""}">${d}</span><span>SR ${o}</span></div>`}).join(""),setTimeout(()=>G("over").classList.remove("hidden"),600)}function Iw(n){if(!(b.mode!=="arena"||fo||b.phase==="dead")&&b.phase==="play"){if(b.arenaT-=n,b.arenaT<=0){b.arenaT=0,Qx();return}for(let t of Yn)Tw(t,n);let e=bo();for(let t=0;t<e.length;t++)for(let i=t+1;i<e.length;i++){let s=e[t],r=e[i],a=s.obj.position.x-r.obj.position.x,o=s.obj.position.z-r.obj.position.z,c=Math.hypot(a,o),l=s.r+r.r+.12;if(c>0&&c<l){let u=(l-c)*.5,d=a/c,f=o/c;s.obj.position.x+=d*u,s.obj.position.z+=f*u,r.obj.position.x-=d*u,r.obj.position.z-=f*u,hi(s.obj,.45),hi(r.obj,.45)}}if(_w(n),Vt&&Vt.downT>0){Vt.downT-=n,b.downT=Vt.downT;let t=G("downmsg");t&&(t.textContent="RESPAWNING "+Math.max(1,Math.ceil(Vt.downT))),Vt.downT<=0&&$x(Vt)}Fp(),b.spectate&&Up()}}function Lw(){let n=rr("player"),e=Cs(n),t=lo.find(a=>a.id===Gt.card)||lo[0],i=e.id==="slayer"?" tier-slayer":"",s=sn[Gt.favorite]?sn[Gt.favorite].name:"TAMAKI",r=(Gt.showcase||[]).map(a=>{if(!Oe[a])return"";let o=Ai[Vr(a)]?Ai[Vr(a)].name:"DEFAULT";return`<div class="sg">${In[a]?`<img alt="" src="${In[a]}">`:""}<b>${Oe[a].name}</b><b>${o}</b></div>`}).join("");return`<div class="slimecard"><div class="sc-banner ncard-${t.id}">${t.name}</div><div class="sc-body"><div class="sc-row">${Yr(n,"lg")}<div class="sc-meta"><div class="sc-name${i}">${ar()}</div><div class="sc-tier${i}">${e.name}</div><div class="sc-sr">SR ${n}</div></div><div class="sc-fav">FAVE<br>${s}</div></div><div class="sc-guns">${r||'<div class="sg"><b>NO GUNS</b></div>'}</div></div></div>`}function ao(){Gt.card=W0(lo.find(r=>r.id===Gt.card)||lo[0])?Gt.card:"rookie",G("profcard").innerHTML=Lw();let n=G("pname");n&&document.activeElement!==n&&(n.value=Gt.name);let e=G("favrow");e.innerHTML="";for(let r of Object.keys(sn)){let a=document.createElement("button");a.className=r===Gt.favorite?"on":"",a.textContent=sn[r].name,a.addEventListener("click",()=>{Gt.favorite=r,Bc(),Rn(),ao()}),e.appendChild(a)}let t=G("showrow");t.innerHTML="";for(let r=0;r<3;r++){let a=Gt.showcase[r],o=document.createElement("button");o.className=Qa===r?"on":"",o.innerHTML=a&&Oe[a]?`${In[a]?`<img alt="" src="${In[a]}">`:""}<b>${Oe[a].name}</b>`:"<b>+ GUN</b>",o.addEventListener("click",()=>{Qa=Qa===r?-1:r,ao()}),t.appendChild(o)}let i=G("gunpick");if(Qa>=0){i.classList.remove("hidden"),i.innerHTML="";for(let r of Ci){let a=document.createElement("button");a.innerHTML=`${In[r]?`<img alt="" src="${In[r]}">`:""}<b>${Oe[r].name}</b>`,a.addEventListener("click",()=>{let o=Gt.showcase.slice(0,3);for(;o.length<3;)o.push(null);o[Qa]=r,Gt.showcase=o.filter(Boolean).filter((c,l,u)=>u.indexOf(c)===l).slice(0,3),Qa=-1,Bc(),Rn(),ao()}),i.appendChild(a)}}else i.classList.add("hidden"),i.innerHTML="";let s=G("cardrow");s.innerHTML="";for(let r of lo){let a=W0(r),o=document.createElement("button");o.className="ncpick ncard-"+r.id+(Gt.card===r.id?" on":"")+(a?"":" lock");let c=r.ach&&Gr.find(l=>l[0]===r.ach);o.textContent=a?r.name:"\u{1F512} "+(c?c[1]:r.name),o.addEventListener("click",()=>{a&&(Gt.card=r.id,Bc(),Rn(),ao())}),s.appendChild(o)}}function Dw(){let n=G("speclobby");n&&(n.innerHTML=gp.map(e=>{let t=rr(e),i=Cs(t),s=i.id==="slayer"?" tier-slayer":"";return`<div class="specard">${Yr(t,"lg")}<div><b class="${s}">${sn[e].name}</b><span>${i.name}</span><span>SR ${t}</span></div></div>`}).join(""))}function eb(){let n=b.mode==="arena"?"ARENA":"WAVE MODE",e=G("startmode");e&&(e.textContent=n+"  \xB7  Tamaki : Slime Slayer");let t=G("startbtn");t&&!t.disabled&&(t.textContent=b.mode==="arena"?"START ARENA":"START WAVE");let i=rr("player"),s=Cs(i),r=G("startsr");r&&(r.innerHTML=`${Yr(i,"lg")} <span>YOUR SR ${i}</span> <span class="${s.id==="slayer"?"tier-slayer":""}">${s.name}</span>`),document.querySelectorAll("#chars button").forEach(a=>{let o=a.dataset.char,c=rr(o),l=Cs(c),u=sn[o]?sn[o].name:o;a.innerHTML=`${u}<small>${Yr(c)} AI SR ${c}</small>`,a.classList.toggle("on",o===b.char)})}function Nw(n,e,t,i){let s=bo();for(let r of s){let a=r.isPlayer?"player":r.id;if(!(n.src&&n.src===a)&&(Ts(r,un),n.mesh.position.distanceToSquared(un)<(r.r+.22)**2)){if(i&&Math.hypot(i.x-e,i.z-t)<Math.hypot(un.x-e,un.z-t)-r.r)break;if(n.splash)Hr(n.mesh.position,n.splash,n.dmg,n.wid,{src:n.src});else{vn(n.mesh.position,8378623,5,3);let o=n.origin?Math.hypot(un.x-n.origin.x,un.z-n.origin.z):0;Zx(r,iw(n.wid,n.dmg,o),n.src,n.wid)}return!0}}return!1}var X0={title:"title",menu:"menu",start:"start",stats:"stats-screen",armory:"armory-screen",achievements:"achievements-screen",settings:"settings-screen",profile:"profile-screen",spectate:"spectate-screen"},kp="title";function or(n){for(let e in X0)G(X0[e]).classList.toggle("hidden",e!==n);kp=n,n&&Br("menu"),n==="stats"&&Fw(),n==="armory"&&uu(),n==="achievements"&&kw(),n==="settings"&&$r(),n==="menu"&&Wx(),n==="start"&&(b.spectate=!1,eb()),n==="profile"&&ao(),n==="spectate"&&Dw()}var Le={r:null,sc:null,cam:null,obj:null,id:"m9",rotY:.6,rotX:.15,drag:null,vel:.4};function Fw(){let n=Object.values(Pn).reduce((i,s)=>i+s,0);G("statsum").innerHTML=[["BEST SCORE",+(localStorage.getItem("tamakiBest")||0)],["GAMES",+(localStorage.getItem("tamakiGames")||0)],["SLIMES SLAIN",+(localStorage.getItem("tamakiKills")||0)],["GUN KILLS",n],["ACHIEVEMENTS",Gr.filter(i=>er[i[0]]).length+"/"+Gr.length]].map(([i,s])=>`<div><small>${i}</small><b>${s}</b></div>`).join("");let e=G("statlist");e.innerHTML="";let t=Math.max(1,...Ci.map(i=>Pn[i]||0));for(let i of Ci.slice().sort((s,r)=>(Pn[r]||0)-(Pn[s]||0))){let s=document.createElement("div");s.className="srowgun",s.innerHTML=(In[i]?`<img alt="" src="${In[i]}">`:"")+`<span><b>${Oe[i].name}</b><i style="width:${(Pn[i]||0)/t*100}%"></i></span><em>${Pn[i]||0}</em>`,e.appendChild(s)}}function uu(){let n=G("armgrid");n.innerHTML="";for(let s of Ci){let r=Pn[s]||0,a=Object.keys(Ai).filter(c=>Oc(s,c)).length,o=document.createElement("button");o.className="armgun"+(s===Le.id?" on":""),o.innerHTML=(In[s]?`<img alt="" src="${In[s]}">`:'<div class="noimg"></div>')+`<b>${Oe[s].name}</b><span class="slain">\u2620 ${r} slain</span><span class="sk">${a}/${Object.keys(Ai).length} skins</span>`,o.addEventListener("click",()=>{Le.id=s,Le.preview=null,Rn(),uu()}),n.appendChild(o)}let e=Le.id,t=Pn[e]||0,i=Le.preview&&Ai[Le.preview]?Le.preview:Vr(e);Uw(e,i),G("vhint").textContent=Oc(e,i)?"\u25C0 drag to spin \u25B6":"\u{1F512} PREVIEW: "+Ai[i].name+" \xB7 drag to spin",G("vname").innerHTML=`${Oe[e].name} <small>\u2620 ${t} slain</small>`,G("vinfo").innerHTML=`<div class="st"><span>CLASS</span><b style="color:${ir[ji[e]].color}">${ir[ji[e]].name}</b></div><div class="st"><span>EQUIPPED</span><b>${Ai[Vr(e)].name}</b></div>`,G("vskins").innerHTML=Object.keys(Ai).map(s=>{let r=Ai[s],a=Oc(e,s),o=Vr(e)===s,c=rx[s],l=Math.min(100,t/Math.max(1,c)*100),u=o?'<button class="skb eq" disabled>\u2713 EQUIPPED</button>':a?`<button class="skb" data-skeq="${s}">EQUIP</button>`:`<span class="skreq">\u{1F512} ${t}/${c}</span>`;return`<div class="skrow ${a?"":"locked"} ${i===s?"view":""}" data-skview="${s}"><i class="sw" style="background:${r.css}"></i><div class="skt"><b>${r.name}</b>${a?"<small>"+(c?"Unlocked":"Base finish")+"</small>":`<small>Slay ${c} slimes with this gun</small><div class="skbar"><i style="width:${l}%"></i></div>`}</div>${u}</div>`}).join(""),G("vskins").querySelectorAll("[data-skview]").forEach(s=>s.addEventListener("click",r=>{r.target.closest("[data-skeq]")||(Le.preview=s.dataset.skview,Rn(),uu())})),G("vskins").querySelectorAll("[data-skeq]").forEach(s=>s.addEventListener("click",()=>{Rx(e,s.dataset.skeq),Le.preview=null,nn(),uu()}))}function Uw(n,e){let t=G("viewer");if(!Le.r){Le.r=new Ga({canvas:t,alpha:!0,antialias:!0,powerPreference:"low-power"}),Le.r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Le.r.outputColorSpace=lt,Le.r.toneMapping=Na,Le.sc=new Mr,Le.sc.add(new Ca(16777215,5588070,2.4));let d=new ms(16777215,2.2);d.position.set(2,3,4),Le.sc.add(d),Le.cam=new Lt(35,1,.01,50),t.addEventListener("pointerdown",p=>{p.preventDefault(),Le.drag={x:p.clientX,y:p.clientY,id:p.pointerId},Le.vel=0;try{t.setPointerCapture(p.pointerId)}catch{}}),t.addEventListener("pointermove",p=>{if(!Le.drag||p.pointerId!==Le.drag.id)return;let x=p.clientX-Le.drag.x,S=p.clientY-Le.drag.y;Le.drag.x=p.clientX,Le.drag.y=p.clientY,Le.rotY+=x*.012,Le.rotX=Math.max(-.9,Math.min(.9,Le.rotX+S*.01)),Le.vel=x*.6});let f=()=>{Le.drag=null};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("touchmove",p=>p.preventDefault(),{passive:!1})}Le.obj&&Le.sc.remove(Le.obj);let i=As[n];if(!i)return;let s=i.clone(!0);s.visible=!0;let r=e||Vr(n);{let d=[];i.traverse(p=>{p.isMesh&&d.push(p)});let f=0;s.traverse(p=>{if(p.isMesh){let x=d[f++],S=x&&au.get(x)||p.material;p.material=r==="none"?S:sx(r)}})}s.position.set(0,0,0),s.rotation.set(0,0,0),s.updateMatrixWorld(!0);let a=new Nt().setFromObject(s),o=a.getCenter(new D),c=a.getSize(new D),l=new yt;s.position.sub(o),l.add(s);let u=Math.max(c.x,c.y,c.z,.2);Le.cam.position.set(0,u*.15,u*1.9),Le.cam.lookAt(0,0,0),Le.sc.add(l),Le.obj=l,Le.id=n}function Ow(n){if(kp!=="armory"||!Le.r||!Le.obj)return;let e=G("viewer"),t=e.clientWidth,i=e.clientHeight;!t||!i||((e.width!==Math.round(t*Le.r.getPixelRatio())||e.height!==Math.round(i*Le.r.getPixelRatio()))&&(Le.r.setSize(t,i,!1),Le.cam.aspect=t/i,Le.cam.updateProjectionMatrix()),Le.drag||(Le.rotY+=n*(.5+Le.vel),Le.vel*=Math.exp(-n*2)),Le.obj.rotation.set(Le.rotX,Le.rotY,0),Le.r.render(Le.sc,Le.cam))}function kw(){let n=Gr.filter(e=>er[e[0]]).length;G("achcount").textContent=n+" / "+Gr.length+" unlocked",G("achlist").innerHTML=Gr.map(([e,t,i])=>{let s=er[e];return`<div class="ach ${s?"got":""}"><div class="ico">${s?"\u{1F3C6}":"\u{1F512}"}</div><div><b>${t}</b><span>${i}</span>${s?`<em>Earned ${new Date(s).toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}</em>`:'<em class="no">Not earned yet</em>'}</div></div>`}).join("")}window.__viewer=Le;function tb(){Op();let n=G("overtitle");n&&(n.textContent="GAME OVER");let e=G("oversub");e&&e.classList.remove("hidden");let t=G("overboard");t&&t.classList.add("hidden");for(let i of Ht)re.remove(i.obj),i.shadow&&re.remove(i.shadow);Ht.length=0;for(let i of fi)re.remove(i.mesh);fi.length=0;for(let i of gi)zr(i);gi.length=0;for(let i of Ri)re.remove(i.mesh);Ri.length=0,vx(),Ss.visible=!1,Es.visible=!1,(b.phase==="play"||b.phase==="pause"||b.phase==="shop")&&localStorage.setItem("tamakiKills",+(localStorage.getItem("tamakiKills")||0)+b.kills),b.kills=0,mi=[],cr(!1),["over","paused","shop"].forEach(i=>G(i).classList.add("hidden")),Jr(!1),$s.visible=!1,oo.visible=!1,b.phase="ready",b.shield=0,b.shStep=-1,pi.visible=!1,K.position.set(0,0,0),K.rotation.y=0,Lc=0,Mu(b.char,!0),dt&&(dt.visible=!1),qa(!1),or("menu")}function $r(){let n=Xn;G("pmus").textContent="MUSIC: "+(n.musicOn?"ON":"OFF"),G("psfx").textContent="SFX: "+(n.sfxOn?"ON":"OFF"),G("tmus").textContent=n.musicOn?"ON":"OFF",G("tsfx").textContent=n.sfxOn?"ON":"OFF",G("volmusic").value=Math.round(n.music*100),G("volsfx").value=Math.round(n.sfx*100)}G("enterbtn").addEventListener("click",n=>{n.stopPropagation(),qs(),Rn(),or("menu")});G("title").addEventListener("click",()=>{qs(),Rn(),or("menu")});document.querySelectorAll("[data-go]").forEach(n=>n.addEventListener("click",()=>{qs(),Rn(),or(n.dataset.go)}));document.querySelectorAll("[data-mode]").forEach(n=>n.addEventListener("click",()=>{b.mode=n.dataset.mode,b.spectate=!1,eb()}));G("specstart").addEventListener("click",()=>{qs(),Rn(),b.mode="arena",b.spectate=!0,Wc()});G("specprev").addEventListener("pointerdown",n=>{n.preventDefault(),Gc(-1)});G("specnext").addEventListener("pointerdown",n=>{n.preventDefault(),Gc(1)});window.addEventListener("pointerdown",n=>{b.spectate&&b.phase==="play"&&(n.target&&n.target.closest&&n.target.closest("#pause, #specbar, #specprev, #specnext, .screen, .menuscreen")||(Nc={x:n.clientX,y:n.clientY,id:n.pointerId}))});window.addEventListener("pointerup",n=>{if(!Nc||n.pointerId!==Nc.id)return;let e=n.clientX-Nc.x;Nc=null,Math.abs(e)>50&&Gc(e<0?1:-1)});G("pname").addEventListener("input",()=>{Gt.name=G("pname").value.slice(0,16),Bc()});G("pname").addEventListener("change",()=>{Gt.name=Vx(G("pname").value),Bc(),G("pname").value=Gt.name,ao()});document.querySelectorAll("[data-back]").forEach(n=>n.addEventListener("click",()=>{Rn(),or(n.dataset.back)}));G("overmenu").addEventListener("click",tb);G("pmenu").addEventListener("click",tb);G("pmus").addEventListener("click",()=>{Xa("musicOn"),$r()});G("psfx").addEventListener("click",()=>{Xa("sfxOn"),$r()});G("tmus").addEventListener("click",()=>{Xa("musicOn"),$r()});G("tsfx").addEventListener("click",()=>{Xa("sfxOn"),$r(),Rn()});G("volmusic").addEventListener("input",n=>Jh("music",n.target.value/100));G("volsfx").addEventListener("input",n=>Jh("sfx",n.target.value/100));G("volsfx").addEventListener("change",()=>ja("pistol"));["startbtn","restart","prest"].forEach(n=>G(n).addEventListener("pointerdown",()=>qs()));(function(){let e=G("fx"),t=["\u{1F496}","\u2728","\u{1F49B}","\u{1F49A}","\u2665","\u2726","\u2605","\u{1F497}","\u2665","\u2726"],i=["#ff6fb5","#fff27a","#5dff9b","#ffffff"];for(let s=0;s<26;s++){let r=document.createElement("span");r.textContent=t[s%t.length],r.style.left=Math.random()*100+"%",r.style.fontSize=14+Math.random()*22+"px",r.style.color=i[s%i.length];let a=6+Math.random()*7;r.style.animationDuration=a+"s",r.style.animationDelay=-Math.random()*a+"s",e.appendChild(r)}})();Nf("audio/");$r();Jt.has("autostart")?or(null):or("title");var rt={open:!1,sel:-1,origin:null,pid:null,timer:null,down:null},Bw=[-90,0,90,180];function nb(){let n=G("wring");n.querySelectorAll(".wslot").forEach(i=>i.remove());let e=n.clientWidth*.36,t=n.clientWidth/2;for(let i=0;i<Rs;i++){let s=b.slots[i],r=document.createElement("div");r.className="wslot"+(s?"":" empty")+(s===b.equipped?" cur":"")+(i===rt.sel?" sel":""),r.dataset.slot=i;let a=Bw[i]*Math.PI/180;if(r.style.left=t+Math.cos(a)*e+"px",r.style.top=t+Math.sin(a)*e+"px",s){let o=b.ammo[s],c=o.reserve===1/0?"\u221E":o.reserve;r.innerHTML=(In[s]?`<img alt="" src="${In[s]}">`:"")+`<b>${Oe[s].name}</b><span>${o.mag} / ${c}</span>`}else r.innerHTML="<b>EMPTY</b><span>\u2014</span>";r.addEventListener("pointerup",o=>{b.slots[i]&&(o.stopPropagation(),rt.sel=i,cr(!0))}),n.appendChild(r)}G("wcenter").textContent=b.slots[rt.sel]?Oe[b.slots[rt.sel]].name:"WEAPONS"}function Bp(n){b.phase!=="play"||rt.open||(rt.open=!0,rt.origin=n,rt.sel=b.slots.indexOf(b.equipped),G("wheel").classList.remove("hidden"),nb())}function ib(n,e){if(!rt.open)return;let t=-1,i=document.elementFromPoint(n,e),s=i&&i.closest&&i.closest(".wslot");if(s)t=+s.dataset.slot;else{let r=rt.origin||{x:innerWidth/2,y:innerHeight/2},a=n-r.x,o=e-r.y;Math.hypot(a,o)>24&&(t=((Math.round(Math.atan2(o,a)*180/Math.PI/90)+1)%4+4)%4)}t>=0&&b.slots[t]&&t!==rt.sel&&(rt.sel=t,Rn(),nb())}function cr(n){if(!rt.open)return;rt.open=!1,G("wheel").classList.add("hidden");let e=b.slots[rt.sel];n&&e&&e!==b.equipped&&(sr(e),Ya(!1))}var Vc=G("swap");Vc.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation();try{Vc.setPointerCapture(n.pointerId)}catch{}rt.down={id:n.pointerId,x:n.clientX,y:n.clientY},clearTimeout(rt.timer),rt.timer=setTimeout(()=>{rt.down&&Bp({x:rt.down.x,y:rt.down.y})},300)});Vc.addEventListener("pointermove",n=>{rt.down&&n.pointerId===rt.down.id&&ib(n.clientX,n.clientY)});var sb=n=>{!rt.down||n.pointerId!==rt.down.id||(clearTimeout(rt.timer),rt.down=null,rt.open?cr(!0):n.type==="pointerup"&&Lp())};Vc.addEventListener("pointerup",sb);Vc.addEventListener("pointercancel",sb);window.addEventListener("mousemove",n=>{rt.open&&!rt.down&&ib(n.clientX,n.clientY)});G("wheel").addEventListener("pointerup",n=>{rt.open&&!rt.down&&n.pointerType==="mouse"&&cr(!0)});window.__wheel={open:n=>Bp(n||null),close:cr,state:rt};window.__audio=Bf;function zp(){let n=window.innerWidth,e=window.innerHeight;go.setSize(n,e,!1),di.aspect=n/e,di.fov=n>e?42:60,di.updateProjectionMatrix()}window.addEventListener("resize",zp);window.addEventListener("orientationchange",()=>setTimeout(zp,200));zp();var j0=performance.now();function rb(n){let e=Math.min(.05,(n-j0)/1e3);j0=n,rt.open&&b.phase==="play"&&(e*=.12),K&&ZT(e),kp==="armory"&&Ow(e),go.render(re,di),requestAnimationFrame(rb)}requestAnimationFrame(rb);XE().catch(n=>{console.error(n),G("loading").textContent="Failed to load: "+n.message})});export default zw();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
