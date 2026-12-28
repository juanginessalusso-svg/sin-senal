(()=>{var B0=Object.defineProperty;var Wd=(i,e)=>{for(var t in e)B0(i,t,{get:e[t],enumerable:!0})};var z0=window.fetch.bind(window),zr=3,Hc=i=>new Promise(e=>setTimeout(e,500*2**i));window.fetch=async(...i)=>{for(let e=0;;e++){try{let t=await z0(...i);if(t.status<500||e===zr)return t}catch(t){if(e===zr)throw t}await Hc(e)}};var Vf=0,Iu=1,Gf=2;var Na=1,vl=2,yr=3,li=0,nn=1,kt=2,Pi=0,br=1,Da=2,Lu=3,Nu=4,Hf=5;var Rs=100,Wf=101,qf=102,Xf=103,jf=104,Yf=200,$f=201,Kf=202,Zf=203,Du=204,Uu=205,Qf=206,Jf=207,ep=208,tp=209,np=210,ip=211,sp=212,rp=213,ap=214,Go=0,Ho=1,Wo=2,er=3,qo=4,Xo=5,jo=6,Yo=7,Fu=0,op=1,lp=2,Un=0,Ou=1,Bu=2,zu=3,ku=4,Vu=5,Gu=6,Hu=7,_u="attached",cp="detached",Wu=300,Ii=301,ji=302,Ua=303,Fa=304,Tn=1e3,In=1001,tr=1002,wt=1003,Mr=1004;var Oa=1005;var Bt=1006,_l=1007;var Fn=1008;var bn=1009,qu=1010,Xu=1011,Sr=1012,yl=1013,Zn=1014,cn=1015,Vt=1016,bl=1017,Ml=1018,Cs=1020,ju=35902,Yu=35899,$u=1021,Ku=1022,On=1023,ii=1026,ci=1027,Sl=1028,Tl=1029,Yi=1030,wl=1031;var Al=1033,Ba=33776,za=33777,ka=33778,Va=33779,El=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Nl=37496,Dl=37488,Ul=37489,Ga=37490,Fl=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Vl=37812,Gl=37813,Hl=37814,Wl=37815,ql=37816,Xl=37817,jl=37818,Yl=37819,$l=37820,Kl=37821,Zl=36492,Ql=36494,Jl=36495,ec=36283,tc=36284,Ha=36285,nc=36286,up=2200,hp=2201,dp=2202,ps=2300,ms=2301,ko=2302,yu=2303,hs=2400,ds=2401,ta=2402,ic=2500,fp=2501,Zu=0,Wa=1,Tr=2,pp=3200;var sc=0,mp=1,Li="",bt="srgb",fn="srgb-linear",na="linear",mt="srgb";var Vo=7680;var gp=519,xp=512,vp=513,_p=514,Qu=515,yp=516,bp=517,Ju=518,eh=519,th=35044;var nh="300 es",Ln=2e3,nr=2001;function k0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var V0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(V0.Float16Array=Float16Array);function G0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=ir("canvas");return i.style.display="block",i}var qd={},sr=null;function ia(...i){let e="THREE."+i.shift();sr?sr("log",e,...i):console.log(e,...i)}function Sp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Sp(i);let e="THREE."+i.shift();if(sr)sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Sp(i);let e="THREE."+i.shift();if(sr)sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nn(...i){let e=i.join(" ");e in qd||(qd[e]=!0,De(...i))}function Tp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wp={[Go]:Go,[Wo]:jo,[qo]:qo,[er]:Xo,[Ho]:Ho,[jo]:Wo,[Yo]:Yo,[Xo]:er},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,Zr=Math.PI/180,gs=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function H0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function W0(i,e,t){return i!==e?(t-i)/(e-i):0}function Qr(i,e,t){return(1-t)*i+t*e}function q0(i,e,t,n){return Qr(i,e,1-Math.exp(-t*n))}function X0(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function j0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K0(i,e){return i+Math.random()*(e-i)}function Z0(i){return i*(.5-Math.random())}function Q0(i){i!==void 0&&(Xd=i);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J0(i){return i*Zr}function eg(i){return i*gs}function tg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ig(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mn={DEG2RAD:Zr,RAD2DEG:gs,generateUUID:Qn,clamp:Ze,euclideanModulo:ih,mapLinear:H0,inverseLerp:W0,lerp:Qr,damp:q0,pingpong:X0,smoothstep:j0,smootherstep:Y0,randInt:$0,randFloat:K0,randFloatSpread:Z0,seededRandom:Q0,degToRad:J0,radToDeg:eg,isPowerOfTwo:tg,ceilPowerOfTwo:ng,floorPowerOfTwo:qa,setQuaternionFromProperEuler:ig,normalize:rh,denormalize:sh},hh=class hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var se=hh,It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var I=dh,Wc=new I,jd=new It,fh=class fh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],b=s[7],A=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+l*A,r[3]=a*g+o*y+l*S,r[6]=a*m+o*b+l*v,r[1]=c*x+u*_+h*A,r[4]=c*g+u*y+h*S,r[7]=c*m+u*b+h*v,r[2]=d*x+f*_+p*A,r[5]=d*g+f*y+p*S,r[8]=d*m+f*b+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fh.prototype.isMatrix3=!0;var je=fh,qc=new je,Yd=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Yd,fromXYZ:$d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var et=sg();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,$o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=ir("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var ag=0,jc=new I,zt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=Bt,a=Fn,o=On,l=bn,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Qn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Wu;zt.DEFAULT_ANISOTROPY=1;var ph=class ph{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,A=(m+1)/2,S=(u+d)/4,v=(h+x)/4,w=(p+g)/4;return y>b&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ph.prototype.isVector4=!0;var dt=ph,Ko=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xl=class xl{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,x,g)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,lg)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Oi.crossVectors(n,Mn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Oi.crossVectors(n,Mn)),Oi.normalize(),oo.crossVectors(Mn,Oi),s[0]=Oi.x,s[4]=oo.x,s[8]=Mn.x,s[1]=Oi.y,s[5]=oo.y,s[9]=Mn.y,s[2]=Oi.z,s[6]=oo.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],b=n[11],A=n[15],S=s[0],v=s[4],w=s[8],N=s[12],P=s[1],D=s[5],R=s[9],C=s[13],U=s[2],B=s[6],W=s[10],G=s[14],Q=s[3],X=s[7],Z=s[11],re=s[15];return r[0]=a*S+o*P+l*U+c*Q,r[4]=a*v+o*D+l*B+c*X,r[8]=a*w+o*R+l*W+c*Z,r[12]=a*N+o*C+l*G+c*re,r[1]=u*S+h*P+d*U+f*Q,r[5]=u*v+h*D+d*B+f*X,r[9]=u*w+h*R+d*W+f*Z,r[13]=u*N+h*C+d*G+f*re,r[2]=p*S+x*P+g*U+m*Q,r[6]=p*v+x*D+g*B+m*X,r[10]=p*w+x*R+g*W+m*Z,r[14]=p*N+x*C+g*G+m*re,r[3]=_*S+y*P+b*U+A*Q,r[7]=_*v+y*D+b*B+A*X,r[11]=_*w+y*R+b*W+A*Z,r[15]=_*N+y*C+b*G+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*f-c*d,y=o*f-c*h,b=o*d-l*h,A=a*f-c*u,S=a*d-l*u,v=a*h-o*u;return t*(x*_-g*y+m*b)-n*(p*_-g*A+m*S)+s*(p*y-x*A+m*v)-r*(p*b-x*S+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-n*a,y=t*l-s*a,b=t*c-r*a,A=n*l-s*o,S=n*c-r*o,v=s*c-r*l,w=u*x-h*p,N=u*g-d*p,P=u*m-f*p,D=h*g-d*x,R=h*m-f*x,C=d*m-f*g,U=_*C-y*R+b*D+A*P-S*N+v*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(o*C-l*R+c*D)*B,e[1]=(s*R-n*C-r*D)*B,e[2]=(x*v-g*S+m*A)*B,e[3]=(d*S-h*v-f*A)*B,e[4]=(l*P-a*C-c*N)*B,e[5]=(t*C-s*P+r*N)*B,e[6]=(g*b-p*v-m*y)*B,e[7]=(u*v-d*b+f*y)*B,e[8]=(a*R-o*P+c*w)*B,e[9]=(n*P-t*R-r*w)*B,e[10]=(p*S-x*b+m*_)*B,e[11]=(h*b-u*S-f*_)*B,e[12]=(o*N-a*D-l*w)*B,e[13]=(t*D-n*N+s*w)*B,e[14]=(x*y-p*A-g*_)*B,e[15]=(u*A-h*y+d*_)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,_=l*c,y=l*u,b=l*h,A=n.x,S=n.y,v=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+b)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+y)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,u=1/o,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ln)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xl.prototype.isMatrix4=!0;var Be=xl,ks=new I,Hn=new Be,og=new I(0,0,0),lg=new I(1,1,1),Oi=new I,oo=new I,Mn=new I,Kd=new Be,Zd=new It,wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,Qd=new I,Vs=new It,pi=new Be,lo=new I,kr=new I,ug=new I,hg=new It,Jd=new I(1,0,0),ef=new I(0,1,0),tf=new I(0,0,1),nf={type:"added"},dg={type:"removed"},Gs={type:"childadded",child:null},Yc={type:"childremoved",child:null},$c=!0,Kc=!0,Ot=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new wn,n=new It,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new je}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(kr,lo,this.up):pi.lookAt(lo,kr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(pi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=e}};Ot.DEFAULT_UP=new I(0,1,0);var en=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=ih(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zc(a,r,e+1/3),this.g=Zc(a,r,e),this.b=Zc(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=bt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return et.workingToColorSpace(ln.copy(this),e),Math.round(Ze(ln.r*255,0,255))*65536+Math.round(Ze(ln.g*255,0,255))*256+Math.round(Ze(ln.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=bt){et.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(as),Wn.s===0&&(Wn.h=as.h),as.s===0&&(as.h=Wn.h);let n=Qr(Wn.h,as.h,t),s=Qr(Wn.s,as.s,t),r=Qr(Wn.l,as.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ae;Ae.NAMES=Ap;var aa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new I,mi=new I,Qc=new I,gi=new I,Hs=new I,Ws=new I,sf=new I,Jc=new I,eu=new I,tu=new I,nu=new dt,iu=new dt,su=new dt,la=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),mi.subVectors(n,t),Qc.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(mi),l=qn.dot(Qc),c=mi.dot(mi),u=mi.dot(Qc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nu,r.x),a.addScaledVector(iu,r.y),a.addScaledVector(su,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),mi.subVectors(e,t),qn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ws.subVectors(r,n),Jc.subVectors(e,n);let l=Hs.dot(Jc),c=Ws.dot(Jc);if(l<=0&&c<=0)return t.copy(n);eu.subVectors(e,s);let u=Hs.dot(eu),h=Ws.dot(eu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Hs,a);tu.subVectors(e,r);let f=Hs.dot(tu),p=Ws.dot(tu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ws,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return sf.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(sf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(Hs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),uo.subVectors(this.max,Vr),qs.subVectors(e.a,Vr),Xs.subVectors(e.b,Vr),js.subVectors(e.c,Vr),!ru(pg,qs,Xs,js,uo)))return!1;Bi.subVectors(Xs,qs),zi.subVectors(js,Xs),os.subVectors(qs,js);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-os.z,os.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return ru(t,qs,Xs,js,uo)?(ho.crossVectors(Bi,zi),t=[ho.x,ho.y,ho.z],ru(t,qs,Xs,js,uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,co=new An,qs=new I,Xs=new I,js=new I,Bi=new I,zi=new I,os=new I,Vr=new I,uo=new I,ho=new I,ls=new I,pg=[1,0,0,0,1,0,0,0,1];function ru(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xt=new I,fo=new se,mg=0,gt=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rh(e,this.array)}};var or=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gg=new An,Gr=new I,au=new I,gn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(au)),this.expandByPoint(Gr.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xg=0,Pn=new Be,ou=new Ot,Ys=new I,Sn=new An,Hr=new An,ei=new I,po=new I,mo=new I,Mt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k0(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,Sn.min),mo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(Sn.min,Hr.min),mo.addVectors(Sn.max,Hr.max),Sn.expandByPoint(po),Sn.expandByPoint(mo)):(Sn.expandByPoint(Hr.min),Sn.expandByPoint(Hr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ei.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),ei.add(Ys)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new I,l[N]=new I;let u=new I,h=new I,d=new I,f=new se,p=new se,x=new se,g=new I,m=new I;function _(N,P,D){c[N]=c[P]=c[D]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),o[N].add(g),o[P].add(g),o[D].add(g),l[N].add(m),l[P].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,P=y.length;N<P;++N){let D=y[N],R=D.start,C=D.count;for(let U=R,B=Math.min(e.count,R+C);U<B;U+=3)_(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new I,A=new I,S=new I,v=new I;function w(N){S.fromBufferAttribute(s,N),v.copy(S);let P=o[N];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),A.crossVectors(v,P);let R=A.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,R)}for(let N=0,P=n.count;N<P;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new gt(d,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new I,ur=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rh(e,this.data.array)}},lu=new I,vg=new I,_g=new je,jn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lu.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_g.getNormalMatrix(e),s=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yg=0,xn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=br,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Uu,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new I,cu=new I,go=new I,xo=new I,xs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cu.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(cu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(go),o=xo.dot(this.direction),l=-xo.dot(go),c=xo.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cu).addScaledVector(go,d),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(u),v,w,N,P,D,R,C,U,B,W,G,Q;if(b>=A&&b>=S?(N=l,R=h,B=p,Q=m,l>=0?(v=c,w=u,P=d,D=f,C=x,U=g,W=_,G=y):(v=u,w=c,P=f,D=d,C=g,U=x,W=y,G=_)):A>=S?(N=c,R=d,B=x,Q=_,c>=0?(v=u,w=l,P=f,D=h,C=g,U=p,W=y,G=m):(v=l,w=u,P=h,D=f,C=p,U=g,W=m,G=y)):(N=u,R=f,B=g,Q=y,u>=0?(v=l,w=c,P=h,D=d,C=p,U=x,W=m,G=_):(v=c,w=l,P=d,D=h,C=x,U=p,W=_,G=m)),N===0)return null;let X=v/N,Z=w/N,re=1/N,Me=P-X*R,He=D-Z*R,j=C-X*B,ce=U-Z*B,Se=W-X*Q,Ie=G-Z*Q,oe=Se*ce-Ie*j,Oe=Me*Ie-He*Se,At=j*He-ce*Me;if(s){if(oe<0||Oe<0||At<0)return null}else if((oe<0||Oe<0||At<0)&&(oe>0||Oe>0||At>0))return null;let ze=oe+Oe+At;if(ze===0)return null;let Je=re*(oe*R+Oe*B+At*Q);return(ze>0?Je<0:Je>0)?null:this.at(Je/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},af=new Be,cs=new xs,vo=new gn,of=new I,_o=new I,yo=new I,bo=new I,lf=new I,cf=new I,uf=new I,Mo=new se,So=new se,To=new se,uu=new dt,wo=new dt,hf=new I,Ao=new I,Nt=class extends Ot{constructor(e=new Mt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(uu.fromBufferAttribute(a[c],t),o?wo.addScaledVector(uu,h):wo.addScaledVector(uu.sub(n),h))}n.add(wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(vo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(vo,of)===null||cs.origin.distanceToSquared(of)>(e.far-e.near)**2))&&(af.copy(r).invert(),cs.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,A=y;b<A;b+=3){let S=o.getX(b),v=o.getX(b+1),w=o.getX(b+2);s=Eo(this,m,e,n,c,u,h,S,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);s=Eo(this,a,e,n,c,u,h,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,A=y;b<A;b+=3){let S=b,v=b+1,w=b+2;s=Eo(this,m,e,n,c,u,h,S,v,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,b=g+2;s=Eo(this,a,e,n,c,u,h,_,y,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function bg(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===li,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:i}}function Eo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,_o),i.getVertexAttribute("position",l,yo),i.getVertexAttribute("position",c,bo);let u=bg(i,e,t,n,_o,yo,bo,hf);if(u){let h=new I;la.getBarycoord(hf,_o,yo,bo,h),s&&(i.getVertexAttribute("uv",o,Mo),i.getVertexAttribute("uv",l,So),i.getVertexAttribute("uv",c,To),u.uv=new se().addScaledVector(Mo,h.x).addScaledVector(So,h.y).addScaledVector(To,h.z)),r&&(i.getVertexAttribute("uv1",o,Mo),i.getVertexAttribute("uv1",l,So),i.getVertexAttribute("uv1",c,To),u.uv1=new se().addScaledVector(Mo,h.x).addScaledVector(So,h.y).addScaledVector(To,h.z)),a&&(i.getVertexAttribute("normal",o,lf),i.getVertexAttribute("normal",l,cf),i.getVertexAttribute("normal",c,uf),u.normal=new I().addScaledVector(lf,h.x).addScaledVector(cf,h.y).addScaledVector(uf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};la.getNormal(_o,yo,bo,d.normal),u.face=d,u.barycoord=h}return u}var Wr=new dt,df=new dt,ff=new dt,pf=new dt,qr=new dt,Ro=new I,hu=new gn,mf=new Be,du=new xs,vs=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(s),e.ray.intersectsSphere(hu)!==!1&&(mf.copy(s).invert(),du.copy(e.ray).applyMatrix4(mf),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,qr),n.x=qr.x,n.y=qr.y,n.z=qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;df.fromBufferAttribute(s.attributes.skinIndex,e),ff.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wr.copy(t),t.set(0,0,0,0)):(Wr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ff.getComponent(r);if(a!==0){let o=df.getComponent(r);pf.copy(Wr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pf,a)}}return t.isVector4&&(t.w=Wr.w),t.applyMatrix4(this.bindMatrixInverse)}},bi=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gi=class extends zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,u=wt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gf=new Be,Mg=new Be,_s=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Mg;gf.multiplyMatrices(o,t[r]),gf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gi(t,e,e,On,cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new bi),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Mi=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Be,xf=new Be,Co=[],vf=new An,Sg=new Be,Xr=new Nt,jr=new gn,ca=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),vf.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(vf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),jr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),xf.multiplyMatrices(n,$s),Xr.matrixWorld=xf,Xr.raycast(e,Co);for(let a=0,o=Co.length;a<o;a++){let l=Co[a];l.instanceId=r,l.object=this,t.push(l)}Co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gi(new Float32Array(s*this.count),s,this.count,Sl,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new gn,Tg=new se(.5,.5),Po=new I,Hi=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,m-p,A-_).normalize(),s[1].setComponents(c+a,f+u,m+p,A+_).normalize(),s[2].setComponents(c+o,f+h,m+x,A+y).normalize(),s[3].setComponents(c-o,f-h,m-x,A-y).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,f-d,m-g,A-b).normalize();else if(s[4].setComponents(c-l,f-d,m-g,A-b).normalize(),t===Ln)s[5].setComponents(c+l,f+d,m+g,A+b).normalize();else if(t===nr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=Tg.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Be,Qo=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wi=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jo=new I,el=new I,yf=new Be,Yr=new xs,Io=new gn,fu=new I,bf=new I,ys=class extends Ot{constructor(e=new Mt,t=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jo.distanceTo(el);e.setAttribute("lineDistance",new ht(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;yf.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(yf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),y=Lo(this,e,Yr,l,m,_,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=Lo(this,e,Yr,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Lo(this,e,Yr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Lo(this,e,Yr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jo.fromBufferAttribute(o,s),el.fromBufferAttribute(o,r),t.distanceSqToSegment(Jo,el,fu,bf)>n)return;fu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fu);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mf=new I,Sf=new I,bs=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mf.fromBufferAttribute(t,s),Sf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mf.distanceTo(Sf);e.setAttribute("lineDistance",new ht(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tf=new Be,bu=new xs,No=new gn,Do=new I,ha=class extends Ot{constructor(e=new Mt,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Tf.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Tf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Do.fromBufferAttribute(h,g),wf(Do,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Do.fromBufferAttribute(h,p),wf(Do,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wf(i,e,t,n,s,r,a){let o=bu.distanceSqToPoint(i);if(o<t){let l=new I;bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var da=class extends zt{constructor(e=[],t=Ii,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Dn=class extends zt{constructor(e,t,n=Zn,s,r,a,o=wt,l=wt,c,u=ii,h=1){if(u!==ii&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Dn{constructor(e,t=Zn,n=Ii,s,r,a=wt,o=wt,l,c=ii){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(h,2));function p(x,g,m,_,y,b,A,S,v,w,N){let P=b/v,D=A/w,R=b/2,C=A/2,U=S/2,B=v+1,W=w+1,G=0,Q=0,X=new I;for(let Z=0;Z<W;Z++){let re=Z*D-C;for(let Me=0;Me<B;Me++){let He=Me*P-R;X[x]=He*_,X[g]=re*y,X[m]=U,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(Me/v),h.push(1-Z/w),G+=1}}for(let Z=0;Z<w;Z++)for(let re=0;re<v;re++){let Me=d+re+B*Z,He=d+re+B*(Z+1),j=d+(re+1)+B*(Z+1),ce=d+(re+1)+B*Z;l.push(Me,He,ce),l.push(He,j,ce),Q+=6}o.addGroup(f,Q,N),f+=Q,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ms=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function _(){let b=new I,A=new I,S=0,v=(t-e)/n;for(let w=0;w<=r;w++){let N=[],P=w/r,D=P*(t-e)+e;for(let R=0;R<=s;R++){let C=R/s,U=C*l+o,B=Math.sin(U),W=Math.cos(U);A.x=D*B,A.y=-P*n+g,A.z=D*W,h.push(A.x,A.y,A.z),b.set(B,v,W).normalize(),d.push(b.x,b.y,b.z),f.push(C,1-P),N.push(p++)}x.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let P=x[N][w],D=x[N+1][w],R=x[N+1][w+1],C=x[N][w+1];(e>0||N!==0)&&(u.push(P,D,C),S+=3),(t>0||N!==r-1)&&(u.push(D,R,C),S+=3)}c.addGroup(m,S,0),m+=S}function y(b){let A=p,S=new se,v=new I,w=0,N=b===!0?e:t,P=b===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let R=0;R<=s;R++){let U=R/s*l+o,B=Math.cos(U),W=Math.sin(U);v.x=N*W,v.y=g*P,v.z=N*B,h.push(v.x,v.y,v.z),d.push(0,P,0),S.x=B*.5+.5,S.y=W*.5*P+.5,f.push(S.x,S.y),p++}for(let R=0;R<s;R++){let C=A+R,U=D+R;b===!0?u.push(U,U+1,C):u.push(U+1,U,C),w+=3}c.addGroup(m,w,b===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dr=class i extends Ms{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Be;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends fr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Af=new I,Ef=new I,pu=new ah,mu=new ah,gu=new ah,pr=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ef.subVectors(s[0],s[1]).add(s[0]),c=Ef);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Af.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Af),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),pu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),mu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),gu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),mu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),gu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function wg(i,e){let t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Eg(i,e){return i*i*e}function Jr(i,e,t,n){return wg(i,e)+Ag(i,t)+Eg(i,n)}function Rg(i,e){let t=1-i;return t*t*t*e}function Cg(i,e){let t=1-i;return 3*t*t*i*e}function Pg(i,e){return 3*(1-i)*i*i*e}function Ig(i,e){return i*i*i*e}function ea(i,e,t,n,s){return Rg(i,e)+Cg(i,t)+Pg(i,n)+Ig(i,s)}var ma=class extends En{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends En{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends En{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends En{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends En{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends En{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(e,s.x,r.x,a.x),Jr(e,s.y,r.y,a.y),Jr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Rf(o,l.x,c.x,u.x,h.x),Rf(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:pr,CubicBezierCurve:ma,CubicBezierCurve3:nl,EllipseCurve:fr,LineCurve:ga,LineCurve3:il,QuadraticBezierCurve:xa,QuadraticBezierCurve3:va,SplineCurve:_a}),rl=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ya=class extends rl{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xa(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ma(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new fr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends ya{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ya().fromJSON(s))}return this}};function Lg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ep(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Og(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ba(r,a,t,o,l,c,0),a}function Ep(i,e,t,n,s){let r;if(s===Yg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cf(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(Sa(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dg(i,n,s,r):Ng(i)){e.push(l.i,i.i,c.i),Sa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ug(Ss(i),e),ba(i,e,t,n,s,r,2)):a===2&&Fg(i,e,t,n,s,r):ba(Ss(i),e,t,n,s,r,1);break}}}function Ng(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&$r(s,o,r,l,a,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),x=Math.max(o,l,c),g=Math.max(u,h,d),m=Mu(f,p,e,t,n),_=Mu(x,g,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=m&&b&&b.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&$r(o,u,l,h,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&$r(o,u,l,h,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&$r(o,u,l,h,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&$r(o,u,l,h,c,d,b.x,b.y)&&Pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ug(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&Cp(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Fg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qg(a,o)){let l=Pp(a,o);a=Ss(a,a.next),l=Ss(l,l.next),ba(a,e,t,n,s,r,0),ba(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Og(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ep(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wg(c))}s.sort(Bg);for(let r=0;r<s.length;r++)t=zg(s[r],t);return t}function Bg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function zg(i,e){let t=kg(i,e);if(!t)return e;let n=Pp(t,i);return Ss(n,n.next),Ss(t,t.next)}function kg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Vg(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Vg(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function Gg(i,e,t,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hg(s)}function Hg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $r(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Rp(i,e,t,n,s,r,a,o)}function qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xg(i,e)&&(Ma(i,e)&&Ma(e,i)&&jg(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||mr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function Cp(i,e,t,n){let s=Fo(Pt(i,e,t)),r=Fo(Pt(i,e,n)),a=Fo(Pt(t,n,i)),o=Fo(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&Uo(i,t,e)||r===0&&Uo(i,n,e)||a===0&&Uo(t,i,n)||o===0&&Uo(t,e,n))}function Uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fo(i){return i>0?1:i<0?-1:0}function Xg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function jg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pp(i,e){let t=Su(i.i,i.x,i.y),n=Su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cf(i,e,t,n){let s=Su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tu=class{static triangulate(e,t,n=2){return Lg(e,t,n)}},fs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pf(e),If(n,e);let a=e.length;t.forEach(Pf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,If(n,t[l]);let o=Tu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function If(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xi=class i extends Mt{constructor(e=new Si([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$g,y,b=!1,A,S,v,w;if(m){y=m.getSpacedPoints(u),b=!0,d=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(u,ee),S=new I,v=new I,w=new I}d||(g=0,f=0,p=0,x=0);let N=o.extractPoints(c),P=N.shape,D=N.holes;!fs.isClockWise(P)&&(P=P.reverse());for(let ee=0,de=D.length;ee<de;ee++){let le=D[ee];fs.isClockWise(le)&&(D[ee]=le.reverse())}function C(ee){let le=10000000000000001e-36,Ee=ee[0];for(let xe=1;xe<=ee.length;xe++){let Ye=xe%ee.length,Ue=ee[Ye],nt=Ue.x-Ee.x,at=Ue.y-Ee.y,ft=nt*nt+at*at,O=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ee.x),Math.abs(Ee.y)),Wt=le*O*O;if(ft<=Wt){ee.splice(Ye,1),xe--;continue}Ee=Ue}}C(P),D.forEach(C);let U=D.length,B=P;for(let ee=0;ee<U;ee++){let de=D[ee];P=P.concat(de)}function W(ee,de,le){return de||Ve("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,le)}let G=P.length;function Q(ee,de,le){let Ee,xe,Ye,Ue=ee.x-de.x,nt=ee.y-de.y,at=le.x-ee.x,ft=le.y-ee.y,O=Ue*Ue+nt*nt,Wt=Ue*ft-nt*at;if(Math.abs(Wt)>Number.EPSILON){let it=Math.sqrt(O),_t=Math.sqrt(at*at+ft*ft),ue=de.x-nt/it,Ut=de.y+Ue/it,ke=le.x-ft/_t,Xe=le.y+at/_t,E=((ke-ue)*ft-(Xe-Ut)*at)/(Ue*ft-nt*at);Ee=ue+Ue*E-ee.x,xe=Ut+nt*E-ee.y;let M=Ee*Ee+xe*xe;if(M<=2)return new se(Ee,xe);Ye=Math.sqrt(M/2)}else{let it=!1;Ue>Number.EPSILON?at>Number.EPSILON&&(it=!0):Ue<-Number.EPSILON?at<-Number.EPSILON&&(it=!0):Math.sign(nt)===Math.sign(ft)&&(it=!0),it?(Ee=-nt,xe=Ue,Ye=Math.sqrt(O)):(Ee=Ue,xe=nt,Ye=Math.sqrt(O/2))}return new se(Ee/Ye,xe/Ye)}let X=[];for(let ee=0,de=B.length,le=de-1,Ee=ee+1;ee<de;ee++,le++,Ee++)le===de&&(le=0),Ee===de&&(Ee=0),X[ee]=Q(B[ee],B[le],B[Ee]);let Z=[],re,Me=X.concat();for(let ee=0,de=U;ee<de;ee++){let le=D[ee];re=[];for(let Ee=0,xe=le.length,Ye=xe-1,Ue=Ee+1;Ee<xe;Ee++,Ye++,Ue++)Ye===xe&&(Ye=0),Ue===xe&&(Ue=0),re[Ee]=Q(le[Ee],le[Ye],le[Ue]);Z.push(re),Me=Me.concat(re)}let He;if(g===0)He=fs.triangulateShape(B,D);else{let ee=[],de=[];for(let le=0;le<g;le++){let Ee=le/g,xe=f*Math.cos(Ee*Math.PI/2),Ye=p*Math.sin(Ee*Math.PI/2)+x;for(let Ue=0,nt=B.length;Ue<nt;Ue++){let at=W(B[Ue],X[Ue],Ye);Oe(at.x,at.y,-xe),Ee===0&&ee.push(at)}for(let Ue=0,nt=U;Ue<nt;Ue++){let at=D[Ue];re=Z[Ue];let ft=[];for(let O=0,Wt=at.length;O<Wt;O++){let it=W(at[O],re[O],Ye);Oe(it.x,it.y,-xe),Ee===0&&ft.push(it)}Ee===0&&de.push(ft)}}He=fs.triangulateShape(ee,de)}let j=He.length,ce=p+x;for(let ee=0;ee<G;ee++){let de=d?W(P[ee],Me[ee],ce):P[ee];b?(v.copy(A.normals[0]).multiplyScalar(de.x),S.copy(A.binormals[0]).multiplyScalar(de.y),w.copy(y[0]).add(v).add(S),Oe(w.x,w.y,w.z)):Oe(de.x,de.y,0)}for(let ee=1;ee<=u;ee++)for(let de=0;de<G;de++){let le=d?W(P[de],Me[de],ce):P[de];b?(v.copy(A.normals[ee]).multiplyScalar(le.x),S.copy(A.binormals[ee]).multiplyScalar(le.y),w.copy(y[ee]).add(v).add(S),Oe(w.x,w.y,w.z)):Oe(le.x,le.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){let de=ee/g,le=f*Math.cos(de*Math.PI/2),Ee=p*Math.sin(de*Math.PI/2)+x;for(let xe=0,Ye=B.length;xe<Ye;xe++){let Ue=W(B[xe],X[xe],Ee);Oe(Ue.x,Ue.y,h+le)}for(let xe=0,Ye=D.length;xe<Ye;xe++){let Ue=D[xe];re=Z[xe];for(let nt=0,at=Ue.length;nt<at;nt++){let ft=W(Ue[nt],re[nt],Ee);b?Oe(ft.x,ft.y+y[u-1].y,y[u-1].x+le):Oe(ft.x,ft.y,h+le)}}}Se(),Ie();function Se(){let ee=s.length/3;if(d){let de=0,le=G*de;for(let Ee=0;Ee<j;Ee++){let xe=He[Ee];At(xe[2]+le,xe[1]+le,xe[0]+le)}de=u+g*2,le=G*de;for(let Ee=0;Ee<j;Ee++){let xe=He[Ee];At(xe[0]+le,xe[1]+le,xe[2]+le)}}else{for(let de=0;de<j;de++){let le=He[de];At(le[2],le[1],le[0])}for(let de=0;de<j;de++){let le=He[de];At(le[0]+G*u,le[1]+G*u,le[2]+G*u)}}n.addGroup(ee,s.length/3-ee,0)}function Ie(){let ee=s.length/3,de=0;oe(B,de),de+=B.length;for(let le=0,Ee=D.length;le<Ee;le++){let xe=D[le];oe(xe,de),de+=xe.length}n.addGroup(ee,s.length/3-ee,1)}function oe(ee,de){let le=ee.length;for(;--le>=0;){let Ee=le,xe=le-1;xe<0&&(xe=ee.length-1);for(let Ye=0,Ue=u+g*2;Ye<Ue;Ye++){let nt=G*Ye,at=G*(Ye+1),ft=de+Ee+nt,O=de+xe+nt,Wt=de+xe+at,it=de+Ee+at;ze(ft,O,Wt,it)}}}function Oe(ee,de,le){l.push(ee),l.push(de),l.push(le)}function At(ee,de,le){Je(ee),Je(de),Je(le);let Ee=s.length/3,xe=_.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);ct(xe[0]),ct(xe[1]),ct(xe[2])}function ze(ee,de,le,Ee){Je(ee),Je(de),Je(Ee),Je(de),Je(le),Je(Ee);let xe=s.length/3,Ye=_.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);ct(Ye[0]),ct(Ye[1]),ct(Ye[3]),ct(Ye[1]),ct(Ye[2]),ct(Ye[3])}function Je(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function ct(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,e.options)}},$g={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,a),new se(o,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-h),new se(d,1-p),new se(x,1-m)]:[new se(o,1-l),new se(u,1-h),new se(f,1-p),new se(g,1-m)]}};function Kg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _n=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-a;for(let y=0;y<c;y++){let b=y*h-r;p.push(b,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,b=_+c*(m+1),A=_+1+c*(m+1),S=_+1+c*m;f.push(y,b,S),f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var si=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,b=a+y*o,A=e*Math.cos(b),S=Math.sqrt(e*e-A*A),v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let N=w/t,P=s+N*r;h.x=-S*Math.cos(P),h.y=A,h.z=S*Math.sin(P),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(N+v,1-y),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=u[m][_+1],b=u[m][_],A=u[m+1][_],S=u[m+1][_+1];(m!==0||a>0)&&f.push(y,b,S),(m!==n-1||l<Math.PI)&&f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class i extends Mt{constructor(e=new va(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new se,u=new I,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),m()}function g(y){u=e.getPointAt(y/t,u);let b=a.normals[y],A=a.binormals[y];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,w=Math.sin(v),N=-Math.cos(v);l.x=N*b.x+w*A.x,l.y=N*b.y+w*A.y,l.z=N*b.z+w*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let A=(s+1)*(y-1)+(b-1),S=(s+1)*y+(b-1),v=(s+1)*y+b,w=(s+1)*(y-1)+b;p.push(A,S,w),p.push(S,v,w)}}function _(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)c.x=y/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lf(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Is={clone:Ps,merge:un},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ol=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ex(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function tx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hs,endingEnd:hs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ds:r=e,o=2*t-n;break;case ta:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ds:a=e,l=2*n-t;break;case ta:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,b=f*g-f*x;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+_*a[c+A]+y*a[l+A]+b*a[h+A];return r}},wa=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ul=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,_=h[m],y=h[m+1],b=e*d+p*2,A=u[b],S=u[b+1],v=ix(n,t,_,A,s);r[p]=Ip(v,x,y,S,g)}return r}};function Ip(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ix(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ip(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vi(t,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vi(e.times,Array),values:Vi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:Vi(e.settings.inTangents,Array),outTangents:Vi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case yu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return yu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&G0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ms;var Ti=class extends yn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ps;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="color";var wi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var dl=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},$n=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends yn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=ps;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};ai.prototype.ValueTypeName="vector";var Ei=class{constructor(e="",t=-1,n=[],s=ic){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(rx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=ex(l);l=Nf(l,1,u),c=Nf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return ai;case"color":return Aa;case"quaternion":return $n;case"bool":case"boolean":return Ti;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sx(i.type);if(i.times===void 0){let n=[],s=[];tx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Kr(i.settings)&&(t.settings={inTangents:Vi(i.settings.inTangents,Float32Array),outTangents:Vi(i.settings.outTangents,Float32Array)}),t}var ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ff(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ff(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ff(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new fl,oi=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var _i={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},gr=class extends oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:s});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=_i[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:y,value:b})=>{if(y)m.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,v=u.length;S<v;S++){let w=u[S];w.onProgress&&w.onProgress(A)}m.enqueue(b),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new wu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ni.add(`file:${e}`,c);let u=_i[e];delete _i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=_i[e];if(u===void 0)throw this.manager.itemError(e),c;delete _i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ks=new WeakMap,xr=class extends oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ks.get(a);h===void 0&&(h=[],Ks.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ir("img");function l(){u(),t&&t(this);let h=Ks.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ks.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ni.remove(`image:${e}`);let d=Ks.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ts=class extends oi{constructor(e){super(e)}load(e,t,n,s){let r=new zt,a=new xr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ws=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends ws{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new Be,Of=new I,Bf=new I,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new I,Bo=new It,ti=new I,Ra=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oo,Bo,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new I,zf=new se,kf=new se,$t=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,zf,kf),t.subVectors(kf,zf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Au=class extends vr{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},As=class extends ws{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eu=class extends vr{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends ws{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ri=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends vr{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vu=new WeakMap,Ca=class extends oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{vu.has(a)===!0?(s&&s(vu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),vu.set(l,c),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=-90,Qs=1,_r=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Zs,Qs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Zs,Qs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Zs,Qs,e,t);a.layers=this.layers,this.add(a);let o=new $t(Zs,Qs,e,t);o.layers=this.layers,this.add(o);let l=new $t(Zs,Qs,e,t);l.layers=this.layers,this.add(l);let c=new $t(Zs,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Pa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ax.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ax(){this._document.hidden===!1&&this.reset()}var ml=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){It.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;It.multiplyQuaternionsFlat(e,a,e,t,e,n),It.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},lh="\\[\\]\\.:\\/",ox=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",lx="[^"+lh.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",ch),ux=/(WCOD+)?/.source.replace("WCOD",lx),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),fx=new RegExp("^"+cx+ux+hx+dx+"$"),px=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],Cu=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=fx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(t.objectIndex)||zo.includes(s)||zo.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Cu;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:hs,endingEnd:hs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=hp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case fp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case ic:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===dp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===up){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=ds,s.endingEnd=ds):(e?s.endingStart=this.zeroSlopeAtStart?ds:hs:s.endingStart=ta,t?s.endingEnd=this.zeroSlopeAtEnd?ds:hs:s.endingEnd=ta),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},mx=new Float32Array(1),Ia=class extends Yn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c.get(l);u===void 0&&(u=new Map,c.set(l,u));for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new ml(vt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new wa(new Float32Array(2),new Float32Array(2),1,mx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ei.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ic),l!==void 0){let h=l.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new gl(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ei.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var La=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,De("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var mh=class mh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};mh.prototype.isMatrix2=!0;var Pu=mh;function uh(i,e,t,n){let s=gx(n);switch(t){case $u:return i*e;case Sl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case Ku:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case El:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Dl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Ga:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Ql:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gx(i){switch(i){case bn:case qu:return{byteLength:1,components:1};case Sr:case Xu:case Vt:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case Zn:case yl:case cn:return{byteLength:4,components:1};case ju:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function em(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vx(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uv=`#ifdef USE_ANISOTROPY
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
#endif`,hv=`ToonMaterial material;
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform float backgroundBlurriness;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,k_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,q_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:bx,alphamap_pars_fragment:Mx,alphatest_fragment:Sx,alphatest_pars_fragment:Tx,aomap_fragment:wx,aomap_pars_fragment:Ax,batching_pars_vertex:Ex,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Px,bsdfs:Ix,iridescence_fragment:Lx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:zx,color_pars_vertex:kx,color_vertex:Vx,common:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:qx,emissivemap_fragment:Xx,emissivemap_pars_fragment:jx,colorspace_fragment:Yx,colorspace_pars_fragment:$x,envmap_fragment:Kx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Qx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:uv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:hv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:vv,lights_fragment_end:_v,lightprobes_pars_fragment:yv,logdepthbuf_fragment:bv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:Tv,map_fragment:wv,map_pars_fragment:Av,map_particle_fragment:Ev,map_particle_pars_fragment:Rv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Uv,normal_fragment_begin:Fv,normal_fragment_maps:Ov,normal_pars_fragment:Bv,normal_pars_vertex:zv,normal_vertex:kv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:qv,opaque_fragment:Xv,packing:jv,premultiplied_alpha_fragment:Yv,project_vertex:$v,dithering_fragment:Kv,dithering_pars_fragment:Zv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:t_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:a_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:u_,tonemapping_pars_fragment:h_,transmission_fragment:d_,transmission_pars_fragment:f_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:x_,background_vert:v_,background_frag:__,backgroundCube_vert:y_,backgroundCube_frag:b_,cube_vert:M_,cube_frag:S_,depth_vert:T_,depth_frag:w_,distance_vert:A_,distance_frag:E_,equirect_vert:R_,equirect_frag:C_,linedashed_vert:P_,linedashed_frag:I_,meshbasic_vert:L_,meshbasic_frag:N_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:z_,meshphong_vert:k_,meshphong_frag:V_,meshphysical_vert:G_,meshphysical_frag:H_,meshtoon_vert:W_,meshtoon_frag:q_,points_vert:X_,points_frag:j_,shadow_vert:Y_,shadow_frag:$_,sprite_vert:K_,sprite_frag:Z_},Ya=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Bt),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},lc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Nt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ii||e.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(i,e,t){return new Ya(i,{minFilter:Fn,generateMipmaps:e,type:Vt,colorSpace:fn,depthBuffer:t})}function Er(i,e,t){return new Ct({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:nn,blending:Pi,depthTest:!1,depthWrite:!1})}function Np(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dp(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q_=256,Up=256,J_=512,vh=class{constructor(e){this._cubeMapGenerator=new lc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qa(6/r),16),Q_),o=Math.min(2*a,Up),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cc(a,!1,!1),n.texture.minFilter=Bt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ey());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ii||e.mapping===ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qa(s),Up),J_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ey(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},hi={basic:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:un([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:un([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:un([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:un([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:un([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:un([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:un([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:un([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:un([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:un([be.common,be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:un([be.lights,be.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};hi.physical={uniforms:un([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ac={r:0,b:0,g:0},ty=new Be,tm=new je;tm.set(-1,0,0,0,1,0,0,0,1);function ny(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Ii||v===ji||v===Ua||v===Fa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));let w=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==w){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new vh(i)),v.renderTarget=p.fromTexture(S,w,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function m(A){let S=!1,v=x(A);v===null?y(a,o):v&&v.isColor&&(y(v,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new Nt(new vn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Ps(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tm),c.material.toneMapped=et.getTransfer(v.colorSpace)!==mt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Nt(new _n(2,2),new Ct({name:"BackgroundMaterial",uniforms:Ps(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=et.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,S){A.getRGB(ac,oh(i)),t.buffers.color.setClear(ac.r,ac.g,ac.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:m,addToRenderList:_,dispose:b}}function iy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,R,C,U,B){let W=!1,G=h(D,U,C,R);r!==G&&(r=G,c(r.object)),W=f(D,U,C,B),W&&p(D,U,C,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(D,R,C,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,R,C,U){let B=U.wireframe===!0,W=n[R.id];W===void 0&&(W={},n[R.id]=W);let G=D.isInstancedMesh===!0?D.id:0,Q=W[G];Q===void 0&&(Q={},W[G]=Q);let X=Q[C.id];X===void 0&&(X={},Q[C.id]=X);let Z=X[B];return Z===void 0&&(Z=d(l()),X[B]=Z),Z}function d(D){let R=[],C=[],U=[];for(let B=0;B<t;B++)R[B]=0,C[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:U,object:D,attributes:{},index:null}}function f(D,R,C,U){let B=r.attributes,W=R.attributes,G=0,Q=C.getAttributes();for(let X in Q)if(Q[X].location>=0){let re=B[X],Me=W[X];if(Me===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),re===void 0||re.attribute!==Me||Me&&re.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function p(D,R,C,U){let B={},W=R.attributes,G=0,Q=C.getAttributes();for(let X in Q)if(Q[X].location>=0){let re=W[X];re===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(re=D.instanceColor));let Me={};Me.attribute=re,re&&re.data&&(Me.data=re.data),B[X]=Me,G++}r.attributes=B,r.attributesNum=G,r.index=U}function x(){let D=r.newAttributes;for(let R=0,C=D.length;R<C;R++)D[R]=0}function g(D){m(D,0)}function m(D,R){let C=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;C[D]=1,U[D]===0&&(i.enableVertexAttribArray(D),U[D]=1),B[D]!==R&&(i.vertexAttribDivisor(D,R),B[D]=R)}function _(){let D=r.newAttributes,R=r.enabledAttributes;for(let C=0,U=R.length;C<U;C++)R[C]!==D[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function y(D,R,C,U,B,W,G){G===!0?i.vertexAttribIPointer(D,R,C,B,W):i.vertexAttribPointer(D,R,C,U,B,W)}function b(D,R,C,U){x();let B=U.attributes,W=C.getAttributes(),G=R.defaultAttributeValues;for(let Q in W){let X=W[Q];if(X.location>=0){let Z=B[Q];if(Z===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let re=Z.normalized,Me=Z.itemSize,He=e.get(Z);if(He===void 0)continue;let j=He.buffer,ce=He.type,Se=He.bytesPerElement,Ie=ce===i.INT||ce===i.UNSIGNED_INT||Z.gpuType===yl;if(Z.isInterleavedBufferAttribute){let oe=Z.data,Oe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,At=Z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let ze=0;ze<X.locationSize;ze++)m(X.location+ze,oe.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<X.locationSize;ze++)g(X.location+ze);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ze=0;ze<X.locationSize;ze++)y(X.location+ze,Me/X.locationSize,ce,re,Oe*Se,(At+Me/X.locationSize*ze)*Se,Ie)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)m(X.location+oe,Z.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<X.locationSize;oe++)g(X.location+oe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let oe=0;oe<X.locationSize;oe++)y(X.location+oe,Me/X.locationSize,ce,re,Me*Se,Me/X.locationSize*oe*Se,Ie)}}else if(G!==void 0){let re=G[Q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(X.location,re);break;case 3:i.vertexAttrib3fv(X.location,re);break;case 4:i.vertexAttrib4fv(X.location,re);break;default:i.vertexAttrib1fv(X.location,re)}}}}_()}function A(){N();for(let D in n){let R=n[D];for(let C in R){let U=R[C];for(let B in U){let W=U[B];for(let G in W)u(W[G].object),delete W[G];delete U[B]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let R=n[D.id];for(let C in R){let U=R[C];for(let B in U){let W=U[B];for(let G in W)u(W[G].object),delete W[G];delete U[B]}}delete n[D.id]}function v(D){for(let R in n){let C=n[R];for(let U in C){let B=C[U];if(B[D.id]===void 0)continue;let W=B[D.id];for(let G in W)u(W[G].object),delete W[G];delete B[D.id]}}}function w(D){for(let R in n){let C=n[R],U=D.isInstancedMesh===!0?D.id:0,B=C[U];if(B!==void 0){for(let W in B){let G=B[W];for(let Q in G)u(G[Q].object),delete G[Q];delete B[W]}delete C[U],Object.keys(C).length===0&&delete n[R]}}}function N(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function sy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ry(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&v!==cn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(De("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:b,maxSamples:A,samples:S}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,y=_*4,b=m.clippingState||null;l.value=b,b=u(p,d,y,f);for(let A=0;A!==y;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=f;y!==x;++y,b+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Fp=256,oy=3,ly=20,nm=256,im=16,cy=3,uy=new I,hy=new Ae,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=uy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(hy));let g=new _r(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,qa(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===ji?this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cc(e,!1,!1),n=Math.log2(e)-oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dy(),this._integrationMaterial=fy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/im);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=py());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function dy(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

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
	`)}function fy(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`)}function py(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ly}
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
	`)}function my(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ua||f===Fa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ya(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ua||f===Fa,x=f===Ii||f===ji;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ar(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Ar(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===Ua?d.mapping=Ii:f===Fa&&(d.mapping=ji),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function gy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function xy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,y=g.count>=65535?lr:or,b=new y(Math.ceil(_/3)*6,1),A=b.array;if(x!==null){let v=x.array;m=x.version;for(let w=0,N=0;w<_;w+=3){let P=v[w+0],D=v[w+1],R=v[w+2];A[N++]=P,A[N++]=D,A[N++]=D,A[N++]=R,A[N++]=R,A[N++]=P}}else{m=g.version;for(let v=0,w=0;v<_;v+=3){let N=v+0,P=v+1,D=v+2;A[w++]=N,A[w++]=P,A[w++]=P,A[w++]=D,A[w++]=D,A[w++]=N}}b.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function vy(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yy(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let b=o.attributes.position.count*y,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*A*4*h),v=new sa(S,b,A,h);v.type=cn,v.needsUpdate=!0;let w=y*4;for(let P=0;P<h;P++){let D=g[P],R=m[P],C=_[P],U=b*A*4*P;for(let B=0;B<D.count;B++){let W=B*w;f===!0&&(s.fromBufferAttribute(D,B),S[U+W+0]=s.x,S[U+W+1]=s.y,S[U+W+2]=s.z,S[U+W+3]=0),p===!0&&(s.fromBufferAttribute(R,B),S[U+W+4]=s.x,S[U+W+5]=s.y,S[U+W+6]=s.z,S[U+W+7]=0),x===!0&&(s.fromBufferAttribute(C,B),S[U+W+8]=s.x,S[U+W+9]=s.y,S[U+W+10]=s.z,S[U+W+11]=C.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new se(b,A)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function by(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var My={[Ou]:"LINEAR_TONE_MAPPING",[Bu]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Hu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function Sy(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Mt;u.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ht([0,2,0,0,2,0],2));let h=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Nt(u,h),f=new Ri(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,y=[],b=!1,A=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let w=0;w<y.length;w++){let N=y[w];N.setSize&&N.setSize(S,v)}},this.setEffects=function(S){y=S,b=y.length>0&&y[0].isRenderPass===!0;let v=a.width,w=a.height;y.length>0&&o===null&&(o=new Lt(v,w,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(v,w,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&y.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Dn(v,w),r===!0&&(c.format=ci,c.type=Cs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<y.length;P++){let D=y[P];D.setSize&&D.setSize(v,w),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,v){if(g||S.toneMapping===Un&&y.length===0)return!1;if(_=v,v!==null){let w=v.width,N=v.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,g=!0;let v=performance.now(),w=(v-A)/1e3;A=v;let N=a,P=o;for(let D=0;D<y.length;D++){let R=y[D];R.enabled!==!1&&(R.render(S,P,N,w),R.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},et.getTransfer(p)===mt&&(h.defines.SRGB_TRANSFER="");let D=My[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var sm=new zt,rm=new Dn(1,1),am=new fa(1),om=new sa,lm=new Zo,cm=new da,Op=[],Bp=[],zp=new Float32Array(16),kp=new Float32Array(9),Vp=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Bp[e];t===void 0&&(t=new Int32Array(e),Bp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;Vp.set(n),i.uniformMatrix2fv(this.addr,!1,Vp),Qt(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;kp.set(n),i.uniformMatrix3fv(this.addr,!1,kp),Qt(t,n)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Zt(t,n))return;zp.set(n),i.uniformMatrix4fv(this.addr,!1,zp),Qt(t,n)}}function Iy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function dc(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dc(rm):r=sm,t.setTexture2D(e||r,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lm,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dc(am):r=cm,t.setTextureCube(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||om,s)}function Hy(i){switch(i){case 5126:return Ty;case 35664:return wy;case 35665:return Ay;case 35666:return Ey;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Ny;case 35669:case 35673:return Dy;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(i,e){i.uniform1fv(this.addr,e)}function qy(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function jy(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $y(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ky(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zy(i,e){i.uniform1iv(this.addr,e)}function Qy(i,e){i.uniform2iv(this.addr,e)}function Jy(i,e){i.uniform3iv(this.addr,e)}function eb(i,e){i.uniform4iv(this.addr,e)}function tb(i,e){i.uniform1uiv(this.addr,e)}function nb(i,e){i.uniform2uiv(this.addr,e)}function ib(i,e){i.uniform3uiv(this.addr,e)}function sb(i,e){i.uniform4uiv(this.addr,e)}function rb(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dc(rm):a=sm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ab(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lm,r[a])}function ob(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dc(am):a=cm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lb(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||om,r[a])}function cb(i){switch(i){case 5126:return Wy;case 35664:return qy;case 35665:return Xy;case 35666:return jy;case 35674:return Yy;case 35675:return $y;case 35676:return Ky;case 5124:case 35670:return Zy;case 35667:case 35671:return Qy;case 35668:case 35672:return Jy;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hy(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cb(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Gp(i,e){i.seq.push(e),i.map[e.id]=e}function ub(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gp(t,c===void 0?new _h(o,i,e):new yh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new bh(o),Gp(t,h)),t=h}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ub(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hb=37297,db=0;function fb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wp=new je;function pb(i){et._getMatrix(Wp,et.workingColorSpace,i);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fb(i.getShaderSource(e),o)}else return r}function mb(i,e){let t=pb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[Ou]:"Linear",[Bu]:"Reinhard",[zu]:"Cineon",[ku]:"ACESFilmic",[Gu]:"AgX",[Hu]:"Neutral",[Vu]:"Custom"};function xb(i,e){let t=gb[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new I;function vb(){et.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function yb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ja(i){return i!==""}function Xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(Mb,Sb)}function Sb(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(Tb,wb)}function wb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ab={[Na]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Eb(i){return Ab[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rb={[ji]:"ENVMAP_MODE_REFRACTION"};function Cb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pb={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[lp]:"ENVMAP_BLENDING_ADD"};function Ib(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[i.combine]||"ENVMAP_BLENDING_NONE"}function Lb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Eb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cb(t),h=Ib(t),d=_b(t),f=yb(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(x=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Un?xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),vb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),a=Mh(a),a=Xp(a,t),a=jp(a,t),o=Mh(o),o=Xp(o,t),o=jp(o,t),a=Yp(a),o=Yp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,y=m+g+o,b=Hp(s,s.VERTEX_SHADER,_),A=Hp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,b),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(A)||"",U=D.trim(),B=R.trim(),W=C.trim(),G=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,A);else{let X=qp(s,b,"vertex"),Z=qp(s,A,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+X+`
`+Z)}else U!==""?De("WebGLProgram: Program Info Log:",U):(B===""||W==="")&&(Q=!1);Q&&(P.diagnostics={runnable:G,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(b),s.deleteShader(A),v=new wr(s,p),w=bb(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,hb)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var Nb=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Db(i){return i===Yi||i===Ga||i===Ha}function Ub(i,e,t,n,s,r){let a=new ra,o=new Sh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,N,P,D,R){let C=P.fog,U=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||B,W),Q=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&De("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=Z!==void 0?Z.length:0,Me=0;U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3);let He,j,ce,Se;if(Q){let ye=hi[Q];He=ye.vertexShader,j=ye.fragmentShader}else{He=v.vertexShader,j=v.fragmentShader;let ye=o.getVertexShaderStage(v),Ke=o.getFragmentShaderStage(v);o.update(v,ye,Ke),ce=ye.id,Se=Ke.id}let Ie=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Oe=D.isInstancedMesh===!0,At=D.isBatchedMesh===!0,ze=!!v.map,Je=!!v.matcap,ct=!!G,ee=ct&&G.isPMREMTexture===!0,de=!!v.aoMap,le=!!v.lightMap,Ee=!!v.bumpMap&&v.wireframe===!1,xe=!!v.normalMap,Ye=!!v.displacementMap,Ue=!!v.emissiveMap,nt=!!v.metalnessMap,at=!!v.roughnessMap,ft=v.anisotropy>0,O=v.clearcoat>0,Wt=v.diffuseRoughness>0,it=v.dispersion>0,_t=v.retroreflectivity>0,ue=v.iridescence>0,Ut=v.sheen>0,ke=v.transmission>0,Xe=ft&&!!v.anisotropyMap,E=O&&!!v.clearcoatMap,M=O&&!!v.clearcoatNormalMap,k=O&&!!v.clearcoatRoughnessMap,te=Wt&&!!v.diffuseRoughnessMap,J=ue&&!!v.iridescenceMap,he=ue&&!!v.iridescenceThicknessMap,pe=Ut&&!!v.sheenColorMap,$=Ut&&!!v.sheenRoughnessMap,K=!!v.specularMap,fe=!!v.specularColorMap,Re=!!v.specularIntensityMap,L=ke&&!!v.transmissionMap,Y=ke&&!!v.thicknessMap,ne=!!v.gradientMap,ae=!!v.alphaMap,ve=v.alphaTest>0,_e=!!v.alphaHash,Ge=!!v.extensions,ie=Un;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ie=i.toneMapping);let $e=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ne={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:He,fragmentShader:j,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:At,batchingColor:At&&D._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&D.instanceColor!==null,instancingMorph:Oe&&D.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:Je,envMap:ct,envMapMode:ct&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?$e.length-1:null,envMapSize:ee?$e[0].width:null,aoMap:de,lightMap:le,bumpMap:Ee,normalMap:xe,displacementMap:Ye,emissiveMap:Ue,normalMapObjectSpace:xe&&v.normalMapType===mp,normalMapTangentSpace:xe&&v.normalMapType===sc,packedNormalMap:xe&&v.normalMapType===sc&&Db(v.normalMap.format),metalnessMap:nt,roughnessMap:at,anisotropy:ft,anisotropyMap:Xe,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Wt,diffuseRoughnessMap:te,dispersion:it,retroreflection:_t,iridescence:ue,iridescenceMap:J,iridescenceThicknessMap:he,sheen:Ut,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:K,specularColorMap:fe,specularIntensityMap:Re,transmission:ke,transmissionMap:L,thicknessMap:Y,gradientMap:ne,opaque:v.transparent===!1&&v.blending===br&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:ve,alphaHash:_e,combine:v.combine,mapUv:ze&&f(v.map.channel),aoMapUv:de&&f(v.aoMap.channel),lightMapUv:le&&f(v.lightMap.channel),bumpMapUv:Ee&&f(v.bumpMap.channel),normalMapUv:xe&&f(v.normalMap.channel),displacementMapUv:Ye&&f(v.displacementMap.channel),emissiveMapUv:Ue&&f(v.emissiveMap.channel),metalnessMapUv:nt&&f(v.metalnessMap.channel),roughnessMapUv:at&&f(v.roughnessMap.channel),anisotropyMapUv:Xe&&f(v.anisotropyMap.channel),clearcoatMapUv:E&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:fe&&f(v.specularColorMap.channel),specularIntensityMapUv:Re&&f(v.specularIntensityMap.channel),transmissionMapUv:L&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:ae&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||ft),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(ze||ae),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Me,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kt,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ge&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&v.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)w.push(N),w.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(w,v),m(w,v)),w.push(v.customProgramCacheKey),w.join()}function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function m(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let w=d[v.type],N;if(w){let P=hi[w];N=Is.clone(P.uniforms)}else N=v.uniforms;return N}function y(v,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new Lb(i,w,v,s),c.push(N),u.set(w,N)),N}function b(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function Fb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function l(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(d,f,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,x,g,m){let _=o(d,f,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||Ob),n.length>1&&n.sort(f||Kp),s.length>1&&s.sort(f||Kp)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Bb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zp,i.set(n,[a])):s>=r.length?(a=new Zp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ae};break;case"SpotLight":t={position:new I,direction:new I,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vb=0;function Gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hb(i){let e=new zb,t=kb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Be,a=new Be;function o(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,y=0,b=0,A=0,S=0,v=0,w=0,N=0;c.sort(Gb);for(let D=0,R=c.length;D<R;D++){let C=c[D],U=C.color,B=C.intensity,W=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Yi?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(C.isSunLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Z=t.get(C);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=G;let re=X.getViewportCount();for(let Me=0;Me<re;Me++)n.sunShadowMatrix[x+Me]=X.getMatrix(Me),n.sunShadowCascade[x+Me]=X._cascadeData[Me];x+=re,p++}n.sun[f]=Q,f++}else if(C.isDirectionalLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,Z=t.get(C);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=C.shadow.matrix,A++}n.directional[g]=Q,g++}else if(C.isSpotLight){let Q=e.get(C);Q.position.setFromMatrixPosition(C.matrixWorld),Q.color.copy(U).multiplyScalar(B),Q.distance=W,Q.coneCos=Math.cos(C.angle),Q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Q.decay=C.decay,n.spot[_]=Q;let X=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[_]=X.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=G,v++}_++}else if(C.isRectAreaLight){let Q=e.get(C);Q.color.copy(U).multiplyScalar(B),Q.halfWidth.set(C.width*.5,0,0),Q.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=Q,y++}else if(C.isPointLight){let Q=e.get(C);if(Q.color.copy(C.color).multiplyScalar(C.intensity),Q.distance=C.distance,Q.decay=C.decay,C.castShadow){let X=C.shadow,Z=t.get(C);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=Q,m++}else if(C.isHemisphereLight){let Q=e.get(C);Q.skyColor.copy(C.color).multiplyScalar(B),Q.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[b]=Q,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=w,n.version=Vb++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let b=c[_];if(b.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),h++}else if(b.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(b.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Qp(i){let e=new Hb(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qp(i),e.set(s,[o])):r>=a.length?(o=new Qp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`,jb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Yb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Jp=new Be,Xa=new I,xh=new I;function $b(i,e,t){let n=new Hi,s=new se,r=new se,a=new dt,o=new ol,l=new ll,c={},u=t.maxTextureSize,h={[li]:nn,[nn]:li,[kt]:kt},d=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:qb,fragmentShader:Xb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let m=this.type;this.render=function(S,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===vl&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Pi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=S.length;U<B;U++){let W=S[U],G=W.shadow;if(G===void 0){De("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||C===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===yr){if(W.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Lt(s.x,s.y,{format:Yi,type:Vt,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Dn(s.x,s.y,cn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=ii,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt}else W.isPointLight?(G.map=new Ya(s.x),G.map.depthTexture=new fa(s.x,Zn)):(G.map=new Lt(s.x,s.y),G.map.depthTexture=new Dn(s.x,s.y,Zn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=ii,this.type===Na?(G.map.depthTexture.compareFunction=X?Ju:Qu,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wt,G.map.depthTexture.magFilter=wt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,w);let re=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Me=0;Me<Z;Me++){let He=G.getCamera(Me);if(W.isPointLight){let j=G.camera,ce=G.matrix,Se=W.distance||j.far;Se!==j.far&&(j.far=Se,j.updateProjectionMatrix()),Xa.setFromMatrixPosition(W.matrixWorld),j.position.copy(Xa),xh.copy(j.position),xh.add(jb[Me]),j.up.copy(Yb[Me]),j.lookAt(xh),j.updateMatrixWorld(),ce.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Jp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jp,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(Me);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(a)}n=G.getFrustum(Me),b(v,w,He,W,re,this.type)}G.isPointLightShadow!==!0&&this.type===yr&&_(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,P,D)};function _(S,v){let w=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Lt(s.x,s.y,{format:Yi,type:Vt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,w,f,x,null)}function y(S,v,w,N){let P=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=P.uuid,C=v.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let B=U[C];B===void 0&&(B=P.clone(),U[C]=B,v.addEventListener("dispose",A)),P=B}if(P.visible=v.visible,P.wireframe=v.wireframe,N===yr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=w}return P}function b(S,v,w,N,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let W=U.groups;for(let G=0,Q=W.length;G<Q;G++){let X=W[G],Z=B[X.materialIndex];if(Z&&Z.visible){let re=y(S,Z,N,D);S.onBeforeShadow(i,S,v,w,U,re,X),i.renderBufferDirect(w,null,U,re,S,X),S.onAfterShadow(i,S,v,w,U,re,X)}}}else if(B.visible){let W=y(S,B,N,D);S.onBeforeShadow(i,S,v,w,U,W,null),i.renderBufferDirect(w,null,U,W,S,null),S.onAfterShadow(i,S,v,w,U,W,null)}}let C=S.children;for(let U=0,B=C.length;U<B;U++)b(C[U],v,w,N,P,D)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let N=c[w],P=S.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Kb(i,e){function t(){let L=!1,Y=new dt,ne=null,ae=new dt(0,0,0,0);return{setMask:function(ve){ne!==ve&&!L&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){L=ve},setClear:function(ve,_e,Ge,ie,$e){$e===!0&&(ve*=ie,_e*=ie,Ge*=ie),Y.set(ve,_e,Ge,ie),ae.equals(Y)===!1&&(i.clearColor(ve,_e,Ge,ie),ae.copy(Y))},reset:function(){L=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,ne=null,ae=null,ve=null;return{setReversed:function(_e){if(Y!==_e){let Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=_e;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(_e){_e?oe(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(_e){ne!==_e&&!L&&(i.depthMask(_e),ne=_e)},setFunc:function(_e){if(Y&&(_e=wp[_e]),ae!==_e){switch(_e){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=_e}},setLocked:function(_e){L=_e},setClear:function(_e){ve!==_e&&(ve=_e,Y&&(_e=1-_e),i.clearDepth(_e))},reset:function(){L=!1,ne=null,ae=null,ve=null,Y=!1}}}function s(){let L=!1,Y=null,ne=null,ae=null,ve=null,_e=null,Ge=null,ie=null,$e=null;return{setTest:function(Ne){L||(Ne?oe(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ne){Y!==Ne&&!L&&(i.stencilMask(Ne),Y=Ne)},setFunc:function(Ne,ye,Ke){(ne!==Ne||ae!==ye||ve!==Ke)&&(i.stencilFunc(Ne,ye,Ke),ne=Ne,ae=ye,ve=Ke)},setOp:function(Ne,ye,Ke){(_e!==Ne||Ge!==ye||ie!==Ke)&&(i.stencilOp(Ne,ye,Ke),_e=Ne,Ge=ye,ie=Ke)},setLocked:function(Ne){L=Ne},setClear:function(Ne){$e!==Ne&&(i.clearStencil(Ne),$e=Ne)},reset:function(){L=!1,Y=null,ne=null,ae=null,ve=null,_e=null,Ge=null,ie=null,$e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,b=null,A=null,S=null,v=null,w=new Ae(0,0,0),N=0,P=!1,D=null,R=null,C=null,U=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Q>=2);let Z=null,re={},Me=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),j=new dt().fromArray(Me),ce=new dt().fromArray(He);function Se(L,Y,ne,ae){let ve=new Uint8Array(4),_e=i.createTexture();i.bindTexture(L,_e),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ne;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Y+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return _e}let Ie={};Ie[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(er),xe(!1),Ye(Iu),oe(i.CULL_FACE),le(Pi);function oe(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Oe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function At(L,Y){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[L]===Y?!1:(i.bindFramebuffer(L,Y),d[L]=Y,!0)}function ze(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Je(L,Y){let ne=p,ae=!1;if(L){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));let ve=L.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ge=ve.length;_e<Ge;_e++)ne[_e]=i.COLOR_ATTACHMENT0+_e;ne.length=ve.length,ae=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ne)}function ct(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let ee={[Rs]:i.FUNC_ADD,[Wf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};ee[Xf]=i.MIN,ee[jf]=i.MAX;let de={[Yf]:i.ZERO,[$f]:i.ONE,[Kf]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Zf]:i.ONE_MINUS_SRC_COLOR,[Uu]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Jf]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[ap]:i.ONE_MINUS_CONSTANT_ALPHA};function le(L,Y,ne,ae,ve,_e,Ge,ie,$e,Ne){if(L===Pi){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),L!==Hf){if(L!==m||Ne!==P){if((_!==Rs||A!==Rs)&&(i.blendEquation(i.FUNC_ADD),_=Rs,A=Rs),Ne)switch(L){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}y=null,b=null,S=null,v=null,w.set(0,0,0),N=0,m=L,P=Ne}return}ve=ve||Y,_e=_e||ne,Ge=Ge||ae,(Y!==_||ve!==A)&&(i.blendEquationSeparate(ee[Y],ee[ve]),_=Y,A=ve),(ne!==y||ae!==b||_e!==S||Ge!==v)&&(i.blendFuncSeparate(de[ne],de[ae],de[_e],de[Ge]),y=ne,b=ae,S=_e,v=Ge),(ie.equals(w)===!1||$e!==N)&&(i.blendColor(ie.r,ie.g,ie.b,$e),w.copy(ie),N=$e),m=L,P=!1}function Ee(L,Y){L.side===kt?Oe(i.CULL_FACE):oe(i.CULL_FACE);let ne=L.side===nn;Y&&(ne=!ne),xe(ne),L.blending===br&&L.transparent===!1?le(Pi):le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function Ye(L){L!==Vf?(oe(i.CULL_FACE),L!==R&&(L===Iu?i.cullFace(i.BACK):L===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),R=L}function Ue(L){L!==C&&(G&&i.lineWidth(L),C=L)}function nt(L,Y,ne){L?(oe(i.POLYGON_OFFSET_FILL),(U!==Y||B!==ne)&&(U=Y,B=ne,a.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):Oe(i.POLYGON_OFFSET_FILL)}function at(L){L?oe(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function ft(L){L===void 0&&(L=i.TEXTURE0+W-1),Z!==L&&(i.activeTexture(L),Z=L)}function O(L,Y,ne){ne===void 0&&(Z===null?ne=i.TEXTURE0+W-1:ne=Z);let ae=re[ne];ae===void 0&&(ae={type:void 0,texture:void 0},re[ne]=ae),(ae.type!==L||ae.texture!==Y)&&(Z!==ne&&(i.activeTexture(ne),Z=ne),i.bindTexture(L,Y||Ie[L]),ae.type=L,ae.texture=Y)}function Wt(){let L=re[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ue(){try{i.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function E(){try{i.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function J(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function he(L,Y){h[L]!==Y&&(i.pixelStorei(L,Y),h[L]=Y)}function pe(L){j.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function $(L){ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function K(L,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let ae=ne.get(L);ae===void 0&&(ae=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,ae,ae),ne.set(L,ae))}function fe(L,Y,ne){let ve=c.get(Y).get(L);l[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,re={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,b=null,A=null,S=null,v=null,w=new Ae(0,0,0),N=0,P=!1,D=null,R=null,C=null,U=null,B=null,j.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Oe,bindFramebuffer:At,getBoundFramebuffer:ze,drawBuffers:Je,useProgram:ct,setBlending:le,setMaterial:Ee,setFlipSided:xe,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:nt,setScissorTest:at,activeTexture:ft,bindTexture:O,unbindTexture:Wt,compressedTexImage2D:it,compressedTexImage3D:_t,texImage2D:k,texImage3D:te,pixelStorei:he,getParameter:J,updateUBOMapping:K,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:M,texSubImage2D:ue,texSubImage3D:Ut,compressedTexSubImage2D:ke,compressedTexSubImage3D:Xe,scissor:pe,viewport:$,reset:Re}}function Zb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return g?new OffscreenCanvas(E,M):ir("canvas")}function _(E,M,k){let te=1,J=Xe(E);if((J.width>k||J.height>k)&&(te=k/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(te*J.width),pe=Math.floor(te*J.height);d===void 0&&(d=m(he,pe));let $=M?m(he,pe):d;return $.width=he,$.height=pe,$.getContext("2d").drawImage(E,0,0,he,pe),De("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+he+"x"+pe+")."),$}else return"data"in E&&De("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function y(E){return E.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,M,k,te,J,he=!1){if(E!==null){if(i[E]!==void 0)return i[E];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;te&&(pe=e.get("EXT_texture_norm16"),pe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8),k===i.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),k===i.SHORT&&pe&&($=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),M===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8),k===i.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),k===i.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),k===i.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){let K=he?na:et.getTransfer(J);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=K===mt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),k===i.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(E,M){let k;return E?M===null||M===Zn||M===Cs?k=i.DEPTH24_STENCIL8:M===cn?k=i.DEPTH32F_STENCIL8:M===Sr&&(k=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===Cs?k=i.DEPTH_COMPONENT24:M===cn?k=i.DEPTH_COMPONENT32F:M===Sr&&(k=i.DEPTH_COMPONENT16),k}function w(E,M){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==wt&&E.minFilter!==Bt?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function N(E){let M=new WeakRef(E);n.get(E).__ref=M,p.add(M),x.register(E,M,M)}function P(E){let M=n.get(E).__ref;M!==void 0&&(p.delete(M),x.unregister(M))}function D(E){C(E.target)}function R(E){U(E.target)}function C(E){E.removeEventListener("dispose",D),P(E),W(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function U(E){E.removeEventListener("dispose",R),P(E),Q(E)}function B(){for(let E of p){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?U(M):C(M))}p.clear(),h.clear()}function W(E){let M=n.get(E);if(M.__webglInit===void 0)return;let k=E.source,te=f.get(k);if(te){let J=te[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(E),Object.keys(te).length===0&&f.delete(k)}n.remove(E)}function G(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let k=E.source,te=f.get(k);delete te[M.__cacheKey],a.memory.textures--}function Q(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&C(k),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let he=0;he<M.__webglFramebuffer[J].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[J][he]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=E.textures;for(let J=0,he=te.length;J<he;J++){let pe=n.get(te[J]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(te[J])}n.remove(E)}let X=0;function Z(){X=0}function re(){return X}function Me(E){X=E}function He(){let E=X;return E>=s.maxTextures&&De("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function j(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function ce(E,M){let k=n.get(E);if(E.isVideoTexture&&Ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let te=E.image;if(te===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{le(k,E,M);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Se(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){le(k,E,M);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Ie(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){le(k,E,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function oe(E,M){let k=n.get(E);if(E.version>0&&k.__version!==E.version){Ee(k,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Oe={[Tn]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[tr]:i.MIRRORED_REPEAT},At={[wt]:i.NEAREST,[Mr]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},ze={[xp]:i.NEVER,[eh]:i.ALWAYS,[vp]:i.LESS,[Qu]:i.LEQUAL,[_p]:i.EQUAL,[Ju]:i.GEQUAL,[yp]:i.GREATER,[bp]:i.NOTEQUAL};function Je(E,M){let k=M.magFilter,te=M.minFilter;if(M.type===cn&&M.format!==ii&&M.format!==ci&&e.has("OES_texture_float_linear")===!1&&((k!==wt||te!==wt&&te!==Mr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=wt,te=te!==wt&&te!==Bt&&M.mipmaps.length>0?Mr:wt),i.texParameteri(E,i.TEXTURE_WRAP_S,Oe[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Oe[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Oe[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,At[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,At[te]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==Oa&&M.minFilter!==Fn||M.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",D),N(M));let te=M.source,J=f.get(te);J===void 0&&(J={},f.set(te,J));let he=j(M);if(he!==E.__cacheKey){J[he]===void 0&&(J[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[he].usedTimes++;let pe=J[E.__cacheKey];pe!==void 0&&(J[E.__cacheKey].usedTimes--,pe.usedTimes===0&&G(M)),E.__cacheKey=he,E.__webglTexture=J[he].texture}return k}function ee(E,M,k){return Math.floor(Math.floor(E/k)/M)}function de(E,M,k,te){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,te,M.data);else{he.sort((Re,L)=>Re.start-L.start);let pe=0;for(let Re=1;Re<he.length;Re++){let L=he[pe],Y=he[Re],ne=L.start+L.count,ae=ee(Y.start,M.width,4),ve=ee(L.start,M.width,4);Y.start<=ne+1&&ae===ve&&ee(Y.start+Y.count-1,M.width,4)===ae?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++pe,he[pe]=Y)}he.length=pe+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Re=0,L=he.length;Re<L;Re++){let Y=he[Re],ne=Math.floor(Y.start/4),ae=Math.ceil(Y.count/4),ve=ne%M.width,_e=Math.floor(ne/M.width),Ge=ae,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ve,_e,Ge,ie,k,te,M.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function le(E,M,k){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);let J=ct(E,M),he=M.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+k);let pe=n.get(he);if(he.version!==pe.__version||J===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=et.getPrimaries(et.workingColorSpace),$e=M.colorSpace===Li?null:et.getPrimaries(M.colorSpace),Ne=M.colorSpace===Li||ie===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=_(M.image,!1,s.maxTextureSize);K=ke(M,K);let fe=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),L=S(M.internalFormat,fe,Re,M.normalized,M.colorSpace,M.isVideoTexture);Je(te,M);let Y,ne=M.mipmaps,ae=M.isVideoTexture!==!0,ve=pe.__version===void 0||J===!0,_e=he.dataReady,Ge=w(M,K);if(M.isDepthTexture)L=v(M.format===ci,M.type),ve&&(ae?t.texStorage2D(i.TEXTURE_2D,1,L,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,fe,Re,null));else if(M.isDataTexture)if(ne.length>0){ae&&ve&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)Y=ne[ie],ae?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Re,Y.data):t.texImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,fe,Re,Y.data);M.generateMipmaps=!1}else ae?(ve&&t.texStorage2D(i.TEXTURE_2D,Ge,L,K.width,K.height),_e&&de(M,K,fe,Re)):t.texImage2D(i.TEXTURE_2D,0,L,K.width,K.height,0,fe,Re,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,ne[0].width,ne[0].height,K.depth);for(let ie=0,$e=ne.length;ie<$e;ie++)if(Y=ne[ie],M.format!==On)if(fe!==null)if(ae){if(_e)if(M.layerUpdates.size>0){let Ne=uh(Y.width,Y.height,M.format,M.type);for(let ye of M.layerUpdates){let Ke=Y.data.subarray(ye*Ne/Y.data.BYTES_PER_ELEMENT,(ye+1)*Ne/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ye,Y.width,Y.height,1,fe,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,fe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,L,Y.width,Y.height,K.depth,0,Y.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,K.depth,fe,Re,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,L,Y.width,Y.height,K.depth,0,fe,Re,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&ve&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)Y=ne[ie],M.format!==On?fe!==null?ae?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,Y.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,fe,Re,Y.data):t.texImage2D(i.TEXTURE_2D,ie,L,Y.width,Y.height,0,fe,Re,Y.data)}else if(M.isDataArrayTexture)if(ae){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,K.width,K.height,K.depth),_e)if(M.layerUpdates.size>0){let ie=uh(K.width,K.height,M.format,M.type);for(let $e of M.layerUpdates){let Ne=K.data.subarray($e*ie/K.data.BYTES_PER_ELEMENT,($e+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,K.width,K.height,1,fe,Re,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,Re,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,fe,Re,K.data);else if(M.isData3DTexture)ae?(ve&&t.texStorage3D(i.TEXTURE_3D,Ge,L,K.width,K.height,K.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,Re,K.data)):t.texImage3D(i.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,fe,Re,K.data);else if(M.isFramebufferTexture){if(ve)if(ae)t.texStorage2D(i.TEXTURE_2D,Ge,L,K.width,K.height);else{let ie=K.width,$e=K.height;for(let Ne=0;Ne<Ge;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,L,ie,$e,0,fe,Re,null),ie>>=1,$e>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),h.add(M),ie.onpaint=Ke=>{let qt=Ke.changedElements;for(let Vn of h)qt.includes(Vn.image)&&(Vn.needsUpdate=!0)},ie.requestPaint();return}let $e;try{$e=ie.getElementImageDefaultSize(K)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ie.requestPaint();return}let Ne=Math.ceil($e.width),ye=Math.ceil($e.height);if(Ne===0||ye===0)return;(ve||E.__width!==Ne||E.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ne,E.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ne,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&ve){let ie=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ge,L,ie.width,ie.height)}for(let ie=0,$e=ne.length;ie<$e;ie++)Y=ne[ie],ae?_e&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe,Re,Y):t.texImage2D(i.TEXTURE_2D,ie,L,fe,Re,Y);M.generateMipmaps=!1}else if(ae){if(ve){let ie=Xe(K);t.texStorage2D(i.TEXTURE_2D,Ge,L,ie.width,ie.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Re,K)}else t.texImage2D(i.TEXTURE_2D,0,L,fe,Re,K);y(M)&&M.mipmapsAutoUpdate===!0&&b(te),pe.__version=he.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Ee(E,M,k){if(M.image.length!==6)return;let te=ct(E,M),J=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let he=n.get(J);if(J.version!==he.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let pe=et.getPrimaries(et.workingColorSpace),$=M.colorSpace===Li?null:et.getPrimaries(M.colorSpace),K=M.colorSpace===Li||pe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Re=M.image[0]&&M.image[0].isDataTexture,L=[];for(let ye=0;ye<6;ye++)!fe&&!Re?L[ye]=_(M.image[ye],!0,s.maxCubemapSize):L[ye]=Re?M.image[ye].image:M.image[ye],L[ye]=ke(M,L[ye]);let Y=L[0],ne=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),ve=S(M.internalFormat,ne,ae,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,Ge=he.__version===void 0||te===!0,ie=J.dataReady,$e=w(M,Y);Je(i.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(ve=v(M.format===ci,M.type),Ge)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,Y.width,Y.height,0,ne,ae,null)}else if(fe){_e&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ve,Y.width,Y.height);for(let ye=0;ye<6;ye++){Ne=L[ye].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){let qt=Ne[Ke];M.format!==On?ne!==null?_e?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,qt.width,qt.height,ne,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,ve,qt.width,qt.height,0,qt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,qt.width,qt.height,ne,ae,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,ve,qt.width,qt.height,0,ne,ae,qt.data)}}}else{if(Ne=M.mipmaps,_e&&Ge){Ne.length>0&&$e++;let ye=Xe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Re){_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,L[ye].width,L[ye].height,ne,ae,L[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,L[ye].width,L[ye].height,0,ne,ae,L[ye].data);for(let Ke=0;Ke<Ne.length;Ke++){let Vn=Ne[Ke].image[ye].image;_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,Vn.width,Vn.height,ne,ae,Vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,ve,Vn.width,Vn.height,0,ne,ae,Vn.data)}}else{_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,ae,L[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,ne,ae,L[ye]);for(let Ke=0;Ke<Ne.length;Ke++){let qt=Ne[Ke];_e?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,ne,ae,qt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,ve,ne,ae,qt.image[ye])}}}y(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),he.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function xe(E,M,k,te,J,he){let pe=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=S(k.internalFormat,pe,$,k.normalized,k.colorSpace),fe=n.get(M),Re=n.get(k);if(Re.__renderTarget=M,!fe.__hasExternalTextures){let L=Math.max(1,M.width>>he),Y=Math.max(1,M.height>>he);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,he,K,L,Y,M.depth,0,pe,$,null):t.texImage2D(J,he,K,L,Y,0,pe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,J,Re.__webglTexture,0,_t(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,J,Re.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(E,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let te=M.depthTexture,J=te&&te.isDepthTexture?te.type:null,he=v(M.stencilBuffer,J),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(M),he,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,E)}else{let te=M.textures;for(let J=0;J<te.length;J++){let he=te[J],pe=r.convert(he.format,he.colorSpace),$=r.convert(he.type),K=S(he.internalFormat,pe,$,he.normalized,he.colorSpace);ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(M),K,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(E,M,k){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(M.depthTexture);J.__renderTarget=M;let he=te?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),te?oe(M.depthTexture,0):ce(M.depthTexture,0);let pe=J.__webglTexture,$=_t(M),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,fe=M.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ii)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,pe,0);else if(M.depthTexture.format===ci)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(E){let M=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=te}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Ue(M.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?Ue(M.__webglFramebuffer[0],E,0):Ue(M.__webglFramebuffer,E,0);else if(k){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),Ye(M.__webglDepthbuffer[te],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,he)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ye(M.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,M,k){let te=n.get(E);M!==void 0&&xe(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&nt(E)}function ft(E){let M=E.texture,k=n.get(E),te=n.get(M);E.addEventListener("dispose",R),N(E);let J=E.textures,he=E.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),he){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[$][K]=i.createFramebuffer()}else k.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[$]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(pe)for(let $=0,K=J.length;$<K;$++){let fe=n.get(J[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ue(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let K=J[$];k.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let fe=r.convert(K.format,K.colorSpace),Re=r.convert(K.type),L=S(K.internalFormat,fe,Re,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Y=_t(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,k.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Je(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)xe(k.__webglFramebuffer[$][K],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else xe(k.__webglFramebuffer[$],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,K=J.length;$<K;$++){let fe=J[$],Re=n.get(fe),L=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Re.__webglTexture),Je(L,fe),xe(k.__webglFramebuffer,E,fe,i.COLOR_ATTACHMENT0+$,L,0),y(fe)&&b(L)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),Je($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)xe(k.__webglFramebuffer[K],E,M,i.COLOR_ATTACHMENT0,$,K);else xe(k.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,$,0);y(M)?b($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&nt(E)}function O(E){let M=E.textures;for(let k=0,te=M.length;k<te;k++){let J=M[k];if(y(J)&&J.mipmapsAutoUpdate===!0){let he=A(E),pe=n.get(J).__webglTexture;t.bindTexture(he,pe),b(he),t.unbindTexture()}}}let Wt=[];function it(E){if(E.samples>0){if(ue(E)===!1){let M=E.textures,k=E.width,te=E.height,J=i.COLOR_BUFFER_BIT,he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(E),$=M.length>1;if($)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Re=n.get(M[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,J,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Wt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Re=n.get(M[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function _t(E){return Math.min(s.maxSamples,E.samples)}function ue(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ut(E){let M=a.render.frame;u.get(E)!==M&&(u.set(E,M),E.update())}function ke(E,M){let k=E.colorSpace,te=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==fn&&k!==Li&&(et.getTransfer(k)===mt?(te!==On||J!==bn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",k)),M}function Xe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=Z,this.getTextureUnits=re,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=oe,this.rebindTextures=at,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ue,this.dispose=B}function Qb(i,e){function t(n,s=Li){let r,a=et.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Xu)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Ku)return i.RGB;if(n===On)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ba||n===za||n===ka||n===Va)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Ga||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===$l||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Ql||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Ha||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:Jb,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new wh,m={},_=t.getContextAttributes(),y=null,b=null,A=[],S=[],v=new se,w=null,N=null,P=new $t;P.viewport=new dt;let D=new $t;D.viewport=new dt;let R=[P,D],C=new pl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=A[j];return ce===void 0&&(ce=new ar,A[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=A[j];return ce===void 0&&(ce=new ar,A[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=A[j];return ce===void 0&&(ce=new ar,A[j]=ce),ce.getHandSpace()};function W(j){let ce=S.indexOf(j.inputSource);if(ce===-1)return;let Se=A[ce];Se!==void 0&&(Se.update(j.inputSource,j.frame,c||a),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<A.length;j++){let ce=S[j];ce!==null&&(S[j]=null,A[j].disconnect(ce))}U=null,B=null,g.reset();for(let j in m)delete m[j];if(e.setRenderTarget(y),f=null,d=null,h=null,s=null,b=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),N!==null){let j=N.camera;j.fov=N.fov,j.zoom=N.zoom,j.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?ci:ii,Ie=_.stencil?Cs:Zn);let Oe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Lt(d.textureWidth,d.textureHeight,{format:On,type:bn,depthTexture:new Dn(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Lt(f.framebufferWidth,f.framebufferHeight,{format:On,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(j){for(let ce=0;ce<j.removed.length;ce++){let Se=j.removed[ce],Ie=S.indexOf(Se);Ie>=0&&(S[Ie]=null,A[Ie].disconnect(Se))}for(let ce=0;ce<j.added.length;ce++){let Se=j.added[ce],Ie=S.indexOf(Se);if(Ie===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=S.length){S.push(Se),Ie=Oe;break}else if(S[Oe]===null){S[Oe]=Se,Ie=Oe;break}if(Ie===-1)break}let oe=A[Ie];oe&&oe.connect(Se)}}function X(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ce=j.near,Se=j.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),C.near=D.near=P.near=ce,C.far=D.far=P.far=Se,(U!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,B=C.far),C.layers.mask=j.layers.mask|6,P.layers.mask=C.layers.mask&-5,D.layers.mask=C.layers.mask&-3;let Ie=j.parent,oe=C.cameras;X(C,Ie);for(let Oe=0;Oe<oe.length;Oe++)X(oe[Oe],Ie);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&j.isPerspectiveCamera&&(N={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,C,Ie)};function Z(j,ce,Se){Se===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(j){return m[j]};let re=null;function Me(j,ce){if(u=ce.getViewerPose(c||a),p=ce,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ie=!1;Se.length!==C.cameras.length&&(C.cameras.length=0,Ie=!0);for(let ze=0;ze<Se.length;ze++){let Je=Se[ze],ct=null;if(f!==null)ct=f.getViewport(Je);else{let de=h.getViewSubImage(d,Je);ct=de.viewport,ze===0&&(e.setRenderTargetTextures(b,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(b))}let ee=R[ze];ee===void 0&&(ee=new $t,ee.layers.enable(ze),ee.viewport=new dt,R[ze]=ee),ee.matrix.fromArray(Je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ct.x,ct.y,ct.width,ct.height),ze===0&&(C.matrix.copy(ee.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ie===!0&&C.cameras.push(ee)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ze=h.getDepthInformation(Se[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Se.length;ze++){let Je=Se[ze].camera;if(Je){let ct=m[Je];ct||(ct=new pa,m[Je]=ct);let ee=h.getCameraImage(Je);ct.sourceTexture=ee}}}}for(let Se=0;Se<A.length;Se++){let Ie=S[Se],oe=A[Se];Ie!==null&&oe!==void 0&&oe.update(Ie,ce,c||a)}re&&re(j,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let He=new em;He.setAnimationLoop(Me),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}},t1=new Be,um=new je;um.set(-1,0,0,0,1,0,0,0,1);function n1(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,oh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,b=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(um),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i1(i,e,t,n){let s={},r={};function a(_,y){let b=y.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,y){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),b=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=b.length;S<v;S++){let w=b[S];if(Array.isArray(w))for(let N=0,P=w.length;N<P;N++)u(w[N],S,N,A);else u(w,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,b,A){if(d(_,y,b,A)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let N=0;N<v.length;N++){let P=v[N],D=x(P,!0);h(P,_.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,y,b){typeof _=="number"||typeof _=="boolean"?y[b]=_:_.isMatrix3?(y[b]=_.elements[0],y[b+1]=_.elements[1],y[b+2]=_.elements[2],y[b+3]=0,y[b+4]=_.elements[3],y[b+5]=_.elements[4],y[b+6]=_.elements[5],y[b+7]=0,y[b+8]=_.elements[6],y[b+9]=_.elements[7],y[b+10]=_.elements[8],y[b+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-b),b):_.toArray(y,b)}function d(_,y,b,A){let S=_.value,v=y+"_"+b;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);let w=A[v],N=!1;for(let P=0;P<S.length;P++)f(S[P],w,P)===!0&&(N=!0);return N}return f(S,A,v)}function f(_,y,b){if(y[b]===void 0)return typeof _=="number"||typeof _=="boolean"?y[b]=_:ArrayBuffer.isView(_)?y[b]=_.slice():y[b]=_.clone(),!0;{let A=y[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return y[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let y=_.uniforms,b=0,A=16;for(let v=0,w=y.length;v<w;v++){let N=Array.isArray(y[v])?y[v]:[y[v]];for(let P=0,D=N.length;P<D;P++){let R=N[P],C=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(y[v])||Array.isArray(R.value),B=b;for(let G=0,Q=C.length;G<Q;G++){let X=C[G],Z=x(X,U),re=b%A,Me=re%Z.boundary,He=re+Me;b+=Me,He!==0&&A-He<Z.storage&&(b+=A-He),G===0&&(B=b),b+=Z.storage}let W=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new W((b-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}let S=b%A;return S>0&&(b+=A-S),_.__size=b,_.__cache={},this}function x(_,y){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):De("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function r1(){return ui===null&&(ui=new Gi(s1,16,16,Yi,Vt),ui.name="DFG_LUT",ui.minFilter=Bt,ui.magFilter=Bt,ui.wrapS=In,ui.wrapT=In,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var uc=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Al,wl,Tl]),m=new Set([bn,Zn,Sr,Cs,bl,Ml]),_=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,v=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,R=null,C=null,U=null,B=null;this._outputColorSpace=bt;let W=0,G=0,Q=null,X=-1,Z=null,re=new dt,Me=new dt,He=null,j=new Ae(0),ce=0,Se=t.width,Ie=t.height,oe=1,Oe=null,At=null,ze=new dt(0,0,Se,Ie),Je=new dt(0,0,Se,Ie),ct=!1,ee=new Hi,de=new Qo,le=!1,Ee=!1,xe=new Be,Ye=new I,Ue=new dt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ft(){return Q===null?oe:1}let O=n;function Wt(T,F){return t.getContext(T,F)}let it,_t,ue,Ut,ke,Xe,E,M,k,te,J,he,pe,$,K,fe,Re,L,Y,ne,ae,ve,_e;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let F="webgl2";if(O=Wt(F,T),O===null)throw Wt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(T){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ve("WebGLRenderer: "+T.message),T}function Ge(){it=new gy(O),it.init(),ae=new Qb(O,it),_t=new ry(O,it,e,ae),ue=new Kb(O,it),_t.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),C=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),Ut=new _y(O),ke=new Fb,Xe=new Zb(O,it,ue,ke,_t,ae,Ut),E=new my(P),M=new vx(O),ve=new iy(O,M),k=new xy(O,M,Ut,ve),te=new by(O,k,M,ve,Ut),L=new yy(O,_t,Xe),K=new ay(ke),J=new Ub(P,E,it,_t,ve,K),he=new n1(P,ke),pe=new Bb,$=new Wb(it),Re=new ny(P,E,ue,te,p,l),fe=new $b(P,te,_t),_e=new i1(O,Ut,_t,ue),Y=new sy(O,it,Ut),ne=new vy(O,it,Ut),Ut.programs=J.programs,P.capabilities=_t,P.extensions=it,P.properties=ke,P.renderLists=pe,P.shadowMap=fe,P.state=ue,P.info=Ut}x!==bn&&(N=new Sy(x,t.width,t.height,o,s,r));let ie=new Ah(P,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T===void 0||T===oe||(oe=T,this.setSize(Se,Ie,!1))},this.getSize=function(T){return T.set(Se,Ie)},this.setSize=function(T,F,q=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Ie=F,t.width=Math.floor(T*oe),t.height=Math.floor(F*oe),q===!0&&(t.style.width=T+"px",t.style.height=F+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Se*oe,Ie*oe).floor()},this.setDrawingBufferSize=function(T,F,q){Se=T,Ie=F,oe=q,t.width=Math.floor(T*q),t.height=Math.floor(F*q),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===bn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(re)},this.getViewport=function(T){return T.copy(ze)},this.setViewport=function(T,F,q,V){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,F,q,V),ue.viewport(re.copy(ze).multiplyScalar(ft()).round())},this.getScissor=function(T){return T.copy(Je)},this.setScissor=function(T,F,q,V){T.isVector4?Je.set(T.x,T.y,T.z,T.w):Je.set(T,F,q,V),ue.scissor(Me.copy(Je).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){ue.setScissorTest(ct=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let V=0;if(T){let H=!1;if(Q!==null){let me=Q.texture.format;H=g.has(me)}if(H){let me=Q.texture.type,Ce=m.has(me),ge=Re.getClearColor(),Te=Re.getClearAlpha(),Fe=ge.r,We=ge.g,ot=ge.b;Ce?(_[0]=Fe,_[1]=We,_[2]=ot,_[3]=Te,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Fe,y[1]=We,y[2]=ot,y[3]=Te,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),N!==null&&N.dispose(),Re.dispose(),pe.dispose(),$.dispose(),Xe.dispose(),ke.dispose(),E.dispose(),te.dispose(),k.dispose(),ve.dispose(),_e.dispose(),J.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Dd),ie.removeEventListener("sessionend",Ud),is.stop()};function $e(T){T.preventDefault(),ia("WebGLRenderer: Context Lost."),D=!0}function Ne(){ia("WebGLRenderer: Context Restored."),D=!1;let T=Ut.autoReset,F=fe.enabled,q=fe.autoUpdate,V=fe.needsUpdate,H=fe.type;Ge(),Ut.autoReset=T,fe.enabled=F,fe.autoUpdate=q,fe.needsUpdate=V,fe.type=H}function ye(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ke(T){let F=T.target;F.removeEventListener("dispose",Ke),qt(F)}function qt(T){Vn(T),ke.remove(T)}function Vn(T){let F=ke.get(T).programs;F!==void 0&&(F.forEach(function(q){J.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,V,H,me){F===null&&(F=nt);let Ce=H.isMesh&&H.matrixWorld.determinantAffine()<0,ge=U0(T,F,q,V,H);ue.setMaterial(V,Ce);let Te=q.index,Fe=1;if(V.wireframe===!0){if(Te=k.getWireframeAttribute(q),Te===void 0)return;Fe=2}let We=q.drawRange,ot=q.attributes.position,Le=We.start*Fe,st=(We.start+We.count)*Fe;me!==null&&(Le=Math.max(Le,me.start*Fe),st=Math.min(st,(me.start+me.count)*Fe)),Te!==null?(Le=Math.max(Le,0),st=Math.min(st,Te.count)):ot!=null&&(Le=Math.max(Le,0),st=Math.min(st,ot.count));let Ft=st-Le;if(Ft<0||Ft===1/0)return;ve.setup(H,V,ge,q,Te);let Tt,yt=Y;if(Te!==null&&(Tt=M.get(Te),yt=ne,yt.setIndex(Tt)),H.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*ft()),yt.setMode(O.LINES)):yt.setMode(O.TRIANGLES);else if(H.isLine){let rn=V.linewidth;rn===void 0&&(rn=1),ue.setLineWidth(rn*ft()),H.isLineSegments?yt.setMode(O.LINES):H.isLineLoop?yt.setMode(O.LINE_LOOP):yt.setMode(O.LINE_STRIP)}else H.isPoints?yt.setMode(O.POINTS):H.isSprite&&yt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(it.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let rn=H._multiDrawStarts,Pe=H._multiDrawCounts,hn=H._multiDrawCount,pt=Te?M.get(Te).bytesPerElement:1,ss=ke.get(V).currentProgram.getUniforms();for(let an=0;an<hn;an++)ss.setValue(O,"_gl_DrawID",an),yt.render(rn[an]/pt,Pe[an])}else if(H.isInstancedMesh)yt.renderInstances(Le,Ft,H.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,rn);yt.renderInstances(Le,Ft,Pe)}else yt.render(Le,Ft)};function Nd(T,F,q,V){R!==null&&T.isNodeMaterial&&R.setObject(V,T),le===!0&&K.setState(T,q,!1),T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,Br(T,F,V),T.side=li,T.needsUpdate=!0,Br(T,F,V),T.side=kt):Br(T,F,V)}this.compile=function(T,F,q=null){q===null&&(q=T),R!==null&&R.renderStart(T,F,q),S=$.get(q),S.init(F),w.push(S),q.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),T!==q&&T.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Ee=this.localClippingEnabled,le=K.init(this.clippingPlanes,Ee),le===!0&&K.setGlobalState(this.clippingPlanes,F),R!==null&&fe.render(S.state.shadowsArray,q,F);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let ge=me[Ce];Nd(ge,q,F,H),V.add(ge)}else Nd(me,q,F,H),V.add(me)}),S=w.pop(),R!==null&&R.renderEnd(),V},this.compileAsync=function(T,F,q=null){let V=this.compile(T,F,q);return new Promise(H=>{function me(){if(V.forEach(function(Ce){let Te=ke.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&V.delete(Ce)}),V.size===0){H(T);return}setTimeout(me,10)}it.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Vc=null;function N0(T){Vc&&Vc(T)}function Dd(){is.stop()}function Ud(){is.start()}let is=new em;is.setAnimationLoop(N0),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){Vc=T,ie.setAnimationLoop(T),T===null?is.stop():is.start()},ie.addEventListener("sessionstart",Dd),ie.addEventListener("sessionend",Ud),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(T,F);let q=ie.enabled===!0&&ie.isPresenting===!0,V=N!==null&&(Q===null||q)&&N.begin(P,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,F,Q),S=$.get(T,w.length),S.init(F),S.state.textureUnits=Xe.getTextureUnits(),w.push(S),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?de.setFromArrayCamera(F):ee.setFromProjectionMatrix(xe,Ln,F.reversedDepth),Ee=this.localClippingEnabled,le=K.init(this.clippingPlanes,Ee),A=pe.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ce=P.xr.getDepthSensingMesh();Ce!==null&&Gc(Ce,F,-1/0,P.sortObjects)}Gc(T,F,0,P.sortObjects),A.finish(),R!==null&&R.updateLights(S.state.lightsArray),P.sortObjects===!0&&A.sort(Oe,At),at=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,at&&Re.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),le===!0&&K.beginShadows();let H=S.state.shadowsArray;if(fe.render(H,T,F),le===!0&&K.endShadows(),(V&&N.hasRenderPass())===!1){let Ce=A.opaque,ge=A.transmissive;if(S.setupLights(),F.isArrayCamera){let Te=F.cameras;if(ge.length>0)for(let Fe=0,We=Te.length;Fe<We;Fe++){let ot=Te[Fe];Od(Ce,ge,T,ot)}at&&Re.render(T);for(let Fe=0,We=Te.length;Fe<We;Fe++){let ot=Te[Fe];Fd(A,T,ot,ot.viewport)}}else ge.length>0&&Od(Ce,ge,T,F),at&&Re.render(T),Fd(A,T,F)}Q!==null&&G===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),V&&N.end(P),T.isScene===!0&&T.onAfterRender(P,T,F),ve.resetDefaultState(),X=-1,Z=null,w.pop(),w.length>0?(S=w[w.length-1],Xe.setTextureUnits(S.state.textureUnits),le===!0&&K.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,R!==null&&R.renderEnd()};function Gc(T,F,q,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Ce=F.isArrayCamera?de:ee;if(!T.frustumCulled||T.intersectsFrustum(Ce)){V&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let ge=te.update(T),Te=T.material;Te.visible&&A.push(T,ge,Te,q,Ue.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ce=F.isArrayCamera?de:ee;if(!T.frustumCulled||T.intersectsFrustum(Ce)){let ge=te.update(T),Te=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ue.copy(ge.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Te)){let Fe=ge.groups;for(let We=0,ot=Fe.length;We<ot;We++){let Le=Fe[We],st=Te[Le.materialIndex];st&&st.visible&&A.push(T,ge,st,q,Ue.z,Le,F)}}else Te.visible&&A.push(T,ge,Te,q,Ue.z,null,F)}}}let me=T.children;for(let Ce=0,ge=me.length;Ce<ge;Ce++)Gc(me[Ce],F,q,V)}function Fd(T,F,q,V){let{opaque:H,transmissive:me,transparent:Ce}=T;S.setupLightsView(q),le===!0&&K.setGlobalState(P.clippingPlanes,q),V&&ue.viewport(re.copy(V)),H.length>0&&ro(H,F,q),me.length>0&&ro(me,F,q),Ce.length>0&&ro(Ce,F,q),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Od(T,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Le=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Lt(1,1,{generateMipmaps:!0,type:Le?Vt:bn,minFilter:Fn,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let me=S.state.transmissionRenderTarget[V.id],Ce=V.viewport||re;me.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);let ge=P.getRenderTarget(),Te=P.getActiveCubeFace(),Fe=P.getActiveMipmapLevel();P.setRenderTarget(me),P.getClearColor(j),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),at&&Re.render(q);let We=P.toneMapping;P.toneMapping=Un;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),le===!0&&K.setGlobalState(P.clippingPlanes,V),ro(T,q,V),Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me),it.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let st=0,Ft=F.length;st<Ft;st++){let Tt=F[st],{object:yt,geometry:rn,material:Pe,group:hn}=Tt;if(Pe.side===kt&&yt.layers.test(V.layers)){let pt=Pe.side;Pe.side=nn,Pe.needsUpdate=!0,Bd(yt,q,V,rn,Pe,hn),Pe.side=pt,Pe.needsUpdate=!0,Le=!0}}Le===!0&&(Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me))}P.setRenderTarget(ge,Te,Fe),P.setClearColor(j,ce),ot!==void 0&&(V.viewport=ot),P.toneMapping=We}function ro(T,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let H=0,me=T.length;H<me;H++){let Ce=T[H],{object:ge,geometry:Te,group:Fe}=Ce,We=Ce.material;We.allowOverride===!0&&V!==null&&(We=V),ge.layers.test(q.layers)&&Bd(ge,F,q,Te,We,Fe)}}function Bd(T,F,q,V,H,me){R!==null&&H.isNodeMaterial&&R.setObject(T,H),T.onBeforeRender(P,F,q,V,H,me),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(P,F,q,V,T,me),H.transparent===!0&&H.side===kt&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,P.renderBufferDirect(q,F,V,H,T,me),H.side=li,H.needsUpdate=!0,P.renderBufferDirect(q,F,V,H,T,me),H.side=kt):P.renderBufferDirect(q,F,V,H,T,me),T.onAfterRender(P,F,q,V,H,me)}function zd(T){let F=0;for(let q of T)q.texture!==null&&F++;return F}function Br(T,F,q){F.isScene!==!0&&(F=nt);let V=ke.get(T),H=S.state.lights,me=S.state.shadowsArray,Ce=H.state.version,ge=J.getParameters(T,H.state,me,F,q,S.state.lightProbeGridArray),Te=J.getProgramCacheKey(ge),Fe=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=E.get(T.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Ke),Fe=new Map,V.programs=Fe,V.programVariants=new Map);let ot=Fe.get(Te);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Ce)return Vd(T,ge),ot}else ge.uniforms=J.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,q,ge),T.onBeforeCompile(ge,P),ot=J.acquireProgram(ge,Te),Fe.set(Te,ot),V.uniforms=ge.uniforms;let Le=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=K.uniform),Vd(T,ge),V.needsLights=O0(T),V.lightsStateVersion=Ce,V.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=zd(S.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function D0(T,F,q,V,H){let me=ke.get(T),Ce=me.currentProgram.id+","+V+","+H,ge=me.programVariants.get(Ce);return ge===void 0?(ge=Br(T,F,q),me.programVariants.set(Ce,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=H),ge}function kd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=wr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Vd(T,F){let q=ke.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function U0(T,F,q,V,H){F.isScene!==!0&&(F=nt),Xe.resetTextureUnits();let me=F.fog,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ge=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:et.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Fe=E.get(V.envMap||Ce,Te),We=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ot=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!q.morphAttributes.position,st=!!q.morphAttributes.normal,Ft=!!q.morphAttributes.color,Tt=Un;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Tt=P.toneMapping);let yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=yt!==void 0?yt.length:0,Pe=ke.get(V),hn=S.state.lights;if(le===!0&&(Ee===!0||T!==Z)){let Et=T===Z&&V.id===X;K.setState(V,T,Et)}let pt=!1,ss=!1;V.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==hn.state.version||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==Fe||V.fog===!0&&Pe.fog!==me||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==K.numPlanes||Pe.numIntersection!==K.numIntersection)||Pe.vertexAlphas!==We||Pe.vertexTangents!==ot||Pe.morphTargets!==Le||Pe.morphNormals!==st||Pe.morphColors!==Ft||Pe.morphTargetsCount!==rn||Pe.numLightProbeGrids!==zd(S.state.lightProbeGridArray)?pt=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==Tt)&&(ss=!0):(pt=!0,Pe.__version=V.version);let an=Pe.currentProgram;(pt===!0||ss===!0)&&(an=ss===!0?D0(V,F,H,ge,Tt):Br(V,F,H),R&&V.isNodeMaterial&&R.onUpdateProgram(V,an,Pe));let ao=!1,Fi=!1,rs=!1,ut=an.getUniforms(),Jt=Pe.uniforms;if(ue.useProgram(an.program)&&(ao=!0,Fi=!0,rs=!0),V.id!==X&&(X=V.id,Fi=!0),ao||Z!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",T.projectionMatrix),ut.setValue(O,"viewMatrix",T.matrixWorldInverse);let Yt=ut.map.cameraPosition;Yt!==void 0&&Yt.setValue(O,Ye.setFromMatrixPosition(T.matrixWorld)),_t.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Fi=!0,rs=!0)}if(Pe.needsLights&&(hn.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",hn.state.sunShadowMap,Xe),hn.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,Xe),hn.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",hn.state.spotShadowMap,Xe),hn.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",hn.state.pointShadowMap,Xe)),H.isSkinnedMesh){ut.setOptional(O,H,"bindMatrix"),ut.setOptional(O,H,"bindMatrixInverse");let Et=H.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ut.setValue(O,"boneTexture",Et.boneTexture,Xe))}H.isBatchedMesh&&(ut.setOptional(O,H,"batchingTexture"),ut.setValue(O,"batchingTexture",H._matricesTexture,Xe),ut.setOptional(O,H,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",H._indirectTexture,Xe),ut.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",H._colorsTexture,Xe));let Gn=q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&L.update(H,q,an),(Fi||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,ut.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Jt.envMapIntensity.value=F.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=r1()),Fi){if(ut.setValue(O,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&F0(Jt,rs),me&&V.fog===!0&&he.refreshFogUniforms(Jt,me),he.refreshMaterialUniforms(Jt,V,oe,Ie,S.state.transmissionRenderTarget[T.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Et=b,Yt=0;for(let Jn of S.state.lightProbeGridArray)Jn.texture!==null&&(Et.textures[Yt]=Jn.texture,Et.min[Yt]=Jn.boundingBox.min,Et.max[Yt]=Jn.boundingBox.max,Et.resolution[Yt]=Jn.resolution,Et.intensity[Yt]=Jn.intensity,Yt++);for(let Jn in Et)Et[Jn].length=Yt;Jt.probesSH.value=Et.textures,Jt.probesMin.value=Et.min,Jt.probesMax.value=Et.max,Jt.probesResolution.value=Et.resolution,Jt.probesIntensity.value=Et.intensity}wr.upload(O,kd(Pe),Jt,Xe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wr.upload(O,kd(Pe),Jt,Xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(O,"center",H.center),ut.setValue(O,"modelViewMatrix",H.modelViewMatrix),ut.setValue(O,"normalMatrix",H.normalMatrix),ut.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Et=V.uniformsGroups;for(let Yt=0,Jn=Et.length;Yt<Jn;Yt++){let Hd=Et[Yt];_e.update(Hd,an),_e.bind(Hd,an)}}return an}function F0(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function O0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,F,q){let V=ke.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ke.get(T.texture).__webglTexture=F,ke.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=ke.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){Q=T,W=F,G=q;let V=null,H=!1,me=!1;if(T){let ge=ke.get(T);if(ge.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(O.FRAMEBUFFER,ge.__webglFramebuffer),re.copy(T.viewport),Me.copy(T.scissor),He=T.scissorTest,ue.viewport(re),ue.scissor(Me),ue.setScissorTest(He),X=-1;return}else if(ge.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(ge.__hasExternalTextures)Xe.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&ke.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(me=!0);let Fe=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[F])?V=Fe[F][q]:V=Fe[F],H=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?V=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[q]:V=Fe,re.copy(T.viewport),Me.copy(T.scissor),He=T.scissorTest}else re.copy(ze).multiplyScalar(oe).round(),Me.copy(Je).multiplyScalar(oe).round(),He=ct;if(q!==0&&(V=C),ue.bindFramebuffer(O.FRAMEBUFFER,V)&&ue.drawBuffers(T,V),ue.viewport(re),ue.scissor(Me),ue.setScissorTest(He),H){let ge=ke.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,q)}else if(me){let ge=F;for(let Te=0;Te<T.textures.length;Te++){let Fe=ke.get(T.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,q,ge)}}else if(T!==null&&q!==0){let ge=ke.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,q)}X=-1};function Gd(T){let F=ke.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=_t.textureFormatReadable(T.format),F.__typeReadable=_t.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,V,H,me,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te){let Fe=ue.getBoundFramebuffer(O.READ_FRAMEBUFFER);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Te);try{let We=T.textures[ge],ot=We.format,Le=We.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let st=Gd(We);if(st.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&q>=0&&q<=T.height-H&&O.readPixels(F,q,V,H,ae.convert(ot),ae.convert(Le),me)}finally{ue.bindFramebuffer(O.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,V,H,me,Ce,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te)if(F>=0&&F<=T.width-V&&q>=0&&q<=T.height-H){let Fe=ue.getBoundFramebuffer(O.READ_FRAMEBUFFER);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Te);let We=T.textures[ge],ot=We.format,Le=We.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ge);let st=Gd(We);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ft),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(F,q,V,H,ae.convert(ot),ae.convert(Le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(O.READ_FRAMEBUFFER,Fe);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tp(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ft),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ft),O.deleteSync(Tt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let V=Math.pow(2,-q),H=Math.floor(T.image.width*V),me=Math.floor(T.image.height*V),Ce=F!==null?F.x:0,ge=F!==null?F.y:0;Xe.setTexture2D(T,0),ue.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Ce,ge,H,me),ue.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,V=null,H=0,me=0){let Ce,ge,Te,Fe,We,ot,Le,st,Ft,Tt=T.isCompressedTexture?T.mipmaps[me]:T.image;if(q!==null)Ce=q.max.x-q.min.x,ge=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,We=q.min.y,ot=q.isBox3?q.min.z:0;else{let ut=Math.pow(2,-H);Ce=Math.floor(T.width*ut),ge=Math.floor(T.height*ut),T.isDataArrayTexture?Te=Tt.depth:T.isData3DTexture?Te=Math.floor(Tt.depth*ut):Te=1,Fe=0,We=0,ot=0}V!==null?(Le=V.x,st=V.y,Ft=V.z):(Le=0,st=0,Ft=0);let yt=ae.convert(F.format),rn=ae.convert(F.type),Pe;F.isData3DTexture?(Xe.setTexture3D(F,0),Pe=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Xe.setTexture2DArray(F,0),Pe=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(F,0),Pe=O.TEXTURE_2D),ue.activeTexture(O.TEXTURE0),ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ue.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let hn=ue.getParameter(O.UNPACK_ROW_LENGTH),pt=ue.getParameter(O.UNPACK_IMAGE_HEIGHT),ss=ue.getParameter(O.UNPACK_SKIP_PIXELS),an=ue.getParameter(O.UNPACK_SKIP_ROWS),ao=ue.getParameter(O.UNPACK_SKIP_IMAGES);ue.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),ue.pixelStorei(O.UNPACK_SKIP_ROWS,We),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);let Fi=T.isDataArrayTexture||T.isData3DTexture,rs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let ut=ke.get(T),Jt=ke.get(F),Gn=ke.get(ut.__renderTarget),Et=ke.get(Jt.__renderTarget);ue.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Yt=0;Yt<Te;Yt++)Fi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,H,ot+Yt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.get(F).__webglTexture,me,Ft+Yt)),O.blitFramebuffer(Fe,We,Fe+Ce,We+ge,Le,st,Le+Ce,st+ge,O.DEPTH_BUFFER_BIT,O.NEAREST);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||ke.has(T)){let ut=ke.get(T),Jt=ke.get(F);ue.bindFramebuffer(O.READ_FRAMEBUFFER,U),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Gn=0;Gn<Te;Gn++)Fi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,H,ot+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,H),rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,me,Ft+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,me),H!==0?O.blitFramebuffer(Fe,We,Fe+Ce,We+ge,Le,st,Le+Ce,st+ge,O.COLOR_BUFFER_BIT,O.NEAREST):rs?O.copyTexSubImage3D(Pe,me,Le,st,Ft+Gn,Fe,We,Ce,ge):O.copyTexSubImage2D(Pe,me,Le,st,Fe,We,Ce,ge);ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else rs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Pe,me,Le,st,Ft,Ce,ge,Te,yt,rn,Tt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,me,Le,st,Ft,Tt.width,Tt.height,Te,yt,Tt.data):O.texSubImage3D(Pe,me,Le,st,Ft,Ce,ge,Te,yt,rn,Tt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,Le,st,Ce,ge,yt,rn,Tt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,Le,st,Tt.width,Tt.height,yt,Tt.data):O.texSubImage2D(O.TEXTURE_2D,me,Le,st,Ce,ge,yt,rn,Tt);ue.pixelStorei(O.UNPACK_ROW_LENGTH,hn),ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt),ue.pixelStorei(O.UNPACK_SKIP_PIXELS,ss),ue.pixelStorei(O.UNPACK_SKIP_ROWS,an),ue.pixelStorei(O.UNPACK_SKIP_IMAGES,ao),me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),ue.unbindTexture()},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){W=0,G=0,Q=null,ue.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},a1=new Ri(-1,1,1,-1,0,1),Eh=class extends Mt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},o1=new Eh,$i=class{constructor(e){this._mesh=new Nt(o1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pr=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $i(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $a=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fc=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pr(Cr),this.copyPass.material.blending=Pi,this.timer=new Pa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$a!==void 0&&(a instanceof $a?n=!0:a instanceof fc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mc=class extends Rn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var hm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ir=class i extends Rn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,a,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Lt(r,a,{type:Vt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Lt(r,a,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=hm;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(Cr.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,premultipliedAlpha:!0,blending:Da,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new $i(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ct({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ir.BlurDirectionX=new se(1,0);Ir.BlurDirectionY=new se(0,1);var dm="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",gc=class extends Rn{constructor(e){super(),this.cam=e,this.fuerza=1,this.rt=new Lt(4,4,{type:Vt,depthBuffer:!1}),this.a=new Ct({uniforms:{d:{value:null},P:{value:new Be},iP:{value:new Be},px:{value:new se}},vertexShader:dm,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D d;uniform mat4 P,iP;uniform vec2 px;varying vec2 u;
vec3 en(vec2 q){vec4 r=iP*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return r.xyz/r.w;}
void main(){vec3 p=en(u);if(p.z<-40.){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
vec3 a=en(u+vec2(px.x,0.))-p,b=p-en(u-vec2(px.x,0.)),c=en(u+vec2(0.,px.y))-p,e=p-en(u-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
float R=.62,s=clamp(R*P[1][1]*.5/-p.z,px.y*3.,.16),g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,o=0.;
for(int i=0;i<11;i++){float f=float(i),t=f*2.39996+g,r=(f+.5)/11.*s;vec3 v=en(u+vec2(cos(t)*px.x/px.y,sin(t))*r)-p;float l=length(v)+1e-4;o+=max(0.,dot(v,n)/l-.1)*(1.-smoothstep(R*.5,R*1.7,l));}
gl_FragColor=vec4(pow(clamp(1.-o/11.*1.75,0.,1.),1.35),-p.z,0.,1.);}`}),this.b=new Ct({uniforms:{tDiffuse:{value:null},o:{value:null},px:{value:new se},f:{value:1}},vertexShader:dm,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tDiffuse,o;uniform vec2 px;uniform float f;varying vec2 u;
void main(){vec4 c=texture2D(tDiffuse,u);float z=texture2D(o,u).g,s=0.,w=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 q=texture2D(o,u+(vec2(float(x),float(y))+.5)*px).rg;float k=1./(.02+abs(q.g-z)*4.);s+=q.r*k;w+=k;}
float m=mix(1.,s/w,f),l=dot(c.rgb,vec3(.3,.6,.1));gl_FragColor=vec4(c.rgb*mix(vec3(m)*mix(vec3(1.05,1.,.96),vec3(1.),m),vec3(1.),smoothstep(.9,1.8,l)),c.a);}`}),this.q=new $i(this.a)}setSize(e,t){let n=Math.max(2,e>>1),s=Math.max(2,t>>1);this.rt.setSize(n,s),this.a.uniforms.px.value.set(1/n,1/s),this.b.uniforms.px.value.set(1/n,1/s)}render(e,t,n){let s=this.a.uniforms,r=this.b.uniforms;s.d.value=n.depthTexture,s.P.value.copy(this.cam.projectionMatrix),s.iP.value.copy(this.cam.projectionMatrixInverse),this.q.material=this.a,e.setRenderTarget(this.rt),this.q.render(e),r.tDiffuse.value=n.texture,r.o.value=this.rt.texture,r.f.value=this.fuerza,this.q.material=this.b,e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}dispose(){this.rt.dispose(),this.a.dispose(),this.b.dispose(),this.q.dispose()}};var fm={},Ki=i=>{try{return localStorage.getItem(i)}catch{return fm[i]??null}},Zi=(i,e)=>{fm[i]=e;try{localStorage.setItem(i,e)}catch{}};var l1={uniforms:{tDiffuse:{value:null},t:{value:0},tinte:{value:new Ae(1,1,1)},sat:{value:1},neg:{value:0},exp:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,sat,neg,exp;uniform vec3 tinte;varying vec2 u;
vec3 aces(vec3 v){v*=1.12*exp;mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){vec2 c=u-.5;float r=dot(c,c);vec3 k=vec3(texture2D(tDiffuse,u+c*r*.004).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*r*.004).b);k=aces(k*tinte);float l=dot(k,vec3(.3,.6,.1));k=mix(vec3(l),k,sat);k=mix(12.92*k,1.055*pow(max(k,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,k));
float g=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);k+=(g-.5)*.022;k*=1.-r*.62;gl_FragColor=vec4(k*(1.-neg),1.);}`},pm=[{mp:2.2,som:2048,ao:1,luz:1},{mp:1.3,som:2048,ao:1,luz:1},{mp:.85,som:1024,ao:1,luz:1},{mp:.6,som:1024,ao:0,luz:1},{mp:.38,som:512,ao:0,luz:0}],xc=class{constructor(e){let t=this.R=new uc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=vl,t.toneMapping=Un,t.info.autoReset=!1,this.cam=new $t(50,1,.08,160),this.S=new oa,this.S.add(this.cam),this.mira=new I,this.tiempo=0,this.vivos=new Set,this.negro=1,this.negroA=1,this.lento=0,this.pm=new Ar(t),this.relleno=new Kn("#ffeedd",0,6,1.4),this.relleno.position.set(-.45,.4,.1),this.cam.add(this.relleno);let n=new Lt(4,4,{type:Vt,samples:4});n.depthTexture=new Dn(4,4),this.C=new pc(t,n),this.C.renderTarget2.depthTexture=new Dn(4,4),this.C.addPass(this.rp=new mc(this.S,this.cam)),this.C.addPass(this.ao=new gc(this.cam)),this.C.addPass(this.bl=new Ir(new se(4,4),.22,.45,1.9)),this.C.addPass(this.fin=new Pr(l1)),this.modo=Ki("ss.graf")||"auto",this.cal(this.modo==="alto"?0:this.modo==="bajo"?4:matchMedia("(pointer: coarse)").matches?3:1),addEventListener("resize",()=>this.mide())}graficos(e){this.modo=e,Zi("ss.graf",e),this.cal(e==="alto"?0:e==="bajo"?4:1)}cal(e){this.n=e;let t=pm[e];this.ao.enabled=!!t.ao,this.bl.enabled=!!t.luz,this.S.traverse(n=>{n.isLight&&n.castShadow&&(n.shadow.mapSize.set(t.som,t.som),n.shadow.map?.dispose(),n.shadow.map=null)}),this.mide()}mide(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,Math.sqrt(pm[this.n].mp*1e6/(e*t)),2);this.R.setPixelRatio(n),this.R.setSize(e,t,!1),this.C.setPixelRatio(n),this.C.setSize(e,t),this.cam.aspect=e/t,this.cam.fov=e<t?64:48,this.cam.updateProjectionMatrix()}refleja(e,t=1){let n=[];this.S.traverse(a=>{a.isSkinnedMesh&&a.visible&&(a.visible=!1,n.push(a))});let s=this.S.fog;this.S.fog=null,this.S.environment=null;let r=this.pm.fromScene(this.S,.03,.1,100,{position:e});this.env?.dispose(),this.env=r,this.S.environment=r.texture,this.S.environmentIntensity=t,this.S.fog=s,n.forEach(a=>{a.visible=!0})}aspecto({tinte:e="#ffffff",sat:t=1,exp:n=1,bloom:s=.22}={}){let r=this.fin.uniforms;r.tinte.value.set(e),r.sat.value=t,r.exp.value=n,this.bl.strength=s}funde(e,t=600){return this.negroA=e,this.velN=1e3/t,new Promise(n=>setTimeout(n,t+40))}cuadro(e,t=e){this.tiempo+=e;for(let s of this.vivos)s(e,this.tiempo);let n=this.negroA-this.negro;this.negro+=Math.sign(n)*Math.min(Math.abs(n),Math.min(.25,t)*(this.velN||2)),this.fin.uniforms.neg.value=this.negro,this.fin.uniforms.t.value=this.tiempo%10,this.R.info.reset(),this.negro<.999&&this.C.render(e),this.modo==="auto"&&document.hasFocus()&&this.negro<.1&&(this.med=(this.med??.016)*.97+e*.03,this.lento=this.med>1/38?this.lento+e:0,this.lento>2.5&&this.n<4&&(this.lento=0,this.med=.016,this.cal(this.n+1)))}};function gm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=mm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=mm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function mm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?cn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new gt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var c1=new Float64Array(1),Cw=new Int32Array(c1.buffer);function Rh(i,e){if(e===Zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tr||e===Wa){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Tr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function xm(i){let e=new Map,t=new Map,n=i.clone();return vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vm(i.children[n],e.children[n],t)}var vc=class extends oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new _c(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _c(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new $h(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ci.extractUrlBase(e);a=Ci.resolveURL(c,this.path)}else a=Ci.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new gr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sm){try{a[tt.KHR_BINARY_GLTF]=new Kh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new id(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:a[h]=new Nh;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Zh(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[h]=new Qh;break;case tt.KHR_MESH_QUANTIZATION:a[h]=new Jh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function u1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lh=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],fn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Es(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kn(u),c.distance=h;break;case"spot":c=new As(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Nh=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,bt))}return Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(r,r)}return Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Vh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],fn),Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},jh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Yh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_c=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},$h=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new Be,g=new I,m=new It,_=new I(1,1,1),y=new ca(p.geometry,p.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&_.fromBufferAttribute(l.SCALE,A),y.setMatrixAt(A,x.compose(g,m,_));let b=null;for(let A in l)if(A==="_COLOR_0"){let S=l[A];y.instanceColor=new Mi(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let v=y.geometry;b=new Mt,b.name=v.name;for(let w in v.attributes)b.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)b.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&b.setIndex(v.index),b.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)b.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(b.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(b.boundingSphere=v.boundingSphere.clone()),b.drawRange.start=v.drawRange.start,b.drawRange.count=v.drawRange.count,b.userData=Object.assign({},v.userData),y.geometry=b}let S=l[A];b.setAttribute(A,new Mi(S.array,S.itemSize,S.normalized))}Ot.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Sm="glTF",Ka=12,_m={JSON:1313821514,BIN:5130562},Kh=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ka,r=new DataView(e,Ka),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===_m.JSON){let c=new Uint8Array(e,Ka+a,o);this.content=n.decode(c)}else if(l===_m.BIN){let c=Ka+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=td[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=td[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Lr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(f)},o,c,fn,d)})})}},Qh=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Jh=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},yc=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+h;for(let b=0;b!==o;b++){let A=a[x+b+o],S=a[x+b+l]*u,v=a[p+b+o],w=a[p+b]*u;r[b]=_*A+y*S+g*v+m*w}return r}},h1=new It,ed=class extends yc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return h1.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ym={9728:wt,9729:Bt,9984:Mr,9985:_l,9986:Oa,9987:Fn},bm={33071:In,33648:tr,10497:Tn},Ch={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},d1={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},Ph={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function p1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function m1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function g1(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ih(t.attributes):e=i.indices+":"+Ih(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ih(i.targets[n]);return e}function Ih(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function x1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var v1=new Be,id=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new u1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Ts(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ns(r,o,s),di(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ci.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ch[s.type],o=Lr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new gt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ch[s.type],c=Lr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==h){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(_);y||(x=new c(o,m*f,s.count*f/u),y=new cr(x,f/u),t.cache.add(_,y)),g=new ur(y,l,d%f/u,p)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),g=new gt(x,l,p);if(s.sparse!==void 0){let m=Ch.SCALAR,_=Lr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new _(a[1],y,s.sparse.count*m),S=new c(a[2],b,s.sparse.count*l);o!==null&&(g=new gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,w=A.length;v<w;v++){let N=A[v];if(g.setX(N,S[v*l]),l>=2&&g.setY(N,S[v*l+1]),l>=3&&g.setZ(N,S[v*l+2]),l>=4&&g.setW(N,S[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=ym[d.magFilter]||Bt,u.minFilter=ym[d.minFilter]||Fn,u.wrapS=bm[d.wrapS]||Tn,u.wrapT=bm[d.wrapT]||Tn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wt&&u.minFilter!==Bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new zt(g);m.needsUpdate=!0,f(m)}),t.load(Ci.resolveURL(d,r.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),di(d,a),d.userData.mimeType=a.mimeType||x1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new hr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wi,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return tn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let h=s[tt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,bt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let u=r.alphaMode||Ph.OPAQUE;if(u===Ph.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ph.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Kt){let h=r.emissiveFactor;o.emissive=new Ae().setRGB(h[0],h[1],h[2],fn)}return r.emissiveTexture!==void 0&&a!==Kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,bt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),di(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ns(s,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Mm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=g1(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Mm(new Mt,c,t),c.mode===Bn.TRIANGLE_STRIP?d=d.then(f=>Rh(f,Wa)):c.mode===Bn.TRIANGLE_FAN&&(d=d.then(f=>Rh(f,Tr))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?f1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],g=a[f],m,_=c[f];if(g.mode===Bn.TRIANGLES||g.mode===Bn.TRIANGLE_STRIP||g.mode===Bn.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&b?new vs(x,_):new Nt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===Bn.LINES)m=new bs(x,_);else if(g.mode===Bn.LINE_STRIP)m=new ys(x,_);else if(g.mode===Bn.LINE_LOOP)m=new ua(x,_);else if(g.mode===Bn.POINTS)m=new ha(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&m1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),di(m,r),g.extensions&&Ns(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ns(s,h[0],r),h[0];let d=new en;r.extensions&&Ns(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(mn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _s(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let y=0,b=d.length;y<b;y++){let A=d[y],S=f[y],v=p[y],w=x[y],N=g[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let P=n._createAnimationTracks(A,S,v,w,N);if(P)for(let D=0;D<P.length;D++)m.push(P[D])}let _=new Ei(r,void 0,m);return di(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,v1)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new bi:c.length>1?u=new en:c.length===1?u=c[0]:u=new Ot,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),di(u,r),r.extensions&&Ns(n,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new en;n.name&&(r.name=s.createUniqueName(n.name)),di(r,n),n.extensions&&Ns(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(xm(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof zt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Qi[r.path]===Qi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Qi[r.path]){case Qi.weights:u=wi;break;case Qi.rotation:u=$n;break;case Qi.translation:case Qi.scale:u=ai;break;default:n.itemSize===1?u=wi:u=ai;break}let h=s.interpolation!==void 0?d1[s.interpolation]:ms,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+Qi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof $n?ed:yc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _1(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let u=nd(Lr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=nd(Lr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new gn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Mm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=td[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return et.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),di(i,e),_1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?p1(i,e.targets,t):i})}var Tm={madera:[1.7,.75],tabla:[1.1,.8],revoque:[2.4,1],yeso:[2,1],ladrillo:[2.7,1],asfalto:[4,1],vereda:[1.7,1],baldosa:[1.7,.45],pasto:[2.2,1],teja:[2.4,1],tronco:[1,1],hormigon:[1.6,1],chapa:[1.6,.8]},y1=new xr,bc=new Set,sd={},Am=i=>(bc.add(i),i.finally(()=>bc.delete(i)),i);function Ds(i,e=!0){if(sd[i])return sd[i];let t=new zt;return Am((async()=>{for(let n=0;n<=zr;n++)try{t.image=await y1.loadAsync(`datos/${i}.webp${n?"?"+n:""}`),t.needsUpdate=!0;return}catch{n<zr&&await Hc(n)}console.warn("falta",i),t.image=new ImageData(new Uint8ClampedArray(e?[150,150,150,255]:i.endsWith("_normal")?[128,128,255,255]:[255,220,0,255]),1,1),t.needsUpdate=!0})()),t.wrapS=t.wrapT=Tn,t.anisotropy=8,e&&(t.colorSpace=bt),sd[i]=t}var rd={},Em=i=>rd[i]??(rd[i]=Am(new vc().loadAsync(`datos/modelos/${i}/m.gltf`).then(e=>(e.scene.traverse(t=>{if(t.isMesh){t.castShadow=t.receiveShadow=!0;for(let n of[t.material.map,t.material.normalMap])n&&(n.anisotropy=4)}}),e.scene)).catch(()=>(console.warn("falta",i),new en)))),Rm=async(i=25e3)=>{let e=Date.now()+i;for(;bc.size&&Date.now()<e;)await Promise.race([Promise.all(bc),new Promise(t=>setTimeout(t,500))])},Nr=i=>()=>(i=Math.imul(i^i>>>15,1|i),i^=i+Math.imul(i^i>>>7,61|i),((i^i>>>14)>>>0)/4294967296),ad={};function b1(i,e,t,n){let s=t,r=Float32Array.from({length:s*s},n),a=new Float32Array(i*e),o=l=>l*l*(3-2*l);for(let l=0;l<e;l++)for(let c=0;c<i;c++){let u=c/i*s,h=l/e*s,d=u|0,f=h|0,p=o(u-d),x=o(h-f),g=(m,_)=>r[_%s*s+m%s];a[l*i+c]=(g(d,f)*(1-p)+g(d+1,f)*p)*(1-x)+(g(d,f+1)*(1-p)+g(d+1,f+1)*p)*x}return a}function od(i,e,t,n,s){let r=new Float32Array(i*e),a=.5,o=0;for(let l=0;l<n;l++){let c=b1(i,e,t<<l,s);for(let u=0;u<r.length;u++)r[u]+=c[u]*a;o+=a,a*=.5}for(let l=0;l<r.length;l++)r[l]/=o;return r}function M1(i,e,t,n,s){if(ad[i])return ad[i];let r=e,a=new Float32Array(r*r),o=document.createElement("canvas"),l=document.createElement("canvas"),c=document.createElement("canvas");o.width=o.height=l.width=l.height=c.width=c.height=r;let u=o.getContext("2d"),h=l.getContext("2d"),d=c.getContext("2d"),f=u.createImageData(r,r),p=h.createImageData(r,r),x=d.createImageData(r,r);for(let m=0,_=0;m<r;m++)for(let y=0;y<r;y++,_++){let[b,A,S,v,w]=t(y,m,_);a[_]=b,f.data.set([A,S,v,255],_*4),x.data.set([255,w*255,0,255],_*4)}for(let m=0,_=0;m<r;m++)for(let y=0;y<r;y++,_++){let b=(a[m*r+(y+r-1)%r]-a[m*r+(y+1)%r])*n,A=(a[(m+1)%r*r+y]-a[(m+r-1)%r*r+y])*n,S=1/Math.hypot(b,A,1);p.data.set([(b*S*.5+.5)*255,(A*S*.5+.5)*255,(S*.5+.5)*255,255],_*4)}u.putImageData(f,0,0),h.putImageData(p,0,0),d.putImageData(x,0,0);let g=[o,l,c].map((m,_)=>{let y=new qi(m);return y.wrapS=y.wrapT=Tn,y.anisotropy=8,_||(y.colorSpace=bt),y});return ad[i]={t:g,rep:s}}var wm={bloque(i,e){let t=od(i,i,24,5,e),n=8,s=4;return(r,a,o)=>{let l=a/i*n,c=l|0,u=r/i*s+c%2*.5,h=u-(u|0),d=l-c,f=Math.min(h*2,(1-h)*2,d,1-d)<.035,p=.86+(t[o]-.5)*.3;return f?[.2,176*p,178*p,176*p,.9]:[.6+t[o]*.4,216*p,218*p,214*p,.82]}},goma(i,e){let t=od(i,i,16,4,e),n=16;return(s,r,a)=>{let o=s/i*n%1-.5,l=r/i*n%1-.5,c=Math.hypot(o,l)<.3?1:0,u=.9+(t[a]-.5)*.3;return[c,66*u,74*u,78*u,.55+t[a]*.2]}},tela(i,e){let t=od(i,i,8,4,e);return(n,s,r)=>{let a=(Math.sin(n*.8)*Math.sin(s*.8)+1)*.5,o=.82+a*.16+(t[r]-.5)*.2;return[a*.6+t[r]*.4,235*o,235*o,235*o,.95]}}},S1={bloque:3,goma:3,tela:2},ld={};function z(i,e="#ffffff",t=1.6,n={}){let s=[i,e,t,JSON.stringify(n)].join();if(ld[s])return ld[s];let r;if(Tm[i]){let[a,o]=Tm[i],l=Ds(`materiales/${i}_arm`,!1);r=new tn({map:Ds(`materiales/${i}_color`),normalMap:Ds(`materiales/${i}_normal`,!1),roughnessMap:l,aoMap:l,aoMapIntensity:.8,roughness:o,color:e,...n}),r.userData.metros=a}else if(wm[i]){let{t:o}=M1(i,512,wm[i](512,Nr(i.length*7919+i.charCodeAt(1))),S1[i]);r=new tn({map:o[0],normalMap:o[1],roughnessMap:o[2],color:e,...n}),r.userData.metros=t}else r=new tn({color:e,roughness:{plastico:.45,metal:.32,mate:.85,pintado:.48,brillo:.12,vidrio:.05}[i]??.7,metalness:i==="metal"?.85:0,...n});return r.userData.k=s,ld[s]=r}function sn(i,e,t,n=0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d",{willReadFrequently:!0}),a=new qi(s);a.colorSpace=bt,a.anisotropy=8;let o=(c=t)=>{r.save(),c(r,i,e),r.restore(),a.needsUpdate=!0};o();let l=n?new tn({color:"#050607",emissive:"#ffffff",emissiveMap:a,emissiveIntensity:n,roughness:.25}):new tn({map:a,roughness:.7});return l.userData.unico=!0,l.userData.re=o,l}var T1={Float32Array,Int8Array,Uint8Array,Uint16Array,Int16Array},w1=new Ts;async function Lm(i){let e=await fetch(i);if(!e.ok)throw Error("No se pudo cargar "+i);let t=await e.arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r={};for(let[a,[o,l,c]]of Object.entries(s.bloques))r[a]=new T1[o](t,4+n+l,c);return[s,r]}var A1,E1=()=>A1??(A1=Lm("datos/personas/movimientos.bin")),cd=(i,e)=>new Promise(t=>w1.load("datos/personas/"+i+".webp",n=>{n.flipY=!0,e&&(n.colorSpace=bt),n.anisotropy=4,t(n)},void 0,()=>t(null))),Cm=matchMedia("(pointer: coarse)").matches?"":"_g",Pm=(i,e)=>{let t=new Float32Array(i*i),n=new Uint8Array(i*i*4);e(t,i);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=(c,u)=>t[(u+i)%i*i+(c+i)%i],l=(r*i+a)*4;n[l]=128+127*Math.max(-1,Math.min(1,o(a-1,r)-o(a+1,r))),n[l+1]=128+127*Math.max(-1,Math.min(1,o(a,r-1)-o(a,r+1))),n[l+2]=255*Math.max(0,Math.min(1,.5+t[r*i+a]*.5)),n[l+3]=255}let s=new Gi(n,i,i);return s.wrapS=s.wrapT=Tn,s.magFilter=Bt,s.minFilter=Fn,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s},hd,Nm,R1=()=>{hd??(hd=Pm(256,(i,e)=>{let t=7,n=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<1500;s++){let r=n()*e,a=n()*e,o=2+n()*3.5,l=.25+n()*.5;for(let c=-6;c<=6;c++)for(let u=-6;u<=6;u++){let h=Math.hypot(u,c)/o;h<1&&(i[(Math.floor(a)+c+e)%e*e+(Math.floor(r)+u+e)%e]-=l*(1-h*h))}}})),Nm??(Nm=Pm(128,(i,e)=>{for(let t=0;t<e;t++)for(let n=0;n<e;n++){let s=n/8*Math.PI,r=t/8*Math.PI,a=(Math.floor(n/8)+Math.floor(t/8))%2;i[t*e+n]=Math.abs(Math.sin(a?s:r))*.9}}))};function C1(i,e){R1(),i.onBeforeCompile=t=>{t.uniforms.poros={value:e?hd:Nm},t.uniforms.poros2={value:hd},t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D poros,poros2;float esPiel=0.;`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
void RE_Piel(const in IncidentLight L,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 C,const in PhysicalMaterial m,inout ReflectedLight r){
RE_Direct_Physical(L,P,N,V,C,m,r);float d=dot(N,L.direction),b=saturate(d);vec3 w=vec3(.34,.17,.12);
vec3 e=saturate((d+w)/((1.+w)*(1.+w)))-b*vec3(.86,.96,.98);r.directDiffuse+=max(e,vec3(0.))*esPiel*L.color*BRDF_Lambert(m.diffuseColor);}
#undef RE_Direct
#define RE_Direct RE_Piel`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
vec3 mPiel=texture2D(roughnessMap,vRoughnessMapUv).rgb;esPiel=mPiel.r;
vec3 fino=texture2D(poros,vMapUv*${e?"9.":"46."}).xyz,fino2=texture2D(poros2,vMapUv*${e?"23.":"14."}).xyz;`).replace("#include <normal_fragment_maps>",`vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;mapN.xy*=normalScale;
mapN.xy+=${e?"((fino.xy-.502)*.5+(fino2.xy-.502)*.35)*esPiel":"(fino.xy-.502)*.55*mPiel.b+(fino2.xy-.502)*.45*esPiel"};
normal=normalize(tbn*mapN);
${e?"roughnessFactor+=(.5-fino.z)*.22*esPiel;":"diffuseColor.rgb*=mix(1.,.82+.3*fino.z,mPiel.b);"}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float borde=1.-saturate(dot(normal,normalize(vViewPosition)));vec3 luz=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
reflectedLight.directDiffuse+=luz*(esPiel*vec3(.13,.06,.04)*borde*borde${e?"":"+mPiel.b*.55*pow(borde,3.)"});${e?"if(mPiel.g<.14&&vMapUv.x>.2&&vMapUv.y<.13){vec3 rr=reflect(-normalize(vViewPosition),normal);reflectedLight.directSpecular+=(luz+.04)*(smoothstep(.975,.992,dot(rr,normalize(vec3(-.35,.45,.82))))*5.+smoothstep(.985,.995,dot(rr,normalize(vec3(.4,.2,.9))))*1.2);}":""}`)},i.customProgramCacheKey=()=>"persona"+e}var ud={},P1=i=>ud[i]??(ud[i]=(async()=>{let[e,t]=await Lm(`datos/personas/${i}.bin`),n=new Mt,s=t.pos.length/3;n.setAttribute("position",new gt(t.pos,3)),n.setAttribute("normal",new gt(t.nor,3,!0)),n.setAttribute("uv",new gt(t.uv,2)),n.setAttribute("skinIndex",new gt(t.si,4));for(let a=0;a<t.sw.length;a+=4){let o=a,l=0;for(let c=a;c<a+4;c++)l+=t.sw[c],t.sw[c]>t.sw[o]&&(o=c);t.sw[o]+=255-l}n.setAttribute("skinWeight",new gt(t.sw,4,!0)),n.setIndex(new gt(t.idx,1)),n.morphTargetsRelative=!0,n.morphAttributes.position=e.morfos.map(a=>{let o=new Float32Array(s*3),l=t["mi_"+a],c=t["md_"+a];for(let u=0;u<l.length;u++)for(let h=0;h<3;h++)o[l[u]*3+h]=c[u*3+h]/1e3;return new gt(o,3)});let r=await Promise.all(e.grupos.map(async([a,o,l],c)=>{n.addGroup(o,l,c);let u=/_(head|body)$/.test(a),h=a.includes("head"),[d,f,p]=await Promise.all([a.includes("glasses")?null:cd(a+"_color"+(u?Cm:""),1),a.includes("opacity")?null:cd(a+"_normal"+(u?Cm:"")),u?cd(a+"_piel"):null]),x=new tn({map:d,normalMap:f,roughness:p?1:a.includes("helmet")?.3:.82,roughnessMap:p,metalness:0,envMapIntensity:h?.85:.65});return x.normalScale.setScalar(h?.9:1.1),a.includes("opacity")&&(x.alphaTest=.32,x.side=kt,x.roughness=.5),a==="f153_body"&&x.color.set("#b9bdc2"),a.includes("glasses")&&(x.color.set("#20242a"),x.transparent=!0,x.opacity=.35,x.roughness=.1),p&&f&&C1(x,h),x}));return{m:e,g:n,mats:r}})()),Mc=new It,Dr=new It,Sc=new I,Im=new I,I1=new I(0,1,0),Za=class i extends en{static async crea(e,t=1){let[{m:n,g:s,mats:r},[a,o]]=await Promise.all([P1(e),E1()]),l=new i;l.quien=e,l.mujer=/silvia|directora|rita|nora|doctora/.test(e);let c=new bi;c.name="Bip01",c.position.fromArray(n.raiz.t),c.quaternion.fromArray(n.raiz.q),l.cadera=n.raiz.t[1];let u=n.huesos.map(p=>{let x=new bi;return x.name=p.n,x.position.fromArray(p.t),x.quaternion.fromArray(p.q),x});n.huesos.forEach((p,x)=>(p.p<0?c:u[p.p]).add(u[x]));let h=new en;h.scale.setScalar(.01*t),l.add(h),h.add(c);let d=new vs(s,r);h.add(d),l.updateMatrixWorld(!0);let f=n.huesos.map(p=>new Be().fromArray(p.i));return d.bindMatrix.fromArray(n.bind),d.bindMatrixInverse.copy(d.bindMatrix).invert(),d.skeleton=new _s(u,f),d.frustumCulled=!1,d.castShadow=d.receiveShadow=!0,l.malla=d,l.h=Object.fromEntries(u.map(p=>[p.name,p])),l.h.Bip01=c,l.cabeza=l.h.Bip01_Head,l.alto=(n.caja[1][2]-n.caja[0][2])*.01*t,l.dic=Object.fromEntries(n.morfos.map((p,x)=>[p,x])),l.mix=new Ia(l),l.mm=a,l.md=o,l.clips={},l.pesos=new Map,l.gesto={},l.par=1+Math.random()*3,l.usa("idle_neutral_01"),l}clip(e){let t=(this.mujer?"f_":"m_")+e,n=this.mm.clips[t]?t:"m_"+e;if(this.clips[n])return this.clips[n];let s=this.mm.clips[n];if(!s)throw Error("falta el movimiento "+e);let[r,a,o,l,c]=s,u=this.mm.huesos,h=u.length,d=Float32Array.from({length:a+1},(m,_)=>_/a*o),f=[];u.forEach((m,_)=>{if(!this.h[m])return;let y=new Float32Array((a+1)*4);for(let b=0;b<=a;b++){let A=((r+b%a)*h+_)*4;for(let S=0;S<4;S++)y[b*4+S]=this.md.q[A+S]/32767}f.push(new $n(m+".quaternion",d,y))});let p=this.cadera/(this.mujer?92:89.6),x=new Float32Array((a+1)*3);for(let m=0;m<=a;m++)for(let _=0;_<3;_++)x[m*3+_]=this.md.r[(r+m%a)*3+_]/100*p;f.push(new ai("Bip01.position",d,x));let g=this.mix.clipAction(new Ei(n,o,f));return g.vel=Math.hypot(...l)*.01*p,this.clips[n]=g}usa(e,t=.35){if(this.actual===e)return;let n=this.clip(e);this.pesos.has(n)||(n.reset().play(),/walk|run/.test(e)||(n.time=Math.random()*3),this.pesos.set(n,this.accion?0:1)),this.accion=n,this.actual=e,this.fundido=t}funde(e){let t=0,n=e/Math.max(.05,this.fundido);for(let[s,r]of this.pesos){let a=s===this.accion?Math.min(1,r+n):r-n;a<=0&&s!==this.accion?(s.stop(),this.pesos.delete(s)):(this.pesos.set(s,a),t+=a)}for(let[s,r]of this.pesos)s.setEffectiveWeight(t>0?r/t:1)}mira(e){this.objetivo=e}ojos(e=new I){return this.cabeza.getWorldPosition(e),e.y+=.07,e}cara(e){this.gesto=e||{}}paso(e,t=0){this.funde(e),this.mix.update(e),this.updateMatrixWorld(!0);let n=0,s=0;if(this.objetivo&&!this.acostado){let u=this.objetivo.isPersona?this.objetivo.ojos(Sc):Sc.copy(this.objetivo);this.ojos(Im),u.sub(Im);let h=Math.atan2(u.x,u.z)-this.rotation.y;n=mn.clamp(Math.atan2(Math.sin(h),Math.cos(h)),-1,1),Math.abs(Math.atan2(Math.sin(h),Math.cos(h)))>2&&(n=0),s=mn.clamp(-Math.atan2(u.y,Math.hypot(u.x,u.z)),-.35,.5)}if(this.ga=mn.damp(this.ga||0,n*.75,5,e),this.gb=mn.damp(this.gb||0,s*.6,5,e),Math.abs(this.ga)+Math.abs(this.gb)>.003){let u=this.cabeza;u.getWorldQuaternion(Mc),Dr.setFromAxisAngle(I1,this.ga),Mc.premultiply(Dr),Sc.set(Math.cos(this.rotation.y+this.ga),0,-Math.sin(this.rotation.y+this.ga)),Dr.setFromAxisAngle(Sc,this.gb),Mc.premultiply(Dr),u.parent.getWorldQuaternion(Dr).invert(),u.quaternion.copy(Dr.multiply(Mc)),u.updateMatrixWorld(!0)}let r=performance.now()/1e3,a=this.malla.morphTargetInfluences,o=this.dic,l=(u,h,d=14)=>{a[o[u]]=mn.damp(a[o[u]],h,d,e)};this.par-=e,this.par<-.16&&(this.par=1.8+Math.random()*3.6),a[o.pestaneo]=this.par<0?Math.sin(-this.par/.16*Math.PI):this.gesto.cerrados||0;let c=(u,h)=>.5+.5*Math.sin(r*u+h);l("a",t*(.35+.5*c(17,0)),22),l("e",t*.5*c(11,2),22),l("o",t*.5*c(8.3,4),22),l("m",t>.05?.25*c(13,1)*(1-t):0,22);for(let u of["sonrisa","cejas","enojo","tristeza"])l(u,(this.gesto[u]||0)*(u==="cejas"&&t?.7+.5*c(2.1,0):1),4)}};Za.prototype.isPersona=!0;var Tc=class{constructor(){this.mudo=Ki("ss.mudo")==="1",this.voces={},this.cache={},fetch("voces/voces.json").then(e=>e.ok?e.json():{}).then(e=>{this.voces=e}).catch(()=>{})}abre(){if(this.c){this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.sal=t.createGain(),this.sal.gain.value=this.mudo?0:1,this.sal.connect(t.destination),this.amb=t.createGain(),this.amb.connect(this.sal),this.mus=t.createGain(),this.mus.gain.value=.05,this.mus.connect(this.sal);let n=t.createBuffer(1,t.sampleRate*3,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.ruido=n,this.an=t.createAnalyser(),this.an.fftSize=512,this.an.connect(this.sal),this.dat=new Uint8Array(256),this.pend&&this.ambiente(this.pend),this.pendM&&this.musica(this.pendM)}pausa(e){this.c&&(e?this.c.suspend():this.c.resume()).catch(()=>{})}calla(e){this.mudo=e,Zi("ss.mudo",e?"1":"0"),this.c&&this.sal.gain.setTargetAtTime(e?0:1,this.c.currentTime,.05)}banda(e,t,n,s,r=this.amb){let a=this.c.createBufferSource();a.buffer=this.ruido,a.loop=!0;let o=this.c.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let l=this.c.createGain();return l.gain.value=s,a.connect(o).connect(l).connect(r),a.start(),this.nodos.push(a),l}tono(e,t,n="sine"){let s=this.c.createOscillator(),r=this.c.createGain();return s.type=n,s.frequency.value=e,r.gain.value=t,s.connect(r).connect(this.amb),s.start(),this.nodos.push(s),r}ambiente(e){this.pend=e,this.c&&((this.nodos||[]).forEach(t=>t.stop()),clearInterval(this.tic),this.nodos=[],e==="lluvia"?(this.banda("highpass",1400,.3,.07),this.banda("lowpass",500,.3,.12)):e==="calle"?(this.banda("lowpass",320,.3,.05),this.tic=setInterval(()=>{Math.random()<.5&&this.pajaro()},2600)):e==="sala"?(this.banda("bandpass",420,.6,.07),this.tono(98,.012,"triangle"),this.tono(147,.006)):e==="hospital"?(this.banda("lowpass",260,.3,.05),this.tic=setInterval(()=>this.pip(880,.05,.018),1150)):e==="noche"?(this.banda("lowpass",200,.3,.05),this.tic=setInterval(()=>{for(let t=0;t<4;t++)setTimeout(()=>this.pip(4300,.03,.006),t*60)},1500)):this.banda("lowpass",180,.3,.035))}pip(e,t=.08,n=.05,s="sine"){if(!this.c)return;let r=this.c.currentTime,a=this.c.createOscillator(),o=this.c.createGain();a.type=s,a.frequency.value=e,o.gain.setValueAtTime(0,r),o.gain.linearRampToValueAtTime(n,r+.008),o.gain.exponentialRampToValueAtTime(1e-4,r+t+.04),a.connect(o).connect(this.sal),a.start(r),a.stop(r+t+.06)}pajaro(){let e=2400+Math.random()*1400;for(let t=0;t<3;t++)setTimeout(()=>this.pip(e+t*220,.05,.008),t*90)}golpe(e,t,n){if(!this.c)return;let s=this.c.currentTime,r=this.c.createBufferSource(),a=this.c.createBiquadFilter(),o=this.c.createGain();r.buffer=this.ruido,a.type="lowpass",a.frequency.value=e,o.gain.setValueAtTime(n,s),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a).connect(o).connect(this.sal),r.start(s,Math.random()*2),r.stop(s+t)}pasoPie(e){this.golpe(e?900:420,.09,.09)}bien(){this.pip(660,.09,.06),setTimeout(()=>this.pip(990,.14,.06),90)}mal(){this.pip(196,.2,.07,"triangle")}toca(){this.pip(1250,.025,.025)}trueno(){this.golpe(130,3.2,.75)}musica(e){this.pendM=e,this.c&&((this.mn||[]).forEach(([t,n])=>{n.gain.setTargetAtTime(0,this.c.currentTime,1.5),t.stop(this.c.currentTime+6)}),this.mn=(e||[]).flatMap((t,n)=>[1,1.004].map(s=>{let r=this.c.createOscillator(),a=this.c.createGain(),o=this.c.createOscillator(),l=this.c.createGain();return r.type=n?"sine":"triangle",r.frequency.value=t*s,a.gain.value=0,a.gain.setTargetAtTime(.32,this.c.currentTime,4),o.frequency.value=.05+n*.017,l.gain.value=.14,o.connect(l).connect(a.gain),o.start(),r.connect(a).connect(this.mus),r.start(),[r,a]})))}clave(e,t){let n=2166136261;for(let s of e+"|"+t)n=Math.imul(n^s.codePointAt(0),16777619);return(n>>>0).toString(36)}async voz(e,t){let n=this.clave(e,t);if(this.corta(),!this.c||this.mudo||!this.voces[n])return null;try{this.precarga(e,t);let s=await Promise.race([this.cache[n],new Promise(o=>setTimeout(o,3e3))]);if(!s)return null;let r=this.c.createBufferSource();r.buffer=s,r.connect(this.an),this.act=r;let a=new Promise(o=>{r.onended=o});return r.start(),{dur:s.duration,fin:a}}catch(s){return delete this.cache[n],console.warn("voz",s),null}}precarga(e,t){let n=this.clave(e,t);this.c&&!this.mudo&&this.voces[n]&&!this.cache[n]&&(this.cache[n]=fetch("voces/"+n+".mp3").then(s=>s.arrayBuffer()).then(s=>this.c.decodeAudioData(s)).catch(()=>(delete this.cache[n],null)))}corta(){try{this.act?.stop()}catch{}this.act=null}boca(){if(!this.act)return 0;this.an.getByteTimeDomainData(this.dat);let e=0;for(let t of this.dat)e+=(t-128)**2;return Math.min(1,Math.sqrt(e/256)/26)}};var Ur={si:!1},Ji=i=>new Promise(e=>{let t=i,n=setInterval(()=>{!Ur.si&&(t-=25)<=0&&(clearInterval(n),e())},25)}),jt=i=>document.querySelector(i),Us=()=>new I,Qa=mn.damp,L1={teo12:"Teo",teo16:"Teo",teo:"Teo",osvaldo:"Osvaldo",silvia:"Silvia, la mam\xE1",directora:"La directora",rita:"Rita, jefa de calle",ramiro:"Ramiro, el due\xF1o",nora:"Nora, administraci\xF3n",doctora:"La doctora Vidal",cliente:"Don Julio, el vecino"},wc=class{constructor(){this.M=new xc(jt("#mundo")),this.son=new Tc,this.gente={},this.pos=Us(),this.vel=0,this.gi=0,this.inc=.12,this.te={},this.pal={x:0,y:0},this.camP=Us(),this.camM=Us(),this.f={},this.reloj=new La,this.rap=1,this.controles(),this.M.R.setAnimationLoop(()=>this.cuadro())}async lugar(e,t={},{aspecto:n,amb:s="",musica:r,reflejo:a=.55}={}){await this.M.funde(1,this.L?550:10),this.planoA=null,this.quitaMarcas(),this.cam0=!0,jt("#carga").hidden=!1,await Ji(30);for(let l of Object.values(this.gente))this.M.S.remove(l);this.gente={},this.yoP=null,this.L&&(this.M.S.remove(this.L.o.g),this.L.o.tira()),this.M.vivos.clear();let o=this.L=e(t);if(t.relleno&&(o.relleno=t.relleno),o.o.cierra(),await Rm(),this.L!==o)return o;this.M.S.add(o.o.g),this.M.S.fog=o.niebla?new aa(...o.niebla):null,this.M.S.background=new Ae(o.niebla?o.niebla[0]:"#0b0d10");for(let l of o.o.vivos)this.M.vivos.add((c,u)=>l(c,u,this));return this.M.aspecto(n),this.M.S.traverse(l=>{l.isLight&&l.castShadow&&this.M.n>1&&l.shadow.mapSize.set(1024,1024)}),this.M.refleja(new I(...o.medio),a),this.son.ambiente(s),r&&this.son.musica(r),this.gi=0,this.hechoGrilla=null,o}frena(e){Ur.si=e,this.te={},this.sueltaPalanca(),this.son.pausa(e)}get quieto(){return Ur.si}async listo(){let e=this.L;this.cam0=!0,this.cuadroCam(1),this.M.R.compile(this.M.S,this.M.cam),await Ji(60),this.L===e&&(jt("#carga").hidden=!0,await this.M.funde(0,900))}async persona(e,t,n,s=0,r,a=0){let o=this.gente[e]=await Za.crea(e,e==="teo16"?.96:1);return o.position.set(t,a,n),o.rotation.y=s,o.meta=s,r&&o.usa(r),o.reposo=r||"idle_neutral_01",this.M.S.add(o),o.paso(.01),o}async yo(e,t,n,s=0){let r=await this.persona(e,t,n,s);return this.yoP=r,this.pos=r.position,this.gi=s+Math.PI,this.inc=.1,r}controles(){addEventListener("keydown",o=>{if(o.target.closest?.("input,select")||Ur.si)return;let l=o.key.toLowerCase();if(o.repeat&&(l==="enter"||l===" ")){o.preventDefault();return}if(this.te[l]=1,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(l)&&!o.target.closest("button")&&o.preventDefault(),!o.repeat&&this.cerca&&(l==="e"||l==="enter"&&!o.target.closest("button"))){this.cerca();return}(l===" "||l==="enter"||l==="e")&&!o.repeat&&this.sigue&&!o.target.closest("button")&&this.sigue(),/^[1-9]$/.test(l)&&!jt("#eleccion").hidden&&document.querySelectorAll("#opciones button")[l-1]?.click()}),addEventListener("keyup",o=>{this.te[o.key.toLowerCase()]=0}),addEventListener("blur",()=>{this.te={}});let e=jt("#mundo"),t=null;e.addEventListener("pointerdown",o=>{t=[o.clientX,o.clientY],e.setPointerCapture(o.pointerId),this.sigue&&this.sigue()}),e.addEventListener("pointermove",o=>{!t||!this.libre||(this.gi-=(o.clientX-t[0])*.0055,this.inc=mn.clamp(this.inc+(o.clientY-t[1])*.004,-.35,.75),t=[o.clientX,o.clientY],this.quietaCam=1.5)});for(let o of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(o,()=>{t=null});let n=jt("#palanca"),s=n.firstElementChild,r=null,a=o=>{let l=n.getBoundingClientRect(),c=(o.clientX-l.left-l.width/2)/42,u=(o.clientY-l.top-l.height/2)/42,h=Math.hypot(c,u);h>1&&(c/=h,u/=h),this.pal={x:c,y:u},s.style.transform=`translate(${c*38}px,${u*38}px)`};n.addEventListener("pointerdown",o=>{r=o.pointerId,n.setPointerCapture(r),a(o)}),n.addEventListener("pointermove",o=>{o.pointerId===r&&a(o)}),this.sueltaPalanca=()=>{r=null,this.pal={x:0,y:0},s.style.transform=""};for(let o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,this.sueltaPalanca)}choca(e,t=.24){for(let[s,r,a,o]of this.L.o.choques){let l=Math.max(s,Math.min(a,e.x)),c=Math.max(r,Math.min(o,e.z)),u=e.x-l,h=e.z-c,d=Math.hypot(u,h);if(d<t)if(d>1e-5)e.x=l+u/d*t,e.z=c+h/d*t;else{let f=[e.x-s,a-e.x,e.z-r,o-e.z],p=f.indexOf(Math.min(...f));p<2?e.x=p?a+t:s-t:e.z=p>2?o+t:r-t}}for(let s of Object.values(this.gente))if(s!==this.yoP&&s.visible){let r=e.x-s.position.x,a=e.z-s.position.z,o=Math.hypot(r,a);o<.5&&o>1e-4&&(e.x=s.position.x+r/o*.5,e.z=s.position.z+a/o*.5)}let n=this.L.o.lim;n&&(e.x=Math.max(n[0],Math.min(n[2],e.x)),e.z=Math.max(n[1],Math.min(n[3],e.z)))}camino(e,t,n=this.yoP){let s=this.L.o.lim,r=.2,a=Math.ceil((s[2]-s[0])/r)+1,o=Math.ceil((s[3]-s[1])/r)+1,l=new Uint8Array(a*o),c=Us();for(let A=0;A<o;A++)for(let S=0;S<a;S++){let v=s[0]+S*r,w=s[1]+A*r;for(let[N,P,D,R]of this.L.o.choques)if(v>N-.26&&v<D+.26&&w>P-.26&&w<R+.26){l[A*a+S]=1;break}for(let N of Object.values(this.gente))N!==n&&N.visible&&Math.hypot(v-N.position.x,w-N.position.z)<.54&&(l[A*a+S]=1)}let u=(A,S)=>{let v=-1,w=1e9,N=Math.round((A-s[0])/r),P=Math.round((S-s[1])/r);for(let D=0;D<14&&v<0;D++)for(let R=Math.max(0,P-D);R<=Math.min(o-1,P+D);R++)for(let C=Math.max(0,N-D);C<=Math.min(a-1,N+D);C++){let U=R*a+C,B=(C-N)**2+(R-P)**2;!l[U]&&B<w&&(w=B,v=U)}return v},h=u(n.position.x,n.position.z),d=u(e,t);if(h<0||d<0)return[[e,t]];let f=new Int32Array(a*o).fill(-1),p=new Float32Array(a*o).fill(1e9),x=[[0,d]];p[d]=0;let g=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]],m=[[d]];for(let A=0;A<m.length;A++)for(let S of m[A]||[]){if(S===h){A=1e9;break}if(Math.round(p[S]*5)<A)continue;let v=S%a,w=S/a|0;for(let[N,P,D]of g){let R=v+N,C=w+P;if(R<0||C<0||R>=a||C>=o)continue;let U=C*a+R;if(l[U]||N&&P&&(l[w*a+R]||l[C*a+v]))continue;let B=p[S]+D;if(B<p[U]-1e-4){p[U]=B,f[U]=S;let W=Math.round(B*5);(m[W]??(m[W]=[])).push(U)}}}let _=[],y=h,b=0;for(;y>=0&&y!==d&&b++<4e3;)y=f[y],y>=0&&_.push([s[0]+y%a*r,s[1]+(y/a|0)*r]);return _.length?_:[[e,t]]}anda(e){let t=this.yoP;if(!t)return;let n=0,s=0,r=this.te.shift;this.libre&&(n=(this.te.d||this.te.arrowright?1:0)-(this.te.a||this.te.arrowleft?1:0)+this.pal.x,s=(this.te.s||this.te.arrowdown?1:0)-(this.te.w||this.te.arrowup?1:0)+this.pal.y);let a=Math.hypot(n,s),o=null,l=0;if(Math.hypot(this.pal.x,this.pal.y)>.93&&(r=1),a>.15)this.ruta=null,this.destino=null,o=Math.atan2(n,s)+this.gi,l=Math.min(1,a);else if(this.ruta){this.destino?.gente&&Math.hypot(this.destino.x-t.position.x,this.destino.z-t.position.z)<1.2&&(this.ruta=[]);let h=d=>Math.hypot(d[0]-t.position.x,d[1]-t.position.z);for(;this.ruta.length>1&&h(this.ruta[1])<=h(this.ruta[0])+.05;)this.ruta.shift();for(;this.ruta.length&&h(this.ruta[0])<.28;)this.ruta.shift();if(this.ruta.length){let d=this.ruta[Math.min(2,this.ruta.length-1)];o=Math.atan2(d[0]-t.position.x,d[1]-t.position.z),l=1,r=this.ruta.length>22,this.trab=(this.trab||0)+e,this.trab>.8&&(this.ult&&this.ult.distanceTo(t.position)<.12&&this.ruta.shift(),this.ult=t.position.clone(),this.trab=0)}else{let d=this.alLlegar;this.ruta=null,this.alLlegar=null,d?.()}}let c=t.quien==="teo12"?.85:1,u=(r?3.1:1.55)*c*l;if(this.vel=Qa(this.vel,o===null?0:u,this.libre?9:16,e),o!==null){let h=Math.atan2(Math.sin(o-t.rotation.y),Math.cos(o-t.rotation.y));if(t.rotation.y+=h*Math.min(1,e*9),this.vel*=1-Math.min(1,e*7)*Math.min(1,Math.abs(h)/1.6),t.meta=t.rotation.y,this.quietaCam>0)this.quietaCam-=e;else{let d=Math.atan2(Math.sin(t.rotation.y+Math.PI-this.gi),Math.cos(t.rotation.y+Math.PI-this.gi));Math.abs(d)<2.5&&(this.gi+=d*Math.min(1,e*1.1))}}if(this.vel>.12){if(this.libre){let h=this.vel>(t.actual==="run_neutral"?2:2.4)?"run_neutral":"walk_neutral_01";t.usa(h,.22),t.accion.setEffectiveTimeScale(this.vel/Math.max(.5,t.accion.vel))}t.position.x+=Math.sin(t.rotation.y)*this.vel*e,t.position.z+=Math.cos(t.rotation.y)*this.vel*e,this.choca(t.position),this.pie=(this.pie||0)+this.vel*e,this.pie>(this.vel>2.2?1.1:.66)&&(this.pie=0,this.son.pasoPie(this.L.afuera))}else/walk|run/.test(t.actual)&&t.usa(t.reposo,.3)}camina(e,t,n,{ry:s,corre:r=!1}={}){let a=this.gente[e];return this.prueba?(a.position.set(t,0,n),s!==void 0&&(a.rotation.y=a.meta=s),Promise.resolve()):new Promise(o=>{a.viaje={ruta:this.camino(t,n,a),v:r?2.9:1.35,t:0,ok:()=>{a.viaje=null,a.usa(a.reposo,.3),s!==void 0&&(a.meta=s),o()}}})}lleva(e,t){let n=e.viaje,s=h=>Math.hypot(h[0]-e.position.x,h[1]-e.position.z);for(n.t+=t;n.ruta.length>1&&s(n.ruta[1])<=s(n.ruta[0])+.05;)n.ruta.shift();for(;n.ruta.length&&s(n.ruta[0])<.2;)n.ruta.shift();let r=this.yoP,a=r&&Math.hypot(r.position.x-e.position.x,r.position.z-e.position.z)<1.25&&n.ruta.length<9;if(!n.ruta.length||n.t>14||a){n.ok();return}let o=n.ruta[Math.min(2,n.ruta.length-1)],l=Math.atan2(o[0]-e.position.x,o[1]-e.position.z),c=Math.atan2(Math.sin(l-e.rotation.y),Math.cos(l-e.rotation.y));e.rotation.y+=c*Math.min(1,t*8),e.meta=e.rotation.y;let u=n.v*(1-.7*Math.min(1,Math.abs(c)/1.6));e.usa(n.v>2?"run_neutral":"walk_neutral_01",.25),e.accion.setEffectiveTimeScale(u/Math.max(.5,e.accion.vel)),e.position.x+=Math.sin(e.rotation.y)*u*t,e.position.z+=Math.cos(e.rotation.y)*u*t}async hace(e,t=1600,n){let s=n?this.gente[n]:this.yoP;s&&(s.usa(e,.35),await this.espera(t),s.actual===e&&s.usa(s.reposo,.4))}despeja(e,t,n=this.yoP){let s=t.clone().sub(e),r=s.length(),a=1,o=this.L.o.lim;for(let[l,c,u]of[["x",0,2],["z",1,3]])if(!this.L.afuera){let h=o[c],d=o[u];t[l]<h&&s[l]<0&&(a=Math.min(a,(h-e[l])/s[l])),t[l]>d&&s[l]>0&&(a=Math.min(a,(d-e[l])/s[l]))}t.y>o[4]&&(a=Math.min(a,(o[4]-e.y)/s.y)),t.y<.25&&s.y<0&&(a=Math.min(a,(.25-e.y)/s.y));for(let[l,c,u,h,d]of this.L.o.tapan){let f=0,p=1;for(let[x,g,m,_]of[[e.x,s.x,l-.12,u+.12],[e.z,s.z,c-.12,h+.12]])if(Math.abs(g)<1e-6)(x<m||x>_)&&(f=2);else{let y=(m-x)/g,b=(_-x)/g;f=Math.max(f,Math.min(y,b)),p=Math.min(p,Math.max(y,b))}f<p&&f>.02&&Math.min(e.y+s.y*f,e.y+s.y*p)<d&&(a=Math.min(a,f))}for(let l of Object.values(this.gente))if(l!==n&&l.visible&&!l.acostado){let c=e.x-l.position.x,u=e.z-l.position.z,h=s.x*s.x+s.z*s.z,d=c*s.x+u*s.z,f=c*c+u*u-.1,p=d*d-h*f;if(f>0&&p>0&&h>1e-6){let x=(-d-Math.sqrt(p))/h;x>0&&x<a&&e.y+s.y*x<l.position.y+l.alto+.1&&(a=x)}}return a=Math.max(.12,a-.06/Math.max(r,.1)),[e.clone().addScaledVector(s,Math.min(1,a)),a]}plano(e,t,n=1.35){let s=h=>h.acostado?h.ojos(Us()):h.position.clone().setY(h.position.y+h.alto*.94),r=s(e);r.y-=.1;let o=(t?s(t):r.clone().add(new I(Math.sin(e.rotation.y),0,Math.cos(e.rotation.y)).multiplyScalar(1.4))).clone().sub(r).setY(0);o.length()<.1&&o.set(Math.sin(e.rotation.y),0,Math.cos(e.rotation.y)),o.normalize();let l=new I(o.z,0,-o.x),c=null;for(let h of[this.ladoC||1,-(this.ladoC||1)]){let d=r.clone().addScaledVector(o,n*.86).addScaledVector(l,h*n*.56);d.y+=.04;let[f,p]=this.despeja(r,d,e),x=p+(h===(this.ladoC||1)?.15:0);(!c||x>c.n)&&(c={n:x,c:f,s:h})}this.ladoC=c.s;let u=Us().crossVectors(new I(0,1,0),c.c.clone().sub(r)).normalize();this.planoA={p:c.c,m:r.clone().addScaledVector(u,0)}}mira(e,t,n=2.2){this.planoA={p:new I(...e),m:new I(...t),vel:n}}suelta(){this.planoA=null}cuadroCam(e){let t=this.M.cam,n,s,r=3.4;if(this.planoA)({p:n,m:s}=this.planoA),r=this.planoA.vel||3;else if(this.yoP){this.libre||(this.gi+=e*.07);let f=this.yoP,p=f.position.clone(),x=this.L.afuera,g=(x?3.3:2.35)*(innerWidth<innerHeight?1.25:1);p.y+=f.alto*.88;let m=new I(Math.cos(this.gi),0,-Math.sin(this.gi));p.addScaledVector(m,.28);let _=p.clone().add(new I(Math.sin(this.gi)*Math.cos(this.inc),Math.sin(this.inc),Math.cos(this.gi)*Math.cos(this.inc)).multiplyScalar(g));[n]=this.despeja(p,_),s=p.clone(),s.y-=.06,r=9}else n=new I(...this.L.medio).add(new I(2,.4,2)),s=new I(...this.L.medio);this.cam0&&(this.camP.copy(n),this.camM.copy(s),this.cam0=!1);let a=this.velC=Qa(this.velC??r,r,2.5,e);for(let f of["x","y","z"])this.camP[f]=Qa(this.camP[f],n[f],a,e),this.camM[f]=Qa(this.camM[f],s[f],a*1.15,e);let o=.9*Math.min(.9,Math.hypot(n.x-s.x,n.z-s.z)),l=this.camP.x-this.camM.x,c=this.camP.z-this.camM.z,u=Math.hypot(l,c);u>1e-4&&u<o&&(this.camP.x=this.camM.x+l/u*o,this.camP.z=this.camM.z+c/u*o),this.M.relleno.intensity=Qa(this.M.relleno.intensity,this.planoA&&this.habla!==void 0?this.L.relleno??2.6:0,3,e);let h=this.M.tiempo,d=this.planoA?.006:.003;t.position.copy(this.camP),t.position.x+=Math.sin(h*.7)*d,t.position.y+=Math.sin(h*.9+1)*d,t.lookAt(this.camM);for(let f of Object.values(this.gente)){let p=t.position.y-f.position.y;f.malla.visible=f.acostado||p>f.alto+.3||Math.hypot(t.position.x-f.position.x,t.position.z-f.position.z)>.42}}cuadro(){let e=this.reloj.getDelta(),t=Ur.si?0:Math.min(.05,e);if(this.L){this.anda(t);let n=this.con,s=this.yoP;if(n&&s&&!n.fijo&&!this.libre){let a=s.position.x-n.position.x,o=s.position.z-n.position.z,l=Math.hypot(a,o)||.01;if(l<1.12){let c=Math.min(1.12-l,t*1.6);s.position.x+=a/l*c,s.position.z+=o/l*c,this.choca(s.position)}}let r=this.son.boca();for(let a of Object.values(this.gente)){if(a.viaje&&this.lleva(a,t),a!==this.yoP||!this.libre){let o=Math.atan2(Math.sin(a.meta-a.rotation.y),Math.cos(a.meta-a.rotation.y));a.rotation.y+=o*Math.min(1,t*5)}a.paso(t,a===this.habla?this.son.act?r:this.finge?.55:0:0)}this.cuadroCam(t),this.marca()}this.M.cuadro(t,e)}quitaMarcas(){for(let e of this.objs||[])e.el.remove();this.objs=[],this.destino=null,this.cerca=null}marca(){this.cerca=null;let e=1e9,t=[];for(let n of this.objs||[]){let s=n.el;if(s.hidden=!this.libre,!this.libre)continue;let r=Us().set(n.x,n.y,n.z),a=Math.hypot(this.pos.x-n.x,this.pos.z-n.z),o=a<n.r;r.project(this.M.cam);let l=r.z>1,c=mn.clamp(l?-r.x:r.x,-.8,.8),u=mn.clamp(l?-1:r.y,-.35,.62);c=(c+1)/2*innerWidth,u=(1-u)/2*innerHeight;let h=s.offsetWidth/2;c=Math.max(h+8,Math.min(innerWidth-h-8,c));for(let f of t)Math.abs(f[0]-c)<f[2]+h&&Math.abs(f[1]-u)<50&&(u=f[1]-52);t.push([c,u,h]),s.style.transform=`translate(-50%,-50%) translate(${c}px,${u}px)`,o&&a<e?(e=a,this.cerca=n.ya,n.el.style.zIndex=2):n.el.style.zIndex="",s.classList.toggle("cerca",o);let d=o?n.texto:`${n.texto} \xB7 ${a.toFixed(0)} m`;s.dataset.t!==d&&(s.dataset.t=d,s.querySelector("span").textContent=d)}}ve(e,t,n,s={}){return this.busca(n||t,[{p:e,t,...s}])}busca(e,t,n=t.length){this.quitaMarcas();let s=0,r=()=>{this.meta(t.length>1?`${e} \xB7 ${s} de ${n}`:e),this.libre=!0,this.suelta(),document.body.classList.add("libre"),jt("#cine").classList.remove("si")};return r(),new Promise(a=>{for(let o of t){let l=this.gente[o.p],c=Array.isArray(o.p)?o.p:this.L.puntos[o.p]||[l.position.x,l.position.z],u=document.createElement("button");u.className="marca",u.innerHTML="<i></i><kbd>E</kbd><span></span>",u.hidden=!0,jt("#marcas").append(u);let h={x:c[0],y:o.y??1.25,z:c[1],texto:o.t,r:o.r??(l?1.35:1.15),gente:!!l&&!l.acostado,el:u};h.ya=async()=>{!this.objs.includes(h)||!this.libre||(this.objs.splice(this.objs.indexOf(h),1),u.remove(),this.libre=!1,this.sueltaPalanca(),this.ruta=null,this.alLlegar=null,this.destino=null,document.body.classList.remove("libre"),this.son.toca(),s++,o.hace&&(l||(this.yoP.meta=Math.atan2(h.x-this.pos.x,h.z-this.pos.z)),await this.hace(o.hace,o.ms)),o.fn&&(await o.fn(),this.finCharla()),s>=n?(this.quitaMarcas(),a()):r())},u.onclick=()=>{u.blur(),Math.hypot(this.pos.x-h.x,this.pos.z-h.z)<h.r?h.ya():(this.destino=h,this.ruta=this.camino(h.x,h.z),this.alLlegar=h.ya)},this.objs.push(h)}})}meta(e){let t=jt("#meta");t.hidden=!e,t.textContent=e||""}encara(e,t){e.fijo||(e.meta=Math.atan2(t.position.x-e.position.x,t.position.z-e.position.z))}async di(e,t,{gesto:n="neutral",cara:s,a:r,plano:a=!0,cam:o}={}){if(this.saltando)return;let l=this.gente[e],c=r?this.gente[r]:l===this.yoP?this.con:this.yoP;if(document.body.classList.remove("libre"),this.libre=!1,jt("#cine").classList.add("si"),l){if(l!==this.yoP&&(this.con=l),c&&c!==l&&(this.encara(l,c),this.encara(c,l),l.mira(c),c.mira(l),c.fijo||c.usa("gestic_listen_neutral_01",.5)),l.cara(s||{neutral:{cejas:.25},nervous:{cejas:.5,tristeza:.15},sad:{cejas:.45,tristeza:.28},angry:{enojo:.75,tristeza:.15},relaxed:{sonrisa:.4}}[n]),!l.fijo)try{l.usa(`gestic_talk_${n}_01`,.45)}catch{l.usa("gestic_talk_neutral_01")}this.habla=l,o?(this.mira(...o),this.planoA.vel=3):a&&this.plano(l,c!==l?c:null)}let u=jt("#dialogo"),h=u.querySelector("p");u.hidden=!1,u.classList.toggle("piensa",!l),u.querySelector("b").textContent=l?L1[e]:"",h.textContent="";let d=l?await this.son.voz(e,t):null;this.finge=!d;let f=[...t],p=d?Math.max(12,d.dur*1e3/f.length*.82):24,x=0,g=!1;await new Promise(m=>{let _=()=>{clearInterval(y),this.sigue=null,m()},y=setInterval(()=>{Ur.si||(x+=this.rap,h.textContent=f.slice(0,x).join(""),x>=f.length&&(clearInterval(y),this.finge=!1,(d?Promise.race([d.fin,Ji(d.dur*1e3+2500)]).then(()=>Ji(420)):Ji(this.prueba?1:1100+f.length*38)).then(()=>{g||(g=!0,_())})))},this.prueba?1:p);this.sigue=()=>{if(x<f.length&&!d){x=f.length;return}g=!0,_()}}),this.son.corta(),this.habla=null,this.finge=!1,l&&!l.fijo&&l.usa("gestic_listen_neutral_01",.5)}piensa(e){return this.di("",e)}async charla(e){e.forEach(([t,n])=>this.son.precarga(t,n));for(let[t,n,s,r]of e)await this.di(t,n,{gesto:s,...r})}finCharla(){jt("#dialogo").hidden=!0,jt("#cine").classList.remove("si");for(let e of Object.values(this.gente))e.mira(null),e.cara(null),e.fijo||e.usa(e.reposo,.5);this.con=null}elige(e,t){document.body.classList.remove("libre"),this.libre=!1,jt("#dialogo").hidden=!0,jt("#cine").classList.add("si");let n=jt("#eleccion"),s=jt("#opciones");n.hidden=!1,n.querySelector("h2").textContent=e,s.replaceChildren();let r=performance.now()+(this.prueba?0:450);return new Promise(a=>t.forEach(([o,l,c],u)=>{let h=document.createElement("button");h.innerHTML=`<kbd>${u+1}</kbd><span><b></b><small></small></span>`,h.querySelector("b").textContent=o,h.querySelector("small").textContent=c||"",h.onclick=()=>{performance.now()<r||(this.son.toca(),n.hidden=!0,a(l))},s.append(h),u||setTimeout(()=>{h.isConnected&&!n.hidden&&h.focus({preventScroll:!0})},450)}))}aviso(e){let t=jt("#aviso");t.textContent=e,t.classList.add("si"),clearTimeout(this.av),this.av=setTimeout(()=>t.classList.remove("si"),4200)}async titulo(e,t,n){this.meta(""),jt("#dialogo").hidden=!0;let s=jt("#titulo");s.querySelector("small").textContent=e,s.querySelector("h1").textContent=t,s.querySelector("p").textContent=n,s.classList.add("si"),await Ji(this.prueba?30:3400),s.classList.remove("si"),await Ji(this.prueba?10:700)}espera(e){return Ji(this.prueba?5:e)}trueno(){this.son.trueno()}};var Pc={};Wd(Pc,{calle:()=>Rc,escritorio:()=>Ec,escuela:()=>gd,hospital:()=>Cc,pieza:()=>pd,secuestro:()=>Um,servidores:()=>xd,sol:()=>eo,taller:()=>md});var Ja=new I;function zn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let c=.5*a/(a+o),u=1-Ja.angleTo(i)/l;return Math.sign(Ja[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ac=class i extends vn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new I,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[_+0]=zn(x,c,"z","y",r,n),f[_+1]=1-zn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[_+0]=1-zn(x,c,"z","y",r,n),f[_+1]=1-zn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[_+0]=1-zn(x,c,"x","z",r,e),f[_+1]=zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-zn(x,c,"x","z",r,e),f[_+1]=1-zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-zn(x,c,"x","y",r,e),f[_+1]=1-zn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[_+0]=zn(x,c,"x","y",r,e),f[_+1]=1-zn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var N1=new Be,D1=new I,U1=new wn,F1=new It,Dm=new I(1,1,1),Ni=class{constructor(){this.g=new en,this.pilas=new Map,this.choques=[],this.vivos=[],this.luces=[],this.pila=[new Be],this.r=Nr(77),this.tapan=[]}en(e,t,n,s,r){let a=this.pila.at(-1).clone().multiply(N1.compose(D1.set(e,t,n),F1.setFromEuler(U1.set(0,s||0,0)),Dm));return this.pila.push(a),r(this),this.pila.pop(),this}geo(e,t,n=0,s=0,r=0,a=0,o=0,l=0,{uv:c=!0,sombra:u=!0}={}){e=e.index?e.toNonIndexed():e;let h=this.pila.at(-1).clone().multiply(new Be().compose(new I(n,s,r),new It().setFromEuler(new wn(a,o,l)),Dm)),d=t.userData.metros;if(d&&c){let p=e.attributes.position,x=e.attributes.normal,g=new Float32Array(p.count*2);for(let m=0;m<p.count;m++){let _=Math.abs(x.getX(m)),y=Math.abs(x.getY(m)),b=Math.abs(x.getZ(m)),A=y>_&&y>b?[p.getX(m)+n,p.getZ(m)+r]:_>b?[p.getZ(m)+r,p.getY(m)+s]:[p.getX(m)+n,p.getY(m)+s];g[m*2]=A[0]/d,g[m*2+1]=A[1]/d}e.setAttribute("uv",new gt(g,2))}for(let p of Object.keys(e.attributes))["position","normal","uv"].includes(p)||e.deleteAttribute(p);e.applyMatrix4(h);let f=t.uuid+u;return this.pilas.has(f)||this.pilas.set(f,{m:t,sombra:u,l:[]}),this.pilas.get(f).l.push(e),this}caja(e,t,n,s,r=0,a=0,o=0,l={}){let c=Math.min(e,t,n);return this.geo(l.liso||c<.02?new vn(e,t,n):new Ac(e,t,n,2,Math.min(l.bisel??.012,c*.4)),s,r,a,o,l.rx,l.ry,l.rz,l)}cil(e,t,n,s,r=0,a=0,o=0,l={}){return this.geo(new Ms(e,t,n,l.lados||18,1,!!l.abierto),s,r,a,o,l.rx,l.ry,l.rz,l)}bola(e,t,n,s,r,a={}){let o=new si(e,18,12);return a.s&&o.scale(...a.s),this.geo(o,t,n,s,r,0,0,0,a)}tubo(e,t,n,s={}){return this.geo(new Ta(new pr(e.map(r=>new I(...r))),s.pasos||e.length*6,t,s.lados||6),n,0,0,0,0,0,0,s)}placa(e,t,n,s,r,a,o=0,l=0){return this.geo(new _n(e,t),n,s,r,a,l,o,0,{uv:!1,sombra:!1})}modelo(e,t=0,n=0,s=0,r=0,{s:a=1,rx:o=0,rz:l=0,sombra:c=!0}={}){let u=this.pila.at(-1).clone().multiply(new Be().compose(new I(t,n,s),new It().setFromEuler(new wn(o,r,l,"YXZ")),new I(a,a,a)));return Em(e).then(h=>{let d=h.clone();d.userData.prestado=!0,d.applyMatrix4(u),c||d.traverse(f=>{f.castShadow=!1}),this.g.add(d)}),this}tope(e,t,n,s,r=!1){let a=this.pila.at(-1),o=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]].map(([c,u])=>new I(e+c,0,t+u).applyMatrix4(a)),l=[Math.min(...o.map(c=>c.x)),Math.min(...o.map(c=>c.z)),Math.max(...o.map(c=>c.x)),Math.max(...o.map(c=>c.z))];return this.choques.push(l),r&&this.tapan.push([...l,r===!0?9:r]),this}aparte(e,t,n,s,r){let a=new Nt(e,t);return a.position.set(n,s,r).applyMatrix4(this.pila.at(-1)),a.quaternion.setFromRotationMatrix(this.pila.at(-1)),this.g.add(a),a}luz(e,t,n,s,r,a=8){let o=new Kn(e,t,a,1.8);return o.position.set(n,s,r).applyMatrix4(this.pila.at(-1)),this.g.add(o),this.luces.push(o),o}led(e,t,n,s,r=0,a=.006){let o=new Kt({color:new Ae(e).multiplyScalar(4)}),l=this.aparte(new si(a,8,6),o,t,n,s),c=o.color.clone();return r&&this.vivos.push((u,h)=>o.color.copy(c).multiplyScalar(Math.sin(h*r+t*90)+Math.sin(h*r*2.7+n*50)>0?1:.08)),l.pinta=u=>c.set(u).multiplyScalar(4)&&o.color.copy(c),l}cierra(){for(let{m:e,sombra:t,l:n}of this.pilas.values()){let s=new Nt(gm(n),e);s.castShadow=t&&!e.transparent,s.receiveShadow=!0,s.matrixAutoUpdate=!1,this.g.add(s),n.forEach(r=>r.dispose())}return this.pilas.clear(),this}tira(){let e=new Set;this.g.traverse(t=>{t.userData.prestado&&t.traverse(n=>e.add(n))}),this.g.traverse(t=>{e.has(t)||t.geometry?.dispose(),t.material?.userData?.unico&&(t.material.map?.dispose(),t.material.emissiveMap?.dispose(),t.material.dispose()),t.shadow?.map?.dispose()})}cuarto(e,t,n,{piso:s,pared:r,techo:a=z("yeso","#f4f2ec"),zocalo:o=z("pintado","#d8cdbd"),vanos:l=[]}){this.geo(new _n(e+.4,t+.4),s,0,0,0,-Math.PI/2),this.caja(e+.4,.15,t+.4,a,0,n+.075,0,{liso:1}),l=l.map(c=>c.l==="s"?{...c,x:-c.x}:c);for(let[c,u,h,d,f]of[["n",e,0,-t/2-.08,0],["s",e,0,t/2+.08,Math.PI],["e",t,e/2+.08,0,-Math.PI/2],["o",t,-e/2-.08,0,Math.PI/2]])this.en(h,0,d,f,()=>{let p=-u/2-.16,x=l.filter(y=>y.l===c).sort((y,b)=>y.x-b.x),g=Array.isArray(r)?r:r[c]||r,m=(y,b,A,S)=>{b-y>.01&&S-A>.01&&this.caja(b-y,S-A,.16,g,(y+b)/2,(A+S)/2,0,{liso:1})},_=(y,b)=>o&&b-y>.05&&this.caja(b-y,.09,.02,o,(y+b)/2,.045,.09);for(let y of x)m(p,y.x-y.w/2,0,n),_(p,y.x-y.w/2),m(y.x-y.w/2,y.x+y.w/2,0,y.y||0),m(y.x-y.w/2,y.x+y.w/2,(y.y||0)+y.h,n),y.y&&_(y.x-y.w/2,y.x+y.w/2),p=y.x+y.w/2;m(p,u/2+.16,0,n),_(p,u/2+.16),this.tope(0,-.4,u+1.6,.96);for(let y of x)y.haz?.(this,y)});return this.lim=[-e/2+.22,-t/2+.22,e/2-.22,t/2-.22,n-.2],this}ventana(e,{marco:t=z("pintado","#f3efe6"),cielo:n="#bcd8ee",fuerza:s=1.6,cortina:r}={}){let{x:a,w:o,y:l,h:c}=e,u=.06;for(let f of[-1,1])this.caja(u,c,.12,t,a+f*(o/2-u/2),l+c/2,0),this.caja(o,u,.12,t,a,l+c/2+f*(c/2-u/2),0);this.caja(.045,c,.06,t,a,l+c/2,0),this.caja(o+.16,.04,.24,t,a,l-.01,.09);let h=new Kt({color:new Ae(n).multiplyScalar(s)});if(s>=1.5){let f=Ds("cielos/dia").clone();f.repeat.set(o*.07,.42),f.offset.set((a*.13+1.55)%1,.05),h.map=f,h.userData.unico=1}if(this.aparte(new _n(o,c),h,a,l+c/2,-.12).layers.set(0),r){this.cil(.014,.014,o+.7,z("metal","#8a7a62"),a,l+c+.14,.16,{rz:Math.PI/2});for(let f of[-1,1]){let p=new _n(.42,c+.5,28,1),x=p.attributes.position;for(let m=0;m<x.count;m++)x.setZ(m,Math.sin(x.getX(m)*44)*.035*(x.getY(m)<0?1.2:.8));p.computeVertexNormals();let g=z("tela",r,.3,{side:kt});this.geo(p,g,a+f*(o/2+.1),l+c/2-.1,.17)}}}puerta(e,{hoja:t=z("tabla","#c9a982",1.1),marco:n=z("pintado","#e9e2d4"),vidrio:s}={}){let{x:r,w:a,h:o}=e;for(let l of[-1,1])this.caja(.08,o,.22,n,r+l*(a/2-.02),o/2,0);if(this.caja(a+.08,.08,.22,n,r,o,0),this.caja(a-.1,o-.04,.045,t,r,o/2,.02),s)this.caja(a*.28,o*.4,.05,z("vidrio","#9fb6c0",1,{roughness:.1}),r+.1,o*.64,.022);else for(let l of[.29,.72])this.caja(a*.62,o*.33,.055,t,r,o*l,.022);this.cil(.018,.018,.12,z("metal","#c9c5bb"),r+a*.36,o*.48,.08,{rz:Math.PI/2}),this.cil(.012,.012,.06,z("metal","#c9c5bb"),r+a*.4,o*.48,.06,{rx:Math.PI/2})}mesa(e,t,n,s,{patas:r=z("metal","#3a3d42"),panel:a}={}){this.caja(e,.035,t,s,0,n,0);for(let o of[-1,1])for(let l of[-1,1])this.caja(.045,n,.045,r,o*(e/2-.05),n/2,l*(t/2-.05));return a&&this.caja(e-.12,.3,.02,a,0,n-.2,-t/2+.08),this.tope(0,0,e,t)}silla(e="#2b3038",t=!0){let n=z("tela",e,.25),s=z("plastico","#1c1e22");if(this.caja(.48,.08,.46,n,0,.47,0,{bisel:.035}),this.caja(.44,.54,.07,n,0,.82,.23,{bisel:.035,rx:.1}),t){this.cil(.025,.025,.34,z("metal","#77797d"),0,.28,0);for(let r=0;r<5;r++)this.en(0,0,0,r*1.257,()=>{this.caja(.045,.035,.28,s,0,.1,.14),this.cil(.03,.03,.04,s,0,.035,.27,{rz:Math.PI/2})})}else for(let r of[-1,1])for(let a of[-1,1])this.cil(.016,.016,.45,z("metal","#8b8e93"),r*.2,.225,a*.19);return this.tope(0,.05,.5,.5)}pantalla(e,t=.54,n=.32){let s=z("plastico","#17191c");this.caja(t,n,.03,s,0,n/2+.13,0),this.placa(t-.024,n-.03,e,0,n/2+.134,.0165),this.caja(.05,.16,.03,s,0,.1,-.02),this.caja(.22,.014,.17,s,0,.008,0)}teclado(){let e=z("plastico","#22252a"),t=z("plastico","#33373d");this.caja(.42,.018,.14,e,0,.01,0);for(let n=0;n<4;n++)for(let s=0;s<13;s++)this.caja(.026,.01,.025,t,-.187+s*.031,.022,-.046+n*.031,{liso:1});this.bola(.032,e,.29,.012,.01,{s:[1,.55,1.6]})}router(e=2,t="#e9eaec"){let n=z("plastico",t);this.caja(.23,.034,.15,n,0,.02,0),this.caja(.2,.003,.1,z("plastico","#cfd2d6"),0,.038,0);for(let s=0;s<e;s++)this.cil(.006,.008,.17,n,-.095+s*.19/Math.max(1,e-1),.115,-.07,{rx:-.1})}libros(e,t){let n=["#7a2f2a","#2f4a63","#c9a14a","#3f5f45","#d8d2c4","#54405f","#1f2a36"],s=-e/2;for(let r=0;r<t&&s<e/2-.05;r++){let a=.02+this.r()*.035,o=.17+this.r()*.09;this.caja(a,o,.15,z("mate",n[this.r()*7|0]),s+a/2,o/2,0,{liso:1,rz:this.r()<.12?.12:0}),s+=a+.003}}estante(e,t,n,s,r=!0){this.caja(.025,t,.3,s,-e/2,t/2,0),this.caja(.025,t,.3,s,e/2,t/2,0),this.caja(e,t,.012,s,0,t/2,-.145,{liso:1});for(let a=0;a<=n;a++){let o=.03+a*(t-.05)/n;this.caja(e,.024,.3,s,0,o,0),r&&a<n&&this.en(0,o+.013,0,0,()=>this.libros(e-.12,5+this.r()*14|0))}return this.tope(0,0,e,.32,!0)}cama(e,t,n,s){return this.caja(e+.06,.22,t,s,0,.24,0),this.caja(e+.08,.95,.06,s,0,.5,-t/2),this.caja(e,.2,t-.04,z("tela","#f0eee8",.4),0,.44,0,{bisel:.07}),this.caja(e+.05,.12,t*.68,z("tela",n,.4),0,.51,t*.15,{bisel:.05}),this.caja(e*.66,.13,.38,z("tela","#ffffff",.3),0,.59,-t/2+.28,{bisel:.06}),this.tope(0,0,e+.1,t)}cuadro(e,t,n){this.caja(e+.05,t+.05,.025,z("tabla","#4b3a2c",.6),0,0,0),this.placa(e,t,n,0,0,.0135)}lampara(e="#f2dcae"){let t=z("metal","#55585e");this.cil(.07,.08,.02,t,0,.01,0),this.cil(.008,.008,.3,t,0,.16,0);let n=new tn({color:e,emissive:"#ffb765",emissiveIntensity:.9,side:kt});n.userData.unico=1,this.geo(new Ms(.07,.12,.15,24,1,!0),n,0,.36,0,0,0,0,{sombra:!1})}rack(e=9,t=!0,n=2){let s=z("metal","#24272b",1,{roughness:.5,metalness:.5}),r=.62,a=.8;for(let c of[-1,1])for(let u of[-1,1])this.caja(.05,n,.05,s,c*(r/2-.025),n/2,u*(a/2-.025));this.caja(r,.04,a,s,0,n,0),this.caja(r,.06,a,s,0,.03,0);for(let c of[-1,1])this.caja(.012,n-.1,a-.1,s,c*r/2,n/2,0);this.caja(r-.1,n-.1,.012,s,0,n/2,-a/2+.03);let o=["#2b2f35","#bfc3c7","#33383f","#1d2024","#4a5560"],l=.2;for(let c=0;c<e;c++){let u=[.045,.045,.09,.135][this.r()*4|0],h=z("metal",o[this.r()*5|0],1,{roughness:.5,metalness:.4});this.caja(r-.11,u-.004,a-.2,h,0,l+u/2,.02,{bisel:.004});let d=a/2-.078;if(u<.05){for(let f=0;f<24;f++)this.caja(.014,.012,.004,z("mate","#0a0b0c"),-.215+f*.0178,l+u*.45,d,{liso:1});if(t)for(let f=0;f<8;f++)this.led(f%5?"#39e06a":"#ffb02e",-.21+f*.054,l+u*.82,d+.002,5+this.r()*9,.0028)}else{for(let f=0;f<4;f++)this.caja(.105,u*.66,.006,z("mate","#15171a"),-.18+f*.12,l+u/2,d,{bisel:.003});t&&this.led("#48a8ff",.235,l+u*.75,d+.002,0,.004)}if(l+=u+(this.r()<.4?.05:.006),l>n-.25)break}for(let c=0;c<12;c++){let u=["#e8c21a","#2d6fd2","#d9d9d9","#d2452d"][this.r()*4|0],h=-.2+this.r()*.4,d=.3+this.r()*(n-.8),f=Math.max(.12,d-.15-this.r()*.5);this.tubo([[h,d,a/2-.07],[h+.02,d-.03,a/2-.02],[(h+(h<0?-.26:.26))/2,(d+f)/2-.06,a/2],[h<0?-.26:.26,f,a/2-.04]],.0035,z("plastico",u),{pasos:14,lados:5})}return this.tope(0,0,r,a,!0)}planta(e=1){this.cil(.16,.12,.28,z("mate","#b4633f"),0,.14,0);let t=z("mate","#3f6b3a",1,{side:kt,roughness:.6});for(let n=0;n<26;n++){let s=new _n(.1,e*(.5+this.r()*.4),2,6),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getY(a)/(e*.8)+.5;r.setX(a,r.getX(a)*Math.sin(Math.max(.05,Math.min(.98,o))*Math.PI)),r.setZ(a,o*o*.3)}s.translate(0,e*.4,0),s.rotateX(.15+this.r()*.4),s.computeVertexNormals(),this.geo(s,t,0,.26,0,0,this.r()*6.3,0)}return this.tope(0,0,.3,.3)}arbol(e=5,t){let n=z("tronco","#8a6c50",.7);this.tubo([[0,0,0],[.05,e*.2,.03],[-.04,e*.4,0],[.08,e*.62,.05]],.13,n,{lados:9});let s=O1(),r=this.r;for(let x=0;x<5;x++){let g=r()*6.3;this.tubo([[0,e*.38,0],[Math.cos(g)*.5,e*.55,Math.sin(g)*.5],[Math.cos(g)*1.1,e*.74,Math.sin(g)*1.1]],.045,n,{lados:6})}let a=[],o=[],l=[],c=new I,u=new I,h=new I,d=new I,f=Array.from({length:7},(x,g)=>[Math.cos(g*2.4)*e*.19*(g?1:0),e*(.66+r()*.28),Math.sin(g*2.4)*e*.19*(g?1:0),e*(.13+r()*.08)]);for(let x=0;x<620;x++){d.set(r()-.5,r()-.42,r()-.5).normalize();let[g,m,_,y]=f[x%7],b=y*(.55+r()*.6);c.copy(d).multiplyScalar(b),c.x+=g,c.y=c.y*.85+m,c.z+=_,u.set(r()-.5,r()-.5,r()-.5).cross(d).normalize(),h.crossVectors(d,u);let A=.24+r()*.24,S=(v,w)=>{a.push(c.x+(u.x*v+h.x*w)*A,c.y+(u.y*v+h.y*w)*A,c.z+(u.z*v+h.z*w)*A),o.push(d.x,d.y*.7+.5,d.z),l.push(v/2+.5,w/2+.5)};S(-1,-1),S(1,-1),S(1,1),S(-1,-1),S(1,1),S(-1,1)}let p=new Mt;return p.setAttribute("position",new ht(a,3)),p.setAttribute("normal",new ht(o,3)),p.setAttribute("uv",new ht(l,2)),this.geo(p,s,0,0,0,0,0,0,{uv:!1}),this.tope(0,0,.3,.3)}auto(e="#eceef0",t){let n=z("brillo",e,1,{roughness:.28,metalness:.1}),s=z("plastico","#141618"),r=z("vidrio","#10161b",1,{roughness:.06,metalness:.3}),a=1.72,o=new Si;[[-2.2,.42],[-2.22,1.15],[-2.15,1.86],[-1.9,1.95],[.55,1.95],[.8,1.88],[1.42,1.16],[2.12,.98],[2.24,.8],[2.24,.42],[1.9,.36],[-1.9,.36]].forEach(([c,u],h)=>h?o.lineTo(c,u):o.moveTo(c,u)),o.closePath();let l=new Xi(o,{depth:a-.12,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:3});this.geo(l,n,0,0,-a/2+.06);for(let c of[-1,1]){let u=new Si;[[.02,1.2],[.02,1.78],[.58,1.78],[1.12,1.2]].forEach(([h,d],f)=>f?u.lineTo(h,d):u.moveTo(h,d)),this.geo(new Xi(u,{depth:.012,bevelEnabled:!1}),r,0,0,c*(a/2+.001)-.006),this.caja(.015,1.35,.01,s,-.08,1.08,c*(a/2+.003),{liso:1}),this.caja(.14,.03,.02,s,.1,1.08,c*(a/2+.01)),this.caja(3.2,.1,.02,s,-.05,.5,c*(a/2+.005)),t&&this.placa(1.5,.55,t,-1.15,1.25,c*(a/2+.004),c<0?Math.PI:0),this.caja(.1,.12,.18,s,1.05,1.25,c*(a/2+.1));for(let h of[-1.35,1.42])this.cil(.33,.33,.22,z("mate","#101112"),h,.33,c*(a/2-.1),{rx:Math.PI/2,lados:28}),this.cil(.2,.2,.225,z("metal","#b4b8bc"),h,.33,c*(a/2-.097),{rx:Math.PI/2,lados:20}),this.cil(.42,.42,.02,s,h,.38,c*(a/2+.001),{rx:Math.PI/2,lados:28});this.caja(.06,.14,.3,z("brillo","#fff6dc",1,{emissive:"#fff0c0",emissiveIntensity:.25}),2.27,.8,c*.62),this.caja(.04,.3,.12,z("brillo","#a4161a"),-2.27,1.05,c*.74)}this.caja(.02,.64,1.42,r,1.12,1.52,0,{rz:.72,liso:1}),this.caja(.08,.2,1.66,s,2.28,.5,0),this.caja(.08,.2,1.66,s,-2.27,.5,0);for(let c of[-.4,.4])this.tubo([[-2,2.07,c],[.5,2.07,c]],.022,z("metal","#d8a21c"),{pasos:2});for(let c=0;c<9;c++)this.cil(.014,.014,.8,z("metal","#d8a21c"),-1.8+c*.28,2.07,0,{rx:Math.PI/2,lados:6});return this.tope(0,0,4.5,1.9,!0)}poste(e=7.5){this.cil(.1,.16,e,z("hormigon","#d2d0ca",.9),0,e/2,0,{lados:14}),this.caja(1.5,.09,.09,z("metal","#7e8387",1,{roughness:.6}),0,e-.5,0);for(let t of[-.65,-.25,.25,.65])this.cil(.035,.05,.13,z("brillo","#7a3a22"),t,e-.38,0,{lados:10});return this.tope(0,0,.36,.46,!0)}comba(e,t,n,s=.012,r=z("mate","#0c0d0e")){let a=[];for(let o=0;o<=8;o++){let l=o/8;a.push([e[0]+(t[0]-e[0])*l,e[1]+(t[1]-e[1])*l-n*4*l*(1-l),e[2]+(t[2]-e[2])*l])}return this.tubo(a,s,r,{pasos:14,lados:5})}},dd,O1=()=>{if(dd)return dd;let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=Nr(5);for(let s=0;s<46;s++){let r=t()*6.3,a=t()*92,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a,c=.6+t()*.6;e.save(),e.translate(o,l),e.rotate(t()*6.3),e.fillStyle=`rgb(${72*c},${112*c},${44*c})`,e.beginPath(),e.ellipse(0,0,24,9,0,0,7),e.fill(),e.strokeStyle="rgba(190,215,130,.35)",e.beginPath(),e.moveTo(-22,0),e.lineTo(22,0),e.stroke(),e.restore()}let n=new qi(i);return n.colorSpace=bt,dd=new tn({map:n,alphaTest:.4,side:kt,roughness:.75})};var qe=Math.PI,es=(i,e,t,n="#fffdf5")=>{i.fillStyle=n,i.fillRect(0,0,e,t)},Rt=(i,e,t,n,s,r="#111",a="600",o="left")=>{i.fillStyle=r,i.font=`${a} ${s}px "Segoe UI",system-ui,sans-serif`,i.textAlign=o,i.textBaseline="middle",i.fillText(e,t,n)},eo=(i,e,t,n,s=[0,0,0],r=7)=>{let a=new Es(e,t);a.position.set(...n),a.target.position.set(...s),a.castShadow=!0,a.shadow.mapSize.set(2048,2048);let o=a.shadow.camera;return o.left=o.bottom=-r,o.right=o.top=r,o.near=.5,o.far=60,a.shadow.bias=-4e-4,a.shadow.normalBias=.025,a.shadow.radius=4,i.g.add(a,a.target),a},to=(i,e,t,n,s,r=.9,a=14)=>{let o=new As(e,t,a,r,.6,1.6);return o.position.set(...n),o.target.position.set(...s),o.castShadow=!0,o.penumbra=1,o.shadow.mapSize.set(2048,2048),o.shadow.bias=-4e-4,o.shadow.normalBias=.02,o.shadow.radius=4,o.shadow.camera.near=.2,i.g.add(o,o.target),o},Fs=(i,e,t,n)=>{let s=new Ea(e,t,n);return i.g.add(s),s},fd=(i,e,t,n,s="#eaf4ff",r=5)=>{let a=new Kt({color:new Ae(s).multiplyScalar(r)});i.tubosM=a;for(let o of e)for(let l of t)i.caja(1.3,.06,.3,z("mate","#e9eaea"),o,n-.04,l),i.placa(1.22,.24,a,o,n-.073,l,0,qe/2)},Ec=(i,e,t="#1c5fa8")=>(n,s,r)=>{let a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,"#dfe8f1"),a.addColorStop(1,"#c3d2e2"),n.fillStyle=a,n.fillRect(0,0,s,r),n.fillStyle="#fff",n.fillRect(s*.06,r*.08,s*.88,r*.8),n.fillStyle=t,n.fillRect(s*.06,r*.08,s*.88,r*.11),Rt(n,i,s*.09,r*.137,r*.055,"#fff"),e.forEach((o,l)=>{let c=r*(.27+l*.088);n.fillStyle=l%2?"#f2f5f8":"#e6ecf2",n.fillRect(s*.08,c-r*.037,s*.84,r*.074),Rt(n,o,s*.1,c,r*.042,"#25313c","500")}),n.fillStyle="#1d2630",n.fillRect(0,r*.94,s,r*.06)},Um=(i,e,t)=>{i.fillStyle="#7d0b12",i.fillRect(0,0,e,t),i.fillStyle="#a5131c",i.fillRect(e*.07,t*.1,e*.86,t*.8),Rt(i,"TUS ARCHIVOS EST\xC1N BLOQUEADOS",e/2,t*.28,t*.085,"#fff","800","center"),Rt(i,"Pag\xE1 para recuperarlos",e/2,t*.45,t*.065,"#ffd7d7","600","center"),i.fillStyle="#3c0509",i.fillRect(e*.28,t*.57,e*.44,t*.2),Rt(i,"71:58:12",e/2,t*.675,t*.13,"#ff6b5e","800","center")};function pd({noche:i=!1}={}){let e=new Ni,t={l:"n",x:.7,w:1.5,y:.95,h:1.25},n={l:"e",x:1.1,w:.85,h:2.05};t.haz=(l,c)=>l.ventana(c,{cielo:i?"#0d1a30":"#ffe0b0",fuerza:i?.8:2.4,cortina:"#5f7f9f"}),n.haz=(l,c)=>l.puerta(c),e.cuarto(5,5.4,2.7,{piso:z("madera","#d8c3a6",2.2),pared:z("revoque","#b9ccd0",2.4),vanos:[t,n]});let s=z("tabla","#dcc09a",1.1),r=z("tabla","#a5835f",1.1),a=sn(640,380,i?Ec("Mi primera red",["Router: encendido","Compu de Teo: conectada","Celular de mam\xE1: conectado","Vecino: conectado"]):(l,c,u)=>{es(l,c,u,"#f4f6f8"),Rt(l,"No hay conexi\xF3n",c/2,u*.42,46,"#333","700","center"),Rt(l,"Revis\xE1 el cable o el router",c/2,u*.57,26,"#6b7580","500","center")},.9);e.en(-1.2,0,-2.28,0,()=>{e.mesa(1.7,.7,.74,s,{panel:s}),e.en(-.3,.757,-.12,.06,()=>e.pantalla(a)),e.en(-.3,.757,.16,0,()=>e.teclado()),e.en(.5,.757,-.02,-.3,()=>{e.router(2,"#d9dbdd")}),e.led("#ff3b30",.46,.795,.055,0,.004),e.en(-.72,.757,-.15,0,()=>e.lampara()),e.caja(.2,.42,.44,z("plastico","#cfc9b8"),.72,.21,.02),e.tubo([[.55,.775,-.09],[.62,.8,-.2],[.76,.7,-.33],[.74,.3,-.3]],.004,z("plastico","#2d6fd2"));for(let l=0;l<5;l++)e.caja(.05+e.r()*.1,.015+e.r()*.03,.05+e.r()*.08,z("plastico",["#2c6b3f","#30343a","#b8b8ba"][l%3]),.2+l*.07,.77,.2+e.r()*.08,{ry:e.r()*3})}),e.en(-1.45,0,-1.55,qe+.3,()=>e.silla("#34506e")),e.en(1.85,0,-1.55,0,()=>e.cama(1,2.05,"#3f6b8c",r)),e.en(-2.32,0,.3,qe/2,()=>e.estante(1.1,1.9,5,s)),e.en(-2.2,0,1.9,qe/2,()=>{e.caja(1.2,2.1,.55,s,0,1.05,0),e.caja(.01,2,.02,z("mate","#5e4226"),0,1.05,.28);for(let l of[-1,1])e.bola(.018,z("metal","#c9c5bb"),l*.06,1.05,.29);e.tope(0,0,1.2,.55,!0)});let o=(l,c,u)=>sn(300,420,(h,d,f)=>{let p=h.createLinearGradient(0,0,0,f);p.addColorStop(0,l),p.addColorStop(1,c),h.fillStyle=p,h.fillRect(0,0,d,f),h.fillStyle="rgba(255,255,255,.85)";for(let x=0;x<40;x++)h.fillRect(e.r()*d,e.r()*f*.6,2,2);h.beginPath(),h.arc(d*.5,f*.42,62,0,7),h.fillStyle="rgba(255,220,150,.9)",h.fill(),Rt(h,u,d/2,f*.86,40,"#fff","800","center")});return e.en(-1.9,1.75,-2.68,0,()=>e.cuadro(.5,.7,o("#101a3c","#7a3f6f","\xD3RBITA"))),e.en(2.47,1.65,-1.4,-qe/2,()=>e.cuadro(.55,.75,o("#0f3a3a","#d0793a","SE\xD1AL"))),e.caja(1.7,.008,2.1,z("tela","#8c4a3a",.4),.2,.008,.4),e.caja(1.5,.01,1.9,z("tela","#c79a5b",.4),.2,.009,.4),e.modelo("football",1.7,0,1.75,.6),e.modelo("Ukulele_01",2.36,.02,.1,-qe/2,{s:1.5,rx:-.16}),e.modelo("painted_wooden_nightstand",.98,0,-2.4),e.tope(.98,-2.4,.5,.5),e.modelo("boombox",.98,.62,-2.42,-.2,{s:.62}),e.en(1.3,0,2.3,0,()=>{e.modelo("cardboard_box_01",0,0,0,qe/2+.2),e.tope(0,0,.55,.4)}),Fs(e,i?"#7f96c0":"#fff3e4",i?"#6b5a4a":"#a89684",i?.6:1.25),i?(to(e,"#ffca88",26,[.1,2.6,.3],[-.3,0,-.6],1.15),e.luz("#ffb765",1.8,-1.92,1.25,-2.2,4)):(eo(e,"#ffd6a3",6,[2.2,5.4,-9],[.3,.4,0],5),e.luz("#ffe6c6",5,.7,1.7,-1.7,7),e.luz("#ffe9cf",3,0,2.3,1.4,6)),{o:e,puntos:{compu:[-1.45,-1.35,"compu"],router:[-.65,-1.6],puerta:[2,1.1],cama:[1,-1.3]},medio:[0,1.5,.3],puls:1}}function md({noche:i=!1}={}){let e=new Ni,t={l:"o",x:0,w:1.6,y:1.1,h:1.1},n={l:"s",x:1.6,w:.9,h:2.05};t.haz=(o,l)=>o.ventana(l,{cielo:i?"#0b1526":"#ffd9a0",fuerza:i?.7:2.2}),n.haz=(o,l)=>o.puerta(l,{hoja:z("tabla","#5f7a66",1.1)}),e.cuarto(5.6,5,2.8,{piso:z("hormigon","#a9a49a"),pared:{n:z("ladrillo","#ffffff",.95),s:z("revoque","#d9cdb4",2),e:z("revoque","#d9cdb4",2),o:z("revoque","#d9cdb4",2)},vanos:[t,n],zocalo:null});let s=z("tabla","#a87b50",1.2),r=z("metal","#6d7278",1,{roughness:.6});e.en(0,0,-2.05,0,()=>{e.mesa(3.4,.8,.88,s,{patas:s}),e.caja(3.3,.03,.6,s,0,.25,0);for(let o=0;o<6;o++)e.caja(.3+e.r()*.1,.22+e.r()*.1,.3,z("mate",["#a9825a","#4a5a68","#7c3f34"][o%3]),-1.35+o*.53,.4,.05);e.en(-1.2,.9,-.12,.15,()=>{e.caja(.5,.32,.26,z("tabla","#7a4a2a",.6),0,.16,0,{bisel:.05}),e.caja(.42,.13,.01,z("tela","#c9b27c",.12),0,.2,.133),e.placa(.4,.06,sn(400,60,(o,l,c)=>{es(o,l,c,"#f0d79a");for(let u=0;u<40;u++)o.fillStyle="#5a3a1a",o.fillRect(12+u*9.6,14,1.5,u%5?10:20);Rt(o,"6   8   10   12   15",l/2,46,16,"#5a3a1a","700","center")},.55),0,.09,.1325);for(let o of[-.2,.2])e.cil(.022,.022,.03,z("plastico","#20160f"),o,.04,.14,{rx:qe/2})}),e.en(1.3,.9,-.1,-.3,()=>{e.caja(.22,.1,.26,z("plastico","#1c2f27"),0,.05,0,{bisel:.03}),e.caja(.26,.05,.07,z("plastico","#1c2f27"),0,.14,-.02,{bisel:.02}),e.cil(.055,.055,.02,z("metal","#d6d2c5"),0,.1,.07,{rx:.3})}),e.en(.55,.9,.1,0,()=>{e.modelo("retro_multimeter",0,0,-.05,.2,{s:.8})}),e.cil(.13,.13,.11,z("plastico","#2d6fd2"),-.45,.96,-.18,{rz:qe/2}),e.cil(.16,.16,.01,s,-.51,1.05,-.18,{rz:qe/2}),e.cil(.16,.16,.01,s,-.39,1.05,-.18,{rz:qe/2}),e.en(.1,.9,-.2,.2,()=>e.router(2,"#2a2d31")),e.led("#38e06a",.07,.945,-.13,7,.004),e.en(-.05,.9,.22,0,()=>{for(let o=0;o<8;o++)e.tubo([[-.12,.008,.01*o-.04],[0,.01,.012*o-.04],[.14,.008,.02*o-.07]],.0025,z("plastico",["#f2a65a","#e8701a","#9fd8a6","#2c6fd0","#a9c6ee","#3a9b4c","#c9a78b","#7a4a28"][o]))})}),e.caja(2.6,1,.03,z("tabla","#c49a68",1),.2,1.75,-2.47);for(let o=0;o<12;o++){let l=-.95+o*.21;e.cil(.01,.012,.16,z("plastico",["#c8321f","#e0a51a","#1f1f22"][o%3]),l,1.95,-2.43,{lados:8}),e.cil(.004,.004,.16,z("metal","#c4c8cc"),l,1.8,-2.43,{lados:6}),o%3===0&&e.caja(.05,.2,.02,r,l+.05,1.45,-2.44)}e.en(-1.5,1.95,-2.47,0,()=>e.cuadro(.5,.36,sn(400,290,(o,l,c)=>{es(o,l,c,"#cbb893"),o.fillStyle="#6e5b40",o.fillRect(0,c*.66,l,c*.34),o.fillStyle="#3c3023",o.fillRect(l*.48,c*.12,9,c*.6),o.fillRect(l*.34,c*.2,l*.3,6),o.beginPath(),o.arc(l*.4,c*.55,16,0,7),o.fill(),o.fillRect(l*.37,c*.59,24,62),Rt(o,"1974",l*.86,c*.9,24,"#3c3023","700","center")}))),e.en(2.6,0,-.4,-qe/2,()=>e.estante(1.6,2,4,r,!0)),e.en(-1.9,0,1.4,1.9,()=>{e.modelo("modern_arm_chair_01"),e.tope(0,0,.85,.9)}),e.en(-.55,0,-1.2,qe+.5,()=>{e.modelo("plastic_monobloc_chair_01"),e.tope(0,0,.5,.5)}),e.modelo("metal_toolbox",1.5,.9,-2.02,-.2),e.modelo("old_tyre",-.7,.3,2.36,0,{rx:-.14}),e.en(-2.35,0,-1.2,qe/2,()=>{e.modelo("painted_wooden_nightstand"),e.modelo("Television_01",0,.62,0,.1),e.tope(0,0,.6,.5)}),e.en(2.35,0,1.9,0,()=>e.planta(.9)),e.caja(1.9,.008,1.4,z("tela","#51606a",.4),0,.006,.5),Fs(e,i?"#8296bd":"#fff0da","#94826c",i?.55:1.15);let a=to(e,"#ffd39c",i?34:24,[.2,2.7,-.5],[0,.3,-.6],1.38);return e.cil(.012,.012,.3,z("mate","#222"),.2,2.66,-.6),e.geo(new dr(.2,.16,24,1,!0),z("metal","#2f5a48",1,{side:kt}),.2,2.44,-.6),e.aparte(new si(.05,12,8),new Kt({color:"#ffdca0"}),.2,2.4,-.6).material.color.multiplyScalar(3),i||e.luz("#ffd39a",6,-2,1.8,0,6),e.luz("#ffd2a0",2.5,0,2.1,1.6,6),{o:e,puntos:{mesa:[0,-1.25],puerta:[1.6,1.8],sillon:[-1.2,1.2],radio:[-1.2,-1.3]},medio:[0,1.5,0]}}function gd(){let i=new Ni,e={l:"n",x:-1.4,w:2,y:.95,h:1.3},t={l:"n",x:1.6,w:2,y:.95,h:1.3},n={l:"s",x:1.8,w:.95,h:2.1};for(let a of[e,t])a.haz=(o,l)=>o.ventana(l,{cielo:"#ffc08a",fuerza:1.7});n.haz=(a,o)=>a.puerta(o,{hoja:z("tabla","#4f6f86",1.1),vidrio:1}),i.cuarto(6.8,5.6,3,{piso:z("baldosa","#d9cfbb",1.6),pared:z("revoque","#cfd6c4",2.4),vanos:[e,t,n]});for(let a of[[0,-2.79,6.8,0],[-3.39,0,5.6,qe/2],[3.39,0,5.6,-qe/2]])i.en(a[0],0,a[1],a[3],()=>i.caja(a[2],1.1,.02,z("revoque","#7fa08c",2),0,.55,0,{liso:1}));let s=z("tabla","#c69a68",1.2),r=sn(640,380,Ec("Sistema de notas \xB7 4.\xBA B",["Acosta, Bruno      Matem\xE1tica   4","D\xEDaz, Camila         Matem\xE1tica   9","Funes, Teo            Matem\xE1tica   5","Luna, Jazm\xEDn         Matem\xE1tica   7","Paz, Ignacio           Matem\xE1tica   6"],"#2e6b4f"),1.1);i.en(-.9,0,-1.3,0,()=>{i.mesa(1.8,.8,.75,s,{panel:s}),i.en(.1,.768,-.1,0,()=>{i.pantalla(r);let a=sn(200,200,(o,l,c)=>{es(o,l,c,"#ffe45c"),Rt(o,"CLAVE:",100,60,34,"#333","700","center"),Rt(o,"escuela",100,105,38,"#1c3fa8","700","center"),Rt(o,"1234",100,150,38,"#1c3fa8","700","center")});i.placa(.085,.085,a,.2,.41,.019)}),i.en(.1,.768,.18,0,()=>i.teclado()),i.caja(.22,.05,.3,z("mate","#e8e4da"),-.55,.8,.05,{ry:.2}),i.cil(.035,.03,.09,z("brillo","#a83a2e"),-.75,.81,.2),i.caja(.3,.015,.22,z("mate","#3a4f7a"),.65,.776,.12,{ry:-.3})}),i.en(-.8,0,-2,.2,()=>{}),i.en(-.8,0,-.35,.15,()=>i.silla("#4b2f2a")),i.en(2.2,0,-1.3,0,()=>{i.mesa(1.5,.75,.75,s,{panel:s}),i.en(0,.768,-.08,-.1,()=>i.pantalla(z("brillo","#0a0c0f"))),i.caja(.24,.12,.3,z("mate","#d8d4c8"),.5,.83,.05)});for(let a=0;a<4;a++)i.en(-3.05,0,-1.6+a*.62,qe/2,()=>{let o=z("metal","#8b9690",1,{roughness:.55,metalness:.3});i.caja(.56,1.35,.55,o,0,.675,0);for(let l=0;l<4;l++)i.caja(.5,.3,.02,o,0,.2+l*.32,.28),i.caja(.14,.02,.03,z("metal","#d6d8d8"),0,.27+l*.32,.3);i.tope(0,0,.56,.56,!0)});return i.en(3.2,0,.9,-qe/2,()=>i.estante(1.6,1.9,5,s)),i.en(.1,1.75,-2.73,0,()=>i.cuadro(.62,.5,sn(400,320,(a,o,l)=>{es(a,o,l,"#fff"),a.fillStyle="#2e6b4f",a.fillRect(0,0,o,64),Rt(a,"PROMOCI\xD3N",o/2,34,34,"#fff","700","center");for(let c=0;c<24;c++)a.fillStyle=["#d8b59a","#b98c6b","#8c6248"][c%3],a.beginPath(),a.arc(40+c%8*46,118+(c>>3)*70,15,0,7),a.fill(),a.fillStyle="#51617c",a.fillRect(24+c%8*46,133+(c>>3)*70,32,22)}))),i.modelo("wall_clock",3.37,2.3,-.8,-qe/2),i.modelo("korean_fire_extinguisher_01",1.05,0,2.6,qe),i.en(-2.85,0,1.25,qe/2+.2,()=>{i.modelo("standing_chalkboard_01"),i.tope(0,0,.9,.6)}),i.en(-2.9,0,2.3,0,()=>i.planta(1.1)),i.en(.3,0,1.3,0,()=>{for(let a of[-.9,-.35,.2])i.en(a,0,1.1,qe,()=>{i.modelo("SchoolChair_01",0,0,0,0,{s:.92}),i.tope(0,0,.45,.5)})}),fd(i,[-1.6,1.8],[-.2],3,"#cfd8e4",.35),Fs(i,"#ffd9c0","#7f8a88",1.15),eo(i,"#ffb981",3,[-3.5,4.6,-9],[0,.4,0],5.5),i.luz("#9fc4ff",1.6,-.8,1.3,-.95,3.4),i.luz("#ffcfa8",5,.4,1.9,-.9,8),i.luz("#aab8d2",6,0,2.2,1.4,8),{o:i,puntos:{compu:[-.8,-.75],puerta:[1.8,2.1],archivo:[-2.4,-.5],ventana:[.4,-2.2]},medio:[0,1.5,0]}}var B1=(i,e)=>{let t=new Ct({side:nn,depthWrite:!1,fog:!1,uniforms:{f:{value:Ds(`cielos/${e}`)},giro:{value:e==="dia"?-.25:0},r:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:"uniform sampler2D f;uniform float giro;varying vec3 p;void main(){vec3 d=normalize(p);vec2 u=vec2(atan(d.z,d.x)/6.28318+.5+giro,(degrees(asin(clamp(d.y,-.07,1.)))+4.5)/94.5);vec3 k=textureLod(f,u,0.).rgb;k=mix(k,vec3(.78,.86,.92),.55*smoothstep(.12,0.,d.y));gl_FragColor=vec4(k*1.5,1.);}"}),n=new Nt(new si(120,32,20),t);return n.frustumCulled=!1,n.renderOrder=-1,i.g.add(n),t},z1=(i,e)=>{if(e!=="noche")return B1(i,e);let t={dia:["#2f74c4","#9fcbf0","#e6f0f7"],tarde:["#3b5f92","#e8b48c","#ffd9a0"],noche:["#03060d","#0a1120","#1a2233"]}[e],n=new Ct({side:nn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ae(t[0])},b:{value:new Ae(t[1])},c:{value:new Ae(t[2])},t:{value:0},n:{value:e==="noche"?.9:e==="tarde"?.55:.75},r:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`uniform vec3 a,b,c;uniform float t,n,r;varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}float N(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.75,y));vec2 q=d.xz/(y+.12)*1.4+t*.008;float f=N(q)*.5+N(q*2.1)*.27+N(q*4.3)*.15+N(q*8.7)*.08;float w=smoothstep(.48,.8,f)*n*smoothstep(0.,.15,y);k=mix(k,mix(c,vec3(1.),.35)*(n>.8?.12:1.),w);k+=r*vec3(.6,.7,1.)*(.4+w);gl_FragColor=vec4(k*(n>.8?1.:1.15),1.);}`}),s=new Nt(new si(120,24,16),n);return s.frustumCulled=!1,s.renderOrder=-1,i.g.add(s),i.vivos.push((r,a)=>{n.uniforms.t.value=a}),n};function Rc({hora:i="dia",lluvia:e=!1,sinLuz:t=!1}={}){let n=new Ni,s=i==="noche",r=46,a=z("asfalto","#ffffff",3,e?{roughness:.35}:{}),o=z("vereda","#ffffff",2.4,e?{roughness:.5}:{}),l=Nr(31),c=z1(n,i);n.geo(new _n(r+40,7.2),a,0,0,0,-qe/2);for(let _ of[-1,1])n.caja(r+40,.15,3,o,0,.06,_*5.15,{liso:1}),n.caja(r+40,.17,.16,z("revoque","#b9b6ae",1),0,.07,_*3.62),n.geo(new _n(r+40,14),z("pasto","#ffffff",2),0,.02,_*13.6,-qe/2);let u=_=>_&&!t?z("mate","#2a2016",1,{emissive:"#ffb45e",emissiveIntensity:1.3}):z("vidrio",s?"#0a0e14":"#56707e",1,{roughness:.08}),h=(_,y,b,A,S,v)=>n.en(_,.12,y*9.6,y<0?0:qe,()=>{let P=z("pintado","#efe9dc"),D=z("metal","#23262a",1,{roughness:.6});if(n.caja(b,A,5.6,S,0,A/2,0-.2,{liso:1}),n.caja(b+.04,.45,5.6+.04,z("revoque","#8f8779",1.6),0,.22,0-.2,{liso:1}),v==="plano")n.caja(b+.2,.24,5.6+.2,z("revoque","#d8d2c6",2),0,A+.1,0-.2,{liso:1}),n.cil(.45,.45,.8,z("plastico","#c9ccd0"),b*.2,A+.7,-1);else for(let U of[-1,1])n.geo(new vn(b+.5,.08,5.6*.62),v,0,A+.72,0-.2+U*5.6*.27,U*.45);if(v!=="plano")for(let U of[-1,1]){let B=new Si;B.moveTo(-5.6/2,0),B.lineTo(5.6/2,0),B.lineTo(0,1.4),n.geo(new Xi(B,{depth:.1,bevelEnabled:!1}),S,U*(b/2-.05)-.05,A,0-.2,0,qe/2,0)}let R=5.6/2-.2,C=s&&l()<.6;n.caja(1.02,2.16,.1,P,-b*.1,1.08,R),n.caja(.88,2.05,.12,z("tabla",["#5a3b26","#33533f","#6f2f28","#37485c"][l()*4|0],1),-b*.1,1.03,R+.01);for(let U of[-b*.33,b*.24]){n.caja(1.4,1.22,.1,P,U,1.55,R),n.caja(1.26,1.08,.12,u(C),U,1.55,R+.005,{liso:1}),n.caja(.04,1.08,.14,P,U,1.55,R+.01),n.caja(1.5,.06,.22,P,U,.93,R+.05);for(let B=0;B<9;B++)n.cil(.007,.007,1.14,D,U-.62+B*.155,1.55,R+.14,{lados:6});n.caja(1.36,.02,.02,D,U,2.1,R+.14),n.caja(1.36,.02,.02,D,U,1,R+.14)}y<0&&Math.abs(_)<15?n.modelo("exterior_aircon_unit",b*.24,2.38,R+.2,0,{s:.55}):n.caja(.8,.52,.26,z("plastico","#dfe1e2"),b*.24,2.6,R+.14),n.caja(.28,.4,.14,z("metal","#a9adb0",1,{roughness:.6}),b*.43,1.3,R+.06),n.caja(b*.42,.5,.16,z("ladrillo","#ffffff",.95),-b*.29,.25,R+1.25),n.caja(b*.32,.5,.16,z("ladrillo","#ffffff",.95),b*.33,.25,R+1.25),n.caja(.3,1.5,.3,z("ladrillo","#ffffff",.95),b*.16,.75,R+1.25),n.tope(0,-.5,b,5.6+.3,!0),n.tope(-b*.29,R+1.25,b*.42,.2,.7),n.tope(b*.32,R+1.25,b*.36,.3,.7),n.tope(b*.16,R+1.25,.3,.3,1.75)}),d=[z("teja","#ffffff",1.2),z("chapa","#ffffff",1.4),"plano"],f=[z("revoque","#e6d3ae",2),z("ladrillo","#ffffff",.95),z("revoque","#c6d3d6",2),z("revoque","#e8e4da",2),z("revoque","#d9a98a",2)],p=0;for(let _ of[-1,1]){let y=-r/2-6;for(;y<r/2+6;){let b=6+l()*2;h(y+b/2,_,b,2.9+l()*.5,f[(p*3+(_>0?2:0))%5],d[p%3]),y+=b+.5,p++}}for(let[_,y]of[[-17,-5.9],[-7.5,-6],[9.5,-5.9],[18,-6],[-13,5.9],[2,6],[14,5.9]])n.en(_,.1,y,l()*6,()=>n.arbol(4.4+l()*1.6));n.r=l;let x=-4.05,g=[-20,-8,4,16];for(let _ of g)n.en(_,.1,x,0,()=>n.poste());for(let _=0;_<3;_++){for(let y of[-.65,-.25,.25,.65])n.comba([g[_],7.32,x+y*.1],[g[_+1],7.32,x+y*.1],.35+y*.15,.009);n.comba([g[_],6,x+.14],[g[_+1],6,x+.14],.3,.016),n.comba([g[_],5.7,x+.14],[g[_+1],5.7,x+.14],.38,.013)}for(let[_,y,b]of[[-8,-6,-7],[4,1.5,-7],[4,7,-7],[-8,-11,-7]])n.comba([_,5.7,x],[y,3.1,b],.22,.008);for(let _ of[-34,-30,27,31])for(let y of[-3,1.5,5])n.en(_+l()*3,0,y,l()*6,()=>n.arbol(3.6+l()*2));n.en(4,.1,x+.2,0,()=>{n.caja(.34,.46,.16,z("plastico","#c6c9cb"),0,1.75,.06),n.caja(.28,.4,.02,z("plastico","#e8eaea"),0,1.75,.15),n.tubo([[.1,2,.05],[.16,3.6,.02],[.05,5.6,0]],.012,z("mate","#0c0d0e")),n.tubo([[-.1,2,.05],[-.15,3.6,.02],[-.05,5.6,0]],.012,z("mate","#0c0d0e"))});let m=z("metal","#d8a21c",1,{roughness:.5});n.en(4.12,.12,x+.78,0,()=>{for(let _ of[-.2,.2])n.geo(new vn(.05,4.4,.06),m,_,2.15,0,-.13);for(let _=0;_<13;_++)n.cil(.013,.013,.4,m,0,.3+_*.32,.24-_*.042,{rz:qe/2,lados:6});n.tope(0,.1,.5,.3,!0)}),n.en(8.2,.02,-2.2,qe,()=>n.auto("#c4c9cc",sn(420,150,(_,y,b)=>{_.fillStyle="#c4c9cc",_.fillRect(0,0,y,b),Rt(_,"Red del Sur",y/2,58,60,"#0c6b74","800","center"),Rt(_,"internet para el barrio",y/2,112,27,"#51616a","600","center")})));for(let _ of[5.2,5.9,11])n.en(_,.02,-2.4,0,()=>{n.geo(new dr(.15,.5,20),z("plastico","#e8571c"),0,.27,0),n.cil(.095,.115,.08,z("brillo","#f4f4f4"),0,.3,0),n.caja(.36,.03,.36,z("plastico","#1b1b1d"),0,.015,0)});if(n.en(-5.5,.02,2.55,qe/2,()=>{n.modelo("covered_car"),n.tope(0,0,1.8,4.4,!0)}),n.en(10.6,.14,-4.4,0,()=>{n.modelo("metal_trash_can",0,0,0,0,{s:.7}),n.modelo("trashbag",-.95,0,.1,1),n.modelo("trashbag",-1.3,0,-.15,2.4,{s:.85}),n.tope(-.3,0,2,.5)}),n.en(-5.1,.14,-5.45,.3,()=>{n.modelo("plastic_monobloc_chair_01"),n.tope(0,0,.55,.55)}),n.modelo("planter_box_01",-1.6,.14,-5.5),n.tope(-1.6,-5.5,.9,.4),n.modelo("utility_box_01",7.6,.14,-5.5),n.tope(7.6,-5.5,.5,.4),n.modelo("old_tyre",12.6,.16,-5.4,.4,{rx:qe/2}),s){Fs(n,"#8aa2d2","#46506a",2.1);let _=to(n,"#ffc98a",t?0:130,[2,7.4,-1.5],[3,0,-3],1.05,24);_.name="farol";let y=[_,n.luz("#ffc98a",t?0:60,-8,6.4,-2.4,17),n.luz("#ffc98a",t?0:60,16,6.4,-2.4,17)];n.faroles=y,n.luz("#fff0c8",7,5.2,.9,-.6,9);let b=new Kt({color:new Ae("#ffd9a0").multiplyScalar(t?.05:6)});n.farolM=b;for(let A of g)n.tubo([[A,6.6,x],[A,6.95,x+.7],[A,6.9,x+1.5]],.03,z("metal","#7e8387")),n.caja(.24,.09,.5,z("metal","#5f6468"),A,6.9,x+1.7),n.aparte(new vn(.16,.03,.36),b,A,6.84,x+1.7)}else Fs(n,i==="tarde"?"#ffd9b8":"#cfe4fb","#8a8070",i==="tarde"?1:1.35),eo(n,i==="tarde"?"#ffb070":"#fff0d8",i==="tarde"?5:6.2,i==="tarde"?[-22,13,14]:[-12,22,16],[2,0,-3],19);if(e){let y=new Float32Array(9e3),b=Array.from({length:1500},()=>[l()*26-13,l()*10,l()*22-11,9+l()*4]),A=new Mt;A.setAttribute("position",new gt(y,3));let S=new bs(A,new Wi({color:"#a9bdd6",transparent:!0,opacity:.3}));S.frustumCulled=!1,n.g.add(S);let v=3;n.vivos.push((w,N,P)=>{let D=P?.pos||{x:0,z:0};for(let R=0;R<1500;R++){let C=b[R];C[1]-=C[3]*w,C[1]<0&&(C[1]+=10),y.set([D.x+C[0],C[1],D.z+C[2],D.x+C[0]+.03,C[1]+.32,D.z+C[2]],R*6)}A.attributes.position.needsUpdate=!0,v-=w,v<0&&(v=5+l()*9,P?.trueno?.()),c.uniforms.r.value=v>4.85+0&&v<99?0:v<.22?Math.sin(v*60)>0?.5:.1:0})}return n.lim=[-r/2+1,-7.2,r/2-1,7,12],n.choques.push([-60,-40,60,-6.7],[-60,6.7,60,40],[-60,-40,-r/2+1,40],[r/2-1,-40,60,40]),{o:n,niebla:s?["#0b111c",14,62]:i==="tarde"?["#f2c9a0",30,130]:["#d5e6f2",35,140],puntos:{caja:[4,-3.2],poste1:[-8,-3.3],poste3:[16,-3.3],casa:[-3,-5.6],camioneta:[5.4,-3.2],vecino:[-4,-5]},medio:[2,2.2,-3],afuera:!0,relleno:s?7:2.6}}function xd({noche:i=!0}={}){let e=new Ni,t={l:"s",x:2.4,w:.95,h:2.1},n={l:"o",x:.3,w:1.8,y:1,h:1.2};t.haz=(a,o)=>a.puerta(o,{hoja:z("metal","#8b949b",1,{roughness:.5}),vidrio:1}),n.haz=(a,o)=>a.ventana(o,{marco:z("metal","#9aa0a5"),cielo:i?"#0b1526":"#bcd8ee",fuerza:i?.8:2}),e.cuarto(7.4,6,2.9,{piso:z("goma","#ffffff",1.6),pared:z("bloque","#e8eaea",1.7),vanos:[t,n],zocalo:z("mate","#2c3034")});for(let a=0;a<5;a++)e.en(-1.7+a*.74,0,-2.4,0,()=>e.rack(12));e.en(2.9,0,-2.4,0,()=>{let a=z("metal","#d9dcde",1,{roughness:.5,metalness:.2});e.caja(.9,1.9,.7,a,0,.95,0);for(let o=0;o<9;o++)e.caja(.7,.02,.02,z("mate","#6f767b"),0,1.2+o*.06,.36);e.placa(.24,.12,sn(240,120,(o,l,c)=>{o.fillStyle="#04140c",o.fillRect(0,0,l,c),Rt(o,"21 \xB0C",l/2,62,58,"#59f08e","700","center")},1.4),0,1,.352),e.tope(0,0,.9,.7,!0)});for(let a of[-1.95,-1.6])e.caja(7.2,.02,.03,z("metal","#a8adb1"),0,2.6,a);for(let a=0;a<24;a++)e.caja(.02,.02,.36,z("metal","#a8adb1"),-3.5+a*.3,2.6,-1.78);for(let a=0;a<9;a++)e.tubo([[-3.6,2.63,-1.92+a*.035],[0,2.63,-1.9+a*.03],[3.6,2.63,-1.92+a*.035]],.009,z("plastico",["#e8c21a","#2d6fd2","#e8c21a","#d9d9d9"][a%4]));for(let a=0;a<5;a++)e.tubo([[-1.7+a*.74,2.6,-1.85],[-1.68+a*.74,2.4,-2],[-1.7+a*.74,2.02,-2.25]],.022,z("plastico","#e8c21a"));let s=sn(1024,560,a=>{a.fillStyle="#071018",a.fillRect(0,0,1024,560)},1.25),r=sn(640,380,(a,o,l)=>{a.fillStyle="#0b1016",a.fillRect(0,0,o,l),["equipo> ver interfaces","  1/1  arriba   barrio norte","  1/2  arriba   barrio sur","  1/3  arriba   centro","  1/4  arriba   salida","equipo> _"].forEach((c,u)=>Rt(a,c,26,48+u*50,30,u%5?"#b9d6c4":"#59f08e","500"))},1.1);return e.pantallas={tab:s,chi:r},e.en(-.4,0,1.2,qe,()=>{e.mesa(2.4,.8,.74,z("tabla","#d9c7a8",1.2),{}),e.en(-.4,.757,-.15,.12,()=>e.pantalla(r,.62,.36)),e.en(.42,.757,-.15,-.12,()=>e.pantalla(s,.72,.4)),e.en(0,.757,.18,0,()=>e.teclado()),e.cil(.04,.034,.1,z("brillo","#25394f"),.95,.81,.1),e.caja(.21,.012,.29,z("mate","#f2efe6"),-.95,.765,.1,{ry:.2})}),e.en(-.4,0,.35,qe,()=>{}),e.en(-.3,0,.4,.1,()=>{}),e.en(-.35,0,.55,0,()=>{}),e.en(3.66,1.6,.2,-qe/2,()=>{e.caja(1.9,1.08,.06,z("plastico","#101214"),0,0,0),e.placa(1.82,1,s,0,0,.032)}),e.en(-3.3,0,2.3,qe/2,()=>{e.modelo("steel_frame_shelves_01",0,0,0,0,{s:.1}),e.modelo("cardboard_box_01",-.2,1,0,1.7,{s:.8}),e.modelo("metal_toolbox",.25,1,0,.1),e.tope(0,0,1.1,.5,!0)}),e.en(1.9,0,1.2,qe,()=>e.silla("#2f4858")),e.modelo("korean_fire_extinguisher_01",1.55,0,2.72,qe),e.modelo("cardboard_box_01",-2.3,0,2.5,.4),e.tope(-2.3,2.5,.5,.5),fd(e,[-1.8,1.4],[-.6,1.7],2.9,i?"#dcebff":"#f4f8ff",4),Fs(e,"#dbe8f5","#59626a",.7),to(e,"#e8f2ff",24,[.6,2.8,.9],[0,0,-1],1.25),e.luz("#e4efff",7,-2,2.4,1.2,7),e.luz("#66a8ff",2,0,1.2,-1.75,3.5),{o:e,puntos:{consola:[-.4,.45],racks:[-.2,-1.6],tablero:[2.7,.2],puerta:[2.4,2.3]},medio:[0,1.6,.2]}}function Cc({mal:i=!1,dia:e=!1}={}){let t=new Ni,n=14,s=6.4,r={l:"s",x:-5.2,w:1.8,h:2.2},a={l:"n",x:2.1,w:1,h:2.1},o={l:"n",x:5.2,w:2,y:.95,h:1.3};r.haz=(m,_)=>m.puerta(_,{hoja:z("plastico","#7fa9b8"),vidrio:1}),a.haz=(m,_)=>{m.puerta(_,{hoja:z("plastico","#d9e2e4"),vidrio:1}),m.placa(.5,.16,sn(300,96,(y,b,A)=>{es(y,b,A,"#0c6b74"),Rt(y,"SISTEMAS",b/2,50,44,"#fff","700","center")}),_.x,2.35,.1)},o.haz=(m,_)=>m.ventana(_,{marco:z("plastico","#e8ecee"),cielo:e?"#cfe6f7":"#0a1424",fuerza:e?2.4:.8}),t.cuarto(n,s,3,{piso:z("baldosa","#ffffff",2.4),pared:z("yeso","#e9efee"),vanos:[r,a,o],zocalo:z("plastico","#7fa9b8")});for(let[m,_,y,b]of[[0,-s/2+.01,n,0],[-n/2+.01,0,s,qe/2],[n/2-.01,0,s,-qe/2],[0,s/2-.01,n,qe]])t.en(m,0,_,b,()=>{if(y===s)t.caja(y,.14,.03,z("plastico","#7fa9b8"),0,.95,.015);else for(let[A,S]of _<0?[[-7,1.5],[2.7,4.1],[6.3,7]]:[[-7,4.2],[6.2,7]])t.caja(S-A,.14,.03,z("plastico","#7fa9b8"),(A+S)/2,.95,.015)});let l=[],c=(m,_)=>{let y=sn(640,380,i?Um:Ec(m,_,"#0c6b74"),i?1.3:1);return l.push([y,m,_]),y};t.pan=l,t.en(-1.9,0,-1.6,0,()=>{let m=z("tabla","#d9c7a8",1.4),_=z("plastico","#0c6b74");t.caja(3,1.05,.12,_,0,.525,.5),t.caja(3.2,.05,.42,m,0,1.08,.42),t.caja(2.9,.04,.65,m,0,.74,0),t.caja(.1,1.05,1,_,-1.5,.525,.05),t.en(-.55,.76,-.1,0,()=>{t.pantalla(c("Admisi\xF3n",["Guardia: 7 en espera","Internados: 48","Terapia: 9 de 10","Laboratorio: al d\xEDa"]))}),t.en(-.55,.76,.16,0,()=>t.teclado()),t.en(.75,.76,-.1,-.15,()=>t.pantalla(c("Turnos",["Lunes 8:00  Cl\xEDnica","Lunes 8:20  Cl\xEDnica","Lunes 9:00  Rayos","Lunes 9:40  Laboratorio"]))),t.placa(1.4,.24,sn(560,96,(y,b,A)=>{es(y,b,A,"#0c6b74"),Rt(y,"RECEPCI\xD3N",b/2,50,56,"#fff","700","center")}),0,.62,.562),t.tope(0,.2,3.2,1.2)}),t.en(-2.4,0,-2.35,qe,()=>t.silla("#2f4858"));for(let m=0;m<4;m++)t.en(-3.2+m*.62,0,2.6,qe,()=>{t.caja(.52,.05,.46,z("plastico","#2f7f8c"),0,.44,0,{bisel:.02}),t.caja(.52,.45,.05,z("plastico","#2f7f8c"),0,.7,-0+.24,{bisel:.02,rx:.12});for(let _ of[-.2,.2])t.cil(.015,.015,.44,z("metal","#a9adb0"),_,.22,0);t.tope(0,.1,.55,.5)});t.en(-6.4,0,-2.6,0,()=>t.planta(1.2)),t.en(-6.96,1.7,.2,qe/2,()=>t.cuadro(.9,.6,sn(540,360,(m,_,y)=>{es(m,_,y,"#f4fbfb"),m.fillStyle="#0c6b74",m.fillRect(0,0,_,74),Rt(m,"Lavate las manos",_/2,40,44,"#fff","700","center");for(let b=0;b<6;b++)m.fillStyle="#cfe6e8",m.beginPath(),m.arc(100+b%3*170,150+(b/3|0)*130,46,0,7),m.fill(),Rt(m,String(b+1),100+b%3*170,152+(b/3|0)*130,44,"#0c6b74","700","center")}))),t.en(3.4,0,-2.7,0,()=>t.rack(9,!0,1.7)),t.en(1,0,-2.75,0,()=>{t.mesa(1.1,.6,.74,z("tabla","#d9c7a8",1.2)),t.en(0,.757,-.08,0,()=>t.pantalla(c("Sistemas",["Servidor de historias: bien","Copias: disco 1, nube, disco 2","Terapia: conectada","Alertas: 0"]))),t.en(0,.757,.16,0,()=>t.teclado())});let u=5.4,h=z("plastico","#e8ecee"),d=z("metal","#b9bec2");t.en(u,0,-1.4,0,()=>{t.caja(.95,.16,2.05,h,0,.5,0,{bisel:.04}),t.caja(.9,.16,1.95,z("tela","#ffffff",.4),0,.64,0,{bisel:.06}),t.caja(1,.8,.06,h,0,.75,-1.05,{bisel:.03}),t.caja(1,.5,.05,h,0,.62,1.05,{bisel:.03}),t.caja(.96,.05,1.25,z("tela","#8fb7c4",.4),0,.73,.38,{bisel:.02}),t.caja(.84,.3,1.34,z("tela","#a9c8d2",.4),0,.91,.36,{bisel:.13}),t.caja(.82,.07,.2,z("tela","#ffffff",.4),0,1.035,-.2,{bisel:.032}),t.caja(.6,.14,.4,z("tela","#ffffff",.3),0,.78,-.74,{bisel:.06});for(let m of[-1,1]){for(let _ of[-1,1])t.cil(.02,.02,.4,d,m*.4,.24,_*.85),t.cil(.06,.06,.04,z("mate","#1b1d1f"),m*.4,.06,_*.85,{rz:qe/2});t.tubo([[m*.5,.55,-.7],[m*.5,.95,-.65],[m*.5,.95,.1],[m*.5,.55,.15]],.014,d)}t.tope(0,0,1.05,2.15)});let f=sn(420,300,(m,_,y)=>{m.fillStyle="#04080a",m.fillRect(0,0,_,y)},1.4);t.en(u+.95,0,-2.3,-.5,()=>{t.cil(.02,.02,1.4,d,0,.7,0),t.cil(.22,.24,.04,z("mate","#33383d"),0,.04,0),t.caja(.4,.3,.14,z("plastico","#d9dee0"),0,1.45,0,{bisel:.03}),t.placa(.34,.24,f,0,1.45,.072),t.tope(0,0,.35,.35)});let p=[],x=m=>{let _=m%1;return Math.exp(-((_-.3)**2)/4e-4)*1-Math.exp(-((_-.34)**2)/4e-4)*.35+Math.exp(-((_-.55)**2)/.004)*.22},g=0;t.vivos.push((m,_)=>{g-=m,!(g>0)&&(g=.1,f.userData.re((y,b,A)=>{y.fillStyle="#04080a",y.fillRect(0,0,b,A),y.lineWidth=3,[["#59f08e",70,1.15,42],["#5ac8ff",150,1.15,20],["#ffd34a",225,.3,16]].forEach(([S,v,w,N],P)=>{y.strokeStyle=S,y.beginPath();for(let D=0;D<290;D+=3){let R=_*w+D/130*w;y.lineTo(D+8,v-(P<1?x(R):Math.sin(R*6.28)*.5)*N)}y.stroke()}),Rt(y,"72",400,62,62,"#59f08e","700","right"),Rt(y,"97",400,145,50,"#5ac8ff","700","right"),Rt(y,"16",400,225,44,"#ffd34a","700","right")}))}),t.en(u-.95,0,-2.4,0,()=>{t.cil(.012,.012,1.9,d,0,.95,0),t.caja(.14,.22,.05,z("vidrio","#dfeef2",1,{roughness:.15}),.06,1.7,0,{bisel:.02}),t.tubo([[.06,1.58,0],[.12,1.2,.1],[.5,.9,.5]],.004,z("plastico","#cfe2e8")),t.cil(.16,.18,.03,z("mate","#33383d"),0,.03,0)}),t.en(u+1.05,0,-.5,-qe/2,()=>t.silla("#3a6f7c",!1));for(let m=0;m<14;m++)t.caja(.17,2.1,.025,z("tela","#a9cdd3",.3),4.05+.02*(m%2),1.35,-3.05+m*.165,{ry:m%2?.5:-.5});t.caja(.03,.03,2.5,d,4.05,2.42,-1.95),t.en(6.6,0,2.3,qe,()=>{t.caja(.6,.85,.5,h,0,.5,0);for(let m=0;m<3;m++)t.caja(.52,.2,.02,z("plastico","#7fa9b8"),0,.28+m*.25,.26);t.tope(0,0,.6,.5)}),t.en(-6.1,0,1.1,qe/2+.3,()=>{t.modelo("wheelchair_01"),t.tope(0,0,.8,1)}),t.modelo("korean_fire_extinguisher_01",5.4,0,2.95,qe),t.modelo("wall_clock",-.1,2.35,-3.13,0,{s:1.1}),t.modelo("potted_plant_04",-3.2,1.1,-1.2,0,{s:1.3}),t.modelo("medical_box",6.6,.93,2.3,qe,{s:.8}),fd(t,[-4.6,-.8,3,5.8],[.1],3,e?"#ffffff":"#e8f3ff",4),Fs(t,e?"#f4faff":"#dce8f0","#8b9698",e?1.05:.75),e?eo(t,"#fff0d4",3.5,[8,6,-10],[3,0,0],8):to(t,"#eef6ff",28,[1,2.9,1.2],[.6,0,-.6],1.3,18);for(let m of[-4.4,.6,5.2])t.luz("#eaf4ff",e?6:8,m,2.5,.4,8);if(i){let m=t.luz("#ff3324",4,-1.9,1.3,-2.4,6);t.vivos.push((_,y)=>{m.intensity=3+Math.sin(y*3)*1.6})}return{o:t,puntos:{recepcion:[-1.6,-.35],sistemas:[1,-2.05],osvaldo:[4.55,-.75],puerta:[-5.2,2.3],rack:[3.3,-1.9],espera:[-2.2,1.7]},medio:[0,1.6,.4]}}var Rd={};Wd(Rd,{bateria:()=>h0,cable:()=>zm,clave:()=>i0,cobertura:()=>Qm,conectar:()=>Wm,configurar:()=>Km,copias:()=>_0,correo:()=>f0,fibra:()=>s0,fuente:()=>Bm,fusion:()=>a0,macana:()=>l0,permisos:()=>Jm,probador:()=>km,procesos:()=>x0,registros:()=>y0,restaurar:()=>c0,separar:()=>Xm,tormenta:()=>d0,virus:()=>g0});var we=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild},Gt=i=>new Promise(e=>setTimeout(e,i)),vd=i=>Math.floor(Math.random()*i),Fm=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=vd(t+1);[e[t],e[n]]=[e[n],e[t]]}return e},Om=()=>innerWidth<600;function kn(i,e,t="mapa"){let n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg");return s.setAttribute("viewBox",`0 0 ${i} ${e}`),s.setAttribute("class",t),{s,pon:(o,l={},c=s,u)=>{let h=document.createElementNS(n,o);for(let d in l)h.setAttribute(d,l[d]);return u!==void 0&&(h.textContent=u),c.append(h),h},toca:(o,l,c)=>{o.setAttribute("role","button"),o.setAttribute("tabindex","0"),o.setAttribute("aria-label",l),o.addEventListener("click",c),o.addEventListener("keydown",u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),c())})}}}function rt(i,e,t,n=[]){document.body.classList.remove("libre"),document.getElementById("dialogo").hidden=!0;let s=document.getElementById("reto"),r=we(`<div class="hoja">
    <header><h2></h2><p></p></header>
    <div class="cuerpo"></div>
    <div class="nota" role="status"></div>
    <footer><button class="sec pista">Una pista</button></footer>
  </div>`);r.querySelector("h2").textContent=e,r.querySelector("header p").textContent=t,s.replaceChildren(r),s.hidden=!1,s.scrollTop=0;let a=r.querySelector(".cuerpo"),o=r.querySelector(".nota"),l=r.querySelector("footer"),c=r.querySelector(".pista"),u=0,h=(d,f="")=>{o.textContent=d,o.className="nota "+f,d&&o.scrollIntoView({block:"nearest",behavior:"smooth"}),f==="mal"&&i.son.mal(),f==="bien"&&i.son.bien()};return c.hidden=!n.length,c.onclick=()=>{h(n[Math.min(u,n.length-1)],"ayuda"),u++,i.son.toca()},{c:a,hoja:r,dice:h,get pistas(){return u},solucion(d){i.solucion=d},sigue(d="Seguir"){i.solucion=null,c.remove();let f=we('<button class="pri"></button>');if(f.textContent=d,i.mision){let x=we('<a class="abierta" target="_blank" rel="noopener">Esta misi\xF3n es c\xF3digo abierto: mir\xE1 c\xF3mo est\xE1 hecha</a>');x.href=Lc(i.mision),l.append(x)}l.append(f);let p=performance.now()+(i.prueba?0:450);return setTimeout(()=>f.focus({preventScroll:!0}),450),f.scrollIntoView({block:"nearest",behavior:"smooth"}),new Promise(x=>{f.onclick=()=>{performance.now()<p||(s.hidden=!0,x())}})}}}function Ic(i,e,t){let n=setInterval(()=>{i.quieto||t()},i.prueba?e/20:e);return()=>clearInterval(n)}var k1=[{n:"La del celular",dice:"5 V \xB7 2 A",v:5.1,a:2,centro:"+"},{n:"La de la guitarra",dice:"12 V \xB7 1 A",v:12.1,a:1,centro:"\u2212"},{n:"La de la luz de emergencia",dice:"12 V \xB7 0,3 A",v:12.3,a:.3,centro:"+"},{n:"La sin etiqueta",dice:"\xBF?",v:12,a:1.5,centro:"+"}],_d=i=>String(i).replace(".",",");async function Bm(i){let e=rt(i,"Revivir el router","Encontraste cuatro fuentes. Medilas con el tester y enchuf\xE1 la que sirva. Una equivocada puede quemarlo.",["Son tres cosas las que tienen que coincidir con la etiqueta: los voltios, los amperes y el dibujito del enchufe.","Los voltios tienen que ser iguales. Los amperes pueden sobrar, nunca faltar. Y el centro tiene que ser positivo (+).","La que no tiene etiqueta: medila."]);e.c.append(we('<div class="etiq"><b>ROUTER</b><span>12 V \u2393 1 A</span><span>centro <b>+</b></span></div>'));let t=we('<div class="lista"></div>');e.c.append(t);let n=0;return await new Promise(s=>{k1.forEach((r,a)=>{let o=we(`<div class="fuente"><div><b>${r.n}</b><small>${r.dice}</small></div><output>sin medir</output><button class="sec">Medir</button><button class="sec">Enchufar</button></div>`),[l,c]=o.querySelectorAll("button"),u=o.querySelector("output");l.onclick=async()=>{l.disabled=!0;for(let h=0;h<6;h++)u.textContent=_d((Math.random()*r.v).toFixed(1))+" V",await Gt(i.prueba?1:70);u.textContent=`${_d(r.v)} V \xB7 ${_d(r.a)} A \xB7 centro ${r.centro}`,u.classList.add("medida"),i.son.pip(900,.05,.03)},c.onclick=()=>{if(!l.disabled){e.dice("Todav\xEDa no la mediste. Lo que dice la etiqueta puede estar mal, y router hay uno solo.","mal");return}if(a===3){t.querySelectorAll("button").forEach(h=>{h.disabled=!0}),o.classList.add("ok"),e.dice("Luz verde. Mismos voltios, amperes de sobra y el centro positivo.","bien"),s();return}n++,c.disabled=!0,e.dice({0:"No prende. Le faltan voltios. No se rompe, pero no arranca.",1:"La sac\xE1s a tiempo: el centro es negativo. Con los cables al rev\xE9s lo quemabas.",2:"Prende\u2026 y se apaga. Prende\u2026 y se apaga. No le alcanza la corriente: pide 1 A y le da 0,3."}[a],"mal")},t.append(o)}),e.solucion(async()=>{let r=t.lastElementChild.querySelectorAll("button");r[0].click(),await Gt(60),r[1].click()})}),await e.sigue("Ver qu\xE9 pasa"),{errores:n}}var Di=[["blanco y naranja","#f28c28",1],["naranja","#f28c28"],["blanco y verde","#36a852",1],["azul","#2f74d0"],["blanco y azul","#2f74d0",1],["verde","#36a852"],["blanco y marr\xF3n","#8a5a35",1],["marr\xF3n","#8a5a35"]],yd=([,i,e])=>e?`repeating-linear-gradient(0deg,#f6f4ee 0 7px,${i} 7px 13px)`:i;async function zm(i){let e=rt(i,"Armar la ficha","Toc\xE1 los hilos en el orden de la hoja de Osvaldo, de izquierda a derecha.",["Mir\xE1 la hoja: el primero es el blanco y naranja.","Ojo: el azul y el verde no van juntos con su pareja. El azul es el cuarto y el verde, el sexto."]);e.c.append(we(`<ol class="orden">${Di.map(r=>`<li>${r[0]}</li>`).join("")}</ol>`),we(`<div class="ficha">${Di.map(()=>"<i></i>").join("")}</div>`),we('<div class="hilos"></div>'));let t=e.c.querySelectorAll(".ficha i"),n=e.c.querySelector(".hilos"),s=0;await new Promise(r=>{let a=new Map;Fm(Di).forEach(o=>{let l=we(`<button class="hilo"><i></i><span>${o[0]}</span></button>`);l.firstChild.style.background=yd(o),a.set(o,l),l.onclick=()=>{if(Di[s]!==o){e.dice(`Ese no va ah\xED. Sigue el ${Di[s][0]}.`,"mal");return}if(t[s].style.background=yd(o),l.disabled=!0,s++,i.son.toca(),s<8){e.dice(`${s} de 8`);return}e.dice("Ficha lista. Es el mismo orden en casi cualquier cable de red del mundo: se llama T568B.","bien"),r()},n.append(l)}),e.solucion(()=>Di.forEach(o=>a.get(o).click()))}),await e.sigue("Probar el cable")}var V1=[{n:"Cable gris",llega:[1,2,6,4,5,3,7,8],falla:"cruzado",sobre:[3,6],bien:"El 3 y el 6 est\xE1n cambiados. Alguien puso el verde con su pareja: queda lindo, pero no anda."},{n:"Cable azul",llega:[1,2,3,0,5,6,7,8],falla:"cortado",sobre:[4],bien:"El 4 no llega: ese hilo est\xE1 cortado. Raro, pero as\xED algunos equipos andan igual, lento."},{n:"Cable de la terraza",llega:[2,1,3,4,5,0,7,8],falla:"doble",sobre:[1,2,6],bien:"Ten\xEDa dos problemas: el 1 y el 2 cambiados, y el 6 cortado. Cuando encontr\xE1s una falla, segu\xED mirando."}];async function km(i){let e=rt(i,"El caj\xF3n de los cables malos","El probador prende las luces de a una, del 1 al 8. Si del otro lado prende otra, o ninguna, ah\xED est\xE1 la falla. Marc\xE1 todos los hilos malos.",["Mir\xE1 las dos filas a la vez. Cuando arriba prende la 3, \xBFqu\xE9 prende abajo?",'Toc\xE1 "Otra vez" las veces que quieras, y marc\xE1 solo los n\xFAmeros que no coinciden.']);for(let t of V1){e.c.replaceChildren(we(`<div class="probador"><h3>${t.n}</h3>
      <div class="luces"><span>Ac\xE1</span>${Di.map((l,c)=>`<i>${c+1}</i>`).join("")}</div>
      <div class="luces"><span>All\xE1</span>${Di.map((l,c)=>`<i>${c+1}</i>`).join("")}</div>
      <div class="marcas-hilo">${Di.map((l,c)=>`<button aria-pressed="false" aria-label="Hilo ${c+1}, ${l[0]}"><i style="background:${yd(l)}"></i>${c+1}</button>`).join("")}</div>
      <div class="bot"><button class="sec otra">Otra vez</button><button class="pri listo">Estos est\xE1n mal</button></div></div>`));let[n,s]=[...e.c.querySelectorAll(".luces")].map(l=>l.querySelectorAll("i")),r=[...e.c.querySelectorAll(".marcas-hilo button")];r.forEach(l=>{l.onclick=()=>{l.setAttribute("aria-pressed",l.getAttribute("aria-pressed")==="true"?"false":"true"),i.son.toca()}});let a=0,o=async()=>{let l=++a;for(let c=0;c<8;c++){if(l!==a)return;n.forEach((u,h)=>u.classList.toggle("si",h===c)),s.forEach((u,h)=>u.classList.toggle("si",h===t.llega[c]-1)),i.son.pip(500+c*60,.03,.02),await Gt(i.prueba?1:620)}l===a&&[...n,...s].forEach(c=>c.classList.remove("si"))};e.c.querySelector(".otra").onclick=o,e.dice(""),o(),await new Promise(l=>{let c=e.c.querySelector(".listo");c.onclick=()=>{let u=r.map((f,p)=>f.getAttribute("aria-pressed")==="true"?p+1:0).filter(Boolean),h=t.sobre.filter(f=>!u.includes(f)).length,d=u.filter(f=>!t.sobre.includes(f)).length;u.length?d?e.dice(`Marcaste ${d===1?"uno que anda":d+" que andan"} bien. Mir\xE1 de nuevo.`,"mal"):h?e.dice("Vas bien, pero falta alguno.","mal"):(a++,c.disabled=!0,e.dice(t.bien,"bien"),setTimeout(l,i.prueba?5:3200)):e.dice("Marc\xE1 los hilos que no coinciden.","mal")},e.solucion(()=>{r.forEach((u,h)=>{t.sobre.includes(h+1)!==(u.getAttribute("aria-pressed")==="true")&&u.click()}),c.click()})})}await e.sigue("Guardar los cables")}var G1={w:680,h:392,pared:[16,34,112,104],modem:[176,34,176,116],router:[396,34,270,116],compu:[440,254,200,112],zapa:[30,266,250,92]},H1={w:360,h:610,pared:[8,14,112,104],modem:[160,14,192,116],router:[36,176,316,116],compu:[160,352,192,112],zapa:[8,506,250,92]},Vm={pared:{n:"Pared",bocas:[["pared.linea","l\xEDnea","tel"]],luces:[]},modem:{n:"M\xF3dem",bocas:[["modem.linea","l\xEDnea","tel"],["modem.red","red","red"],["modem.luz","corr.","luz"]],luces:["luz","l\xEDnea"]},router:{n:"Router de la basura",bocas:[["router.luz","corr.","luz"],["router.wan","WAN","red"],["router.1","1","red"],["router.2","2","red"],["router.3","3","red"]],luces:["luz","internet","wifi"]},compu:{n:"Compu de Osvaldo",bocas:[["compu.red","red","red"]],luces:["internet"]},zapa:{n:"Zapatilla",bocas:[["zapa.1","","luz"],["zapa.2","","luz"],["zapa.3","","luz"]],luces:[]}},Gm={tel:"del tel\xE9fono",red:"de red",luz:"de corriente"},Hm={tel:["#c9c3b4"],luz:["#2b2f34"],red:["#3d8bff","#ffc53d","#ff6b4a","#48c774"]};function W1(i){let e=(c,u)=>!!i[c]?.startsWith(u),t=e("modem.luz","zapa"),n=t&&i["modem.linea"]==="pared.linea",s=e("router.luz","zapa"),r=s&&n&&i["router.wan"]==="modem.red",a=n&&s&&/^router\.\d/.test(i["modem.red"]||""),o=s&&/^router\.\d/.test(i["compu.red"]||""),l=n&&i["compu.red"]==="modem.red";return{modem:t,linea:n,router:s,internet:r,alReves:a,compu:l||o&&r,directo:l,porRouter:o,lista:r&&o}}async function Wm(i){let e=rt(i,"Armar la red","Arrastr\xE1 cada cable de una boca a otra, o toc\xE1 las dos. Las luces te dicen qu\xE9 anda. Para desenchufar, toc\xE1 una boca ocupada.",["Empez\xE1 por la corriente: el m\xF3dem y el router van a la zapatilla.","Segu\xED el camino de internet: entra por la pared, pasa por el m\xF3dem, despu\xE9s por el router y reci\xE9n ah\xED llega a la compu.",'En el router, la boca WAN es la entrada. Las numeradas son las salidas. M\xF3dem "red" con WAN, y la compu con la 1.']),t=Om()?H1:G1,{s:n,pon:s,toca:r}=kn(t.w,t.h,"conexion"),a=s("defs");a.innerHTML=`<linearGradient id="caja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a444e"/><stop offset=".14" stop-color="#2a323a"/><stop offset="1" stop-color="#1a2026"/></linearGradient>
    <linearGradient id="clara" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f1e9"/><stop offset="1" stop-color="#c9c4b7"/></linearGradient>
    <linearGradient id="mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3f29"/><stop offset="1" stop-color="#3a2718"/></linearGradient>
    <filter id="veta" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".006 .16" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .08 0 0 0 0 .04 0 0 0 0 .02 1.5 0 0 0 -.45"/></filter>`,s("rect",{x:0,y:0,width:t.w,height:t.h,rx:10,fill:"url(#mesa)"}),s("rect",{x:0,y:0,width:t.w,height:t.h,rx:10,filter:"url(#veta)"});let o={},l={};for(let R in Vm){let C=Vm[R],[U,B,W,G]=t[R],Q=R==="pared"||R==="zapa";if(s("rect",{x:U+3,y:B+7,width:W,height:G,rx:12,fill:"#000",opacity:.35}),R==="router")for(let Z of[.12,.88])s("rect",{x:U+W*Z-4,y:B-26,width:8,height:30,rx:4,fill:"#20272e"});s("rect",{x:U,y:B,width:W,height:G,rx:10,fill:Q?"url(#clara)":"url(#caja)",stroke:Q?"#fff":"#55626e","stroke-width":1}),s("text",{x:U+12,y:B+22,class:Q?"nom oscuro":"nom"},n,C.n);let X=U+16;C.luces.forEach(Z=>{let re=X;X+=28+Z.length*6.4,o[`${R}.${Z}`]=s("circle",{cx:re,cy:B+38,r:4.5,class:"led"}),s("text",{x:re+9,y:B+42,class:"chico"},n,Z)}),C.bocas.forEach(([Z,re,Me],He)=>{let j=W/C.bocas.length,ce=U+j*(He+.5),Se=B+G-(re?40:34),Ie=s("g",{class:"boca","data-id":Z});if(s("rect",{x:ce-Math.min(26,j/2),y:Se-24,width:Math.min(52,j),height:62,fill:"transparent"},Ie),Me==="luz"){s("circle",{cx:ce,cy:Se,r:15,class:"marco"},Ie);for(let oe of[-5,5])s("circle",{cx:ce+oe,cy:Se,r:2.4,fill:"#0a0d10"},Ie)}else{let oe=Me==="tel"?10:15;s("rect",{x:ce-oe,y:Se-13,width:oe*2,height:25,rx:3,class:"marco"+(Z==="router.wan"?" wan":"")},Ie),s("path",{d:`M${ce-oe+4} ${Se-8}h${oe*2-8}v12h-${(oe*2-8)/4}v4h-${(oe*2-8)/2}v-4h-${(oe*2-8)/4}z`,fill:"#070a0d"},Ie)}re&&s("text",{x:ce,y:Se+29,class:Q?"et oscuro":"et"},Ie,re),l[Z]={g:Ie,x:ce,y:Se,tipo:Me,n:`${C.n}, ${re||"enchufe "+(He+1)}`}})}let c=s("g",{class:"cables","pointer-events":"none"});e.c.append(n);let u={},h={},d=null,f=0,p=(R,C)=>{let U=Math.min(90,34+Math.hypot(R.x-C.x,R.y-C.y)*.22);return`M${R.x} ${R.y}C${R.x} ${R.y+U} ${C.x} ${C.y+(C.suelta?0:U)} ${C.x} ${C.y}`},x=R=>{c.replaceChildren();let C=new Set,U=(B,W,G,Q)=>{s("path",{d:B,class:"sombra"},c),s("path",{d:B,class:"cable-red",stroke:W},c),s("path",{d:B,class:"brillo"},c);for(let X of[G,Q])X&&!X.suelta&&s("rect",{x:X.x-7,y:X.y-7,width:14,height:17,rx:3,fill:W,stroke:"#0008"},c)};for(let B in u){let W=u[B];C.has(W)||(C.add(B),U(p(l[B],l[W]),h[B],l[B],l[W]))}R&&U(p(l[R.de],R),Hm[l[R.de].tipo][0],l[R.de]);for(let B in l)l[B].g.classList.toggle("elegida",B===d),l[B].g.classList.toggle("puede",!!d&&B!==d&&!u[B]&&l[B].tipo===l[d].tipo)},g,m=new Promise(R=>g=R),_=!1,y=()=>{let R=W1(u),C=(U,B,W)=>{o[U].classList.toggle("si",!!B),o[U].classList.toggle("mal",!!W)};C("modem.luz",R.modem),C("modem.l\xEDnea",R.linea),C("router.luz",R.router),C("router.internet",R.internet,R.router&&!R.internet),C("router.wifi",R.router),C("compu.internet",R.compu,R.porRouter&&!R.internet),R.lista?(_=!0,d=null,e.dice("Todo verde. Internet entra por la pared, el m\xF3dem la traduce y el router la reparte: a la compu por cable y a Teo por wifi.","bien"),g()):R.alReves?e.dice("Prenden luces, pero no hay internet. Entr\xF3 por una salida del router: as\xED no sabe que tiene que repartirla. \xBFCu\xE1l es la boca de entrada?","mal"):R.directo?e.dice("La compu navega. Pero as\xED internet es para una sola: el router qued\xF3 afuera y Teo, sin wifi.","mal"):R.internet?e.dice("El router ya tiene internet y el wifi anda. Falta la compu de Osvaldo."):R.linea?e.dice("El m\xF3dem tiene l\xEDnea. Ahora, pas\xE1sela al router."):R.modem&&R.router?e.dice("Los dos tienen corriente. \xBFPor d\xF3nde entra internet a la casa?"):e.dice("")},b=R=>{let C=u[R];delete u[R],delete u[C],i.son.toca(),y(),x()},A=(R,C)=>{if(d=null,R===C||_)return x();if(l[R].tipo!==l[C].tipo)return e.dice(`No entra: una ficha es ${Gm[l[R].tipo]} y la otra, ${Gm[l[C].tipo]}.`,"mal"),x();if(R.split(".")[0]===C.split(".")[0])return e.dice("Ese cable vuelve al mismo equipo. No lleva a ning\xFAn lado.","mal"),x();for(let B of[R,C])u[B]&&(delete u[u[B]],delete u[B]);let U=Hm[l[R].tipo];h[R]=h[C]=U[l[R].tipo==="red"?f++%U.length:0],u[R]=C,u[C]=R,i.son.golpe(520,.05,.12),y(),x()},S=R=>{_||(d?A(d,R):u[R]?b(R):(d=R,i.son.toca(),x()))},v=null,w=0,N=R=>{let C=n.getBoundingClientRect();return{x:(R.clientX-C.left)/C.width*t.w,y:(R.clientY-C.top)/C.height*t.h}};n.addEventListener("pointerdown",R=>{let C=R.target.closest?.(".boca");C&&!_&&(v={de:C.dataset.id,...N(R),ini:N(R),anda:!1})});let P=R=>{if(!v)return;let C=N(R);if(!(!v.anda&&Math.hypot(C.x-v.ini.x,C.y-v.ini.y)<14)){if(!v.anda&&u[v.de]){let U=u[v.de];b(v.de),v.de=U}v.anda=!0,d=v.de,x({de:v.de,...C,suelta:!0})}},D=R=>{if(!v)return;let C=v;if(v=null,!C.anda)return;w=performance.now(),d=null;let U=document.elementFromPoint(R.clientX,R.clientY)?.closest?.(".boca");U?A(C.de,U.dataset.id):x()};n.addEventListener("pointermove",P),addEventListener("pointerup",D),n.addEventListener("pointercancel",()=>{v&&(v=null,d=null,x())});for(let R in l)r(l[R].g,l[R].n,()=>{performance.now()-w>250&&S(R)});y(),x(),e.solucion(()=>{for(let[R,C]of[["modem.luz","zapa.1"],["router.luz","zapa.2"],["pared.linea","modem.linea"],["modem.red","router.1"],["router.1","compu.red"],["modem.red","router.wan"]])A(R,C)}),await m,removeEventListener("pointerup",D),await e.sigue("Prender el wifi")}var bd={a:["Alumnos","#4fb3ff"],d:["Docentes","#59d98c"],s:["Direcci\xF3n","#c79bff"],t:["Todas pasan","#f3f1ec"]},qm=[["Salida a internet","\u{1F310}"],["Compu del aula","\u{1F5A5}\uFE0F"],["Compu de la biblioteca","\u{1F5A5}\uFE0F"],["Wifi de los alumnos","\u{1F4F6}"],["Sala de docentes","\u{1F5A5}\uFE0F"],["Impresora de docentes","\u{1F5A8}\uFE0F"],["Compu de las notas","\u{1F5C2}\uFE0F"],["Escritorio de la directora","\u{1F5A5}\uFE0F"]],q1=[[1,0,1,"El aula entra a internet"],[2,0,1,"La biblioteca entra a internet"],[3,0,1,"El wifi de alumnos entra a internet"],[4,5,1,"Los docentes imprimen"],[4,0,1,"Los docentes entran a internet"],[7,6,1,"La directora abre las notas"],[7,0,1,"La directora entra a internet"],[1,6,0,"Desde el aula no se ven las notas"],[3,6,0,"Desde el wifi no se ven las notas"],[3,7,0,"Desde el wifi no se llega a la directora"],[2,5,0,"La biblioteca no usa la impresora de docentes"],[4,6,0,"Los docentes no abren la compu de las notas"]],X1=(i,e,t)=>i[e]===i[t]||i[e]==="t"||i[t]==="t";async function Xm(i){let e=rt(i,"Tres redes en un aparato","Hoy est\xE1n todos juntos: por eso llegaste a las notas desde el aula. Eleg\xED una red y toc\xE1 los puertos que le corresponden.",["Pon\xE9 juntos a los que trabajan juntos: las tres primeras compus son de alumnos.","La compu de las notas va con la directora. La impresora, con los docentes.",'La salida a internet la usan las tres redes: ese puerto, y solo ese, va en "Todas pasan".']),t=qm.map(()=>"a"),n="d";e.c.append(we(`<div class="redes"><div class="pinceles" role="radiogroup" aria-label="Red">${Object.entries(bd).map(([u,[h,d]])=>`<button role="radio" data-k="${u}" style="--c:${d}"><i></i>${h}</button>`).join("")}</div>
      <div class="aparato">${qm.map(([u,h],d)=>`<button data-p="${d}"><b>${d+1}</b><span>${h}</span><em>${u}</em><small></small></button>`).join("")}</div>
      <div class="bot"><button class="pri">Probar qui\xE9n llega</button></div>
      <ul class="pruebas"></ul></div>`));let s=[...e.c.querySelectorAll(".pinceles button")],r=[...e.c.querySelectorAll(".aparato button")],a=e.c.querySelector(".pruebas"),o=e.c.querySelector(".bot button"),l=()=>{s.forEach(u=>u.setAttribute("aria-checked",u.dataset.k===n)),r.forEach((u,h)=>{u.style.setProperty("--c",bd[t[h]][1]),u.querySelector("small").textContent=bd[t[h]][0]})};s.forEach(u=>u.onclick=()=>{n=u.dataset.k,i.son.toca(),l()});let c=!1;r.forEach((u,h)=>u.onclick=()=>{c||(t[h]=n,i.son.golpe(480,.04,.1),a.replaceChildren(),e.dice(""),l())}),l(),await new Promise(u=>{o.onclick=async()=>{if(c)return;c=!0,o.disabled=!0,e.dice(""),a.replaceChildren();let h=[];for(let[p,x,g,m]of q1){let _=X1(t,p,x)===!!g;_||h.push([p,x,g,m]),r.forEach((b,A)=>b.classList.toggle("viaja",A===p||A===x));let y=we(`<li class="${_?"si":"no"}"></li>`);y.textContent=m,a.append(y),i.son.pip(_?720:240,.03,.03),await Gt(i.prueba?1:170)}if(r.forEach(p=>p.classList.remove("viaja")),c=!1,!h.length){e.dice("Un solo aparato y tres redes que no se ven entre s\xED. En los equipos de verdad se llaman VLAN.","bien"),u();return}o.disabled=!1;let d=h.find(p=>!p[2]);h.find(p=>p[2])?.[1]===0?e.dice("Alguien se qued\xF3 sin internet. La salida es una sola y la usan todos.","mal"):d&&(t[d[0]]==="t"||d[1]&&t[d[1]]==="t")?e.dice('"Todas pasan" deja entrar a cualquiera. Usalo solo donde todos tienen que llegar.',"mal"):d?e.dice(`${h.length===1?"Falta una":`Faltan ${h.length}`}. Todav\xEDa hay gente que llega donde no debe.`,"mal"):e.dice("Separaste de m\xE1s: alguien no llega a lo que usa todos los d\xEDas.","mal")},e.solucion(()=>{["t","a","a","a","d","d","s","s"].forEach((h,d)=>{s.find(f=>f.dataset.k===h).click(),r[d].click()}),o.click()})}),await e.sigue("Guardar los cambios")}var jm={entrada:{t:"C\xF3mo entra a internet",p:"Internet",o:{auto:"Autom\xE1tica",usuario:"Con usuario y clave",fija:"Direcci\xF3n fija"}},seguridad:{t:"Seguridad del wifi",p:"Wifi",o:{abierta:"Sin clave",vieja:"WEP (vieja)",buena:"WPA2"}},reparto:{t:"Direcciones que reparte",p:"Casa",o:{nada:"No repartir",choca:"192.168.1.2 a 192.168.1.99",bien:"192.168.1.100 a 192.168.1.199"}},admin:{t:"Clave para entrar al router",p:"Seguridad",o:{fabrica:"admin (la de f\xE1brica)",nueva:"Una nueva, al azar"}},afuera:{t:"Entrar al router desde afuera",p:"Seguridad",o:{si:"Permitido",no:"Cerrado"}}},Md=["Internet","Wifi","Casa","Seguridad"],Ym=[[1,.95],[2,.6],[6,.85],[7,.55]],$m=i=>Ym.reduce((e,[t,n])=>e+n*Math.max(0,1-Math.abs(t-i)/5),0);function j1(i){let e=i.entrada==="usuario",t=i.reparto!=="nada",n=$m(i.canal)>.45;return{net:e,dir:t,lento:n,celular:t?e?n?["medio","se corta"]:["bien","anda"]:["mal","conectado, sin internet"]:["mal","sin direcci\xF3n"],tele:t?e?["bien","anda"]:["mal","conectada, sin internet"]:["mal","sin direcci\xF3n"],camara:i.reparto==="choca"?["mal","choca con el celular"]:e?["bien","anda"]:["medio","solo en casa"],puerta:i.seguridad!=="buena"||i.afuera==="si"&&i.admin==="fabrica"?["mal","abierta"]:i.afuera==="si"||i.admin==="fabrica"?["medio","entornada"]:["bien","cerrada"]}}async function Km(i){let e={entrada:"auto",canal:1,seguridad:"abierta",reparto:"choca",admin:"fabrica",afuera:"si"},t=rt(i,"El router de don Julio","Viene como sali\xF3 de f\xE1brica. Recorr\xE9 las cuatro solapas hasta que arriba quede todo en verde.",["Le\xE9 la orden de trabajo: dice c\xF3mo entra a internet y qu\xE9 direcci\xF3n usa la c\xE1mara.","Para el wifi, mov\xE9 el canal hasta un lugar donde no haya vecinos: del 10 para arriba est\xE1 libre.","La c\xE1mara siempre es la 192.168.1.50. Si el router reparte ese n\xFAmero a otro, chocan. En Seguridad: clave nueva y entrada de afuera cerrada."]);t.c.append(we(`<div class="router-web">
      <div class="aparatos">${[["celular","\u{1F4F1}","Celular"],["tele","\u{1F4FA}","Tele"],["camara","\u{1F4F7}","C\xE1mara"],["puerta","\u{1F512}","Seguridad"]].map(([u,h,d])=>`<div data-a="${u}"><span>${h}</span><b>${d}</b><small></small></div>`).join("")}</div>
      <p class="orden-trabajo"><b>Orden de trabajo.</b> Entra con usuario y clave. La c\xE1mara del port\xF3n usa siempre la direcci\xF3n 192.168.1.50.</p>
      <div class="solapas" role="tablist">${Md.map(u=>`<button role="tab">${u}</button>`).join("")}</div>
      <div class="ajustes" role="tabpanel"></div>
      <div class="bot"><button class="pri">Guardar y probar</button></div></div>`));let n=[...t.c.querySelectorAll(".solapas button")],s=t.c.querySelector(".ajustes"),r=0,a=()=>{let u=j1(e);for(let h of t.c.querySelectorAll(".aparatos div")){let[d,f]=u[h.dataset.a];h.className=d,h.querySelector("small").textContent=f}return u},o=(u,h)=>{e[u]=h,i.son.toca(),t.dice(""),c()},l=()=>{let{s:u,pon:h}=kn(360,150,"canales"),d=p=>26+(p-1)*30.5,f=(p,x,g)=>h("path",{class:g,d:`M${d(p)-66} 122C${d(p)-34} 122 ${d(p)-38} ${122-x*98} ${d(p)} ${122-x*98}S${d(p)+34} 122 ${d(p)+66} 122`});Ym.forEach(([p,x])=>f(p,x,"vecino")),f(e.canal,.8,$m(e.canal)>.45?"mio mal":"mio"),h("line",{x1:6,x2:354,y1:122,y2:122,class:"piso"});for(let p=1;p<=11;p++)h("text",{x:d(p),y:140,class:p===e.canal?"can si":"can"},u,p);return u};function c(){if(n.forEach((u,h)=>u.setAttribute("aria-selected",h===r)),s.replaceChildren(),Md[r]==="Wifi"){let u=we(`<fieldset><legend>Canal</legend><p>En gris, los wifis de los vecinos. En color, el de don Julio.</p>
        <input type="range" min="1" max="11" step="1" value="${e.canal}" aria-label="Canal del wifi"></fieldset>`),h=u.querySelector("input"),d=l();h.before(d),h.oninput=()=>{e.canal=+h.value;let f=l();d.replaceWith(f),d=f,t.dice(""),a()},s.append(u)}for(let u in jm){let h=jm[u];if(h.p!==Md[r])continue;let d=we(`<fieldset><legend>${h.t}</legend><div class="fichas"></div></fieldset>`);for(let f in h.o){let p=we(`<button aria-pressed="${e[u]===f}"></button>`);p.textContent=h.o[f],p.onclick=()=>o(u,f),d.lastElementChild.append(p)}s.append(d)}a()}n.forEach((u,h)=>u.onclick=()=>{r=h,i.son.toca(),c()}),c(),await new Promise(u=>{let h=t.c.querySelector(".bot button");h.onclick=()=>{let d=a(),f=d.net?d.dir?e.reparto==="choca"?["El celular recibi\xF3 la direcci\xF3n de la c\xE1mara. Dos equipos con el mismo n\xFAmero: no anda bien ninguno.",2]:e.seguridad==="abierta"?["Anda, y tambi\xE9n para toda la cuadra. El wifi no tiene clave.",1]:e.seguridad==="vieja"?["WEP es de 1999. Hoy se rompe en minutos.",1]:d.lento?["La videollamada se corta: el canal est\xE1 lleno de vecinos.",1]:e.admin==="fabrica"?["Con la clave de f\xE1brica, cualquiera que la busque puede manejar este router.",3]:e.afuera==="si"?["Se puede entrar al router desde cualquier parte del mundo. Don Julio no necesita eso.",3]:null:["Nadie reparte direcciones: los equipos llegan al router y no saben c\xF3mo llamarse.",2]:["Los equipos se conectan al router, pero el router no entra a internet. \xBFQu\xE9 dice la orden?",0];if(f){r=f[1],c(),t.dice(f[0],"mal");return}h.disabled=!0,s.querySelectorAll("button,input").forEach(p=>p.disabled=!0),n.forEach(p=>p.disabled=!0),t.dice("Todo verde. Anotaste la clave nueva en un papel y se lo diste a don Julio, no lo pegaste en el router.","bien"),u()},t.solucion(()=>{h.click(),Object.assign(e,{entrada:"usuario",canal:11,seguridad:"buena",reparto:"bien",admin:"nueva",afuera:"no"}),c(),h.click()})}),await t.sigue("Llamar a la nieta")}var Zm=[[10,10,330,10,9],[10,230,330,230,9],[10,10,10,230,9],[330,10,330,230,9],[170,10,170,135,7],[170,180,170,230,9],[10,120,110,120,4],[230,110,330,110,4],[110,120,110,165,4],[246,110,246,160,13]],no=[{n:"Pieza de Teo",x:52,y:60,min:-64},{n:"Cocina de Osvaldo",x:296,y:150,min:-64},{n:"Taller",x:280,y:48,min:-64}],Y1=(i,e,t,n,[s,r,a,o])=>{let l=(c,u,h,d,f,p)=>(h-c)*(p-u)-(d-u)*(f-c);return l(i,e,t,n,s,r)*l(i,e,t,n,a,o)<0&&l(s,r,a,o,i,e)*l(s,r,a,o,t,n)<0},Nc=(i,e,t,n)=>{let s=-33-22*Math.log10(Math.max(12,Math.hypot(t-i,n-e))/12);for(let r of Zm)Y1(i,e,t,n,r)&&(s-=r[4]);return s},$1=(i,e)=>no.every(t=>Nc(i,e,t.x,t.y)>=t.min);async function Qm(i){let e=rt(i,"Que llegue a las dos casas","Arrastr\xE1 el router. Los tres lugares tienen que quedar en verde a la vez.",["Cada pared se come un pedazo de se\xF1al, y el metal de la heladera se come mucho m\xE1s.","En la medianera hay un hueco. Por ah\xED la se\xF1al pasa sin perder nada.","Prob\xE1 en la mitad de abajo, cerca del hueco, y movelo de a poquito."]),{s:t,pon:n}=kn(340,240,"mapa plano"),s=[],r=10;for(let p=10;p<230;p+=r)for(let x=10;x<330;x+=r)s.push([n("rect",{x,y:p,width:r+.4,height:r+.4,class:"celda"}),x+r/2,p+r/2]);Zm.forEach(([p,x,g,m,_])=>n("line",{x1:p,y1:x,x2:g,y2:m,class:_>12?"pared metal":"pared"})),n("text",{x:90,y:26,class:"n2"},t,"Casa de Teo"),n("text",{x:250,y:26,class:"n2"},t,"Casa de Osvaldo"),no.forEach(p=>{p.o=n("circle",{cx:p.x,cy:p.y,r:7,class:"lugar"})});let a=n("g",{class:"router",tabindex:0,role:"slider","aria-label":"Router. Movelo con las flechas"});n("circle",{r:22,class:"agarre"},a),n("rect",{x:-11,y:-5,width:22,height:11,rx:3},a),n("path",{d:"M-7 -5V-14M7 -5V-14"},a);let o=we(`<div class="barras">${no.map(p=>`<div><span>${p.n}</span><i><b></b></i><output></output></div>`).join("")}</div>`),l=we('<button class="pri">Dejarlo ac\xE1</button>');e.c.append(t,o,l);let c=288,u=60,h=()=>{a.setAttribute("transform",`translate(${c} ${u})`);for(let[p,x,g]of s){let m=Nc(c,u,x,g);p.style.fill=m>-56?"#1f8a57":m>=-64?"#3f7a3c":m>-76?"#80682a":"#4c2427"}no.forEach((p,x)=>{let g=Nc(c,u,p.x,p.y),m=o.children[x],_=g>=p.min;p.o.classList.toggle("bien",_),m.classList.toggle("bien",_),m.querySelector("b").style.width=Math.max(4,Math.min(100,(g+95)*1.9))+"%",m.querySelector("output").textContent=_?"llega":g>-76?"se corta":"no llega"})},d=p=>{let x=t.getBoundingClientRect();c=Math.max(20,Math.min(320,(p.clientX-x.left)/x.width*340)),u=Math.max(20,Math.min(220,(p.clientY-x.top)/x.height*240)),h()},f=!1;t.style.touchAction="none",t.addEventListener("pointerdown",p=>{f=!0,t.setPointerCapture(p.pointerId),d(p)}),t.addEventListener("pointermove",p=>{f&&d(p)});for(let p of["pointerup","pointercancel"])t.addEventListener(p,()=>{f=!1});a.addEventListener("keydown",p=>{let x={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[p.key];x&&(p.preventDefault(),c=Math.max(20,Math.min(320,c+x[0])),u=Math.max(20,Math.min(220,u+x[1])),h())}),h(),await new Promise(p=>{l.onclick=()=>{let x=no.filter(g=>Nc(c,u,g.x,g.y)<g.min);if(x.length){e.dice(`Todav\xEDa no: ${x.map(g=>g.n).join(" y ")} ${x.length>1?"quedan":"queda"} sin buena se\xF1al.`,"mal");return}l.remove(),t.style.pointerEvents="none",e.dice("Llega a los tres. El wifi es como una l\xE1mpara: lo que tapa la luz, tapa la se\xF1al. Por eso no se esconde en un armario.","bien"),p()},e.solucion(()=>{for(u=20;u<=220;u+=4)for(c=20;c<=320;c+=4)if($1(c,u)){h(),l.click();return}})}),await e.sigue("Prender todo")}var io=[{n:"Alumnos",usa:["ver"]},{n:"Docentes",usa:["ver","notas"]},{n:"Secretar\xEDa",usa:["ver","legajos"]},{n:"Directora",usa:["ver","legajos","borrar"]}],Sd=[["ver","Ver notas"],["notas","Poner notas"],["legajos","Ver legajos"],["borrar","Borrar alumnos"]],K1={ver:"mira notas ajenas",notas:"cambia las notas de todos",legajos:"se lleva direcciones y tel\xE9fonos de 400 familias",borrar:"borra la escuela entera"};async function Jm(i){let e=rt(i,"Arreglar lo que rompiste","Hoy todos usan la misma clave y pueden todo. Sac\xE1 lo que sobra. Nadie puede quedarse sin hacer su trabajo.",["Pens\xE1 qu\xE9 hace cada uno en un d\xEDa normal. Si no lo hace nunca, sobra.","Las notas las pone quien da clase. La directora no da clase.","Borrar alumnos: que pueda una sola persona."]),t=io.map(()=>new Set(Sd.map(a=>a[0]))),n=we(`<div class="permisos">${io.map((a,o)=>`<fieldset><legend>${a.n}</legend>${Sd.map(([l,c])=>`<button data-i="${o}" data-k="${l}" aria-pressed="true">${c}</button>`).join("")}</fieldset>`).join("")}</div>`),s=we('<button class="pri">Simular un robo</button>');e.c.append(n,s),n.querySelectorAll("button").forEach(a=>{a.onclick=()=>{let o=t[a.dataset.i],l=a.dataset.k;o.has(l)?o.delete(l):o.add(l),a.setAttribute("aria-pressed",o.has(l)),i.son.toca()}});let r=0;return await new Promise(a=>{s.onclick=()=>{r++;for(let[o,l]of io.entries()){let c=l.usa.find(u=>!t[o].has(u));if(c){e.dice(`Suena el tel\xE9fono. ${l.n}: "No puedo ${Sd.find(u=>u[0]===c)[1].toLowerCase()}. \xBFQui\xE9n toc\xF3 esto?"`,"mal");return}}for(let[o,l]of io.entries()){let c=[...t[o]].reverse().find(u=>!l.usa.includes(u));if(c){e.dice(`Roban una clave de ${l.n.toLowerCase()}. Con eso, el ladr\xF3n ${K1[c]}. Y no hac\xEDa falta que pudieran.`,"mal");return}}s.remove(),n.querySelectorAll("button").forEach(o=>{o.disabled=!0}),e.dice("Roban una clave de alumno: ve notas. Nada m\xE1s. Eso se llama m\xEDnimo privilegio: el da\xF1o queda chiquito.","bien"),a()},e.solucion(()=>{n.querySelectorAll("button").forEach(o=>{t[o.dataset.i].has(o.dataset.k)&&!io[o.dataset.i].usa.includes(o.dataset.k)&&o.click()}),s.click()})}),await e.sigue("Guardar"),{intentos:r}}var e0=[["mate",1],["escuela",0,"Es lo primero que prueba cualquiera que sepa d\xF3nde est\xE1."],["paraguas",1],["1234",0,"Est\xE1 en todas las listas de claves robadas."],["violeta",1],["Marta",0,"Es el nombre de la directora: est\xE1 en la puerta."],["tornillo",1],["!",2],["ballena",1],["2008",0,"Los a\xF1os son de lo m\xE1s adivinable."],["domingo",1],["7",2]],t0=i=>i.reduce((e,[,t])=>e*(t===1?1e4:t===2?40:3),1)/1e9/2,n0=i=>{if(i<1)return"menos de un segundo";for(let[e,t,n]of[[60,"segundo","segundos"],[60,"minuto","minutos"],[24,"hora","horas"],[365,"d\xEDa","d\xEDas"],[1e3,"a\xF1o","a\xF1os"],[1e3,"mil a\xF1os","mil a\xF1os"],[1e9,"mill\xF3n de a\xF1os","millones de a\xF1os"]]){if(i<e)return`${Math.round(i).toLocaleString("es-AR")} ${Math.round(i)===1?t:n}`;i/=e}return"m\xE1s que la edad del universo"};async function i0(i){let e=rt(i,"La clave nueva","Arm\xE1 una que aguante mil a\xF1os de intentos y que la directora pueda recordar sin anotarla. Hasta cinco fichas.",["Una clave corta y rara es m\xE1s d\xE9bil que una larga y f\xE1cil.","Las palabras que tienen que ver con ella o con la escuela casi no suman.","Prob\xE1 con cinco palabras comunes que no tengan nada que ver entre s\xED."]),t=we('<div class="clave"><output class="frase">\u2026</output><div class="barra"><i></i></div><p>Se adivina en <b></b></p></div>'),n=we('<div class="fichas"></div>'),s=we('<button class="pri">Usar esta</button>');e.c.append(t,n,s);let r=[],a=()=>{let o=r.length?t0(r):0;t.querySelector(".frase").textContent=r.map(l=>l[0]).join(" ")||"\u2026",t.querySelector("b").textContent=n0(o),t.querySelector("i").style.width=Math.min(100,Math.max(0,Math.log10(o+1)/11*100))+"%"};e0.forEach(o=>{let l=we(`<button aria-pressed="false">${o[0]}</button>`);l.onclick=()=>{let c=r.indexOf(o);if(c>=0)r.splice(c,1);else if(r.length<5)r.push(o);else{e.dice("Con m\xE1s de cinco se la va a tener que anotar. Sac\xE1 alguna.","mal");return}l.setAttribute("aria-pressed",c<0),i.son.toca(),e.dice(c<0&&o[2]?o[2]:""),a()},n.append(l)}),a(),await new Promise(o=>{s.onclick=()=>{let l=r.length?t0(r):0;if(l<315e8){e.dice(l<86400?`Con esa entran en ${n0(l)}. Es la misma historia que el papelito.`:"Est\xE1 mejor, pero todav\xEDa no llega a mil a\xF1os.","mal");return}s.remove(),n.querySelectorAll("button").forEach(c=>{c.disabled=!0}),e.dice("Larga, f\xE1cil de recordar y sin nada personal. El largo le gana a los s\xEDmbolos raros.","bien"),o()},e.solucion(()=>{e0.forEach((l,c)=>{l[1]===1&&r.length<5&&n.children[c].click()}),s.click()})}),await e.sigue("Cambiar la clave")}var Ui=9,ts=i=>i<5?34+i*68:306-(i-5)*68,ns=i=>i<5?40:150,Td=["Central","1","2","3","4","5","6","7","Julio"];async function s0(i){let e=rt(i,"\xBFD\xF3nde est\xE1 el corte?","La luz sale de la central y no llega a lo de Julio. Toc\xE1 un poste para medir (20 minutos cada uno). Cuando sepas d\xF3nde est\xE1 el corte, toc\xE1 la tijera.",["Si en un poste hay luz, el corte est\xE1 m\xE1s adelante. Si no hay, est\xE1 m\xE1s atr\xE1s.","Cada medida te puede sacar de encima la mitad de los postes. \xBFCu\xE1l est\xE1 justo en el medio?","Med\xED en el 4. Seg\xFAn lo que d\xE9, med\xED en el medio de la mitad que queda."]),t=vd(Ui-1),{s:n,pon:s,toca:r}=kn(340,196),a=we('<div class="reloj">17:00</div>');e.c.append(a,n);let o=0,l=0,c=0,u=f=>{o+=f;let p=1020+o;a.textContent=`${Math.floor(p/60)%24}:${String(p%60).padStart(2,"0")}`},h=[],d=[];return await new Promise(f=>{for(let p=0;p<Ui-1;p++){let x=s("g",{class:"tramo"});s("line",{x1:ts(p),y1:ns(p),x2:ts(p+1),y2:ns(p+1),class:"fib"},x);let g=(ts(p)+ts(p+1))/2+(p===0||p===Ui-2?7:0),m=(ns(p)+ns(p+1))/2;s("circle",{cx:g,cy:m,r:24,class:"agarre"},x),s("circle",{cx:g,cy:m,r:12,class:"tijera"},x),s("text",{x:g,y:m+5,class:"ico"},x,"\u2702"),h.push(x),r(x,`El corte est\xE1 entre ${Td[p]} y ${Td[p+1]}`,()=>{if(!l){e.dice("Med\xED primero. Adivinar sale caro cuando hay que subirse a un poste.","mal");return}if(p!==t){c++,u(40),x.classList.add("sano"),e.dice("Sub\xEDs, abr\xEDs la caja y ese tramo est\xE1 sano. Perdiste 40 minutos. Mir\xE1 entre qu\xE9 dos medidas desaparece la luz.","mal");return}x.classList.add("roto"),n.style.pointerEvents="none",e.dice(l<=3&&!c?`Ah\xED est\xE1, con ${l} ${l===1?"medida":"medidas"}. Partir el problema al medio le gana siempre a ir poste por poste.`:"Ah\xED est\xE1. Partiendo el problema al medio, con tres medidas alcanzaba.","bien"),f()})}for(let p=0;p<Ui;p++){let x=s("g",{class:"nodo"+(p&&p<Ui-1?"":" fijo")});d.push(x);let g=p===0||p===Ui-1;g||s("circle",{cx:ts(p),cy:ns(p),r:24,class:"agarre"},x),s("rect",{x:ts(p)-(g?28:15),y:ns(p)-15,width:g?56:30,height:30,rx:6},x),s("text",{x:ts(p),y:ns(p)+5,class:"n1"},x,Td[p]);let m=s("text",{x:ts(p)-(p===4?34:0),y:ns(p)+32,class:"n2"},x,p===0?"\u22123,0 dBm":p===Ui-1?"sin luz":"");p===0&&x.classList.add("va"),p===Ui-1&&x.classList.add("no"),!g&&r(x,`Medir en el poste ${p}`,()=>{if(x.dataset.m)return;x.dataset.m=1,l++,u(20);let _=p<=t;m.textContent=_?`\u2212${(3+p*.3).toFixed(1).replace(".",",")} dBm`:"sin luz",x.classList.add(_?"va":"no"),i.son.pip(_?900:240,.08,.04),e.dice(_?`En el ${p} hay luz. El corte est\xE1 m\xE1s adelante.`:`En el ${p} no hay luz. El corte est\xE1 m\xE1s atr\xE1s.`)})}e.solucion(()=>{let p=0,x=Ui-1;for(;x-p>1;){let g=p+x>>1;d[g].dispatchEvent(new Event("click")),g<=t?p=g:x=g}h[p].dispatchEvent(new Event("click"))})}),await e.sigue("Subir la escalera"),{medidas:l,errores:c,min:o}}var r0=[{n:"Alcohol",i:1,antes:"Todav\xEDa tiene el pl\xE1stico: estar\xEDas limpiando la funda."},{n:"Cortadora",i:2,antes:"Si cort\xE1s con mugre, la cuchilla la mete adentro del vidrio."},{n:"Pelacables",i:0,antes:""},{n:"Fusionadora",i:3,antes:"Las puntas no est\xE1n listas. La m\xE1quina no las va a aceptar."}],Z1=["Queda el vidrio pelado: m\xE1s fino que un pelo. No lo toques con los dedos.","Rechina de limpio.",""];async function a0(i){let e=rt(i,"Unir la fibra","Eleg\xED la herramienta que toca en cada paso.",["Primero hay que llegar al vidrio.","Pelar, limpiar, cortar, soldar. Siempre en ese orden.","Al alinear, acerc\xE1 las puntas hasta que casi se toquen y busc\xE1 que las dos l\xEDneas claras queden a la misma altura."]),t=we('<div class="punta"><i class="funda"></i><i class="vidrio"></i><i class="mugre"></i></div>'),n=we('<div class="cartas"></div>');e.c.append(t,n);let s=0,r=0;await new Promise(d=>{r0.forEach(f=>{let p=we(`<button class="carta"><b>${f.n}</b></button>`);f.b=p,p.onclick=()=>{if(f.i!==s){r++,e.dice(f.antes||"Eso ya est\xE1 hecho.","mal");return}t.dataset.paso=++s,i.son.toca(),s<3?e.dice(Z1[s-1]):d()},n.append(p)}),e.solucion(()=>[2,0,1].forEach(f=>r0[f].b.click()))}),e.c.replaceChildren(we('<div class="corte"><p>Un corte torcido no se puede soldar. Apret\xE1 cuando la cuchilla est\xE9 derecha.</p><div class="arco"><i class="zona"></i><i class="aguja"></i></div><button class="pri">Cortar</button></div>')),e.dice("");let a=e.c.querySelector(".aguja");await new Promise(d=>{let f=0,p=0,x=2.3,g=setInterval(()=>{i.quieto||(f+=.016*x,p=Math.sin(f)*40,a.style.transform=`rotate(${p}deg)`)},16);e.c.querySelector("button").onclick=()=>{if(Math.abs(p)>6){r++,x=Math.max(1.1,x-.4),e.dice(`Sali\xF3 a ${Math.abs(Math.round(p))} grados. Se tira la punta y se empieza de nuevo. Esta vez, m\xE1s despacio.`,"mal");return}clearInterval(g),e.dice("Derecho como un espejo.","bien"),setTimeout(d,i.prueba?5:1100)},e.solucion(()=>{f=Math.PI,p=0,e.c.querySelector("button").click()})}),e.c.replaceChildren(we(`<div><svg viewBox="0 0 600 220" class="lupa"><rect width="600" height="220" fill="#0a1016"/>
    <g><rect x="0" y="80" width="285" height="60" fill="#5b7488"/><rect x="0" y="105" width="285" height="10" fill="#d8f3ff"/></g>
    <g class="b"><rect x="315" y="80" width="285" height="60" fill="#5b7488"/><rect x="315" y="105" width="285" height="10" fill="#d8f3ff"/></g>
    <circle class="chispa" cx="300" cy="110" r="0" fill="#fff"/></svg>
    <label>Altura<input class="y" type="range" min="-50" max="50" value="34"></label>
    <label>Separaci\xF3n<input class="x" type="range" min="0" max="60" value="52"></label>
    <output></output><button class="pri">Soldar</button></div>`)),e.dice("");let o=d=>e.c.querySelector(d),l=o(".y"),c=o(".x"),u=()=>Math.min(9,.02+(Math.abs(+l.value+7)/14)**2*.5+(Math.abs(+c.value-12)/12)**2*.3),h=()=>{o(".b").setAttribute("transform",`translate(${+c.value-30} ${+l.value+7})`),o("output").textContent=`Se perder\xEDa: ${u().toFixed(2).replace(".",",")} dB`,o("output").className=u()<.08?"verde":u()<.5?"":"rojo"};return c.oninput=l.oninput=h,h(),await new Promise(d=>{let f=o("button");f.onclick=async()=>{f.disabled=!0;for(let p=0;p<8;p++)o(".chispa").setAttribute("r",p%2?60:26),i.son.pip(120+p*40,.04,.05,"sawtooth"),await Gt(45);if(o(".chispa").setAttribute("r",0),u()<.08){c.disabled=l.disabled=!0,f.remove(),o(".b").setAttribute("transform","translate(-30 0)"),e.dice("Uni\xF3n casi perfecta. La luz pasa como si nunca se hubiera cortado.","bien"),d();return}r++,f.disabled=!1,e.dice(u()<.5?"Peg\xF3, pero pierde luz. Rita la corta y te la hace repetir.":"No peg\xF3. Acerc\xE1 las puntas y ponelas a la misma altura.","mal")},e.solucion(()=>{l.value=-7,c.value=12,h(),f.click()})}),await e.sigue("Cerrar la caja"),{errores:r}}var Dc={"1/1":1140,"1/2":910,"1/3":950},Q1={"1/1":"barrio norte","1/2":"barrio sur","1/3":"centro","1/4":"respaldo","1/13":"Kiosco Lito"};function wd(){return{p:{"1/1":1,"1/2":1,"1/3":1,"1/4":0,"1/13":1},log:["20:00 copia autom\xE1tica guardada"],estado(){let{p:i}=this;if(i["1/4"]&&i["1/1"]&&i["1/2"]&&i["1/3"])return{anda:{},sin:3e3,bucle:!0};let t=i["1/4"]===1&&!(i["1/1"]&&i["1/2"]&&i["1/3"]),n={};for(let s in Dc)n[s]=i[s]&&!t;return{anda:n,lleno:t,sin:Object.keys(Dc).reduce((s,r)=>s+(n[r]?0:Dc[r]),0)}}}}function o0(i,e,t,n){let s=we('<div class="terminal"><pre tabindex="0"></pre><form><span>red-sur&gt;</span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando" placeholder="escrib\xED o toc\xE1 uno de abajo"></form><div class="comandos"></div></div>');e.c.append(s);let r=s.querySelector("pre"),a=s.querySelector("input"),o=h=>{r.textContent+=h+`
`,r.scrollTop=1e6},l=!1,c=async h=>{h=h.trim().toLowerCase().replace(/\s+/g," "),!(!h||l)&&(a.value="",o(`
red-sur> `+h),i.son.toca(),l=!0,await n(h,o),l=!1)};s.querySelector("form").onsubmit=h=>{h.preventDefault(),c(a.value)};let u=h=>s.querySelector(".comandos").replaceChildren(...h.map(d=>{let f=we("<button></button>");return f.textContent=d,f.onclick=()=>c(d),f}));return u(t),{dice:o,corre:c,pon:u,cierra(){s.querySelector("form").remove(),s.querySelector(".comandos").remove()}}}var Ad=i=>{let e=i.estado();return`puerto estado   qu\xE9 es         gente
`+Object.keys(i.p).map(t=>{let n=i.p[t]?e.bucle?"saltando":t==="1/4"&&e.lleno?"LLENO":"anda":"apagado";return`${t.padEnd(6)} ${n.padEnd(8)} ${Q1[t].padEnd(13)} ${Dc[t]??(t==="1/13"?"baja":"-")}`}).join(`
`)};async function l0(i){let e=i.red=wd(),t=rt(i,"Un cambio de un segundito",'El papel de Ramiro dice: "Apagar el kiosco que se dio de baja. Puerto 1/3".',['Antes de apagar algo, mir\xE1 qu\xE9 es: "ver puertos".',"Hac\xE9 lo que te parezca. Esta misi\xF3n no se puede perder: se puede aprender."]),n=!1;return await new Promise(s=>{let r=o0(i,t,["ver puertos","apagar 1/3","apagar 1/13"],async(a,o)=>{if(a==="ver puertos"){n=!0,o(Ad(e));return}let l=a.match(/^apagar (1\/\d+)$/);if(!l||!(l[1]in e.p)){o("No entiendo ese comando.");return}l[1]==="1/13"?(o("puerto 1/13 apagado"),await Gt(i.prueba?1:900),o(`AVISO: 1/13 y 1/1 comparten placa.
AVISO: placa 1 reiniciando\u2026`),await Gt(i.prueba?1:900),e.p["1/13"]=0,e.p["1/1"]=0,e.culpa="1/1",o("1/1 no volvi\xF3. 1/4 respaldo entra en uso."),t.dice("El papel estaba mal y vos lo viste. Pero nadie sab\xEDa que esos dos puertos compart\xEDan placa. Se cay\xF3 el barrio norte, y el respaldo no da abasto.","mal")):(e.p[l[1]]=0,e.culpa=l[1],o(`puerto ${l[1]} apagado`),await Gt(i.prueba?1:900),o("1/4 respaldo entra en uso."),t.dice(l[1]==="1/3"?`${n?"Lo hab\xEDas visto en la tabla: ":""}el 1/3 no era el kiosco. Era el centro. El papel estaba mal. El respaldo se llena y arrastra a todos.`:"Ese no era el kiosco. El respaldo se llena y arrastra a todos.","mal")),e.p["1/4"]=1,e.log.push(`23:07 teo: ${a}`,`23:07 ${e.culpa} apagado`,"23:07 1/4 respaldo: entra en uso","23:08 1/4 respaldo: LLENO"),r.cierra(),s()});r.dice(Ad(e)),n=!0,t.solucion(()=>r.corre("apagar 1/3"))}),await t.sigue("\u2026"),{miro:n}}async function c0(i){let e=i.red||wd();e.culpa||(e.culpa="1/3",e.p["1/3"]=0,e.p["1/4"]=1);let t=rt(i,"3.000 personas sin internet","Encontr\xE1 qu\xE9 se rompi\xF3, arreglalo y comprobalo. El reloj corre.",["Antes de tocar nada, le\xE9 el registro. Dice qu\xE9 pas\xF3 y en qu\xE9 orden.","El respaldo se prendi\xF3 solo cuando se cay\xF3 el puerto. Si prend\xE9s el puerto y dej\xE1s el respaldo, hay dos caminos y los datos dan vueltas para siempre.","Apag\xE1 1/4, prend\xE9 el puerto que se cay\xF3 y prob\xE1 con un cliente. O volv\xE9 a la copia de las 20:00: tarda m\xE1s, pero deja todo como estaba."]),n=we('<div class="tablero"><div class="reloj">0 min</div><div><b class="sin">3.000</b> sin servicio</div></div>');t.c.append(n);let s=0,r=0,a=!1,o=u=>{s+=u,n.querySelector(".reloj").textContent=s+" min"},l=()=>{let u=e.estado().sin;n.querySelector(".sin").textContent=u.toLocaleString("es-AR"),n.classList.toggle("bien",!u)};l();let c=Ic(i,6e3,()=>o(1));return await new Promise(u=>{let h=o0(i,t,["ver registro","ver puertos","probar don julio","apagar 1/4",`prender ${e.culpa}`,"volver copia","reiniciar"],async(d,f)=>{let p=e.estado();if(d==="ver registro"){a=!0,f(e.log.slice(-9).join(`
`));return}if(d==="ver puertos"){f(Ad(e));return}if(/^(probar|ping)/.test(d)){if(f("llamando a la casa de don julio\u2026"),await Gt(i.prueba?1:900),p.sin){f(p.bucle?"respuesta repetida \xB7 respuesta repetida \xB7 respuesta repetida \xB7 se pierde todo":"sin respuesta");return}f(`respuesta en 4 ms
respuesta en 4 ms
respuesta en 5 ms`),c(),h.cierra(),t.dice(`Volvi\xF3, y lo comprobaste. ${s} ${s===1?"minuto":"minutos"} sin servicio. ${a?"Leer, arreglar y probar: en ese orden.":"La pr\xF3xima, empez\xE1 por el registro."}`,"bien"),u();return}if(d==="reiniciar"){f("apagando\u2026 prendiendo\u2026"),await Gt(i.prueba?1:1400),o(12),f("listo. Volvi\xF3 con la misma configuraci\xF3n: igual de roto.");return}if(d==="volver copia"){f("cargando la copia de las 20:00\u2026"),await Gt(i.prueba?1:1600),o(6),Object.assign(e.p,wd().p),e.log.push("teo: vuelve a la copia de las 20:00"),f("hecho. Todo como estaba a las 20:00."),l(),t.dice("Una copia a mano te saca de cualquier pozo. Falta comprobar que ande.");return}let x=d.match(/^(prender|apagar) (1\/\d+)$/);if(!x||!(x[2]in e.p)){f("No entiendo ese comando. Prob\xE1 con los de abajo.");return}e.p[x[2]]=x[1]==="prender"?1:0,r++,o(1),e.log.push(`teo: ${d}`);let g=e.estado();f(`puerto ${x[2]} ${x[1]==="prender"?"prendido":"apagado"}`),g.bucle&&(e.log.push(`BUCLE: ${x[2]} y 1/4 llevan al mismo lugar`),f(`BUCLE: ${x[2]} y 1/4 llevan al mismo lugar.
Los datos dan vueltas y no salen.`),i.son.mal()),l(),g.sin||t.dice("El contador lleg\xF3 a cero. \xBFPero anda de verdad? Comprobalo.")});h.dice("Conectado como teo."),t.solucion(async()=>{for(let d of["ver registro","apagar 1/4",`prender ${e.culpa}`,"probar don julio"])await h.corre(d),await Gt(20)})}),await t.sigue("Respirar"),{min:s,tocadas:r}}var u0=900,Uc=8,Fc=[{n:"Equipo de fibra",w:55,hace:"Sin esto no hay internet para nadie",falta:"Apagaste el equipo de fibra: ya no queda nada que cuidar.",va:1},{n:"Router",w:22,hace:"Conecta el barrio con el mundo",falta:"Sin el router, el barrio no sale a ning\xFAn lado.",va:1},{n:"Enlace del hospital",w:18,hace:"Antena en el techo",falta:"El hospital se queda sin su enlace. Eso no.",va:1},{n:"Aire acondicionado",w:480,hace:"Enfr\xEDa la sala"},{n:"Luces",w:40,hace:"Dos tubos"},{n:"C\xE1maras y grabador",w:65,hace:"Vigilan la puerta"},{n:"Pantalla grande",w:70,hace:"Muestra gr\xE1ficos"},{n:"Router viejo",w:30,hace:"Qued\xF3 prendido. Nadie sabe para qu\xE9"},{n:"Ventilador",w:12,hace:"Mueve el aire del gabinete",falta:"Sin aire y sin ventilador, a las tres horas el equipo se apaga solo por calor.",va:1}];async function h0(i){let e=rt(i,"Llegar a la ma\xF1ana",`La bater\xEDa guarda ${u0} watts-hora y la luz vuelve a las 6: son ${Uc} horas. Decid\xED qu\xE9 queda prendido.`,["Las horas que dura son 900 dividido lo que gast\xE1s.","Para 8 horas, el gasto no puede pasar los 112 watts.","Lo que mira o muestra puede esperar. Lo que conecta, no. Y algo tiene que mover el aire."]),t=we('<div class="tablero"><div><b class="gasto"></b> watts</div><div>Dura <b class="dura"></b></div></div>'),n=we('<div class="barra"><i></i></div>'),s=we('<div class="equipos"></div>'),r=we('<button class="pri">Dejarlo as\xED</button>');e.c.append(t,n,s,r);let a=new Set(Fc),o=()=>u0/[...a].reduce((c,u)=>c+u.w,.01),l=()=>{let c=Math.min(99,o());t.querySelector(".gasto").textContent=[...a].reduce((u,h)=>u+h.w,0),t.querySelector(".dura").textContent=a.size?`${Math.floor(c)} h ${String(Math.floor(c%1*60)).padStart(2,"0")} min`:"\u2014",t.classList.toggle("bien",c>=Uc),n.firstChild.style.width=Math.min(100,c/Uc*100)+"%"};Fc.forEach(c=>{c.b=we(`<button aria-pressed="true"><span><b>${c.n}</b><small>${c.hace}</small></span><em>${c.w} W</em></button>`),c.b.onclick=()=>{a.has(c)?a.delete(c):a.add(c),c.b.setAttribute("aria-pressed",a.has(c)),i.son.toca(),l()},s.append(c.b)}),l(),await new Promise(c=>{r.onclick=()=>{let u=Fc.find(h=>h.va&&!a.has(h));if(u){e.dice(u.falta,"mal");return}if(o()<Uc){e.dice(`Se apaga todo a las ${String((22+Math.floor(o()))%24).padStart(2,"0")}:${String(Math.floor(o()%1*60)).padStart(2,"0")}. Hay que llegar a las 06:00.`,"mal");return}r.remove(),s.querySelectorAll("button").forEach(h=>{h.disabled=!0}),e.dice("Aguanta. Antes de comprar una bater\xEDa m\xE1s grande, fijate qu\xE9 est\xE1 prendido sin hacer falta.","bien"),c()},e.solucion(()=>{Fc.forEach(u=>{u.va||u.b.click()}),r.click()})}),await e.sigue("Cerrar el gabinete")}var Os={troncal:{n:"Troncal",x:170,y:30,h:2,d:"De ac\xE1 cuelga todo"},hosp:{n:"Hospital",x:85,y:112,h:1,de:"troncal",bat:4,d:"Terapia con bater\xEDa"},refu:{n:"Escuela refugio",x:255,y:112,h:1,de:"troncal",d:"40 evacuados"},barrio:{n:"Barrio norte",x:85,y:194,h:3,de:"hosp",d:"1.100 casas"},dueno:{n:"Campo de un amigo",x:255,y:194,h:1,de:"refu",d:"Llam\xF3 cinco veces"},osv:{n:"Casa de Osvaldo",x:85,y:276,h:1,de:"barrio",bat:8,d:"Bot\xF3n de emergencia"}},J1={troncal:"Vuelve la troncal. Ahora hay de d\xF3nde agarrarse.",refu:"En la escuela, la gente avisa a sus familias que est\xE1 bien.",barrio:"Mil cien casas prenden el router a la vez.",osv:"El bot\xF3n de Osvaldo vuelve a tener l\xEDnea.",dueno:"El amigo de Ramiro manda un pulgar para arriba."};async function d0(i){let e=rt(i,"La cuadrilla no se puede partir","Son las 22:00 y ten\xE9s siete horas de trabajo. Toc\xE1 a qui\xE9n reconectar. Lo que cuelga de un punto ca\xEDdo no puede volver antes que ese punto.",["Segu\xED las l\xEDneas desde arriba: lo primero es de donde cuelga todo.","Al hospital se le acaba la bater\xEDa a las 2 de la ma\xF1ana.","No alcanza para todos. Sum\xE1 las horas de cada camino antes de empezar."]),t=we('<div class="reloj">22:00</div>'),n=we('<p class="chico">Quedan 7 horas de trabajo.</p>'),{s,pon:r,toca:a}=kn(340,308);e.c.append(t,s,n);let o={},l=0;for(let[c,u]of Object.entries(Os))u.de&&r("line",{x1:Os[u.de].x,y1:Os[u.de].y,x2:u.x,y2:u.y,id:"l_"+c,class:"cab"});return await new Promise(c=>{let u={};for(let[h,d]of Object.entries(Os)){let f=u[h]=r("g",{class:"nodo"});r("rect",{x:d.x-78,y:d.y-25,width:156,height:50,rx:8},f),r("text",{x:d.x,y:d.y-4,class:"n1"},f,d.n),d.t=r("text",{x:d.x,y:d.y+14,class:"n2"},f,`${d.h} h \xB7 ${d.d}`),a(f,`${d.n}, ${d.h} horas`,()=>{if(o[h]!==void 0)return;if(d.de&&o[d.de]===void 0){e.dice(`No sirve todav\xEDa: cuelga de ${Os[d.de].n}, que sigue ca\xEDdo.`,"mal");return}if(l+d.h>7){e.dice(`Eso lleva ${d.h} horas y quedan ${7-l}. No llegan.`,"mal");return}l+=d.h,o[h]=l,f.classList.add("va"),s.querySelector("#l_"+h)?.classList.add("va"),t.textContent=`${String((22+l)%24).padStart(2,"0")}:00`,n.textContent=7-l?`Quedan ${7-l} ${7-l===1?"hora":"horas"} de trabajo.`:"No dan m\xE1s. Hasta ac\xE1 llegaron.";let p=h==="hosp"&&l>4;e.dice(h==="hosp"?p?"El hospital volvi\xF3, pero estuvo a oscuras y sin red. Hubo que bombear a mano.":"El hospital vuelve con bater\xEDa de sobra.":J1[h],p?"mal":"bien");for(let[g,m]of Object.entries(Os))m.bat&&o[g]===void 0&&l>=m.bat&&(u[g].classList.add("no"),m.t.textContent="Sin bater\xEDa");Object.entries(Os).some(([g,m])=>o[g]===void 0&&(!m.de||o[m.de]!==void 0)&&l+m.h<=7)||c()})}e.solucion(()=>["troncal","hosp","barrio","osv"].forEach(h=>u[h].dispatchEvent(new Event("click"))))}),await Gt(400),await e.sigue("Amanece"),{hosp:o.hosp<=4,osv:o.osv!==void 0,dueno:o.dueno!==void 0,refu:o.refu!==void 0}}var Ed={de:'El nombre dice "Droguer\xEDa Central", pero la direcci\xF3n es de otro lado: drogueria-centra1, con un uno en vez de la ele.',apuro:'Te apura y te asusta para que no pienses. "Hoy", "\xFAltimo aviso", "se corta el env\xEDo".',link:"El texto dice una p\xE1gina y el bot\xF3n lleva a otra. En la computadora se ve dejando el mouse encima; en el celular, dej\xE1ndolo apretado.",adjunto:"Parece un PDF, pero termina en .exe: es un programa. Al abrirlo, se ejecuta."},eM={logo:"El logo es el de siempre. Copiar un dibujo es lo m\xE1s f\xE1cil del mundo: no prueba nada, ni para bien ni para mal.",hola:"El saludo es normal. Saben su nombre porque est\xE1 en la p\xE1gina del hospital.",firma:"La firma parece bien. Se copia de cualquier mail viejo."};async function f0(i){let e=rt(i,"El mail que abri\xF3 Nora","Toc\xE1 las cuatro cosas que delatan que era falso.",["Le\xE9 la direcci\xF3n letra por letra, no el nombre.","Fijate en qu\xE9 termina el nombre del archivo.","\xBFEl bot\xF3n lleva a donde dice? \xBFY por qu\xE9 tanto apuro?"]),t=we(`<div class="mail">
    <button data-k="logo" class="logo">\u271A Droguer\xEDa Central</button>
    <button data-k="de"><small>De</small> Droguer\xEDa Central &lt;pagos@drogueria-centra1.example&gt;</button>
    <button data-k="hola">Estimada Nora:</button>
    <button data-k="apuro">\xDALTIMO AVISO: si la factura no se paga HOY antes de las 19, se corta el env\xEDo de medicamentos.</button>
    <button data-k="link"><u>Ver en drogueriacentral.example</u><small>lleva a: 203.0.113.77/descarga</small></button>
    <button data-k="adjunto">\u{1F4CE} Factura_8841.pdf.exe <small>2,1 MB</small></button>
    <button data-k="firma">Saludos cordiales. \xC1rea de Cobranzas</button>
  </div>`),n=we('<p class="chico">0 de 4</p>');e.c.append(t,n);let s=0,r=0;return await new Promise(a=>{t.querySelectorAll("button").forEach(o=>{o.onclick=()=>{let l=o.dataset.k;if(!Ed[l]){r++,e.dice(eM[l]),i.son.toca();return}o.disabled=!0,o.classList.add("visto"),n.textContent=`${++s} de 4`,e.dice(Ed[l],"bien"),s===4&&a()}}),e.solucion(()=>Object.keys(Ed).forEach(o=>t.querySelector(`[data-k=${o}]`).click()))}),await e.sigue("Cerrar el mail"),{errores:r}}var Oc={adm:["Admisi\xF3n",70,30],turnos:["Turnos",262,30],serv:["Historias",165,108],copias:["Copias",292,160],lab:["Laboratorio",62,210],rayos:["Rayos",225,240],centro:["Monitores",98,334],tera:["Terapia",284,334]},p0=[["adm","serv"],["turnos","adm"],["turnos","serv"],["serv","lab"],["serv","rayos"],["serv","copias"],["lab","centro"],["rayos","tera"],["centro","tera"]],m0=8;function tM(i){return new Promise(e=>{let t=rt(i,"Cortar a tiempo","El virus pasa por los cables. Toc\xE1 una tijera para desconectar. El cable celeste lleva los latidos de nueve personas.",["No hace falta cortar todo. \xBFPor d\xF3nde puede salir lo que ya est\xE1 infectado?","Historias ya est\xE1 perdida. De ah\xED salen tres cables hacia lo que todav\xEDa est\xE1 sano.","Cort\xE1 Historias\u2013Copias, Historias\u2013Laboratorio e Historias\u2013Rayos. El celeste no se toca."]),{s:n,pon:s,toca:r}=kn(340,366),a=we('<p class="chico">Ya est\xE1 en Turnos, Admisi\xF3n e Historias. El tiempo corre desde tu primer corte.</p>');t.c.append(a,n);let o=new Set(["turnos","adm","serv"]),l=new Set,c=[],u={},h=11,d=0,f=null,p=()=>{for(let g in Oc)u[g].classList.toggle("inf",o.has(g));c.forEach((g,m)=>g.classList.toggle("cor",l.has(m)))},x=()=>{if(--h>0){a.textContent=`Salta de nuevo en ${h} segundos.`;return}h=7;let g=[];p0.forEach(([_,y],b)=>{l.has(b)||(o.has(_)&&!o.has(y)&&g.push(y),o.has(y)&&!o.has(_)&&g.push(_))}),g.forEach(_=>o.add(_)),p(),g.length&&i.son.mal();let m=!l.has(m0);if(o.has("tera")||o.has("centro"))f(),n.style.pointerEvents="none",t.dice("Lleg\xF3 a terapia. Las enfermeras pasan a controlar a mano. Volv\xE9 atr\xE1s y prob\xE1 de nuevo.","mal"),t.sigue("Intentar otra vez").then(()=>e(null));else if(!g.length){f(),n.style.pointerEvents="none";let _=!o.has("copias");a.textContent="No tiene por d\xF3nde salir.",t.dice(`Frenado. ${m?"Terapia nunca perdi\xF3 los latidos.":"Pero cortaste los latidos de terapia: una enfermera por cama, toda la noche."} ${_?"Y salvaste el servidor de copias.":"El servidor de copias se perdi\xF3."}`,m?"bien":"mal"),t.sigue("Seguir").then(()=>e({lat:m,cop:_,perdidos:o.size}))}};p0.forEach(([g,m],_)=>{let[y,b]=[Oc[g],Oc[m]],A=s("g",{class:"cable"+(_===m0?" vital":"")}),S={x1:y[1],y1:y[2],x2:b[1],y2:b[2]},v=(y[1]+b[1])/2,w=(y[2]+b[2])/2;s("line",{...S,class:"toque"},A),s("line",{...S,class:"ver"},A),s("circle",{cx:v,cy:w,r:12,class:"tijera"},A),s("text",{x:v,y:w+5,class:"ico"},A,"\u2702"),c.push(A),r(A,`cable entre ${y[0]} y ${b[0]}`,()=>{if(!i.prueba&&Date.now()<d){t.dice("Todav\xEDa est\xE1s corriendo al otro cable.","mal");return}d=Date.now()+1800,l.has(_)?l.delete(_):l.add(_),t.dice(l.has(_)?"Cortado. Corr\xE9 al pr\xF3ximo.":"Lo volviste a enchufar."),i.son.toca(),p(),f??(f=Ic(i,1e3,x))})});for(let[g,[m,_,y]]of Object.entries(Oc)){let b=u[g]=s("g",{class:"nodo fijo"+(g==="tera"||g==="centro"?" vital":"")}),A=m.length*7.6+22;s("rect",{x:_-A/2,y:y-17,width:A,height:34,rx:7},b),s("text",{x:_,y:y+5,class:"n1"},b,m)}p(),t.solucion(async()=>{for(let g of[3,4,5])d=0,c[g].dispatchEvent(new Event("click"))})})}async function g0(i){let e=null,t=0;for(;!e;)e=await tM(i),t++;return{...e,vueltas:t}}var nM=[{n:"Recepci\xF3n",mal:2,l:[["navegador","Archivos de programa","4 %"],["impresora","Windows","0 %"],["x91kd.exe","Descargas","97 %"],["reloj","Windows","0 %"]],por:"Nombre sin sentido, corre desde Descargas y se come toda la m\xE1quina."},{n:"Farmacia",mal:1,l:[["stock-farmacia","Archivos de programa","38 %"],["svch0st.exe","Temporales","6 %"],["svchost.exe","Windows","2 %"],["antivirus","Archivos de programa","21 %"]],por:"Se disfraza de un programa de Windows, pero con un cero en vez de la o, y corre desde Temporales. El que m\xE1s consume no siempre es el malo."},{n:"Guardia",mal:3,l:[["historias","Archivos de programa","12 %"],["actualizador","Windows","9 %"],["placas-rayos","Archivos de programa","30 %"],["actualizador","Usuarios / nora","3 %"]],por:"Hay dos con el mismo nombre. El de Windows vive en Windows; el otro vive en la carpeta de una persona."}];async function x0(i,e){let t=nM[e],n=rt(i,`Limpiar ${t.n}`,"Uno de estos programas no es de ac\xE1. Sacalo sin cortar lo que el hospital necesita.",["Mir\xE1 desde qu\xE9 carpeta corre cada uno.","Un programa de verdad casi nunca corre desde Descargas, Temporales o la carpeta de alguien."]),s=we('<div class="equipos proc"></div>');n.c.append(s);let r=0;return await new Promise(a=>{t.l.forEach(([o,l,c],u)=>{let h=we(`<button><span><b>${o}</b><small>${l}</small></span><em>${c}</em></button>`);h.onclick=()=>{if(u!==t.mal){r++,h.disabled=!0,n.dice(`Cerraste "${o}". Desde el pasillo alguien grita que se le fue el sistema. Lo volv\xE9s a abrir.`,"mal"),setTimeout(()=>{h.disabled=!1},1500);return}s.querySelectorAll("button").forEach(d=>{d.disabled=!0}),h.classList.add("fuera"),n.dice(t.por,"bien"),a()},s.append(h)}),n.solucion(()=>s.children[t.mal].click())}),await n.sigue("Reconectarla"),{errores:r}}var v0=[{n:"Disco 1",d:"Enchufado al servidor \xB7 hoy 20:00",h:1,v:"Bloqueado. Estaba conectado y el virus lo agarr\xF3 tambi\xE9n."},{n:"La nube",d:"Se sincroniza sola \xB7 hoy 21:40",h:1,v:"Subi\xF3 los archivos ya bloqueados encima de los buenos. Copi\xF3 el problema."},{n:"Disco 3",d:"En un caj\xF3n \xB7 hoy 17:30",h:1,v:"Abre bien. Pero el virus entr\xF3 a las 17:10: adentro est\xE1 el programa dormido. Si la us\xE1s, el lunes pasa todo de nuevo.",d2:1},{n:"Disco 2",d:"En un caj\xF3n \xB7 martes",h:1,v:"Abre, est\xE1 completa y es de antes de que entraran.",ok:1}];async function _0(i){let e=rt(i,"\xBFDe d\xF3nde volvemos?","Entraron hoy a las 17:10. Hay cuatro copias. Verificar una lleva una hora. Usar una mala, toda la noche.",["Una copia que estaba enchufada durante el ataque ya no es una copia.","Que abra no alcanza. Fijate la hora: \xBFes de antes o de despu\xE9s de que entraran?"]),t=we('<div class="reloj">22:30</div>'),n=we('<div class="lista"></div>');e.c.append(t,n);let s=0,r=a=>{s+=a,t.textContent=`${String((22+s)%24).padStart(2,"0")}:30`};return await new Promise(a=>{v0.forEach(o=>{let l=we(`<div class="fuente"><div><b>${o.n}</b><small>${o.d}</small></div><output></output><button class="sec">Verificar</button><button class="sec">Usar esta</button></div>`),[c,u]=l.querySelectorAll("button");o.f=l,c.onclick=async()=>{c.disabled=!0,l.querySelector("output").textContent="verificando\u2026",await Gt(i.prueba?1:700),r(o.h),l.querySelector("output").textContent=o.ok?"sana":o.d2?"abre, con sorpresa":"no sirve",l.classList.add(o.ok?"ok":"no"),e.dice(o.v,o.ok?"bien":"mal")},u.onclick=()=>{if(o.ok){n.querySelectorAll("button").forEach(h=>{h.disabled=!0}),l.classList.add("ok"),e.dice(`${c.disabled?"":"Te la jugaste sin verificar, y sali\xF3. "}Tiene tres d\xEDas de atraso, pero est\xE1 sana. La que te salva es la que estaba desenchufada.`,"bien"),a();return}u.disabled=!0,r(3),e.dice(o.d2&&!c.disabled?"Tres horas restaurando, y a los diez minutos se bloquea todo otra vez. Tra\xEDa el virus adentro.":"Tres horas perdidas. "+o.v,"mal")},n.append(l)}),e.solucion(()=>v0[3].f.querySelectorAll("button")[1].click())}),await e.sigue("Empezar a recuperar"),{horas:s}}var iM=[["12/3","09:12","teo","10.0.4.9",'mail enviado a sistemas: "la clave del acceso remoto es la de f\xE1brica"',"aviso"],["vie","08:01","nora","10.0.2.14","entra al sistema"],["vie","09:44","vidal","10.0.3.8","abre una historia cl\xEDnica"],["vie","12:20","nora","10.0.2.14","imprime 3 hojas"],["vie","16:58","admin","203.0.113.77","clave incorrecta (acceso remoto)"],["vie","17:10","admin","203.0.113.77","entra por acceso remoto con la clave de f\xE1brica","entrada"],["vie","17:26","admin","203.0.113.77",'crea la tarea "actualizador" para las 21:30',"tarea"],["vie","17:41","vidal","10.0.3.8","cierra el sistema"],["vie","18:02","nora","10.0.2.14","abre Factura_8841.pdf.exe","factura"],["vie","18:02","antivirus","10.0.2.14","Factura_8841.pdf.exe: bloqueado, no se ejecut\xF3","freno"],["vie","18:30","nora","10.0.2.14","cierra el sistema"],["vie","21:30","actualizador","10.0.0.5","empieza a bloquear archivos","golpe"],["vie","22:15","teo","10.0.4.9","desconecta los equipos"]],so=[["\xBFPor d\xF3nde y cu\xE1ndo entraron?","entrada","Por el acceso remoto, a las 17:10. Una hora antes de que Nora abriera nada."],["\xBFQu\xE9 pas\xF3 con lo que abri\xF3 Nora?","freno","El antivirus lo fren\xF3. Nora abri\xF3 un archivo malo y no pas\xF3 nada."],["\xBFQu\xE9 dispar\xF3 el desastre?","tarea","Lo dejaron programado a las 17:26, con el usuario admin, para que explotara de noche."],["\xBFAlguien sab\xEDa de esa clave?","aviso","S\xED. Y el mail est\xE1 firmado: Teo, 12 de marzo, 9:12."]];async function y0(i){let e=rt(i,"Qu\xE9 pas\xF3 de verdad","",["Us\xE1 los filtros. Las direcciones que empiezan con 10 son de adentro del hospital; la otra viene de afuera.",'Filtr\xE1 por "admin" y mir\xE1 las horas.','Para la \xFAltima: filtr\xE1 por "teo".']),t=we('<h3 class="pregunta"></h3>'),n=we('<div class="fichas"></div>'),s=we('<div class="registro"></div>');e.c.append(t,n,s);let r="",a=0,o=0;return await new Promise(l=>{let c=iM.map(([u,h,d,f,p,x])=>{let g=we(`<button><span>${u} ${h} \xB7 <b>${d}</b> \xB7 ${f}</span>${p}</button>`);return g.onclick=()=>{let[,m,_]=so[a];if(x!==m){o++,e.dice(x==="factura"?"Eso dice que lo abri\xF3. \xBFQu\xE9 pas\xF3 despu\xE9s?":x==="golpe"?"Eso es cuando explot\xF3. \xBFQui\xE9n lo dej\xF3 preparado?":"Eso pas\xF3, pero no contesta la pregunta.","mal");return}g.classList.add("visto"),e.dice(_,"bien"),a++,a===so.length?(s.querySelectorAll("button").forEach(y=>{y.disabled=!0}),t.textContent="Ya est\xE1 todo. Tambi\xE9n lo tuyo.",l()):t.textContent=`${a+1} de 4. ${so[a][0]}`},s.append(g),{b:g,q:d,k:x}});["todos","nora","admin","vidal","teo"].forEach(u=>{let h=we(`<button aria-pressed="${u==="todos"}">${u}</button>`);h.onclick=()=>{r=u==="todos"?"":u,n.querySelectorAll("button").forEach(d=>d.setAttribute("aria-pressed",d===h)),c.forEach(d=>{d.b.hidden=!!r&&d.q!==r}),i.son.toca()},n.append(h)}),t.textContent=`1 de 4. ${so[0][0]}`,e.solucion(()=>so.forEach(([,u])=>c.find(h=>h.k===u).b.click()))}),await e.sigue("Mirar a Nora"),{errores:o}}var b0="https://github.com/juanginessalusso-svg/sin-senal",sM="juanginessalusso-svg",Bc=[{id:"fuente",nombre:"Revivir el router",tema:"Voltios, amperes y polaridad"},{id:"cable",nombre:"Armar la ficha",tema:"El orden de los hilos, T568B"},{id:"probador",nombre:"El caj\xF3n de los cables malos",tema:"Hilos cortados y cruzados",archivo:"cable"},{id:"conectar",nombre:"Armar la red",tema:"M\xF3dem, router y compu"},{id:"cobertura",nombre:"Que llegue a las dos casas",tema:"D\xF3nde va el router"},{id:"configurar",nombre:"El router de don Julio",tema:"Canal, direcciones y seguridad"},{id:"separar",nombre:"Tres redes en un aparato",tema:"VLAN"},{id:"permisos",nombre:"Arreglar lo que rompiste",tema:"Dar solo los permisos que hacen falta"},{id:"clave",nombre:"La clave nueva",tema:"Claves largas y f\xE1ciles"},{id:"fibra",nombre:"\xBFD\xF3nde est\xE1 el corte?",tema:"Partir el problema al medio"},{id:"fusion",nombre:"Unir la fibra",tema:"Pelar, limpiar, cortar y soldar"},{id:"macana",nombre:"Un cambio de un segundito",tema:"Mirar antes de apagar",archivo:"consola"},{id:"restaurar",nombre:"3.000 personas sin internet",tema:"Leer el registro y arreglar por consola",archivo:"consola"},{id:"bateria",nombre:"Llegar a la ma\xF1ana",tema:"Watts, horas y prioridades"},{id:"tormenta",nombre:"La cuadrilla no se puede partir",tema:"Qu\xE9 se arregla primero"},{id:"correo",nombre:"El mail que abri\xF3 Nora",tema:"Reconocer un mail falso"},{id:"virus",nombre:"Frenar el virus",tema:"Cortar el contagio en una red"},{id:"procesos",nombre:"Limpiar una m\xE1quina",tema:"Encontrar el programa que sobra",con:[0]},{id:"copias",nombre:"\xBFDe d\xF3nde volvemos?",tema:"Elegir una copia que sirva"},{id:"registros",nombre:"Qu\xE9 pas\xF3 de verdad",tema:"Leer un registro"}],Lc=i=>`${b0}/blob/main/src/retos/${i.archivo||i.id}.js`,M0=i=>i.autor||sM,St=Object.fromEntries(Object.entries(Rd).map(([i,e])=>[i,async(t,...n)=>{t.mision=Bc.find(s=>s.id===i);try{return await e(t,...n)}finally{t.mision=null}}]));var Cn=Math.PI,Pd='"Segoe UI",system-ui,sans-serif',S0={tinte:"#fff6ec",sat:.96,exp:1.05},rM={tinte:"#e6ecff",sat:.95,exp:1.15,bloom:.32},fi={cam:[[4.85,1.62,-1.25],[5.4,.92,-1.98]]},Id=[["El router de la basura","12 a\xF1os"],["La clave en el monitor","16 a\xF1os"],["El nuevo","22 a\xF1os"],["La macana","22 a\xF1os"],["La tormenta","24 a\xF1os"],["Viernes a la noche","25 a\xF1os"],["Lunes","25 a\xF1os"]];function w0(i){i.fijo=!0,i.rotation.order="YXZ",i.rotation.x=-Cn/2,i.position.set(5.4,.85,-.42),i.meta=0,i.acostado=!0}var Fr=async i=>{i.finCharla(),await i.espera(500)};async function aM(i){await i.lugar(pd,{},{aspecto:S0,amb:"pieza",musica:[130.8,196,329.6]}),await i.yo("teo12",-.3,.6,Cn),await i.persona("silvia",1.6,1,-Cn/2),await i.listo(),await i.titulo("Cap\xEDtulo 1","El router de la basura","Teo, 12 a\xF1os"),await i.charla([["silvia","Teo, no me pongas esa cara. Este mes tampoco llegamos con internet.","sad"],["teo12","Pero ma, la tarea la mandan por ah\xED. Soy el \xFAnico que no la entrega.","nervous"],["silvia","Ya s\xE9, mi amor. El lunes voy y hablo con la maestra.","relaxed"]]);let e=await i.elige("\xBFQu\xE9 le dec\xEDs del router que encontraste?",[["Contarle la verdad","verdad",'"Lo saqu\xE9 de la basura. Creo que lo puedo arreglar"'],["Esconderlo","esconde",'"Nada, ma. No importa"']]);i.f.c1=e==="verdad",i.f.c1?await i.charla([["teo12","Encontr\xE9 un router en la basura. Creo que lo puedo arreglar.","relaxed"],["silvia","\xBFDe la basura? Ay, Teo. Bueno, pero no me quemes la casa.","relaxed"],["silvia","En la caja de tu pap\xE1 hay cables. Fijate ah\xED.","neutral"]]):await i.charla([["teo12","Nada, ma. No importa.","sad"],["silvia","Conozco esa voz. Cuando quieras, me cont\xE1s.","neutral"]]),i.finCharla(),await i.busca("Busc\xE1 con qu\xE9 darle corriente al router",[{p:[1.15,1.75],t:"Abrir la caja",hace:"crouch_idle",fn:()=>i.di("teo12","Esta es la de la guitarra. Y ac\xE1 hay otra, sin etiqueta.",{gesto:"neutral"})},{p:[-1.75,.45],t:"Revisar el estante",hace:"work_mid",fn:()=>i.di("teo12","La de la luz de emergencia. Total, nunca anduvo.",{gesto:"relaxed"})},{p:[-1.45,1.75],t:"Mirar en el ropero",hace:"work_mid",fn:()=>i.di("teo12","El cargador del celular viejo. Con esto tengo cuatro.",{gesto:"relaxed"})}]),await i.ve("router","Probar las fuentes","Volv\xE9 al escritorio con las cuatro",{hace:"work_table",ms:900}),await St.fuente(i),await i.piensa("Se prende una luz. Despu\xE9s otra. Es la primera vez que Teo arregla algo que un grande hab\xEDa tirado."),await i.piensa('No tiene internet propio. Pero en la lista aparece uno: "OSVALDO_CASA". La clave es 12345678.'),await i.piensa("Esa noche, Teo entrega la tarea. Y todas las que deb\xEDa."),i.finCharla(),i.son.golpe(240,.2,.4),await i.ve("puerta","Abrir la puerta","Alguien golpea la puerta"),await i.lugar(md,{},{aspecto:S0,amb:"pieza"}),await i.yo("teo12",.3,.9,Cn),await i.persona("osvaldo",.1,-.75,0),await i.listo(),await i.charla([["osvaldo","As\xED que vos sos el que se colg\xF3 de mi internet.","angry"],["teo12","Perd\xF3n. No baj\xE9 nada raro. Era para la tarea.","nervous"],["osvaldo","Cuarenta a\xF1os trabaj\xE9 en tel\xE9fonos, pibe. \xBFSab\xE9s cu\xE1ntos se engancharon de una l\xEDnea m\xEDa? Cientos. \xBFSab\xE9s cu\xE1ntos me pidieron que les ense\xF1e? Ninguno.","neutral"],["osvaldo","Si la vas a usar, aprend\xE9 c\xF3mo funciona. Agarr\xE1 ese cable.","relaxed"]]),i.finCharla(),i.camina("osvaldo",1.25,-.7,{ry:-.9}),await i.ve("mesa","Armar el cable","Acercate a la mesa de Osvaldo",{r:1.3,hace:"work_table",ms:900}),await St.cable(i),await i.charla([["osvaldo","Mir\xE1 vos. Te sali\xF3 derecho a la primera.","relaxed"],["osvaldo","Ahora lo dif\xEDcil. En el estante tengo un caj\xF3n de cables que no andan. Decime por qu\xE9 no andan.","neutral"]]),i.finCharla(),await i.ve([1.9,-.45],"Agarrar el caj\xF3n","Busc\xE1 el caj\xF3n en el estante",{hace:"crouch_idle"}),await St.probador(i),await i.charla([["osvaldo","Tres de tres. Yo a tu edad los tiraba y compraba otro.","relaxed"],["osvaldo","Ahora s\xED: tra\xE9 ese router de la basura. Vamos a armar una red entera, desde la pared hasta la compu.","neutral"]]),i.finCharla(),await i.ve("mesa","Conectar los equipos","Arm\xE1 la red en la mesa",{r:1.3,hace:"work_table",ms:900}),await St.conectar(i),await i.charla([["teo12","\xBFY el wifi? En mi pieza se corta todo el tiempo.","neutral"],["osvaldo","Porque est\xE1 mal puesto. Ven\xED. Vamos a hacer que llegue a las dos casas, y que tu mam\xE1 no se entere por la factura.","relaxed"]]),i.finCharla(),await i.ve("mesa","Mover el router","Buscale un buen lugar al router",{r:1.3}),await St.cobertura(i),await i.charla([["teo12","\xA1Anda! \xA1Anda todo!","relaxed"],["osvaldo","Escuchame bien, porque esto no viene en ning\xFAn manual. Una red no son cables. Es gente. Cada lucecita de esas es alguien esperando algo.","neutral"],["osvaldo","Y cuando te mandes una macana, que te vas a mandar, avis\xE1. Siempre. El que avisa se equivoca una vez. El que se calla, dos.","neutral"]]),await Fr(i)}async function oM(i){await i.lugar(gd,{},{aspecto:{tinte:"#ffefe4",sat:.98,exp:1.25},amb:"noche",musica:[110,164.8,261.6]}),await i.yo("teo16",1.1,.9,Cn),await i.listo(),await i.titulo("Cap\xEDtulo 2","La clave en el monitor","Teo, 16 a\xF1os"),await i.piensa('Ya es "el pibe de las compus". Le arregla el celular a medio curso. Hoy apost\xF3 que pod\xEDa entrar al sistema de notas.'),await i.piensa("La secretar\xEDa qued\xF3 abierta. No hay nadie."),i.finCharla(),await i.busca("Encontr\xE1 la clave sin que te vean",[{p:"archivo",t:"Mirar los archivos",hace:"work_mid",fn:()=>i.di("teo16","Legajos. Ac\xE1 est\xE1n las direcciones de todos. Y sin llave.",{gesto:"neutral"})},{p:[2.2,-.62],t:"Mirar el otro escritorio",hace:"work_table",fn:()=>i.di("teo16","Apagada. Pero debajo del teclado hay otro papelito con la misma clave.",{gesto:"relaxed"})},{p:"compu",t:"Mirar la computadora",fn:()=>i.di("teo16","No puede ser. La clave est\xE1 pegada en el monitor.",{gesto:"relaxed"})}]);let e=await i.elige("Est\xE1s adentro. Se ven las notas de todo el curso.",[["Sacar una foto y salir","foto","Para ganar la apuesta"],["Dejar un aviso","aviso",'Escribir: "Cambien esta clave, cualquiera entra"'],["Subirte el 5 a un 7","nota","Nadie se va a dar cuenta"]]);i.f.escuela=e,await i.piensa({foto:"Clic. La foto sale movida. Le tiemblan las manos.",aviso:"Lo escribe en el mismo papelito. Le parece un buen gesto. No lo es tanto.",nota:"Pone el 7. Lo mira. Se acuerda de Osvaldo y vuelve a poner el 5. Pero el sistema guarda los dos cambios, con hora."}[e]),i.finCharla(),i.son.golpe(300,.3,.3),await i.persona("directora",1.8,2.2,Cn),await i.camina("directora",.7,.5),await i.charla([["directora","\xBFTeo? \xBFQu\xE9 est\xE1s haciendo ah\xED?","angry"]]);let t=await i.elige("Te agarraron.",[["Decir la verdad","verdad",'"Entr\xE9 con la clave del papelito"'],["Inventar algo","mentira",'"Estaba prendida, la iba a apagar"']]);i.f.c2=t==="verdad",i.f.c2?await i.charla([["teo16","Entr\xE9. Con la clave del papelito. Quer\xEDa demostrar que pod\xEDa.","sad"],["directora","Poder, puede cualquiera. La puerta estaba abierta. La pregunta es por qu\xE9 entraste vos.","neutral"],["directora","Te voy a sancionar. Pero me lo dijiste en la cara, y eso tambi\xE9n lo voy a escribir.","neutral"]]):await i.charla([["teo16","Estaba prendida. La iba a apagar.","nervous"],["directora","Teo, el sistema guarda qui\xE9n hizo cada cosa y a qu\xE9 hora. Te doy un minuto para pensar lo que acab\xE1s de decir.","angry"],["teo16","Perd\xF3n. Entr\xE9 yo.","sad"],["directora","Casi te expulso por entrar. Casi te expulso de nuevo por mentirme.","angry"]]),await i.charla([["directora","Tu mam\xE1 est\xE1 afuera. No quiso pasar.","sad"],["teo16","\xBFEst\xE1 enojada?","nervous"],["directora","Est\xE1 triste. Es peor. Ven\xED, ayudame a arreglar esto. Ya que sab\xE9s tanto.","neutral"]]),i.finCharla(),await i.busca("Sac\xE1 las claves que est\xE1n a la vista",[{p:"compu",t:"Despegar el papelito",hace:"work_mid",fn:()=>i.di("directora","Hace seis a\xF1os que est\xE1 ah\xED. Ya ni lo ve\xEDa.",{gesto:"sad"})},{p:[2.2,-.62],t:"Sacar el del teclado",hace:"work_table",fn:()=>i.di("teo16","Abajo del teclado es el segundo lugar donde se mira.",{gesto:"relaxed"})}]),await i.ve("compu","Arreglar los permisos","Volv\xE9 a la computadora",{hace:"work_table",ms:800}),await St.permisos(i),await i.charla([["directora","\xBFY la clave nueva d\xF3nde la anoto?","neutral"],["teo16","En ning\xFAn lado. Armemos una que se acuerde sola.","relaxed"]]),await St.clave(i),await i.charla([["directora","\xBFEso es una clave? Parece un poema malo.","relaxed"],["teo16","Por eso se la va a acordar.","relaxed"],["directora","Ten\xE9s talento, Teo. No lo gastes en entrar a lugares. Usalo para que no entren.","relaxed"]]),i.finCharla(),await i.charla([["directora","Una \xFAltima cosa. \xBFPor qu\xE9 se llegaba a las notas desde el aula?","neutral"],["teo16","Porque est\xE1n todas en la misma red. Con el aparato que ya tiene se pueden armar tres.","relaxed"]]),i.finCharla(),await i.ve("compu","Separar las redes","Entr\xE1 a configurar el aparato de la escuela",{hace:"work_table",ms:700}),await St.separar(i),await i.piensa('Silvia no le habla por tres semanas. Osvaldo tampoco lo reta. Le deja un cable cortado sobre la mesa, y una nota: "Arreglalo".'),await Fr(i)}async function lM(i){await i.lugar(Rc,{hora:"dia"},{aspecto:{tinte:"#fff8ee",sat:1.04,exp:.92,bloom:.1},amb:"calle",musica:[146.8,220,370],reflejo:.75}),await i.yo("teo",6.6,-5.1,-Cn/2),await i.persona("rita",5.2,-5,Cn/2),await i.persona("cliente",-4,-5,.4),await i.listo(),await i.titulo("Cap\xEDtulo 3","El nuevo","Teo, 22 a\xF1os. Primer d\xEDa en Red del Sur"),await i.charla([["rita","\xBFVos sos el nuevo? Rita. Regla uno: antes de subir, mir\xE1 los cables de luz. Regla dos: antes de tocar, med\xED.","neutral"],["teo","\xBFY la regla tres?","relaxed"],["rita","El caf\xE9 lo paga el nuevo. And\xE1 a hablar con el vecino, que hace dos d\xEDas que no tiene internet y est\xE1 que muerde.","relaxed"]]),i.finCharla(),await i.ve("cliente","Hablar con don Julio","Habl\xE1 con el vecino enojado"),await i.charla([["cliente","\xA1Dos d\xEDas! \xA1Dos d\xEDas llamando y me atiende una m\xE1quina!","angry"]]);let e=await i.elige("Don Julio espera una respuesta.",[["Escucharlo primero","escucha",'"Tiene raz\xF3n. Cu\xE9nteme qu\xE9 ve en el aparato"'],["Prometerle algo","promete",'"En diez minutos lo tiene andando"'],["Defender a la empresa","defiende",'"Hay mucha gente antes que usted"']]);i.f.julio=e,e==="escucha"?await i.charla([["teo","Tiene raz\xF3n. Cu\xE9nteme qu\xE9 ve en el aparato.","relaxed"],["cliente","Una lucecita roja. Mi nieta vive afuera, \xBFsabe? Los domingos la veo por ah\xED. Es lo \xFAnico que miro.","sad"]]):e==="promete"?await i.charla([["teo","En diez minutos lo tiene andando.","nervous"],["cliente","Eso me dijo el anterior. El anterior al anterior tambi\xE9n.","angry"]]):await i.charla([["teo","Hay mucha gente antes que usted.","neutral"],["cliente","Hace treinta a\xF1os que pago todos los meses. \xBFSabe cu\xE1ntas veces llegu\xE9 tarde? Ninguna.","angry"]]),await i.charla([["teo","Luz roja: no le llega la fibra. Vamos a buscar d\xF3nde se corta.","neutral"]]),i.finCharla(),await i.busca("Mir\xE1 la cuadra antes de subir",[{p:"poste1",t:"Mirar el poste",fn:()=>i.di("teo","Este est\xE1 sano. El cable baja bien hasta la casa.",{gesto:"neutral"})},{p:"camioneta",t:"Buscar el medidor",hace:"work_mid",fn:()=>i.di("rita","El medidor es ese. Tratalo como a tu madre: sale m\xE1s caro que la camioneta.",{gesto:"relaxed"})}]),await i.ve("caja","Empezar a medir","And\xE1 al poste de la escalera",{hace:"work_mid",ms:900}),await St.fibra(i),await i.charla([["rita","Ah\xED est\xE1. La mordi\xF3 una rata. O la enganch\xF3 un cami\xF3n. O las dos cosas.","relaxed",{plano:!0}],["rita","Dale, sub\xED. Yo te tengo la escalera. Y no la toques con los dedos.","neutral"]]),i.finCharla(),await St.fusion(i),await i.camina("rita",5.2,-4.4),await i.charla([["rita","Prolijo. \xBFQui\xE9n te ense\xF1\xF3?","relaxed"],["teo","Un vecino. Telef\xF3nico, jubilado.","relaxed"],["rita","Se nota. Los de antes no dejaban una uni\xF3n fea ni aunque nadie la viera.","relaxed"]]),i.finCharla(),await i.ve("cliente","Avisarle a don Julio","Contale que ya anda"),await i.charla([["cliente","\xA1Verde! \xA1Est\xE1 verde! Pare que la llamo. Qu\xE9dese, as\xED la saluda.","relaxed"]]),await i.charla([["teo","Deme dos minutos, don Julio. El router es nuevo y falta configurarlo.","relaxed"]]),i.finCharla(),await St.configurar(i),await i.hace("cell_phone_talk_01",2600,"cliente"),await i.piensa("En la pantalla aparece una nena con un gorro de lana. Teo se acuerda: cada lucecita es alguien esperando algo."),await Fr(i)}var Cd=(i,e)=>i.o.pantallas.tab.userData.re((t,n,s)=>{t.fillStyle="#071018",t.fillRect(0,0,n,s),t.textBaseline="middle",t.font=`700 54px ${Pd}`,t.fillStyle=e?"#ff5a4a":"#59f08e",t.fillText(e?"3.000 CLIENTES SIN SERVICIO":"TODO EN ORDEN",48,66),["Barrio norte","Barrio sur","Centro","Salida a internet"].forEach((r,a)=>{t.fillStyle="#c8d6e2",t.font=`600 38px ${Pd}`,t.fillText(r,48,166+a*96);for(let o=0;o<40;o++){let l=e&&a<3&&o>24,c=l?3:14+Math.abs(Math.sin(o*.7+a*2)+Math.sin(o*.23+a))*24;t.fillStyle=l?"#ff5a4a":"#2aa36b",t.fillRect(430+o*13.5,192+a*96-c,9,c)}})});async function cM(i){let e=await i.lugar(xd,{},{aspecto:rM,amb:"sala",musica:[98,146.8,233]});Cd(e,!1),await i.yo("teo",1.6,1.9,-2.4),await i.listo(),await i.titulo("Cap\xEDtulo 4","La macana","Tres meses despu\xE9s. 23:04"),await i.piensa("Primera guardia solo. Todo zumba parejo. Osvaldo dir\xEDa que est\xE1 todo bien: cuando algo anda mal, suena distinto."),i.finCharla(),await i.busca("Hac\xE9 la ronda de la guardia",[{p:"tablero",t:"Mirar el tablero",fn:()=>i.di("teo","Todo en orden. Tres mil personas mirando series.",{gesto:"relaxed"})},{p:"racks",t:"Revisar los equipos",hace:"work_mid",fn:()=>i.di("teo","La copia autom\xE1tica se guard\xF3 a las ocho. Bien.",{gesto:"neutral"})}]),await i.piensa('En la consola hay un papelito de Ramiro, el due\xF1o: "Apagar el kiosco que se dio de baja. Puerto 1/3. Un segundito".'),i.finCharla(),await i.ve("consola","Usar la consola","Hac\xE9 el cambio que pidi\xF3 Ramiro",{hace:"work_table",ms:800}),await St.macana(i),Cd(e,!0),i.son.mal();let t=new Kn("#ff3a2a",5,7);t.position.set(3.1,2.5,.2),e.o.g.add(t),await i.piensa("El tablero se pone rojo. Los tel\xE9fonos empiezan a sonar todos juntos."),i.finCharla(),await i.ve("tablero","Mirar el tablero","Fijate qu\xE9 se cay\xF3"),i.hace("cell_phone_talk_01",2600),await i.piensa("Atiende uno. Es don Julio. Es domingo."),await i.piensa('"Pibe, se me cort\xF3 en la mitad. La nena se qued\xF3 hablando sola."'),i.finCharla(),await i.ve("consola","Arreglarlo","Volv\xE9 a la consola",{hace:"work_table",ms:500});let n=await St.restaurar(i);i.f.min=n.min,Cd(e,!1),t.intensity=0,i.son.golpe(260,.3,.3),await i.persona("ramiro",2.4,2.3,Cn+.4),await i.camina("ramiro",.9,1.3),await i.charla([["ramiro","Me llam\xF3 hasta el intendente. \xBFQu\xE9 pas\xF3?","angry"]]);let s=await i.elige("Nadie te vio. En el registro est\xE1 tu usuario, pero Ramiro no sabe leerlo.",[['"Fui yo"',"yo","Contar todo, tambi\xE9n lo del papel"],['"Se cort\xF3 la salida"',"mentira","Echarle la culpa a otro"],['"No s\xE9, volvi\xF3 solo"',"calla","Dejarlo pasar"]]);i.f.c4=s==="yo",i.f.c4?await i.charla([["teo","Fui yo. Hice el cambio solo, sin que nadie lo revise. Lo arregl\xE9, y anot\xE9 todo.","sad"],["ramiro","\xBFY me lo dec\xEDs as\xED?","neutral"],["teo","Prefiero que se entere por m\xED. Adem\xE1s el papel ten\xEDa mal el n\xFAmero. Hay que revisar entre dos, siempre.","neutral"],["ramiro","El papel lo escrib\xED yo. Bueno. Ma\xF1ana me explic\xE1s eso de revisar entre dos.","relaxed"]]):(s==="mentira"?await i.charla([["teo","Se cort\xF3 la salida. Fue el proveedor.","nervous"]]):await i.charla([["teo","No s\xE9. Volvi\xF3 solo.","nervous"]]),await i.charla([["ramiro","Qu\xE9 raro. Bueno, mientras ande. And\xE1 a dormir.","neutral"]])),await i.piensa(i.f.c4?"Esa noche duerme. Poco, pero duerme.":"El que avisa se equivoca una vez. El que se calla, dos. Teo no duerme."),await Fr(i)}async function uM(i){await i.lugar(Rc,{hora:"noche",lluvia:!0,sinLuz:!0},{aspecto:{tinte:"#dfe8ff",sat:.95,exp:1.7,bloom:.25},amb:"lluvia",musica:[87.3,130.8,207.6],reflejo:.8}),await i.yo("teo",6.4,-4.9,-Cn/2),await i.persona("rita",4.9,-5,Cn/2),await i.listo(),await i.titulo("Cap\xEDtulo 5","La tormenta","Teo, 24 a\xF1os. 22:00"),await i.charla([["rita","\xA1Se cay\xF3 todo! Dos postes, la troncal y media ciudad sin luz. Y somos nosotros dos.","nervous"],["teo","\xBFEl hospital?","nervous"],["rita","Con bater\xEDas. Cuatro horas. Y Ramiro quiere que vayamos primero al campo de un amigo.","angry"],["teo","Primero veamos qu\xE9 qued\xF3 en pie ac\xE1.","neutral"]]),i.finCharla(),await i.busca("Revis\xE1 la cuadra bajo la lluvia",[{p:"poste1",t:"Mirar el poste",hace:"work_mid",fn:()=>i.di("teo","Aguant\xF3. Pero el cable qued\xF3 tirante. Si pasa un cami\xF3n, lo arranca.",{gesto:"nervous"})},{p:"vecino",t:"Golpear en lo de don Julio",fn:()=>i.piensa("Don Julio abre con una linterna. Est\xE1 bien. Les da dos bolsas de nailon para taparse y un termo.")},{p:"caja",t:"Abrir el gabinete",hace:"work_mid",fn:()=>i.di("teo","Est\xE1 a bater\xEDa. Y hay un mont\xF3n de cosas prendidas que no hacen falta.",{gesto:"nervous"})}]),await i.ve("caja","Cuidar la bater\xEDa","El gabinete tiene que llegar a la ma\xF1ana",{hace:"work_mid",ms:700}),await St.bateria(i),await i.charla([["rita","Listo ac\xE1. Ahora hay que elegir a d\xF3nde vamos. Y no nos va a dar la noche.","nervous"],["teo","El que elige soy yo, \xBFno?","nervous"],["rita","Hoy s\xED. Yo manejo.","neutral"]]),i.finCharla(),await i.ve("camioneta","Abrir el mapa","Mir\xE1 el mapa en la camioneta");let e=await St.tormenta(i);Object.assign(i.f,{hosp:e.hosp,osv:e.osv,dueno:e.dueno,refu:e.refu}),i.L.o.faroles&&(i.L.o.faroles.forEach((n,s)=>{n.intensity=s?60:130}),i.L.o.farolM.color.set("#ffd9a0").multiplyScalar(6)),await i.charla([["rita","Mir\xE1. Volvi\xF3 la luz.","relaxed"],["teo","Me tiembla todo.","nervous"],["rita","A m\xED tambi\xE9n. No se lo cuentes a nadie.","relaxed"]]),e.refu||await i.piensa("En la escuela, cuarenta personas pasaron la noche sin poder avisar que estaban vivas. Teo elige no mirar los mensajes."),await i.piensa(e.osv?"A las seis, Osvaldo se cae en la cocina y aprieta el bot\xF3n. La llamada entra. La ambulancia llega en nueve minutos.":"A las seis, Osvaldo se cae en la cocina y aprieta el bot\xF3n. No pasa nada: su casa sigue sin red. Lo encuentra un vecino, a las nueve."),await i.piensa("En marzo, Teo ya hab\xEDa visto algo en el hospital: el acceso desde afuera todav\xEDa tiene la clave de f\xE1brica. Mand\xF3 un mail. Nadie contest\xF3.");let t=await i.elige("El mail sigue sin respuesta.",[["Llamar ma\xF1ana sin falta","insiste","Ponerlo en el calendario"],["Ya avis\xE9, no es mi problema","deja","Alguien lo va a leer"]]);i.f.insiste=t==="insiste",await i.piensa(i.f.insiste?'Llama. Lo pasan de interno en interno. "Mandalo por mail", le dicen. Ya lo mand\xF3. No vuelve a llamar.':"Alguien lo va a leer. Seguro. Teo cierra la computadora."),await Fr(i)}var T0=(i,e)=>i.o.pan.forEach(([t],n)=>t.userData.re((s,r,a)=>{s.fillStyle="#0c3a40",s.fillRect(0,0,r,a),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font=`700 44px ${Pd}`,s.fillText("Recuperando",r/2,a*.4),s.fillStyle="#1d6a72",s.fillRect(r*.15,a*.56,r*.7,26),s.fillStyle="#59f08e",s.fillRect(r*.15,a*.56,r*Math.min(.7,e+n*.09),26)}));async function hM(i){let e=await i.lugar(Cc,{mal:!0,relleno:.8},{aspecto:{tinte:"#eef3ff",sat:.97,exp:1.02,bloom:.1},amb:"hospital",musica:[82.4,123.5,196]});w0(await i.persona("osvaldo",5.4,-.98,0,"idle_breathe_01",.74)),await i.yo("teo",-5,2.1,Cn),await i.persona("nora",-2.4,-2.05,0),await i.persona("doctora",.6,.6,-1.9),await i.listo(),await i.titulo("Cap\xEDtulo 6","Viernes a la noche","Teo, 25 a\xF1os. 21:52"),await i.camina("doctora",-3.7,1.5,{corre:!0}),await i.charla([["doctora","\xBFVos sos el de sistemas?","nervous"],["teo","Soy el de internet. \xBFQu\xE9 pas\xF3?","nervous"],["doctora","Todas las pantallas, rojas. No veo historias, no veo alergias, no veo nada. Tengo nueve personas en terapia y Osvaldo en observaci\xF3n.","angry"],["teo","\xBFOsvaldo est\xE1 ac\xE1?","sad"]]),i.finCharla(),await i.ve("recepcion","Mirar la pantalla","Acercate a la recepci\xF3n"),await i.charla([["nora","Yo no toqu\xE9 nada. Abr\xED una factura, esta tarde, y ahora esto. \xBFFui yo?","sad"],["teo","Despu\xE9s vemos. Ahora hay que frenarlo. \xBFD\xF3nde est\xE1 el equipo de red?","neutral"],["nora","Ah\xED, al lado de la puerta de Sistemas. El encargado est\xE1 de vacaciones.","nervous"]]),i.finCharla(),await i.ve("sistemas","Cortar el virus","Corr\xE9 al escritorio de Sistemas",{hace:"work_table",ms:400});let t=await St.virus(i);i.f.latidos=t.lat,await i.camina("doctora",.6,-.5),await i.charla([["doctora",t.lat?"Los monitores de terapia siguen. No s\xE9 qu\xE9 hiciste, pero siguen.":"Me qued\xE9 sin monitores en terapia. Tengo una enfermera por cama, contando a mano.",t.lat?"relaxed":"angry"],["doctora","Quieren plata. Dan tres d\xEDas. El director est\xE1 por pagar.","angry"],["teo","No. Primero veamos las copias.","neutral"]]),i.finCharla(),await i.ve("rack","Buscar las copias","Revis\xE1 las copias al lado de los equipos",{hace:"crouch_idle"}),await St.copias(i),T0(e,.15),i.f.ayuda=[i.f.c1,i.f.c2,i.f.c4].filter(Boolean).length,await i.piensa("La copia sirve. Pero cada computadora hay que limpiarla antes de reconectarla, una por una. Son cuarenta."),i.f.ayuda>=2?await i.piensa("Teo escribe en el grupo del trabajo. A la media hora llegan Rita con caf\xE9, Ramiro en pantuflas y hasta la directora de la escuela. Vinieron porque se los pidi\xF3 \xE9l."):i.f.ayuda===1?await i.piensa("Teo pide ayuda. Rita llega con caf\xE9. Los dem\xE1s leen el mensaje y no contestan."):await i.piensa("Teo pide ayuda. El mensaje queda con dos tildes. Nadie le cree demasiado, y \xE9l sabe por qu\xE9."),i.f.ayuda&&(await i.persona("rita",-5.1,2.2,Cn/2),await i.camina("rita",-3,1.2),await i.charla([["rita","Traje caf\xE9. Decime cu\xE1l agarro.","relaxed"]])),i.finCharla(),await i.busca("Limpi\xE1 las computadoras que m\xE1s urgen",[{p:"recepcion",t:"La de recepci\xF3n",hace:"work_table",ms:700,fn:()=>St.procesos(i,0)},{p:"espera",t:"La de farmacia",hace:"work_mid",ms:700,fn:()=>St.procesos(i,1)},{p:"sistemas",t:"La de la guardia",hace:"work_table",ms:700,fn:()=>St.procesos(i,2)}]),T0(e,.7),await i.charla([["doctora","Tengo historias. \xA1Tengo alergias! Cama cuatro, no le den eso.","nervous"],["teo","\xBFHay algo m\xE1s que pueda hacer?","neutral"],["doctora","S\xED. And\xE1 a verlo. Pregunt\xF3 por vos toda la noche.","relaxed"]]),i.finCharla(),await i.ve("osvaldo","Ver a Osvaldo","Son las cinco. And\xE1 a ver a Osvaldo",{r:1.6}),i.gente.osvaldo.cara({sonrisa:.5}),await i.charla([["osvaldo","Pibe. Hac\xE9s un ruido b\xE1rbaro.","relaxed",fi],["teo","Se cay\xF3 todo, Osvaldo.","sad"],["osvaldo","Y est\xE1 volviendo. Escucho los aparatos. \xBFSab\xE9s lo que es escuchar que algo vuelve?","relaxed",fi]]),i.f.osv?await i.charla([["osvaldo","La otra noche apret\xE9 el bot\xF3n y contestaron. Esa l\xEDnea la levantaste vos.","relaxed",fi]]):await i.charla([["osvaldo","La otra noche apret\xE9 el bot\xF3n y no contest\xF3 nadie. No te lo digo para que te duela. Te lo digo para que sepas que importa.","sad",fi]]),await i.piensa("Teo se queda sentado al lado hasta que sale el sol. Hay una cosa que todav\xEDa no le dijo a nadie."),await Fr(i)}async function dM(i){await i.lugar(Cc,{dia:!0,relleno:1},{aspecto:{tinte:"#fffaf2",sat:1.02,exp:1.1,bloom:.1},amb:"hospital",musica:[130.8,196,293.7]}),await i.yo("teo",-4.6,1.6,2.4),w0(await i.persona("osvaldo",5.4,-.98,0,"idle_breathe_01",.74)),await i.persona("nora",-.3,.9,-1.2),await i.persona("ramiro",-1.9,1,1.1),await i.persona("doctora",1.9,.2,-1.4),await i.listo(),await i.titulo("Cap\xEDtulo 7","Lunes","Las computadoras andan. Falta saber por qu\xE9"),await i.charla([["ramiro","El director quiere un nombre hoy. Y ya lo tiene: Nora.","neutral",{a:"nora"}],["nora","Treinta y un a\xF1os trabajo ac\xE1. Abr\xED una factura. Eso hago todos los d\xEDas: abrir facturas.","sad",{a:"ramiro"}]]),i.finCharla(),await i.busca("Pregunt\xE1 qu\xE9 vio cada uno",[{p:"nora",t:"Hablar con Nora",fn:async()=>{await i.charla([["nora","La abr\xED a las seis y dos. Me acuerdo porque ya me iba. No pas\xF3 nada, no se abri\xF3 nada.","nervous"],["teo","\xBFNada de nada? Eso es raro. \xBFMe lo mostr\xE1s?","neutral"]]),await St.correo(i)}},{p:"doctora",t:"Hablar con la doctora",fn:()=>i.charla([["doctora","A m\xED el sistema me andaba lento desde las cinco y pico. Pens\xE9 que era lo de siempre.","neutral"],["teo","Desde las cinco. Una hora antes que lo de Nora.","nervous"]])},{p:"ramiro",t:"Hablar con Ramiro",fn:()=>i.charla([["ramiro","Pibe, no te metas. Si hay un nombre, se cierra hoy y seguimos trabajando con el hospital.","neutral"],["teo","\xBFY si el nombre est\xE1 mal?","neutral"]])}]),await i.ve("sistemas","Leer los registros","Busc\xE1 qu\xE9 pas\xF3 de verdad",{hace:"work_table",ms:700}),await St.registros(i),await i.piensa("Entraron por la clave de f\xE1brica. La que \xE9l vio en marzo. La del mail. Si lo muestra, Nora queda libre, y todos van a preguntar por qu\xE9 \xE9l no insisti\xF3."),i.finCharla(),i.camina("doctora",.4,.2,{ry:-1}),await i.ve("nora","Volver con los dem\xE1s","Es ahora");let e=await i.elige("Todos te miran.",[["Mostrar el mail","dice",'"Yo sab\xEDa. Avis\xE9 una vez y me call\xE9"'],["Mostrar solo los registros","medias","Salvar a Nora, sin contar lo tuyo"],["No decir nada","calla","Que quede as\xED"]]);i.f.c7=e==="dice",i.f.fin=e,e==="dice"?await i.charla([["teo","No fue Nora. Entraron una hora antes, con la clave de f\xE1brica. Yo la vi en marzo. Mand\xE9 un mail, nadie contest\xF3, y no insist\xED.","sad"],["doctora","\xBFPor qu\xE9 nos lo cont\xE1s?","neutral"],["teo","Porque alguien me ense\xF1\xF3 que el que se calla se equivoca dos veces.","neutral"],["nora","Gracias. No sab\xE9s lo que era este fin de semana.","sad"]]):e==="medias"?await i.charla([["teo","No fue Nora. Entraron una hora antes, por una clave vieja.","nervous"],["doctora","\xBFY nadie lo sab\xEDa?","neutral"],["teo","No s\xE9.","nervous"],["nora","Gracias, Teo. De verdad.","relaxed"]]):(await i.charla([["ramiro","\xBFEncontraste algo?","neutral"],["teo","No. Nada claro.","sad"],["nora","Est\xE1 bien. Junto mis cosas.","sad"]]),i.finCharla(),i.camina("nora",-5.2,2.2),await i.espera(1800)),i.finCharla(),await i.ve("osvaldo","Despedirte de Osvaldo","Hoy le dan el alta a Osvaldo",{r:1.6}),i.gente.osvaldo.cara({sonrisa:e==="calla"?0:.6}),e==="dice"?await i.charla([["osvaldo","Me cont\xF3 la doctora. \xBFTe cost\xF3?","relaxed",fi],["teo","Much\xEDsimo.","relaxed"],["osvaldo","Bien. Lo que no cuesta no lo cuenta nadie.","relaxed",fi]]):e==="medias"?await i.charla([["osvaldo","Hiciste bien por ella.","relaxed",fi],["teo","S\xED.","sad"],["osvaldo","\xBFY por vos? No me contestes ahora.","neutral",fi]]):await i.charla([["osvaldo","Ten\xE9s cara de cable mal armado.","neutral",fi],["teo","Estoy cansado.","sad"],["osvaldo","No, pibe. Conozco lo cansado.","sad",fi]]),i.finCharla();let t=[i.f.c1,i.f.c2,i.f.c4,i.f.c7].filter(Boolean).length;i.f.honesto=t;let n=[{dice:'Nora sigue en su escritorio. En el monitor peg\xF3 un papelito amarillo que dice: "Preguntarle a Teo".',medias:"Nora sigue en su escritorio. Cada tanto, Teo abre aquel mail de marzo. Nunca lo borra.",calla:"Nora se fue un martes, con una planta y una caja. Teo no la pudo saludar."}[e],e==="dice"?t>=3?'El hospital lo llam\xF3 para rehacer toda la red. La primera regla la escribi\xF3 \xE9l: "Si avis\xE1s y nadie contesta, avis\xE1 de nuevo".':"Perdi\xF3 el contrato del hospital. Un mes despu\xE9s lo volvieron a llamar: necesitaban a alguien que dijera la verdad.":e==="medias"?"Le ofrecieron cuidar la red del hospital. Acept\xF3. Lo primero que hizo fue contestar todos los mails.":"La clave de f\xE1brica se cambi\xF3 esa semana. Nadie supo qui\xE9n la hab\xEDa visto antes. Teo s\xED.",i.f.osv||i.f.hosp?"Osvaldo volvi\xF3 al taller. Los s\xE1bados llegan chicos del barrio a armar cables. El de la mejor ficha se lleva un router de la basura.":"Osvaldo volvi\xF3 al taller. Camina con bast\xF3n y dice que es una antena."];await i.funde1(),i.final({titulo:{dice:"El que avisa",medias:"A medias",calla:"Sin se\xF1al"}[e],lin:n})}var Bs=[aM,oM,lM,cM,uM,hM,dM];var E0="ss.taller",A0=()=>{try{return new Set(JSON.parse(Ki(E0))||[])}catch{return new Set}};function R0(i,e){let t=document.querySelector("#taller"),n=t.querySelector("ol"),s=()=>{let l=A0();n.replaceChildren(...Bc.map(c=>{let u=we('<li><button class="juega"><b></b><small></small></button><a class="ver" target="_blank" rel="noopener">C\xF3digo</a></li>');u.querySelector("b").textContent=c.nombre,u.querySelector("small").textContent=`${c.tema} \xB7 @${M0(c)}`,u.classList.toggle("ya",l.has(c.id));let h=u.querySelector("a");return h.href=Lc(c),h.setAttribute("aria-label",`Ver el c\xF3digo de "${c.nombre}"`),u.querySelector("button").onclick=()=>r(c),u}))};async function r(l){t.close(),i.son.abre(),i.f={},document.querySelector("#menu").hidden=!0,history.replaceState(null,"",`?mision=${l.id}`);try{await St[l.id](i,...l.con||[]),Zi(E0,JSON.stringify([...A0().add(l.id)]))}catch(c){console.error(c),i.aviso("Esta misi\xF3n se trab\xF3. Contalo en GitHub, as\xED se arregla.")}history.replaceState(null,"",location.pathname),document.querySelector("#menu").hidden=!1,a()}let a=()=>{s(),t.open||t.showModal()};t.querySelector(".cerrar").onclick=()=>t.close();let o=Bc.find(l=>l.id===new URLSearchParams(location.search).get("mision"));return{abre:a,pedida:o,juega:r}}var xt=i=>document.querySelector(i),C0="ss.partida",Ht={};try{Ht=JSON.parse(Ki(C0))||{}}catch{}var P0=i=>{xt("#carga").hidden=!0,xt("#menu").hidden=!1,xt("#menu .chico").textContent=i,xt("#jugar").textContent="Probar de nuevo",xt("#jugar").onclick=()=>location.reload()},lt;try{lt=new wc}catch(i){throw P0("Este navegador no puede mostrar gr\xE1ficos 3D. Prob\xE1 con otro, o activ\xE1 la aceleraci\xF3n por hardware en sus opciones."),i}var fM=()=>Zi(C0,JSON.stringify(Ht));Ht.max??(Ht.max=0);Ht.f??(Ht.f=[]);window.J=lt;lt.prueba=new URLSearchParams(location.search).has("prueba");lt.prueba&&(window.LUG=Pc,lt.HIST=Bs,window.RET=St);lt.funde1=()=>lt.M.funde(1,900);async function Ld(i){try{await pM(i)}catch(e){console.error(e),lt.jugando=!1,P0("Se cort\xF3 la carga del juego. Fijate la conexi\xF3n y prob\xE1 de nuevo: lo que terminaste est\xE1 guardado.")}}async function pM(i){lt.son.abre(),xt("#menu").hidden=!0,xt("#final").hidden=!0,lt.jugando=!0;for(let e=i;e<Bs.length;e++)lt.f={...e?Ht.f[e-1]:{}},lt.cap=e,await Bs[e](lt),Ht.f[e]={...lt.f},Ht.max=Math.max(Ht.max,Math.min(e+1,Bs.length-1)),Ht.va=Math.min(e+1,Bs.length-1),e===Bs.length-1&&(Ht.fin=lt.f.fin),fM()}lt.final=({titulo:i,lin:e})=>{let t=xt("#final");t.hidden=!1,xt("#meta").hidden=!0,t.querySelector("h1").textContent=i;let n=t.querySelector(".lineas");n.replaceChildren(),e.forEach((a,o)=>{let l=document.createElement("p");l.textContent=a,l.style.animationDelay=.6+o*1.6+"s",n.append(l)});let s=t.querySelector(".cuenta"),r=lt.f.honesto;s.textContent=`Dijiste la verdad en ${r} de los 4 momentos que importaban. Hay tres finales.`};function mM(){let i=xt("#caps");i.replaceChildren(),Id.forEach(([e,t],n)=>{let s=document.createElement("button");s.disabled=n>Ht.max,s.innerHTML="<i></i><b></b><small></small>",s.querySelector("i").textContent=n+1,s.querySelector("b").textContent=n>Ht.max?"Sin jugar":e,s.querySelector("small").textContent=t,s.onclick=()=>Ld(n),i.append(s)}),xt("#jugar").textContent=Ht.va?`Seguir: ${Id[Ht.va][0]}`:"Jugar",xt("#nueva").hidden=!Ht.va,xt("#caps").hidden=!Ht.max}xt("#jugar").onclick=()=>Ld(Ht.va||0);var zc=R0(lt);xt("#sueltas").onclick=zc.abre;xt("#nueva").onclick=()=>Ld(0);xt("#otra").onclick=()=>location.reload();xt("#compartir").onclick=async()=>{let i={title:"Sin se\xF1al",text:"Un juego sobre la red que nos mantiene conectados",url:location.href.split("?")[0]};try{navigator.share?await navigator.share(i):(await navigator.clipboard.writeText(i.url),lt.aviso("Link copiado"))}catch{}};var Or=xt("#pausa"),I0=()=>{Or.open||(kc(),xt("#salir").hidden=!lt.jugando,xt("#volver").textContent=lt.jugando?"Volver al juego":"Cerrar",lt.frena(!0),Or.showModal())};Or.addEventListener("close",()=>{document.activeElement?.blur?.(),document.hidden||lt.frena(!1)});document.addEventListener("visibilitychange",()=>lt.frena(document.hidden||Or.open));var L0={auto:"Gr\xE1ficos: autom\xE1ticos",alto:"Gr\xE1ficos: los m\xE1s lindos",bajo:"Gr\xE1ficos: los m\xE1s r\xE1pidos"},kc=()=>{xt("#graf").textContent=L0[lt.M.modo],xt("#voz").textContent=lt.son.mudo?"Sonido: apagado":"Sonido: prendido"};kc();xt("#tuerca").onclick=I0;xt("#graf").onclick=()=>{let i=Object.keys(L0);lt.M.graficos(i[(i.indexOf(lt.M.modo)+1)%3]),kc()};xt("#voz").onclick=()=>{lt.son.calla(!lt.son.mudo),kc()};xt("#volver").onclick=()=>Or.close();xt("#salir").onclick=()=>location.reload();addEventListener("keydown",i=>{i.key==="Escape"&&!Or.open&&lt.jugando&&(i.preventDefault(),I0())});mM();zc.pedida&&zc.juega(zc.pedida);location.protocol==="file:"&&(xt("#menu .chico").textContent='Abrilo desde la web o con "npm run ver": los navegadores no dejan cargar los personajes desde un archivo suelto.');(async({pieza:i})=>{lt.jugando||location.protocol==="file:"||(await lt.lugar(i,{noche:!0},{aspecto:{tinte:"#e6ecff",sat:.95,exp:1.1,bloom:.35}}),!lt.jugando&&(lt.mira([1.5,1.55,1.6],[-.9,1.05,-1.9]),await lt.listo()))})(Pc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
