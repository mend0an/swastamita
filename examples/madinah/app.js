(()=>{var m2=Object.defineProperty;var g2=(i,e)=>{for(var t in e)m2(i,t,{get:e[t],enumerable:!0})};var mh=0,oc=1,gh=2;var Gi=1,xh=2,Rs=3,yi=0,zt=1,Nt=2,Vi=0,Cs=1,Pr=2,lc=3,cc=4,_h=5;var Wi=100,yh=101,vh=102,Mh=103,Sh=104,wh=200,bh=201,Eh=202,Th=203,hc=204,uc=205,Ah=206,Rh=207,Ch=208,Ph=209,Ih=210,Lh=211,kh=212,Dh=213,Nh=214,Ua=0,Fa=1,gs=2,xs=3,Oa=4,Ba=5,za=6,Ha=7,dc=0,Uh=1,Fh=2,mn=0,fc=1,pc=2,mc=3,gc=4,xc=5,_c=6,yc=7;var vc=300,ni=301,vi=302,Xi=303,Ir=304,fi=1e3,Bn=1001,Ga=1002,yt=1003,vo=1004;var Mc=1005;var Pt=1006,Oh=1007;var Dn=1008;var en=1009,Sc=1010,wc=1011,Ps=1012,Mo=1013,cn=1014,hn=1015,Ut=1016,So=1017,wo=1018,qi=1020,bc=35902,Ec=35899,Tc=1021,Ac=1022,un=1023,Hn=1026,Xn=1027,bo=1028,Eo=1029,Mi=1030,To=1031;var Ao=1033,Lr=33776,kr=33777,Dr=33778,Nr=33779,Ro=35840,Co=35841,Po=35842,Io=35843,Lo=36196,ko=37492,Do=37496,No=37488,Uo=37489,Ur=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Vo=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,Zo=37818,$o=37819,Jo=37820,Ko=37821,jo=36492,Qo=36494,el=36495,tl=36283,nl=36284,Fr=36285,il=36286;var nr=2300,Va=2301,Da=2302,Jl=2303,Kl=2400,jl=2401,Ql=2402;var Bh=3200,Rc=3201;var sl=0,zh=1,ii="",Ft="srgb",ir="srgb-linear",sr="linear",ht="srgb";var Na=7680;var Hh=519,Gh=512,Vh=513,Wh=514,Cc=515,Xh=516,qh=517,Pc=518,Ic=519,Yh=35044;var Lc="300 es",fn=2e3,_s=2001;function x2(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_2.Float16Array=Float16Array);function y2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=rr("canvas");return i.style.display="block",i}var D1={},ys=null;function kc(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function $h(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=$h(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=$h(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in D1||(D1[e]=!0,Ge(...i))}function Jh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kh={[Ua]:Ua,[gs]:za,[Oa]:Oa,[xs]:Ba,[Fa]:Fa,[za]:gs,[Ha]:Ha,[Ba]:xs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],N1=1234567,js=Math.PI/180,vs=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Dc(i,e){return(i%e+e)%e}function v2(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function M2(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function S2(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function w2(i,e=1){return e-Math.abs(Dc(i,e*2)-e)}function b2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function E2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function T2(i,e){return i+Math.floor(Math.random()*(e-i+1))}function A2(i,e){return i+Math.random()*(e-i)}function R2(i){return i*(.5-Math.random())}function C2(i){i!==void 0&&(N1=i);let e=N1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function P2(i){return i*js}function I2(i){return i*vs}function L2(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function k2(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Or(i){return Math.pow(2,Math.floor(Math.log2(i)))}function D2(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Br={DEG2RAD:js,RAD2DEG:vs,generateUUID:Yi,clamp:et,euclideanModulo:Dc,mapLinear:v2,inverseLerp:M2,lerp:Qs,damp:S2,pingpong:w2,smoothstep:b2,smootherstep:E2,randInt:T2,randFloat:A2,randFloatSpread:R2,seededRandom:C2,degToRad:P2,radToDeg:I2,isPowerOfTwo:L2,ceilPowerOfTwo:k2,floorPowerOfTwo:Or,setQuaternionFromProperEuler:D2,normalize:Qh,denormalize:jh},Hc=class Hc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var ae=Hc,pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==f||c!==u||h!==m){let g=l*f+c*u+h*m+d*y;g<0&&(f=-f,u=-u,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let M=Math.acos(g),w=Math.sin(M);x=Math.sin(x*M)/w,o=Math.sin(o*M)/w,l=l*x+f*o,c=c*x+u*o,h=h*x+m*o,d=d*x+y*o}else{l=l*x+f*o,c=c*x+u*o,h=h*x+m*o,d=d*x+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*u-c*f,e[t+1]=l*m+h*f+c*d-o*u,e[t+2]=c*m+h*u+o*f-l*d,e[t+3]=h*m-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gc=class Gc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(U1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(U1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gc.prototype.isVector3=!0;var D=Gc,El=new D,U1=new pn,Vc=class Vc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],y=s[0],g=s[3],x=s[6],M=s[1],w=s[4],S=s[7],T=s[2],_=s[5],p=s[8];return r[0]=a*y+o*M+l*T,r[3]=a*g+o*w+l*_,r[6]=a*x+o*S+l*p,r[1]=c*y+h*M+d*T,r[4]=c*g+h*w+d*_,r[7]=c*x+h*S+d*p,r[2]=f*y+u*M+m*T,r[5]=f*g+u*w+m*_,r[8]=f*x+u*S+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,m=t*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vc.prototype.isMatrix3=!0;var qe=Vc,Tl=new qe,F1=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),O1=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N2(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:F1,fromXYZ:O1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:F1,fromXYZ:O1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var rt=N2();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=rr("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U2=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var F2=0,Rl=new D,Kt=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Pt,a=Dn,o=un,l=en,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=Yi(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=vc;Kt.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(u+1)/2,T=(x+1)/2,_=(h+f)/4,p=(d+y)/4,v=(m+g)/4;return w>S&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=p/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var ut=Wc,Xa=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yo=class yo{constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,m,y,g)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,m,y,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+m*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,m=c*h,y=c*d;t[0]=f+y*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-m,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,m=c*h,y=c*d;t[0]=f-y*o,t[4]=-a*d,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*d,m=o*h,y=o*d;t[0]=l*h,t[4]=m*c-u,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-f*d,t[8]=m*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+m,t[10]=f-y*d}else if(e.order==="XZY"){let f=a*l,u=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+y,t[5]=a*h,t[9]=u*d-m,t[2]=m*d-u,t[6]=o*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O2,e,B2)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ci.crossVectors(n,nn),ci.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ci.crossVectors(n,nn)),ci.normalize(),aa.crossVectors(nn,ci),s[0]=ci.x,s[4]=aa.x,s[8]=nn.x,s[1]=ci.y,s[5]=aa.y,s[9]=nn.y,s[2]=ci.z,s[6]=aa.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],y=n[6],g=n[10],x=n[14],M=n[3],w=n[7],S=n[11],T=n[15],_=s[0],p=s[4],v=s[8],R=s[12],A=s[1],P=s[5],L=s[9],k=s[13],B=s[2],H=s[6],Y=s[10],N=s[14],J=s[3],W=s[7],K=s[11],he=s[15];return r[0]=a*_+o*A+l*B+c*J,r[4]=a*p+o*P+l*H+c*W,r[8]=a*v+o*L+l*Y+c*K,r[12]=a*R+o*k+l*N+c*he,r[1]=h*_+d*A+f*B+u*J,r[5]=h*p+d*P+f*H+u*W,r[9]=h*v+d*L+f*Y+u*K,r[13]=h*R+d*k+f*N+u*he,r[2]=m*_+y*A+g*B+x*J,r[6]=m*p+y*P+g*H+x*W,r[10]=m*v+y*L+g*Y+x*K,r[14]=m*R+y*k+g*N+x*he,r[3]=M*_+w*A+S*B+T*J,r[7]=M*p+w*P+S*H+T*W,r[11]=M*v+w*L+S*Y+T*K,r[15]=M*R+w*k+S*N+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],m=e[3],y=e[7],g=e[11],x=e[15],M=l*u-c*f,w=o*u-c*d,S=o*f-l*d,T=a*u-c*h,_=a*f-l*h,p=a*d-o*h;return t*(y*M-g*w+x*S)-n*(m*M-g*T+x*_)+s*(m*w-y*T+x*p)-r*(m*S-y*_+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],m=e[12],y=e[13],g=e[14],x=e[15],M=t*o-n*a,w=t*l-s*a,S=t*c-r*a,T=n*l-s*o,_=n*c-r*o,p=s*c-r*l,v=h*y-d*m,R=h*g-f*m,A=h*x-u*m,P=d*g-f*y,L=d*x-u*y,k=f*x-u*g,B=M*k-w*L+S*P+T*A-_*R+p*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(o*k-l*L+c*P)*H,e[1]=(s*L-n*k-r*P)*H,e[2]=(y*p-g*_+x*T)*H,e[3]=(f*_-d*p-u*T)*H,e[4]=(l*A-a*k-c*R)*H,e[5]=(t*k-s*A+r*R)*H,e[6]=(g*S-m*p-x*w)*H,e[7]=(h*p-f*S+u*w)*H,e[8]=(a*L-o*A+c*v)*H,e[9]=(n*A-t*L-r*v)*H,e[10]=(m*_-y*S+x*M)*H,e[11]=(d*S-h*_-u*M)*H,e[12]=(o*R-a*P-l*v)*H,e[13]=(t*P-n*R+s*v)*H,e[14]=(y*w-m*T-g*M)*H,e[15]=(h*T-d*w+f*M)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,m=r*d,y=a*h,g=a*d,x=o*d,M=l*c,w=l*h,S=l*d,T=n.x,_=n.y,p=n.z;return s[0]=(1-(y+x))*T,s[1]=(u+S)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(u-S)*_,s[5]=(1-(f+x))*_,s[6]=(g+M)*_,s[7]=0,s[8]=(m+w)*p,s[9]=(g-M)*p,s[10]=(1-(f+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,h=1/o,d=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===fn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_s)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===fn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===_s)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yo.prototype.isMatrix4=!0;var Ze=yo,ns=new D,bn=new Ze,O2=new D(0,0,0),B2=new D(1,1,1),ci=new D,aa=new D,nn=new D,B1=new Ze,z1=new pn,rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return B1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return z1.setFromEuler(this),this.setFromQuaternion(z1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z2=0,H1=new D,is=new pn,Zn=new Ze,oa=new D,Xs=new D,H2=new D,G2=new pn,G1=new D(1,0,0),V1=new D(0,1,0),W1=new D(0,0,1),X1={type:"added"},V2={type:"removed"},ss={type:"childadded",child:null},Cl={type:"childremoved",child:null},Pl=!0,Il=!0,Bt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new rn,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new qe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Il,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(G1,e)}rotateY(e){return this.rotateOnAxis(V1,e)}rotateZ(e){return this.rotateOnAxis(W1,e)}translateOnAxis(e,t){return H1.copy(e).applyQuaternion(this.quaternion),this.position.add(H1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(G1,e)}translateY(e){return this.translateOnAxis(V1,e)}translateZ(e){return this.translateOnAxis(W1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Xs,oa,this.up):Zn.lookAt(oa,Xs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Zn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X1),ss.child=e,this.dispatchEvent(ss),ss.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V2),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X1),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,H2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,G2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il=e}};Bt.DEFAULT_UP=new D(0,1,0);var Qn=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},W2={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Dc(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ll(a,r,e+1/3),this.g=Ll(a,r,e),this.b=Ll(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return rt.workingToColorSpace(Xt.copy(this),e),Math.round(et(Xt.r*255,0,255))*65536+Math.round(et(Xt.g*255,0,255))*256+Math.round(et(Xt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Ft){rt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Ii),En.s===0&&(En.h=Ii.h),Ii.s===0&&(Ii.h=En.h);let n=Qs(En.h,Ii.h,t),s=Qs(En.s,Ii.s,t),r=Qs(En.l,Ii.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new $e;$e.NAMES=eu;var Ui=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new D,$n=new D,kl=new D,Jn=new D,rs=new D,as=new D,q1=new D,Dl=new D,Nl=new D,Ul=new D,Fl=new ut,Ol=new ut,Bl=new ut,lr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),$n.subVectors(n,t),kl.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot($n),l=Tn.dot(kl),c=$n.dot($n),h=$n.dot(kl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),Dl.subVectors(e,n);let l=rs.dot(Dl),c=as.dot(Dl);if(l<=0&&c<=0)return t.copy(n);Nl.subVectors(e,s);let h=rs.dot(Nl),d=as.dot(Nl);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rs,a);Ul.subVectors(e,r);let u=rs.dot(Ul),m=as.dot(Ul);if(m>=0&&u<=m)return t.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(as,o);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return q1.subVectors(r,s),o=(d-h)/(d-h+(u-m)),t.copy(s).addScaledVector(q1,o);let x=1/(g+y+f);return a=y*x,o=f*x,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),ca.subVectors(this.max,qs),os.subVectors(e.a,qs),ls.subVectors(e.b,qs),cs.subVectors(e.c,qs),!zl(X2,os,ls,cs,ca)))return!1;hi.subVectors(ls,os),ui.subVectors(cs,ls),Li.subVectors(os,cs);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Li.z,Li.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Li.y,Li.x,0];return zl(t,os,ls,cs,ca)?(ha.crossVectors(hi,ui),t=[ha.x,ha.y,ha.z],zl(t,os,ls,cs,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new D,new D,new D,new D,new D,new D,new D,new D],An=new D,la=new Vn,os=new D,ls=new D,cs=new D,hi=new D,ui=new D,Li=new D,qs=new D,ca=new D,ha=new D,ki=new D,X2=[1,0,0,0,1,0,0,0,1];function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tt=new D,ua=new ae,q2=0,Pn=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qh(e,this.array)}};var cr=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y2=new Vn,Ys=new D,Hl=new D,Wn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Hl)),this.expandByPoint(Ys.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Z2=0,dn=new Ze,Gl=new Bt,hs=new D,sn=new Vn,Zs=new Vn,Fn=new D,da=new D,fa=new D,vt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x2(e)?hr:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Gl.lookAt(e),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,sn.min),fa.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(sn.min,Zs.min),fa.addVectors(sn.max,Zs.max),sn.expandByPoint(da),sn.expandByPoint(fa)):(sn.expandByPoint(Zs.min),sn.expandByPoint(Zs.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(e,c),Fn.add(hs)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let h=new D,d=new D,f=new D,u=new ae,m=new ae,y=new ae,g=new D,x=new D;function M(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,P),d.sub(h),f.sub(h),m.sub(u),y.sub(u);let L=1/(m.x*y.y-y.x*m.y);isFinite(L)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(L),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(L),o[R].add(g),o[A].add(g),o[P].add(g),l[R].add(x),l[A].add(x),l[P].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,A=w.length;R<A;++R){let P=w[R],L=P.start,k=P.count;for(let B=L,H=Math.min(e.count,L+k);B<H;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new D,T=new D,_=new D,p=new D;function v(R){_.fromBufferAttribute(s,R),p.copy(_);let A=o[R];S.copy(A),S.sub(_.multiplyScalar(_.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),T.crossVectors(p,A);let L=T.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,L)}for(let R=0,A=n.count;R<A;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let x=0;x<h;x++)f[m++]=c[u++]}return new Pn(f,h,d)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new D,$2=new D,J2=new qe,Rn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vl.subVectors(n,t).cross($2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||J2.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},K2=0,pi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Cs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new D,Wl=new D,pa=new D,ma=new D,Ya=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-a*a),d,f,u,m;if(h>0)if(d=a*l-o,f=a*o-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wl).addScaledVector(pa,f),u}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,x=n.x-a.x,M=n.y-a.y,w=n.z-a.z,S=Math.abs(l),T=Math.abs(c),_=Math.abs(h),p,v,R,A,P,L,k,B,H,Y,N,J;if(S>=T&&S>=_?(R=l,L=d,H=m,J=x,l>=0?(p=c,v=h,A=f,P=u,k=y,B=g,Y=M,N=w):(p=h,v=c,A=u,P=f,k=g,B=y,Y=w,N=M)):T>=_?(R=c,L=f,H=y,J=M,c>=0?(p=h,v=l,A=u,P=d,k=g,B=m,Y=w,N=x):(p=l,v=h,A=d,P=u,k=m,B=g,Y=x,N=w)):(R=h,L=u,H=g,J=w,h>=0?(p=l,v=c,A=d,P=f,k=m,B=y,Y=x,N=M):(p=c,v=l,A=f,P=d,k=y,B=m,Y=M,N=x)),R===0)return null;let W=p/R,K=v/R,he=1/R,ye=A-W*L,$=P-K*L,z=k-W*H,ee=B-K*H,re=Y-W*J,O=N-K*J,X=re*ee-O*z,j=ye*O-$*re,Ce=z*$-ee*ye;if(s){if(X<0||j<0||Ce<0)return null}else if((X<0||j<0||Ce<0)&&(X>0||j>0||Ce>0))return null;let me=X+j+Ce;if(me===0)return null;let ke=he*(X*L+j*H+Ce*J);return(me>0?ke<0:ke>0)?null:this.at(ke/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Y1=new Ze,Di=new Ya,ga=new Wn,Z1=new D,xa=new D,_a=new D,ya=new D,$1=new D,J1=new D,K1=new D,va=new ae,Ma=new ae,Sa=new ae,Xl=new ut,wa=new ut,j1=new D,ba=new D,mt=class extends Bt{constructor(e=new vt,t=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Xl.fromBufferAttribute(a[c],t),o?wa.addScaledVector(Xl,d):wa.addScaledVector(Xl.sub(n),d))}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(ga.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ga,Z1)===null||Di.origin.distanceToSquared(Z1)>(e.far-e.near)**2))&&(Y1.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Y1),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=a[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=M,T=w;S<T;S+=3){let _=o.getX(S),p=o.getX(S+1),v=o.getX(S+2);s=Ea(this,x,e,n,c,h,d,_,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let g=m,x=y;g<x;g+=3){let M=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);s=Ea(this,a,e,n,c,h,d,M,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let g=f[m],x=a[g.materialIndex],M=Math.max(g.start,u.start),w=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let S=M,T=w;S<T;S+=3){let _=S,p=S+1,v=S+2;s=Ea(this,x,e,n,c,h,d,_,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=m,x=y;g<x;g+=3){let M=g,w=g+1,S=g+2;s=Ea(this,a,e,n,c,h,d,M,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function j2(i,e,t,n,s,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;ba.copy(o),ba.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:i}}function Ea(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xa),i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",c,ya);let h=j2(i,e,t,n,xa,_a,ya,j1);if(h){let d=new D;lr.getBarycoord(j1,xa,_a,ya,d),s&&(i.getVertexAttribute("uv",o,va),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,Sa),h.uv=new ae().addScaledVector(va,d.x).addScaledVector(Ma,d.y).addScaledVector(Sa,d.z)),r&&(i.getVertexAttribute("uv1",o,va),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,Sa),h.uv1=new ae().addScaledVector(va,d.x).addScaledVector(Ma,d.y).addScaledVector(Sa,d.z)),a&&(i.getVertexAttribute("normal",o,$1),i.getVertexAttribute("normal",l,J1),i.getVertexAttribute("normal",c,K1),h.normal=new D().addScaledVector($1,d.x).addScaledVector(J1,d.y).addScaledVector(K1,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};lr.getNormal(xa,_a,ya,f.normal),h.face=f,h.barycoord=d}return h}var ti=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,h=yt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new Ze,Q1=new Ze,Ta=[],eh=new Vn,Q2=new Ze,$s=new mt,Js=new Wn,Fi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new an(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),eh.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Js.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Q1.multiplyMatrices(n,us),$s.matrixWorld=Q1,$s.raycast(e,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new an(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,bo,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ni=new Wn,ed=new ae(.5,.5),Aa=new D,mi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],y=r[9],g=r[10],x=r[11],M=r[12],w=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,x-m,T-M).normalize(),s[1].setComponents(c+a,u+h,x+m,T+M).normalize(),s[2].setComponents(c+o,u+d,x+y,T+w).normalize(),s[3].setComponents(c-o,u-d,x-y,T-w).normalize(),n)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,u-f,x-g,T-S).normalize();else if(s[4].setComponents(c-l,u-f,x-g,T-S).normalize(),t===fn)s[5].setComponents(c+l,u+f,x+g,T+S).normalize();else if(t===_s)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=ed.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},th=new Ze,$a=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ur=class extends Kt{constructor(e=[],t=ni,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dr=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Kt{constructor(e,t,n=cn,s,r,a,o=yt,l=yt,c,h=Hn,d=1){if(h!==Hn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends In{constructor(e,t=cn,n=ni,s,r,a=yt,o=yt,l,c=Hn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function m(y,g,x,M,w,S,T,_,p,v,R){let A=S/p,P=T/v,L=S/2,k=T/2,B=_/2,H=p+1,Y=v+1,N=0,J=0,W=new D;for(let K=0;K<Y;K++){let he=K*P-k;for(let ye=0;ye<H;ye++){let $=ye*A-L;W[y]=$*M,W[g]=he*w,W[x]=B,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[x]=_>0?1:-1,h.push(W.x,W.y,W.z),d.push(ye/p),d.push(1-K/v),N+=1}}for(let K=0;K<v;K++)for(let he=0;he<p;he++){let ye=f+he+H*K,$=f+he+H*(K+1),z=f+(he+1)+H*(K+1),ee=f+(he+1)+H*K;l.push(ye,$,ee),l.push($,z,ee),J+=6}o.addGroup(u,J,R),u+=J,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ln=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,y=[],g=n/2,x=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(u,2));function M(){let S=new D,T=new D,_=0,p=(t-e)/n;for(let v=0;v<=r;v++){let R=[],A=v/r,P=A*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,B=k*l+o,H=Math.sin(B),Y=Math.cos(B);T.x=P*H,T.y=-A*n+g,T.z=P*Y,d.push(T.x,T.y,T.z),S.set(H,p,Y).normalize(),f.push(S.x,S.y,S.z),u.push(k,1-A),R.push(m++)}y.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let A=y[R][v],P=y[R+1][v],L=y[R+1][v+1],k=y[R][v+1];(e>0||R!==0)&&(h.push(A,P,k),_+=3),(t>0||R!==r-1)&&(h.push(P,L,k),_+=3)}c.addGroup(x,_,0),x+=_}function w(S){let T=m,_=new ae,p=new D,v=0,R=S===!0?e:t,A=S===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,g*A,0),f.push(0,A,0),u.push(.5,.5),m++;let P=m;for(let L=0;L<=s;L++){let B=L/s*l+o,H=Math.cos(B),Y=Math.sin(B);p.x=R*Y,p.y=g*A,p.z=R*H,d.push(p.x,p.y,p.z),f.push(0,A,0),_.x=H*.5+.5,_.y=Y*.5*A+.5,u.push(_.x,_.y),m++}for(let L=0;L<s;L++){let k=T+L,B=P+L;S===!0?h.push(B,B+1,k):h.push(B+1,B,k),v+=3}c.addGroup(x,v,S===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class i extends Ln{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let w=new D,S=new D,T=new D;for(let _=0;_<t.length;_+=3)u(t[_+0],w),u(t[_+1],S),u(t[_+2],T),l(w,S,T,M)}function l(M,w,S,T){let _=T+1,p=[];for(let v=0;v<=_;v++){p[v]=[];let R=M.clone().lerp(S,v/_),A=w.clone().lerp(S,v/_),P=_-v;for(let L=0;L<=P;L++)L===0&&v===_?p[v][L]=R:p[v][L]=R.clone().lerp(A,L/P)}for(let v=0;v<_;v++)for(let R=0;R<2*(_-v)-1;R++){let A=Math.floor(R/2);R%2===0?(f(p[v][A+1]),f(p[v+1][A]),f(p[v][A])):(f(p[v][A+1]),f(p[v+1][A+1]),f(p[v+1][A]))}}function c(M){let w=new D;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(M),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let M=new D;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let S=g(M)/2/Math.PI+.5,T=x(M)/Math.PI+.5;a.push(S,1-T)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let w=a[M+0],S=a[M+2],T=a[M+4],_=Math.max(w,S,T),p=Math.min(w,S,T);_>.9&&p<.1&&(w<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,w){let S=M*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function m(){let M=new D,w=new D,S=new D,T=new D,_=new ae,p=new ae,v=new ae;for(let R=0,A=0;R<r.length;R+=9,A+=6){M.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),S.set(r[R+6],r[R+7],r[R+8]),_.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),T.copy(M).add(w).add(S).divideScalar(3);let P=g(T);y(_,A+0,M,P),y(p,A+2,w,P),y(v,A+4,S,P)}}function y(M,w,S,T){T<0&&M.x===1&&(a[w]=M.x-1),S.x===0&&S.z===0&&(a[w]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},gr=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Ze;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(et(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(et(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ws=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ka=class extends ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nh=new D,ih=new D,ql=new Uc,Yl=new Uc,Zl=new Uc,ja=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ih.subVectors(s[0],s[1]).add(s[0]),c=ih);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ql.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,y,g),Yl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,y,g),Zl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Yl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Zl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(ql.calc(l),Yl.calc(l),Zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function td(i,e){let t=1-i;return t*t*e}function nd(i,e){return 2*(1-i)*i*e}function id(i,e){return i*i*e}function er(i,e,t,n){return td(i,e)+nd(i,t)+id(i,n)}function sd(i,e){let t=1-i;return t*t*t*e}function rd(i,e){let t=1-i;return 3*t*t*i*e}function ad(i,e){return 3*(1-i)*i*i*e}function od(i,e){return i*i*i*e}function tr(i,e,t,n,s){return sd(i,e)+rd(i,t)+ad(i,n)+od(i,s)}var xr=class extends on{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends on{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y),tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_r=class extends on{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends on{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends on{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends on{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y),er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(sh(o,l.x,c.x,h.x,d.x),sh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ec=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:ja,CubicBezierCurve:xr,CubicBezierCurve3:Qa,EllipseCurve:ws,LineCurve:_r,LineCurve3:eo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:to,SplineCurve:vr}),no=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mr=class extends no{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _r(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new yr(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ws(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bs=class extends Mr{constructor(e){super(e),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mr().fromJSON(s))}return this}};function ld(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<s;f+=t){let u=i[f],m=i[f+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Sr(r,a,t,o,l,c,0),a}function tu(i,e,t,n,s){let r;if(s===bd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=rh(a/n|0,i[a],i[a+1],r);return r&&Es(r,r.next)&&(br(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||_t(t.prev,t,t.next)===0)){if(br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_d(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hd(i,n,s,r):cd(i)){e.push(l.i,i.i,c.i),br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ud(Oi(i),e),Sr(i,e,t,n,s,r,2)):a===2&&dd(i,e,t,n,s,r):Sr(Oi(i),e,t,n,s,r,1);break}}}function cd(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Ks(s,o,r,l,a,c,m.x,m.y)&&_t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),m=Math.min(h,d,f),y=Math.max(o,l,c),g=Math.max(h,d,f),x=tc(u,m,e,t,n),M=tc(y,g,e,t,n),w=i.prevZ,S=i.nextZ;for(;w&&w.z>=x&&S&&S.z<=M;){if(w.x>=u&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Ks(o,h,l,d,c,f,w.x,w.y)&&_t(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Ks(o,h,l,d,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==a&&Ks(o,h,l,d,c,f,w.x,w.y)&&_t(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=M;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Ks(o,h,l,d,c,f,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ud(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Es(n,s)&&iu(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),br(t),br(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function dd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Md(a,o)){let l=su(a,o);a=Oi(a,a.next),l=Oi(l,l.next),Sr(a,e,t,n,s,r,0),Sr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=tu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(vd(c))}s.sort(pd);for(let r=0;r<s.length;r++)t=md(s[r],t);return t}function pd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function md(i,e){let t=gd(i,e);if(!t)return e;let n=su(t,i);return Oi(n,n.next),Oi(t,t.next)}function gd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Es(i,t))return t;do{if(Es(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&nu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&xd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function xd(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function _d(i,e,t,n){let s=i;do s.z===0&&(s.z=tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yd(s)}function yd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&nu(i,e,t,n,s,r,a,o)}function Md(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sd(i,e)&&(wr(i,e)&&wr(e,i)&&wd(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Es(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Es(i,e){return i.x===e.x&&i.y===e.y}function iu(i,e,t,n){let s=Ca(_t(i,e,t)),r=Ca(_t(i,e,n)),a=Ca(_t(t,n,i)),o=Ca(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Ra(i,t,e)||r===0&&Ra(i,n,e)||a===0&&Ra(t,i,n)||o===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ca(i){return i>0?1:i<0?-1:0}function Sd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&iu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function wd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function su(i,e){let t=nc(i.i,i.x,i.y),n=nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(i,e,t,n){let s=nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ic=class{static triangulate(e,t,n=2){return ld(e,t,n)}},Cn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ah(e),oh(n,e);let a=e.length;t.forEach(ah);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,oh(n,t[l]);let o=ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ah(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function oh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Er=class i extends vt{constructor(e=new bs([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ed,w,S=!1,T,_,p,v;if(x){w=x.getSpacedPoints(h),S=!0,f=!1;let ie=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,ie),_=new D,p=new D,v=new D}f||(g=0,u=0,m=0,y=0);let R=o.extractPoints(c),A=R.shape,P=R.holes;!Cn.isClockWise(A)&&(A=A.reverse());for(let ie=0,fe=P.length;ie<fe;ie++){let de=P[ie];Cn.isClockWise(de)&&(P[ie]=de.reverse())}function k(ie){let de=10000000000000001e-36,Re=ie[0];for(let ue=1;ue<=ie.length;ue++){let Be=ue%ie.length,De=ie[Be],Je=De.x-Re.x,je=De.y-Re.y,at=Je*Je+je*je,F=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Re.x),Math.abs(Re.y)),bt=de*F*F;if(at<=bt){ie.splice(Be,1),ue--;continue}Re=De}}k(A),P.forEach(k);let B=P.length,H=A;for(let ie=0;ie<B;ie++){let fe=P[ie];A=A.concat(fe)}function Y(ie,fe,de){return fe||He("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,de)}let N=A.length;function J(ie,fe,de){let Re,ue,Be,De=ie.x-fe.x,Je=ie.y-fe.y,je=de.x-ie.x,at=de.y-ie.y,F=De*De+Je*Je,bt=De*at-Je*je;if(Math.abs(bt)>Number.EPSILON){let nt=Math.sqrt(F),dt=Math.sqrt(je*je+at*at),ge=fe.x-Je/nt,St=fe.y+De/nt,ze=de.x-at/dt,Ye=de.y+je/dt,C=((ze-ge)*at-(Ye-St)*je)/(De*at-Je*je);Re=ge+De*C-ie.x,ue=St+Je*C-ie.y;let b=Re*Re+ue*ue;if(b<=2)return new ae(Re,ue);Be=Math.sqrt(b/2)}else{let nt=!1;De>Number.EPSILON?je>Number.EPSILON&&(nt=!0):De<-Number.EPSILON?je<-Number.EPSILON&&(nt=!0):Math.sign(Je)===Math.sign(at)&&(nt=!0),nt?(Re=-Je,ue=De,Be=Math.sqrt(F)):(Re=De,ue=Je,Be=Math.sqrt(F/2))}return new ae(Re/Be,ue/Be)}let W=[];for(let ie=0,fe=H.length,de=fe-1,Re=ie+1;ie<fe;ie++,de++,Re++)de===fe&&(de=0),Re===fe&&(Re=0),W[ie]=J(H[ie],H[de],H[Re]);let K=[],he,ye=W.concat();for(let ie=0,fe=B;ie<fe;ie++){let de=P[ie];he=[];for(let Re=0,ue=de.length,Be=ue-1,De=Re+1;Re<ue;Re++,Be++,De++)Be===ue&&(Be=0),De===ue&&(De=0),he[Re]=J(de[Re],de[Be],de[De]);K.push(he),ye=ye.concat(he)}let $;if(g===0)$=Cn.triangulateShape(H,P);else{let ie=[],fe=[];for(let de=0;de<g;de++){let Re=de/g,ue=u*Math.cos(Re*Math.PI/2),Be=m*Math.sin(Re*Math.PI/2)+y;for(let De=0,Je=H.length;De<Je;De++){let je=Y(H[De],W[De],Be);j(je.x,je.y,-ue),Re===0&&ie.push(je)}for(let De=0,Je=B;De<Je;De++){let je=P[De];he=K[De];let at=[];for(let F=0,bt=je.length;F<bt;F++){let nt=Y(je[F],he[F],Be);j(nt.x,nt.y,-ue),Re===0&&at.push(nt)}Re===0&&fe.push(at)}}$=Cn.triangulateShape(ie,fe)}let z=$.length,ee=m+y;for(let ie=0;ie<N;ie++){let fe=f?Y(A[ie],ye[ie],ee):A[ie];S?(p.copy(T.normals[0]).multiplyScalar(fe.x),_.copy(T.binormals[0]).multiplyScalar(fe.y),v.copy(w[0]).add(p).add(_),j(v.x,v.y,v.z)):j(fe.x,fe.y,0)}for(let ie=1;ie<=h;ie++)for(let fe=0;fe<N;fe++){let de=f?Y(A[fe],ye[fe],ee):A[fe];S?(p.copy(T.normals[ie]).multiplyScalar(de.x),_.copy(T.binormals[ie]).multiplyScalar(de.y),v.copy(w[ie]).add(p).add(_),j(v.x,v.y,v.z)):j(de.x,de.y,d/h*ie)}for(let ie=g-1;ie>=0;ie--){let fe=ie/g,de=u*Math.cos(fe*Math.PI/2),Re=m*Math.sin(fe*Math.PI/2)+y;for(let ue=0,Be=H.length;ue<Be;ue++){let De=Y(H[ue],W[ue],Re);j(De.x,De.y,d+de)}for(let ue=0,Be=P.length;ue<Be;ue++){let De=P[ue];he=K[ue];for(let Je=0,je=De.length;Je<je;Je++){let at=Y(De[Je],he[Je],Re);S?j(at.x,at.y+w[h-1].y,w[h-1].x+de):j(at.x,at.y,d+de)}}}re(),O();function re(){let ie=s.length/3;if(f){let fe=0,de=N*fe;for(let Re=0;Re<z;Re++){let ue=$[Re];Ce(ue[2]+de,ue[1]+de,ue[0]+de)}fe=h+g*2,de=N*fe;for(let Re=0;Re<z;Re++){let ue=$[Re];Ce(ue[0]+de,ue[1]+de,ue[2]+de)}}else{for(let fe=0;fe<z;fe++){let de=$[fe];Ce(de[2],de[1],de[0])}for(let fe=0;fe<z;fe++){let de=$[fe];Ce(de[0]+N*h,de[1]+N*h,de[2]+N*h)}}n.addGroup(ie,s.length/3-ie,0)}function O(){let ie=s.length/3,fe=0;X(H,fe),fe+=H.length;for(let de=0,Re=P.length;de<Re;de++){let ue=P[de];X(ue,fe),fe+=ue.length}n.addGroup(ie,s.length/3-ie,1)}function X(ie,fe){let de=ie.length;for(;--de>=0;){let Re=de,ue=de-1;ue<0&&(ue=ie.length-1);for(let Be=0,De=h+g*2;Be<De;Be++){let Je=N*Be,je=N*(Be+1),at=fe+Re+Je,F=fe+ue+Je,bt=fe+ue+je,nt=fe+Re+je;me(at,F,bt,nt)}}}function j(ie,fe,de){l.push(ie),l.push(fe),l.push(de)}function Ce(ie,fe,de){ke(ie),ke(fe),ke(de);let Re=s.length/3,ue=M.generateTopUV(n,s,Re-3,Re-2,Re-1);Oe(ue[0]),Oe(ue[1]),Oe(ue[2])}function me(ie,fe,de,Re){ke(ie),ke(fe),ke(Re),ke(fe),ke(de),ke(Re);let ue=s.length/3,Be=M.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Oe(Be[0]),Oe(Be[1]),Oe(Be[3]),Oe(Be[1]),Oe(Be[2]),Oe(Be[3])}function ke(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Oe(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Td(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ec[s.type]().fromJSON(s)),new i(n,e.options)}},Ed={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ae(a,1-l),new ae(c,1-d),new ae(f,1-m),new ae(y,1-x)]:[new ae(o,1-l),new ae(h,1-d),new ae(u,1-m),new ae(g,1-x)]}};function Td(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jt=class i extends vt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new D,f=new ae,u=new D,m=new D,y=new D,g=0,x=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,u.x=x*1,u.y=-g,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[M+1].x-e[M].x,x=e[M+1].y-e[M].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(m)}for(let M=0;M<=t;M++){let w=n+M*h*s,S=Math.sin(w),T=Math.cos(w);for(let _=0;_<=e.length-1;_++){d.x=e[_].x*S,d.y=e[_].y,d.z=e[_].x*T,a.push(d.x,d.y,d.z),f.x=M/t,f.y=_/(e.length-1),o.push(f.x,f.y);let p=l[3*_+0]*S,v=l[3*_+1],R=l[3*_+0]*T;c.push(p,v,R)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let S=w+M*e.length,T=S,_=S+e.length,p=S+e.length+1,v=S+1;r.push(T,_,v),r.push(p,v,_)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Tr=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let M=x*f-a;for(let w=0;w<c;w++){let S=w*d-r;m.push(S,-M,0),y.push(0,0,1),g.push(w/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let w=M+c*x,S=M+c*(x+1),T=M+1+c*(x+1),_=M+1+c*x;u.push(w,S,_),u.push(S,T,_)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var kn=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,f=new D,u=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let M=[],w=x/n,S=a+w*o,T=e*Math.cos(S),_=Math.sqrt(e*e-T*T),p=0;x===0&&a===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let R=v/t,A=s+R*r;d.x=-_*Math.cos(A),d.y=T,d.z=_*Math.sin(A),m.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(R+p,1-w),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<t;M++){let w=h[x][M+1],S=h[x][M],T=h[x+1][M],_=h[x+1][M+1];(x!==0||a>0)&&u.push(w,S,_),(x!==n-1||l<Math.PI)&&u.push(S,T,_)}this.setIndex(u),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ar=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new D,u=new D,m=new D;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(e+t*Math.cos(g))*Math.cos(M),u.y=(e+t*Math.cos(g))*Math.sin(M),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,S=(s+1)*y+g;l.push(x,M,S),l.push(M,w,S)}this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lh(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var ru={clone:Zi,merge:Yt},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ts=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},so=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jl:r=e,o=2*t-n;break;case Ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:a=e,l=2*n-t;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,x=-f*g+2*f*y-f*m,M=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,w=(-1-u)*g+(1.5+u)*y+.5*m,S=u*g-u*y;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+M*a[c+T]+w*a[l+T]+S*a[d+T];return r}},ao=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},oo=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lo=class extends gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let f=o*2,u=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],x=u*f+m*2,M=d[x],w=d[x+1],S=e*f+m*2,T=h[S],_=h[S+1],p=Id(n,t,M,T,s);r[m]=au(p,y,w,_,g)}return r}};function au(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Pd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Id(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=au(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Va:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&y2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[f+m]||y!==t[u+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Va;var xi=class extends ln{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=nr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};co.prototype.ValueTypeName="color";var ho=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="number";var uo=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends ln{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=nr;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ou=new po,mo=class{constructor(e){this.manager=e!==void 0?e:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var $l=new Ze,uh=new D,dh=new D,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ia=new D,La=new pn,On=new D,Bi=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,La,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ia,La,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},di=new D,fh=new ae,ph=new ae,Ot=class extends Bi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cr=class extends Bi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends xo{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zi=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fs=-90,ps=1,As=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new Ot(fs,ps,e,t);r.layers=this.layers,this.add(r);let a=new Ot(fs,ps,e,t);a.layers=this.layers,this.add(a);let o=new Ot(fs,ps,e,t);o.layers=this.layers,this.add(o);let l=new Ot(fs,ps,e,t);l.layers=this.layers,this.add(l);let c=new Ot(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_o=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Ld=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",kd="[^"+Oc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Nd=/(WCOD+)?/.source.replace("WCOD",kd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Od=new RegExp("^"+Dd+Nd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],rc=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(e){let t=Od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=rc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ym=new Float32Array(1);var Xc=class Xc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Xc.prototype.isMatrix2=!0;var ac=Xc;function zc(i,e,t,n){let s=zd(n);switch(t){case Tc:return i*e;case bo:return i*e/s.components*s.byteLength;case Eo:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case To:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Lr:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Io:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case ko:case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Ur:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fr:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case en:case Sc:return{byteLength:1,components:1};case Ps:case wc:case Ut:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case cn:case Mo:case hn:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let m=1;m<f.length;m++){let y=f[u],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`vec3 transformedNormal = objectNormal;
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
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ANISOTROPY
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
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,Hf=`uniform sampler2D dfgLUT;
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
}`,Gf=`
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,e3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i3=`#if defined( USE_MORPHCOLORS )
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
#endif`,s3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`#ifdef USE_MORPHTARGETS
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
#endif`,a3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d3=`#ifdef USE_NORMALMAP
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
#endif`,f3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R3=`float getShadowMask() {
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
}`,C3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,I3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,k3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W3=`uniform sampler2D t2D;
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
}`,X3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q3=`uniform float backgroundBlurriness;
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$3=`#include <common>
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
}`,J3=`#if DEPTH_PACKING == 3200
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
}`,K3=`#define DISTANCE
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
}`,j3=`#define DISTANCE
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,op=`#define MATCAP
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
}`,lp=`#define MATCAP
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
}`,cp=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,up=`#define PHONG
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
}`,dp=`#define PHONG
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
}`,fp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
}`,mp=`#define TOON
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
}`,gp=`#define TOON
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
}`,xp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,Mp=`uniform float rotation;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Vd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:$d,aomap_pars_fragment:Jd,batching_pars_vertex:Kd,batching_vertex:jd,begin_vertex:Qd,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:xf,emissivemap_pars_fragment:_f,colorspace_fragment:yf,colorspace_pars_fragment:vf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:wf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Nf,envmap_vertex:Ef,fog_vertex:Tf,fog_pars_vertex:Af,fog_fragment:Rf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:If,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:kf,lights_pars_begin:Df,lights_toon_fragment:Uf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:zf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Gf,lights_fragment_maps:Vf,lights_fragment_end:Wf,lightprobes_pars_fragment:Xf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:$f,map_fragment:Jf,map_pars_fragment:Kf,map_particle_fragment:jf,map_particle_pars_fragment:Qf,metalnessmap_fragment:e3,metalnessmap_pars_fragment:t3,morphinstance_vertex:n3,morphcolor_vertex:i3,morphnormal_vertex:s3,morphtarget_pars_vertex:r3,morphtarget_vertex:a3,normal_fragment_begin:o3,normal_fragment_maps:l3,normal_pars_fragment:c3,normal_pars_vertex:h3,normal_vertex:u3,normalmap_pars_fragment:d3,clearcoat_normal_fragment_begin:f3,clearcoat_normal_fragment_maps:p3,clearcoat_pars_fragment:m3,iridescence_pars_fragment:g3,opaque_fragment:x3,packing:_3,premultiplied_alpha_fragment:y3,project_vertex:v3,dithering_fragment:M3,dithering_pars_fragment:S3,roughnessmap_fragment:w3,roughnessmap_pars_fragment:b3,shadowmap_pars_fragment:E3,shadowmap_pars_vertex:T3,shadowmap_vertex:A3,shadowmask_pars_fragment:R3,skinbase_vertex:C3,skinning_pars_vertex:P3,skinning_vertex:I3,skinnormal_vertex:L3,specularmap_fragment:k3,specularmap_pars_fragment:D3,tonemapping_fragment:N3,tonemapping_pars_fragment:U3,transmission_fragment:F3,transmission_pars_fragment:O3,uv_pars_fragment:B3,uv_pars_vertex:z3,uv_vertex:H3,worldpos_vertex:G3,background_vert:V3,background_frag:W3,backgroundCube_vert:X3,backgroundCube_frag:q3,cube_vert:Y3,cube_frag:Z3,depth_vert:$3,depth_frag:J3,distance_vert:K3,distance_frag:j3,equirect_vert:Q3,equirect_frag:ep,linedashed_vert:tp,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:op,meshmatcap_frag:lp,meshnormal_vert:cp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:dp,meshphysical_vert:fp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:xp,points_frag:_p,shadow_vert:yp,shadow_frag:vp,sprite_vert:Mp,sprite_frag:Sp},Gr=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Vi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Pt),new As(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new As(1,10,null),this._boxMesh=new mt(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ni||e.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new Gr(i,{minFilter:Dn,generateMipmaps:e,type:Ut,colorSpace:ir,depthBuffer:t})}function ks(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:zt,blending:Vi,depthTest:!1,depthWrite:!1})}function lu(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cu(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wp=256,hu=256,bp=512,Zc=class{constructor(e){this._cubeMapGenerator=new ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Or(6/r),16),wp),o=Math.min(2*a,hu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=Pt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ep());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ni||e.mapping===vi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Or(s),hu),bp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ep(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Yn={basic:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Yt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Yt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Yt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Yt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Yt([Te.points,Te.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Yt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Yt([Te.common,Te.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Yt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Yt([Te.sprite,Te.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Yt([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Yt([Te.lights,Te.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Yn.physical={uniforms:Yt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var rl={r:0,b:0,g:0},Tp=new Ze,Pu=new qe;Pu.set(-1,0,0,0,1,0,0,0,1);function Ap(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,m=null;function y(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let p=_.mapping;(p===ni||p===vi||p===Xi||p===Ir)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(T):_=e.get(_)}return _}function g(T){let _=T.background,p=u.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(T,p));let v=T.backgroundBlurriness;if(p.texture!==_||p.version!==_.pmremVersion||p.blurriness!==v){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Zc(i)),p.renderTarget=m.fromTexture(_,v,p.renderTarget),p.texture!==_&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),_.addEventListener("dispose",p.onTextureDispose),p.texture=_),p.version=_.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function x(T){let _=!1,p=y(T);p===null?w(a,o):p&&p.isColor&&(w(p,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,_){let p=y(_);p&&p.isCubeTexture?(c===void 0&&(c=new mt(new qt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Zi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(_.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pu),c.material.toneMapped=rt.getTransfer(p.colorSpace)!==ht,(h!==p||d!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new mt(new Tr(2,2),new Dt({name:"BackgroundMaterial",uniforms:Zi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(p.colorSpace)!==ht,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,_){T.getRGB(rl,Fc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:M,dispose:S}}function Rp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,L,k,B,H){let Y=!1,N=d(P,B,k,L);r!==N&&(r=N,c(r.object)),Y=u(P,B,k,H),Y&&m(P,B,k,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(P,L,k,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,L,k,B){let H=B.wireframe===!0,Y=n[L.id];Y===void 0&&(Y={},n[L.id]=Y);let N=P.isInstancedMesh===!0?P.id:0,J=Y[N];J===void 0&&(J={},Y[N]=J);let W=J[k.id];W===void 0&&(W={},J[k.id]=W);let K=W[H];return K===void 0&&(K=f(l()),W[H]=K),K}function f(P){let L=[],k=[],B=[];for(let H=0;H<t;H++)L[H]=0,k[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:P,attributes:{},index:null}}function u(P,L,k,B){let H=r.attributes,Y=L.attributes,N=0,J=k.getAttributes();for(let W in J)if(J[W].location>=0){let he=H[W],ye=Y[W];if(ye===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ye=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ye=P.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function m(P,L,k,B){let H={},Y=L.attributes,N=0,J=k.getAttributes();for(let W in J)if(J[W].location>=0){let he=Y[W];he===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(he=P.instanceColor));let ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),H[W]=ye,N++}r.attributes=H,r.attributesNum=N,r.index=B}function y(){let P=r.newAttributes;for(let L=0,k=P.length;L<k;L++)P[L]=0}function g(P){x(P,0)}function x(P,L){let k=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;k[P]=1,B[P]===0&&(i.enableVertexAttribArray(P),B[P]=1),H[P]!==L&&(i.vertexAttribDivisor(P,L),H[P]=L)}function M(){let P=r.newAttributes,L=r.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==P[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function w(P,L,k,B,H,Y,N){N===!0?i.vertexAttribIPointer(P,L,k,H,Y):i.vertexAttribPointer(P,L,k,B,H,Y)}function S(P,L,k,B){y();let H=B.attributes,Y=k.getAttributes(),N=L.defaultAttributeValues;for(let J in Y){let W=Y[J];if(W.location>=0){let K=H[J];if(K===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let he=K.normalized,ye=K.itemSize,$=e.get(K);if($===void 0)continue;let z=$.buffer,ee=$.type,re=$.bytesPerElement,O=ee===i.INT||ee===i.UNSIGNED_INT||K.gpuType===Mo;if(K.isInterleavedBufferAttribute){let X=K.data,j=X.isInterleavedBuffer===!0?X.stride:X.itemSize,Ce=K.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)x(W.location+me,X.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,z);for(let me=0;me<W.locationSize;me++)w(W.location+me,ye/W.locationSize,ee,he,j*re,(Ce+ye/W.locationSize*me)*re,O)}else{if(K.isInstancedBufferAttribute){for(let X=0;X<W.locationSize;X++)x(W.location+X,K.meshPerAttribute);P.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let X=0;X<W.locationSize;X++)g(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,z);for(let X=0;X<W.locationSize;X++)w(W.location+X,ye/W.locationSize,ee,he,ye*re,ye/W.locationSize*X*re,O)}}else if(N!==void 0){let he=N[J];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}M()}function T(){R();for(let P in n){let L=n[P];for(let k in L){let B=L[k];for(let H in B){let Y=B[H];for(let N in Y)h(Y[N].object),delete Y[N];delete B[H]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let k in L){let B=L[k];for(let H in B){let Y=B[H];for(let N in Y)h(Y[N].object),delete Y[N];delete B[H]}}delete n[P.id]}function p(P){for(let L in n){let k=n[L];for(let B in k){let H=k[B];if(H[P.id]===void 0)continue;let Y=H[P.id];for(let N in Y)h(Y[N].object),delete Y[N];delete H[P.id]}}}function v(P){for(let L in n){let k=n[L],B=P.isInstancedMesh===!0?P.id:0,H=k[B];if(H!==void 0){for(let Y in H){let N=H[Y];for(let J in N)h(N[J].object),delete N[J];delete H[Y]}delete k[B],Object.keys(k).length===0&&delete n[L]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Cp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==un&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==en&&p!==hn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:S,maxSamples:T,samples:_}}function Ip(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,x=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,w=M*4,S=x.clippingState||null;l.value=S,S=h(m,f,w,u);for(let T=0;T!==w;++T)S[T]=t[T];x.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=u+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,S=u;w!==y;++w,S+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var uu=256,Lp=3,kp=20,Iu=256,Lu=16,Dp=3,Np=new D,Up=new $e,Ls=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Np}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Up));let g=new As(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uu,Or(e))}_fromTexture(e,t){e.mapping===ni||e.mapping===vi?this._setSize(e.image.length===0?uu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-Lp;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fp(),this._integrationMaterial=Op());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Dp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Iu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Fp(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iu}u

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
	`)}function Op(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lu}},`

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
	`)}function Bp(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kp}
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
	`)}function zp(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Xi||u===Ir)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new Gr(m.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===Xi||u===Ir,y=u===ni||u===vi;if(m||y){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ls(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ls(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===Xi?f.mapping=ni:u===Ir&&(f.mapping=vi),f}function l(f){let u=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Hp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Gp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,w=g.count>=65535?hr:cr,S=new w(Math.ceil(M/3)*6,1),T=S.array;if(y!==null){let p=y.array;x=y.version;for(let v=0,R=0;v<M;v+=3){let A=p[v+0],P=p[v+1],L=p[v+2];T[R++]=A,T[R++]=P,T[R++]=P,T[R++]=L,T[R++]=L,T[R++]=A}}else{x=g.version;for(let p=0,v=0;p<M;p+=3){let R=p+0,A=p+1,P=p+2;T[v++]=R,T[v++]=A,T[v++]=A,T[v++]=P,T[v++]=P,T[v++]=R}}S.version=x;let _=r.get(m);_&&e.remove(_),r.set(m,S)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Vp(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let y=0;for(let g=0;g<u;g++)y+=f[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xp(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let R=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let S=o.attributes.position.count*w,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*T*4*d),p=new ar(_,S,T,d);p.type=hn,p.needsUpdate=!0;let v=w*4;for(let A=0;A<d;A++){let P=g[A],L=x[A],k=M[A],B=S*T*4*A;for(let H=0;H<P.count;H++){let Y=H*v;u===!0&&(s.fromBufferAttribute(P,H),_[B+Y+0]=s.x,_[B+Y+1]=s.y,_[B+Y+2]=s.z,_[B+Y+3]=0),m===!0&&(s.fromBufferAttribute(L,H),_[B+Y+4]=s.x,_[B+Y+5]=s.y,_[B+Y+6]=s.z,_[B+Y+7]=0),y===!0&&(s.fromBufferAttribute(k,H),_[B+Y+8]=s.x,_[B+Y+9]=s.y,_[B+Y+10]=s.z,_[B+Y+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new ae(S,T)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function qp(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Yp={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function Zp(i,e,t,n,s,r){let a=new At(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mt(h,d),u=new Cr(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,M=null,w=[],S=!1,T=performance.now();this.setSize=function(_,p){a.setSize(_,p),o!==null&&o.setSize(_,p),l!==null&&l.setSize(_,p);for(let v=0;v<w.length;v++){let R=w[v];R.setSize&&R.setSize(_,p)}},this.setEffects=function(_){w=_,S=w.length>0&&w[0].isRenderPass===!0;let p=a.width,v=a.height;w.length>0&&o===null&&(o=new At(p,v,{type:Ut,depthBuffer:!1,stencilBuffer:!1}),l=new At(p,v,{type:Ut,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new In(p,v),r===!0&&(c.format=Xn,c.type=qi)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let P=w[A];P.setSize&&P.setSize(p,v),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(_,p){if(g||_.toneMapping===mn&&w.length===0)return!1;if(M=p,p!==null){let v=p.width,R=p.height;(a.width!==v||a.height!==R)&&this.setSize(v,R)}return S===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=mn,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=x,g=!0;let p=performance.now(),v=(p-T)/1e3;T=p;let R=a,A=o;for(let P=0;P<w.length;P++){let L=w[P];L.enabled!==!1&&(L.render(_,A,R,v),L.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==_.outputColorSpace||y!==_.toneMapping){m=_.outputColorSpace,y=_.toneMapping,d.defines={},rt.getTransfer(m)===ht&&(d.defines.SRGB_TRANSFER="");let P=Yp[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(M),_.render(f,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ku=new Kt,Du=new In(1,1),Nu=new fr(1),Uu=new ar,Fu=new qa,Ou=new ur,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=fu[e];t===void 0&&(t=new Int32Array(e),fu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;gu.set(n),i.uniformMatrix2fv(this.addr,!1,gu),Lt(t,n)}}function e0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;mu.set(n),i.uniformMatrix3fv(this.addr,!1,mu),Lt(t,n)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;pu.set(n),i.uniformMatrix4fv(this.addr,!1,pu),Lt(t,n)}}function n0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=Ic,i.needsUpdate=!0),i}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Du):r=ku,t.setTexture2D(e||r,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fu,s)}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Nu):r=Ou,t.setTextureCube(e||r,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Uu,s)}function p0(i){switch(i){case 5126:return $p;case 35664:return Jp;case 35665:return Kp;case 35666:return jp;case 35674:return Qp;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function x0(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function _0(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function y0(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v0(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S0(i,e){i.uniform1iv(this.addr,e)}function w0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function E0(i,e){i.uniform4iv(this.addr,e)}function T0(i,e){i.uniform1uiv(this.addr,e)}function A0(i,e){i.uniform2uiv(this.addr,e)}function R0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function P0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(Du):a=ku;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function I0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Fu,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Nu):a=Ou;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function k0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Uu,r[a])}function D0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return _0;case 35674:return y0;case 35675:return v0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return b0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return k0}}var $c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function xu(i,e){i.seq.push(e),i.map[e.id]=e}function N0(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xu(t,c===void 0?new $c(o,i,e):new Jc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Kc(o),xu(t,d)),t=d}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);N0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U0=37297,F0=0;function O0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yu=new qe;function B0(i){rt._getMatrix(yu,rt.workingColorSpace,i);let e=`mat3( ${yu.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O0(i.getShaderSource(e),o)}else return r}function z0(i,e){let t=B0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H0={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[_c]:"AgX",[yc]:"Neutral",[xc]:"Custom"};function G0(i,e){let t=H0[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new D;function V0(){rt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function X0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hr(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(Y0,Z0)}function Z0(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace($0,J0)}function J0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K0={[Gi]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function j0(i){return K0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q0={[vi]:"ENVMAP_MODE_REFRACTION"};function e4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t4={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Fh]:"ENVMAP_BLENDING_ADD"};function n4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t4[i.combine]||"ENVMAP_BLENDING_NONE"}function i4(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e4(t),d=n4(t),f=W0(t),u=X0(r),m=s.createProgram(),y,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Hr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Hr).join(`
`),g.length>0&&(g+=`
`)):(y=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),g=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?tt.tonemapping_pars_fragment:"",t.toneMapping!==mn?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,z0("linearToOutputTexel",t.outputColorSpace),V0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),a=jc(a),a=Mu(a,t),a=Su(a,t),o=jc(o),o=Mu(o,t),o=Su(o,t),a=wu(a),o=wu(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+y+a,w=x+g+o,S=_u(s,s.VERTEX_SHADER,M),T=_u(s,s.FRAGMENT_SHADER,w);s.attachShader(m,S),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(T)||"",B=P.trim(),H=L.trim(),Y=k.trim(),N=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let W=vu(s,S,"vertex"),K=vu(s,T,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+W+`
`+K)}else B!==""?Ge("WebGLProgram: Program Info Log:",B):(H===""||Y==="")&&(J=!1);J&&(A.diagnostics={runnable:N,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(S),s.deleteShader(T),p=new Is(s,m),v=q0(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,U0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var s4=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e1(e),t.set(e,n)),n}},e1=class{constructor(e){this.id=s4++,this.code=e,this.usedTimes=0}};function r4(i){return i===Mi||i===Ur||i===Fr}function a4(i,e,t,n,s,r){let a=new or,o=new Qc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,R,A,P,L){let k=A.fog,B=P.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,Y=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=e.get(p.envMap||H,Y),J=f[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ge("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=K!==void 0?K.length:0,ye=0;B.morphAttributes.position!==void 0&&(ye=1),B.morphAttributes.normal!==void 0&&(ye=2),B.morphAttributes.color!==void 0&&(ye=3);let $,z,ee,re;if(J){let Ee=Yn[J];$=Ee.vertexShader,z=Ee.fragmentShader}else{$=p.vertexShader,z=p.fragmentShader;let Ee=o.getVertexShaderStage(p),Qe=o.getFragmentShaderStage(p);o.update(p,Ee,Qe),ee=Ee.id,re=Qe.id}let O=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),j=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,me=!!p.map,ke=!!p.matcap,Oe=!!N,ie=Oe&&N.isPMREMTexture===!0,fe=!!p.aoMap,de=!!p.lightMap,Re=!!p.bumpMap&&p.wireframe===!1,ue=!!p.normalMap,Be=!!p.displacementMap,De=!!p.emissiveMap,Je=!!p.metalnessMap,je=!!p.roughnessMap,at=p.anisotropy>0,F=p.clearcoat>0,bt=p.diffuseRoughness>0,nt=p.dispersion>0,dt=p.retroreflectivity>0,ge=p.iridescence>0,St=p.sheen>0,ze=p.transmission>0,Ye=at&&!!p.anisotropyMap,C=F&&!!p.clearcoatMap,b=F&&!!p.clearcoatNormalMap,G=F&&!!p.clearcoatRoughnessMap,oe=bt&&!!p.diffuseRoughnessMap,se=ge&&!!p.iridescenceMap,xe=ge&&!!p.iridescenceThicknessMap,ve=St&&!!p.sheenColorMap,te=St&&!!p.sheenRoughnessMap,ne=!!p.specularMap,_e=!!p.specularColorMap,Pe=!!p.specularIntensityMap,I=ze&&!!p.transmissionMap,Q=ze&&!!p.thicknessMap,le=!!p.gradientMap,pe=!!p.alphaMap,we=p.alphaTest>0,be=!!p.alphaHash,Ve=!!p.extensions,ce=mn;p.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Ke=ie?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ue={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:$,fragmentShader:z,defines:p.defines,customVertexShaderID:ee,customFragmentShaderID:re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:j,instancingColor:j&&P.instanceColor!==null,instancingMorph:j&&P.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:me,matcap:ke,envMap:Oe,envMapMode:Oe&&N.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ke.length-1:null,envMapSize:ie?Ke[0].width:null,aoMap:fe,lightMap:de,bumpMap:Re,normalMap:ue,displacementMap:Be,emissiveMap:De,normalMapObjectSpace:ue&&p.normalMapType===zh,normalMapTangentSpace:ue&&p.normalMapType===sl,packedNormalMap:ue&&p.normalMapType===sl&&r4(p.normalMap.format),metalnessMap:Je,roughnessMap:je,anisotropy:at,anisotropyMap:Ye,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:bt,diffuseRoughnessMap:oe,dispersion:nt,retroreflection:dt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:St,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ne,specularColorMap:_e,specularIntensityMap:Pe,transmission:ze,transmissionMap:I,thicknessMap:Q,gradientMap:le,opaque:p.transparent===!1&&p.blending===Cs&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:we,alphaHash:be,combine:p.combine,mapUv:me&&u(p.map.channel),aoMapUv:fe&&u(p.aoMap.channel),lightMapUv:de&&u(p.lightMap.channel),bumpMapUv:Re&&u(p.bumpMap.channel),normalMapUv:ue&&u(p.normalMap.channel),displacementMapUv:Be&&u(p.displacementMap.channel),emissiveMapUv:De&&u(p.emissiveMap.channel),metalnessMapUv:Je&&u(p.metalnessMap.channel),roughnessMapUv:je&&u(p.roughnessMap.channel),anisotropyMapUv:Ye&&u(p.anisotropyMap.channel),clearcoatMapUv:C&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:se&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:te&&u(p.sheenRoughnessMap.channel),specularMapUv:ne&&u(p.specularMap.channel),specularColorMapUv:_e&&u(p.specularColorMap.channel),specularIntensityMapUv:Pe&&u(p.specularIntensityMap.channel),transmissionMapUv:I&&u(p.transmissionMap.channel),thicknessMapUv:Q&&u(p.thicknessMap.channel),alphaMapUv:pe&&u(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||at),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(me||pe),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&ue===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ye,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:me&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===ht,decodeVideoTextureEmissive:De&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===ht,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Nt,flipSided:p.side===zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ve&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&p.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)v.push(R),v.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(g(v,p),x(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function M(p){let v=f[p.type],R;if(v){let A=Yn[v];R=ru.clone(A.uniforms)}else R=p.uniforms;return R}function w(p,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new i4(i,v,p,s),c.push(R),h.set(v,R)),R}function S(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:_}}function o4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,m,y,g,x){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:u,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:x},i[e]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=m,M.materialVariant=a(f),M.groupOrder=y,M.renderOrder=f.renderOrder,M.z=g,M.group=x),e++,M}function l(f,u,m,y,g,x,M){M.reversedDepth===!0&&(g=-g);let w=o(f,u,m,y,g,x);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(f,u,m,y,g,x){let M=o(f,u,m,y,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,u){t.length>1&&t.sort(f||l4),n.length>1&&n.sort(u||Eu),s.length>1&&s.sort(u||Eu)}function d(){for(let f=e,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function c4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function h4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function u4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var d4=0;function f4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p4(i){let e=new h4,t=u4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Ze,a=new Ze;function o(c){let h=0,d=0,f=0,u=0,m=0,y=0,g=0,x=0,M=0,w=0,S=0,T=0,_=0,p=0,v=0,R=0;c.sort(f4);for(let P=0,L=c.length;P<L;P++){let k=c[P],B=k.color,H=k.intensity,Y=k.distance,N=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Mi?N=k.shadow.map.texture:N=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=B.r*H,d+=B.g*H,f+=B.b*H;else if(k.isSunLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let W=k.shadow,K=t.get(k);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=N;let he=W.getViewportCount();for(let ye=0;ye<he;ye++)n.sunShadowMatrix[y+ye]=W.getMatrix(ye),n.sunShadowCascade[y+ye]=W._cascadeData[ye];y+=he,m++}n.sun[u]=J,u++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let W=k.shadow,K=t.get(k);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=k.shadow.matrix,T++}n.directional[g]=J,g++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(B).multiplyScalar(H),J.distance=Y,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,n.spot[M]=J;let W=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,W.updateMatrices(k),k.castShadow&&R++),n.spotLightMatrix[M]=W.matrix,k.castShadow){let K=t.get(k);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=N,p++}M++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(B).multiplyScalar(H),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),n.rectArea[w]=J,w++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let W=k.shadow,K=t.get(k);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=k.shadow.matrix,_++}n.point[x]=J,x++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(H),J.groundColor.copy(k.groundColor).multiplyScalar(H),n.hemi[S]=J,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==M||A.rectAreaLength!==w||A.hemiLength!==S||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==_||A.numSpotShadows!==p||A.numSpotMaps!==v)&&(n.sun.length=u,n.directional.length=g,n.spot.length=M,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,A.sunLength=u,A.directionalLength=g,A.pointLength=x,A.spotLength=M,A.rectAreaLength=w,A.hemiLength=S,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=_,A.numSpotShadows=p,A.numSpotMaps=v,n.version=d4++)}function l(c,h){let d=0,f=0,u=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let S=c[M];if(S.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),d++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(x),u++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function Au(i){let e=new p4(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Au(i),e.set(s,[o])):r>=a.length?(o=new Au(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x4=`uniform sampler2D shadow_pass;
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
}`,_4=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],y4=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ru=new Ze,zr=new D,Yc=new D;function v4(i,e,t){let n=new mi,s=new ae,r=new ae,a=new ut,o=new Ts,l=new so,c={},h=t.maxTextureSize,d={[yi]:zt,[zt]:yi,[Nt]:Nt},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:g4,fragmentShader:x4}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new mt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let x=this.type;this.render=function(_,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===xh&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=x!==this.type;k&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=_.length;B<H;B++){let Y=_[B],N=Y.shadow;if(N===void 0){Ge("WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let J=N.getFrameExtents();s.multiply(J),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||k===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Rs){if(Y.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new At(s.x,s.y,{format:Mi,type:Ut,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),N.map.texture.name=Y.name+".shadowMap",N.map.depthTexture=new In(s.x,s.y,hn),N.map.depthTexture.name=Y.name+".shadowMapDepth",N.map.depthTexture.format=Hn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yt,N.map.depthTexture.magFilter=yt}else Y.isPointLight?(N.map=new Gr(s.x),N.map.depthTexture=new fr(s.x,cn)):(N.map=new At(s.x,s.y),N.map.depthTexture=new In(s.x,s.y,cn)),N.map.depthTexture.name=Y.name+".shadowMap",N.map.depthTexture.format=Hn,this.type===Gi?(N.map.depthTexture.compareFunction=W?Pc:Cc,N.map.depthTexture.minFilter=Pt,N.map.depthTexture.magFilter=Pt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yt,N.map.depthTexture.magFilter=yt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Y.isPointLight!==!0&&N.updateMatrices(Y,v);let he=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let ye=0;ye<K;ye++){let $=N.getCamera(ye);if(Y.isPointLight){let z=N.camera,ee=N.matrix,re=Y.distance||z.far;re!==z.far&&(z.far=re,z.updateProjectionMatrix()),zr.setFromMatrixPosition(Y.matrixWorld),z.position.copy(zr),Yc.copy(z.position),Yc.add(_4[ye]),z.up.copy(y4[ye]),z.lookAt(Yc),z.updateMatrixWorld(),ee.makeTranslation(-zr.x,-zr.y,-zr.z),Ru.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Ru,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(N.map),i.clear());let z=N.getViewport(ye);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(a)}n=N.getFrustum(ye),S(p,v,$,Y,he,this.type)}N.isPointLightShadow!==!0&&this.type===Rs&&M(N,v),N.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,P)};function M(_,p){let v=e.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new At(s.x,s.y,{format:Mi,type:Ut}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,v,f,y,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,v,u,y,null)}function w(_,p,v,R){let A=null,P=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)A=P;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=A.uuid,k=p.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let H=B[k];H===void 0&&(H=A.clone(),B[k]=H,p.addEventListener("dispose",T)),A=H}if(A.visible=p.visible,A.wireframe=p.wireframe,R===Rs?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:d[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=v}return A}function S(_,p,v,R,A,P){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Rs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let B=e.update(_),H=_.material;if(Array.isArray(H)){let Y=B.groups;for(let N=0,J=Y.length;N<J;N++){let W=Y[N],K=H[W.materialIndex];if(K&&K.visible){let he=w(_,K,R,P);_.onBeforeShadow(i,_,p,v,B,he,W),i.renderBufferDirect(v,null,B,he,_,W),_.onAfterShadow(i,_,p,v,B,he,W)}}}else if(H.visible){let Y=w(_,H,R,P);_.onBeforeShadow(i,_,p,v,B,Y,null),i.renderBufferDirect(v,null,B,Y,_,null),_.onAfterShadow(i,_,p,v,B,Y,null)}}let k=_.children;for(let B=0,H=k.length;B<H;B++)S(k[B],p,v,R,A,P)}function T(_){_.target.removeEventListener("dispose",T);for(let v in c){let R=c[v],A=_.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function M4(i,e){function t(){let I=!1,Q=new ut,le=null,pe=new ut(0,0,0,0);return{setMask:function(we){le!==we&&!I&&(i.colorMask(we,we,we,we),le=we)},setLocked:function(we){I=we},setClear:function(we,be,Ve,ce,Ke){Ke===!0&&(we*=ce,be*=ce,Ve*=ce),Q.set(we,be,Ve,ce),pe.equals(Q)===!1&&(i.clearColor(we,be,Ve,ce),pe.copy(Q))},reset:function(){I=!1,le=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,le=null,pe=null,we=null;return{setReversed:function(be){if(Q!==be){let Ve=e.get("EXT_clip_control");be?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Q=be;let ce=we;we=null,this.setClear(ce)}},getReversed:function(){return Q},setTest:function(be){be?X(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(be){le!==be&&!I&&(i.depthMask(be),le=be)},setFunc:function(be){if(Q&&(be=Kh[be]),pe!==be){switch(be){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case gs:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=be}},setLocked:function(be){I=be},setClear:function(be){we!==be&&(we=be,Q&&(be=1-be),i.clearDepth(be))},reset:function(){I=!1,le=null,pe=null,we=null,Q=!1}}}function s(){let I=!1,Q=null,le=null,pe=null,we=null,be=null,Ve=null,ce=null,Ke=null;return{setTest:function(Ue){I||(Ue?X(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Ue){Q!==Ue&&!I&&(i.stencilMask(Ue),Q=Ue)},setFunc:function(Ue,Ee,Qe){(le!==Ue||pe!==Ee||we!==Qe)&&(i.stencilFunc(Ue,Ee,Qe),le=Ue,pe=Ee,we=Qe)},setOp:function(Ue,Ee,Qe){(be!==Ue||Ve!==Ee||ce!==Qe)&&(i.stencilOp(Ue,Ee,Qe),be=Ue,Ve=Ee,ce=Qe)},setLocked:function(Ue){I=Ue},setClear:function(Ue){Ke!==Ue&&(i.clearStencil(Ue),Ke=Ue)},reset:function(){I=!1,Q=null,le=null,pe=null,we=null,be=null,Ve=null,ce=null,Ke=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],y=null,g=!1,x=null,M=null,w=null,S=null,T=null,_=null,p=null,v=new $e(0,0,0),R=0,A=!1,P=null,L=null,k=null,B=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=J>=2);let K=null,he={},ye=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),z=new ut().fromArray(ye),ee=new ut().fromArray($);function re(I,Q,le,pe){let we=new Uint8Array(4),be=i.createTexture();i.bindTexture(I,be),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<le;Ve++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Q+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return be}let O={};O[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(xs),ue(!1),Be(oc),X(i.CULL_FACE),de(Vi);function X(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function j(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ce(I,Q){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[I]===Q?!1:(i.bindFramebuffer(I,Q),f[I]=Q,!0)}function me(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function ke(I,Q){let le=m,pe=!1;if(I){le=u.get(Q),le===void 0&&(le=[],u.set(Q,le));let we=I.textures;if(le.length!==we.length||le[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ve=we.length;be<Ve;be++)le[be]=i.COLOR_ATTACHMENT0+be;le.length=we.length,pe=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,pe=!0);pe&&i.drawBuffers(le)}function Oe(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let ie={[Wi]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};ie[Mh]=i.MIN,ie[Sh]=i.MAX;let fe={[wh]:i.ZERO,[bh]:i.ONE,[Eh]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[Th]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Ph]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Dh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(I,Q,le,pe,we,be,Ve,ce,Ke,Ue){if(I===Vi){g===!0&&(j(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),I!==_h){if(I!==x||Ue!==A){if((M!==Wi||T!==Wi)&&(i.blendEquation(i.FUNC_ADD),M=Wi,T=Wi),Ue)switch(I){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}w=null,S=null,_=null,p=null,v.set(0,0,0),R=0,x=I,A=Ue}return}we=we||Q,be=be||le,Ve=Ve||pe,(Q!==M||we!==T)&&(i.blendEquationSeparate(ie[Q],ie[we]),M=Q,T=we),(le!==w||pe!==S||be!==_||Ve!==p)&&(i.blendFuncSeparate(fe[le],fe[pe],fe[be],fe[Ve]),w=le,S=pe,_=be,p=Ve),(ce.equals(v)===!1||Ke!==R)&&(i.blendColor(ce.r,ce.g,ce.b,Ke),v.copy(ce),R=Ke),x=I,A=!1}function Re(I,Q){I.side===Nt?j(i.CULL_FACE):X(i.CULL_FACE);let le=I.side===zt;Q&&(le=!le),ue(le),I.blending===Cs&&I.transparent===!1?de(Vi):de(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Be(I){I!==mh?(X(i.CULL_FACE),I!==L&&(I===oc?i.cullFace(i.BACK):I===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),L=I}function De(I){I!==k&&(N&&i.lineWidth(I),k=I)}function Je(I,Q,le){I?(X(i.POLYGON_OFFSET_FILL),(B!==Q||H!==le)&&(B=Q,H=le,a.getReversed()&&(Q=-Q,le=-le),i.polygonOffset(Q,le))):j(i.POLYGON_OFFSET_FILL)}function je(I){I?X(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function at(I){I===void 0&&(I=i.TEXTURE0+Y-1),K!==I&&(i.activeTexture(I),K=I)}function F(I,Q,le){le===void 0&&(K===null?le=i.TEXTURE0+Y-1:le=K);let pe=he[le];pe===void 0&&(pe={type:void 0,texture:void 0},he[le]=pe),(pe.type!==I||pe.texture!==Q)&&(K!==le&&(i.activeTexture(le),K=le),i.bindTexture(I,Q||O[I]),pe.type=I,pe.texture=Q)}function bt(){let I=he[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ge(){try{i.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function St(){try{i.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function C(){try{i.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function b(){try{i.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function oe(){try{i.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function se(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function xe(I,Q){d[I]!==Q&&(i.pixelStorei(I,Q),d[I]=Q)}function ve(I){z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function te(I){ee.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ee.copy(I))}function ne(I,Q){let le=c.get(Q);le===void 0&&(le=new WeakMap,c.set(Q,le));let pe=le.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(Q,I.name),i.uniformBlockBinding(Q,pe,pe),le.set(I,pe))}function _e(I,Q,le){let we=c.get(Q).get(I);l[we]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,le),l[we]=le)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,he={},f={},l={},u=new WeakMap,m=[],y=null,g=!1,x=null,M=null,w=null,S=null,T=null,_=null,p=null,v=new $e(0,0,0),R=0,A=!1,P=null,L=null,k=null,B=null,H=null,z.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:j,bindFramebuffer:Ce,getBoundFramebuffer:me,drawBuffers:ke,useProgram:Oe,setBlending:de,setMaterial:Re,setFlipSided:ue,setCullFace:Be,setLineWidth:De,setPolygonOffset:Je,setScissorTest:je,activeTexture:at,bindTexture:F,unbindTexture:bt,compressedTexImage2D:nt,compressedTexImage3D:dt,texImage2D:G,texImage3D:oe,pixelStorei:xe,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:b,texSubImage2D:ge,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ye,scissor:ve,viewport:te,reset:Pe}}function S4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,y=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return g?new OffscreenCanvas(C,b):rr("canvas")}function M(C,b,G){let oe=1,se=Ye(C);if((se.width>G||se.height>G)&&(oe=G/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(oe*se.width),ve=Math.floor(oe*se.height);f===void 0&&(f=x(xe,ve));let te=b?x(xe,ve):f;return te.width=xe,te.height=ve,te.getContext("2d").drawImage(C,0,0,xe,ve),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+ve+")."),te}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function w(C){return C.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,b,G,oe,se,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=b;if(b===i.RED&&(G===i.FLOAT&&(te=i.R32F),G===i.HALF_FLOAT&&(te=i.R16F),G===i.UNSIGNED_BYTE&&(te=i.R8),G===i.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),G===i.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.R8UI),G===i.UNSIGNED_SHORT&&(te=i.R16UI),G===i.UNSIGNED_INT&&(te=i.R32UI),G===i.BYTE&&(te=i.R8I),G===i.SHORT&&(te=i.R16I),G===i.INT&&(te=i.R32I)),b===i.RG&&(G===i.FLOAT&&(te=i.RG32F),G===i.HALF_FLOAT&&(te=i.RG16F),G===i.UNSIGNED_BYTE&&(te=i.RG8),G===i.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),G===i.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RG8UI),G===i.UNSIGNED_SHORT&&(te=i.RG16UI),G===i.UNSIGNED_INT&&(te=i.RG32UI),G===i.BYTE&&(te=i.RG8I),G===i.SHORT&&(te=i.RG16I),G===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGB8UI),G===i.UNSIGNED_SHORT&&(te=i.RGB16UI),G===i.UNSIGNED_INT&&(te=i.RGB32UI),G===i.BYTE&&(te=i.RGB8I),G===i.SHORT&&(te=i.RGB16I),G===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),G===i.UNSIGNED_INT&&(te=i.RGBA32UI),G===i.BYTE&&(te=i.RGBA8I),G===i.SHORT&&(te=i.RGBA16I),G===i.INT&&(te=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),G===i.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),b===i.RGBA){let ne=xe?sr:rt.getTransfer(se);G===i.FLOAT&&(te=i.RGBA32F),G===i.HALF_FLOAT&&(te=i.RGBA16F),G===i.UNSIGNED_BYTE&&(te=ne===ht?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),G===i.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function p(C,b){let G;return C?b===null||b===cn||b===qi?G=i.DEPTH24_STENCIL8:b===hn?G=i.DEPTH32F_STENCIL8:b===Ps&&(G=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cn||b===qi?G=i.DEPTH_COMPONENT24:b===hn?G=i.DEPTH_COMPONENT32F:b===Ps&&(G=i.DEPTH_COMPONENT16),G}function v(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==yt&&C.minFilter!==Pt?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);n.get(C).__ref=b,m.add(b),y.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function P(C){k(C.target)}function L(C){B(C.target)}function k(C){C.removeEventListener("dispose",P),A(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function B(C){C.removeEventListener("dispose",L),A(C),J(C)}function H(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):k(b))}m.clear(),d.clear()}function Y(C){let b=n.get(C);if(b.__webglInit===void 0)return;let G=C.source,oe=u.get(G);if(oe){let se=oe[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&N(C),Object.keys(oe).length===0&&u.delete(G)}n.remove(C)}function N(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let G=C.source,oe=u.get(G);delete oe[b.__cacheKey],a.memory.textures--}function J(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&k(G),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let xe=0;xe<b.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let oe=C.textures;for(let se=0,xe=oe.length;se<xe;se++){let ve=n.get(oe[se]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(oe[se])}n.remove(C)}let W=0;function K(){W=0}function he(){return W}function ye(C){W=C}function $(){let C=W;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function ee(C,b){let G=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let oe=C.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function re(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function O(C,b){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){de(G,C,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function X(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Re(G,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let j={[fi]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},Ce={[yt]:i.NEAREST,[vo]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Oh]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},me={[Gh]:i.NEVER,[Ic]:i.ALWAYS,[Vh]:i.LESS,[Cc]:i.LEQUAL,[Wh]:i.EQUAL,[Pc]:i.GEQUAL,[Xh]:i.GREATER,[qh]:i.NOTEQUAL};function ke(C,b){let G=b.magFilter,oe=b.minFilter;if(b.type===hn&&b.format!==Hn&&b.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((G!==yt||oe!==yt&&oe!==vo)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=yt,oe=oe!==yt&&oe!==Pt&&b.mipmaps.length>0?vo:yt),i.texParameteri(C,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,j[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[G]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[oe]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yt||b.minFilter!==Mc&&b.minFilter!==Dn||b.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Oe(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),R(b));let oe=b.source,se=u.get(oe);se===void 0&&(se={},u.set(oe,se));let xe=z(b);if(xe!==C.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[xe].usedTimes++;let ve=se[C.__cacheKey];ve!==void 0&&(se[C.__cacheKey].usedTimes--,ve.usedTimes===0&&N(b)),C.__cacheKey=xe,C.__webglTexture=se[xe].texture}return G}function ie(C,b,G){return Math.floor(Math.floor(C/G)/b)}function fe(C,b,G,oe){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,oe,b.data);else{xe.sort((Pe,I)=>Pe.start-I.start);let ve=0;for(let Pe=1;Pe<xe.length;Pe++){let I=xe[ve],Q=xe[Pe],le=I.start+I.count,pe=ie(Q.start,b.width,4),we=ie(I.start,b.width,4);Q.start<=le+1&&pe===we&&ie(Q.start+Q.count-1,b.width,4)===pe?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++ve,xe[ve]=Q)}xe.length=ve+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Pe=0,I=xe.length;Pe<I;Pe++){let Q=xe[Pe],le=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),we=le%b.width,be=Math.floor(le/b.width),Ve=pe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,we,be,Ve,ce,G,oe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function de(C,b,G){let oe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=i.TEXTURE_3D);let se=Oe(C,b),xe=b.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+G);let ve=n.get(xe);if(xe.version!==ve.__version||se===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ce=rt.getPrimaries(rt.workingColorSpace),Ke=b.colorSpace===ii?null:rt.getPrimaries(b.colorSpace),Ue=b.colorSpace===ii||ce===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ne=M(b.image,!1,s.maxTextureSize);ne=ze(b,ne);let _e=r.convert(b.format,b.colorSpace),Pe=r.convert(b.type),I=_(b.internalFormat,_e,Pe,b.normalized,b.colorSpace,b.isVideoTexture);ke(oe,b);let Q,le=b.mipmaps,pe=b.isVideoTexture!==!0,we=ve.__version===void 0||se===!0,be=xe.dataReady,Ve=v(b,ne);if(b.isDepthTexture)I=p(b.format===Xn,b.type),we&&(pe?t.texStorage2D(i.TEXTURE_2D,1,I,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,I,ne.width,ne.height,0,_e,Pe,null));else if(b.isDataTexture)if(le.length>0){pe&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,I,le[0].width,le[0].height);for(let ce=0,Ke=le.length;ce<Ke;ce++)Q=le[ce],pe?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,_e,Pe,Q.data):t.texImage2D(i.TEXTURE_2D,ce,I,Q.width,Q.height,0,_e,Pe,Q.data);b.generateMipmaps=!1}else pe?(we&&t.texStorage2D(i.TEXTURE_2D,Ve,I,ne.width,ne.height),be&&fe(b,ne,_e,Pe)):t.texImage2D(i.TEXTURE_2D,0,I,ne.width,ne.height,0,_e,Pe,ne.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,le[0].width,le[0].height,ne.depth);for(let ce=0,Ke=le.length;ce<Ke;ce++)if(Q=le[ce],b.format!==un)if(_e!==null)if(pe){if(be)if(b.layerUpdates.size>0){let Ue=zc(Q.width,Q.height,b.format,b.type);for(let Ee of b.layerUpdates){let Qe=Q.data.subarray(Ee*Ue/Q.data.BYTES_PER_ELEMENT,(Ee+1)*Ue/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ee,Q.width,Q.height,1,_e,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ne.depth,_e,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,I,Q.width,Q.height,ne.depth,0,Q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ne.depth,_e,Pe,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,I,Q.width,Q.height,ne.depth,0,_e,Pe,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,I,le[0].width,le[0].height);for(let ce=0,Ke=le.length;ce<Ke;ce++)Q=le[ce],b.format!==un?_e!==null?pe?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,_e,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,I,Q.width,Q.height,0,Q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,_e,Pe,Q.data):t.texImage2D(i.TEXTURE_2D,ce,I,Q.width,Q.height,0,_e,Pe,Q.data)}else if(b.isDataArrayTexture)if(pe){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,I,ne.width,ne.height,ne.depth),be)if(b.layerUpdates.size>0){let ce=zc(ne.width,ne.height,b.format,b.type);for(let Ke of b.layerUpdates){let Ue=ne.data.subarray(Ke*ce/ne.data.BYTES_PER_ELEMENT,(Ke+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ne.width,ne.height,1,_e,Pe,Ue)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,_e,Pe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,ne.width,ne.height,ne.depth,0,_e,Pe,ne.data);else if(b.isData3DTexture)pe?(we&&t.texStorage3D(i.TEXTURE_3D,Ve,I,ne.width,ne.height,ne.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,_e,Pe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,I,ne.width,ne.height,ne.depth,0,_e,Pe,ne.data);else if(b.isFramebufferTexture){if(we)if(pe)t.texStorage2D(i.TEXTURE_2D,Ve,I,ne.width,ne.height);else{let ce=ne.width,Ke=ne.height;for(let Ue=0;Ue<Ve;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,I,ce,Ke,0,_e,Pe,null),ce>>=1,Ke>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),d.add(b),ce.onpaint=Qe=>{let Et=Qe.changedElements;for(let Sn of d)Et.includes(Sn.image)&&(Sn.needsUpdate=!0)},ce.requestPaint();return}let Ke;try{Ke=ce.getElementImageDefaultSize(ne)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ce.requestPaint();return}let Ue=Math.ceil(Ke.width),Ee=Math.ceil(Ke.height);if(Ue===0||Ee===0)return;(we||C.__width!==Ue||C.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:Ue,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&we){let ce=Ye(le[0]);t.texStorage2D(i.TEXTURE_2D,Ve,I,ce.width,ce.height)}for(let ce=0,Ke=le.length;ce<Ke;ce++)Q=le[ce],pe?be&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,_e,Pe,Q):t.texImage2D(i.TEXTURE_2D,ce,I,_e,Pe,Q);b.generateMipmaps=!1}else if(pe){if(we){let ce=Ye(ne);t.texStorage2D(i.TEXTURE_2D,Ve,I,ce.width,ce.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Pe,ne)}else t.texImage2D(i.TEXTURE_2D,0,I,_e,Pe,ne);w(b)&&b.mipmapsAutoUpdate===!0&&S(oe),ve.__version=xe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Re(C,b,G){if(b.image.length!==6)return;let oe=Oe(C,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let xe=n.get(se);if(se.version!==xe.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let ve=rt.getPrimaries(rt.workingColorSpace),te=b.colorSpace===ii?null:rt.getPrimaries(b.colorSpace),ne=b.colorSpace===ii||ve===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,Pe=b.image[0]&&b.image[0].isDataTexture,I=[];for(let Ee=0;Ee<6;Ee++)!_e&&!Pe?I[Ee]=M(b.image[Ee],!0,s.maxCubemapSize):I[Ee]=Pe?b.image[Ee].image:b.image[Ee],I[Ee]=ze(b,I[Ee]);let Q=I[0],le=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),we=_(b.internalFormat,le,pe,b.normalized,b.colorSpace),be=b.isVideoTexture!==!0,Ve=xe.__version===void 0||oe===!0,ce=se.dataReady,Ke=v(b,Q);ke(i.TEXTURE_CUBE_MAP,b);let Ue;if(b.isDepthTexture){if(we=p(b.format===Xn,b.type),Ve)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,Q.width,Q.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,Q.width,Q.height,0,le,pe,null)}else if(_e){be&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,Q.width,Q.height);for(let Ee=0;Ee<6;Ee++){Ue=I[Ee].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){let Et=Ue[Qe];b.format!==un?le!==null?be?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Et.width,Et.height,le,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,we,Et.width,Et.height,0,Et.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,0,0,Et.width,Et.height,le,pe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe,we,Et.width,Et.height,0,le,pe,Et.data)}}}else{if(Ue=b.mipmaps,be&&Ve){Ue.length>0&&Ke++;let Ee=Ye(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Pe){be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,I[Ee].width,I[Ee].height,le,pe,I[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,I[Ee].width,I[Ee].height,0,le,pe,I[Ee].data);for(let Qe=0;Qe<Ue.length;Qe++){let Sn=Ue[Qe].image[Ee].image;be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,Sn.width,Sn.height,le,pe,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,we,Sn.width,Sn.height,0,le,pe,Sn.data)}}else{be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,le,pe,I[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,le,pe,I[Ee]);for(let Qe=0;Qe<Ue.length;Qe++){let Et=Ue[Qe];be?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,0,0,le,pe,Et.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Qe+1,we,le,pe,Et.image[Ee])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xe.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ue(C,b,G,oe,se,xe){let ve=r.convert(G.format,G.colorSpace),te=r.convert(G.type),ne=_(G.internalFormat,ve,te,G.normalized,G.colorSpace),_e=n.get(b),Pe=n.get(G);if(Pe.__renderTarget=b,!_e.__hasExternalTextures){let I=Math.max(1,b.width>>xe),Q=Math.max(1,b.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,ne,I,Q,b.depth,0,ve,te,null):t.texImage2D(se,xe,ne,I,Q,0,ve,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,se,Pe.__webglTexture,0,dt(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,se,Pe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let oe=b.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,xe=p(b.stencilBuffer,se),ve=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(b),xe,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let oe=b.textures;for(let se=0;se<oe.length;se++){let xe=oe[se],ve=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),ne=_(xe.internalFormat,ve,te,xe.normalized,xe.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt(b),ne,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt(b),ne,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ne,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(C,b,G){let oe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let xe=oe?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),oe?X(b.depthTexture,0):ee(b.depthTexture,0);let ve=se.__webglTexture,te=dt(b),ne=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,_e=b.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Hn)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ne,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ne,ve,0);else if(b.depthTexture.format===Xn)ge(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ne,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ne,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(C){let b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=oe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)De(b.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?De(b.__webglFramebuffer[0],C,0):De(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=i.createRenderbuffer(),Be(b.__webglDepthbuffer[oe],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Be(b.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(C,b,G){let oe=n.get(C);b!==void 0&&ue(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Je(C)}function at(C){let b=C.texture,G=n.get(C),oe=n.get(b);C.addEventListener("dispose",L),R(C);let se=C.textures,xe=C.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=b.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps.length>0){G.__webglFramebuffer[te]=[];for(let ne=0;ne<b.mipmaps.length;ne++)G.__webglFramebuffer[te][ne]=i.createFramebuffer()}else G.__webglFramebuffer[te]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)G.__webglFramebuffer[te]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ve)for(let te=0,ne=se.length;te<ne;te++){let _e=n.get(se[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];G.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[te]);let _e=r.convert(ne.format,ne.colorSpace),Pe=r.convert(ne.type),I=_(ne.internalFormat,_e,Pe,ne.normalized,ne.colorSpace,C.isXRRenderTarget===!0),Q=dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,I,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,G.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ke(i.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(G.__webglFramebuffer[te][ne],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else ue(G.__webglFramebuffer[te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ne=se.length;te<ne;te++){let _e=se[te],Pe=n.get(_e),I=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Pe.__webglTexture),ke(I,_e),ue(G.__webglFramebuffer,C,_e,i.COLOR_ATTACHMENT0+te,I,0),w(_e)&&S(I)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),ke(te,b),b.mipmaps.length>0)for(let ne=0;ne<b.mipmaps.length;ne++)ue(G.__webglFramebuffer[ne],C,b,i.COLOR_ATTACHMENT0,te,ne);else ue(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,te,0);w(b)?S(te):b.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Je(C)}function F(C){let b=C.textures;for(let G=0,oe=b.length;G<oe;G++){let se=b[G];if(w(se)&&se.mipmapsAutoUpdate===!0){let xe=T(C),ve=n.get(se).__webglTexture;t.bindTexture(xe,ve),S(xe),t.unbindTexture()}}}let bt=[];function nt(C){if(C.samples>0){if(ge(C)===!1){let b=C.textures,G=C.width,oe=C.height,se=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),te=b.length>1;if(te)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Pe=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,se,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&bt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Pe=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function ze(C,b){let G=C.colorSpace,oe=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ir&&G!==ii&&(rt.getTransfer(G)===ht?(oe!==un||se!==en)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",G)),b}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.getTextureUnits=he,this.setTextureUnits=ye,this.setTexture2D=ee,this.setTexture2DArray=re,this.setTexture3D=O,this.setTextureCube=X,this.rebindTextures=je,this.setupRenderTarget=at,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=H}function w4(i,e){function t(n,s=ii){let r,a=rt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===wc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Ut)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===un)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===To)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Lr||n===kr||n===Dr||n===Nr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Po||n===Io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===ko||n===Do||n===No||n===Uo||n===Ur||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===ko)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===$o||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Qo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Fr||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var b4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E4=`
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

}`,t1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:b4,fragmentShader:E4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n1=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,y=typeof XRWebGLBinding<"u",g=new t1,x={},M=t.getContextAttributes(),w=null,S=null,T=[],_=[],p=new ae,v=null,R=null,A=new Ot;A.viewport=new ut;let P=new Ot;P.viewport=new ut;let L=[A,P],k=new _o,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ee=T[z];return ee===void 0&&(ee=new Ss,T[z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(z){let ee=T[z];return ee===void 0&&(ee=new Ss,T[z]=ee),ee.getGripSpace()},this.getHand=function(z){let ee=T[z];return ee===void 0&&(ee=new Ss,T[z]=ee),ee.getHandSpace()};function Y(z){let ee=_.indexOf(z.inputSource);if(ee===-1)return;let re=T[ee];re!==void 0&&(re.update(z.inputSource,z.frame,c||a),re.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",J);for(let z=0;z<T.length;z++){let ee=_[z];ee!==null&&(_[z]=null,T[z].disconnect(ee))}B=null,H=null,g.reset();for(let z in x)delete x[z];if(e.setRenderTarget(w),u=null,f=null,d=null,s=null,S=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",N),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,O=null,X=null;M.depth&&(X=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=M.stencil?Xn:Hn,O=M.stencil?qi:cn);let j={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(j),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:un,type:en,depthTexture:new In(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new At(u.framebufferWidth,u.framebufferHeight,{format:un,type:en,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(z){for(let ee=0;ee<z.removed.length;ee++){let re=z.removed[ee],O=_.indexOf(re);O>=0&&(_[O]=null,T[O].disconnect(re))}for(let ee=0;ee<z.added.length;ee++){let re=z.added[ee],O=_.indexOf(re);if(O===-1){for(let j=0;j<T.length;j++)if(j>=_.length){_.push(re),O=j;break}else if(_[j]===null){_[j]=re,O=j;break}if(O===-1)break}let X=T[O];X&&X.connect(re)}}function W(z,ee){ee===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ee.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ee=z.near,re=z.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(re=g.depthFar)),k.near=P.near=A.near=ee,k.far=P.far=A.far=re,(B!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,H=k.far),k.layers.mask=z.layers.mask|6,A.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let O=z.parent,X=k.cameras;W(k,O);for(let j=0;j<X.length;j++)W(X[j],O);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),K(z,k,O)};function K(z,ee,re){re===null?z.matrix.copy(ee.matrixWorld):(z.matrix.copy(re.matrixWorld),z.matrix.invert(),z.matrix.multiply(ee.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ee.projectionMatrix),z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=vs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(z){return x[z]};let he=null;function ye(z,ee){if(h=ee.getViewerPose(c||a),m=ee,h!==null){let re=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let O=!1;re.length!==k.cameras.length&&(k.cameras.length=0,O=!0);for(let me=0;me<re.length;me++){let ke=re[me],Oe=null;if(u!==null)Oe=u.getViewport(ke);else{let fe=d.getViewSubImage(f,ke);Oe=fe.viewport,me===0&&(e.setRenderTargetTextures(S,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(S))}let ie=L[me];ie===void 0&&(ie=new Ot,ie.layers.enable(me),ie.viewport=new ut,L[me]=ie),ie.matrix.fromArray(ke.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ke.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),me===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),O===!0&&k.cameras.push(ie)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let me=d.getDepthInformation(re[0]);me&&me.isValid&&me.texture&&g.init(me,s.renderState)}if(X&&X.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let me=0;me<re.length;me++){let ke=re[me].camera;if(ke){let Oe=x[ke];Oe||(Oe=new pr,x[ke]=Oe);let ie=d.getCameraImage(ke);Oe.sourceTexture=ie}}}}for(let re=0;re<T.length;re++){let O=_[re],X=T[re];O!==null&&X!==void 0&&X.update(O,ee,c||a)}he&&he(z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let $=new Cu;$.setAnimationLoop(ye),this.setAnimationLoop=function(z){he=z},this.dispose=function(){}}},T4=new Ze,Bu=new qe;Bu.set(-1,0,0,0,1,0,0,0,1);function A4(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Fc(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&u(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,M,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===zt&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===zt&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=e.get(x),w=M.envMap,S=M.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(T4.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Bu),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===zt&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let M=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R4(i,e,t,n){let s={},r={};function a(M,w){let S=w.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,w){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(M,T);let _=e.render.frame;r[M.id]!==_&&(c(M),r[M.id]=_)}function l(M){let w=i.createBuffer(),S=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],S=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,p=S.length;_<p;_++){let v=S[_];if(Array.isArray(v))for(let R=0,A=v.length;R<A;R++)h(v[R],_,R,T);else h(v,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,S,T){if(f(M,w,S,T)===!0){let _=M.__offset,p=M.value;if(Array.isArray(p)){let v=0;for(let R=0;R<p.length;R++){let A=p[R],P=y(A,!0);d(A,M.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function d(M,w,S){typeof M=="number"||typeof M=="boolean"?w[S]=M:M.isMatrix3?(w[S]=M.elements[0],w[S+1]=M.elements[1],w[S+2]=M.elements[2],w[S+3]=0,w[S+4]=M.elements[3],w[S+5]=M.elements[4],w[S+6]=M.elements[5],w[S+7]=0,w[S+8]=M.elements[6],w[S+9]=M.elements[7],w[S+10]=M.elements[8],w[S+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-S),S):M.toArray(w,S)}function f(M,w,S,T){let _=M.value,p=w+"_"+S;if(Array.isArray(_)){T[p]===void 0&&(T[p]=[]);let v=T[p],R=!1;for(let A=0;A<_.length;A++)u(_[A],v,A)===!0&&(R=!0);return R}return u(_,T,p)}function u(M,w,S){if(w[S]===void 0)return typeof M=="number"||typeof M=="boolean"?w[S]=M:ArrayBuffer.isView(M)?w[S]=M.slice():w[S]=M.clone(),!0;{let T=w[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return w[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let w=M.uniforms,S=0,T=16;for(let p=0,v=w.length;p<v;p++){let R=Array.isArray(w[p])?w[p]:[w[p]];for(let A=0,P=R.length;A<P;A++){let L=R[A],k=Array.isArray(L.value)?L.value:[L.value],B=Array.isArray(w[p])||Array.isArray(L.value),H=S;for(let N=0,J=k.length;N<J;N++){let W=k[N],K=y(W,B),he=S%T,ye=he%K.boundary,$=he+ye;S+=ye,$!==0&&T-$<K.storage&&(S+=T-$),N===0&&(H=S),S+=K.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((S-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let _=S%T;return _>0&&(S+=T-_),M.__size=S,M.__cache={},this}function y(M,w){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let w=M.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:x}}var C4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function P4(){return qn===null&&(qn=new ti(C4,16,16,Mi,Ut),qn.name="DFG_LUT",qn.minFilter=Pt,qn.magFilter=Pt,qn.wrapS=Bn,qn.wrapT=Bn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var cl=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=u,g=new Set([Ao,To,Eo]),x=new Set([en,cn,Ps,qi,So,wo]),M=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,p=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,L=null,k=null,B=null,H=null;this._outputColorSpace=Ft;let Y=0,N=0,J=null,W=-1,K=null,he=new ut,ye=new ut,$=null,z=new $e(0),ee=0,re=t.width,O=t.height,X=1,j=null,Ce=null,me=new ut(0,0,re,O),ke=new ut(0,0,re,O),Oe=!1,ie=new mi,fe=new $a,de=!1,Re=!1,ue=new Ze,Be=new D,De=new ut,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function at(){return J===null?X:1}let F=n;function bt(E,U){return t.getContext(E,U)}let nt,dt,ge,St,ze,Ye,C,b,G,oe,se,xe,ve,te,ne,_e,Pe,I,Q,le,pe,we,be;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let U="webgl2";if(F=bt(U,E),F===null)throw bt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(E){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),He("WebGLRenderer: "+E.message),E}function Ve(){nt=new Hp(F),nt.init(),pe=new w4(F,nt),dt=new Pp(F,nt,e,pe),ge=new M4(F,nt),dt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),k=F.createFramebuffer(),B=F.createFramebuffer(),H=F.createFramebuffer(),St=new Wp(F),ze=new o4,Ye=new S4(F,nt,ge,ze,dt,pe,St),C=new zp(A),b=new Gd(F),we=new Rp(F,b),G=new Gp(F,b,St,we),oe=new qp(F,G,b,we,St),I=new Xp(F,dt,Ye),ne=new Ip(ze),se=new a4(A,C,nt,dt,we,ne),xe=new A4(A,ze),ve=new c4,te=new m4(nt),Pe=new Ap(A,C,ge,oe,m,l),_e=new v4(A,oe,dt),be=new R4(F,St,dt,ge),Q=new Cp(F,nt,St),le=new Vp(F,nt,St),St.programs=se.programs,A.capabilities=dt,A.extensions=nt,A.properties=ze,A.renderLists=ve,A.shadowMap=_e,A.state=ge,A.info=St}y!==en&&(R=new Zp(y,t.width,t.height,o,s,r));let ce=new n1(A,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E===void 0||E===X||(X=E,this.setSize(re,O,!1))},this.getSize=function(E){return E.set(re,O)},this.setSize=function(E,U,Z=!0){if(ce.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,O=U,t.width=Math.floor(E*X),t.height=Math.floor(U*X),Z===!0&&(t.style.width=E+"px",t.style.height=U+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(re*X,O*X).floor()},this.setDrawingBufferSize=function(E,U,Z){re=E,O=U,X=Z,t.width=Math.floor(E*Z),t.height=Math.floor(U*Z),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(y===en){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(he)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,U,Z,V){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,U,Z,V),ge.viewport(he.copy(me).multiplyScalar(at()).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,U,Z,V){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,U,Z,V),ge.scissor(ye.copy(ke).multiplyScalar(at()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){ge.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Z=!0){let V=0;if(E){let q=!1;if(J!==null){let Me=J.texture.format;q=g.has(Me)}if(q){let Me=J.texture.type,Ie=x.has(Me),Se=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Fe=Se.r,We=Se.g,st=Se.b;Ie?(M[0]=Fe,M[1]=We,M[2]=st,M[3]=Ae,F.clearBufferuiv(F.COLOR,0,M)):(w[0]=Fe,w[1]=We,w[2]=st,w[3]=Ae,F.clearBufferiv(F.COLOR,0,w))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Pe.dispose(),ve.dispose(),te.dispose(),Ye.dispose(),ze.dispose(),C.dispose(),oe.dispose(),G.dispose(),we.dispose(),be.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",b1),ce.removeEventListener("sessionend",E1),Ri.stop()};function Ke(E){E.preventDefault(),kc("WebGLRenderer: Context Lost."),P=!0}function Ue(){kc("WebGLRenderer: Context Restored."),P=!1;let E=St.autoReset,U=_e.enabled,Z=_e.autoUpdate,V=_e.needsUpdate,q=_e.type;Ve(),St.autoReset=E,_e.enabled=U,_e.autoUpdate=Z,_e.needsUpdate=V,_e.type=q}function Ee(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qe(E){let U=E.target;U.removeEventListener("dispose",Qe),Et(U)}function Et(E){Sn(E),ze.remove(E)}function Sn(E){let U=ze.get(E).programs;U!==void 0&&(U.forEach(function(Z){se.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Z,V,q,Me){U===null&&(U=Je);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=d2(E,U,Z,V,q);ge.setMaterial(V,Ie);let Ae=Z.index,Fe=1;if(V.wireframe===!0){if(Ae=G.getWireframeAttribute(Z),Ae===void 0)return;Fe=2}let We=Z.drawRange,st=Z.attributes.position,Ne=We.start*Fe,it=(We.start+We.count)*Fe;Me!==null&&(Ne=Math.max(Ne,Me.start*Fe),it=Math.min(it,(Me.start+Me.count)*Fe)),Ae!==null?(Ne=Math.max(Ne,0),it=Math.min(it,Ae.count)):st!=null&&(Ne=Math.max(Ne,0),it=Math.min(it,st.count));let wt=it-Ne;if(wt<0||wt===1/0)return;we.setup(q,V,Se,Z,Ae);let pt,ft=Q;if(Ae!==null&&(pt=b.get(Ae),ft=le,ft.setIndex(pt)),q.isMesh)V.wireframe===!0?(ge.setLineWidth(V.wireframeLinewidth*at()),ft.setMode(F.LINES)):ft.setMode(F.TRIANGLES);else if(q.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),ge.setLineWidth(Gt*at()),q.isLineSegments?ft.setMode(F.LINES):q.isLineLoop?ft.setMode(F.LINE_LOOP):ft.setMode(F.LINE_STRIP)}else q.isPoints?ft.setMode(F.POINTS):q.isSprite&&ft.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Gt=q._multiDrawStarts,Le=q._multiDrawCounts,Jt=q._multiDrawCount,ct=Ae?b.get(Ae).bytesPerElement:1,Ci=ze.get(V).currentProgram.getUniforms();for(let Vt=0;Vt<Jt;Vt++)Ci.setValue(F,"_gl_DrawID",Vt),ft.render(Gt[Vt]/ct,Le[Vt])}else if(q.isInstancedMesh)ft.renderInstances(Ne,wt,q.count);else if(Z.isInstancedBufferGeometry){let Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Le=Math.min(Z.instanceCount,Gt);ft.renderInstances(Ne,wt,Le)}else ft.render(Ne,wt)};function w1(E,U,Z,V){L!==null&&E.isNodeMaterial&&L.setObject(V,E),de===!0&&ne.setState(E,Z,!1),E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=zt,E.needsUpdate=!0,Ws(E,U,V),E.side=yi,E.needsUpdate=!0,Ws(E,U,V),E.side=Nt):Ws(E,U,V)}this.compile=function(E,U,Z=null){Z===null&&(Z=E),L!==null&&L.renderStart(E,U,Z),_=te.get(Z),_.init(U),v.push(_),Z.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),Re=this.localClippingEnabled,de=ne.init(this.clippingPlanes,Re),de===!0&&ne.setGlobalState(this.clippingPlanes,U),L!==null&&_e.render(_.state.shadowsArray,Z,U);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let Se=Me[Ie];w1(Se,Z,U,q),V.add(Se)}else w1(Me,Z,U,q),V.add(Me)}),_=v.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(E,U,Z=null){let V=this.compile(E,U,Z);return new Promise(q=>{function Me(){if(V.forEach(function(Ie){let Ae=ze.get(Ie).currentProgram;(Ae===void 0||Ae.isReady())&&V.delete(Ie)}),V.size===0){q(E);return}setTimeout(Me,10)}nt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let wl=null;function h2(E){wl&&wl(E)}function b1(){Ri.stop()}function E1(){Ri.start()}let Ri=new Cu;Ri.setAnimationLoop(h2),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(E){wl=E,ce.setAnimationLoop(E),E===null?Ri.stop():Ri.start()},ce.addEventListener("sessionstart",b1),ce.addEventListener("sessionend",E1),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(E,U);let Z=ce.enabled===!0&&ce.isPresenting===!0,V=R!==null&&(J===null||Z)&&R.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,J),_=te.get(E,v.length),_.init(U),_.state.textureUnits=Ye.getTextureUnits(),v.push(_),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?fe.setFromArrayCamera(U):ie.setFromProjectionMatrix(ue,fn,U.reversedDepth),Re=this.localClippingEnabled,de=ne.init(this.clippingPlanes,Re),T=ve.get(E,p.length),T.init(),p.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ie=A.xr.getDepthSensingMesh();Ie!==null&&bl(Ie,U,-1/0,A.sortObjects)}bl(E,U,0,A.sortObjects),T.finish(),L!==null&&L.updateLights(_.state.lightsArray),A.sortObjects===!0&&T.sort(j,Ce),je=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,je&&Pe.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&ne.beginShadows();let q=_.state.shadowsArray;if(_e.render(q,E,U),de===!0&&ne.endShadows(),(V&&R.hasRenderPass())===!1){let Ie=T.opaque,Se=T.transmissive;if(_.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(Se.length>0)for(let Fe=0,We=Ae.length;Fe<We;Fe++){let st=Ae[Fe];A1(Ie,Se,E,st)}je&&Pe.render(E);for(let Fe=0,We=Ae.length;Fe<We;Fe++){let st=Ae[Fe];T1(T,E,st,st.viewport)}}else Se.length>0&&A1(Ie,Se,E,U),je&&Pe.render(E),T1(T,E,U)}J!==null&&N===0&&(Ye.updateMultisampleRenderTarget(J),Ye.updateRenderTargetMipmap(J)),V&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),we.resetDefaultState(),W=-1,K=null,v.pop(),v.length>0?(_=v[v.length-1],Ye.setTextureUnits(_.state.textureUnits),de===!0&&ne.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,L!==null&&L.renderEnd()};function bl(E,U,Z,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Ie=U.isArrayCamera?fe:ie;if(!E.frustumCulled||E.intersectsFrustum(Ie)){V&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ue);let Se=oe.update(E),Ae=E.material;Ae.visible&&T.push(E,Se,Ae,Z,De.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Ie=U.isArrayCamera?fe:ie;if(!E.frustumCulled||E.intersectsFrustum(Ie)){let Se=oe.update(E),Ae=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(ue)),Array.isArray(Ae)){let Fe=Se.groups;for(let We=0,st=Fe.length;We<st;We++){let Ne=Fe[We],it=Ae[Ne.materialIndex];it&&it.visible&&T.push(E,Se,it,Z,De.z,Ne,U)}}else Ae.visible&&T.push(E,Se,Ae,Z,De.z,null,U)}}}let Me=E.children;for(let Ie=0,Se=Me.length;Ie<Se;Ie++)bl(Me[Ie],U,Z,V)}function T1(E,U,Z,V){let{opaque:q,transmissive:Me,transparent:Ie}=E;_.setupLightsView(Z),de===!0&&ne.setGlobalState(A.clippingPlanes,Z),V&&ge.viewport(he.copy(V)),q.length>0&&sa(q,U,Z),Me.length>0&&sa(Me,U,Z),Ie.length>0&&sa(Ie,U,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function A1(E,U,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Ne=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new At(1,1,{generateMipmaps:!0,type:Ne?Ut:en,minFilter:Dn,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Me=_.state.transmissionRenderTarget[V.id],Ie=V.viewport||he;Me.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Ae=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(z),ee=A.getClearAlpha(),ee<1&&A.setClearColor(16777215,.5),A.clear(),je&&Pe.render(Z);let We=A.toneMapping;A.toneMapping=mn;let st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),de===!0&&ne.setGlobalState(A.clippingPlanes,V),sa(E,Z,V),Ye.updateMultisampleRenderTarget(Me),Ye.updateRenderTargetMipmap(Me),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let it=0,wt=U.length;it<wt;it++){let pt=U[it],{object:ft,geometry:Gt,material:Le,group:Jt}=pt;if(Le.side===Nt&&ft.layers.test(V.layers)){let ct=Le.side;Le.side=zt,Le.needsUpdate=!0,R1(ft,Z,V,Gt,Le,Jt),Le.side=ct,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ye.updateMultisampleRenderTarget(Me),Ye.updateRenderTargetMipmap(Me))}A.setRenderTarget(Se,Ae,Fe),A.setClearColor(z,ee),st!==void 0&&(V.viewport=st),A.toneMapping=We}function sa(E,U,Z){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Me=E.length;q<Me;q++){let Ie=E[q],{object:Se,geometry:Ae,group:Fe}=Ie,We=Ie.material;We.allowOverride===!0&&V!==null&&(We=V),Se.layers.test(Z.layers)&&R1(Se,U,Z,Ae,We,Fe)}}function R1(E,U,Z,V,q,Me){L!==null&&q.isNodeMaterial&&L.setObject(E,q),E.onBeforeRender(A,U,Z,V,q,Me),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(A,U,Z,V,E,Me),q.transparent===!0&&q.side===Nt&&q.forceSinglePass===!1?(q.side=zt,q.needsUpdate=!0,A.renderBufferDirect(Z,U,V,q,E,Me),q.side=yi,q.needsUpdate=!0,A.renderBufferDirect(Z,U,V,q,E,Me),q.side=Nt):A.renderBufferDirect(Z,U,V,q,E,Me),E.onAfterRender(A,U,Z,V,q,Me)}function C1(E){let U=0;for(let Z of E)Z.texture!==null&&U++;return U}function Ws(E,U,Z){U.isScene!==!0&&(U=Je);let V=ze.get(E),q=_.state.lights,Me=_.state.shadowsArray,Ie=q.state.version,Se=se.getParameters(E,q.state,Me,U,Z,_.state.lightProbeGridArray),Ae=se.getProgramCacheKey(Se),Fe=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=C.get(E.envMap||V.environment,We),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",Qe),Fe=new Map,V.programs=Fe,V.programVariants=new Map);let st=Fe.get(Ae);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===Ie)return I1(E,Se),st}else Se.uniforms=se.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Z,Se),E.onBeforeCompile(Se,A),st=se.acquireProgram(Se,Ae),Fe.set(Ae,st),V.uniforms=Se.uniforms;let Ne=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ne.uniform),I1(E,Se),V.needsLights=p2(E),V.lightsStateVersion=Ie,V.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=C1(_.state.lightProbeGridArray),V.currentProgram=st,V.uniformsList=null,st}function u2(E,U,Z,V,q){let Me=ze.get(E),Ie=Me.currentProgram.id+","+V+","+q,Se=Me.programVariants.get(Ie);return Se===void 0?(Se=Ws(E,U,Z),Me.programVariants.set(Ie,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=q),Se}function P1(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Is.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function I1(E,U){let Z=ze.get(E);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function d2(E,U,Z,V,q){U.isScene!==!0&&(U=Je),Ye.resetTextureUnits();let Me=U.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,Se=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:rt.workingColorSpace,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Fe=C.get(V.envMap||Ie,Ae),We=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,wt=!!Z.morphAttributes.color,pt=mn;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pt=A.toneMapping);let ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Gt=ft!==void 0?ft.length:0,Le=ze.get(V),Jt=_.state.lights;if(de===!0&&(Re===!0||E!==K)){let gt=E===K&&V.id===W;ne.setState(V,E,gt)}let ct=!1,Ci=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Jt.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Fe||V.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==We||Le.vertexTangents!==st||Le.morphTargets!==Ne||Le.morphNormals!==it||Le.morphColors!==wt||Le.morphTargetsCount!==Gt||Le.numLightProbeGrids!==C1(_.state.lightProbeGridArray)?ct=!0:(Le.outputColorSpace!==Se||Le.toneMapping!==pt)&&(Ci=!0):(ct=!0,Le.__version=V.version);let Vt=Le.currentProgram;(ct===!0||Ci===!0)&&(Vt=Ci===!0?u2(V,U,q,Se,pt):Ws(V,U,q),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Vt,Le));let ra=!1,li=!1,Pi=!1,ot=Vt.getUniforms(),kt=Le.uniforms;if(ge.useProgram(Vt.program)&&(ra=!0,li=!0,Pi=!0),V.id!==W&&(W=V.id,li=!0),ra||K!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ot.setValue(F,"projectionMatrix",E.projectionMatrix),ot.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ct=ot.map.cameraPosition;Ct!==void 0&&Ct.setValue(F,Be.setFromMatrixPosition(E.matrixWorld)),dt.logarithmicDepthBuffer&&ot.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,li=!0,Pi=!0)}if(Le.needsLights&&(Jt.state.sunShadowMap.length>0&&ot.setValue(F,"sunShadowMap",Jt.state.sunShadowMap,Ye),Jt.state.directionalShadowMap.length>0&&ot.setValue(F,"directionalShadowMap",Jt.state.directionalShadowMap,Ye),Jt.state.spotShadowMap.length>0&&ot.setValue(F,"spotShadowMap",Jt.state.spotShadowMap,Ye),Jt.state.pointShadowMap.length>0&&ot.setValue(F,"pointShadowMap",Jt.state.pointShadowMap,Ye)),q.isSkinnedMesh){ot.setOptional(F,q,"bindMatrix"),ot.setOptional(F,q,"bindMatrixInverse");let gt=q.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),ot.setValue(F,"boneTexture",gt.boneTexture,Ye))}q.isBatchedMesh&&(ot.setOptional(F,q,"batchingTexture"),ot.setValue(F,"batchingTexture",q._matricesTexture,Ye),ot.setOptional(F,q,"batchingIdTexture"),ot.setValue(F,"batchingIdTexture",q._indirectTexture,Ye),ot.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(F,"batchingColorTexture",q._colorsTexture,Ye));let wn=Z.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&I.update(q,Z,Vt),(li||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,ot.setValue(F,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(kt.envMapIntensity.value=U.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=P4()),li){if(ot.setValue(F,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&f2(kt,Pi),Me&&V.fog===!0&&xe.refreshFogUniforms(kt,Me),xe.refreshMaterialUniforms(kt,V,X,O,_.state.transmissionRenderTarget[E.id]),Le.needsLights&&Le.numLightProbeGrids>0){let gt=S,Ct=0;for(let Un of _.state.lightProbeGridArray)Un.texture!==null&&(gt.textures[Ct]=Un.texture,gt.min[Ct]=Un.boundingBox.min,gt.max[Ct]=Un.boundingBox.max,gt.resolution[Ct]=Un.resolution,gt.intensity[Ct]=Un.intensity,Ct++);for(let Un in gt)gt[Un].length=Ct;kt.probesSH.value=gt.textures,kt.probesMin.value=gt.min,kt.probesMax.value=gt.max,kt.probesResolution.value=gt.resolution,kt.probesIntensity.value=gt.intensity}Is.upload(F,P1(Le),kt,Ye)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Is.upload(F,P1(Le),kt,Ye),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(F,"center",q.center),ot.setValue(F,"modelViewMatrix",q.modelViewMatrix),ot.setValue(F,"normalMatrix",q.normalMatrix),ot.setValue(F,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let gt=V.uniformsGroups;for(let Ct=0,Un=gt.length;Ct<Un;Ct++){let k1=gt[Ct];be.update(k1,Vt),be.bind(k1,Vt)}}return Vt}function f2(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function p2(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,U,Z){let V=ze.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=U,ze.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Z=ze.get(E);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Z=0){J=E,Y=U,N=Z;let V=null,q=!1,Me=!1;if(E){let Se=ze.get(E);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),he.copy(E.viewport),ye.copy(E.scissor),$=E.scissorTest,ge.viewport(he),ge.scissor(ye),ge.setScissorTest($),W=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(Se.__hasExternalTextures)Ye.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(Se.__boundDepthTexture!==We){if(We!==null&&ze.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Fe=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?V=Fe[U][Z]:V=Fe[U],q=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?V=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[Z]:V=Fe,he.copy(E.viewport),ye.copy(E.scissor),$=E.scissorTest}else he.copy(me).multiplyScalar(X).round(),ye.copy(ke).multiplyScalar(X).round(),$=Oe;if(Z!==0&&(V=k),ge.bindFramebuffer(F.FRAMEBUFFER,V)&&ge.drawBuffers(E,V),ge.viewport(he),ge.scissor(ye),ge.setScissorTest($),q){let Se=ze.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,Z)}else if(Me){let Se=U;for(let Ae=0;Ae<E.textures.length;Ae++){let Fe=ze.get(E.textures[Ae]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,Z,Se)}}else if(E!==null&&Z!==0){let Se=ze.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,Z)}W=-1};function L1(E){let U=ze.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=dt.textureFormatReadable(E.format),U.__typeReadable=dt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Z,V,q,Me,Ie,Se=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Fe=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);try{let We=E.textures[Se],st=We.format,Ne=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let it=L1(We);if(it.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&Z>=0&&Z<=E.height-q&&F.readPixels(U,Z,V,q,pe.convert(st),pe.convert(Ne),Me)}finally{ge.bindFramebuffer(F.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,U,Z,V,q,Me,Ie,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ae=Ae[Ie]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(U>=0&&U<=E.width-V&&Z>=0&&Z<=E.height-q){let Fe=ge.getBoundFramebuffer(F.READ_FRAMEBUFFER);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Ae);let We=E.textures[Se],st=We.format,Ne=We.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let it=L1(We);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(U,Z,V,q,pe.convert(st),pe.convert(Ne),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(F.READ_FRAMEBUFFER,Fe);let pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jh(F,pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(wt),F.deleteSync(pt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(E.image.width*V),Me=Math.floor(E.image.height*V),Ie=U!==null?U.x:0,Se=U!==null?U.y:0;Ye.setTexture2D(E,0),ge.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ie,Se,q,Me),ge.unbindTexture()},this.copyTextureToTexture=function(E,U,Z=null,V=null,q=0,Me=0){let Ie,Se,Ae,Fe,We,st,Ne,it,wt,pt=E.isCompressedTexture?E.mipmaps[Me]:E.image;if(Z!==null)Ie=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Fe=Z.min.x,We=Z.min.y,st=Z.isBox3?Z.min.z:0;else{let ot=Math.pow(2,-q);Ie=Math.floor(E.width*ot),Se=Math.floor(E.height*ot),E.isDataArrayTexture?Ae=pt.depth:E.isData3DTexture?Ae=Math.floor(pt.depth*ot):Ae=1,Fe=0,We=0,st=0}V!==null?(Ne=V.x,it=V.y,wt=V.z):(Ne=0,it=0,wt=0);let ft=pe.convert(U.format),Gt=pe.convert(U.type),Le;U.isData3DTexture?(Ye.setTexture3D(U,0),Le=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),Le=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),Le=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Jt=ge.getParameter(F.UNPACK_ROW_LENGTH),ct=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),Ci=ge.getParameter(F.UNPACK_SKIP_PIXELS),Vt=ge.getParameter(F.UNPACK_SKIP_ROWS),ra=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,pt.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),ge.pixelStorei(F.UNPACK_SKIP_ROWS,We),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,st);let li=E.isDataArrayTexture||E.isData3DTexture,Pi=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ot=ze.get(E),kt=ze.get(U),wn=ze.get(ot.__renderTarget),gt=ze.get(kt.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,wn.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Ct=0;Ct<Ae;Ct++)li&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,q,st+Ct),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,Me,wt+Ct)),F.blitFramebuffer(Fe,We,Fe+Ie,We+Se,Ne,it,Ne+Ie,it+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||ze.has(E)){let ot=ze.get(E),kt=ze.get(U);ge.bindFramebuffer(F.READ_FRAMEBUFFER,B),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let wn=0;wn<Ae;wn++)li?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.__webglTexture,q,st+wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ot.__webglTexture,q),Pi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,Me,wt+wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,Me),q!==0?F.blitFramebuffer(Fe,We,Fe+Ie,We+Se,Ne,it,Ne+Ie,it+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Pi?F.copyTexSubImage3D(Le,Me,Ne,it,wt+wn,Fe,We,Ie,Se):F.copyTexSubImage2D(Le,Me,Ne,it,Fe,We,Ie,Se);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Pi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Le,Me,Ne,it,wt,Ie,Se,Ae,ft,Gt,pt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Le,Me,Ne,it,wt,pt.width,pt.height,Ae,ft,pt.data):F.texSubImage3D(Le,Me,Ne,it,wt,Ie,Se,Ae,ft,Gt,pt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,Ne,it,Ie,Se,ft,Gt,pt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,Ne,it,pt.width,pt.height,ft,pt.data):F.texSubImage2D(F.TEXTURE_2D,Me,Ne,it,Ie,Se,ft,Gt,pt);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Jt),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,Ci),ge.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,ra),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Le),ge.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){Y=0,N=0,J=null,ge.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var _n={};g2(_n,{Atmosphere:()=>Zr,ChunkGrid:()=>wi,Colliders:()=>Qr,MeshBuilder:()=>Qt,PRESETS:()=>Os,Pass:()=>gn,Pipeline:()=>Kr,PlanarMirror:()=>$r,QUALITY:()=>u1,Rain:()=>Jr,SKY_GLSL:()=>fl,Stage:()=>jr,bakeLamps:()=>h1,bakePBR:()=>$i,canvasPBR:()=>L4,cap:()=>l1,cellHash:()=>Wr,createSurfaceUniforms:()=>c1,dataTexture:()=>Si,facadePad:()=>W4,grass:()=>r1,hipRoof:()=>D4,inside:()=>Fs,noiseTexture:()=>a1,normalFromHeight:()=>i1,offsetRing:()=>Ji,orientedBox:()=>qr,outward:()=>Us,pairs:()=>k4,patchSurface:()=>ri,paving:()=>Xr,plaster:()=>s1,ribbon:()=>Yr,ringArea:()=>o1,rng:()=>si,rooftile:()=>I4,scatter:()=>Nn,sweep:()=>zu,tileFbm:()=>tn,tileNoise:()=>dl});function si(i=1){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vr=(i,e,t)=>{let n=Math.imul(i,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function dl(i,e,t,n=0){let s=i*t,r=e*t,a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=x=>(x%t+t)%t,d=l*l*(3-2*l),f=c*c*(3-2*c),u=Vr(h(a),h(o),n),m=Vr(h(a+1),h(o),n),y=Vr(h(a),h(o+1),n),g=Vr(h(a+1),h(o+1),n);return(u+(m-u)*d)*(1-f)+(y+(g-y)*d)*f}function tn(i,e,t,n=4,s=0){let r=0,a=.5,o=0;for(let l=0;l<n;l++)r+=a*dl(i,e,t,s+l*17),o+=a,a*=.5,t*=2;return r/o}var Wr=Vr;var Ns=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function Si(i,e,t,{srgb:n=!1,aniso:s=8}={}){let r=new ti(i,e,t,un);return r.wrapS=r.wrapT=fi,r.generateMipmaps=!0,r.minFilter=Dn,r.magFilter=Pt,r.anisotropy=s,n&&(r.colorSpace=Ft),r.needsUpdate=!0,r}function i1(i,e,t,n=4){let s=new Uint8Array(e*t*4);for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(i[r*e+(a+e-1)%e]-i[r*e+(a+1)%e])*n,l=(i[(r+t-1)%t*e+a]-i[(r+1)%t*e+a])*n,c=1/Math.hypot(o,l,1),h=(r*e+a)*4;s[h]=127.5+127.5*o*c,s[h+1]=127.5+127.5*l*c,s[h+2]=127.5+127.5*c,s[h+3]=255}return s}function $i(i,e,{strength:t=4,aniso:n}={}){let s=new Float32Array(i*i),r=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=e((l+.5)/i,(o+.5)/i),h=o*i+l,d=h*4;s[h]=c.h,r[d]=Math.min(255,Math.max(0,c.r*255)),r[d+1]=Math.min(255,Math.max(0,c.g*255)),r[d+2]=Math.min(255,Math.max(0,c.b*255)),r[d+3]=255,a[d]=255,a[d+1]=Math.min(255,Math.max(0,c.rough*255)),a[d+2]=0,a[d+3]=Math.min(255,Math.max(0,c.h*255))}return{map:Si(r,i,i,{srgb:!0,aniso:n}),normalMap:Si(i1(s,i,i,t),i,i,{aniso:n}),roughnessMap:Si(a,i,i,{aniso:n})}}function Xr({size:i=512,nx:e=8,ny:t=16,gap:n=.05,base:s=[.45,.43,.41],vary:r=.12,tintB:a=null,seed:o=1,round:l=.16,strength:c=5}={}){return $i(i,(h,d)=>{let f=Math.floor(d*t),u=h*e+f%2*.5,m=(Math.floor(u)%e+e)%e,y=u-Math.floor(u),g=d*t-f,x=e/t,M=Math.min(y,1-y),w=Math.min(g,1-g)*x,S=Math.min(M,w),T=Wr(m,f,o),_=Wr(m,f,o+9),p=tn(h,d,32,3,o),v=tn(h,d,3,3,o+5),R=Ns(n*.4,n*.4+l,S),A=R*(.72+T*.16)+p*.14,P=(1-r+T*r*2)*(.8+p*.3)*(.86+v*.28),L=.42+.58*Ns(n*.3,n+.03,S),k=a&&_>.7?a:s;return{h:A,r:k[0]*P*L,g:k[1]*P*L,b:k[2]*P*L,rough:.92-R*.22+p*.1}},{strength:c})}function s1({size:i=512,seed:e=3,stain:t=.05}={}){return $i(i,(n,s)=>{let r=tn(n,s,24,4,e),a=tn(n,s,4,4,e+7),o=Ns(.62,.7,a)*t,l=.84+r*.12-o;return{h:r*.4-Ns(.66,.7,a)*.2,r:l,g:l*.99,b:l*.97,rough:.86+r*.1}},{strength:2.4})}function I4({size:i=512,nx:e=10,ny:t=8,base:n=[.52,.34,.26],moss:s=.3,seed:r=5}={}){return $i(i,(a,o)=>{let l=Math.floor(o*t),c=o*t-l,h=Math.floor(a*e),d=a*e-h,f=Wr(h,l,r),u=tn(a,o,24,3,r),m=tn(a,o,3,4,r+3),y=Math.sin(d*Math.PI),g=y*.45+(1-c)*.4+u*.1,x=(.68+f*.4)*(.7+u*.4)*(.55+.45*Ns(0,.22,1-c))*(.6+y*.45),M=Ns(.45,.75,m)*s;return{h:g,r:(n[0]*(1-M)+.2*M)*x,g:(n[1]*(1-M)+.21*M)*x,b:(n[2]*(1-M)+.16*M)*x,rough:.88}},{strength:6})}function r1({size:i=512,seed:e=8}={}){return $i(i,(t,n)=>{let s=tn(t,n,64,3,e),r=tn(t,n,5,4,e+2),a=.55+s*.7;return{h:s,r:(.2+r*.2)*a,g:(.33+r*.1)*a,b:.1*a,rough:.95}},{strength:5})}function a1(i=256,e=21){let t=new Uint8Array(i*i*4);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=s/i,a=n/i,o=(n*i+s)*4;t[o]=tn(r,a,4,5,e)*255,t[o+1]=tn(r,a,12,4,e+1)*255,t[o+2]=dl(r,a,64,e+2)*255,t[o+3]=255}return Si(t,i,i)}function L4(i,e,t,n=5){let s=i.width,r=i.height,a=h=>h.getContext("2d").getImageData(0,0,s,r).data,o=h=>{let d=new Uint8Array(h.length),f=s*4;for(let u=0;u<r;u++)d.set(h.subarray(u*f,u*f+f),(r-1-u)*f);return d},l=o(a(e)),c=new Float32Array(s*r);for(let h=0;h<c.length;h++)c[h]=l[h*4]/255;return{map:Si(o(a(i)),s,r,{srgb:!0}),normalMap:Si(i1(c,s,r,n),s,r),roughnessMap:Si(o(a(t)),s,r)}}var Qt=class{constructor(){this.p=[],this.n=[],this.t=[],this.c=[],this.i=[]}get empty(){return!this.i.length}quad(e,t,n,s,r=[0,0,1,0,1,1,0,1],a=[1,1,1,0],o){let l=this.p.length/3;if(!o){let c=n[0]-e[0],h=n[1]-e[1],d=n[2]-e[2],f=s[0]-t[0],u=s[1]-t[1],m=s[2]-t[2],y=h*m-d*u,g=d*f-c*m,x=c*u-h*f,M=Math.hypot(y,g,x)||1;o=[y/M,g/M,x/M]}this.p.push(...e,...t,...n,...s);for(let c=0;c<4;c++)this.n.push(...o),this.c.push(...a);this.t.push(...r),this.i.push(l,l+1,l+2,l,l+2,l+3)}tri(e,t,n,s=[0,0,1,0,.5,1],r=[1,1,1,0]){let a=this.p.length/3,o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],c=o[1]*l[2]-o[2]*l[1],h=o[2]*l[0]-o[0]*l[2],d=o[0]*l[1]-o[1]*l[0],f=Math.hypot(c,h,d)||1;this.p.push(...e,...t,...n);for(let u=0;u<3;u++)this.n.push(c/f,h/f,d/f),this.c.push(...r);this.t.push(...s),this.i.push(a,a+1,a+2)}add(e,t,n=[1,1,1,0],s=1){let r=this.p.length/3,a=new D,o=new qe().getNormalMatrix(t),l=e.attributes.position,c=e.attributes.normal,h=e.attributes.uv;for(let d=0;d<l.count;d++)a.fromBufferAttribute(l,d).applyMatrix4(t),this.p.push(a.x,a.y,a.z),a.fromBufferAttribute(c,d).applyMatrix3(o).normalize(),this.n.push(a.x,a.y,a.z),this.t.push(h?h.getX(d)*s:0,h?h.getY(d)*s:0),this.c.push(...n);if(e.index)for(let d=0;d<e.index.count;d++)this.i.push(r+e.index.getX(d));else for(let d=0;d<l.count;d++)this.i.push(r+d)}build(){let e=new vt;return e.setAttribute("position",new Xe(this.p,3)),e.setAttribute("normal",new Xe(this.n,3)),e.setAttribute("uv",new Xe(this.t,2)),e.setAttribute("aTint",new Xe(this.c,4)),e.setIndex(this.i),e}},k4=i=>{let e=[];for(let t=0;t<i.length;t+=2)e.push([i[t],i[t+1]]);return e},o1=i=>i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0)/2,Us=(i,e)=>{let t=e[0]-i[0],n=e[1]-i[1],s=Math.hypot(t,n)||1;return[n/s,-t/s,s]},Fs=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n};function Ji(i,e){return i.map((t,n)=>{let s=Us(i[(n+i.length-1)%i.length],t),r=Us(t,i[(n+1)%i.length]),a=Math.max(.35,1+s[0]*r[0]+s[1]*r[1]);return[t[0]+(s[0]+r[0])/a*e,t[1]+(s[1]+r[1])/a*e]})}function zu(i,e,t,n,s=1){let r=t.map(([a])=>a?Ji(e,a):e);for(let a=1;a<t.length;a++){let o=r[a-1],l=r[a],c=t[a-1][1],h=t[a][1],d=Math.hypot(h-c,t[a][0]-t[a-1][0]),f=0;for(let u=0;u<e.length;u++){let m=(u+1)%e.length,y=Us(e[u],e[m])[2];i.quad([o[m][0],c,o[m][1]],[o[u][0],c,o[u][1]],[l[u][0],h,l[u][1]],[l[m][0],h,l[m][1]],[f*s,0,(f+y)*s,0,(f+y)*s,d*s,f*s,d*s],n),f+=y}}}function l1(i,e,t,n,s=1){let r=e.map(a=>new ae(a[0],a[1]));for(let[a,o,l]of Cn.triangulateShape(r,[])){let c=[a,l,o].map(h=>e[h]);i.tri(...c.map(h=>[h[0],t,h[1]]),c.flatMap(h=>[h[0]*s,h[1]*s]),n)}}function qr(i){let e;for(let t=0;t<i.length;t++){let[n,s,r]=Us(i[t],i[(t+1)%i.length]);if(r<1)continue;let a=-s,o=n,l=1e9,c=-1e9,h=1e9,d=-1e9;for(let[u,m]of i){let y=u*a+m*o,g=u*n+m*s;l=Math.min(l,y),c=Math.max(c,y),h=Math.min(h,g),d=Math.max(d,g)}let f=(c-l)*(d-h);(!e||f<e.area)&&(e={area:f,x:(l+c)/2*a+(h+d)/2*n,z:(l+c)/2*o+(h+d)/2*s,dx:a,dz:o,hl:(c-l)/2,hw:(d-h)/2})}return e?(e.hw>e.hl&&([e.dx,e.dz]=[-e.dz,e.dx],[e.hl,e.hw]=[e.hw,e.hl]),e):null}function D4(i,e,t,{pitch:n=.62,eave:s=.6,tint:r=[1,1,1,0],uv:a=.28,maxRise:o=7}={}){let l=Math.abs(o1(e)),c=qr(e);if(c&&l/c.area>.8){let u=c.hl+s,m=c.hw+s,y=Math.min(o,m*n),g=u-m,x=(T,_,p)=>[c.x+c.dx*T-c.dz*_,p,c.z+c.dz*T+c.dx*_],M=t-s*n*.5,w=Math.hypot(m,y)*a,S=(T,_,p,v,R)=>i.quad(T,_,p,v,[0,0,R*a,0,(R+g*2)/2*a,w,(R-g*2)/2*a,w],r);return S(x(u,-m,M).map(Number),x(-u,-m,M),x(-g,0,t+y),x(g,0,t+y),u*2),S(x(-u,m,M),x(u,m,M),x(g,0,t+y),x(-g,0,t+y),u*2),i.tri(x(u,m,M),x(u,-m,M),x(g,0,t+y),[0,0,m*2*a,0,m*a,w],r),i.tri(x(-u,-m,M),x(-u,m,M),x(-g,0,t+y),[0,0,m*2*a,0,m*a,w],r),i.quad(x(-u,-m,M),x(u,-m,M),x(u,m,M),x(-u,m,M),void 0,[r[0]*.35,r[1]*.35,r[2]*.35,0],[0,-1,0]),t+y}let h=Math.min(6,(c?.hw??3)*.8),d;for(;h>.4&&(d=Ji(e,-h),!(d.every(([m,y],g)=>{let x=d[(g+1)%d.length],M=e[g],w=e[(g+1)%e.length];return Fs(e,m,y)&&(x[0]-m)*(w[0]-M[0])+(x[1]-y)*(w[1]-M[1])>0})&&o1(d)>1));h*=.75)d=null;if(!d)return l1(i,e,t,r,a),t;let f=Math.min(o,h*n);return zu(i,e,[[0,t-.06],[s,t-s*n*.5],[-h,t+f]],r,a),l1(i,d,t+f,r,a),t+f}function Yr(i,e,t,n,s){let r=t/2,a=(...l)=>l.flatMap(c=>[c[0],c[2]]),o=[0,1,0];for(let l=1;l<e.length;l++){let c=e[l-1],h=e[l],[d,f,u]=Us(c,h);if(u<.05)continue;let m=[[c[0]-d*r,n,c[1]-f*r],[h[0]-d*r,n,h[1]-f*r],[h[0]+d*r,n,h[1]+f*r],[c[0]+d*r,n,c[1]+f*r]];i.quad(...m,a(...m),s,o)}for(let l of e)for(let c=0,h=10;c<h;c++){let d=c/h*6.2832,f=(c+1)/h*6.2832,u=[[l[0],n,l[1]],[l[0]+Math.cos(f)*r,n,l[1]+Math.sin(f)*r],[l[0]+Math.cos(d)*r,n,l[1]+Math.sin(d)*r]];i.tri(...u,a(...u),s)}}var wi=class{constructor(e=100){this.size=e,this.m=new Map}at(e,t,n){let s=`${Math.floor(e/this.size)},${Math.floor(t/this.size)}`;this.m.has(s)||this.m.set(s,new Map);let r=this.m.get(s);return r.has(n)||r.set(n,new Qt),r.get(n)}meshes(e,t){let n=[];for(let s of this.m.values())for(let[r,a]of s){if(a.empty)continue;let o=new mt(a.build(),e[r]);o.castShadow=o.receiveShadow=!0,o.matrixAutoUpdate=!1,t?.(o,r),n.push(o)}return n}};function Nn(i,e,t,{cell:n=120,far:s=1/0}={}){let r=new Map;for(let c of t){let h=`${Math.floor(c.x/n)},${Math.floor(c.z/n)}`;(r.get(h)??r.set(h,[]).get(h)).push(c)}let a=new Bt,o=new $e,l=[];for(let c of r.values()){let h=new Qn;for(let{geometry:f,material:u,shadow:m=!0}of e){let y=new Fi(f,u,c.length);c.forEach((g,x)=>{a.position.set(g.x,g.y??0,g.z),a.rotation.set(g.rx??0,g.ry??0,g.rz??0);let M=g.s??1;Array.isArray(M)?a.scale.set(...M):a.scale.setScalar(M),a.updateMatrix(),y.setMatrixAt(x,a.matrix),g.color!==void 0&&y.setColorAt(x,o.set(g.color))}),y.castShadow=m,y.receiveShadow=!0,y.computeBoundingSphere(),h.add(y)}let d=c.reduce((f,u)=>[f[0]+u.x/c.length,f[1]+u.z/c.length],[0,0]);h.userData={cx:d[0],cz:d[1],far:s},i.add(h),l.push(h)}return{groups:l,cull(c){for(let h of l)h.visible=Math.hypot(h.userData.cx-c.x,h.userData.cz-c.z)<h.userData.far}}}var N4=new vt().setAttribute("position",new Xe([-1,-1,0,3,-1,0,-1,3,0],3)).setAttribute("uv",new Xe([0,0,2,0,0,2],2)),U4=new Bi,gn=class{constructor(e,t={},n={}){this.u=t,this.m=new Dt({uniforms:t,fragmentShader:e,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),this.q=new mt(N4,this.m),this.q.frustumCulled=!1,this.s=new Ui().add(this.q)}render(e,t){let n=e.autoClear;e.autoClear=!1,e.setRenderTarget(t),e.render(this.s,U4),e.autoClear=n}};var xn=(...i)=>new D(...i),Os={pagi:{sun:[82,34],sunColor:[1,.84,.64],sunPower:4.2,zenith:[.1,.24,.58],horizon:[.62,.73,.86],glow:[.8,.6,.36],cover:.5,cloudLit:[1.25,1.2,1.12],cloudDark:[.5,.57,.68],fog:9e-4,fogFall:.03,wet:0,rain:0,night:0,exposure:1.02,tint:[1.01,1,.98],saturation:1.06,contrast:1.05,stars:0,shafts:.25,env:.85},senja:{sun:[246,11],sunColor:[1,.56,.26],sunPower:5.2,zenith:[.13,.18,.4],horizon:[1.02,.53,.3],glow:[1.9,.78,.24],cover:.52,cloudLit:[1.7,.82,.42],cloudDark:[.3,.24,.34],fog:.0021,fogFall:.035,wet:.55,rain:0,night:.55,exposure:.82,tint:[1.03,1,.97],saturation:1.05,contrast:1.06,stars:0,shafts:.8,env:.8},malam:{sun:[130,48],sunColor:[.5,.64,1],sunPower:.5,zenith:[.009,.015,.042],horizon:[.075,.066,.085],glow:[.02,.025,.04],cover:.4,cloudLit:[.05,.052,.075],cloudDark:[.012,.014,.024],fog:.0026,fogFall:.04,wet:.6,rain:0,night:1,exposure:1.5,tint:[1.01,1,1.01],saturation:1,contrast:1.04,stars:1,shafts:0,env:1.1},hujan:{sun:[235,40],sunColor:[.8,.88,1],sunPower:.45,zenith:[.2,.235,.29],horizon:[.36,.4,.45],glow:[.05,.05,.05],cover:.95,cloudLit:[.44,.48,.54],cloudDark:[.17,.2,.25],fog:.0058,fogFall:.018,wet:1,rain:1,night:.85,exposure:1.05,tint:[.98,1,1.02],saturation:.92,contrast:1.08,stars:0,shafts:0,env:1}},fl=`uniform vec3 uZen,uHor,uGlow,uSunDir;
vec3 skyBase(vec3 d){float h=max(d.y,0.),s=max(dot(d,uSunDir),0.);vec3 c=mix(uHor,uZen,1.-exp(-h*4.2));return c+uGlow*(pow(s,5.)*.32*exp(-h*2.6)+pow(s,48.)*.45);}`,F4=`${fl}uniform sampler2D uNoise;uniform vec3 uLit,uDark;uniform float uCover;varying vec2 vUv;
float f(vec2 p){float s=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){s+=a*texture2D(uNoise,p).r;p=r*p*2.03+.17;a*=.5;}return s/.97;}
void main(){float th=(vUv.x-.5)*6.2831853,ph=(vUv.y-.5)*3.1415927;vec3 d=vec3(cos(ph)*cos(th),sin(ph),cos(ph)*sin(th));vec3 c=skyBase(d);
if(d.y>0.){vec2 p=d.xz/(d.y+.16)*.085;float e=mix(.66,.3,uCover),n=f(p),k=smoothstep(e,e+.2,n);float l=clamp((n-f(p+uSunDir.xz*.028))*4.5+.5,0.,1.);
vec3 cl=mix(uDark,uLit,l*(1.-k*.45));cl+=uGlow*pow(max(dot(d,uSunDir),0.),12.)*(1.-k)*.6;c=mix(c,cl,k*smoothstep(.0,.2,d.y)*.94);}
else c=mix(c,uHor*.22,smoothstep(0.,-.06,d.y));gl_FragColor=vec4(c,1.);}`,Zr=class{constructor(e,t,{noise:n,shadowSize:s=2048,shadowRange:r=95,radius:a=1800}={}){this.r=e,this.scene=t,this.range=r,this.state={},this.u={uZen:{value:xn()},uHor:{value:xn()},uGlow:{value:xn()},uSunDir:{value:xn(0,1,0)},uNoise:{value:n},uLit:{value:xn()},uDark:{value:xn()},uCover:{value:.5}},this.rt=new At(2048,1024,{type:Ut,depthBuffer:!1}),this.rt.texture.mapping=Xi,this.rt.texture.wrapS=fi,this.bake=new gn(F4,this.u),this.pmrem=new Ls(e),this.du={uSky:{value:this.rt.texture},uSunDir:this.u.uSunDir,uDisk:{value:xn()},uStars:{value:0},uTime:{value:0}},this.dome=new mt(new kn(a,32,16),new Dt({uniforms:this.du,side:zt,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform sampler2D uSky;uniform vec3 uSunDir,uDisk;uniform float uStars,uTime;varying vec3 vD;
void main(){vec3 d=normalize(vD);vec2 u=vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5);vec3 c=texture2D(uSky,u).rgb;float s=dot(d,uSunDir);c+=uDisk*smoothstep(.99985,.99995,s);
if(uStars>0.&&d.y>0.){vec3 q=d*170.,i=floor(q);float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);c+=uStars*step(.9965,h)*smoothstep(.5,.0,length(fract(q)-.5))*(.5+.5*sin(uTime*2.+h*900.))*smoothstep(.02,.3,d.y)*.5;}gl_FragColor=vec4(c,1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.dome.matrixAutoUpdate=!1,t.add(this.dome),this.sun=new zi(16777215,1),this.sun.castShadow=!0,t.add(this.sun,this.sun.target);let o=this.sun.shadow;o.mapSize.set(s,s),o.camera.left=o.camera.bottom=-r,o.camera.right=o.camera.top=r,o.camera.near=1,o.camera.far=520,o.bias=-4e-4,o.normalBias=.09,o.radius=2.4,o.autoUpdate=!1,this.last=xn(1e9,0,0)}set(e){this.state=e;let t=this.u,[n,s]=e.sun.map(Br.degToRad);t.uZen.value.set(...e.zenith),t.uHor.value.set(...e.horizon),t.uGlow.value.set(...e.glow),t.uLit.value.set(...e.cloudLit),t.uDark.value.set(...e.cloudDark),t.uCover.value=e.cover,t.uSunDir.value.set(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)),this.sun.color.setRGB(...e.sunColor),this.sun.intensity=e.sunPower,this.du.uDisk.value.set(...e.sunColor).multiplyScalar(e.cover>.9?0:e.sunPower*(e.stars?9:14)),this.du.uStars.value=e.stars,this.bake.render(this.r,this.rt);let r=this.env;this.env=this.pmrem.fromEquirectangular(this.rt.texture),this.scene.environment=this.env.texture,this.scene.environmentIntensity=e.env,r?.dispose(),this.last.x=1e9}setRange(e){if(e===this.range)return;this.range=e;let t=this.sun.shadow.camera;t.left=t.bottom=-e,t.right=t.top=e,t.far=260+Math.max(260,e*1.6),t.updateProjectionMatrix(),this.last.x=1e9}update(e,t){this.du.uTime.value=t;let n=xn();e.getWorldDirection(n),n.y=0,n.normalize().multiplyScalar(this.range*.55);let s=xn(e.position.x+n.x,0,e.position.z+n.z);if(s.distanceTo(this.last)<this.range*.12)return;this.last.copy(s);let r=this.range*2/this.sun.shadow.mapSize.x,a=this.u.uSunDir.value,o=xn(0,1,0).cross(a).normalize(),l=xn().crossVectors(a,o),c=Math.round(s.dot(o)/r)*r,h=Math.round(s.dot(l)/r)*r,d=s.dot(a);this.sun.target.position.set(0,0,0).addScaledVector(o,c).addScaledVector(l,h).addScaledVector(a,d),this.sun.position.copy(this.sun.target.position).addScaledVector(a,Math.max(260,this.range*1.6)),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),this.sun.shadow.needsUpdate=!0}};var $r=class{constructor({y:e=0,scale:t=.5}={}){this.y=e,this.scale=t,this.enabled=!0,this.hide=[],this.cam=new Ot,this.matrix=new Ze,this.rt=new At(4,4,{type:Ut,generateMipmaps:!0,minFilter:Dn})}resize(e,t){this.rt.setSize(Math.max(4,e*this.scale|0),Math.max(4,t*this.scale|0))}render(e,t,n){if(!this.enabled)return;let s=this.cam,r=n.position,a=n.getWorldDirection(new D),o=new D(0,1,0).applyQuaternion(n.quaternion);s.position.set(r.x,2*this.y-r.y,r.z),s.up.set(-o.x,o.y,-o.z),Math.abs(a.y)>.999&&s.up.set(0,0,1),s.lookAt(r.x+a.x,s.position.y-a.y,r.z+a.z),s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),s.updateMatrixWorld(),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let l=this.hide.map(h=>h.visible);this.hide.forEach(h=>{h.visible=!1});let c=e.getRenderTarget();e.setRenderTarget(this.rt),e.clear(),e.render(t,s),e.setRenderTarget(c),this.hide.forEach((h,d)=>{h.visible=l[d]})}};function c1(i,e){return{uNoise:{value:i},uWet:{value:0},uRain:{value:0},uTime:{value:0},uNight:{value:0},uMirror:{value:e?.rt.texture??null},uMirrorM:{value:e?.matrix??new Ze},uMirrorOn:{value:e?1:0},uLamp:{value:null},uLampBox:{value:new ut(0,0,1,1)},uLampColor:{value:new $e(1,.62,.3)},uLampOn:{value:1}}}function h1(i,e,{size:t=1024,half:n=420,radius:s=11}={}){let r=2*n/t,a=Math.ceil(s/r),o=new Float32Array(t*t);for(let[h,d,f=1]of e){let u=(h+n)/r,m=(d+n)/r;for(let y=Math.max(0,m-a|0);y<=Math.min(t-1,m+a);y++)for(let g=Math.max(0,u-a|0);g<=Math.min(t-1,u+a);g++){let x=Math.hypot(g+.5-u,y+.5-m)*r,M=Math.max(0,1-(x/s)**2);o[y*t+g]+=f*M*M/(1+x*x*.09)}}let l=new Uint8Array(t*t*4);for(let h=0;h<o.length;h++)l[h*4]=Math.min(255,o[h]*150),l[h*4+3]=255;let c=new ti(l,t,t);c.minFilter=c.magFilter=Pt,c.needsUpdate=!0,i.uLamp.value=c,i.uLampBox.value.set(-n,-n,2*n,2*n)}function ri(i,e,t="plain"){let n=t==="facade",s=t==="water",r=t==="polished",a=t==="ground"||s||r;return i.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec4 vTint;attribute vec4 aTint;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 sw=vec4(transformed,1.);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vW=(modelMatrix*sw).xyz;${i.userData.noTint?"vTint=vec4(1.,1.,1.,0.);":"vTint=aTint;"}`);let l=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec4 vTint;uniform sampler2D uNoise,uMirror,uLamp;uniform float uWet,uRain,uTime,uNight,uMirrorOn,uLampOn;uniform mat4 uMirrorM;uniform vec4 uLampBox;uniform vec3 uLampColor;
float sPud=0.;vec2 sRip=vec2(0.);
vec2 ripple(vec2 p,float t){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(1.6+float(i)*.9)+float(i)*7.3,c=floor(q);vec3 h=fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(419.2,371.9))))*43758.5);vec2 d=fract(q)-.3-.4*h.xy;float a=fract(t*(.9+h.z*.5)+h.z),l=length(d),w=sin((l-a*.42)*46.)*smoothstep(.09,.0,abs(l-a*.42))*(1.-a);o+=d/max(l,.001)*w;}return o;}`);l=l.replace("#include <map_fragment>",`#include <map_fragment>
vec3 bn=texture2D(uNoise,vW.xz*.011).rgb;
${n?`vec4 mk=texture2D(roughnessMap,vRoughnessMapUv);diffuseColor.rgb*=mix(vec3(1.),vTint.rgb,mk.r);
float st=texture2D(uNoise,vec2((vW.x+vW.z*1.3)*.17,vW.y*.02)).g,lo=texture2D(uNoise,vec2(vW.x+vW.z,vW.y)*.045).r;
diffuseColor.rgb*=1.-.34*smoothstep(.5,.72,st)*(1.-mk.b);diffuseColor.rgb*=mix(vec3(.6,.59,.54),vec3(1.),smoothstep(-.1,1.5,vW.y+(lo-.5)*2.2));diffuseColor.rgb*=.86+lo*.26;`:s?"":"diffuseColor.rgb*=vTint.rgb*(.8+bn.r*.4);"}
${a&&!s&&!r?"float pn=bn.r*.62+texture2D(uNoise,vW.xz*.047).g*.38;sPud=smoothstep(.555,.585,pn+uWet*.1-.05)*smoothstep(.12,.5,uWet);diffuseColor.rgb*=mix(1.,.5,uWet*(.75+.25*sPud));":""}${s?"sPud=1.;":""}`),l=l.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r?"roughnessFactor=.36+roughnessFactor*.25;":a?"roughnessFactor=mix(mix(roughnessFactor,.38+roughnessFactor*.2,uWet),.035,sPud);":"roughnessFactor*=mix(1.,.72,uWet);"}`),a&&(l=l.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
sRip=uRain>0.?ripple(vW.xz,uTime)*uRain*.22:vec2(0.);${s?"sRip+=(texture2D(uNoise,vW.xz*.05+uTime*.006).rg-.5)*.1+(texture2D(uNoise,vW.xz*.13-uTime*.011).gr-.5)*.09;":"sRip+=(texture2D(uNoise,vW.xz*.09+uTime*.01).rg-.5)*.012;"}
normal=normalize(mix(normal,nonPerturbedNormal,sPud*.96)+mat3(viewMatrix)*vec3(sRip.x,0.,sRip.y)*sPud);`)),l=l.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{vec3 wn=inverseTransformDirection(nonPerturbedNormal,viewMatrix);vec2 lu=(vW.xz+wn.xz*1.1-uLampBox.xy)/uLampBox.zw;float lm=uLampOn>0.&&all(greaterThan(lu,vec2(0.)))&&all(lessThan(lu,vec2(1.)))?texture2D(uLamp,lu).r:0.;
totalEmissiveRadiance+=diffuseColor.rgb*uLampColor*lm*uNight*uLampOn*1.9*(wn.y>.5?1.:.85*exp(-pow(max(0.,vW.y-3.)/3.6,2.)));
${n?"vec2 iu=fract(vRoughnessMapUv);float la=fract(vTint.a+dot(floor(vRoughnessMapUv),vec2(.3717,.6131))),on=step(1.-uNight*.62,la);float room=.35+.65*texture2D(uNoise,iu*vec2(.35,.22)+la*9.).r;room*=smoothstep(1.05,.35,iu.y)*.75+.25;totalEmissiveRadiance+=mk.b*on*uNight*mix(vec3(1.,.5,.17),vec3(1.,.7,.38),fract(la*17.))*(.7+fract(la*7.)*.9)*room;":""}}`),a&&(l=l.replace("#include <aomap_fragment>",`#include <aomap_fragment>
if(uMirrorOn>0.){vec4 mp=uMirrorM*vec4(vW.x,0.,vW.z,1.);vec3 vn=inverseTransformDirection(normal,viewMatrix);vec2 mu=mp.xy/mp.w+vn.xz*vec2(.05,.09);float w=${r?".9":"max(sPud,uWet*.62)"},b=mix(${r?"1.8":"3.2"},${s?".6":"0."},sPud),nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
vec3 rf=vec3(0.);for(int i=0;i<4;i++)rf+=texture2D(uMirror,mu+vec2(0.,(float(i)-1.5)*.02*(1.-sPud)),b).rgb*.25;
reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,min(rf,vec3(6.))*(.025+.975*pow(1.-nv,mix(4.2,5.,sPud)))*mix(.55,1.,sPud),w);}`)),o.fragmentShader=l},i.customProgramCacheKey=()=>`swastamita-${t}-${!!i.userData.noTint}`,i}var Jr=class extends mt{constructor(e=9e3){let t=new Hi;t.setAttribute("position",new Xe([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(e*4);for(let r=0;r<n.length;r++)n[r]=Math.random();t.setAttribute("aS",new an(n,4)),t.instanceCount=e;let s={uTime:{value:0},uAmt:{value:0},uCol:{value:new $e(.6,.66,.74)},uCam:{value:new D},uWind:{value:new ae(1.6,.7)}};super(t,new Dt({uniforms:s,transparent:!0,depthWrite:!1,side:Nt,vertexShader:`attribute vec4 aS;uniform float uTime;uniform vec3 uCam;uniform vec2 uWind;varying vec2 vP;varying float vA;
void main(){vec3 B=vec3(34.,20.,34.);float sp=10.5+aS.w*4.;vec3 v=vec3(uWind.x,-sp,uWind.y),p=aS.xyz*B+v*uTime;p=mod(p-uCam,B)-B*.5+uCam;vec3 ax=normalize(v),to=normalize(cameraPosition-p),rt=normalize(cross(ax,to));float dist=distance(p,cameraPosition);
p+=ax*(position.y-.5)*(.42+aS.w*.3)+rt*position.x*(.0035+dist*.00042);vP=position.xy;vA=smoothstep(.6,2.2,dist)*smoothstep(17.,9.,dist)*step(0.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"uniform vec3 uCol;uniform float uAmt;varying vec2 vP;varying float vA;void main(){gl_FragColor=vec4(uCol,uAmt*vA*.34*(1.-abs(vP.x))*smoothstep(0.,.3,vP.y)*smoothstep(1.,.6,vP.y));}"})),this.u=s,this.max=e,this.frustumCulled=!1,this.renderOrder=8}update(e,t,n){this.visible=n>.01,this.u.uTime.value=t,this.u.uAmt.value=n,this.u.uCam.value.copy(e.position)}};var Hu="uniform sampler2D tDepth;uniform mat4 uInvP;vec3 vp(vec2 u){float d=texture2D(tDepth,u).r;vec4 p=uInvP*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",O4=`${Hu}uniform vec2 uTexel;uniform float uProj;varying vec2 vUv;
void main(){float d=texture2D(tDepth,vUv).r;if(d>=1.){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 p=vp(vUv);vec3 r1=vp(vUv+vec2(uTexel.x,0.))-p,r2=p-vp(vUv-vec2(uTexel.x,0.)),u1=vp(vUv+vec2(0.,uTexel.y))-p,u2=p-vp(vUv-vec2(0.,uTexel.y));vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(u1.z)<abs(u2.z)?u1:u2));
float R=1.5,sr=clamp(R*uProj/-p.z,.004,.16),a=ign(gl_FragCoord.xy)*6.2832,o=0.;const int N=12;for(int i=0;i<N;i++){float f=(float(i)+.5)/float(N),t=a+float(i)*2.39996;vec2 q=vUv+vec2(cos(t),sin(t)*uTexel.y/uTexel.x)*sr*f;vec3 v=vp(q)-p;float l=dot(v,v);o+=max(0.,dot(v,n)-.02-(-p.z)*.0012)/(l+.05)*smoothstep(R*R,R*R*.3,l);}
gl_FragColor=vec4(clamp(1.-o*2.1/float(N),0.,1.),-p.z,0.,1.);}`,B4="uniform sampler2D tA;uniform vec2 uTexel;varying vec2 vUv;void main(){vec2 c=texture2D(tA,vUv).rg;float s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 q=texture2D(tA,vUv+(vec2(x,y)+.5)*uTexel).rg;float k=max(0.,1.-abs(q.g-c.g)/(.12+c.g*.03))+.001;s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}",z4="uniform sampler2D t;uniform vec2 uTexel;uniform float uFirst;varying vec2 vUv;void main(){vec3 a=texture2D(t,vUv).rgb*4.,m;for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.);m=texture2D(t,vUv+o*uTexel).rgb;a+=uFirst>0.?min(m,vec3(24.)):m;}a/=8.;if(uFirst>0.){a=min(a,vec3(24.));float l=max(a.r,max(a.g,a.b));a*=smoothstep(.9,2.4,l);}gl_FragColor=vec4(a,1.);}",H4="uniform sampler2D t;uniform vec2 uTexel;varying vec2 vUv;void main(){vec3 a=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i%2==0?-1.:1.);a+=texture2D(t,vUv+o*uTexel).rgb*2.;}a+=texture2D(t,vUv+vec2(2.,0.)*uTexel).rgb+texture2D(t,vUv-vec2(2.,0.)*uTexel).rgb+texture2D(t,vUv+vec2(0.,2.)*uTexel).rgb+texture2D(t,vUv-vec2(0.,2.)*uTexel).rgb;gl_FragColor=vec4(a/12.,1.);}",G4="uniform sampler2D tC,tDepth;uniform vec3 uSunS;varying vec2 vUv;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 d=(uSunS.xy-vUv)*.9/20.,p=vUv+d*ign(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.;for(int i=0;i<20;i++){if(texture2D(tDepth,p).r>=1.)s+=min(texture2D(tC,p).rgb,vec3(3.))*w*smoothstep(.75,.0,distance(p,uSunS.xy));p+=d;w*=.955;}gl_FragColor=vec4(s/20.*uSunS.z,1.);}",V4=`${Hu}${fl}uniform sampler2D tC,tAO,tB,tS;uniform mat4 uCamW;uniform vec3 uCam,uTint;uniform float uAO,uBloom,uShaft,uFog,uFogFall,uExposure,uTone,uSat,uCon,uGrade,uTime;varying vec2 vUv;
vec3 aces(vec3 c){c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
void main(){vec3 c=texture2D(tC,vUv).rgb;float d=texture2D(tDepth,vUv).r;
if(d<1.){vec3 v=vp(vUv);if(uAO>0.){float a=mix(1.,texture2D(tAO,vUv).r,uAO);c*=mix(vec3(a),vec3(1.),smoothstep(.6,2.5,max(c.r,max(c.g,c.b)))*.7);}
if(uFog>0.){vec3 w=(uCamW*vec4(v,0.)).xyz;float L=length(w);w/=L;float k=uFogFall,o=uFog*exp(-k*max(uCam.y,0.))*(abs(w.y)>1e-4?(1.-exp(-min(k*w.y*L,40.)))/(k*w.y):L);c=mix(skyBase(normalize(vec3(w.x,max(w.y,.015),w.z))),c,exp(-max(o,0.)));}}
if(uShaft>0.)c+=texture2D(tS,vUv).rgb*uShaft;if(uBloom>0.)c+=texture2D(tB,vUv).rgb*uBloom;c*=uExposure;
if(uGrade>0.)c*=mix(vec3(1.),uTint,uGrade);c=uTone>.5?aces(c*1.35):clamp(c,0.,1.);
c=mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
if(uGrade>0.){float l=dot(c,vec3(.2126,.7152,.0722));vec3 g=mix(vec3(l),c,uSat);g=mix(g,g*g*(3.-2.*g),(uCon-1.)*3.);vec2 q=vUv-.5;g*=1.-dot(q,q)*.42;c=mix(c,g,uGrade);}
gl_FragColor=vec4(c+(ign(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.014,1.);}`,Kr=class{constructor(e,t){this.r=e,this.atm=t,this.on={ao:!0,fog:!0,bloom:!0,shafts:!0,tonemap:!0,grading:!0},this.amount={ao:1,bloom:.16,fog:1},this.samples=4;let n=a=>({value:a}),s=()=>n(new ae);this.depth=n(null),this.color=n(null),this.invP=n(new Ze),this.ao=new gn(O4,{tDepth:this.depth,uInvP:this.invP,uTexel:s(),uProj:n(1)}),this.blur=new gn(B4,{tA:n(null),uTexel:s()}),this.down=new gn(z4,{t:n(null),uTexel:s(),uFirst:n(0)}),this.up=new gn(H4,{t:n(null),uTexel:s()},{blending:Pr,transparent:!0}),this.shaft=new gn(G4,{tC:this.color,tDepth:this.depth,uSunS:n(new D)});let r=t.u;this.final=new gn(V4,{tDepth:this.depth,tC:this.color,uInvP:this.invP,tAO:n(null),tB:n(null),tS:n(null),uCamW:n(null),uCam:n(null),uTint:n(new D(1,1,1)),uAO:n(1),uBloom:n(.1),uShaft:n(0),uFog:n(0),uFogFall:n(.03),uExposure:n(1),uTone:n(1),uSat:n(1),uCon:n(1),uGrade:n(1),uTime:n(0),uZen:r.uZen,uHor:r.uHor,uGlow:r.uGlow,uSunDir:r.uSunDir})}resize(e,t){this.dispose(),e=Math.max(8,e|0),t=Math.max(8,t|0),this.w=e,this.h=t;let n={type:Ut,depthBuffer:!1},s=(r,a={})=>new At(Math.max(1,e/r|0),Math.max(1,t/r|0),{...n,...a});this.main=new At(e,t,{type:Ut,samples:this.samples,depthTexture:new In(e,t,cn)}),this.aoA=s(2),this.aoB=s(2),this.sh=s(4),this.bl=[2,4,8,16,32,64].map(r=>s(r)),this.color.value=this.main.texture,this.depth.value=this.main.depthTexture,this.final.u.tAO.value=this.aoB.texture,this.final.u.tB.value=this.bl[0].texture,this.final.u.tS.value=this.sh.texture}dispose(){this.main?.depthTexture.dispose();for(let e of[this.main,this.aoA,this.aoB,this.sh,...this.bl??[]])e?.dispose()}render(e,t,n){let s=this.r,r=this.atm.state,a=this.final.u,o=this.on;if(s.setRenderTarget(this.main),s.clear(),s.render(e,t),this.stats={calls:s.info.render.calls,triangles:s.info.render.triangles},this.invP.value.copy(t.projectionMatrixInverse),o.ao&&(this.ao.u.uTexel.value.set(1/this.aoA.width,1/this.aoA.height),this.ao.u.uProj.value=t.projectionMatrix.elements[0]*.5,this.ao.render(s,this.aoA),this.blur.u.tA.value=this.aoA.texture,this.blur.u.uTexel.value.copy(this.ao.u.uTexel.value),this.blur.render(s,this.aoB)),o.bloom){let d=this.main;this.bl.forEach((f,u)=>{this.down.u.t.value=d.texture,this.down.u.uTexel.value.set(1/d.width,1/d.height),this.down.u.uFirst.value=u?0:1,this.down.render(s,f),d=f});for(let f=this.bl.length-1;f>0;f--)this.up.u.t.value=this.bl[f].texture,this.up.u.uTexel.value.set(.5/this.bl[f].width,.5/this.bl[f].height),this.up.render(s,this.bl[f-1])}let l=this.atm.u.uSunDir.value.clone().multiplyScalar(1e3).add(t.position).project(t),c=this.atm.u.uSunDir.value.dot(t.getWorldDirection(new D)),h=o.shafts&&r.shafts>0&&c>.15?Math.min(1,(c-.15)*2.5):0;h&&(this.shaft.u.uSunS.value.set(l.x*.5+.5,l.y*.5+.5,h),this.shaft.render(s,this.sh)),a.uAO.value=o.ao?this.amount.ao:0,a.uBloom.value=o.bloom?this.amount.bloom:0,a.uShaft.value=h?r.shafts*.4:0,a.uFog.value=o.fog?r.fog*this.amount.fog:0,a.uFogFall.value=r.fogFall,a.uExposure.value=r.exposure,a.uTone.value=o.tonemap?1:0,a.uGrade.value=o.grading?1:0,a.uSat.value=r.saturation,a.uCon.value=r.contrast,a.uTint.value.set(...r.tint),a.uTime.value=n,a.uCamW.value=t.matrixWorld,a.uCam.value=t.position,this.final.render(s,null)}};var u1={rendah:{scale:.7,samples:0,shadow:1024,off:["ao","shafts","mirror"],rain:3e3},sedang:{scale:.85,samples:2,shadow:2048,off:["ao"],rain:6e3,mirror:.35},tinggi:{scale:1,samples:4,shadow:2048,off:[],rain:9e3,mirror:.5},ultra:{scale:1.5,samples:4,shadow:4096,off:[],rain:9e3,mirror:.75}},jr=class{constructor(e,{fov:t=62,near:n=.15,far:s=2600,quality:r="tinggi",preset:a="pagi",auto:o=!1}={}){let l=this.renderer=new cl({canvas:e,antialias:!1,powerPreference:"high-performance"});l.toneMapping=mn,l.shadowMap.enabled=!0,l.shadowMap.type=Gi,l.info.autoReset=!0,this.scene=new Ui,this.camera=new Ot(t,1,n,s),this.noise=a1(),this.mirror=new $r,this.uniforms=c1(this.noise,this.mirror),this.atmosphere=new Zr(l,this.scene,{noise:this.noise}),this.pipeline=new Kr(l,this.atmosphere),this.rain=new Jr,this.scene.add(this.rain),this.mirror.hide.push(this.rain),this.time=0,this.dyn=1,this.auto=o,this.views={},this.hooks=[];let c=this.pipeline.on,h=this,d=(f,u)=>({get:f,set:u});this.effects=Object.fromEntries(Object.keys(c).map(f=>[f,d(()=>c[f],u=>{c[f]=u})])),Object.assign(this.effects,{mirror:d(()=>h.mirror.enabled,f=>{h.mirror.enabled=f}),shadows:d(()=>h.atmosphere.sun.castShadow,f=>{h.atmosphere.sun.castShadow=f,h.atmosphere.sun.shadow.needsUpdate=!0}),wet:d(()=>!h.dry,f=>{h.dry=!f,h.applyWeather()}),rain:d(()=>!h.noRain,f=>{h.noRain=!f,h.applyWeather()}),lamps:d(()=>h.uniforms.uLampOn.value>0,f=>{h.uniforms.uLampOn.value=f?1:0})}),this.setQuality(r),this.setPreset(a),window.__swastamita={version:1,ready:!1,renderer:l,scene:this.scene,camera:this.camera,effects:this.effects,views:this.views,presets:Object.keys(Os),setPreset:f=>this.setPreset(f),setQuality:f=>{this.auto=!1,this.setQuality(f)},setView:f=>this.setView(f),get quality(){return h.quality},get preset(){return h.preset},get stats(){return h.pipeline.stats},render:()=>h.render(0)},addEventListener("resize",()=>this.resize())}applyWeather(){let e=this.atmosphere.state,t=this.uniforms;t.uWet.value=this.dry?0:e.wet,t.uRain.value=this.noRain?0:e.rain,t.uNight.value=e.night}setPreset(e){let t=typeof e=="string"?Os[e]:e;if(!t)throw Error(`Preset tidak dikenal: ${e}`);this.preset=typeof e=="string"?e:"khusus",this.atmosphere.set(t),this.applyWeather(),this.onpreset?.(t)}setQuality(e){let t=u1[e];if(!t)throw Error(`Mutu tidak dikenal: ${e}`);this.quality=e,this.q=t;for(let s of["ao","shafts","mirror"])this.effects[s].set(!t.off.includes(s));this.pipeline.samples=t.samples,this.mirror.scale=t.mirror??.35,this.rain.geometry.instanceCount=Math.min(t.rain,this.rain.max);let n=this.atmosphere.sun.shadow;n.mapSize.x!==t.shadow&&(n.mapSize.set(t.shadow,t.shadow),n.map?.dispose(),n.map=null),this.atmosphere.last.x=1e9,this.dyn=1,this.resize(),this.onquality?.(e)}setView(e){let t=this.views[e];if(!t)throw Error(`Sudut tidak dikenal: ${e}`);this.camera.position.set(...t.from),this.camera.lookAt(...t.to),this.camera.updateMatrixWorld(),this.onview?.(e,t)}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,1.5)*Math.min(this.q.scale,this.q.scale>1?this.q.scale/Math.min(devicePixelRatio,1.5):1)*this.dyn;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.pipeline.resize(e*n,t*n),this.mirror.resize(e*n,t*n),this.uniforms.uMirror.value=this.mirror.rt.texture}adapt(e){if(!this.auto||e>.25||(this.acc=(this.acc??0)+e,this.n=(this.n??0)+1,this.acc<1.6))return;let t=this.acc/this.n*1e3;this.acc=this.n=0;let n=Object.keys(u1),s=n.indexOf(this.quality);t>25?(this.dyn>.72?(this.dyn-=.14,this.resize()):s&&this.setQuality(n[s-1]),this.good=-4):t<18&&(this.good=(this.good??0)+1,this.good>3&&this.dyn<1&&(this.dyn=Math.min(1,this.dyn+.14),this.good=0,this.resize()))}render(e){this.time+=e,this.adapt(e),this.camera.updateMatrixWorld(),this.uniforms.uTime.value=this.time;for(let n of this.hooks)n(e,this.time);this.atmosphere.update(this.camera,this.time),this.rain.update(this.camera,this.time,this.uniforms.uRain.value);let t=this.mirror.enabled&&(this.uniforms.uWet.value>.1||!!this.mirror.always?.(this.camera));this.uniforms.uMirrorOn.value=t?1:0,t&&this.mirror.render(this.renderer,this.scene,this.camera),this.pipeline.render(this.scene,this.camera,this.time)}start(e){window.__swastamita.ready=!0;let t=performance.now(),n=s=>{this.raf=requestAnimationFrame(n);let r=Math.min(.1,(s-t)/1e3);t=s,e?.(r),this.render(r)};this.raf=requestAnimationFrame(n)}};function W4(i,e){let t=[0,1,2].map(()=>{let o=document.createElement("canvas");return o.width=i,o.height=e,o}),[n,s,r]=t.map(o=>o.getContext("2d",{willReadFrequently:!0})),a=(o,l,c,h,d,f)=>{if(o.beginPath(),f){let u=Math.min(f,d),m=h/2;o.moveTo(l,c+d),o.lineTo(l,c+u),o.ellipse(l+m,c+u,m,u,0,Math.PI,0),o.lineTo(l+h,c+d)}else o.rect(l,c,h,d);o.closePath()};return{w:i,h:e,C:t,c:n,d:s,m:r,box(o,l,c,h,{color:d,up:f,paint:u=0,rough:m=.8,glass:y=0,arch:g=0}={}){d&&(a(n,o,l,c,h,g),n.fillStyle=d,n.fill()),f!==void 0&&(a(s,o,l,c,h,g),s.fillStyle=`rgb(${f},${f},${f})`,s.fill()),a(r,o,l,c,h,g),r.fillStyle=`rgb(${u*255},${m*255},${y*255})`,r.fill()},shade(o,l,c,h,d,f=0,u=!0){n.save(),a(n,o,l,c,h,f),n.clip();let m=u?n.createLinearGradient(0,l,0,l+h):n.createLinearGradient(o,0,o+c,0);m.addColorStop(0,`rgba(10,8,6,${d})`),m.addColorStop(1,"rgba(10,8,6,0)"),n.fillStyle=m,n.fillRect(o,l,c,h),n.restore()}}}var Qr=class{constructor(){this.m=new Map,this.s=8}add(e){e.forEach((t,n)=>{let s=e[(n+1)%e.length],r=Math.ceil(Math.hypot(s[0]-t[0],s[1]-t[1])/4)+1,a=[t,s],o=new Set;for(let l=0;l<=r;l++){let c=`${Math.floor((t[0]+(s[0]-t[0])*l/r)/this.s)},${Math.floor((t[1]+(s[1]-t[1])*l/r)/this.s)}`;o.has(c)||(o.add(c),(this.m.get(c)??this.m.set(c,[]).get(c)).push(a))}})}push(e,t=.4){for(let n=0;n<3;n++){let s=Math.floor(e.x/this.s),r=Math.floor(e.z/this.s);for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)for(let[l,c]of this.m.get(`${s+a},${r+o}`)??[]){let h=c[0]-l[0],d=c[1]-l[1],f=Math.min(1,Math.max(0,((e.x-l[0])*h+(e.z-l[1])*d)/(h*h+d*d))),u=e.x-l[0]-h*f,m=e.z-l[1]-d*f,y=Math.hypot(u,m);y<t&&y>1e-4&&(e.x+=u/y*(t-y),e.z+=m/y*(t-y))}}}};var ea={attribution:"\xA9 OpenStreetMap contributors, ODbL 1.0",center:[24.4678,39.6112],radius:900,buildings:[{id:65540860,p:[176.74,-436.25,176.89,-394.44,153.61,-394.36,153.45,-436.17],a:974,l:0,h:0,k:"hotel"},{id:65541120,p:[-243.3,-465.65,-243.48,-501.83,-238.72,-510.89,-232.98,-513.95,-227.1,-515.72,-221.12,-514.05,-215.46,-511,-210.59,-502,-210.41,-465.81,-215.49,-457.96,-220.68,-455.2,-227.09,-453.11,-233.19,-454.67,-238.75,-457.85],a:1792,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u064A\u0633\u0627\u0646 \u0627\u0644\u062D\u0627\u0631\u062B\u064A\u0629",e:"Maysan Al-Harithia Hotel",t:"hotel"},{id:65541436,p:[11.55,-514.13,39.87,-514.23,45.41,-508.26,47.07,-443.95,12.01,-442.28],a:2429,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0633\u0648\u0641\u064A\u062A\u064A\u0644 \u0634\u0647\u062F \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Sofitel Shahd Al Madinah Hotel",t:"hotel"},{id:65541708,p:[-95.34,-643.95,-95.44,-615.25,-121.09,-615.32,-121,-644.03],a:736,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u0648\u0646 \u0643\u0648\u062F \u0627\u0644\u0646\u0632\u064A\u0644",e:"ConCode Al-Nazeel Hotel",t:"hotel"},{id:65541965,p:[-144.82,-363.07,-193.36,-363.55,-193.18,-421.08,-144.64,-420.59],a:2792,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0648\u0627\u062C\u0647\u0629 \u0637\u064A\u0628\u0629",e:"Taiba Front Hotel",t:"hotel"},{id:65541983,p:[151.32,-436.38,151.33,-419.12,124.07,-419.1,124.06,-436.36],a:471,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0641\u064A\u0631\u0648\u0632 \u0634\u0637\u0627",e:"Al Fayrouz Shata Hotel",t:"hotel"},{id:65542091,p:[88.48,675.07,87.86,710.4,76.33,716.55,45.25,716.38,38.73,705.26,39.23,693.3,35.38,693.3,35.38,683.01,38.39,683.01,38.39,680.02,42.34,677.21],a:1944,l:0,h:0,k:"mosque",n:"\u0645\u0633\u062C\u062F \u0628\u0644\u0627\u0644 \u0628\u0646 \u0631\u0628\u0627\u062D",e:"Mosque Bilal Ibn Rabah",w:"muslim"},{id:65542405,p:[-55.59,-419.16,-55.61,-431.32,-35.82,-431.34,-35.76,-361.83,-129.34,-361.74,-129.4,-419.1],a:5608,l:0,h:0,k:"yes",t:"hotel"},{id:65542862,p:[-196.37,-514.31,-157.47,-514.23,-157.59,-454.67,-196.5,-454.75],a:2317,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0639\u0642\u064A\u0642 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Al-Aqeeq Al-Madinah Hotel",t:"hotel"},{id:65542886,p:[-420.19,-431.91,-415.77,-427.78,-415.43,-402.8,-449.13,-403.52,-448.49,-431.88],a:945,l:0,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0648\u064A\u0646\u0631 \u0625\u0646 \u0627\u0644\u062E\u064A\u0631",e:"Winner Inn Al-Kheir",t:"hotel"},{id:65542999,p:[-25.16,-442.7,-56.08,-442.57,-56.35,-504.26,-50.38,-510.45,-25.45,-510.55],a:2080,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0647\u064A\u0644\u062A\u0648\u0646",e:"Madinah Hilton Hotel",t:"hotel"},{id:65543016,p:[151.94,-395.62,124.85,-395.53,124.79,-415.12,151.88,-415.21],a:531,l:0,h:0,k:"yes",n:"\u062C\u0648\u0644\u062F\u0646 \u062A\u0648\u0644\u064A\u0628 \u0627\u0644\u0630\u0647\u0628\u064A",e:"Golden Tulip Al Zahbi Hotel",t:"hotel"},{id:65543215,p:[-197.23,-641.4,-196.85,-613.92,-239.12,-613.28,-239.37,-641.15],a:1168,l:0,h:0,k:"hotel"},{id:161519800,p:[-541.85,715.93,-553.81,742.93,-564.14,775.32,-577.19,774.25,-578.27,766.14,-580.99,760.75,-584.79,756.42,-570.12,718.63,-562.51,718.79,-555.99,716.09],a:1377,l:0,h:0,k:"yes"},{id:232440740,p:[26.4,34.05,23.51,34.05,20.78,33.06,18.56,31.22,17.11,28.72,16.62,25.89,17.02,23.33,18.21,21.02,20.05,19.19,22.37,18,24.96,17.6,27.53,18,29.86,19.19,31.7,21.02,32.89,23.33,33.29,25.89,32.79,28.72,31.34,31.22,29.12,33.06],a:213,l:0,h:6,k:"yes",n:"\u0627\u0644\u0642\u0628\u0629 \u0627\u0644\u062E\u0636\u0631\u0627\u0621",e:"Green Dome",m:"dome"},{id:261731120,p:[-458.58,-371.13,-478.35,-370.21,-486.46,-374.69,-491.93,-398.29,-458.53,-397.2],a:803,l:0,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0627\u0639\u0645\u0627\u0631 \u0627\u064A\u0644\u064A\u062A",e:"Emaar Elite Hotel",t:"hotel"},{id:301812038,p:[-449.91,-369.05,-449.25,-398.49,-413.61,-397.86,-413.77,-374.06,-419.87,-368.67],a:1037,l:0,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0625\u064A\u0644\u0627\u0641 \u0637\u064A\u0628\u0629",e:"Elaf Taiba Hotel",t:"hotel"},{id:301812039,p:[-458.45,-432.84,-458.51,-403.68,-491.42,-403.15,-496.34,-427.98,-491.69,-433.31],a:1052,l:0,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0627\u0628\u0631\u0627\u062C \u0637\u0627\u0628\u0629",e:"Taba Towers Hotel",t:"hotel"},{id:301813399,p:[-263.36,-512.59,-259.77,-509.74,-260.14,-483.38,-292.76,-483.02,-292.76,-512.24],a:954,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0622\u062F\u0646 \u0637\u064A\u0628\u0629",e:"Maden Taiba Hotel",t:"hotel"},{id:301813400,p:[-111.41,-479.04,-111.06,-451.25,-147.64,-451.96,-148.35,-480.11],a:1028,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0622\u062F\u0646 \u0627\u0644\u0631\u0648\u0636\u0629",e:"Maden Al-Rawda Hotel",t:"hotel"},{id:301813401,p:[-146.95,-593.49,-142.8,-597.05,-109.71,-597.03,-109.36,-544.67,-142.32,-544.79,-146.18,-547.85],a:1924,l:0,h:0,k:"hotel"},{id:301813402,p:[150.64,-576.79,183.27,-575.36,183.64,-545.8,178.61,-541.17,149.21,-541.17],a:1160,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0648\u0641",e:"Rove Hotel",t:"hotel"},{id:346500326,p:[260.54,168.97,273.52,182.26,272.7,185.33,283.61,185.53,283.82,194.74,286.7,194.95,308.12,217.05,295.36,229.52,292.27,227.06,283.82,226.66,281.14,229.93,278.25,226.46,273.11,226.25,273.32,228.09,258.69,227.68,258.9,221.34,250.66,229.73,246.95,226.25,242.21,226.66,242.42,220.73,238.92,218.06,247.08,210.51,242.01,210.09,240.36,210.5,239.95,196.18,241.59,196.38,241.81,190.86,238.92,187.79,242.01,184.92,241.81,179.6,246.74,180.01,250.45,176.94,250.04,169.57],a:2615,l:0,h:0,k:"yes",n:"\u0645\u063A\u0633\u0644\u0629 \u0627\u0644\u0627\u0645\u0648\u0627\u062A",e:"Laundry of the Dead"},{id:346500332,p:[718.24,-476.42,750.37,-478.27,750.57,-471.92,754.9,-472.33,755.1,-453.92,744.19,-453.92,742.95,-445.74,739.86,-445.74,737.18,-442.87,734.09,-442.66,731.21,-443.69,728.53,-446.56,724.2,-445.94,723.8,-455.56,717.82,-454.95,717.82,-461.69,712.88,-461.69,713.5,-473.56,718.44,-473.56],a:1072,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0627\u0644\u0625\u062C\u0627\u0628\u0629",e:"Masjid Al Ijabah",w:"muslim"},{id:347233388,p:[331.21,276.75,331.63,306.58,278.9,306.99,273.14,302.08,273.54,282.31,278.71,276.58],a:1722,l:7,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0644\u0646\u0627\u0631 \u0637\u064A\u0628\u0629",e:"Gulnar Taiba Hotel",t:"hotel"},{id:347233389,p:[418.3,442.41,424.55,439.62,425.8,433.11,437.66,437.13,441.72,428.45,451.09,432.18,454.83,419.46,460.77,420.7,466.38,417.28,468.25,421.01,472.63,418.84,483.24,437.44,479.19,439.31,481.36,443.34,474.92,446.84,472.35,451.13,468.64,450.12,461.33,453.9,458.96,450.12,450.62,454.83,453.2,458.71,445.36,463.11,445.06,466.95,440.01,465.87,432.7,469.66,423.07,460,419.26,458.93,420.08,453.8,416.55,448.67,420.62,445.97],a:1808,l:15,h:0,k:"yes",n:"\u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0627\u0644\u062D\u062C\u0627\u0632\u064A\u0629",e:"Al-Jazera Al-Hijazia",t:"hotel"},{id:347233390,p:[368.87,412.82,363.86,403.15,432.09,368.26,436.27,376.3,468.15,360,472.16,367.76,481.45,363.01,512.7,423.39,489.38,435.17,485.58,433.55,470.01,403.67,403.79,437.72,419.54,468.11,416.27,472.15,387.2,487.03,352.96,420.96],a:8589,l:5,h:0,k:"yes",n:"\u0645\u062C\u0645\u0639 \u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0644\u0644\u062A\u0633\u0648\u0642",e:"Al Jazeera Complex"},{id:347233391,p:[556.38,366.47,570.34,386.78,537.84,408.81,529.96,407.47,520.07,391.39],a:1078,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0648\u0627\u0646 \u0627\u0644\u0647\u062C\u0631\u0629",e:"Diwan Al-Hijra Hotel",t:"hotel"},{id:352059301,p:[-83.38,411.7,-83.22,456.04,-136.97,456.24,-137.14,411.9],a:2384,l:0,h:0,k:"yes",n:"\u0643\u0631\u0627\u0648\u0646 \u0628\u0644\u0627\u0632\u0627 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Crowne Plaza Madinah",t:"hotel"},{id:352925733,p:[-277.04,-670.31,-277.39,-611.89,-306.62,-612.07,-306.27,-670.49],a:1708,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0623\u0648\u062F\u0633\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"ODST Al-Madinah Hotel",t:"hotel"},{id:352925734,p:[-320.51,-666.55,-319.48,-636.01,-349.25,-635.02,-348.96,-626.19,-374.14,-625.36,-375.26,-658.43,-372.03,-664.84],a:1892,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0633\u062C\u0649 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Saja Al Madinah Hotel",t:"hotel"},{id:352925735,p:[-351.14,-619.91,-350.73,-584.12,-377.08,-583.82,-377.5,-619.61],a:943,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0642\u0635\u0631 \u0627\u0644\u0623\u0646\u062F\u0644\u0633 \u0627\u0644\u0630\u0647\u0628\u064A",e:"Al-Andalus Holden Palace Hotel",t:"hotel"},{id:352925736,p:[-245.2,-641.29,-244.93,-612.62,-272.16,-612.36,-272.44,-641.03],a:781,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0632\u0648\u0627\u0631 \u0627\u0644\u0639\u0627\u0644\u0645\u064A",e:"Zowar International Hotel",t:"hotel"},{id:352925737,p:[-63.78,-672.18,-64.34,-649.75,-129.26,-651.33,-128.7,-673.76],a:1457,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0634\u0630\u0627 \u0631\u064A\u062C\u0646\u0633\u064A \u0628\u0644\u0627\u0632\u0627",e:"Shaza Regency Plaza Hotel",t:"hotel"},{id:362200996,p:[210.61,-443.29,238.09,-440.87,242.31,-435.54,241.5,-423.43,236.78,-419.72,234.84,-401.15,238.9,-395.99,238.41,-385.65,235,-382.25,226.38,-382.91,225.73,-377.41,234.35,-376.45,236.13,-376.77,237.27,-374.83,236.46,-373.37,226.21,-365.3,199.88,-364.98,199.76,-376.14,201.02,-397.44,202.16,-398.24,204.95,-424.55,202.78,-424.48,203.6,-435.69,204.69,-435.81,205.41,-441.68,208.01,-441.68],a:2647,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0628\u064A\u0644\u062A\u0645\u0648\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"The Biltmore Al-Madinah Hotel",t:"hotel"},{id:369055309,p:[-415.82,206.88,-412.68,229.3,-444.3,233.67,-447.44,211.25],a:723,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0627\u0644\u063A\u0645\u0627\u0645\u0629",e:"Masjid Ghamama",w:"muslim"},{id:369055310,p:[-459.75,261.13,-454.19,260.21,-449.33,261.22,-445.52,263.6,-441.65,267.39,-427.72,293.88,-429.52,302.26,-452.98,314.87,-478.53,271.42],a:1612,l:0,h:0,k:"yes",e:"Taiba Madinah Hotel",t:"hotel"},{id:369055311,p:[-529.08,425.66,-490.69,426.83,-485.37,432.11,-485.07,466.74,-535.57,465.85,-535.28,429.77],a:1983,l:0,h:0,k:"hotel"},{id:369055312,p:[-486.02,472.84,-486.26,491.77,-536.9,491.13,-536.67,472.2],a:959,l:0,h:0,k:"hotel"},{id:369055315,p:[-321.89,368.13,-290.88,420.06,-339.6,419.76,-339.31,368.13],a:1710,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u062D\u0631\u0627\u0628 \u0637\u064A\u0628\u0647",e:"Al-Mehrab Tiba Hotel",t:"hotel"},{id:369055316,p:[-158.49,458.03,-159.12,473.47,-185.39,472.41,-184.75,456.97],a:406,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0630\u0648 \u0627\u0644\u0646\u0648\u0631\u064A\u0646",e:"Masjid Zu Al-Nourain",w:"muslim"},{id:369057631,p:[-211.75,414.19,-167.29,413.74,-162.1,418.1,-161.69,447.47,-198.13,446.6,-212.83,428.25],a:1524,l:0,h:0,k:"hotel"},{id:369057632,p:[-279.92,274.94,-280.08,309.69,-297.29,309.69,-303.03,301.67,-303.39,282.26,-301.77,279.41,-298.37,276.21,-293.52,274.96],a:761,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0633\u0628\u0627\u0644 \u0627\u0644\u0645\u0627\u0633\u064A",e:"Sebal Al-Masi Hotel",t:"hotel"},{id:369057633,p:[-216.49,275.52,-216.53,302.94,-266.81,302.89,-266.78,275.47],a:1379,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0648\u0644\u062F\u0646 \u062A\u0648\u0644\u064A\u0628 \u0634\u0627\u0643\u0631\u064A\u0646",e:"Golden Tulip Al-Shakreen Hotel",t:"hotel"},{id:369057634,p:[-156.68,276.13,-156.86,302.4,-208.23,302.05,-208.05,275.78],a:1350,l:0,h:0,k:"hotel"},{id:369057635,p:[-84.36,277.53,-79.16,282.48,-79.6,302.57,-151.39,301.99,-151.53,277.1],a:1787,l:0,h:0,k:"hotel"},{id:369085848,p:[-481.69,170.5,-477.87,181.59,-498.23,188.51,-502.05,177.41],a:252,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0623\u0628\u0648 \u0628\u0643\u0631 \u0627\u0644\u0635\u062F\u064A\u0642",e:"Masjid Abu Bakr as Siddiq",w:"muslim"},{id:369085851,p:[-530.92,166.37,-531.21,207.43,-561.62,207.23,-561.34,166.17],a:1249,l:0,h:0,k:"hotel"},{id:369085853,p:[-531.28,214.18,-531.09,231.57,-561.74,231.88,-561.92,214.49],a:533,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u062A\u0642\u0648\u0649",e:"Taqwa Manazel Hotel",t:"hotel"},{id:369085855,p:[-560.37,241.06,-531.09,241.15,-531.14,256.83,-555.53,256.76,-560.4,251.92],a:447,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0648\u0631\u062F\u0629 \u0627\u0644\u0633\u0639\u0627\u062F\u0629",e:"Wardat Al-Saadah Hotel",t:"hotel"},{id:369085856,p:[-560.49,144.97,-553.92,141.83,-532.04,141.59,-531.79,159.71,-560.73,159.47],a:502,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0648\u0631\u062F\u0629 \u0627\u0644\u0631\u064A\u0627\u0646",e:"Wardat Al-Rayan",t:"hotel"},{id:369085862,p:[-692.57,171.39,-691.92,200.21,-684.91,200.05,-685.55,171.64,-663.68,171.16,-662.76,211.66,-713.09,212.78,-714.01,171.86],a:1849,l:0,h:0,k:"hotel"},{id:369085864,p:[-573.48,-13.41,-530.8,-12.51,-531.46,18.19,-574.15,17.28],a:1311,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u064A\u0627\u0633",e:"Mias Hotel",t:"hotel"},{id:369085866,p:[-482.5,-14.3,-476.42,-8.5,-472.77,9.86,-473.5,14.45,-477.64,16.39,-523.85,17.59,-524.58,-14.3],a:1528,l:0,h:0,k:"yes",n:"\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629",e:"Ministry of Finance"},{id:369085868,p:[-351.07,73.17,-351.55,133.93,-384.27,133.68,-383.79,72.92],a:1988,l:3,h:0,k:"yes",n:"\u0648\u0643\u0627\u0644\u0629 \u0627\u0644\u0631\u0626\u0627\u0633\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0628\u0648\u064A",e:"The General Directorate for the Affairs of Masjid Nabawi"},{id:369085870,p:[-349.18,-41.35,-348.56,17.85,-382.62,18.2,-383.23,-40.99],a:2016,l:0,h:0,k:"yes",n:"\u0645\u062A\u062D\u0641 \u0627\u0644\u0633\u0644\u0627\u0645",e:"As-Salaam Museum",t:"museum"},{id:369461998,p:[64.56,274.5,65.03,324.41,-41.63,325.39,-42.1,275.5],a:5323,l:0,h:0,k:"yes",n:"\u0645\u062D\u0643\u0645\u0629 \u0627\u0644\u0634\u0631\u064A\u0639\u0629",e:"Sharia Court"},{id:369461999,p:[222.1,455.78,221.61,488.4,176.86,493.47,177.35,454.57],a:1599,l:0,h:0,k:"hotel"},{id:369462e3,p:[243.21,455.38,247.64,457.72,250,460.08,250.15,477.53,248.37,480.32,245.13,483.69,229.77,487.07,229.48,455.09],a:580,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0646\u0642\u0627\u0637 \u062B\u0644\u0627\u062B\u0629 \u0627\u0644\u0631\u0636",e:"3 Points Al-Reda Hotel",t:"hotel"},{id:369462001,p:[320.23,402.44,320.26,443.39,290.41,443.4,290.39,402.46],a:1222,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0624\u064A \u0627\u0644\u0645\u0627\u0633\u064A",e:"Rua Al-Masi Hotel",t:"hotel"},{id:369462002,p:[315.08,456.05,315.11,463.29,314.14,466.84,312.06,470.31,304.73,475.34,296.43,478.26,289.86,480.82,289.88,455.83],a:487,l:12,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0645\u064A\u0633\u0627\u0646 \u0627\u0644\u062A\u0642\u0648\u0649",e:"Maysan Al-Taqwa Hotel",t:"hotel"},{id:369464175,p:[-460.8,428.24,-443.81,427.8,-443.81,469.31,-465.82,469.31,-466.56,432.93],a:911,l:0,h:0,k:"hotel"},{id:369464176,p:[-419.92,427.8,-415.79,433.09,-416.22,468.14,-438.08,468.73,-438.68,427.21],a:905,l:0,h:0,k:"hotel"},{id:369464179,p:[-362.65,443.12,-362.17,463.92,-385.5,464.46,-385.99,443.65],a:486,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062D\u064A\u0627\u0629 \u0627\u0644\u0648\u0627\u062D\u0629",e:"Hayah Al-Waha Hotel",t:"hotel"},{id:369464180,p:[-159.23,355.54,-154.85,361.33,-154.84,374.21,-204.97,374.87,-205.16,355.47],a:943,l:0,h:0,k:"yes"},{id:369464181,p:[-159.11,308.97,-159.11,335.42,-208.59,335.42,-208.59,308.97],a:1309,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u0635\u0627\u0641\u064A\u0629",e:"Manazel Al-Safiyah Hotel",t:"hotel"},{id:369464183,p:[-818.09,-15.62,-793.14,-16.03,-793.09,14.7,-839.45,14.59,-851.94,3.24,-826.96,-24.78],a:1633,l:0,h:0,k:"hotel"},{id:369464184,p:[-741.63,-16.64,-741.71,14.83,-784.7,14.72,-784.62,-16.75],a:1353,l:0,h:0,k:"hotel"},{id:369464185,p:[-717.18,-16.79,-717.27,14.84,-735.38,14.8,-735.3,-16.83],a:573,l:0,h:0,k:"yes"},{id:369464186,p:[-668.16,-20.25,-661.72,-14.32,-662.03,9.78,-667.57,15.06,-711.14,15.19,-711.48,-20.38],a:1718,l:0,h:0,k:"hotel"},{id:369464187,p:[-763.35,-74.97,-762.45,-55.41,-786.63,-55.19,-786.41,-49.41,-762.45,-48.96,-762.23,-30.51,-797.37,-29.83,-804.98,-32.07,-810.8,-36.51,-814.61,-44.29,-816.18,-49.85,-815.72,-59.41,-813.26,-68.53,-809.01,-74.09],a:2086,l:0,h:0,k:"hotel"},{id:369464188,p:[-733.29,-73.87,-727.7,-67.41,-728.82,-34.73,-733.52,-29.61,-755.68,-30.07,-755.45,-74.97],a:1186,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0645\u062C\u0627\u062F \u0627\u0644\u063A\u0631\u0627\u0621",e:"Amjad Al Ghrarra Hotel",t:"hotel"},{id:388392243,p:[-629.84,217.95,-579.58,218.38,-579.58,253.15,-584.03,257.73,-602.48,257.3,-602.76,228.68,-610.4,228.68,-610.98,237.42,-630.13,236.98],a:1350,l:0,h:0,k:"hotel"},{id:388392244,p:[-628.41,172.58,-578.41,173.62,-579.22,212.13,-629.21,211.09],a:1926,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0648\u0647\u0631\u0629 \u0627\u0644\u0631\u0634\u064A\u062F",e:"Jawhrat Al Rasheed Hotel",t:"hotel"},{id:388392246,p:[-715.9,240.72,-693.36,240.66,-693.06,262.41,-715.91,262.65],a:496,l:0,h:0,k:"hotel"},{id:388392247,p:[-716.33,267.74,-693.26,267.79,-692.63,305.57,-713.62,306.28,-715.91,304.5],a:883,l:0,h:0,k:"hotel"},{id:388392248,p:[-685.42,268.23,-663.9,268.48,-663.86,301.92,-667.63,305.65,-672.41,305.83,-672.74,304.44,-678.41,304.5,-678.92,305.43,-684.73,305.63],a:776,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0644\u0624\u0644\u0624\u0629 \u0627\u0644\u0636\u064A\u0627\u0641\u0629",e:"Luluat Al-Deyafah Hotel",t:"hotel"},{id:388392249,p:[-685.8,123.45,-669.35,123.45,-663.3,127.23,-663.14,162.5,-685.99,162.67],a:876,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0631\u0627\u0646\u062F \u0627\u0644\u0635\u0627\u0641\u064A",e:"Grand Al-Safi Hotel",t:"hotel"},{id:388392250,p:[-691.52,144.53,-714.07,144.66,-714.21,128.46,-710.13,123.61,-691.65,123.61],a:464,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0648\u0627\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0647",e:"Diwan Al-Madina Hotel",t:"hotel"},{id:388392251,p:[-754.11,124.29,-734.12,124.03,-729.1,128,-729.1,159.75,-733.99,164.37,-754.37,164.5],a:992,l:0,h:0,k:"yes"},{id:388392252,p:[-783.62,142.79,-781.17,142.79,-781.3,135.87,-792.64,135.87,-792.25,143.05,-790.58,143.05,-790.97,163.02,-808.63,163.15,-814.82,157.76,-814.69,133.18,-804.89,125.38,-761.44,125.11,-761.83,162.63,-784.01,162.9],a:1728,l:12,h:0,k:"hotel"},{id:388392253,p:[-870.59,118.3,-858.64,99.92,-834.36,117.8,-838.81,124.11,-839.05,131.15,-870.42,132.91],a:785,l:12,h:0,k:"hotel",n:"As'saafa Golden Hotel",t:"hotel"},{id:413986843,p:[139.24,-565.58,113.68,-565.58,112.74,-590.96,139.71,-590.02],a:654,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0624\u0649 \u0627\u0644\u0639\u0627\u0644\u0645\u064A",e:"Rua International Hotel",t:"hotel"},{id:413986844,p:[107.64,-565.13,80.58,-566.17,80.86,-591.12,107.84,-590.3],a:677,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0623\u0631\u0643\u0627\u0646 \u0627\u0644\u0630\u0647\u0628\u064A",e:"Arkan Golden Hotel",t:"hotel"},{id:413986845,p:[138.33,-541.2,79,-543.04,80.24,-563.49,139.56,-562.27],a:1233,l:0,h:0,k:"hotel"},{id:413986846,p:[178.24,-614.66,145.49,-615.48,145.07,-647.6,177.42,-641.05],a:950,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u064A\u0627\u0646 \u0627\u0644\u0639\u0627\u0644\u0645\u064A",e:"Kayan International Hotel",t:"hotel"},{id:413986847,p:[144.31,-615.64,111.97,-615.43,112.39,-654.71,143.28,-646.94],a:1115,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0627\u0631 \u0627\u0644\u0646\u0639\u064A\u0645",e:"Dar Al-Naeem Hotel",t:"hotel"},{id:413986848,p:[102.28,-615.05,73.03,-616.27,71.59,-661.7,102.07,-656.78],a:1299,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0633\u062A\u0648\u0646\u064A\u0633\u062A \u0637\u064A\u0628\u0629",e:"Astoneast Taibah Hotel",t:"hotel"},{id:413986849,p:[255.98,-585.96,198.25,-586.67,199.43,-612.05,208.9,-619.57,257.87,-607.35],a:1604,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0625\u0639\u0645\u0627\u0631 \u0631\u0648\u064A\u0627\u0644",e:"Emaar Royal Hotel",t:"hotel"},{id:413986850,p:[231.17,-543.79,207.04,-543.79,201.59,-549.89,203.02,-575.51,231.64,-576.69],a:927,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u0646\u0649 \u0643\u0631\u064A\u0645 \u0644\u064A\u062F\u0631",e:"Leader al-Muna Kareem Hotel",t:"hotel"},{id:434980118,p:[-790.81,312.19,-760.11,312.42,-757.72,337.08,-753.07,336.97,-753.65,312.22,-731.27,312.1,-729.86,313.52,-728.29,352.51,-734.54,358.18,-769.06,358.71,-775.59,354.94,-792.06,313.62],a:2346,l:0,h:0,k:"hotel"},{id:444217620,p:[4.26,41.53,2.66,41.72,1.09,41.39,-.35,40.54,-1.42,39.24,-2,37.69,-2.01,36.02,-1.46,34.43,-.42,33.14,.94,32.28,2.5,31.9,4.1,32.05,5.58,32.69,6.77,33.76,7.55,35.15,7.83,36.73,7.6,38.3,6.86,39.73,5.7,40.85],a:75,l:2,h:0,k:"roof",n:"\u0627\u0644\u0642\u0628\u0629 \u0627\u0644\u0628\u064A\u0636\u0627\u0621",e:"White Dome"},{id:444235531,p:[-474.59,83.68,-474.86,95.42,-505.7,95.01,-505.43,83.81],a:354,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0639\u0644\u064A \u0628\u0646 \u0623\u0628\u064A \u0637\u0627\u0644\u0628",e:"Masjid Ali ibn Abi Talib",w:"muslim"},{id:444251728,p:[-249.9,56.54,-250.2,71.58,-264.51,71.7,-264.51,56.36],a:220,l:0,h:0,k:"yes",n:"211"},{id:444251729,p:[-249.52,97.45,-249.81,112.5,-264.13,112.61,-264.13,97.29],a:220,l:0,h:0,k:"yes",n:"209"},{id:444251730,p:[-150.47,96.82,-150.57,112.01,-165.02,111.93,-164.94,96.74],a:220,l:0,h:0,k:"yes",n:"207"},{id:444251731,p:[-50.09,96.89,-50.19,112.08,-64.64,112,-64.55,96.81],a:220,l:0,h:0,k:"yes",n:"205"},{id:444251732,p:[150.54,98.29,150.44,113.49,135.99,113.4,136.08,98.22],a:220,l:0,h:0,k:"yes",n:"201"},{id:457214777,p:[-477.57,363.56,-452.5,362.3,-450.52,392.98,-463.97,396.39],a:630,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0639\u0645\u0631 \u0628\u0646 \u0627\u0644\u062E\u0637\u0627\u0628",e:"Masjid Omar Ibn Al-Khattab",w:"muslim"},{id:460606570,p:[238.4,-578.71,254.45,-577.5,254.21,-553.82,237.19,-553.57],a:404,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0627\u0644\u0625\u0645\u0627\u0645 \u0627\u0644\u0628\u062E\u0627\u0631\u064A",e:"Masjid Imam Al Bukhari",w:"muslim"},{id:461699097,p:[154.46,-228.78,187.64,-228.94,187.69,-220.12,194.61,-220.15,194.63,-215.37,201.1,-215.4,201.15,-204.27,198.68,-204.26,198.93,-157.38,202.01,-157.4,202.05,-149.01,191.39,-148.95,191.48,-131.5,203.13,-131.56,203.25,-105.44,191.7,-105.38,191.79,-85.37,205.87,-85.43,205.92,-72.99,202.36,-72.98,202.52,-32.9,205.19,-32.91,205.22,-25.47,193.79,-25.42,193.87,-1.32,184.82,-1.29,184.81,-4.06,146.98,-3.96,146.99,3.41,112.11,3.49,112.09,-4.98,34.96,-4.8,34.97,.23,40.35,.22,40.46,51.55,-54.39,51.76,-54.52,-6.63,-111.12,-6.51,-111.09,4.92,-149.56,5.01,-149.58,-5.22,-199.56,-5.1,-199.57,-10.8,-211.14,-10.77,-211.2,-29.86,-207.45,-29.87,-207.6,-69.55,-211.53,-69.54,-211.62,-89.26,-199.39,-89.32,-199.47,-105.67,-211.22,-105.61,-211.37,-135.71,-200.55,-135.77,-200.61,-147.94,-210.24,-147.89,-210.37,-168.73,-206.36,-168.76,-206.59,-203.08,-209.32,-203.06,-209.44,-219.66,-196.48,-219.76,-196.54,-227.11,-160.92,-227.37,-160.96,-231.94,-165.05,-231.91,-165.1,-237.59,-148.66,-237.71,-148.64,-234.86,-107.61,-235.17,-107.64,-238.36,-91.04,-238.47,-91.01,-234.22,-95.85,-234.19,-95.79,-225.12,-39.66,-225.47,-39.68,-228.76,-35.16,-228.78,-35.21,-238.03,-25.13,-238.09,-25.11,-234.85,14.39,-235.03,14.38,-239.15,22.07,-239.18,22.12,-228.24,86.67,-228.5,86.63,-238.68,96.51,-238.72,96.52,-236.54,140.08,-236.73,140.07,-238.87,154.42,-238.94],a:98099,l:0,h:13,k:"yes",n:"\u0627\u0644\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0628\u0648\u064A",e:"Prophet's Mosque",w:"muslim"},{id:486835591,p:[369.55,-134.89,353.26,-135.37,351.15,-184.06,351.34,-357.05,419.97,-358.84,461.99,-359.32,464.29,-261.64,517.83,-258.39,521.55,-201.71,484.96,-133.56],a:31034,l:0,h:0,k:"yes",n:"\u0627\u0644\u062A\u0648\u0633\u0639\u0629 \u0627\u0644\u0634\u0631\u0642\u064A\u0629 \u0644\u0644\u0645\u0633\u062C\u062F \u0627\u0644\u0646\u0628\u0648\u064A \u0627\u0644\u0634\u0631\u064A\u0641",e:"Eastern Expansion Of The Prophet's Mosque",w:"muslim"},{id:503769154,p:[540.11,342.88,550.68,360.08,514.99,383.49,503.93,364.35],a:896,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0631\u0627\u062C \u0637\u064A\u0628\u0629",e:"Mirage Taiba Hotel",t:"hotel"},{id:503771700,p:[-485.84,-620.79,-485.66,-590.59,-523.83,-590.35,-524.01,-620.56],a:1153,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u0627\u0644\u0639\u0627\u0644\u0645\u064A",e:"Al-Mokhtara International Hotel",t:"hotel"},{id:506272259,p:[-201.35,-23.19,-194.14,-23.19,-194.14,-16.55,-201.35,-16.55],a:48,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272260,p:[185.87,-21.15,192.54,-21.15,192.54,-15.02,185.87,-15.02],a:41,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272261,p:[-200.05,-216.41,-193.68,-216.59,-193.5,-210.63,-199.87,-210.44],a:38,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272262,p:[-53.47,-126.35,-47.5,-126.35,-47.5,-120.94,-53.47,-120.94],a:32,l:0,h:70,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272263,p:[35.61,-126.64,42.07,-126.55,41.98,-120.31,35.52,-120.41],a:40,l:0,h:70,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",m:"tower"},{id:506272264,p:[192.37,-217.62,192.51,-211.97,186.09,-211.97,186.09,-217.59],a:36,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272265,p:[25.1,-227.35,30.58,-227.24,30.8,-221.9,25.32,-222.01],a:29,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272266,p:[-39.36,-228.3,-33.99,-228.38,-33.91,-222.96,-39.28,-223.04],a:29,l:0,h:104,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",e:"Minaret",m:"tower"},{id:506272267,p:[32.91,39.29,37.38,39.18,37.49,43.73,33.02,43.84],a:20,l:0,h:70,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",m:"tower"},{id:506272268,p:[-47.13,40.34,-42.35,40.34,-42.35,44.86,-47.13,44.86],a:22,l:0,h:70,k:"yes",n:"\u0645\u0626\u0630\u0646\u0629",m:"tower"},{id:506274623,p:[28.46,424.95,50.69,424.95,50.77,460.12,84.04,460.57,84.04,480.16,28.82,479.09],a:1850,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u062C\u062F\u064A\u062F",e:"New Madinah Hotel",t:"hotel"},{id:522122508,p:[-45.28,389.86,-46.71,382.11,-45.7,374.36,-40.95,365.51,-43.79,360.05,-44.26,355.99,-40.67,349.9,-36.2,347.97,-31.26,348.88,-25.41,353.5,-16.97,350.99,-8.23,349.93,-8.22,357.3,-12.43,369.67,-17.69,374.67,-13.38,379.8,-6.45,378.54,-1.82,379.16,-2.06,347.97,118.78,347.3,126.5,352.93,113.67,390.7,-.79,390.13,-1.34,383.89,-3.98,383.08,-4.35,385.84,-5.62,389.12,-9.72,391.15,-13.75,390.88,-17.05,387.77,-18.16,384.21,-16.64,381.1,-20.83,377.89,-27.23,383.14,-34.51,386.6],a:6458,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0632\u0645\u0632\u0645 \u0628\u0648\u0644\u0645\u0627\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"ZamZam Pullman Madinah",t:"hotel"},{id:522127205,p:[52.05,417.01,104.33,416.37,109.74,421.65,94.06,459.64,52.35,458.85],a:2144,l:0,h:0,k:"yes",n:"Centre Point"},{id:527049338,p:[35.95,14.61,36.07,36.75,25.09,36.86,13.96,36.69,13.93,14.65],a:489,l:0,h:0,k:"yes"},{id:620119818,p:[-249.69,-38.54,-249.46,-26.13,-262.38,-26.19,-262.66,-38.59],a:161,l:0,h:0,k:"yes",n:"213"},{id:620119819,p:[-247.38,-131.05,-261.9,-131.05,-261.9,-143.5,-247.2,-143.21],a:180,l:0,h:0,k:"yes",n:"215"},{id:620119820,p:[-264.29,-242.57,-250.32,-242.63,-250.24,-227.52,-264.21,-227.44],a:211,l:0,h:0,k:"yes",n:"217"},{id:620119821,p:[-249.92,-327.33,-264.2,-327.13,-264.4,-341.23,-250.13,-341.43],a:201,l:0,h:0,k:"yes",n:"222"},{id:620119822,p:[-158.31,-341.02,-144.39,-341.24,-144.17,-327.97,-158.08,-327.74],a:185,l:0,h:0,k:"yes",n:"224"},{id:620119823,p:[-33.7,-289.27,-33.7,-273.62,-48.13,-273.63,-48.13,-289.27],a:226,l:0,h:0,k:"yes",n:"225"},{id:620119824,p:[27.94,-289.1,42.84,-289.24,42.98,-274.74,28.09,-274.59],a:216,l:0,h:0,k:"yes",n:"227"},{id:620120953,p:[141.23,-289.31,157.56,-289.31,157.62,-274.89,141.23,-274.89],a:236,l:0,h:0,k:"yes",n:"229"},{id:620120954,p:[238.37,-289.01,253.49,-289.37,253.84,-274.4,238.74,-274.05],a:226,l:0,h:0,k:"yes",n:"231"},{id:620120955,p:[235.83,-166.12,250.92,-166.19,250.99,-152.68,235.9,-152.6],a:204,l:0,h:0,k:"yes",n:"233"},{id:620120956,p:[238.92,-88.41,251.45,-88.41,251.45,-77.36,238.92,-77.36],a:138,l:0,h:0,k:"yes",n:"235"},{id:620120957,p:[294.2,-288.36,308.44,-288.49,308.58,-274.33,294.34,-274.19],a:202,l:0,h:0,k:"yes",n:"232"},{id:620120958,p:[297.71,-166.64,310.33,-166.72,310.44,-154.46,297.86,-154.42],a:154,l:0,h:0,k:"yes",n:"234"},{id:620120959,p:[310.82,-88.92,310.68,-75.89,297.85,-76.02,297.98,-89.06],a:167,l:0,h:0,k:"yes",n:"236"},{id:625518412,p:[-227.5,199.17,-227.52,212.88,-214.76,212.9,-214.74,199.85,-151.12,199.95,-151.14,213.24,-138.61,213.26,-138.59,200.51,-80.25,200.59,-80.27,215.16,-47,215.19,-46.99,201.08,11.25,201.15,11.23,215.76,26.41,215.79,26.44,201.99,88.12,202.05,88.1,216.46,103.51,216.47,103.52,203.39,180.78,203.48,180.74,242.13,102.6,242.04,102.62,227.3,88.15,227.29,88.13,241.57,27.13,241.5,27.15,227.55,12.19,227.53,12.17,242.03,-45.38,241.93,-45.36,227.39,-80.93,227.32,-80.95,241.44,-136.18,241.34,-136.16,227.2,-152.62,227.18,-152.65,241.25,-214,241.15,-213.97,227.19,-228.26,227.16,-228.28,241.27,-309.33,241.13,-309.26,199.02],a:17271,l:0,h:0,k:"yes"},{id:625628203,p:[-692.93,72.42,-693.79,103.24,-735.15,102.66,-735.44,71.28],a:1304,l:0,h:0,k:"hotel"},{id:625628205,p:[-686.38,73.31,-664.08,73.12,-663.66,97.43,-668.54,103.13,-686.14,102.75],a:654,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0628\u0633\u0641\u0648\u0631",e:"Bosphorus Hotel",t:"hotel"},{id:625628207,p:[-624.55,-14.33,-602.33,-13.93,-602.44,-2.2,-610.19,-2.63,-610.19,6.36,-602.44,6.79,-602.6,17.37,-629.19,17.71,-629.44,-9.19],a:770,l:0,h:0,k:"hospital",n:"\u0645\u0633\u062A\u0634\u0641\u064A \u0627\u0644\u0633\u0644\u0627\u0645 \u0627\u0644\u0648\u0642\u0641\u064A",e:"Assalam Hospital"},{id:625628209,p:[-608.35,75.3,-608.35,102.61,-628.06,102.61,-632.19,98.02,-631.71,75.55],a:633,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u064A\u0627\u0646 \u0627\u0644\u0645\u0627\u0633\u064A",e:"Kayan Al-Masi Hotel",t:"hotel"},{id:625628211,p:[-597.1,74.06,-549.82,74.08,-548.85,101.87,-596.84,102.09],a:1330,l:0,h:0,k:"hotel"},{id:625628213,p:[-548.69,74.38,-528.26,73.89,-527.77,80.9,-531.66,88.28,-538.96,93.71,-548.21,93.95],a:349,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u0635\u0627\u062F\u0642",e:"Manazel Al-Sadiq Hotel",t:"hotel"},{id:625632624,p:[-364.75,205.17,-367.01,205.17,-367.19,200.49,-368.67,200.4,-368.94,195.73,-370.59,195.64,-371.12,186.11,-380.45,185.76,-380.45,181.09,-357.07,181,-356.5,209.65,-364.78,209.65],a:395,l:0,h:0,k:"yes"},{id:625632625,p:[-379.58,196.77,-372.33,194.51,-366.06,211.14,-373.56,213.92],a:140,l:0,h:0,k:"yes"},{id:625632886,p:[-383.96,327.39,-361.82,327.16,-361.54,378.27,-387.71,378.35,-387.93,347.69],a:1296,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0625\u064A\u0644\u0627\u0641 \u0627\u0644\u062A\u0642\u0648\u0649",e:"Elaf Al-Taqwa Hotel",t:"hotel"},{id:625633004,p:[-266.32,309.4,-217.14,309.68,-217.14,335.22,-266.32,334.66],a:1249,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062D\u06CC\u0627\u0629 \u0628\u0644\u0627\u0632\u0627",e:"Hayah Plaza Hotel",t:"hotel"},{id:625633561,p:[-469.45,-631.17,-470.11,-652.48,-464.17,-660.34,-416.65,-665.26,-411.04,-659.03,-411.71,-630.85],a:1820,l:0,h:0,k:"hotel",e:"Ramada Al Hamra Hotel"},{id:625635709,p:[-467.14,-578.13,-435.98,-578.32,-435.73,-537.55,-466.89,-537.36],a:1270,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0631\u0629 \u0627\u0644\u0625\u064A\u0645\u0627\u0646",e:"Durrat Al-Eiman Hotel",t:"hotel"},{id:625635955,p:[-322.29,-575.69,-318.97,-571.7,-318.73,-551.25,-322.04,-547.72,-353.79,-547.38,-354.1,-575.35],a:969,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0623\u0646\u0635\u0631 \u0628\u0644\u0627\u062A\u064A\u0646\u0648\u0645",e:"Al-Ansar Platinum Hotel",t:"hotel"},{id:625636527,p:[-509.04,-455.18,-516.44,-487.81,-487.6,-489.01,-485.79,-457.17,-497.02,-453.59],a:877,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0627\u0631 \u0627\u0644\u0627\u064A\u0645\u0627\u0646",e:"Deyar Al-Eiman Hotel",t:"hotel"},{id:625636528,p:[-517.05,-490.4,-521.65,-515.47,-507.23,-519.65,-491.8,-517.66,-489.4,-492.59,-501.82,-490.2],a:794,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062A\u0631\u064A\u0628\u0644 \u0648\u0646",e:"Triple One Hotel",t:"hotel"},{id:625636529,p:[-430.26,-524.22,-419.23,-519.24,-415.03,-514.26,-411.83,-508.89,-410.62,-502.12,-410.62,-490.59,-468.92,-491.58,-468.92,-524.02],a:1806,l:0,h:0,k:"hotel"},{id:625636758,p:[-292.76,-483.02,-260.14,-483.38,-259.44,-459.75,-262.51,-455.76,-267.48,-451.52,-275.05,-448.47,-291.14,-448.7],a:1053,l:0,h:0,k:"hotel",n:"\u062F\u064A\u0627\u0631 \u0639\u062C\u0648\u0629 \u062A\u0627\u0628\u064A\u0633\u062A\u0631\u0649 \u0643\u0648\u0644\u064A\u0643\u0634\u0646 \u0645\u0646 \u0647\u064A\u0644\u062A\u0648\u0646",e:"Diyar Ajwa, Tapestry Collection by Hilton",t:"hotel"},{id:625637639,p:[-824.47,-122.11,-831.08,-67.7,-866.38,-72.62,-860.12,-126.05],a:1941,l:0,h:0,k:"hotel"},{id:625637640,p:[-783.49,-291.58,-800.39,-239.78,-835.03,-250.61,-818.41,-302.75],a:1992,l:0,h:0,k:"hotel"},{id:625637641,p:[-731.42,-344.68,-727.79,-340.09,-728.78,-316.81,-733.73,-313.21,-763.76,-314.84,-763.1,-345.33],a:1076,l:0,h:0,k:"yes"},{id:625637643,p:[-755.84,-249.94,-728.78,-249.29,-729.77,-207.99,-756.5,-208.64],a:1111,l:0,h:0,k:"hotel"},{id:625637644,p:[-756.5,-148.98,-728.78,-148.66,-729.77,-102.77,-736.37,-99.17,-751.06,-99,-757.17,-102.77],a:1347,l:0,h:0,k:"hotel"},{id:625637646,p:[-709.84,-31.45,-715.42,-35.88,-715.42,-52.54,-665.41,-53.65,-664.85,-36.72,-670.44,-31.45],a:1063,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0648\u0636\u0629 \u0627\u0644\u0639\u0642\u064A\u0642",e:"Rawda Al Aqiq Hotel",t:"hotel"},{id:625638862,p:[-256.17,374.46,-268.06,360.04,-269.04,353.48,-217.24,354.8,-217.24,375.12],a:962,l:0,h:0,k:"hotel"},{id:625638863,p:[265.4,370.48,264.62,331.38,273.98,324.41,285.67,324.8,291.52,330.6,291.52,371.64],a:1185,l:0,h:0,k:"hotel"},{id:625638864,p:[299.9,370.86,299.31,331.38,303.21,325.96,323.47,325.18,326.98,332.54,326.59,371.64],a:1221,l:0,h:0,k:"hotel"},{id:625727556,p:[-103.25,308.52,-103.08,334.77,-150.22,334.59,-149.91,309],a:1216,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0646\u0633\u0643 \u0627\u0644\u0647\u062C\u0631\u0629",e:"Nusk Al-Hijra Hotel",t:"hotel"},{id:625727558,p:[-100.42,308.87,-80.23,308.39,-80.37,334.35,-100.21,334.05],a:512,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0624\u0649 \u0627\u0644\u0623\u0646\u062F\u0644\u0633",e:"Rua Al-Andalus Hotel",t:"hotel"},{id:625727560,p:[-219.51,378.82,-219.21,399.72,-236.94,399.72,-245.77,392.04,-245.63,378.47],a:522,l:0,h:0,k:"hotel"},{id:625727562,p:[-204.19,380.21,-155.22,380.2,-155.33,392.68,-160.08,398.08,-203.84,398.41],a:865,l:0,h:0,k:"hotel"},{id:625727564,p:[-815.75,207.58,-818.47,186.01,-812.01,179.95,-764.86,180.95,-764.86,207.24],a:1400,l:0,h:0,k:"hotel"},{id:625727566,p:[-757.05,180.28,-729.24,181.3,-728.22,212.98,-725.85,220.05,-726.53,227.79,-729.57,234.54,-733.98,238.24,-742.81,238.92,-752.3,238.92,-756.04,235.55,-759.43,229.14,-759.26,221.23,-756.37,214.66],a:1671,l:0,h:0,k:"yes"},{id:625727568,p:[-830.06,216.78,-824.97,241.72,-828.36,247.11,-853.63,251.8,-857.94,247.14,-861.36,220.25],a:1e3,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0648\u0627\u0646 \u0631\u0648\u0632",e:"Diwan Rose Hotel",t:"hotel"},{id:625727570,p:[-847.6,301.73,-852.95,277.14,-847.62,268.93,-828.59,266.12,-821.13,271.85,-816.38,294.43],a:957,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0628\u0633\u0641\u0648\u0631 \u0662",e:"Bosphorus Hotel 2",t:"hotel"},{id:625729019,p:[-443.76,392.63,-443.48,348.39,-419.35,333.55,-414.18,343.25,-416.19,392.63],a:1483,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u0646\u0627\u062E\u0629 \u0631\u0648\u062A\u0627\u0646\u0627 (\u0628\u0631\u062C \u0661)",e:"Al-Manakha Rotana Hotel (Tower 1)",t:"hotel"},{id:625729021,p:[-525.93,391.76,-529.67,383.2,-495.76,362.66,-479.39,392.63],a:874,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u0646\u0627\u062E\u0629 \u0631\u0648\u062A\u0627\u0646\u0627 (\u0628\u0631\u062C \u0662)",e:"Al-Manakha Rotana Hotel (Tower 2)",t:"hotel"},{id:625729023,p:[-597.78,346.34,-581.03,336.73,-566.2,358.06,-528.47,337.52,-522.12,339.29,-515.31,349.57,-517.35,357.22,-551.85,378.69,-561.22,377.37,-578.74,366.01],a:1762,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0631\u0627\u0646\u062F \u0627\u0644\u0634\u0647\u0628\u0627\u0621",e:"Grand Al-Shahba Hotel",t:"hotel"},{id:625747546,p:[-716.32,-305.46,-714.8,-341.23,-711.01,-343.48,-693.95,-343.48,-689.79,-340.46,-690.16,-304.7],a:971,l:0,h:0,k:"hotel"},{id:625747547,p:[-716.45,-257.14,-715.98,-293.82,-665,-293.17,-665.48,-256.49],a:1870,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0648\u0642\u0641 \u0627\u0644\u0635\u0627\u0641\u064A",e:"Waqf Al Safi Hotel",t:"hotel"},{id:625747548,p:[-715.18,-207.18,-715.56,-245.96,-691.68,-245.59,-691.31,-206.81],a:926,l:0,h:0,k:"hotel"},{id:625747549,p:[-716.32,-159.74,-716.7,-197.02,-693.57,-197.4,-692.06,-159.74],a:888,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0646\u0627\u0632\u0644 \u0627\u0644\u0632\u0647\u0631\u0627\u0621",e:"Manazel Al-Zahra Hotel",t:"hotel"},{id:625747550,p:[-685.43,-246.05,-665.04,-246.32,-663.96,-206.91,-685.16,-206.63],a:820,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0631\u0627\u0626\u0643 \u0637\u064A\u0628\u0629",e:"Araek Taibah Hotel",t:"hotel"},{id:625747551,p:[-683.46,-196.97,-664.9,-197.5,-664.28,-176.04,-682.84,-175.51],a:399,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u0631\u0645 \u0637\u064A\u0628\u0629 \u0627\u0644\u0645\u0627\u0633\u064A",e:"Karam Taibah Al-Masi Hotel",t:"hotel"},{id:625747552,p:[-689.17,-100.88,-688.41,-59.08,-715.32,-58.33,-715.93,-100.23],a:1124,l:0,h:0,k:"hotel"},{id:625747553,p:[-689.36,-127.64,-688.6,-106.53,-714.8,-106.26,-714.28,-127.97],a:547,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0633\u0648\u064A\u0633 \u0625\u0646\u062A\u0631\u0646\u0627\u0634\u0648\u0646\u0627\u0644 \u0637\u0627\u0628\u0647 \u0627\u0644\u0633\u0644\u0627\u0645",e:"Swiss International Taba Al-Salam Hotel",t:"hotel"},{id:625747554,p:[-686.7,-127.6,-663.62,-127.27,-663.34,-106.11,-686.04,-106.16],a:487,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u062F\u0627\u0631 \u0631\u0648\u0627\u0641\u062F \u062A\u0648\u0644\u064A\u0628 \u0625\u0646",e:"Tulip Inn Al Dar Rawafed Hotel",t:"hotel"},{id:625747555,p:[-667.05,-343.16,-662.98,-338.85,-662.43,-304.02,-684.17,-304.56,-683.63,-342.9],a:812,l:0,h:0,k:"hotel"},{id:626031187,p:[-780.93,381.39,-770.01,399.19,-798.23,416.59,-811,395.3],a:755,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0631\u0624\u064A\u0627 \u0627\u0644\u0623\u0646\u062F\u0644\u0633",e:"Roya Al-Andalus Hotel",t:"hotel"},{id:626031188,p:[-802.51,351.25,-792.4,373.35,-792.15,374.94,-793.71,375.76,-813.19,383.44,-815.64,384.28,-817.92,384.02,-820.13,382.21,-829.27,361.96],a:745,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0631\u062C\u0648\u0627\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Al-Madinah Ergwan Hotel",t:"hotel"},{id:626031189,p:[-595,424.95,-595.07,447.38,-616.63,447.32,-616.56,424.87],a:484,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0637\u064A\u0641 \u0627\u0644\u0646\u0628\u0631\u0627\u0633",e:"Taif Al-Nebrass Hotel",t:"hotel"},{id:626031190,p:[-585.07,462.61,-584.19,425.64,-563.81,424.76,-555.24,430.63,-554.95,462.9],a:1087,l:0,h:0,k:"hotel"},{id:626031191,p:[-730.95,486.63,-743.65,478.41,-749.26,465.51,-738.93,452.02,-723.86,454.06,-712.94,460.52],a:745,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u064A\u0631\u0627 \u0645\u0627\u0631",e:"Miramar Hotel",t:"hotel"},{id:626032209,p:[372.45,275.17,372.8,303.58,341.75,302.89,341.75,275.17],a:866,l:0,h:0,k:"yes"},{id:626032210,p:[435.56,274.49,435.91,304.98,379.06,304.64,379.76,274.49],a:1708,l:0,h:0,k:"hotel"},{id:626032211,p:[440.23,305.61,441.46,273.7,463.92,275.22,483.72,282.01,468.44,311.94,455.57,307.69],a:1192,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629 \u0628\u0644\u0627\u0632\u0627",e:"Al-Mokhtara Plaza Hotel",t:"hotel"},{id:626032212,p:[486.07,283.7,512.08,305.11,484.88,327.11,470.76,314.12],a:891,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0623\u0646\u062F\u0644\u0633 \u0627\u0644\u0645\u0627\u0633\u064A",e:"Al Andalus Al Masi Hotel",t:"hotel"},{id:626032213,p:[339.18,348.14,338.92,330.74,343.68,326.52,360.18,325.28,360.93,348.38],a:469,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0627\u0631 \u0637\u064A\u0628\u0629",e:"Diyar Taiba Hotel",t:"hotel"},{id:626032214,p:[383.94,362.55,383.19,341.68,405.2,341.43,405.45,354.1],a:367,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0627\u0631 \u0627\u0644\u062D\u0628\u064A\u0628",e:"Diyar Al Habib Hotel",t:"hotel"},{id:626032215,p:[424.21,325.28,427.96,328.26,427.7,343.16,411.71,351.11,411.45,325.78],a:347,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0631\u0629 \u0637\u0627\u0628\u0629",e:"Durrat Taba Hotel",t:"hotel"},{id:626043612,p:[-169.64,-15.19,-169.64,-7.35,-191.51,-7.35,-191.51,-15.49],a:175,l:0,h:0,k:"yes",n:"\u0627\u0644\u0645\u0635\u0639\u062F",e:"Escalator"},{id:627169574,p:[-515.14,317.9,-484.18,300.15,-473.98,315,-495.18,327.01,-489.42,336.19,-500.27,342.42],a:782,l:0,h:0,k:"yes"},{id:627170339,p:[-526.05,332.05,-562.05,351.62,-574.37,333.07,-536.77,312.29],a:937,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u0631\u0645 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Karam Al-Madinah Hotel",t:"hotel"},{id:627266976,p:[-478.22,287.8,-481.49,289.83,-479.93,299.44,-487.79,301.07,-490.97,299.25,-502.21,304.54,-500.32,307.52,-513.31,313.8,-522.7,297.89,-484.6,275.58],a:800,l:0,h:0,k:"yes"},{id:629631732,p:[106.52,-386.91,107.32,-364.71,25.43,-365.47,25.19,-386.55],a:1766,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0627\u0631 \u0627\u0644\u062A\u0642\u0648\u0649",e:"Dar Al-Taqwa Hotel",t:"hotel"},{id:629867962,p:[-779.19,421.35,-785.22,412.51,-759.95,394.53,-753.91,403.66],a:335,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:629932254,p:[551.53,351.12,559.17,345.24,576.85,366.96,568.9,373.34],a:279,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:630032836,p:[-663.86,-148.95,-663.86,-129.44,-714.73,-130.14,-714.25,-149.18],a:976,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062D\u064A\u0627\u0629 \u0627\u0644\u0630\u0647\u0628\u064A",e:"Haya Golden Hotel",t:"hotel"},{id:660252764,p:[230.38,236.54,318.17,236.91,318.36,243.04,225.32,242.3,225.52,183.02,230.63,183.08],a:825,l:0,h:0,k:"roof"},{id:660254565,p:[445.78,237.16,466.42,238.83,491.14,245.5,514.16,258.96,527.39,269.58,602.75,334.19,597.7,340.4,549.71,297.71,526.42,276.49,503.38,259.33,481.55,249.56,454.18,244.07,348.34,244.32,348.09,236.92],a:1982,l:0,h:0,k:"roof"},{id:660263613,p:[251.72,-729.46,270.69,-739.68,276.95,-735.17,270.98,-729.98,271.32,-726.92,269.76,-723.38,265.48,-720.4,261.68,-720.06,260.38,-708.64],a:312,l:0,h:0,k:"yes",n:"\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0643\u0631\u064A\u0645\u0629",e:"Al Madina Karim",t:"hotel"},{id:660268744,p:[87.41,673.39,41.83,674.94,41.24,671.25,36.37,668.16,34.81,659.84,35.79,652.68,42.61,650.16,42.21,645.32,55.66,633.9,87.61,635.45],a:1846,l:0,h:0,k:"yes",n:"Shopping Center - New Bilal Market"},{id:665682410,p:[106.84,-402.05,92.33,-410.25,81.15,-421.12,80.7,-432.89,96.34,-433.33,107.07,-421.12],a:531,l:0,h:0,k:"commercial"},{id:667018933,p:[-50.58,324.86,-49.17,323.84,-47.05,323.92,-45.33,325.48,-45.25,327.58,-46.43,329.06,-49.01,329.22,-50.74,327.35],a:24,l:0,h:0,k:"yes"},{id:667744279,p:[-283.43,854.58,-283.6,852.57,-280.23,852.06,-278.04,850.23,-275.17,849.55,-274,850.89,-271.8,849.72,-268.6,849.55,-266.58,853.41,-262.87,852.24,-260.34,860.1,-261.18,861.11,-260.17,864.13,-265.57,866.47,-268.43,867.98,-273.82,867.98,-273.49,869.65,-278.55,871.49,-281.58,871.33,-287.82,858.27],a:414,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0627\u0631 \u0627\u0644\u0646\u0648\u0631",e:"Diyar Al Nour Hotel",t:"hotel"},{id:667746219,p:[178.84,-13.15,178.9,-5.48,156.97,-5.35,156.92,-13.02],a:168,l:0,h:0,k:"yes",n:"Escalator"},{id:667947878,p:[243.74,795.45,284.42,788.04,288.32,806.22,280.87,807.09,281.22,809.74,276.07,810.45,274.47,807.62,273.94,800.57,262.4,803.03,265.06,810.45,249.07,813.09,247.65,805.51,245.7,805.69],a:679,l:0,h:0,k:"yes",n:"Durrat Mufaddal Hotel",t:"hotel"},{id:667948489,p:[-62.23,801.87,-38.96,798.34,-28.84,854.64,-54.06,859.93,-57.97,833.99,-37,830.46,-38.43,823.93,-59.03,826.93],a:1291,l:0,h:0,k:"yes",n:"Abaj Al Hakim",t:"hotel"},{id:667948736,p:[-27.51,910.67,-29.99,903.79,-27.86,893.2,-13.65,886.5,-5.84,906.61],a:380,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0633\u0645\u0627",t:"hotel"},{id:670076606,p:[250.53,308,252.61,308,252.61,311.11,250.23,311.11],a:7,l:0,h:0,k:"yes"},{id:670088233,p:[16.95,-352.47,22.46,-352.47,22.46,-327.68,16.95,-327.68],a:137,l:0,h:0,k:"yes",n:"Madina Made Gift Shop"},{id:670564624,p:[-25.79,186.86,-25.94,190.85,-37.84,190.55,-37.7,186.71],a:47,l:0,h:0,k:"yes",n:"Luggage Lockers 1"},{id:670567948,p:[-50.42,166.9,-50.32,180.25,-65.17,180.36,-65.27,167.01],a:198,l:0,h:0,k:"yes",n:"206"},{id:670567951,p:[-56.24,163.03,-54.61,160.81,-51.79,160.96,-50.45,163.17,-52.23,165.1,-55.06,165.1],a:18,l:0,h:0,k:"yes",n:"Visitors Service"},{id:670567953,p:[-61.64,160.66,-58.67,160.66,-57.62,163.03,-59.56,164.95,-61.94,164.95,-62.98,162.88],a:17,l:0,h:0,k:"yes",n:"Gift for Men"},{id:670571865,p:[-330.86,-287.26,-314.69,-287.4,-314.58,-274.46,-330.76,-274.33],a:209,l:0,h:0,k:"yes",n:"219"},{id:670572867,p:[-163.59,167.47,-147.83,167.3,-147.68,181.28,-163.43,181.46],a:220,l:0,h:0,k:"yes",n:"208"},{id:670572869,p:[-154.32,163.89,-153.05,162.04,-150.96,162.04,-149.56,163.89,-150.26,165.63,-153.28,165.63],a:13,l:0,h:0,k:"yes"},{id:670572871,p:[-200.58,186.04,-200.48,189.3,-211.86,189.1,-211.96,186.04],a:36,l:0,h:0,k:"yes",n:"Luggage Lockers 2"},{id:670573919,p:[-263.93,166.6,-249.21,166.56,-249.16,181.57,-263.88,181.63],a:221,l:0,h:0,k:"yes",n:"210"},{id:670573920,p:[-263.59,164.4,-264.63,162.65,-264.47,161.14,-263.2,159.94,-261.35,159.87,-259.91,161.54,-259.99,163.21,-261.6,164.79],a:18,l:0,h:0,k:"yes"},{id:670573921,p:[-256.71,162.81,-255.6,162.25,-254.47,162.33,-254,163.44,-254.16,164.55,-255.52,165.43,-256.87,164.31],a:7,l:0,h:0,k:"yes"},{id:670587132,p:[152.47,190.73,152.32,186.29,162.89,186.59,163.04,190.73],a:45,l:0,h:0,k:"yes",n:"Luggage Lockers 6"},{id:670593607,p:[133.97,165.37,135.71,163.06,138.84,163.42,140.12,165.84,138.14,168.14,135.82,168.14],a:22,l:0,h:0,k:"yes"},{id:670593609,p:[146.04,166.18,147.2,164.8,148.94,164.91,149.76,166.29,148.82,167.33,146.97,167.56],a:7,l:0,h:0,k:"yes"},{id:670658803,p:[-333.53,58.82,-318.51,58.89,-318.58,72.34,-333.61,72.26],a:202,l:0,h:0,k:"yes",n:"212"},{id:670658804,p:[-331.72,-41.2,-315.79,-40.98,-316,-26.76,-331.92,-26.98],a:226,l:0,h:0,k:"yes",n:"214"},{id:670658805,p:[-313.4,-142.7,-313.34,-126.28,-331.06,-126.23,-331.12,-142.65],a:291,l:0,h:0,k:"yes",n:"216"},{id:670658806,p:[-329.98,-240.91,-314.96,-240.74,-315.11,-226.8,-330.14,-226.97],a:209,l:0,h:0,k:"yes",n:"218"},{id:670700709,p:[-228.22,-345.89,-228.1,-349.33,-216.76,-349.41,-216.78,-345.89],a:40,l:0,h:0,k:"yes",n:"Luggage Lockers"},{id:670700984,p:[-120.47,-349.67,-109.51,-349.76,-109.51,-346.51,-120.37,-346.4],a:36,l:0,h:0,k:"yes",n:"Luggage Lockers"},{id:670701451,p:[166.59,-349.54,177.54,-349.68,177.61,-346.38,166.67,-346.31],a:36,l:0,h:0,k:"yes",n:"Luggage Lockers"},{id:670817235,p:[37.5,99.58,50.96,99.41,51.02,113.95,37.79,113.97],a:193,l:0,h:0,k:"yes"},{id:670817334,p:[37.13,167.84,52.17,167.84,52.34,181.14,37.3,180.65],a:196,l:0,h:0,k:"yes",n:"204"},{id:670818643,p:[137.65,169.07,151.95,168.98,151.95,181.51,137.74,181.51],a:178,l:0,h:0,k:"yes",n:"202"},{id:670819965,p:[-157.37,-286.8,-142.92,-286.83,-142.89,-273.18,-157.35,-273.15],a:197,l:0,h:0,k:"yes",n:"223"},{id:670821333,p:[-250.69,-287.25,-250.75,-272.83,-264.92,-272.9,-264.86,-287.32],a:204,l:0,h:0,k:"yes",n:"221"},{id:670821533,p:[-48.91,-341.14,-33.27,-341.14,-33.27,-325.56,-48.91,-325.56],a:244,l:0,h:0,k:"yes",n:"226"},{id:670821534,p:[45,-340.76,45.12,-325.74,29.28,-325.61,29.16,-340.64],a:238,l:0,h:0,k:"yes",n:"228"},{id:670821799,p:[141.96,-339.69,158.88,-339.93,159.13,-323.36,142.21,-323.11],a:281,l:0,h:0,k:"yes",n:"230"},{id:675472699,p:[638.36,628.78,650.23,662.35,640.38,662.14,640.18,660.15,633.34,659.55,633.54,629.18],a:345,l:0,h:0,k:"yes",n:"\u0627\u0644\u0633\u062F\u0631\u0629 \u0627\u0644\u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u0630\u0647\u0628\u064A",e:"Sidra Alia Golden Hotel",t:"hotel"},{id:677170977,p:[-144.72,-394.7,-129.37,-394.81,-129.37,-386.86,-144.75,-386.86],a:121,l:0,h:0,k:"yes",m:"bridge"},{id:678916532,p:[-251,863.7,-245.03,877.41,-274.68,889.25,-280.33,876.79],a:458,l:0,h:0,k:"yes",n:"\u0645\u0633\u062C\u062F \u0627\u0644\u0622\u063A\u0627",e:"Al Agha Mosque",w:"muslim"},{id:692135036,p:[-358.63,753.6,-339.93,748.11,-327.53,784.89,-347.18,790.38],a:771,l:0,h:0,k:"yes",n:"Elaf Quba Hotel",t:"hotel"},{id:737404747,p:[-509.81,-939.35,-471.33,-940.26,-466.72,-843.98,-517.8,-839.09,-511.34,-734.86,-543.96,-732.42,-547.65,-778.57,-552.88,-777.96,-559.04,-865.69,-551.35,-866,-551.65,-872.1,-506.41,-873.94],a:9333,l:0,h:0,k:"commercial",e:"Souq Al Daudi"},{id:746434498,p:[-192.09,-118.48,-192.18,-108.88,-206.86,-108.76,-207.09,-118.48],a:143,l:0,h:0,k:"yes",n:"Escalator"},{id:746434499,p:[198.17,-115.88,198.3,-106.96,184.24,-106.76,184.11,-115.68],a:125,l:0,h:0,k:"yes",n:"Escalator"},{id:775419642,p:[-469.8,-250.33,-444.27,-250.6,-444.17,-241.12,-469.7,-240.85],a:242,l:0,h:0,k:"yes"},{id:775419643,p:[-443.63,-250.11,-420.33,-250,-420.38,-240.72,-443.68,-240.83],a:216,l:0,h:0,k:"yes"},{id:775419644,p:[-435.49,-224.18,-426.37,-223.82,-426.25,-214.77,-435.49,-214.89],a:84,l:0,h:0,k:"yes"},{id:775419645,p:[-502.43,-212.29,-493.19,-214.05,-490.61,-202.31,-499.98,-200.15],a:116,l:0,h:0,k:"yes"},{id:775627101,p:[84.2,-749.88,97.91,-747.38,94.77,-730.45,93.47,-730.69,92.89,-727.56,83.9,-729.21,84.5,-732.5,81.1,-733.12],a:268,l:0,h:0,k:"yes",n:"\u0645\u0631\u0643\u0632 \u0635\u062D\u064A \u0628\u0627\u0628 \u0627\u0644\u0645\u062C\u064A\u062F\u064A",e:"Bab Al Majeedi Healthcare Centre"},{id:791137667,p:[-508.11,244.86,-500.07,238.66,-495.45,234.76,-491.22,228.67,-487.1,218.09,-463.42,226.68,-465.02,229.97,-484.57,222.56,-487.87,230.99,-491.79,237.03,-496.72,241.26,-502.98,245.79,-493.79,261.98,-496.9,263.97],a:291,l:0,h:0,k:"commercial"},{id:791138094,p:[-499.85,218.79,-497.65,220.45,-493.52,221.87,-490.94,222.38,-492.75,224.69,-494.29,227.12,-495.46,230.84,-498.16,229.3,-500.1,228.52,-503.84,228.02,-501.9,225.06,-500.48,221.87],a:74,l:0,h:0,k:"roof"},{id:835591961,p:[92.56,714.16,98.31,713.67,98.8,719.86,93.18,720.47],a:36,l:0,h:0,k:"yes",n:"Al Madina for Dates"},{id:884849172,p:[-448.36,-133.79,-443.74,-135.03,-440.55,-118.09,-444.99,-117.2],a:79,l:0,h:0,k:"yes"},{id:905922776,p:[-48.49,885.55,-52.95,860.58,-28.49,856.31,-36.09,883.9],a:480,l:0,h:0,k:"yes"},{id:907681810,p:[243.5,140.33,263.4,144.57,260.85,156.37,240.95,152.12],a:246,l:0,h:0,k:"roof"},{id:907681811,p:[276.74,147.79,305.63,194.42,300.53,197.54,286.8,175.37,282.63,177.92,267.47,153.46],a:468,l:0,h:0,k:"roof"},{id:910917833,p:[62.97,-759.36,83.73,-756.26,80.12,-733.23,59.84,-735.88,63.2,-758.15],a:482,l:0,h:0,k:"yes",n:"\u0627\u0644\u062F\u0641\u0627\u0639 \u0627\u0644\u0645\u062F\u0646\u064A",e:"Civil Defence"},{id:938598453,p:[5.03,875.03,6.76,868.48,24.01,856.02,28.56,857.12,40.01,870.04,14.29,892.49],a:682,l:0,h:0,k:"yes"},{id:999182310,p:[265.73,455.21,289.1,455.52,289.1,480.68,282.1,483.54,273.14,485.39,265.62,480.07],a:652,l:12,h:0,k:"hotel",n:"\u0641\u0646\u062F\u0642 \u0646\u0642\u0627\u0637 \u062B\u0644\u0627\u062B\u0629 \u0627\u0644\u0623\u0645\u064A\u0646",e:"3 Points Al-Amein Hotel",t:"hotel"},{id:1148978475,p:[232.83,-725.36,244.79,-721.3,236.91,-697.28,224.41,-701.6],a:326,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:1148978476,p:[200.6,-639.07,209.76,-630.53,192.85,-612.67,183.7,-621.23],a:308,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:1148980315,p:[-246.46,-772.04,-239.19,-762.26,-259.15,-747.62,-266.41,-757.38],a:301,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:1148980316,p:[-272.05,-680.83,-260.89,-680.81,-260.95,-654.56,-272.11,-654.58],a:293,l:0,h:0,k:"yes",n:"Pedestrian Tunnel"},{id:1150241657,p:[-544.23,532.01,-494.77,536.6,-495.85,561.7,-557.28,555.5,-555.37,539.56,-545.16,540.66],a:1422,l:0,h:0,k:"yes",n:"Al-Ghamamah Center"},{id:1160541664,p:[285.19,611.88,317.73,611.33,318.03,629.36,285.51,629.9],a:587,l:0,h:0,k:"yes",n:"City Home Palace",t:"hotel"},{id:1232039029,p:[-741.61,74.39,-741.37,100.24,-819.45,98.55,-826.39,101.57,-832.83,108.46,-854.48,93.96,-846.09,82.29,-837.65,75.87,-825.29,72.45],a:2835,l:0,h:0,k:"construction",n:"\u0641\u0646\u062F\u0642 \u0643\u0645\u0628\u0646\u0633\u0643\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Kempinski Al-Madinah Hotel",t:"hotel"},{id:1239518793,p:[688.81,588.21,692.2,605.41,675.16,608.72,671.79,591.55,679.04,590.14,678.05,588.51,682.92,587.56,683.25,589.28],a:312,l:0,h:0,k:"yes",n:"Dar Tayba al Ayman",t:"hotel"},{id:1356906288,p:[-385.3,435.4,-382.99,429.25,-380.62,425.87,-377.53,422.56,-374.25,420.03,-369.64,417.96,-363,417.84,-362.65,443.12,-385.99,443.65],a:484,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0643\u0627\u0633\u064A\u0644",e:"Castle Hotel",t:"hotel"},{id:1356906590,p:[-361.47,404.29,-369.01,404.31,-382.88,398.02,-387.66,393.06,-387.71,378.35,-361.54,378.27],a:595,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u064A\u0633\u0627\u0646 \u0631\u062D\u0627\u0628 \u0627\u0644\u0645\u0633\u0643",e:"Maysan Rehab Al-Mysk Hotel",t:"hotel"},{id:1356911115,p:[241,434.96,155.25,435,149.8,429.51,165.56,378.5,172.61,375.11,243.08,374.34,249.13,380.63,248.83,430.29],a:5450,l:0,h:0,k:"hotel",n:"\u0645\u062C\u0645\u0639 \u0641\u0646\u062F\u0642\u064A \u062C\u062F\u064A\u062F",e:"New Hotel Complex"},{id:1356912277,p:[290.41,443.4,266.09,443.44,266.3,402.42,290.39,402.46],a:992,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0627\u064A\u062F\u0646",e:"Jayden Hotel",t:"hotel"},{id:1356918027,p:[250.29,322.22,251.01,349.93,169.85,349.58,181.8,322.57],a:2047,l:0,h:0,k:"construction",n:"\u0641\u0646\u062F\u0642 \u0641\u0648\u0631 \u0633\u064A\u0632\u0648\u0646\u0632 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Four Seasons Madinah Hotel",t:"hotel"},{id:1356927161,p:[-663.93,219.3,-663.63,261.83,-685.41,261.98,-685.7,219.45],a:926,l:0,h:0,k:"hotel",e:"Al-Marjan International Tower Hotel"},{id:1357107466,p:[10.56,409.25,11.24,482.66,-53.44,483.25,-54.11,409.83],a:4749,l:0,h:0,k:"yes",n:"\u0645\u062A\u062D\u0641 \u0648\u0628\u0633\u062A\u0627\u0646 \u0627\u0644\u0635\u0627\u0641\u064A\u0629",e:"As-Safiyyah Museum & Park",t:"museum"},{id:1357107789,p:[-839.05,131.15,-837.69,161.02,-868.76,163.38,-870.42,132.91],a:945,l:0,h:0,k:"construction"},{id:1357108807,p:[-662.18,-100.25,-661.7,-76.99,-685.12,-76.74,-685.84,-100.02],a:548,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u064A\u0627\u0631 \u0627\u0644\u062A\u0642\u0648\u0649",e:"Diyar Al-Taqwa Hotel",t:"hotel"},{id:1357110327,p:[-767.13,-345.09,-767.36,-313.75,-772.38,-312.32,-780.03,-308.29,-784.78,-296.97,-800.75,-303.23,-817.65,-311,-814.16,-324.17,-810.51,-335.29,-798.92,-344.98,-785.54,-345.33],a:1786,l:0,h:0,k:"construction",n:"\u0641\u0646\u062F\u0642 \u0646\u0648\u0641\u0648\u062A\u064A\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Novotel Al-Madinah Hotel",t:"hotel"},{id:1357111463,p:[-411.49,-578.01,-411.29,-551.46,-422.82,-538.09,-435.73,-537.55,-435.98,-578.32],a:908,l:0,h:0,k:"construction",n:"\u0641\u0646\u062F\u0642 \u0634\u064A\u0631\u0627\u062A\u0648\u0646 \u0637\u064A\u0628\u0629 \u0640\u0640 \u0627\u0644\u0628\u0631\u062C \u0661",e:"Sheraton Taiba Hotel - Tower 1",t:"hotel"},{id:1357111980,p:[-353.79,-547.38,-380.04,-546.66,-386.35,-553.76,-387.09,-574.68,-354.1,-575.35],a:895,l:0,h:0,k:"construction",n:"\u0641\u0646\u062F\u0642 \u0634\u064A\u0631\u0627\u062A\u0648\u0646 \u0637\u064A\u0628\u0629 \u0640\u0640 \u0627\u0644\u0628\u0631\u062C \u0662",e:"Sheraton Taiba Hotel - Tower 2",t:"hotel"},{id:1357138169,p:[-555.08,465.36,-554.86,483.68,-584.21,484.02,-584.43,465.71],a:538,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062D\u064A\u0627\u0629 \u0627\u0644\u0645\u0627\u0633\u064A",e:"Hayah Diamond Hotel",t:"hotel"},{id:1357193295,p:[66.05,-617.17,17.15,-616.86,17.78,-626.89,20.31,-642.24,25.35,-656.03,37.34,-663.55,51.86,-663.24,66.05,-662.3],a:2045,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0628\u064A\u0646\u0646\u0633\u0648\u0644\u0627 \u0648\u0648\u0631\u062B \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Peninsula Worth Hotel",t:"hotel"},{id:1358320007,p:[-84.28,-512.96,-80.12,-511.1,-77.62,-506.35,-77.41,-459.21,-80.53,-454.45,-84.08,-451.55,-103.43,-451.55,-103.63,-512.75],a:1560,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0645\u0643\u0627\u0631\u0645 \u0628\u0631\u062C \u0627\u0644\u0645\u062F\u064A\u0646\u0629",e:"Makarem Burj Al-Madina Hotel",t:"hotel"},{id:1360537074,p:[-715.97,220.63,-693.42,220.56,-693.36,240.66,-715.9,240.72],a:453,l:0,h:0,k:"construction",t:"hotel"},{id:1360772604,p:[124.77,457.69,130.2,454,167.34,454.26,165.8,477.22,120.24,477.03],a:996,l:0,h:0,k:"yes",n:"\u0623\u0646\u0643\u064A\u0631\u0627\u060C \u0641\u0646\u062F\u0642 \u0645\u0646 \u0643\u0648\u0646\u062A\u064A\u0646\u0646\u062A",e:"AncyrA Rose Hotel",t:"hotel"},{id:1362529258,p:[-316.18,-342.43,-316.51,-327.26,-330.5,-327.57,-330.16,-342.74],a:212,l:0,h:0,k:"yes",n:"220"},{id:1365532983,p:[-805.24,-148.58,-765.55,-148.81,-766.52,-104.17,-769.63,-99.18,-808.11,-99.41,-812.42,-108.2],a:2116,l:0,h:0,k:"construction",t:"hotel"},{id:1365532984,p:[-789.22,-198.2,-729.7,-197.25,-729.94,-160.68,-796.64,-160.68,-802.38,-165.91,-796.87,-195.12],a:2570,l:0,h:0,k:"construction",t:"hotel"},{id:1365532985,p:[-580.55,-13.75,-580.82,17.56,-602.6,17.37,-602.33,-13.93],a:682,l:0,h:0,k:"construction",t:"hotel"},{id:1365532986,p:[-814.82,210.43,-765.62,209.65,-765.29,236.44,-811.98,235.81],a:1251,l:0,h:0,k:"construction",t:"hotel"},{id:1457344492,p:[60.56,-740.65,54.82,-741.51,55.98,-749.23,38.84,-751.79,40.32,-761.55,63.2,-758.15],a:274,l:0,h:0,k:"yes",n:"\u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u062F\u064A\u0646\u0629"},{id:1021900,p:[246.08,-511.18,252.14,-505.51,246.4,-461.49,240.75,-456.76,200.33,-457.03,200.29,-510.78],a:2622,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0627\u0631\u0627\u0644\u0625\u064A\u0645\u0627\u0646 \u0627\u0644\u062D\u0631\u0645",e:"Dar Al-Eiman Al-Haram Hotel",t:"hotel"},{id:1021901,p:[-27.81,-593.27,-21.96,-588.09,-21.93,-552.84,-28.17,-545.99,-103.08,-546.54,-102.72,-593.83],a:3792,l:0,h:0,k:"hotel"},{id:1021902,p:[-175.4,-675.78,-140.12,-675.96,-139.8,-615.51,-175.08,-615.33],a:2133,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0642\u0635\u0631 \u0627\u0644\u0627\u0646\u0635\u0627\u0631 \u062C\u0648\u0644\u062F\u0646 \u062A\u0648\u0644\u064A\u0628",t:"hotel"},{id:1021903,p:[187.81,-510.32,187.27,-457.25,131.5,-457.81,132.03,-510.87],a:2960,l:0,h:0,k:"hotel"},{id:1021904,p:[-247.52,-543.73,-263.76,-543.78,-263.75,-547.09,-281.2,-547.14,-281.21,-543.68,-287.55,-543.69,-291.43,-544.96,-295.22,-547.24,-297.7,-550.57,-297.6,-587.72,-295.71,-590.88,-291.09,-593.69,-285.81,-595.15,-247.38,-595.05],a:2468,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0644\u0623\u0646\u0635\u0627\u0631 \u062C\u0648\u0644\u062F\u0646 \u062A\u0648\u0644\u064A\u0628",e:"Al-Ansar Golden Tulip Hotel",t:"hotel"},{id:1021905,p:[-211.2,-368.18,-281.05,-368.81,-280.6,-417.36,-210.75,-416.72],a:3391,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0627\u0631 \u0627\u0644\u0625\u064A\u0645\u0627\u0646 \u0627\u0646\u062A\u0631\u0643\u0648\u0646\u062A\u064A\u0646\u0646\u062A\u0627\u0644",e:"Dar Al-Eiman InterContinental Hotel",t:"hotel"},{id:1021906,p:[117.7,-510.06,117.68,-458.3,86.02,-458.31,80.12,-459.54,76.51,-462.17,74.43,-465.24,72.73,-469.49,72.74,-501.91,78.97,-510.07],a:2262,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0644\u0629 \u0637\u064A\u0628\u0629",e:"Taiba Dallah Hotel",t:"hotel"},{id:1021907,p:[-233.52,-593.93,-199.66,-593.6,-168.66,-593.52,-162.84,-585.97,-163.09,-547.74,-168.67,-543.69,-200.86,-544.1,-233.85,-544.11],a:3481,l:0,h:0,k:"hotel",n:"\u0645\u0631\u0643\u0632 \u0625\u0644\u064A\u0627\u0633 \u0627\u0644\u0633\u0643\u0646\u064A \u0648\u0627\u0644\u062A\u062C\u0627\u0631\u064A"},{id:1021909,p:[-55.59,-419.16,-55.61,-431.32,-35.82,-431.34,-35.76,-361.83,-129.34,-361.74,-129.4,-419.1],a:5608,l:0,h:0,k:"yes",n:"\u0627\u062C\u0646\u062D\u0629 \u0645\u0643\u0627\u0631\u0645 \u0627\u0637\u0644\u0627\u0644\u0629 \u0627\u0644\u062D\u0631\u0645",e:"Makarem Haram View Suites",t:"hotel"},{id:4250426,p:[-382.06,-475.88,-328.75,-474.94,-327.75,-423.67,-302.05,-424.22,-302.47,-366.56,-382.86,-367.14],a:7369,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u0627\u0646\u0648\u0627\u0631 \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0645\u0648\u0641\u0646\u0628\u064A\u0643",e:"Anwar Al-Madinah M\xF6venpick Hotel",t:"hotel"},{id:5483157,p:[-621.9,124.51,-609.74,124.03,-606.33,125.23,-606.81,144.56,-598.79,145.05,-599.03,126.45,-589.06,125.96,-583.71,128.37,-578.36,133.93,-576.17,138.04,-577.14,164.62,-627.98,164.86,-627.98,128.86],a:1814,l:0,h:0,k:"hotel"},{id:9248089,p:[49.56,-387.86,24.76,-387.82,24,-433.14],a:562,l:0,h:0,k:"yes",n:"\u0627\u0644\u0623\u0646\u062F\u0644\u0633 \u0627\u0644\u0641\u0627\u062E\u0631 \u0644\u0644\u0634\u0642\u0642 \u0627\u0644\u0641\u0646\u062F\u0642\u064A\u0629",e:"Al-Andalus Al-Fakher Hotel & Apartments",t:"hotel"},{id:9265096,p:[24,-593.96,70.37,-594.07,70.49,-542.12,23.63,-542.01,17.2,-547.36,17.11,-588.86],a:2733,l:0,h:0,k:"yes",n:"\u0627\u062C\u0646\u062D\u0629 \u0627\u0644\u0631\u0648\u0636\u0629 \u0627\u0644\u0641\u0627\u062E\u0631\u0629",e:"Luxurious Al-Rawdah Suites",t:"hotel"},{id:9265412,p:[-57.78,-672.03,-39.52,-672.06,-33.16,-669.3,-27.24,-662.4,-25.34,-656.99,-24.04,-615.86,-27.39,-613.23,-57.65,-613.17],a:1862,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062F\u0627\u0631 \u0627\u0644\u0647\u062C\u0631\u0629 \u0625\u0646\u062A\u0631\u0643\u0648\u0646\u062A\u064A\u0646\u0646\u062A\u0627\u0644",e:"Dar Al-Hijra InterContinental Hotel",t:"hotel"},{id:15617229,p:[86.23,276.43,88.4,276.53,88.26,273.64,103.24,274.07,103.7,276.36,107.78,274.79,112.19,273.94,120.7,273.48,126.65,274.36,132.6,276.31,133.01,273.77,146.04,273.72,147.28,277.9,150.7,278.02,134.73,320.01,127.05,324.56,85.47,324.25],a:2817,l:0,h:0,k:"yes",n:"\u0641\u0646\u062F\u0642 \u062C\u0648\u0627\u0631 \u0627\u0644\u0623\u0646\u062F\u0644\u0633",t:"hotel"}],roads:[{p:[-683.1,514.9,-717.47,508.46,-729.09,502.93,-751.56,493.58,-764.27,486.05,-780.88,474.17,-796.71,458.86,-820.51,429.06,-840.76,396.08],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-409.55,426.1,-410.36,471.42,-410.67,493.62,-406.63,543.78,-403.91,593.25,-402.68,602.8,-394.13,637.14],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paved"},{p:[-335.32,315.25,-272.74,396.13],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-16.42,-1025.41,-24.86,-998.16,-24.7,-968.65,-31.16,-947.52,-46.93,-928.36,-89.74,-894.13,-133.75,-863.45,-203.69,-814.71,-213.51,-808.16,-222.24,-802.35,-249.19,-784.39,-282.71,-762.44,-288,-759.12,-305.68,-748.03,-333.28,-730.51],w:3,k:"primary_link",n:"Central Area road"},{p:[-687.58,523.42,-665.01,524.25,-400.95,510.8,-200.22,517.24,-152.6,516.34,-125.65,516.56,-113.24,516.66,33.76,517.27],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[33.12,510.82,-125.07,507.01,-194.89,505.32,-403.91,501.1,-663.83,515.19,-683.1,514.9],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[33.76,517.27,279.89,523.89],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[280.25,514.71,33.12,510.82],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[279.89,523.89,356.15,526.25,365.05,526.02],w:13,k:"trunk",n:"\u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 (\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644)"},{p:[-655.09,343.37,-661.84,347.23,-717.82,391.06,-753.14,420.75,-781.78,443.41],w:3.6,k:"service",n:"\u0637\u0631\u064A\u0642 \u0623\u0645\u064A\u0631 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646"},{p:[-14.76,749.96,-7.63,740.27,-3.69,722.03,-2.43,710.1,-.91,690.45,-.92,682.72,.48,678.5,12.75,660.68,17.61,653.38,29.34,636.56,37.35,627.74],w:8,k:"secondary"},{p:[-244.43,-605.25,-243.91,-534.95],w:4,k:"pedestrian"},{p:[37.35,627.74,46.74,624.32,76.5,624.62,91.97,625.13,111.62,626.75,165.7,631.2,170.82,631.62,175.56,632.01,192.36,633.39,202.18,634.64,230.35,634.04,325.74,632.04,370.55,631.1],w:8,k:"secondary",n:"As Saib Bin Habab Street"},{p:[273.58,-698.22,268.12,-684.77,251.23,-679.38],w:3,k:"primary_link"},{p:[-242.36,-433.63,-241.1,-438.8,-241.96,-444.27,-245.21,-449.3,-249.25,-452.08,-254.86,-453.36,-259.98,-452.48,-265.4,-448.87,-267.85,-445.22,-269.09,-440.22,-268.22,-434.57,-265.69,-430.32,-260.92,-426.77,-255.3,-425.51,-250.22,-426.39,-244.97,-429.81,-242.36,-433.63],w:5,k:"residential"},{p:[1464.29,2918.29,1449.52,2886.57,1391.46,2761.69,1371.88,2720.64,1337.28,2642.23,1316.92,2600.11,1305.68,2574.52,1290.01,2538.88,1272.39,2498.39,1261.78,2474,1241.79,2428.04,1215.43,2367.43,1202.04,2336.67,1188.24,2304.95,1180.53,2289.15,1165.32,2255.36,1145.17,2209.54,1135.99,2176.1,1134.74,2155.99,1133.95,2143.17,1138.04,2111.25,1142.12,2086.58,1143.95,2075.53,1145.17,2068.19,1149.91,2026.04,1153.28,1992.03,1156.4,1967.87,1151.44,1927.83,1144.16,1897.95,1143.01,1894.73,1105.55,1789.34,1068.18,1681.63,1052.6,1646.25,1044.65,1629.6,1039.65,1624.21,1026.23,1609.75,1004.43,1594.45,999.79,1591.19,991.71,1585.52,949.24,1557.18,908.18,1529.77,861.1,1492.44,847.46,1480.94,826.62,1456.65,824.66,1454.25,793.09,1421.26,784.39,1411.85,775.18,1401.9,765.97,1391.95,729.77,1352.85,705.31,1325.1,701.78,1321.1,672.34,1290.18,637.45,1264.19,603.52,1246.37,602.77,1245.97,595.47,1242.13,581.33,1233.87,565.42,1225.47,495.77,1182.06,490.04,1178.45,457.57,1158.02,441.02,1145.79,401.13,1114.49,357.53,1077.58,355.61,1076.07,337.71,1062.17,305.92,1036.99,287.79,1022.72,273.85,1013.51,249.88,995.56,241.85,991.26,216.54,975.21,210.6,971.43,190.1,958.15,175.77,948.88,165.59,942.27,146.33,928.82,127.09,916.75,112,907.4,90.34,893.04,73.28,877.92,53.98,852.57,24.36,814.2,13.74,799.47,2.02,779.74,-7.64,762.23,-14.76,749.96,-26.82,723.17,-35.06,703.15,-39.47,693],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0623\u0645\u064A\u0631 \u0639\u0628\u062F \u0627\u0644\u0645\u062D\u0633\u0646"},{p:[286.97,735.16,291.4,777.61,293.7,831.57],w:5,k:"residential"},{p:[-409.51,-673.63,-405.74,-669.19,-402.65,-663.99,-402.72,-625.83,-402.72,-621.23,-402.79,-581.83,-402.43,-537.34],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0633\u0639\u062F \u0628\u0646 \u0645\u0639\u0627\u0630"},{p:[-731.02,514.4,-704.4,528.68,-682.88,531.08,-660.82,531.58,-613.21,530.66,-586.62,529.58,-500.68,526.06,-480.24,525.21,-464.79,522.26,-458.84,517.32,-456.84,509.1],w:8,k:"secondary"},{p:[-519.11,-388.46,-522.52,-399.18,-546.03,-504.34,-548.84,-519.14,-568.58,-633.87],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0633\u0644\u0637\u0627\u0646\u0629"},{p:[53.98,852.57,45.6,847.84,38.39,845.41,33.63,845.14,28.88,845,24.12,845.54,18.65,847.09,13.53,850,9.81,852.33,4.6,857,1.74,861.08,-.66,865.91,-1.99,876.28],w:3,k:"secondary_link"},{p:[230.84,688.32,244.71,687.65,260.75,684.34,280.64,679.68,302.21,674.87,318.58,666.91,323.76,661.42,325.76,651.13,325.74,632.04],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F \u0627\u0644\u0631\u062D\u0645\u0646 \u0628\u0646 \u0639\u0628\u062F \u0627\u0644\u0644\u0647"},{p:[24.36,814.2,31.87,807.39,34.02,796.15,37.86,789.87,66.7,777.03,185.69,755.69,286.97,735.16,344.13,719.23,347.42,718.7,350.72,720.47,354.73,725.65,357.45,739.49],w:8,k:"secondary"},{p:[-305.26,-535.88,-304.92,-582.47,-305.11,-597.65,-297.28,-605.17,-284.42,-606.29,-274.53,-606.03,-244.43,-605.25,-241.65,-605.34,-199.35,-605.24,-182.35,-604.7,-155.51,-604.46],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0631\u062D\u0645\u0646 \u0628\u0646 \u0639\u0648\u0641"},{p:[185.69,755.69,190.2,799.64,194.11,848.66,198.04,931.67],w:5,k:"residential"},{p:[53.47,-724.58,35.65,-735.62,10.37,-764.17],w:8,k:"secondary",s:"asphalt"},{p:[247.96,842.56,252.34,898.32],w:5,k:"residential"},{p:[250.23,-449.29,260.38,-527.36,260.89,-532.32],w:5,k:"residential",s:"asphalt"},{p:[-387.68,-711.53,-458.18,-715.99,-486.25,-711.22,-500.76,-708.75],w:3,k:"secondary_link",s:"asphalt"},{p:[188.12,-528.44,188.61,-580.43,188.67,-586.44,183.93,-596.9,177.97,-602.31,176.56,-603.59,164.53,-607.29,146.07,-606.97,75.69,-605.76,13.68,-606.08],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0637\u0644\u062D\u0647 \u0628\u0646 \u0639\u0628\u064A\u062F\u0627\u0644\u0644\u0647"},{p:[-241.1,-438.8,-202.08,-438.25,-154.6,-437.96,-136.46,-437.86,-93.44,-437.61,-79.71,-438.07,-73.85,-440.66,-70.62,-445.65,-70.12,-462.7,-72.36,-532.37],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0645\u0635\u0639\u0628 \u0628\u0646 \u0639\u0645\u064A\u0631"},{p:[-580.45,-631.79,-560.56,-514.26,-541.88,-423.24,-532.79,-388.06,-531,-384.21],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0633\u0644\u0637\u0627\u0646\u0629"},{p:[-548.84,-519.14,-550.22,-595.61,-555.53,-635.37],w:3,k:"primary_link"},{p:[370.53,606.63,370.54,618.81,370.55,631.1,370.83,654.01,367.32,680.38,363,709.46,357.45,739.49,355.82,748.36,349.61,788.89,346.66,806.4,342.43,829.75,344.39,873.52,347.87,882.74,353.42,897.45,363,922.8,364.67,926.54,384.54,970.78,396.05,992.83,397.91,996.4,412.73,1013.3,433.82,1037.58,458.42,1057.97,487.02,1081.67,493.44,1088.57,596.07,1198.86],w:8,k:"secondary",n:"Asma Bint E Zayed Street"},{p:[194.11,848.66,247.96,842.56,293.7,831.57,342.43,829.75],w:5,k:"residential"},{p:[230.35,634.04,230.84,688.32,229.56,733.6],w:5,k:"residential"},{p:[-155.51,-604.46,-155.01,-533.61],w:5,k:"residential"},{p:[291.4,777.61,190.2,799.64],w:5,k:"residential"},{p:[-323.29,-582.51,-342.2,-582.33,-342.58,-621.57,-342.62,-625.01,-324.14,-625.21,-323.29,-582.51,-304.92,-582.47],w:3.6,k:"service"},{p:[-253.91,-535.11,-254.86,-453.36],w:5,k:"residential",n:"Said Bin Al Musayyib Street"},{p:[-13.46,833.76,-8.28,837.53,-3.28,840.04,1.24,840.54,6.12,838.88,9.04,835.95,11.07,833.53,12.59,829.67,13.43,825.94,11.62,819.9,8.1,813.14,1.56,802.61,-4.82,791.68,-9.58,779.81,-7.64,762.23],w:3,k:"secondary_link"},{p:[367.32,680.38,358.37,698.08,352.33,704.37,344.51,706.92,342.65,707.52,278.75,722.02,229.56,733.6,183.63,743.39,65.37,765.7,60.48,766.82,14.73,774.57,2.02,779.74],w:8,k:"secondary"},{p:[-402.43,-537.34,-397.07,-537.26,-305.26,-535.88,-302.27,-535.84,-253.91,-535.11,-243.91,-534.95,-201.21,-534.31,-155.01,-533.61,-105.18,-532.86,-72.36,-532.37,-16.82,-531.28,-6.34,-531.16,5.11,-531.02,58.45,-530.4,75.67,-530.14,126.64,-529.37,146.06,-529.07,188.12,-528.44,192.77,-528.37,260.38,-527.36],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0623\u0628\u0649 \u0639\u0628\u064A\u062F\u0629 \u0628\u0646 \u0627\u0644\u062C\u0631\u0627\u062D",s:"asphalt"},{p:[-55.09,258.01,-55.4,254.02,-56.93,250.33,-59.68,247.17,-63.31,245.06,-67.43,244.22,-71.24,244.65,-74.76,246.16,-77.66,248.64,-79.7,251.87,-80.74,255.94,-80.39,260.14,-78.69,263.99,-75.95,266.97,-73.48,268.52,-70.71,269.47,-67.8,269.77,-64.9,269.42,-62.14,268.42,-59.6,266.75,-57.52,264.53,-56.03,261.89,-55.09,258.01],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0628\u0646 \u0635\u0627\u0644\u062D"},{p:[-79.7,251.87,-142.55,251.44,-160.9,251.3,-221.03,250.87,-250.54,250.66,-253,250.65,-295.02,250.41,-306.89,252.55,-317.65,254.38,-322.12,255.13,-345.04,266.73],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0628\u0646 \u0635\u0627\u0644\u062D",s:"asphalt"},{p:[-56.03,261.89,-40.69,261.67,19.61,261.96,82.44,262.45,141.03,262.56,168.82,262.75,200.82,262.72,218.28,262.95,237.09,263.04,259.63,263.15,294.65,263.32,445.46,264.08,461.35,266.95,479.49,270.81,504.4,285.92,531.95,308.6,550.02,325.85,586.02,360.24,589.7,363.24,604.43,377.28],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0628\u0646 \u0635\u0627\u0644\u062D",s:"paving_stones"},{p:[-56.93,250.33,19.26,250.21,82.38,250.14,96.56,250.13,168.58,250,192.33,249.96,200.75,249.98,212.97,250.02,237.09,250,294.65,250.65,324.58,250.71,442,251.3,461.75,253.12,476.48,257.23,495.87,264.88,514.4,276.44,543.26,301.26,559.56,317.42,587.71,343.44,597.06,351.48,612.05,367.51],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0628\u0646 \u0635\u0627\u0644\u062D",s:"paving_stones"},{p:[294.65,250.65,294.65,263.32],w:7,k:"tertiary"},{p:[141.03,262.56,151.19,267.04,159.66,272.37,162.2,277.41,161.07,284.71,144.01,338.29,132.7,376.13],w:7,k:"tertiary",n:"\u0637\u0631\u064A\u0642 \u0623\u0645 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0627\u0626\u0634\u0629"},{p:[176.95,270.56,146.52,348.43],w:3.6,k:"service"},{p:[102.2,532.83,109.87,496.48,115.72,466.29,122.58,444.14,124.38,439.19,148.03,377.45],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0623\u0645 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0627\u0626\u0634\u0629",s:"asphalt"},{p:[148.03,377.45,160.88,356.55,193.26,274.14,198.23,268.51,200.84,267.4,208,264.91,218.28,262.95],w:7,k:"tertiary",n:"\u0637\u0631\u064A\u0642 \u0623\u0645 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0627\u0626\u0634\u0629"},{p:[346.58,516.08,322.1,505.22,310.25,504.51,211.58,502.01,167.64,500.22,138.62,498.98,109.87,496.48,94.07,494.98,21.44,492.27,-60.83,490.68,-79.32,490.26,-126.67,489.02,-166.05,489.04,-177.69,486.47,-191.24,477.85,-213.35,448.08,-215.08,445.76,-227.32,421.9,-226.75,413.58,-223.96,408.27],w:8,k:"secondary",s:"asphalt"},{p:[-351.48,320.44,-331.21,344.67,-256.46,444.59,-242.03,464.38,-237.09,469.91,-238.13,476.47,-242.64,482.34,-248.54,486.13,-260,486.47,-352.01,482.46,-358.62,482.12,-370.95,480.5,-388.35,472.19,-397.22,465.59],w:7,k:"tertiary"},{p:[-388.14,321.57,-381.23,314.3,-374.29,311.54,-367.34,310.85,-359.7,312.58,-351.48,320.44],w:7,k:"tertiary"},{p:[160.88,356.55,259.19,355.76],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u062C\u0627\u0628\u0631 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0644\u0647"},{p:[332.92,400.3,333.26,433.48,332.22,460.54,321.81,471.76,311.07,476.02,293.58,481.74,281.73,485.62,258.55,491.04,211.58,502.01],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0627\u0628\u0649 \u0633\u0639\u064A\u062F \u0627\u0644\u062E\u062F\u0631\u0649"},{p:[332.92,400.3,347.93,393.19,444.21,345.55,472.43,328.42],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0632\u064A\u062F \u0628\u0646 \u062D\u0627\u0631\u062B\u0647"},{p:[531.45,426.65,492.91,357.56,485.16,343.68,476.06,331.24,472.43,328.42,465.02,322.68,457.22,317.07,445.65,316.27,332.28,314.59],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0644\u0647 \u0628\u0646 \u0631\u0648\u0627\u062D\u0629"},{p:[259.4,313.52,259.63,263.15],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u062C\u0639\u0641\u0631 \u0628\u0646 \u0627\u0628\u0649 \u0637\u0627\u0644\u0628"},{p:[258.79,440.25,124.38,439.19],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0644\u0647 \u0628\u0646 \u062D\u0631\u0627\u0645"},{p:[-75.95,266.97,-75.38,342.23,-75.25,405.54,-74.8,465.74,-75.81,479.87,-79.32,490.26],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u064A\u0646 \u0628\u0646 \u0639\u0644\u064A"},{p:[-60.83,490.68,-60.86,402.35,-60.72,340.67],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u064A\u0646 \u0628\u0646 \u0639\u0644\u064A"},{p:[-75.38,342.23,-146.59,343.14,-155.48,343.1,-212.42,342.8,-271.64,342.49,-284.15,342.42],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0633\u0639\u062F \u0628\u0646 \u0639\u0628\u0627\u062F\u0647"},{p:[123.15,401.36,19.03,402.42,-60.86,402.35],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0645\u062E\u064A\u0631\u064A\u0642"},{p:[-145.41,460.53,-147.87,455.61,-147.79,406.24,-146.59,343.14],w:5,k:"residential",n:"Abdullah Bin Salam"},{p:[-147.79,406.24,-211.26,406.67,-223.96,408.27],w:5,k:"residential",n:"\u0627\u0644\u0647\u064A\u062B\u0645 \u0628\u0646 \u0627\u0628\u064A \u0633\u0646\u0627\u0646"},{p:[-622.09,356.05,-607.15,373.16,-588.95,386.99,-576.61,394.89],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u0646 \u0628\u0646 \u0639\u0644\u0649"},{p:[-751.56,493.58,-754.29,483.72,-777.27,462.81,-797.16,439.28,-805.65,426.62,-817.93,408.5,-832.37,382.53,-849.18,345.85,-857.13,319.16,-867.8,265.8,-868.64,261.59,-873.76,227.26,-875.38,213.24,-877.97,175.49,-882.99,100.52],w:7,k:"tertiary"},{p:[-884.27,70.03,-871.85,58.09,-859.32,51.18,-846.23,48.72,-667.37,50.66],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0628\u0627\u0628 \u0627\u0644\u0633\u0644\u0627\u0645",s:"asphalt"},{p:[-811.86,-356.95,-719.77,-356.3,-656.93,-355.63,-644.34,-355.56,-602.17,-356.24,-545.87,-356.61,-540.5,-357.28],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0639\u0645\u0631\u0648 \u0628\u0646 \u0627\u0644\u0639\u0627\u0635",s:"asphalt"},{p:[-656.93,-355.63,-656.98,-339.33,-657.09,-298.68,-657.21,-251.49,-657.35,-203.48,-657.38,-191.89,-657.48,-154.07,-656.06,-108.24,-654.98,-38.07,-654.66,-23],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0633\u0639\u064A\u062F \u0628\u0646 \u0632\u064A\u062F \u0627\u0644\u0642\u0631\u0634\u064A"},{p:[-612.15,349.18,-629.15,321.67,-634.26,312.53,-640.06,297.37,-642.82,282.21,-644.91,265.41,-644.09,215.65,-644.06,168.19,-644.48,111.66,-644.99,61.44,-641.22,57.2],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u0646 \u0628\u0646 \u0639\u0644\u0649"},{p:[-540.5,-357.28,-525.34,-348.23],w:5,k:"unclassified"},{p:[-632.64,-628.79,-617.92,-628.91,-607.88,-626.84,-598.89,-620.61],w:5,k:"unclassified",s:"asphalt"},{p:[-476.82,-23.69,-654.66,-23],w:5,k:"residential",n:"Al Barraa Bin Malik Street"},{p:[-724.28,-87.46,-821.77,-91.77],w:5,k:"residential",n:"Ms. Maymonah Street"},{p:[-806.02,-193.8,-859.54,-202.7],w:5,k:"residential"},{p:[-644.48,111.66,-657.62,111.5,-720.95,111.81,-810.68,110.96,-819.81,114.15,-825,119.03,-827.81,125.9,-828.92,137.26,-826.32,169.28,-820.03,222.07,-816.07,240.29,-813.88,250.43,-807.92,277.96,-801,308.2,-796.18,329.21,-780.17,364.15,-772.35,371.91,-763.75,375.41,-754.76,375.8,-740.7,373.86,-723.97,361.69,-686.36,333.55,-651.63,307.85],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0633\u0639\u062F \u0628\u0646 \u0627\u0628\u0649 \u0648\u0642\u0627\u0635",s:"paving_stones"},{p:[-720.95,111.81,-721.82,168.1,-722.37,217.38,-722.63,241.4,-722.91,265.91,-723.57,308.33,-723.97,361.69],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u0628\u0631\u0627\u0621 \u0628\u0646 \u0639\u0627\u0632\u0628 \u0627\u0644\u0627\u0648\u0633\u064A"},{p:[-721.82,168.1,-826.32,169.28],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639  \u062D\u0641\u0635\u0629 \u0628\u0646\u062A \u0639\u0645\u0631"},{p:[-868.64,261.59,-863.35,260.48,-813.88,250.43],w:5,k:"residential",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"paving_stones"},{p:[-644.91,265.41,-570.31,262.92],w:5,k:"residential",n:"Okasha Bin Mohsen Street",s:"paving_stones"},{p:[-420.91,-354.56,-476.86,-355.11,-488.66,-356.62,-496.47,-361.34,-505.83,-371.36],w:3.6,k:"service"},{p:[-522.52,-399.18,-520.75,-416.75,-525.36,-454.13],w:5,k:"unclassified"},{p:[-527.04,-468.04,-546.03,-504.34],w:5,k:"unclassified"},{p:[-402.43,-537.34,-406.85,-529.55,-406.66,-482.88,-406.12,-440.59,-406.01,-361.44],w:5,k:"unclassified",n:"Saad Bin Ebada Street"},{p:[-24.7,-968.65,-24.32,-773.93,-25.22,-764.8,-24.94,-754.75,-24.14,-748.39,-20.95,-741.44,-15.68,-737.31,-7.01,-735.18,-4.97,-734.67,3.89,-738.17,10.99,-749.49,10.37,-764.17,9.86,-804.68,8.44,-847.66,8.1,-889.39,7.54,-955.83],w:8,k:"secondary"},{p:[58.45,-530.4,59.35,-465.71,62.21,-458.19,68.47,-453.41,75.78,-450.51,110.65,-450.28],w:5,k:"residential"},{p:[-354.51,706.4,-245.67,640.45],w:5,k:"residential"},{p:[-391.49,668.8,-397.14,671.28,-483.15,685.15,-504.02,692.06,-506.69,692.95,-526.99,699.68,-528.44,700.16,-619.45,730.3],w:5,k:"residential"},{p:[-528.44,700.16,-531.61,707.19,-544.09,734.94,-555.94,761.23,-568.11,788.27,-583.21,821.83],w:5,k:"residential",n:"\u0627\u0644\u0628\u062D\u064A\u0631\u0647"},{p:[273.58,-698.22,279.34,-694.52,280.28,-693.57,281.65,-693.03,286.4,-692.09,288.03,-692.09,289.39,-692.35,290.61,-693.16,291.83,-694.38,294.28,-698.03],w:3,k:"primary_link"},{p:[-377.92,517.6,-288.69,520.57,-234.09,522.53,-216.96,522.56,-200.22,517.24],w:3,k:"trunk_link"},{p:[-28.45,748.86,-56.47,758.05,-75.52,766.4,-93.47,774.27,-111.59,780.33,-129.34,786.28,-138.55,789.36,-146.32,792.79,-163.73,800.46,-224.19,827.07,-295.84,854.71],w:5,k:"residential"},{p:[-392.07,516.66,-385.72,517.16,-377.92,517.6],w:3,k:"trunk_link"},{p:[370.54,618.81,417.93,615.62,441.87,614.53,471.27,621.65,498.53,642.31,511.48,655.94,528.24,677.77,561.43,719.59,571.84,721.27,589.97,730.2,635.71,740.57,667.13,744.71,692.36,751.08,718.37,767.29],w:5,k:"residential"},{p:[-477.32,226.21,-481.85,235.57,-488.23,245.31,-498.78,252.91,-499.48,253.41],w:3.6,k:"service",n:"\u0637\u0631\u064A\u0642 \u0623\u0645\u064A\u0631 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0645\u0631 \u0628\u0646 \u0627\u0644\u062E\u0637\u0627\u0628 \u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647"},{p:[402.25,-74.11,533.24,-80.94],w:3.6,k:"service"},{p:[-269.09,-440.22,-283.87,-440.44,-289.05,-440.52,-303.68,-440.46],w:5,k:"residential"},{p:[360.25,26.66,363.05,40.89],w:1.8,k:"footway"},{p:[531.4,43.98,517.51,89.34,522.95,96.9],w:1.8,k:"footway"},{p:[451.73,197.72,453.37,231.34],w:1.8,k:"footway"},{p:[575.12,23.73,580.01,91.77,583.9,159.46],w:1.8,k:"footway"},{p:[529.46,248.89,530.56,265.9],w:1.8,k:"footway"},{p:[294.59,29.65,282.4,30.38,279.91,42.92],w:1.8,k:"footway"},{p:[704.1,-54.06,697.67,-79.51],w:1.8,k:"footway"},{p:[514.6,-41.95,518.23,-18.18],w:1.8,k:"footway"},{p:[740.29,174.24,731.15,195.12,707.2,229.72,698.51,237.82,646.68,241.22,587.99,245.06,529.46,248.89,523.83,189.92,451.73,197.72,435.31,198.47,393.3,174.2,330.97,174.24,316.29,139.25,308.9,119.85],w:1.8,k:"footway"},{p:[465.22,89.67,471.36,97.47,496.12,128.9,502.56,140.09,504.47,158.18,507.18,164.12,523.21,164.36],w:1.8,k:"footway"},{p:[235.77,73.29,235.69,126.87,258.87,137.27,288.13,143.88,294.44,151.88,298.81,156.44,320.83,200.17,341.75,202.06,341.4,220.28,361.51,220.82,362.06,229.45,453.37,231.34,492.32,239.32,530.56,265.9,592.87,318.15,610.53,329.5,665.89,278.86,698.51,237.82],w:1.8,k:"footway"},{p:[584.42,186.02,587.99,245.06,592.87,318.15],w:1.8,k:"footway"},{p:[739.84,79.47,739.7,147.8,740.29,174.24],w:1.8,k:"footway"},{p:[399.56,-48.07,403.17,-34.42,406.71,-27.4,421.65,-31.73,427.36,-32.8,435.52,-2.3],w:1.8,k:"footway"},{p:[704.1,-54.06,708.83,14.55,739.82,12.93,739.84,79.47,783.84,78.8,791.45,53.42,798.27,22.34,799.82,9.94],w:1.8,k:"footway"},{p:[803.18,-60.61,799.61,-76.7,786.56,-84.26,766.55,-83.74,736.63,-83.39,697.67,-79.51,628.48,-74,568.42,-70.17,498.63,-65.74,417.58,-60.61,405.53,-56.19,401.73,-49.16,399.56,-48.07,380.62,-42.79,374.09,-46.58,331.98,-33.31,284.96,-18.5,294.59,29.65,307.71,29.67,322.82,24.27,360.25,26.66,350.72,-23.35,391.95,-.03,435.52,-2.3,466.22,-11.74,500.12,-27.57,499.57,-41.07,498.63,-65.74],w:1.8,k:"footway"},{p:[499.57,-41.07,514.6,-41.95,569.82,-45.21,627.85,-48.62,704.1,-54.06,737.51,-57.16,736.63,-83.39],w:1.8,k:"footway"},{p:[708.83,14.55,708.56,15.64,632.16,19.82],w:1.8,k:"footway"},{p:[391.95,-.03,399.1,18.22,398.89,34.22],w:1.8,k:"footway"},{p:[708.56,15.64,713.04,81.44,718.44,149.29,718.7,160.22,716.71,176.38],w:1.8,k:"footway"},{p:[803.18,-60.61,737.51,-57.16,739.82,12.93,799.82,9.94,803.18,-60.61],w:1.8,k:"footway"},{p:[632.16,19.82,575.12,23.73,571.29,-26.09,569.82,-45.21],w:1.8,k:"footway"},{p:[571.29,-26.09,527.99,-19.58,518.23,-18.18,516.42,-17.85,434.97,23.08,434.73,25.27,429.54,71.14,465.22,89.67,501.83,74.38,515.2,67.11,531.4,43.98,534.9,33.98,533.5,23.06,527.99,-19.58],w:1.8,k:"footway"},{p:[234.1,39.54,235.61,70.12,235.77,73.29],w:1.8,k:"footway"},{p:[294.44,151.88,316.29,139.25],w:1.8,k:"footway"},{p:[533.5,23.06,499.57,23.73,470.85,24.7,434.73,25.27,400.73,33.88,398.89,34.22,382.11,38.59,365.32,40.46,363.05,40.89,336.38,47.02,311.7,48.16,287.07,42.09,279.91,42.92,284.88,48.75,319.12,76.37,344.96,87.81,369.47,104.87,400.92,125.52,471.36,97.47],w:1.8,k:"footway"},{p:[523.21,164.36,522.95,96.9,580.01,91.77,636.62,87.06,713.04,81.44,739.84,79.47],w:1.8,k:"footway"},{p:[640.93,154.72,636.62,87.06,636.54,85.82,632.16,19.82,627.85,-48.62],w:1.8,k:"footway"},{p:[350.72,-23.35,331.98,-33.31],w:1.8,k:"footway"},{p:[284.96,-18.5,255.8,-6.49,243.77,-2.72,242.48,24.83,234.06,25.9,234.1,39.54],w:1.8,k:"footway"},{p:[568.42,-70.17,569.82,-45.21],w:1.8,k:"footway"},{p:[643.35,181.01,646.68,241.22],w:1.8,k:"footway"},{p:[740.29,174.24,753.41,161.42,769.79,125.94,783.84,78.8],w:1.8,k:"footway"},{p:[19.03,402.42,21.44,492.27],w:4,k:"pedestrian"},{p:[279.91,42.92,267.48,41.08,244.49,39.97,234.1,39.54],w:1.8,k:"footway"},{p:[235.61,70.12,246.38,67.94,253.89,64.63,257.91,62.65,263.84,58.33,267.93,52.45,267.96,47.03,267.48,41.08],w:1.8,k:"footway"},{p:[244.49,39.97,253.89,64.63],w:1.8,k:"footway"},{p:[-306.89,252.55,-316.97,250.09,-324.69,243.86,-326.59,238.1,-327.34,231.11],w:3.6,k:"service"},{p:[-71.33,1015.31,-99.18,950.22,-105.39,929.62,-115.38,896.44,-119.83,881.64,-129.26,828.05,-131.79,813.61,-138.55,789.36],w:5,k:"residential"},{p:[-10.21,854.05,-24.69,885.24,-32.87,898.39,-35.41,922.99,-35.05,939.42,-27.75,997.84,-26.89,1004.76,-18.16,1041.15,-11.67,1066.85,-5.81,1088.99,1.92,1118.15,2.34,1122.12,5.18,1148.93,9.74,1161.43,18.76,1186.19,20.61,1191.09,35.74,1230.45,38.78,1238.35,60.62,1283.4,74.76,1312.54,79.73,1325.6,94.32,1363.84,100.51,1373.82],w:5,k:"residential"},{p:[-598.89,-620.61,-588.09,-573.45],w:5,k:"unclassified",n:"Al Saydah Khadija Street"},{p:[523.83,189.92,523.21,164.36],w:1.8,k:"footway"},{p:[740.29,174.24,716.71,176.38,643.35,181.01,584.42,186.02,523.83,189.92],w:1.8,k:"footway"},{p:[523.21,164.36,532.45,163.74,583.9,159.46,640.93,154.72,718.44,149.29,739.7,147.8],w:1.8,k:"footway"},{p:[-476.99,490.13,-476.93,470.98,-476.74,417.65],w:5,k:"residential",n:"Al Saydah Safyah Street"},{p:[-547.1,412.94,-547.88,453.98,-547.83,471.26,-548.24,491.11,-569.58,502.08],w:5,k:"residential",n:"Zaynab bint Jahsh Street"},{p:[-533.41,373.06,-550.8,380.91,-565.46,388.78],w:5,k:"residential",n:"Muslim Ibn Hani Street"},{p:[-533.31,303.79,-512.21,340.06,-509.91,348.66,-512.75,355.67,-517.89,363.65],w:5,k:"residential",n:"Abo Houraira Street"},{p:[126.64,-529.37,127.25,-450.65],w:4,k:"pedestrian"},{p:[-622.16,504.06,-664.76,485.38,-695.27,464.65,-703.61,454.28,-705.21,442.43,-705.38,431.86,-701.06,423.51,-691.54,417.58,-680.52,414.62,-547.1,412.94],w:5,k:"residential",n:"Khouzaima Bin Thabit Street"},{p:[-480.04,-444.13,-479.42,-484.65,-478.73,-529.62,-479.7,-582.29,-480.47,-626.7,-480.59,-654.42,-478.08,-666.3],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0623\u0628\u0648 \u062F\u062C\u0627\u0646\u0629 \u0627\u0644\u0623\u0646\u0635\u0627\u0631\u064A"},{p:[-406.01,-361.44,-455.42,-361.39,-471.79,-361.33,-483.39,-363.99,-489.8,-367.05,-496.13,-372.67,-501.12,-397.1,-502.59,-440.27,-496.4,-444.41,-480.04,-444.13],w:5,k:"residential"},{p:[-341.76,736.31,-272.42,710.1,-263.02,732.87,-260.58,738.81,-250.4,763.5,-244.91,776.82,-241.64,784.73,-224.19,827.07],w:5,k:"residential"},{p:[346.66,806.4,400.39,808.82,433.45,802.07,469.61,782.71],w:5,k:"residential"},{p:[478.42,796.07,469.61,782.71,450.55,752.87],w:5,k:"residential"},{p:[-531.61,707.19,-480.77,794.23],w:5,k:"residential"},{p:[-506.69,692.95,-491.11,718.49,-463.3,764.12,-454.85,777.97,-450.87,784.51,-441.63,798.82,-435.07,831.69],w:5,k:"residential"},{p:[-491.11,718.49,-427.28,699.54,-385.86,690.58,-382.04,689.75],w:5,k:"residential"},{p:[-359.74,759.11,-430.68,779.16,-441.63,798.82],w:5,k:"residential"},{p:[-367.89,734.26,-463.3,764.12],w:5,k:"residential"},{p:[-263.02,732.87,-226.77,719.01,-195.65,707.14,-177.9,700.35,-159.34,693.26,-141.11,686.29,-124.25,679.85,-106.23,672.97],w:5,k:"residential"},{p:[-222.58,642.37,-216.9,654.66,-205.84,675.77,-195.65,707.14,-180.5,751.44,-163.73,800.46],w:5,k:"residential"},{p:[-244.91,776.82,-180.5,751.44,-163.65,744.33,-145.77,736.78,-128.03,729.3,-120.75,726.11,-111.01,721.86,-91.89,713.93,-69.92,708.8],w:5,k:"residential"},{p:[-205.84,675.77,-187.04,669.67,-169.15,663.87,-151.75,658.22],w:5,k:"residential"},{p:[-187.04,669.67,-177.9,700.35,-163.65,744.33,-146.32,792.79],w:5,k:"residential"},{p:[-169.15,663.87,-159.34,693.26,-145.77,736.78,-129.34,786.28],w:5,k:"residential"},{p:[-151.75,658.22,-141.11,686.29,-128.03,729.3,-111.59,780.33],w:5,k:"residential"},{p:[-124.25,679.85,-111.01,721.86,-93.47,774.27],w:5,k:"residential"},{p:[-106.23,672.97,-91.89,713.93,-75.52,766.4],w:5,k:"residential"},{p:[-216.9,654.66,-244.01,670.07,-271.51,685.71],w:5,k:"residential"},{p:[-244.01,670.07,-226.77,719.01],w:5,k:"residential"},{p:[-271.51,685.71,-270.17,702.18,-272.42,710.1],w:5,k:"residential"},{p:[-331.27,766.45,-260.58,738.81],w:5,k:"residential"},{p:[-321.22,792.33,-250.4,763.5],w:5,k:"residential"},{p:[-312.01,813.7,-241.64,784.73],w:5,k:"residential"},{p:[-125.15,999.86,-146.44,942.05,-161.16,892.83,-175.04,848.29],w:5,k:"residential"},{p:[-115.38,896.44,-84.37,890.68,-24.69,885.24],w:5,k:"residential"},{p:[-84.37,890.68,-79.44,927.09],w:5,k:"residential"},{p:[-741.18,574.08,-739.73,575.52,-737.87,576.39,-735.84,576.58,-733.85,576.07,-713.05,561.23,-698.08,550.54,-687.17,544.87,-678.61,541.53,-669.22,539.23],w:3.6,k:"service"},{p:[-719.77,-356.3,-721.63,-304.21,-721.68,-299.23,-722.23,-252.47,-722.55,-203.74,-723.01,-154.62,-724.28,-87.46,-725.13,-21.82],w:5,k:"residential",n:"As Zubayr Bin Al Awam Street"},{p:[-494.81,259.46,-485.84,253.86,-478.54,245.96,-472.5,237.45,-469.17,230.05],w:3.6,k:"service",n:"\u0637\u0631\u064A\u0642 \u0623\u0645\u064A\u0631 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0645\u0631 \u0628\u0646 \u0627\u0644\u062E\u0637\u0627\u0628 \u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647"},{p:[-531.05,403.42,-535.17,393.36,-535.32,381.32,-533.41,373.06],w:5,k:"residential"},{p:[-777.43,450.79,-746.07,425.37,-716.35,400.61,-656.36,354.33,-650.7,349.68],w:3.6,k:"service",n:"\u0637\u0631\u064A\u0642 \u0623\u0645\u064A\u0631 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0645\u0631 \u0628\u0646 \u0627\u0644\u062E\u0637\u0627\u0628 \u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647"},{p:[-661.84,347.23,-685.81,356.06,-775.43,426.54,-783.3,430.03,-793.66,430.26,-805.65,426.62],w:3.6,k:"service"},{p:[-754.29,483.72,-762.95,467.15,-765.34,457.72,-762.11,447.01,-746.36,433.56,-692.96,390.94,-671.74,372.88,-656.36,354.33],w:3.6,k:"service"},{p:[-695.42,505.13,-726.41,497.02,-754.29,483.72],w:8,k:"secondary"},{p:[-272.74,396.13,-208.34,495.64,-184,527.43,-163.09,549.03,-152.99,556.78],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-263.26,390.31,-275.06,374.9,-326.51,307.73],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-674.04,506.74,-695.42,505.13],w:8,k:"secondary"},{p:[-569.58,502.08,-622.16,504.06,-674.04,506.74],w:8,k:"secondary"},{p:[156.27,351.81,185.98,271.53],w:3.6,k:"service"},{p:[146.52,348.43,132.7,376.13],w:3.6,k:"service"},{p:[533.24,-80.94,532.29,-86.14,531.48,-90.53,469.3,-87.92,400.96,-82.63],w:3.6,k:"service"},{p:[568.6,-561.15,540.78,-575.83,490.37,-598.33,456.21,-610.24,407.05,-625.43,378.14,-634.56,352.25,-642.39,317.76,-651.15,283.66,-659.8,276.85,-661.41,238.1,-670.62],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[568.6,-561.15,564.45,-578.36,539.09,-592.6,492.26,-609.69,460.39,-622.08,388.82,-643.92,340.16,-658.77,309.97,-665.77,251.23,-679.38,53.47,-724.58],w:8,k:"secondary",s:"asphalt"},{p:[66.85,-690.8,233.31,-653.67],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[233.31,-653.67,373.02,-616.88,408.55,-606.18,482.01,-585.09,528,-564.11,556.83,-545.83,568.6,-561.15],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[238.1,-670.62,69.38,-708.9],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[53.47,-724.58,45.91,-718.59,39.11,-704.41,42.54,-689.34,50.47,-677.88],w:8,k:"secondary"},{p:[-.44,-792.27,-.1,-918.54],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u0647\u062F",s:"asphalt"},{p:[-92.08,-720.74,-294.26,-716.77,-308.34,-716.12],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[286.37,-623.94,378.55,-599.32,430.52,-586.37,498.8,-565.87,556.83,-545.83],w:8,k:"secondary"},{p:[378.55,-599.32,408.55,-606.18],w:3,k:"trunk_link"},{p:[388.82,-643.92,352.25,-642.39],w:3,k:"trunk_link"},{p:[-14.24,-918.01,-12.89,-790.46],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u0647\u062F",s:"asphalt"},{p:[-89.84,-685.63,-77.39,-698.04,-71.44,-710.44,-73.88,-725.53,-82.21,-733.86],w:8,k:"secondary"},{p:[-549.41,-688.42,-551.73,-698.46,-561,-738.57],w:3,k:"trunk_link"},{p:[-139.07,553.75,-140.71,546.13,-141.11,541.28,-140.03,536.56,-137.44,531.83,-134.73,529.13,-129.03,527.18,-26.14,532.83,-18.6,532.86,83.97,533.32,102.2,532.83,135.53,532.74,166.56,532.9,263.84,533.39,271.31,533.44,278.8,533.47,306.32,533.61,347.02,532.29],w:8,k:"secondary"},{p:[528,-564.11,534.51,-565.97,537.76,-568.8,540.78,-575.83,541.3,-581.09,541.02,-585.68,539.09,-592.6],w:13,k:"trunk",s:"asphalt"},{p:[-194.89,505.32,-219.2,496.29,-371.14,491.76],w:3,k:"trunk_link"},{p:[-237.09,469.91,-222.71,484.23,-208.34,495.64],w:8,k:"secondary"},{p:[362.19,477.86,374.31,495.44],w:3,k:"steps"},{p:[385.19,541.22,389.11,558.06],w:3,k:"steps"},{p:[374.31,495.44,385.19,541.22],w:1.8,k:"footway",n:"Pedestrian crossing"},{p:[936.13,700.61,896.07,669,858,630.8,829.63,600.43,802.3,558.99,789.93,551.85,777.86,550.71,767.02,552.41,742.51,560.21,724.18,564.12,692.3,572.51,665.64,581.26,657.65,588.94,652.74,601,653.04,619.28],w:5,k:"residential"},{p:[-212.42,342.8,-212.76,263.26],w:4,k:"pedestrian",s:"paving_stones"},{p:[-327.34,231.11,-328.59,196.54],w:3.6,k:"service"},{p:[-338.83,196.51,-339.42,232.73,-339.56,243.45,-341.41,253.1,-345.04,266.73],w:3.6,k:"service"},{p:[-505.83,-371.36,-515.67,-423.55,-525.36,-454.13,-527.04,-468.04,-537.73,-546.5,-538.9,-582.77,-540.91,-645.86,-541.31,-658.17],w:5,k:"unclassified",n:"\u0634\u0627\u0631\u0639 \u0623\u0645 \u0633\u0644\u0645\u0629 \u0628\u0646\u062A \u0623\u0628\u064A \u0623\u0645\u064A\u0629"},{p:[-525.34,-348.23,-496.12,-344.3,-420.99,-345.19],w:3.6,k:"service",n:"Othman ibn Mazon",s:"paving_stones"},{p:[-478.08,-666.3,-443.22,-688.01],w:3,k:"trunk_link"},{p:[-559.89,-670.51,-551.65,-679.6,-549.41,-688.42],w:13,k:"trunk"},{p:[-360.6,-679.12,-329.88,-699.09],w:3,k:"trunk_link"},{p:[-500.76,-708.75,-504.28,-708.04,-515.45,-705.79,-551.73,-698.46,-573.71,-694.02,-612.74,-682.43,-651.34,-665.38],w:8,k:"secondary",s:"asphalt"},{p:[-808.44,-403.09,-761.98,-502.8,-724.1,-562.87,-693.24,-596.2,-653.89,-626.73,-626.39,-644.85,-604.58,-655.87,-576.9,-665.15,-566.17,-668.63,-563.02,-669.5,-559.89,-670.51,-478,-684.61,-443.22,-688.01,-377.13,-694.46,-329.88,-699.09,-307.5,-701.28],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-851.68,406.04,-821.95,450.69,-796.15,477.76,-781.82,490.47,-766.47,500.03,-731.02,514.4,-706.68,521.87,-687.58,523.42],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-840.76,396.08,-856.91,362.76,-859.89,354.82,-872.29,313.63,-887.96,220.02,-894.24,156.17,-896.72,65.07,-892.61,-60.38,-885.69,-118.44,-868.44,-225.9,-844.3,-305.48,-808.44,-403.09],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-388.71,669.92,-382.04,689.75,-375.25,711.66,-374.22,715,-370.01,727.82],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paved"},{p:[-383.51,634.66,-389.01,635.08,-394.13,637.14,-398.75,641.1,-401.78,646.36,-402.86,652.32,-401.88,658.3,-398.93,663.61,-394.37,667.64,-391.49,668.8,-388.71,669.92,-383.7,670.29,-378.79,669.26,-374.35,666.93,-370.72,663.47,-368.03,658.68,-366.93,653.32,-367.52,647.86,-369.74,642.85,-373.39,638.73,-378.13,635.91,-383.51,634.66],w:4,k:"pedestrian"},{p:[-370.01,727.82,-366.13,730.8,-360.51,732.39,-354.72,730.17,-351.03,726.29,-348.75,721.01],w:4,k:"pedestrian"},{p:[-345.04,266.73,-347.45,278.78],w:8,k:"secondary"},{p:[-310.32,307.37,-318.78,269.79,-322.12,255.13],w:8,k:"secondary"},{p:[94.07,494.98,84.21,500.98,72.01,503.4,24.87,502.53],w:3,k:"trunk_link"},{p:[-113.24,516.66,-81.41,523.2,21.33,525.95],w:3,k:"trunk_link"},{p:[-518.31,169.03,-518.36,166.47,-518.54,157.73,-519.56,135.17,-522.06,131.87,-527.47,129.06,-532.05,129.1],w:4,k:"pedestrian"},{p:[-348.75,721.01,-354.51,706.4,-355.29,704.33,-370.72,663.47],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paved"},{p:[-370.01,727.82,-367.89,734.26,-359.74,759.11,-347.29,797.03,-327.99,855.86,-318.6,885.16,-306.18,939.7,-303.72,950.52,-289.35,1008.11,-281.26,1048.77,-277.94,1062.08,-270.6,1085.6,-264.82,1108.27,-259.06,1131.07],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paved"},{p:[-347.45,278.78,-341.93,277.06,-322.22,270.87,-318.78,269.79,-314.18,268.51,-303.9,265.64,-282.79,262.14,-271.25,262.47,-265.25,262.64,-250.95,262.77,-220.94,263.16,-212.76,263.26,-161.02,263.51,-154.15,263.55,-142.72,263.6,-78.69,263.99],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632 \u0628\u0646 \u0635\u0627\u0644\u062D",s:"paving_stones"},{p:[-347.45,278.78,-351.49,314.17],w:7,k:"tertiary"},{p:[-392.07,516.66,-387.72,522.37,-382.27,525.45,-374.76,526.58,-305.16,528.89,-300.86,529.25,-230.39,531.29,-219,532.45,-207.11,534.96,-193.43,539.66,-152.99,556.78],w:7,k:"tertiary",n:"\u0637\u0631\u064A\u0642 \u0642\u0628\u0627\u0621"},{p:[-664.2,36.26,-852.62,35.32,-863.7,32.97,-871.35,28.14,-882.88,13.36],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0628\u0627\u0628 \u0627\u0644\u0633\u0644\u0627\u0645",s:"asphalt"},{p:[-658.72,56.31,-658.66,61.58,-657.62,111.5,-657.03,167.88,-656.88,215.95,-657.41,265.24,-655.19,289.3,-651.63,307.85,-645,320.44,-640.06,329.2,-622.09,356.05],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u0646 \u0628\u0646 \u0639\u0644\u0649"},{p:[-635.83,54.25,-629.07,51.96,-625.69,51.71,-565.4,51.91,-485.55,52.16,-422.67,52.37,-418.18,54.25,-411.95,56.88,-405.37,56.12,-400.2,51.18,-398.33,45.58,-399.97,39.95,-403.64,34.55,-409.08,33.33,-416.63,35.79,-422.63,38.79,-485.49,38.57,-565.29,38.29,-624.32,38.08,-629.35,37.39,-635.5,37.03],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0628\u0627\u0628 \u0627\u0644\u0633\u0644\u0627\u0645"},{p:[-456.84,509.1,-459.78,502.44,-463.98,500.04,-469.78,497.88,-477.01,497.49,-479.55,497.34,-501.16,498.61,-569.58,502.08],w:8,k:"secondary"},{p:[-54.42,39.79,-6.98,39.24,40.43,38.65],w:1.8,k:"footway"},{p:[-3.5,-324.61,-4.19,-357.95],w:4,k:"pedestrian"},{p:[-67.43,244.22,-67.1,227.34],w:4,k:"pedestrian"},{p:[-398.33,45.58,-343.96,45.4,-339.91,45.56],w:4,k:"pedestrian",s:"paving_stones"},{p:[186.89,59.93,129.66,59.46,60.15,59.25,53.65,59.23,-63.93,59.07,-68.48,58.85,-129.45,58.67,-184.67,58.51,-184.59,43.25,-184.37,3.31,-220.36,3.78,-220.24,-51.69,-221.15,-121.05,-293.69,-122.25,-293.33,-186.74,-293.49,-191.12,-293.68,-268.52,-293.82,-319.03,-288.06,-319.03,-219.33,-319.06,-202.17,-319.07,-112.71,-319.09,-83,-319.1,-67.66,-319.1,-15.82,-319.12,-3.38,-319.12,9.71,-319.12,95.14,-319.16,123.45,-319.17,186.07,-319.18,191.66,-319.18,243,-319.2,279.83,-319.21,317.88,-319.22],w:4,k:"pedestrian"},{p:[-339.91,45.56,-291.76,42.42,-184.59,43.25],w:4,k:"pedestrian"},{p:[279.83,-319.21,281.03,-198.7,281.17,-183.09,281.4,-118.42,281.7,-102.01,282.33,-66.48,282.4,-53.41,282.16,-44.06],w:4,k:"pedestrian"},{p:[-337.94,-338.54,-293.82,-319.03],w:4,k:"pedestrian"},{p:[-3.5,-324.61,-3.38,-319.12],w:4,k:"pedestrian"},{p:[-293.69,-122.25,-292.64,-52.37,-292.61,-43.88,-291.76,42.42],w:4,k:"pedestrian"},{p:[-219.33,-319.06,-219.19,-289.63],w:4,k:"pedestrian"},{p:[-293.33,-186.74,-266.56,-186.94],w:4,k:"pedestrian"},{p:[-266.56,-186.94,-218.36,-186.12,-206.48,-185.91],w:4,k:"pedestrian"},{p:[-220.24,-51.69,-207.53,-51.42],w:4,k:"pedestrian"},{p:[-221.15,-121.05,-211.3,-121.23],w:4,k:"pedestrian"},{p:[-129.67,4.97,-129.45,58.67],w:4,k:"pedestrian"},{p:[129.17,3.45,129.25,13.18,129.66,59.46],w:4,k:"pedestrian"},{p:[-63.93,59.07,-64.2,39.8,-64.38,25.68,-64.48,5.81,-64.82,-6.61],w:4,k:"pedestrian"},{p:[-64.48,5.81,-54.49,5.68],w:4,k:"pedestrian"},{p:[-64.38,25.68,-54.45,25.7],w:4,k:"pedestrian"},{p:[-64.2,39.8,-54.42,39.79],w:4,k:"pedestrian"},{p:[59.67,-4.85,59.69,-2.39,59.65,6.79,59.99,38.63,60.15,59.25],w:4,k:"pedestrian"},{p:[40.36,6.68,59.65,6.79],w:4,k:"pedestrian"},{p:[34.97,-2.27,59.69,-2.39],w:4,k:"pedestrian"},{p:[40.43,38.65,59.99,38.63],w:4,k:"pedestrian"},{p:[278.96,-351.85,279.83,-319.21],w:4,k:"pedestrian"},{p:[186.26,-292.82,186.07,-319.18],w:4,k:"pedestrian"},{p:[257.36,-182.94,281.17,-183.09],w:4,k:"pedestrian"},{p:[95.14,-319.16,95.39,-292.68],w:4,k:"pedestrian"},{p:[-67.06,-225.3,-67.34,-268.97,-67.66,-319.1],w:4,k:"pedestrian"},{p:[-4.41,-234.95,-4,-268.51,-3.38,-319.12],w:4,k:"pedestrian"},{p:[257.36,-182.94,220.87,-183.33,198.8,-183.05],w:4,k:"pedestrian"},{p:[-66.8,191.87,-67.39,150.97,-68.48,58.85],w:4,k:"pedestrian"},{p:[-113.38,-235.13,-113.11,-269.31,-112.71,-319.09],w:4,k:"pedestrian"},{p:[-340.59,150.9,-317.42,150.9,-291.52,150.91,-142.72,150.95,-129.59,150.95,-67.39,150.97,18.03,150.63,54.66,150.48,68.45,150.42,95.54,150.31,129.67,150.17,187.01,149.94,191.24,149.91,187.01,150.15],w:4,k:"pedestrian"},{p:[-291.76,42.42,-291.52,150.91],w:4,k:"pedestrian"},{p:[282.4,-53.41,222.35,-52.82,202.44,-52.61],w:4,k:"pedestrian"},{p:[222.35,-52.82,221.97,-44.11,216.12,-34.35,206.5,-18.25,195.58,-.01,187.69,13.18,186.19,13.18,129.25,13.18],w:4,k:"pedestrian"},{p:[129.66,59.46,129.67,150.17],w:4,k:"pedestrian"},{p:[53.65,59.23,54.66,150.48],w:4,k:"pedestrian"},{p:[-129.45,58.67,-129.59,150.95],w:4,k:"pedestrian"},{p:[281.4,-118.42,221.66,-118.54,203.19,-118.59],w:4,k:"pedestrian"},{p:[222.35,-52.82,221.66,-118.54],w:4,k:"pedestrian"},{p:[221.58,-30.62,216.12,-34.35],w:4,k:"pedestrian"},{p:[211.55,-14.92,206.5,-18.25],w:4,k:"pedestrian"},{p:[68.93,192.72,68.45,150.42],w:4,k:"pedestrian"},{p:[-143.28,191.39,-142.72,150.95],w:4,k:"pedestrian"},{p:[-317.56,190.3,-317.42,150.9],w:4,k:"pedestrian"},{p:[-339.34,-44,-292.61,-43.88],w:4,k:"pedestrian"},{p:[-220.24,-51.69,-292.64,-52.37],w:4,k:"pedestrian",s:"paving_stones"},{p:[-339.28,-122.99,-293.69,-122.25],w:4,k:"pedestrian"},{p:[-338.95,-190.98,-293.49,-191.12],w:4,k:"pedestrian"},{p:[-288.47,-350.41,-288.06,-319.03],w:4,k:"pedestrian"},{p:[-16,-324.61,-15.82,-319.12],w:4,k:"pedestrian"},{p:[9.64,-324.61,9.71,-319.12],w:4,k:"pedestrian"},{p:[192.02,-351.78,191.66,-319.18],w:4,k:"pedestrian"},{p:[-202.2,-350.66,-202.17,-319.07],w:4,k:"pedestrian"},{p:[-83.48,-351,-83,-319.1],w:4,k:"pedestrian"},{p:[123.31,-351.71,123.45,-319.17],w:4,k:"pedestrian"},{p:[317.81,-198.63,281.03,-198.7],w:4,k:"pedestrian"},{p:[317.76,-102.32,281.7,-102.01],w:4,k:"pedestrian"},{p:[317.74,-66.69,282.33,-66.48],w:4,k:"pedestrian"},{p:[-67.06,-225.3,-65.97,-119.85,-65.59,-82.37,-65.27,-50.89,-64.99,-23.33,-64.82,-6.61],w:1.8,k:"footway"},{p:[-4.41,-234.95,-3.23,-119.27],w:1.8,k:"footway"},{p:[59.03,-81.86,-65.59,-82.37],w:1.8,k:"footway"},{p:[59.03,-81.86,59,-53.24,59.17,-23.34,59.67,-4.85],w:1.8,k:"footway"},{p:[56.07,-228.37,55.7,-255.04,95.88,-254.86,119.15,-254.75,186.15,-254.47,220.5,-254.31],w:4,k:"pedestrian"},{p:[95.39,-292.68,95.71,-267.78,95.88,-254.86],w:4,k:"pedestrian"},{p:[119.17,-236.64,119.15,-254.75],w:4,k:"pedestrian"},{p:[220.5,-254.31,220.87,-183.33],w:4,k:"pedestrian"},{p:[186.26,-292.82,186.19,-267.34,186.15,-254.47],w:4,k:"pedestrian"},{p:[192.02,-351.78,191.88,-357.59,191.98,-389.64,192.18,-449.38,192.77,-528.37],w:4,k:"pedestrian"},{p:[-202.2,-350.66,-202.19,-358.87,-202.08,-438.25],w:4,k:"pedestrian"},{p:[-137.31,-350.85,-136.95,-358.32,-136.96,-386.62],w:4,k:"pedestrian"},{p:[-288.47,-350.41,-288.81,-359.41,-289.05,-440.52],w:4,k:"pedestrian"},{p:[-143.28,191.39,-143.25,196.54,-143.31,213.25],w:4,k:"pedestrian"},{p:[96.56,250.13,96.42,227.3],w:4,k:"pedestrian"},{p:[96.46,193.26,95.54,150.31],w:4,k:"pedestrian"},{p:[192.4,199.51,192.34,242.18,192.33,249.96],w:4,k:"pedestrian"},{p:[317.74,-66.69,322.7,-66.88],w:4,k:"pedestrian"},{p:[-394.19,-361.31,-341.81,-360.13,-288.81,-359.41,-202.19,-358.87,-136.95,-358.32,-28.41,-358.01,-4.19,-357.95,23.58,-358.01,113.02,-358.22,123.2,-357.97,191.88,-357.59,242.91,-357.27,278.77,-357.58,322.11,-357.57],w:4,k:"pedestrian"},{p:[-341.81,-360.13,-341.86,-351.63,-341.89,-345.53,-341.93,-339.28],w:4,k:"pedestrian"},{p:[-345.47,194.61,-341.06,194.68,-317.75,195.03,-221.98,195.86,-143.25,196.54,-66.78,197.27,18.19,198,69,198.45,96.46,198.58,181.73,199.41,192.4,199.51],w:4,k:"pedestrian"},{p:[-317.56,190.3,-317.75,195.03,-318.33,236.61,-314.51,244.04,-306.89,252.55],w:4,k:"pedestrian"},{p:[68.93,192.72,69,198.45],w:4,k:"pedestrian"},{p:[-344.74,150.94,-340.59,150.9],w:4,k:"pedestrian"},{p:[-339.34,-44,-343.83,-44.08],w:4,k:"pedestrian"},{p:[-339.28,-122.99,-343.5,-123.31],w:4,k:"pedestrian"},{p:[192.4,199.51,212.44,199.31],w:4,k:"pedestrian"},{p:[212.97,250.02,212.89,242.26,212.44,199.31,212.07,163.71,211.93,149.76,211.76,126.5,210.98,59.6,211.18,25.94,211.37,-6.42,220.14,-9.44,242.94,-17.35,322.77,-45.03],w:4,k:"pedestrian"},{p:[186.89,59.93,210.98,59.6],w:4,k:"pedestrian"},{p:[187.01,150.15,211.93,149.76],w:4,k:"pedestrian"},{p:[221.58,-30.62,242.94,-17.35],w:4,k:"pedestrian"},{p:[322.77,-45.03,322.92,-51.47,322.7,-66.88,322.19,-74.42,321.16,-89.23,322.65,-94.48,322.63,-102.56,322.43,-198.8,322.19,-319.47,322.11,-357.57],w:4,k:"pedestrian"},{p:[317.76,-102.32,322.63,-102.56],w:4,k:"pedestrian"},{p:[317.81,-198.63,322.43,-198.8],w:4,k:"pedestrian"},{p:[317.88,-319.22,322.19,-319.47],w:4,k:"pedestrian"},{p:[278.96,-351.85,278.77,-357.58],w:4,k:"pedestrian"},{p:[211.55,-14.92,211.37,-6.42],w:4,k:"pedestrian"},{p:[-431.56,277.07,-426.95,274.14,-420.17,269.84,-416.35,267.66,-393.43,254.59,-349.32,226.59,-348.93,219.35,-348.46,194.95,-345.47,194.61],w:4,k:"pedestrian"},{p:[-657.38,-191.89,-650.48,-191.88,-633.43,-191.85,-552.42,-191.14,-482.08,-191.35,-455.63,-191.04,-342.6,-190.97],w:4,k:"pedestrian"},{p:[-343.83,-44.08,-410.56,-45.19,-455.84,-45.96,-455.5,-38.11,-552.25,-39.21,-632.37,-38.61],w:4,k:"pedestrian"},{p:[-479.1,195.35,-473.81,189.47,-472.51,183.42,-470.29,169.73],w:4,k:"pedestrian"},{p:[-219.19,-289.63,-218.91,-270,-218.67,-253.95,-130.07,-254.22,-129.98,-235],w:4,k:"pedestrian"},{p:[-218.67,-253.95,-218.36,-186.12],w:4,k:"pedestrian"},{p:[-479.1,195.35,-489.39,198.96,-500.42,198.68,-508.53,194.52,-513.84,185.92,-517.61,175.65,-518.31,169.03],w:4,k:"pedestrian"},{p:[-568.51,168.36,-520.68,169,-518.31,169.03,-470.29,169.73,-435.38,169.46,-345.03,168.71],w:4,k:"pedestrian"},{p:[-459.04,203.18,-463.08,211.78,-464.03,216.49,-464.21,221.22,-462.33,230.53,-457.61,238.8,-450.54,245.19,-446.84,246.85,-441.83,249.08,-432.31,250.09,-422.96,248.09,-414.7,243.3,-408.36,236.2,-404.6,227.64,-403.66,218.34,-405.64,209.21,-410.34,201.12,-417.3,194.84,-425.87,190.99,-435.21,189.94,-444.43,191.78,-452.64,196.33,-459.04,203.18],w:4,k:"pedestrian"},{p:[-435.21,189.94,-435.38,169.46],w:4,k:"pedestrian"},{p:[-420.17,269.84,-426.39,260.98,-432.31,250.09],w:4,k:"pedestrian"},{p:[-338.57,-268.51,-293.68,-268.52],w:4,k:"pedestrian"},{p:[18.03,150.63,18.32,192.4,18.19,198,18.6,215.77],w:4,k:"pedestrian"},{p:[-221.98,195.86,-221.57,212.89],w:4,k:"pedestrian"},{p:[112.59,-389.25,113.02,-358.22],w:4,k:"pedestrian"},{p:[123.31,-351.71,123.2,-357.97],w:4,k:"pedestrian"},{p:[250.23,-449.29,242.91,-357.27],w:4,k:"pedestrian"},{p:[242.91,-357.27,242.71,-351.82],w:4,k:"pedestrian"},{p:[242.71,-351.82,243,-319.2],w:4,k:"pedestrian"},{p:[405.84,-98.05,390.39,-97.13,322.65,-94.48],w:4,k:"pedestrian"},{p:[322.77,-45.03,395.25,-64.97],w:4,k:"pedestrian"},{p:[-349.32,226.59,-350.17,249.92],w:4,k:"pedestrian"},{p:[-343.57,-109.07,-456.02,-107.97,-552.88,-109.26,-633.22,-108.88,-649.37,-108.43,-656.06,-108.24],w:4,k:"pedestrian"},{p:[-221.44,226.87,-221.03,250.87],w:4,k:"pedestrian"},{p:[-142.72,227.19,-142.55,251.44],w:4,k:"pedestrian"},{p:[-66.8,215.17,-66.78,197.27,-66.8,191.87],w:4,k:"pedestrian"},{p:[18.9,227.54,19.26,250.21],w:4,k:"pedestrian"},{p:[96.42,216.47,96.46,198.58,96.46,193.26],w:4,k:"pedestrian"},{p:[362.19,477.86,350.65,442.5,333.26,433.48],w:4,k:"pedestrian"},{p:[389.11,558.06,368.69,560.07],w:4,k:"pedestrian"},{p:[-142.55,251.44,-142.72,263.6],w:1.8,k:"footway"},{p:[-221.03,250.87,-220.94,263.16],w:1.8,k:"footway",s:"paving_stones"},{p:[19.26,250.21,19.61,261.96],w:1.8,k:"footway"},{p:[-350.17,249.92,-360.21,272.71,-372.16,279.16,-384.75,289.8,-395.65,303.96,-404.33,322.41,-406.77,331.44,-409,345.54,-408.82,394.51,-409.22,411.9,-409.55,426.1],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paving_stones"},{p:[237.09,250,237.09,263.04],w:7,k:"tertiary"},{p:[-397.22,465.59,-396.16,436.6,-395.82,412.18,-395.36,360.83,-395.18,346.54,-392.27,329.98,-388.14,321.57],w:7,k:"tertiary",n:"\u0637\u0631\u064A\u0642 \u0642\u0628\u0627\u0621"},{p:[-436.84,418.1,-433.81,415.69,-433.42,412.68,-433.99,408.62,-436.69,405.61,-531.05,403.42],w:8,k:"secondary",n:"Khouzaima Bin Thabit Street"},{p:[-420.17,269.84,-395.65,303.96],w:4,k:"pedestrian"},{p:[-433.42,412.68,-413.78,412.04,-409.22,411.9],w:4,k:"pedestrian"},{p:[-395.82,412.18,-351.71,412.98],w:4,k:"pedestrian"},{p:[-409.22,411.9,-404.04,412.04,-395.82,412.18],w:1.8,k:"footway"},{p:[-469.78,497.88,-446.06,496.17,-410.67,493.62],w:4,k:"pedestrian"},{p:[-205.73,1076.93,-216.94,1048.84,-218.33,1045.2,-228.59,1023.84,-247.15,982.09,-265.66,934.75,-268.7,926.82,-280.67,894.99,-295.84,854.71,-312.01,813.7,-321.22,792.33,-322.44,789.21,-331.27,766.45,-341.76,736.31,-348.75,721.01],w:4,k:"pedestrian",n:"\u062C\u0627\u062F\u0629 \u0642\u0628\u0627\u0621",s:"paved"},{p:[-152.99,556.78,-178.63,574.73],w:3.6,k:"service"},{p:[-343.55,586.76,-262.68,588.23,-188.96,590.3],w:3.6,k:"service"},{p:[203.19,-118.59,191.45,-118.63,156.49,-118.74,130.94,-118.83,106.28,-118.91,79.4,-119,58.89,-119.06,-3.23,-119.27],w:1.8,k:"footway"},{p:[-211.3,-121.23,-198.98,-121.12,-65.97,-119.85,-3.23,-119.27],w:1.8,k:"footway"},{p:[59.03,-81.86,58.89,-119.06],w:1.8,k:"footway"},{p:[-207.53,-51.42,-129.61,-51.13,-65.27,-50.89],w:1.8,k:"footway"},{p:[-64.99,-23.33,11.44,-23.4,59.17,-23.34],w:1.8,k:"footway"},{p:[202.44,-52.61,129.6,-52.93,59,-53.24],w:1.8,k:"footway"},{p:[-570.31,262.92,-570.18,244.08,-569.56,215.74,-568.51,168.36,-567.8,136.1,-569.57,129.46,-572.83,123.96,-573.58,122.7,-580.9,116.25,-593.58,112.49,-644.48,111.66],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0623\u0628\u064A \u0647\u0631\u064A\u0631\u0629"},{p:[-756.13,399.16,-645,320.44],w:1.8,k:"footway"},{p:[-576.61,394.89,-547.1,412.94],w:8,k:"secondary",n:"Al Hassan Ibn Ali Street"},{p:[-576.61,394.89,-565.46,388.78],w:1.8,k:"footway"},{p:[-406.12,-440.59,-480.04,-444.13],w:5,k:"residential"},{p:[555.53,348.08,542.22,334.16],w:1.8,k:"footway"},{p:[-371.14,491.76,-389.08,491.17,-391.29,485.66,-393.18,481.48,-394.81,475.95,-397.22,465.59],w:3,k:"trunk_link"},{p:[24.87,502.53,-85.2,500.51,-125.07,507.01],w:3,k:"trunk_link"},{p:[21.33,525.95,57.11,526.91,71.81,528.64,83.97,533.32],w:3,k:"trunk_link"},{p:[-351.48,320.44,-351.01,340.86,-351.65,407.23,-351.71,412.98,-352.01,482.46],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0623\u0646\u0633 \u0628\u0646 \u0645\u0627\u0644\u0643"},{p:[183.63,743.39,177.83,721.04],w:3.6,k:"service"},{p:[-644.91,265.41,-657.41,265.24],w:5,k:"residential"},{p:[-542.99,285.24,-605.76,322.42],w:3.6,k:"service"},{p:[-622.09,356.05,-612.15,349.18],w:1.8,k:"footway"},{p:[-645,320.44,-634.26,312.53],w:1.8,k:"footway"},{p:[-722.63,241.4,-816.07,240.29],w:4,k:"pedestrian"},{p:[-154.15,263.55,-155.48,343.1],w:4,k:"pedestrian"},{p:[-271.64,342.49,-271.25,262.47],w:4,k:"pedestrian"},{p:[-211.26,406.67,-212.42,342.8],w:4,k:"pedestrian"},{p:[-644.06,168.19,-568.51,168.36],w:4,k:"pedestrian",s:"paving_stones"},{p:[-644.09,215.65,-569.56,215.74],w:4,k:"pedestrian"},{p:[-721.82,168.1,-657.03,167.88],w:4,k:"pedestrian"},{p:[-722.37,217.38,-656.88,215.95],w:4,k:"pedestrian"},{p:[-657.03,167.88,-644.06,168.19],w:1.8,k:"footway",s:"paving_stones"},{p:[-656.88,215.95,-644.09,215.65],w:1.8,k:"footway"},{p:[-813.29,-155.15,-782.28,-154.98,-750.16,-154.78,-723.01,-154.62,-657.48,-154.07],w:4,k:"pedestrian"},{p:[-802.61,-203.96,-781.36,-203.91,-750.62,-203.82,-722.55,-203.74,-657.35,-203.48],w:4,k:"pedestrian"},{p:[-788.66,-253.45,-722.23,-252.47,-657.21,-251.49],w:4,k:"pedestrian"},{p:[-721.68,-299.23,-657.09,-298.68],w:4,k:"pedestrian"},{p:[-862.54,16.91,-818.15,-33.38],w:4,k:"pedestrian"},{p:[-478.73,-529.62,-406.85,-529.55],w:4,k:"pedestrian"},{p:[-480.47,-626.7,-402.72,-625.83],w:4,k:"pedestrian"},{p:[-479.7,-582.29,-410.45,-581.87,-402.79,-581.83],w:4,k:"pedestrian"},{p:[-538.9,-582.77,-479.7,-582.29],w:4,k:"pedestrian"},{p:[-402.72,-621.23,-342.58,-621.57],w:4,k:"pedestrian"},{p:[-274.2,-687.18,-274.37,-645.98,-274.53,-606.03],w:4,k:"pedestrian"},{p:[-105.19,-603.72,-105.18,-532.86],w:4,k:"pedestrian"},{p:[-182.8,-687.31,-182.57,-645.62,-182.35,-604.7],w:4,k:"pedestrian"},{p:[110.65,-450.28,110.95,-438.84,112.59,-389.25],w:5,k:"residential"},{p:[110.65,-450.28,127.25,-450.65,192.18,-449.38],w:5,k:"residential"},{p:[192.18,-449.38,246.54,-449.53,250.23,-449.29],w:5,k:"residential"},{p:[112.59,-389.25,63.65,-389.61,62.66,-437.9,62.21,-458.19],w:3.6,k:"service"},{p:[6.43,-437.53,62.66,-437.9],w:4,k:"pedestrian"},{p:[-79.71,-438.07,-15.51,-437.61],w:4,k:"pedestrian"},{p:[-284.15,342.42,-310.32,307.37,-317.61,299.78,-325.31,295.93,-332.95,296.7,-340.32,300.16,-347.4,306.72,-351.49,314.17,-351.48,320.44],w:7,k:"tertiary"},{p:[-212.63,466.57,-213.35,448.08],w:3,k:"secondary_link"},{p:[-191.24,477.85,-209.12,471.03],w:3,k:"secondary_link"},{p:[-60.72,340.67,-62.14,268.42],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u064A\u0646 \u0628\u0646 \u0639\u0644\u064A"},{p:[-60.72,340.67,80.63,339.03,144.01,338.29],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0645\u0631\u0648 \u0628\u0646 \u0627\u0644\u062C\u0645\u0648\u062D"},{p:[-801,308.2,-723.57,308.33],w:4,k:"pedestrian"},{p:[-722.91,265.91,-657.41,265.24],w:4,k:"pedestrian"},{p:[-379.43,-712.16,-377.13,-694.46],w:13,k:"trunk"},{p:[-307.5,-701.28,-293.83,-702.61,-137.65,-706.24,-91.76,-705.01],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-308.34,-716.12,-357.45,-713.85,-379.43,-712.16,-387.68,-711.53,-499.51,-697.75,-531.21,-691.78,-549.41,-688.42,-565.49,-683.57,-583.46,-677.87,-606.93,-668.46,-635.64,-656.26,-669.96,-633.78,-702.53,-606.17,-710.98,-599,-744.15,-560.49,-749.18,-551.61,-776.19,-504.06,-805.82,-440.54,-823.6,-402.41],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-69.92,708.8,-19.2,682.86],w:1.8,k:"footway",n:"Pedestrian Bridge"},{p:[-19.2,682.86,-.91,690.45],w:1.8,k:"footway"},{p:[-126.67,489.02,-133.58,489.74,-139.96,492.49,-145.21,497.01,-148.83,502.91,-150.5,509.61,-150.07,516.5,-148.59,519.95,-145.8,522.52,-141.47,525.09,-129.03,527.18],w:3,k:"secondary_link"},{p:[-882.88,13.36,-882.29,-.67,-879.96,-56.12,-879.93,-60.42,-876.26,-103.86,-871.92,-133.33,-867.36,-168.56,-863.96,-183.42,-859.54,-202.7,-850.09,-244.39,-837.37,-287.44,-825.97,-322.74,-811.86,-356.95,-768.97,-449.26,-739.15,-506.89,-713.29,-551.39],w:8,k:"secondary"},{p:[-882.99,100.52,-884.27,70.03,-882.88,13.36],w:7,k:"tertiary",s:"asphalt"},{p:[148.03,377.45,156.27,351.81],w:3.6,k:"service"},{p:[132.7,376.13,123.15,401.36,109.58,438.7,99.64,474.91,94.07,494.98,83.97,533.32],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0623\u0645 \u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646 \u0639\u0627\u0626\u0634\u0629",s:"asphalt"},{p:[-82.21,-733.86,-309.8,-731.08,-333.28,-730.51,-364.2,-726.92,-458.18,-715.99],w:8,k:"secondary",s:"asphalt"},{p:[347.02,532.29,402.42,529.03,411.35,527.27,431.54,523.29,441.33,521,445.39,513.18,445.59,509.74,445.27,506.01,440.93,496.7,435.34,494.41,428.96,492.25,408.01,496.88,361.21,506.99,322.1,505.22],w:8,k:"secondary"},{p:[542.22,334.16,550.02,325.85,559.56,317.42],w:1.8,k:"footway"},{p:[224.66,163.58,226.65,151.82],w:3,k:"steps"},{p:[219.71,121.62,219.89,94.36],w:3,k:"steps"},{p:[220.64,26.04,222.71,48.72],w:3,k:"steps"},{p:[222.71,48.72,222.89,70.21,222.88,84.06,219.89,94.36],w:1.8,k:"footway"},{p:[226.65,151.82,225.89,93.99,222.88,84.06],w:1.8,k:"footway"},{p:[220.64,26.04,218.42,26.02,211.18,25.94],w:4,k:"pedestrian"},{p:[224.66,163.58,212.07,163.71],w:4,k:"pedestrian"},{p:[219.71,121.62,219.31,124.83,211.76,126.5],w:4,k:"pedestrian"},{p:[324.58,250.71,324.28,231.13,324.33,225,264.93,163.93,240.24,158.95],w:3.6,k:"service"},{p:[-222.24,-802.35,-194.06,-799.78],w:3.6,k:"service"},{p:[-213.81,-818.37,-213.51,-808.16],w:5,k:"residential"},{p:[324.28,231.13,241.42,230.88],w:3.6,k:"service"},{p:[-462.34,255.76,-455.74,251.59,-453.55,250.2,-446.84,246.85],w:4,k:"pedestrian"},{p:[-569.56,215.74,-521.59,216.59,-493.7,217.09,-464.03,216.49],w:4,k:"pedestrian"},{p:[-403.66,218.34,-348.93,219.35],w:4,k:"pedestrian"},{p:[260.89,-532.32,265.57,-580.51,267.95,-604.99,273.59,-615.7,286.37,-623.94],w:5,k:"residential",s:"asphalt"},{p:[-303.11,-481.82,-302.27,-535.84],w:4,k:"pedestrian"},{p:[-182.57,-645.62,-242.09,-646.02,-241.65,-605.34],w:4,k:"pedestrian"},{p:[-242.09,-646.02,-266.67,-645.99,-274.37,-645.98],w:4,k:"pedestrian"},{p:[-303.68,-440.46,-303.29,-468.69],w:3.6,k:"service"},{p:[-654.66,-23,-653.59,27.52,-654.72,30.58],w:7,k:"tertiary",n:"\u0634\u0627\u0631\u0639 \u0633\u0639\u064A\u062F \u0628\u0646 \u0632\u064A\u062F \u0627\u0644\u0642\u0631\u0634\u064A"},{p:[-654.66,-23,-725.13,-21.82,-796.19,-21.89,-807.07,-24.87,-814.4,-29.59,-818.15,-33.38,-822.01,-37.29,-824.11,-47.17,-825.82,-59.38,-821.77,-91.77,-813.29,-155.15,-806.02,-193.8,-802.61,-203.96,-795.81,-231.17,-788.66,-253.45,-776.66,-290.79,-771.22,-300.17,-761.22,-305.84,-721.63,-304.21],w:5,k:"residential",n:"Salman the Persian Street"},{p:[-406.01,-361.44,-394.19,-361.31,-396.3,-482.48],w:5,k:"unclassified"},{p:[-396.3,-482.48,-397.07,-537.26],w:5,k:"unclassified"},{p:[-396.3,-482.48,-406.66,-482.88],w:1.8,k:"footway"},{p:[-406.66,-482.88,-479.42,-484.65],w:4,k:"pedestrian"},{p:[-402.79,-581.83,-342.2,-582.33],w:4,k:"pedestrian"},{p:[-667.37,50.66,-660.88,54.49,-658.72,56.31,-654.66,58,-649.8,58.74,-641.22,57.2,-635.83,54.25,-633.46,50.41,-632.62,46.4,-633.15,43.29,-633.7,40.69,-635.5,37.03,-638.93,32.49,-646.48,29.44,-654.72,30.58,-658.71,33.62,-664.2,36.26],w:5,k:"residential",s:"asphalt"},{p:[-303.29,-468.69,-303.11,-481.82,-396.3,-482.48],w:4,k:"pedestrian"},{p:[310.25,504.51,293.58,481.74],w:3.6,k:"service"},{p:[-284.15,342.42,-227.32,421.9],w:1.8,k:"footway"},{p:[-686.36,333.55,-686.98,309.52],w:3.6,k:"service"},{p:[-517.89,363.65,-510.44,361.75,-429.64,313.44,-422.99,306.14,-420.39,297.54,-422.94,289.27,-427.95,283.54,-431.56,277.07,-436.39,269.72,-447.06,257.7,-453.79,255.22,-462.34,255.76,-526.48,290.34,-530.7,293.99,-532.87,298.3,-533.31,303.79],w:5,k:"residential",n:"Muslim Ibn Hani Street"},{p:[-547.83,471.26,-476.93,470.98,-414.58,471.39,-410.36,471.42],w:4,k:"pedestrian"},{p:[-923.71,176.33,-913.02,184.55,-899.01,187.15,-885.71,183.54,-877.97,175.49],w:7,k:"tertiary"},{p:[-879.93,-60.42,-886.88,-69.88,-898.75,-75.74,-913.84,-73.48,-925.74,-64.86],w:7,k:"tertiary"},{p:[-919.73,-108.14,-910.7,-100.56,-897.86,-95.93,-886.08,-97.53,-876.26,-103.86],w:7,k:"tertiary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"paving_stones"},{p:[138.62,498.98,129.8,503.47,123.87,507.68,121.61,511,120.9,516.11,122.29,522.02,125.99,526.64,135.53,532.74],w:3,k:"secondary_link"},{p:[200.84,267.4,200.82,262.72,200.75,249.98],w:1.8,k:"footway"},{p:[168.82,262.75,168.58,250],w:1.8,k:"footway"},{p:[82.44,262.45,82.38,250.14],w:1.8,k:"footway"},{p:[82.44,262.45,80.63,339.03],w:4,k:"pedestrian"},{p:[-161.02,263.51,-160.9,251.3],w:1.8,k:"footway"},{p:[166.56,532.9,167.64,500.22],w:1.8,k:"footway"},{p:[263.84,533.39,288.55,556.18],w:3.6,k:"service"},{p:[271.31,533.44,295.82,554.64],w:3.6,k:"service"},{p:[278.8,533.47,303.93,554.48],w:3.6,k:"service"},{p:[175.56,632.01,178.23,605.86,303.04,583.57,307.94,604.32,370.53,606.63],w:5,k:"residential"},{p:[46.74,624.32,66.04,579.02,90.56,542.98,98.79,540.19,166.64,539.07],w:1.8,k:"footway"},{p:[166.56,532.9,166.64,539.07],w:1.8,k:"footway"},{p:[346.58,516.08,280.25,514.71],w:13,k:"trunk",n:"\u0627\u0644\u062F\u0627\u0626\u0631\u064A \u0627\u0644\u0623\u0648\u0644 - \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644"},{p:[-563.02,-669.5,-565.49,-683.57],w:1.8,k:"footway"},{p:[-500.68,526.06,-501.16,498.61],w:1.8,k:"footway"},{p:[-477.01,497.49,-476.99,490.13],w:5,k:"residential"},{p:[-695.42,505.13,-717.47,508.46],w:8,k:"secondary"},{p:[-374.76,526.58,-367.09,542.09,-362.17,547.4,-321.43,547.66,-305.16,528.89],w:3.6,k:"service"},{p:[-106.23,672.97,-79.92,653.04,-73.24,645.78,-65.45,641.55],w:1.8,k:"footway"},{p:[-13.46,833.76,-10.21,854.05,-1.99,876.28,1.51,884.12,5.1,893.6,11.48,906.29,19.63,918.68,37.61,937.48,50.68,949.34,70.81,965.5,109.5,993.22,125.29,1004.06,153.55,1024.23,170.46,1036.32,198.99,1056.03,212.94,1067.54,250.53,1092.38,260.59,1099.35,292.32,1120.87,312.06,1135.3,342.29,1157.24,420.08,1213.45,463.9,1245.88,499.05,1270.54,516.88,1283.09,557.06,1312.37,603.16,1348,665.38,1396.88,679.36,1408.72,697.67,1423.55,716.49,1439.98,741.49,1462.51,756.13,1477.43,777.69,1503.76,789.04,1517.48,795.26,1524.67,807.23,1540.91,816.43,1554.58,824.88,1567.84,840.5,1598.08,851.53,1623.19,884.78,1692.22,890.45,1705.96,898.66,1721.73,904.2,1732.7,933.04,1790.62,957.77,1840.35,1001.55,1933.2,1013.34,1958.22,1025.49,1983.11,1033.39,2000.35,1047.22,2033.33,1055.68,2050.65,1057.05,2053.75,1093.42,2135.79,1116.81,2183.93,1143.34,2247.02,1163.61,2291.7,1170.84,2308.11,1187.04,2343.95,1246.13,2472.45,1255.38,2492.75,1288.12,2564.59,1306.5,2607.34,1324.59,2643.43,1337.1,2670.96,1352.32,2704.99,1368.08,2742.25,1395.26,2805.97,1450.6,2925.84],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0623\u0645\u064A\u0631 \u0639\u0628\u062F \u0627\u0644\u0645\u062D\u0633\u0646",s:"asphalt"},{p:[-152.99,556.78,-144.37,563.42,-133.61,575.34,-123.35,589.03,-99.26,627.83,-84.2,647.49],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-84.2,647.49,-79.92,653.04,-66.04,670.05,-48.18,697.17,-35.58,725.66,-28.45,748.86,-26.67,756.67,-22.72,776.19,-18.72,797.65,-13.46,833.76],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-39.47,693,-47.29,680.01,-58.4,665.01,-73.24,645.78,-92.74,623.22,-99.46,611.83,-107.15,600,-120.62,577.36,-127.8,567.07,-139.07,553.75],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-139.07,553.75,-155.12,539.86,-168.97,527.85,-173.96,522.5,-199.14,486.07,-209.12,471.03,-212.63,466.57,-259.15,395.94,-263.26,390.31],w:11,k:"primary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0627\u0645\u064A\u0631 \u0639\u0628\u062F\u0627\u0644\u0645\u062D\u0633\u0646 \u0628\u0646 \u0639\u0628\u062F\u0627\u0644\u0639\u0632\u064A\u0632"},{p:[-515.45,-705.79,-533.78,-711.14,-545.73,-716.15,-554.83,-725.94,-561,-738.57],w:3,k:"secondary_link"},{p:[-371.44,-740,-364.2,-726.92],w:5,k:"residential"},{p:[-763.53,507.46,-761.28,512.84,-757.01,516.99,-748.11,523.31,-733.09,529.38,-721.62,532.22,-691.36,537.46,-669.22,539.23,-652.68,538.73,-638.68,535.69,-613.21,530.66],w:5,k:"unclassified"},{p:[-763.53,507.46,-746.71,516.22,-704.4,528.68],w:8,k:"secondary"},{p:[-661.37,642.96,-676,599.58,-673.65,596.29,-669.96,596.57,-659.83,624.1,-659.67,641.99],w:3.6,k:"service"},{p:[492.91,357.56,466.29,354.33],w:3.6,k:"service"},{p:[259.4,313.52,259.19,355.76,258.79,440.25,258.55,491.04],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u062C\u0639\u0641\u0631 \u0628\u0646 \u0627\u0628\u0649 \u0637\u0627\u0644\u0628"},{p:[332.28,314.59,259.4,313.52],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0644\u0647 \u0628\u0646 \u0631\u0648\u0627\u062D\u0629"},{p:[-136.88,-395.51,-136.46,-437.86],w:4,k:"pedestrian"},{p:[-280.67,894.99,-235.64,875.68,-175.04,848.29,-129.26,828.05],w:5,k:"residential"},{p:[-547.1,412.94,-513.55,417.73,-476.74,417.65,-436.84,418.1],w:8,k:"secondary",n:"Khouzaima Bin Thabit Street"},{p:[-531.05,403.42,-544.19,399.15,-565.46,388.78,-586.16,374.55,-612.15,349.18],w:8,k:"secondary",n:"\u0634\u0627\u0631\u0639 \u0627\u0644\u062D\u0633\u0646 \u0628\u0646 \u0639\u0644\u0649"},{p:[91.97,625.13,90.8,691.14],w:3.6,k:"service"},{p:[332.92,400.3,332.28,314.59],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0627\u0628\u0649 \u0633\u0639\u064A\u062F \u0627\u0644\u062E\u062F\u0631\u0649"},{p:[-54.45,25.7,-14.02,25.57],w:1.8,k:"footway"},{p:[119.17,-236.64,119.46,-123.3],w:1.8,k:"footway"},{p:[79.31,-123.37,106.28,-123.32,119.46,-123.3],w:1.8,k:"footway"},{p:[119.46,-123.3,131.04,-123.32,156.58,-123.37],w:1.8,k:"footway"},{p:[106.28,-123.32,106.28,-121.66,106.28,-118.91],w:1.8,k:"footway"},{p:[79.31,-123.37,79.34,-121.62,79.4,-119],w:1.8,k:"footway"},{p:[131.04,-123.32,131.01,-121.72,130.94,-118.83],w:1.8,k:"footway"},{p:[156.58,-123.37,156.51,-121.65,156.49,-118.74],w:1.8,k:"footway"},{p:[-6.87,36.8,-6.98,39.24],w:1.8,k:"footway"},{p:[-14.02,25.57,-12.51,25.56,-6.95,25.51,-6.87,36.8],w:1.8,k:"footway"},{p:[-441.63,798.82,-392.68,791.7],w:5,k:"residential"},{p:[-347.29,797.03,-322.44,789.21],w:4,k:"pedestrian"},{p:[-882.29,-.67,-868.56,13.52,-862.54,16.91,-850.23,23.83,-832.26,26.8,-794.82,26.24,-653.59,27.52],w:4,k:"pedestrian"},{p:[-882.29,-.67,-931.52,-.94],w:4,k:"pedestrian"},{p:[-825,119.03,-872.09,86.85],w:3.6,k:"service"},{p:[-882.99,100.52,-929.4,101.93],w:4,k:"pedestrian",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644"},{p:[-863.96,-183.42,-904.19,-189.52],w:4,k:"pedestrian"},{p:[-59.61,550.31,-38.2,550.72,-31.05,550.87,52.25,552.46,54.73,556.93,48.18,569.38,41.38,582.3,34.49,595.38,24.9,613.63,22.5,618.18,15.84,626.04,11.39,631.29,9.92,633.02,3.06,641.11,-3.05,651.86,-15.77,674.2,-18.38,674.23,-34.59,652.19,-47.44,634.72,-60.33,617.19,-69,605.4,-68.17,597.83,-66.35,581.1,-64.91,567.88,-63.59,555.85,-59.61,550.31],w:3.6,k:"service"},{p:[-64.91,567.88,48.18,569.38],w:3.6,k:"service"},{p:[-66.35,581.1,41.38,582.3],w:3.6,k:"service"},{p:[-68.17,597.83,34.49,595.38],w:3.6,k:"service"},{p:[-60.33,617.19,24.9,613.63],w:3.6,k:"service"},{p:[-47.44,634.72,9.92,633.02],w:3.6,k:"service"},{p:[-34.59,652.19,-3.05,651.86],w:3.6,k:"service"},{p:[-38.2,550.72,-26.14,532.83],w:3.6,k:"service"},{p:[-31.05,550.87,-18.6,532.86],w:3.6,k:"service"},{p:[17.61,653.38,15.84,626.04],w:3.6,k:"service"},{p:[12.75,660.68,11.39,631.29],w:3.6,k:"service"},{p:[64.44,599.83,69.37,589.23,80.45,572.24,86.85,564.61,95.64,554.16,98.5,552.38,105.89,547.77,113.28,547.5,117.39,552.39,123.27,608.26,111.97,607.48,105.35,607.03,92.63,605.76,74.29,603.91,64.44,599.83],w:3.6,k:"service"},{p:[98.5,552.38,105.35,607.03],w:3.6,k:"service"},{p:[86.85,564.61,92.63,605.76],w:3.6,k:"service"},{p:[138.58,583.22,270.71,559.87,274.11,559.27,288.55,556.18,295.82,554.64,297.8,554.22,303.93,554.48,305.86,554.57,307.8,564.68,305.34,569.21,287.8,574.78,230.08,585.93,163.73,596.81,140.79,600.57,138.58,583.22],w:3.6,k:"service"},{p:[136.32,565.56,228.01,550.39,232.19,549.69,267.44,552.65,270.71,559.87],w:3.6,k:"service"},{p:[135,555.27,136.93,550.73,143.78,548.12,228.01,550.39],w:3.6,k:"service"},{p:[138.58,583.22,136.32,565.56,135,555.27],w:3.6,k:"service"},{p:[307.8,564.68,321.3,564.32],w:3.6,k:"service"},{p:[321.3,564.32,322.18,555.27,333.93,555.06,351.82,554.75,354.46,586.63,339.37,588.37,335.81,585.22,332.88,582.62,321.48,583.14,321.3,564.32],w:3.6,k:"service"},{p:[333.93,555.06,335.81,585.22],w:3.6,k:"service"},{p:[140.79,600.57,142.9,614.16,160.77,610.91,165.88,609.98,163.73,596.81],w:3.6,k:"service"},{p:[160.77,610.91,165.7,631.2],w:3.6,k:"service"},{p:[165.88,609.98,170.82,631.62],w:3.6,k:"service"},{p:[344.51,706.92,347.42,718.7],w:8,k:"secondary"},{p:[-222.58,642.37,-200.67,636.35,-180.22,642.67,-166.17,650.52,-151.75,658.22,-106.23,672.97,-83.81,680.63,-72.67,686.83,-48.18,697.17],w:5,k:"residential"},{p:[-588.09,-573.45,-587.93,-558.62,-559.4,-408.11,-549.18,-376.97,-540.5,-357.28],w:5,k:"unclassified",n:"Al Saydah Khadija Street"},{p:[-713.29,-551.39,-690.59,-580.29,-667.33,-603.25,-632.64,-628.79,-619.12,-636.69,-615.7,-638.18,-598.86,-645.28,-575.61,-652.72,-541.31,-658.17,-478.08,-666.3,-409.51,-673.63,-386.87,-676.24,-360.6,-679.12,-274.2,-687.18,-224.64,-688.52,-182.8,-687.31,-135.51,-686.46,-89.84,-685.63],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0644\u0643 \u0641\u064A\u0635\u0644",s:"asphalt"},{p:[-588.09,-573.45,-580.14,-563.26,-548.72,-414.4,-538.45,-381.43],w:5,k:"unclassified",s:"asphalt"},{p:[-59.61,550.31,-102.86,548.69,-108.69,550.29,-109.89,553.69,-69,605.4],w:3.6,k:"service"},{p:[112.59,-389.25,191.98,-389.64],w:4,k:"pedestrian"},{p:[-129.67,4.97,-129.61,-51.13],w:1.8,k:"footway"},{p:[129.17,3.45,129.6,-52.93],w:1.8,k:"footway"},{p:[-199.05,-118.54,-198.98,-121.12],w:1.8,k:"footway"},{p:[191.45,-118.63,191.54,-115.79],w:1.8,k:"footway"},{p:[40.36,6.68,37.52,6.72,37.97,34.77],w:1.8,k:"footway"},{p:[34.97,-2.27,11.06,-2.07,11.19,-9.05,11.44,-23.4],w:1.8,k:"footway"},{p:[-12.51,28.33,-12.51,30.81],w:3,k:"steps"},{p:[-12.51,28.33,-12.51,25.56],w:1.8,k:"footway"},{p:[-317.65,254.38,-314.18,268.51],w:1.8,k:"footway"},{p:[-345.04,266.73,-351.28,268.95,-354.99,270.08,-360.21,272.71],w:3.6,k:"service"},{p:[-347.45,278.78,-355.39,282.4,-363.4,288.6,-372.86,295.65,-380.11,304.32,-388.44,316.93,-392.27,329.98],w:5,k:"residential"},{p:[-147.79,406.24,-75.25,405.54],w:4,k:"pedestrian"},{p:[-202.08,-438.25,-201.21,-534.31],w:4,k:"pedestrian"},{p:[-154.6,-437.96,-155.01,-533.61],w:4,k:"pedestrian"},{p:[75.69,-605.76,75.67,-530.14],w:4,k:"pedestrian"},{p:[146.07,-606.97,146.06,-529.07],w:4,k:"pedestrian"},{p:[188.61,-580.43,265.57,-580.51],w:4,k:"pedestrian"},{p:[-341.93,-339.28,-338.32,-338.61,-337.94,-338.54],w:4,k:"pedestrian"},{p:[-341.93,-339.28,-342.29,-268.49],w:4,k:"pedestrian"},{p:[-342.29,-268.49,-338.57,-268.51],w:4,k:"pedestrian"},{p:[-342.29,-268.49,-342.6,-190.97,-343.5,-123.31,-343.57,-109.07,-343.83,-44.08,-343.92,17.83,-343.96,45.4,-344.74,150.94,-345.03,168.71,-345.47,194.61],w:4,k:"pedestrian"},{p:[-484.27,-320.72,-342.29,-268.49],w:4,k:"pedestrian",s:"concrete:plates"},{p:[-341.89,-345.53,-409.34,-346.44,-409.51,-325.66,-484.51,-326.59,-492.33,-326.47,-514.99,-326.96,-552.41,-339.96,-633.46,-339.51],w:4,k:"pedestrian",s:"paving_stones"},{p:[-633.46,-339.51,-632.94,-251.23,-633.43,-191.85,-633.22,-108.88,-632.37,-38.61],w:4,k:"pedestrian"},{p:[-455.84,-45.96,-456.02,-107.97,-455.63,-191.04],w:4,k:"pedestrian"},{p:[-484.51,-326.59,-484.27,-320.72,-483.37,-249.67,-482.08,-191.35],w:4,k:"pedestrian"},{p:[-483.37,-249.67,-552.12,-250.29,-632.94,-251.23],w:4,k:"pedestrian",s:"concrete:plates"},{p:[-552.41,-339.96,-552.12,-250.29,-552.42,-191.14,-552.88,-109.26,-552.25,-39.21],w:4,k:"pedestrian"},{p:[-633.46,-339.51,-650.74,-339.38,-656.98,-339.33],w:4,k:"pedestrian",s:"concrete:plates"},{p:[-632.94,-251.23,-650.58,-251.3,-657.21,-251.49],w:4,k:"pedestrian"},{p:[-632.37,-38.61,-648.52,-38.23,-654.98,-38.07],w:4,k:"pedestrian"},{p:[-135.51,-686.46,-136.33,-604.18],w:4,k:"pedestrian"},{p:[-199.35,-605.24,-199.66,-593.6],w:4,k:"pedestrian"},{p:[-200.86,-544.1,-201.21,-534.31],w:4,k:"pedestrian"},{p:[-342.6,-190.97,-338.95,-190.98],w:4,k:"pedestrian"},{p:[235.61,70.12,231.57,70.11,222.89,70.21],w:1.8,k:"footway"},{p:[65.37,765.7,66.7,777.03],w:8,k:"secondary"},{p:[-74.8,465.74,-132.05,465.11,-140.83,463.35,-145.41,460.53],w:5,k:"residential",n:"Sawadah Bint Zimaah"},{p:[50.47,-677.88,111.05,-667.64,175.72,-653.31,213.2,-642.67,286.37,-623.94],w:8,k:"secondary"},{p:[177.97,-602.31,188.75,-616.51],w:1.8,k:"footway"},{p:[239.11,-723.23,243.36,-745.77],w:1.8,k:"footway"},{p:[-242.72,-767,-239.05,-769.98,-249.19,-784.39],w:1.8,k:"footway"},{p:[-266.67,-645.99,-266.38,-654.57],w:1.8,k:"footway"},{p:[-6.49,-543.6,-7.01,-735.18],w:4,k:"pedestrian",s:"paving_stones"},{p:[-15.51,-437.61,-5.19,-437.59,6.43,-437.53],w:4,k:"pedestrian"},{p:[-4.19,-357.95,-5.19,-437.59,-6.18,-518.48],w:4,k:"pedestrian",n:"Kind Fahd Road"},{p:[-6.18,-518.48,-6.34,-531.16,-6.49,-543.6],w:1.8,k:"footway",s:"paving_stones"},{p:[-105.19,-603.72,-18.95,-603.78],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0631\u062D\u0645\u0646 \u0628\u0646 \u0639\u0648\u0641"},{p:[-155.51,-604.46,-136.33,-604.18,-105.19,-603.72],w:5,k:"residential",n:"\u0634\u0627\u0631\u0639 \u0639\u0628\u062F\u0627\u0644\u0631\u062D\u0645\u0646 \u0628\u0646 \u0639\u0648\u0641"},{p:[-524.73,61.44,-524.51,82.39,-572.83,123.96],w:1.8,k:"footway"},{p:[-25.22,-764.8,-34.92,-753.37,-46,-744.39,-59.41,-738.25,-82.21,-733.86],w:8,k:"secondary",s:"asphalt"},{p:[365.05,526.02,411.35,527.27,436.75,527.95,622.24,529.9,737.31,541.91,773.6,540.44,812.56,537.21,827.08,533.48,829.05,527.85,819.17,523.91],w:13,k:"trunk",s:"asphalt"},{p:[819.17,523.91,763.41,528.02,746.28,525.55,719.11,526.02,625.86,516.72,494.69,511.73,445.39,513.18,346.58,516.08],w:13,k:"trunk",s:"asphalt"},{p:[763.41,528.02,741.26,505.28,715.85,480.46,671.58,432.93,667.58,425.95],w:8,k:"secondary"},{p:[632.72,369.01,628.03,366.05,622.64,364.76,617.12,365.27,612.05,367.51,607.98,371.25,604.43,377.28,603.53,381.55,603.7,387.13,604.98,394.3,615.63,408.68,627.82,421.95,640.16,433.73,650.02,435.63,656.86,434.68,662.62,430.65,667.58,425.95,669.96,413.66,665.98,403.88,644.42,380.26,636.96,372.79,632.72,369.01],w:8,k:"secondary"},{p:[779.6,-99.95,532.29,-86.14,323.42,-74.49,322.19,-74.42],w:4,k:"pedestrian"},{p:[-504.28,-708.04,-497.93,-728.17],w:5,k:"residential",n:"Said Ibn Al Mousayeb"},{p:[-497.93,-728.17,-492.33,-718.95,-486.25,-711.22],w:5,k:"residential",n:"Said Ibn Al Mousayeb"},{p:[-497.93,-728.17,-454.1,-817.65,-463.71,-957.42,-468.71,-1030.03,-458.76,-1151.12],w:5,k:"residential",n:"Said Ibn Al Mousayeb"},{p:[-288,-759.12,-273.56,-808.25,-249.82,-856.99,-246.1,-882.98,-237.93,-916.27,-245.08,-1092.99,-280.92,-1261.96,-278.41,-1356.25],w:5,k:"residential",n:"Safiya Bint Abs Al Moutalib"},{p:[-653.89,-626.73,-632.64,-628.79],w:3,k:"trunk_link",s:"asphalt"},{p:[111.97,607.48,111.62,626.75],w:3.6,k:"service"},{p:[638.18,495.65,597.42,499.98,533.28,501.59,494.69,511.73],w:8,k:"secondary",n:"Ali Bin Abi Talib (Awali Nazil)"},{p:[378.14,-634.56,381.47,-628.79,381.55,-625.2,379.87,-621.6,373.02,-616.88],w:3,k:"trunk_link"},{p:[-389.08,491.17,-392.79,494.64,-394.67,498.22,-395.43,501.59,-395.76,506.18,-395.63,509.9,-394.95,512.53,-393.79,514.68,-392.07,516.66],w:3,k:"trunk_link",n:"\u0637\u0631\u064A\u0642 \u0642\u0628\u0627\u0621"},{p:[-570.31,262.92,-564.07,263.92,-556.51,265.12,-546.93,267.27,-534.68,269.13],w:4,k:"pedestrian"},{p:[-532.05,129.1,-569.57,129.46],w:5,k:"residential"},{p:[-322.12,255.13,-324.69,243.86],w:3.6,k:"service"},{p:[-533.41,373.06,-517.89,363.65],w:5,k:"residential",n:"Muslim Ibn Hani Street"},{p:[-565.48,61.44,-565.4,51.91,-565.29,38.29,-565.21,28.05],w:1.8,k:"footway"},{p:[-485.58,61.57,-485.55,52.16,-485.49,38.57,-485.45,28.37],w:1.8,k:"footway"},{p:[-857.88,73.19,-872.09,86.85,-882.99,100.52],w:4,k:"pedestrian",n:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0633\u0644\u0627\u0645",s:"paving_stones"},{p:[650.02,435.63,658.71,438.78,664.21,442.29,725.51,506.71,728.1,513.28,725.23,522.42,719.11,526.02],w:3,k:"trunk_link"},{p:[653.04,619.28,718.37,767.29,774.05,854.18,779.72,863.8,802.25,896.05],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0639\u0644\u064A \u0627\u0628\u0646 \u0637\u0627\u0644\u0628"},{p:[431.54,523.29,436.75,527.95,477.7,539.58,518.14,545.86,611.33,542.43,626.29,546.43,636.06,559.57,653.04,619.28],w:8,k:"secondary",n:"\u0637\u0631\u064A\u0642 \u0639\u0644\u064A \u0627\u0628\u0646 \u0637\u0627\u0644\u0628"},{p:[-672.29,-314.42,-337.94,-338.54,-206.48,-185.91],w:1.8,k:"footway"}],water:[],parks:[{p:[339.36,233.03,339.19,205.34,320.42,205.66,299.12,161.56,293.28,155.24,288.11,146.2,258.69,139.73,247.12,136.69,231.5,133.29,231.65,-4.11,316.6,-30.67,378.64,-51.29,420.84,-62.71,565.74,-72.87,750.98,-86.09,784.08,-87.25,790.66,-85.28,795.48,-82.66,800.74,-79.47,803.6,-73.46,807.03,-67,806.45,-63.35,806.6,-34.1,805.47,-12.72,803.2,10.22,799.38,34.28,792.15,66.49,782.8,99.13,765.54,143.15,745.85,182.06,720.17,219.43,687.41,262.74,670.82,281.43,638.95,314.18,615.05,336.83,605.51,330.63,541.43,278.16,515.13,257.63,491.08,242.51,471.55,238.01,444.29,234.37],k:"cemetery",n:"\u0645\u0642\u0628\u0631\u0629 \u0628\u0642\u064A\u0639 \u0627\u0644\u063A\u0631\u0642\u062F"},{p:[-711.8,462.74,-660.67,494.38,-688.05,493.28,-722.98,479.95],k:"grass"},{p:[-722.42,534.63,-697.55,539.91,-719.34,554.61,-722.7,553.23,-725.22,550.73],k:"grass"},{p:[-404.33,221.22,-399.58,220.39,-399.86,226.36,-400.97,231.49,-403.2,237.04,-406.28,242.17,-410.34,247.04,-415.5,250.77,-421.37,253.14,-428.08,255.07,-429.48,250.36,-422.34,248.14,-417.18,245.92,-412.57,242.17,-408.66,237.32,-406.28,232.87,-404.6,227.46],k:"grass"},{p:[-458.81,206.93,-455.04,209.42,-456.85,212.48,-458.39,217.47,-458.95,222.33,-457.97,227.32,-456.58,231.49,-454.63,234.54,-457.97,237.32,-460.21,233.29,-461.88,229.27,-462.58,225.11,-463.15,218.99,-462.45,213.59,-460.77,209.84],k:"grass"},{p:[-290.81,539.77,-223.37,542.25,-191.64,554.16,-175.9,569.04,-194.39,574.26,-203.38,564.59,-274.82,563.1],k:"grass"},{p:[-275.18,431.58,-251.97,456.43,-276.08,456.05],k:"grass"},{p:[-183.09,475.93,-161.93,476.42,-161.6,481.19,-178.46,478.06],k:"grass"},{p:[-461.11,475.16,-426.05,475.16,-426.05,489.39,-460.78,490.23],k:"grass"},{p:[-839.94,-217.2,-822.37,-214.39,-822.37,-205.36,-826.13,-207.07,-828.01,-209.87,-830.36,-209.25,-833.34,-211.12,-836.48,-208.63,-841.34,-208.31],k:"grass"},{p:[-340.59,642.85,-324.56,643.03,-325.51,657.44,-322.46,665.98,-340.02,674.7,-346.13,660.86],k:"grass"},{p:[-181.7,620.41,-169.28,603.55,-172.38,596.67,-155.65,595.95,-133.68,625.15,-208.95,629.42,-217.79,626.81,-224.96,621.59],k:"grass"},{p:[-326.41,556.77,-307.54,541.85,-293.03,561.36,-293.67,563.15,-345.02,562.51,-344.89,558.68],k:"grass"},{p:[-310.05,640.92,-292.37,641.4,-288.78,646.15,-310.52,659.44],k:"grass"},{p:[-263.27,572.4,-256.62,572.66,-256.48,576.8,-209.79,577.89,-209.93,573.21,-206.61,573.36,-198.43,582.99,-198.43,585.19,-199.4,586.56,-200.65,587.39,-207.85,587.11,-207.71,581.75,-251.49,580.92,-251.49,585.87,-254.13,585.87],k:"grass"},{p:[-250.25,591.11,-243.04,591.11,-243.18,595.1,-192.89,596.89,-193.03,592.49,-190.4,592.34,-181.39,602.53,-182.09,604.45,-183.47,605.56,-190.81,605.43,-191.08,600.33,-238.61,599.5,-238.47,604.19,-241.38,603.63],k:"grass"},{p:[-466.55,-307.51,-417.41,-290.77,-418.28,-251.55,-473.3,-252.35,-482.05,-299.89],k:"garden"}],trees:[[291.64,492.6],[305.86,488.32],[306.24,492.98],[-837.11,-213.61],[-830.99,-212.83],[-673.15,491.45],[-706.12,483.71],[-715.42,473.24],[-10.63,804.86],[-3.84,822.77],[-702.56,479.35],[-4.85,827.97],[-.95,826.88],[-10.01,812.45],[-6.81,810.75]],rail:[],areas:[{p:[-401.99,331.81,-403.51,340.03,-404.87,521.98,-397.78,537.79,-379.01,537.34,-352.95,563.95,-350.08,626.62,-284.28,629.89,-267.21,650.04,-359.86,707.14,-378.23,712.53,-391.2,675.21,-401.8,668.2,-427.87,671.47,-434.8,625.58,-468.46,629.19,-470.43,531.51,-454.59,529.71,-446.01,521.34,-446.07,492.2,-423.64,491.82,-423.36,476.36,-414.65,476.4,-413.33,378.49,-411.99,331.1],k:"pedestrian"},{p:[-32.25,-100.63,-3.73,-100.89,21.22,-100.11,20.86,-63.79,-32.61,-64.3,-32.57,-81.34],k:"pedestrian"},{p:[-31.56,-46.58,20.16,-46.54,20.13,-9.03,-31.59,-9.07],k:"pedestrian"},{p:[48.03,-291.49,257.09,-292.01,257.36,-182.94,257.26,-150.36,189.03,-150.59,188.93,-121.54,65.81,-121.6,65.71,-160.2,48.36,-160.15],k:"square",n:"\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0646\u0633\u0627\u0621"},{p:[-246.94,-289.65,-116.14,-289.52,-116.32,-122.8,-171.35,-122.87,-170.83,-173.15,-205.58,-171.31,-206.36,-168.76,-210.37,-168.73,-210.24,-147.89,-200.61,-147.94,-200.55,-135.77,-211.37,-135.71,-211.33,-127.65,-266.49,-127.69,-266.41,-244.93,-246.97,-244.92],k:"square",n:"\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0646\u0633\u0627\u0621"},{p:[-13.96,36.83,-14.06,17.47,13.86,17.32,13.96,36.69],k:"square",n:"\u0627\u0644\u0631\u0648\u0636\u0629 \u0627\u0644\u0634\u0631\u064A\u0641\u0629"},{p:[66.68,-434.39,98.05,-435.4,109.18,-421.58,109.18,-392.44,67.69,-392.93],k:"square",n:"\u0633\u0627\u062D\u0629 \u0645\u0637\u0627\u0639\u0645"},{p:[-13.59,17.91,-10.71,17.86,-10.71,20.66,-13.59,20.71],k:"square",n:"\u0645\u0643\u0627\u0646 \u0627\u0644\u0645\u0624\u0630\u0646"},{p:[187.58,193.81,186.55,102.8,186.89,59.93,186.19,13.18,186.23,-.28,201,.14,211.55,-14.92,229.95,-43.71,282.16,-44.06,301.6,-43.75,316.92,-52.79,317.74,-66.69,317.75,-89.29,323.75,-89.23,322.66,-39.83,228.35,-10.67,223.6,-3.93,224.83,24.97,218.43,23.89,217.88,121.53,219.71,121.62,223.6,121.21,224.66,163.58,228.22,163.33,228.09,180.33,222.11,180.6,222.79,242.29,181.68,242.15,181.74,193.76],k:"pedestrian"},{p:[-339.53,17.81,-339.91,45.56,-340.03,73.22,-383.79,72.92,-460.95,71.92,-865.11,69.79,-864.89,59.99,-658.66,61.58,-644.99,61.44,-393.18,61.89,-393.18,28.74,-864.94,26.86,-864.97,18.21,-456.77,16.86,-382.62,18.2],k:"pedestrian",n:"\u0634\u0627\u0631\u0639 \u0628\u0627\u0628 \u0627\u0644\u0633\u0644\u0627\u0645"}]};var Gu={n:141,half:8400,base:606,h:[68,62,56,49,55,62,73,72,47,26,25,22,13,11,11,9,6,1,-3,-2,-4,-6,-6,4,15,17,11,12,22,5,-11,-14,-11,18,55,42,3,-15,-7,-5,-22,-19,-21,-23,-20,-21,-17,-17,-20,-18,-18,-21,-20,-16,-14,25,89,143,144,77,28,32,19,6,5,0,0,17,33,50,51,45,34,24,20,20,17,10,4,9,3,-1,-1,-6,-5,9,18,2,-3,0,4,16,41,59,65,58,57,70,73,83,77,61,61,44,34,34,37,37,32,35,37,40,42,47,53,51,51,55,60,77,71,70,83,54,35,31,29,22,16,14,13,16,19,22,25,22,18,19,20,19,17,64,77,83,78,92,114,128,96,57,36,23,32,29,12,9,6,3,0,-1,-3,-3,7,30,36,45,63,60,31,5,-6,-9,-11,-11,3,19,11,-9,-13,-7,-5,-20,-19,-18,-22,-20,-20,-18,-18,-24,-23,-23,-20,-20,-20,-5,36,79,132,142,90,38,25,26,11,9,23,27,45,75,89,97,90,71,51,38,31,28,21,14,9,4,1,-1,-1,-2,14,35,20,2,-1,2,4,14,28,39,45,53,56,65,83,86,56,43,37,30,31,44,40,31,34,36,42,46,43,57,74,62,52,55,61,72,58,49,44,33,29,26,21,18,15,17,17,20,23,22,21,20,21,21,19,18,64,100,134,146,155,174,162,107,74,57,44,55,43,15,7,5,1,1,2,-1,2,19,61,85,89,88,75,54,30,4,-7,-8,-6,-4,0,3,6,2,-13,-17,-20,-18,-15,-19,-21,-21,-21,-22,-28,-24,-23,-22,-20,-20,-9,17,39,74,110,107,59,21,16,13,16,40,50,76,123,146,151,136,108,81,57,47,42,32,20,10,5,4,2,3,1,4,17,15,4,3,17,20,11,10,16,24,30,31,47,57,67,58,33,30,28,32,39,35,31,31,31,35,39,42,59,74,59,50,60,60,71,70,49,41,33,29,25,22,18,18,18,18,20,22,21,21,21,21,20,19,21,76,122,157,178,175,196,200,161,127,97,91,80,41,14,6,4,2,3,2,3,15,40,76,120,132,93,51,39,35,8,-4,-6,-5,-4,5,27,20,-1,-13,-19,-18,-17,-16,-12,-18,-22,-22,-22,-27,-25,-22,-22,-21,-18,-18,-5,22,44,92,128,97,40,18,17,23,38,60,97,149,212,234,197,149,111,81,68,56,37,20,15,9,7,6,6,5,2,2,3,1,4,17,23,22,17,14,17,19,24,35,33,35,42,33,28,29,31,29,30,30,28,28,27,31,44,51,48,43,50,61,65,95,103,65,44,38,28,25,22,17,19,18,18,20,19,20,22,21,21,20,20,20,73,99,105,124,120,152,199,197,181,165,152,119,64,27,6,3,3,16,24,8,14,45,76,124,136,84,43,22,13,4,-4,-8,-5,2,32,64,34,-1,-15,-18,-15,-16,-17,-9,-16,-21,-19,-21,-23,-22,-20,-20,-21,-20,-20,-12,24,68,109,157,132,66,30,20,27,40,64,102,147,213,274,263,200,142,109,95,69,39,26,21,15,11,10,10,6,4,3,6,2,3,7,5,16,20,12,13,16,17,18,20,23,29,29,28,27,26,26,26,29,30,30,32,36,38,38,38,50,61,60,78,130,121,82,78,64,45,33,22,18,19,15,17,21,20,17,22,21,20,20,18,17,43,54,60,81,74,104,143,140,147,164,157,137,110,52,12,5,4,16,44,34,13,24,54,106,116,63,30,14,5,2,-4,-9,-5,5,40,51,29,2,-17,-20,-21,-18,-19,-15,-16,-17,-18,-21,-21,-19,-19,-19,-20,-21,-21,-10,28,76,129,186,167,101,48,26,26,42,64,110,177,225,280,295,229,177,152,121,77,46,34,27,20,16,15,11,8,7,6,8,6,6,7,5,10,13,11,11,11,13,17,18,20,24,25,25,25,23,23,24,28,34,36,40,43,41,37,54,75,65,64,90,136,144,140,135,98,62,40,22,17,16,12,16,17,17,18,20,20,21,20,15,17,23,27,38,53,53,70,88,80,82,103,103,97,104,61,17,7,6,10,43,61,35,15,31,66,72,37,21,18,5,-2,-6,-8,-10,3,20,11,3,-6,-20,-25,-25,-23,-23,-17,-14,-17,-23,-22,-19,-19,-19,-22,-22,-20,-23,-15,10,51,112,171,189,141,78,39,35,41,69,124,205,285,329,319,248,194,158,113,75,53,38,29,25,20,18,13,10,9,10,10,10,8,9,10,9,8,5,6,9,13,21,21,19,20,23,24,21,23,23,24,27,29,35,38,42,46,44,63,72,62,74,106,154,188,190,163,106,57,34,24,16,11,14,16,16,16,18,21,20,21,17,15,17,18,18,21,25,31,37,45,47,46,56,51,45,59,47,14,11,8,12,41,74,56,26,27,31,29,21,23,28,10,-5,-6,-8,-13,-2,4,-9,-18,-19,-20,-21,-22,-23,-19,-12,-15,-19,-26,-21,-18,-20,-20,-23,-24,-21,-22,-22,-9,25,71,128,185,172,119,82,77,65,100,158,222,319,391,377,285,205,150,109,78,57,42,32,27,23,20,16,13,11,15,15,13,11,10,10,7,8,5,4,8,13,17,17,17,18,20,19,18,24,23,22,25,28,31,32,37,42,45,51,53,62,87,130,191,217,186,139,87,45,27,21,15,10,13,15,17,17,16,18,17,18,13,18,17,44,35,23,21,18,16,20,24,26,27,21,22,27,25,12,10,9,13,44,87,87,60,38,29,22,17,13,18,9,-3,-5,-9,-11,-11,-8,-13,-19,-25,-21,-20,-17,-16,-16,-15,-18,-20,-22,-21,-19,-21,-21,-21,-22,-21,-20,-20,-15,4,42,95,163,211,188,148,137,138,167,213,259,324,408,415,337,251,184,137,98,69,49,36,31,28,24,16,14,16,18,17,16,15,12,11,9,11,10,8,10,16,16,19,25,21,20,18,19,23,22,23,27,31,33,31,34,38,42,51,57,63,85,134,194,199,161,120,74,39,26,19,16,11,12,13,14,12,12,13,14,15,15,18,16,100,67,31,21,25,23,12,14,18,17,12,14,12,14,12,7,7,18,37,86,122,94,62,51,33,20,10,7,6,1,0,-3,-7,-14,-16,-16,-17,-25,-23,-30,-26,-17,-17,-16,-19,-23,-22,-22,-20,-20,-20,-18,-19,-20,-20,-18,-18,-12,11,60,137,217,235,195,189,223,249,278,313,359,402,402,372,314,236,167,122,84,60,48,38,34,43,40,43,40,26,21,20,17,16,14,11,10,11,9,12,15,13,17,25,21,19,18,20,22,23,25,28,30,33,30,34,42,56,76,82,77,83,117,154,143,118,93,58,30,24,19,15,13,13,11,12,11,13,13,14,13,18,17,13,132,90,48,32,40,60,50,32,27,30,33,22,12,10,12,12,13,30,47,80,133,130,103,85,61,40,20,9,5,6,19,18,0,-12,-15,-16,-18,-23,-21,-25,-27,-23,-15,-14,-20,-25,-26,-22,-20,-19,-19,-15,-18,-19,-17,-20,-19,-14,8,52,129,206,251,237,216,259,314,349,379,390,381,388,384,354,281,198,147,110,84,66,48,44,53,56,77,67,31,25,23,19,18,17,14,13,14,12,11,10,10,12,15,16,17,17,18,21,22,25,27,27,30,29,37,52,83,127,151,122,82,77,103,90,69,54,39,25,20,18,14,13,12,9,12,15,16,16,14,13,15,14,11,136,107,79,53,44,80,99,82,50,32,35,22,12,14,18,39,54,57,90,109,147,185,170,146,113,70,33,15,10,12,30,41,26,-6,-17,-16,-16,-19,-19,-17,-21,-25,-16,-19,-21,-23,-23,-22,-22,-20,-19,-16,-21,-20,-19,-21,-20,-14,30,76,135,214,277,283,243,261,328,362,388,381,355,365,370,367,340,254,188,156,121,91,70,61,50,42,59,53,29,27,24,20,20,20,19,19,16,16,13,10,10,12,14,14,17,18,18,18,19,22,22,25,28,30,39,57,97,170,221,169,97,57,63,60,43,49,51,38,27,20,16,12,10,10,8,9,14,17,15,12,13,14,13,113,88,70,53,37,45,65,75,54,21,12,12,14,31,52,78,111,122,123,123,142,186,209,197,161,98,44,21,17,18,14,26,39,5,-15,-16,-18,-19,-21,-18,-21,-22,-17,-19,-20,-20,-21,-20,-19,-17,-19,-21,-22,-21,-23,-20,-22,-11,38,108,171,220,292,313,294,286,292,297,324,339,333,348,367,368,369,329,252,195,160,132,104,86,68,46,32,32,32,31,30,27,26,24,24,23,19,17,15,13,15,13,14,14,15,17,17,16,18,20,20,25,29,32,39,53,83,140,177,152,116,86,54,39,36,42,45,37,27,18,12,9,8,10,7,6,15,16,17,15,14,16,15,78,55,44,43,45,36,26,31,30,17,12,12,19,45,86,116,153,169,116,84,99,140,183,182,152,118,57,25,14,13,10,2,13,3,-14,-17,-22,-19,-18,-20,-20,-19,-17,-15,-17,-20,-22,-17,-16,-16,-19,-24,-22,-21,-23,-20,-19,-7,36,108,197,251,291,293,285,283,257,255,282,304,329,368,390,373,346,349,325,268,216,177,144,127,101,70,48,40,37,37,35,31,30,29,28,26,22,19,17,15,16,15,14,14,14,13,13,16,18,19,21,24,28,33,46,59,80,104,94,92,96,81,55,34,30,26,24,19,16,12,7,5,7,10,12,14,14,14,16,14,12,14,13,76,69,53,37,50,50,29,17,15,16,18,11,22,55,95,127,151,164,113,62,65,106,136,138,109,101,62,20,5,5,20,6,-8,-10,-16,-15,-17,-17,-15,-18,-18,-16,-15,-14,-17,-23,-19,-17,-17,-17,-20,-24,-24,-21,-21,-20,-16,-9,23,72,158,268,295,262,230,233,225,252,285,310,346,372,381,377,346,325,364,363,292,220,195,179,139,101,82,57,44,43,38,31,33,35,32,28,25,22,20,16,15,17,16,13,14,13,11,15,18,18,22,23,27,40,66,99,126,117,65,49,58,49,39,33,27,23,21,15,13,9,8,7,8,10,12,12,8,9,13,13,10,11,10,75,79,62,34,32,34,28,20,20,19,19,15,27,50,80,83,103,129,121,69,47,70,82,92,74,56,43,15,1,3,21,14,-10,-14,-18,-16,-15,-14,-16,-17,-12,-13,-13,-14,-19,-23,-18,-19,-21,-19,-20,-18,-19,-20,-22,-18,-17,-12,13,50,107,219,307,296,236,203,191,222,272,307,341,346,344,351,340,314,341,378,353,288,248,218,179,142,112,77,55,60,63,47,39,39,36,31,31,27,21,20,19,18,16,12,14,13,11,14,16,16,18,20,27,48,91,152,164,123,72,43,36,33,27,26,25,23,16,13,12,8,10,13,10,8,8,8,11,12,15,16,13,15,13,66,51,48,34,26,23,22,21,20,20,19,17,26,31,44,51,71,84,86,57,38,39,43,43,37,29,23,13,3,-1,4,1,-11,-11,-21,-21,-17,-14,-16,-20,-13,-14,-14,-13,-19,-19,-19,-19,-20,-19,-19,-15,-14,-16,-17,-16,-15,-13,1,31,77,176,287,336,291,245,218,191,197,238,287,304,312,306,291,306,317,346,379,372,326,265,221,180,133,99,69,89,114,81,47,45,41,35,35,32,27,25,23,19,16,12,11,11,12,13,12,15,17,23,28,44,94,145,128,94,58,38,32,28,26,22,18,17,14,12,9,8,9,11,9,5,7,13,19,19,18,20,21,23,23,75,39,34,32,27,25,23,22,21,19,18,20,20,27,33,40,51,66,66,43,32,28,27,22,16,19,15,8,1,-4,-7,-10,-12,-12,-18,-19,-15,-14,-14,-16,-15,-15,-13,-13,-20,-19,-21,-16,-10,-15,-18,-15,-15,-17,-14,-16,-17,-16,-9,18,68,149,235,315,332,307,281,226,170,171,220,236,240,243,257,299,312,331,360,389,409,348,258,210,161,120,84,104,130,91,50,47,45,39,38,37,34,30,27,21,18,13,11,10,9,11,12,16,17,23,24,38,78,88,70,56,35,25,26,25,23,20,13,13,12,13,11,8,8,8,5,5,9,13,21,22,21,25,25,26,27,58,40,30,28,27,24,21,22,21,20,20,21,19,25,29,32,38,56,59,42,26,24,22,15,11,12,8,5,-2,-3,-5,-8,-12,-15,-16,-18,-16,-14,-14,-15,-14,-13,-13,-14,-22,-21,-20,-5,-2,-13,-16,-13,-15,-17,-17,-16,-17,-15,-13,15,58,114,177,264,330,339,309,250,179,141,160,174,169,200,256,307,321,311,317,347,406,416,319,240,192,145,110,114,115,84,67,57,51,47,46,43,38,34,30,24,20,15,12,11,8,9,10,12,14,17,19,42,63,50,39,28,24,21,19,18,19,16,11,11,11,14,11,7,8,9,5,11,13,16,21,24,25,25,25,26,27,40,38,31,26,27,26,24,23,22,24,19,17,20,23,27,30,33,37,41,44,34,28,26,15,11,8,7,4,0,-4,-8,-11,-15,-16,-15,-17,-14,-12,-15,-16,-13,-15,-15,-14,-21,-18,-17,-9,-11,-18,-17,-13,-12,-16,-16,-14,-14,-13,-12,2,33,77,142,211,267,323,305,247,209,177,131,124,145,214,257,283,298,284,292,332,379,430,400,296,228,182,150,144,135,110,99,80,71,64,54,50,41,37,31,28,23,16,13,10,9,8,5,8,9,9,18,39,40,49,54,33,21,19,15,13,12,13,13,10,12,13,11,7,11,13,12,15,19,23,24,23,27,26,25,26,27,33,31,33,33,31,31,29,26,27,27,23,18,22,25,34,41,35,41,41,39,43,52,42,18,11,15,12,3,1,-5,-10,-11,-14,-6,-3,-15,-13,-10,-11,-14,-15,-17,-16,-16,-20,-19,-14,-12,-14,-19,-19,-14,-15,-17,-14,-14,-14,-12,-9,-5,15,55,101,150,211,287,287,275,266,238,178,121,118,180,220,218,226,232,264,322,371,411,427,376,284,228,204,194,173,148,116,106,105,80,60,53,46,38,31,28,24,19,15,13,13,7,7,6,8,7,14,23,23,33,38,26,15,15,12,10,9,11,11,10,10,9,8,12,14,16,15,18,22,25,23,26,28,27,25,26,26,34,30,33,36,32,31,28,29,28,30,32,22,21,22,34,41,38,44,40,33,44,63,50,19,11,20,25,8,-2,-3,-7,-10,-12,-5,1,-12,-12,-7,-7,-13,-15,-15,-13,-15,-22,-22,-14,-13,-19,-19,-17,-16,-17,-16,-12,-14,-13,-11,-10,-9,1,29,60,105,170,245,260,273,259,246,230,164,106,153,213,192,167,183,223,281,327,371,413,413,350,306,282,254,218,186,152,142,126,93,80,72,74,49,31,27,24,20,16,13,12,8,6,2,4,6,9,11,12,15,16,11,6,9,9,8,9,8,6,8,8,7,10,17,17,15,18,21,22,24,23,27,26,25,26,26,27,36,33,32,32,30,31,28,26,26,29,29,26,21,24,30,26,26,29,27,29,35,51,51,26,16,27,34,13,-3,-4,-6,-9,-10,-12,-12,-12,-12,-9,-9,-14,-15,-15,-12,-14,-22,-20,-20,-21,-20,-18,-19,-19,-14,-15,-16,-15,-11,-10,-8,-10,-6,13,41,84,137,193,231,233,197,188,200,164,105,147,193,187,145,152,200,242,280,329,376,392,399,399,381,335,282,240,204,169,141,132,118,113,117,69,38,32,23,17,15,11,9,9,6,4,3,3,4,10,9,9,9,7,6,6,8,8,6,3,6,8,8,7,9,15,20,20,21,22,21,22,24,24,25,24,26,27,27,37,35,35,31,28,30,27,24,25,26,25,28,22,21,31,25,20,23,31,38,39,45,62,43,35,40,28,11,-1,-6,-8,-8,-12,-10,-10,-13,-12,-16,-12,-11,-16,-16,-12,-13,-21,-19,-18,-16,-18,-19,-19,-18,-15,-16,-15,-14,-13,-12,-13,-14,-10,3,25,56,80,149,198,193,166,146,147,127,77,104,145,148,141,161,198,236,267,315,353,353,360,386,416,400,366,322,254,204,187,186,161,146,126,76,49,36,28,19,15,11,8,8,6,3,4,-1,-1,4,2,5,3,4,6,7,9,7,6,4,6,7,6,6,7,16,19,20,21,23,22,22,22,23,25,26,30,29,28,38,36,35,31,30,32,28,25,27,24,24,25,22,18,19,22,21,28,37,55,72,60,68,60,48,43,26,11,0,-4,-7,-10,-12,-10,-12,-13,-13,-16,-15,-11,-11,-16,-12,-15,-19,-19,-20,-17,-18,-18,-14,-18,-15,-10,-10,-11,-13,-12,-13,-12,-10,-10,3,19,36,101,162,153,133,122,104,106,87,70,116,133,121,152,179,198,230,278,319,308,296,324,369,397,392,365,316,288,282,261,218,163,116,86,61,38,28,23,17,14,13,8,5,2,0,2,2,3,-2,1,3,3,4,7,7,7,6,6,5,5,3,5,12,22,22,20,21,24,23,22,20,22,25,29,31,29,29,39,38,36,35,34,33,30,25,26,23,22,24,23,18,17,19,19,29,33,51,90,92,61,45,34,21,8,3,-1,-2,-4,-7,-10,-11,-12,-10,-12,-12,-12,-13,-13,-16,-14,-18,-22,-18,-18,-16,-17,-16,-7,-14,-15,-10,-11,-12,-12,-11,-11,-14,-15,-13,-6,0,11,61,138,151,121,103,82,68,68,61,95,100,93,128,154,174,201,233,277,265,247,283,336,364,362,373,380,365,385,353,263,182,136,101,66,41,31,25,20,17,14,9,6,2,0,3,7,1,-2,-1,3,4,5,7,4,6,7,5,3,5,3,5,17,26,23,20,16,18,24,23,18,21,26,30,29,28,27,40,38,36,35,33,30,29,28,24,22,23,24,22,18,19,16,15,21,24,32,64,89,48,22,29,22,5,1,0,-3,-3,-5,-10,-11,-12,-10,-10,-11,-13,-17,-18,-18,-14,-17,-23,-19,-16,-14,-16,-18,-14,-16,-17,-14,-15,-13,-12,-12,-14,-14,-10,-7,-6,-3,2,35,121,178,161,123,95,50,33,47,59,61,93,147,162,169,188,209,244,249,227,259,310,329,329,360,393,386,382,380,307,222,163,116,76,49,41,30,21,18,13,10,7,2,7,3,0,-1,4,5,4,5,8,4,2,3,6,3,5,5,5,11,23,26,24,22,17,18,24,26,23,22,26,25,23,26,27,39,38,36,36,33,31,30,29,25,23,24,22,22,22,22,20,16,18,23,22,35,55,38,19,18,20,19,7,-1,-5,-7,-6,-9,-11,-13,-17,-14,-11,-15,-16,-17,-18,-15,-18,-23,-20,-15,-15,-17,-20,-16,-14,-17,-15,-15,-11,-12,-13,-12,-10,-7,-5,-8,-2,4,32,105,163,155,123,72,32,19,33,42,44,90,136,139,157,192,233,270,265,223,223,259,281,304,330,351,384,358,335,351,305,228,156,98,65,45,35,26,21,15,9,6,2,-2,2,3,1,6,10,8,8,2,-2,1,2,6,2,4,9,12,19,27,25,22,22,24,23,21,23,25,24,23,19,17,23,27,39,39,40,37,32,32,32,27,26,22,23,23,19,22,23,19,17,15,13,14,20,25,23,18,24,35,34,21,3,-8,-8,-9,-11,-11,-10,-15,-13,-13,-15,-14,-16,-17,-17,-19,-20,-16,-13,-13,-13,-13,-12,-15,-19,-17,-15,-13,-13,-13,-13,-13,-10,-9,-9,-7,0,52,92,101,96,95,49,17,25,54,81,64,68,99,137,200,258,294,316,311,251,204,202,221,254,292,312,349,333,271,298,332,272,189,128,84,53,37,29,21,13,8,7,2,-10,-1,4,1,3,6,10,6,-3,1,5,8,14,12,13,19,21,24,25,23,24,23,26,25,21,23,24,24,23,19,16,22,27,44,44,42,34,29,33,29,27,25,21,26,24,20,19,17,14,14,13,12,11,17,18,18,23,32,31,21,22,15,-2,-5,-7,-9,-10,-9,-9,-13,-14,-14,-14,-14,-14,-15,-14,-17,-14,-11,-12,-12,-14,-13,-15,-16,-16,-13,-10,-14,-16,-13,-12,-14,-13,-9,-12,7,75,82,48,46,60,40,25,68,100,121,101,89,120,169,238,299,310,306,319,301,251,194,177,207,241,264,320,315,244,217,282,302,239,175,116,70,43,32,24,20,20,9,2,2,2,5,2,1,5,7,4,0,4,9,14,15,19,20,23,24,22,23,25,24,24,26,28,26,23,23,24,23,20,24,31,48,48,46,42,36,32,29,25,26,26,24,28,31,27,22,20,17,12,14,14,13,31,51,44,37,30,15,6,9,15,3,-4,-3,-4,-7,-10,-11,-13,-13,-13,-13,-13,-10,-10,-14,-17,-14,-12,-14,-16,-16,-11,-12,-15,-13,-12,-13,-15,-18,-14,-12,-11,-9,-10,-10,21,92,96,36,15,20,17,18,77,135,127,100,132,189,236,257,266,283,281,285,302,287,223,169,170,184,211,277,297,241,173,205,286,283,197,136,95,71,51,35,23,16,7,3,4,4,3,2,4,4,3,2,1,6,13,16,19,21,20,22,21,23,23,25,26,25,26,28,27,22,24,25,23,37,63,65,51,48,43,43,41,35,30,28,29,25,29,34,36,35,27,23,20,14,13,9,12,45,77,77,56,24,12,4,1,3,-2,-5,-3,-4,-7,-9,-11,-12,-15,-12,-12,-14,-12,-10,-15,-17,-17,-14,-15,-15,-12,-11,-13,-15,-16,-15,-13,-14,-14,-10,-10,-8,-7,-9,-10,6,73,111,50,8,7,6,13,62,94,75,63,104,165,232,262,245,239,260,275,279,284,268,212,164,142,159,205,249,235,162,136,191,268,244,188,162,160,128,69,24,4,2,4,3,5,5,4,1,1,1,1,3,7,15,20,20,21,24,22,22,22,23,24,25,25,26,26,26,26,25,25,25,34,46,42,30,62,53,49,42,38,34,30,31,29,32,36,40,39,33,27,25,18,14,7,7,28,44,57,52,26,15,9,3,-2,-1,-3,-5,-8,-10,-11,-12,-14,-17,-11,-9,-11,-11,-12,-14,-15,-14,-12,-15,-12,-10,-11,-12,-13,-11,-14,-13,-13,-14,-12,-8,-8,-10,-8,-9,-6,38,98,75,13,2,5,10,27,37,29,34,83,144,211,243,230,212,232,290,274,250,265,268,228,164,121,131,169,206,176,110,111,183,242,243,226,210,171,104,44,9,2,7,9,8,9,3,0,6,5,4,5,10,17,18,18,21,25,26,25,24,24,25,26,25,25,26,25,26,28,26,27,27,25,28,27,110,88,62,43,36,35,34,33,28,35,43,49,54,57,47,32,23,17,9,4,7,20,51,51,18,4,2,3,-3,-4,-3,-5,-10,-11,-13,-12,-15,-17,-16,-11,-10,-13,-14,-18,-19,-14,-10,-9,-9,-10,-11,-10,-9,-10,-12,-14,-12,-10,-11,-9,-8,-12,-11,-12,-9,17,76,94,33,0,4,7,5,9,11,28,81,132,178,203,195,170,194,265,264,222,212,255,271,225,165,105,93,137,166,118,76,106,160,207,206,157,122,87,45,14,2,3,7,6,3,0,6,9,6,5,10,14,16,18,18,22,24,25,26,25,23,26,26,26,27,25,25,27,28,29,30,29,26,27,28,114,99,63,44,40,37,34,30,30,37,49,66,81,80,64,46,31,21,12,7,5,8,34,42,12,1,0,2,-1,-5,-5,-8,-10,-10,-12,-12,-13,-17,-18,-12,-10,-16,-15,-17,-17,-14,-10,-7,-6,-8,-12,-12,-12,-13,-12,-11,-12,-10,-9,-11,-8,-10,-8,-11,-10,-4,23,51,31,-2,3,5,2,4,7,15,39,79,116,144,132,120,163,231,252,210,169,171,237,275,238,160,84,79,108,105,69,64,108,142,155,129,78,49,27,9,1,5,14,3,-2,2,6,6,6,8,15,15,15,19,20,19,23,25,25,24,23,26,24,23,25,25,26,29,30,30,29,28,28,25,24,70,67,53,51,53,43,34,28,34,45,59,96,127,129,103,72,43,25,17,7,3,2,13,21,7,2,4,1,-2,-3,-5,-7,-10,-13,-10,-11,-12,-16,-17,-11,-10,-13,-15,-15,-10,-9,-10,-8,-7,-9,-11,-14,-14,-11,-9,-9,-14,-13,-10,-13,-11,-6,-8,-10,-8,-9,-6,2,4,-4,-3,-1,-1,-1,-1,3,12,36,76,100,59,64,133,211,252,217,151,119,158,221,232,189,111,58,52,64,61,43,72,87,97,122,80,31,17,9,3,5,21,7,-1,4,6,4,5,8,15,15,18,20,22,20,23,25,24,23,24,24,23,23,25,27,29,31,30,29,28,26,28,28,25,77,58,64,77,67,45,41,36,41,53,71,113,178,190,140,90,53,28,18,9,4,3,6,8,5,0,2,9,0,-5,-5,-6,-11,-14,-10,-11,-10,-18,-18,-14,-11,-10,-15,-16,-10,-6,-7,-10,-11,-8,-10,-13,-12,-10,-7,-6,-8,-11,-10,-14,-13,-10,-10,-9,-6,-9,-9,-8,-8,-8,-9,-6,-3,-4,-5,-4,-1,9,37,41,17,39,107,172,216,231,191,124,103,134,183,184,138,81,43,35,40,34,39,43,52,93,68,23,9,7,5,2,8,2,1,5,3,2,3,9,15,17,21,22,23,23,22,21,22,23,23,23,25,26,27,29,30,29,30,27,26,26,28,29,29,110,103,97,76,72,66,54,45,46,53,76,116,195,226,172,118,77,44,22,12,8,6,7,8,5,3,10,27,12,-10,-7,-5,-8,-11,-12,-12,-10,-15,-15,-12,-13,-14,-17,-15,-7,-4,-6,-12,-12,-9,-10,-9,-9,-8,-5,-6,-6,-8,-10,-14,-15,-12,-9,-6,-9,-9,-10,-11,-14,-11,-9,-9,-9,-8,-4,-4,-3,-1,5,7,2,24,73,130,145,176,219,181,116,84,106,153,152,104,60,35,30,29,26,22,27,48,42,16,4,7,4,3,5,0,3,4,0,3,5,9,14,15,19,23,22,22,20,17,21,23,22,25,28,30,28,27,28,27,27,27,27,26,28,29,30,136,116,86,57,57,74,81,75,65,56,69,102,182,235,217,168,118,73,39,19,9,9,7,6,2,11,38,46,20,-4,-6,-5,-6,-9,-12,-12,-10,-9,-9,-14,-16,-14,-13,-11,-6,-4,-7,-7,-10,-9,-7,-5,-7,-8,-7,-8,-8,-5,-8,-15,-16,-6,-5,-4,-6,-11,-13,-13,-12,-12,-10,-8,-12,-8,-7,-5,-3,-6,-3,2,1,6,35,83,88,100,165,202,169,117,69,90,125,95,51,34,27,25,21,12,13,15,13,6,2,2,2,5,3,-1,2,2,2,2,4,6,6,8,16,20,19,20,21,17,19,23,24,25,28,31,27,26,27,29,27,28,29,30,30,30,30,122,103,71,52,47,54,80,115,107,69,60,81,142,200,228,217,163,103,59,30,15,13,10,4,4,6,21,26,9,-3,-6,-6,-6,-9,-10,-10,-12,-10,-9,-14,-17,-14,-11,-8,-6,-6,-6,-6,-6,-6,-10,-12,-9,-8,-7,-8,-10,-5,-5,-13,-17,-10,-7,-7,-9,-13,-14,-15,-17,-14,-11,-9,-9,-9,-8,-6,-8,-9,-6,-6,-5,-3,8,32,38,43,88,146,166,160,112,61,82,93,47,27,25,20,16,11,6,2,1,4,3,4,4,3,-1,-2,1,3,6,3,4,4,2,4,8,13,15,16,15,14,19,23,24,25,26,27,25,25,27,30,31,31,32,31,30,30,30,88,85,74,58,47,50,68,95,96,74,53,63,99,141,179,215,185,118,71,38,21,13,10,7,7,5,7,13,7,-6,-5,-6,-6,-8,-7,-6,-7,-11,-11,-13,-16,-13,-11,-6,-6,-6,-3,-6,-5,-4,-10,-12,-12,-11,-10,-11,-6,-4,-5,-8,-12,-10,-9,-11,-13,-12,-12,-14,-10,-7,-8,-10,-9,-6,-7,-9,-9,-10,-7,-7,-6,-7,-6,4,8,14,41,72,96,113,129,78,48,73,56,27,21,16,14,9,5,1,3,7,5,1,-1,-4,0,-3,-3,2,9,6,5,5,3,3,3,5,8,10,7,8,12,16,19,23,24,24,25,26,27,29,32,33,32,34,32,29,28,68,68,59,50,44,48,57,57,57,56,51,51,68,91,110,162,164,113,75,47,29,16,9,9,8,8,7,13,18,-1,-4,-5,-6,-4,-4,-6,-8,-8,-9,-13,-15,-12,-9,-4,-5,-4,-3,-5,-4,-4,-7,-6,-9,-11,-12,-10,-3,-7,-8,-6,-10,-10,-9,-10,-10,-8,-8,-9,-6,-8,-8,-8,-8,-7,-9,-10,-7,-9,-11,-9,-5,-4,-4,-4,-2,1,7,18,29,43,80,68,28,43,57,22,13,13,11,8,4,3,3,5,2,-5,-5,-5,2,-3,-4,4,6,5,4,6,4,4,3,3,4,7,6,7,8,7,10,18,23,24,26,28,29,31,31,31,32,32,30,28,27,54,74,82,60,45,39,42,40,37,38,57,56,51,65,81,123,152,131,92,54,32,22,12,12,12,9,6,8,20,9,-3,-4,-2,-2,-3,-8,-11,-8,-11,-16,-13,-12,-13,-9,-4,-3,-3,-5,-5,-6,-8,-8,-8,-10,-12,-8,-7,-7,-8,-11,-13,-9,-6,-9,-11,-7,-2,-3,-8,-12,-9,-8,-8,-7,-8,-7,-3,-7,-8,-7,-7,-6,-7,-7,-6,-5,-5,-2,3,8,25,30,17,25,37,14,10,11,7,4,4,2,0,2,1,0,0,-2,0,-5,-3,1,5,4,2,2,4,4,5,8,7,7,9,9,10,8,7,11,20,25,27,27,29,31,30,29,30,29,30,28,29,43,58,80,72,50,41,39,38,36,35,49,52,43,50,67,102,137,135,93,52,31,22,11,13,9,2,5,5,8,7,-1,-2,0,-1,-3,-5,-6,-8,-11,-13,-9,-12,-9,-7,-5,-2,-2,-5,-4,-6,-10,-10,-10,-7,-8,-9,-12,-9,-10,-14,-8,-9,-7,-8,-13,-9,-9,-6,-6,-10,-9,-9,-7,-6,-6,-3,-2,-5,-3,-4,-8,-7,-6,-7,-6,-3,-2,-3,-2,-4,1,9,11,13,6,4,7,7,7,1,1,2,1,2,0,-3,-2,-2,-3,-5,-1,-2,-5,-3,0,1,1,4,6,10,6,3,6,8,8,8,10,11,18,25,26,29,30,31,29,29,30,30,31,30,31,42,42,50,51,40,37,34,31,34,36,36,40,37,37,52,79,98,103,75,46,28,20,11,12,9,4,7,8,4,1,-3,-2,1,-1,-2,-4,-5,-9,-10,-13,-12,-12,-6,-5,-4,-4,-3,-5,-4,-8,-8,-8,-7,-6,-8,-10,-11,-13,-11,-15,-12,-12,-7,-6,-8,-9,-12,-7,-5,-10,-10,-8,-5,-4,-7,-4,-5,-7,-4,-4,-7,-9,-6,-5,-3,-1,-3,-1,-3,-6,-3,3,4,6,-1,-1,3,3,3,1,-1,0,0,3,2,-6,-1,0,-1,-3,-2,-4,-6,-4,-1,2,2,4,5,8,5,4,4,6,7,7,10,11,13,23,28,31,30,29,29,28,27,32,34,34,32,42,38,37,35,36,32,28,28,31,31,30,31,30,30,36,52,65,65,53,38,24,16,12,11,8,11,10,7,3,2,0,-1,2,3,0,-5,-8,-10,-13,-16,-12,-9,-7,-4,-3,-5,-6,-6,-8,-9,-9,-7,-6,-7,-11,-12,-10,-11,-14,-12,-13,-11,-5,-5,-5,-4,0,-3,-8,-8,-11,-7,-6,-5,-6,-6,-6,-5,-7,-6,-4,-7,-11,-9,-3,-3,-5,-4,-2,-1,-2,-1,-2,0,-1,1,5,5,0,-2,3,3,0,1,4,0,1,2,-1,1,-3,-2,1,1,4,4,7,6,6,9,8,7,7,4,6,6,7,8,9,18,25,29,30,29,28,28,30,31,35,35,35,36,35,38,36,36,34,30,30,30,30,30,27,26,27,29,37,45,45,35,31,22,12,13,15,11,11,9,6,5,3,1,1,7,3,0,-6,-6,-8,-13,-10,-6,-7,-6,-4,-5,-6,-6,-4,-9,-10,-6,-6,-6,-6,-14,-18,-12,-10,-13,-10,-5,-4,-6,-8,-7,-3,1,-2,-4,0,-1,-5,-5,-7,-7,-1,-2,-5,-4,-5,-4,-5,-8,-9,-8,-5,-4,-8,-8,-4,-4,-2,-2,-1,-2,1,3,0,2,1,2,4,0,-1,-1,0,1,2,-2,0,-4,0,2,5,8,7,9,7,7,10,10,10,12,9,13,12,12,13,12,15,22,28,27,27,24,26,31,33,34,33,34,36,34,35,35,35,33,32,30,27,26,24,26,24,23,27,30,30,31,26,21,17,13,14,16,14,12,8,7,6,1,-2,1,3,0,-2,-4,-5,-7,-8,-4,-6,-7,-4,-3,-4,-5,-5,-1,-5,-6,-5,-5,-6,-8,-12,-14,-10,-14,-14,-9,-7,-12,-9,-13,-9,-5,-3,-6,-2,4,6,1,-4,-6,-7,-4,1,-6,-6,-5,-5,-5,-3,-6,-7,-5,-5,-12,-16,-11,-7,-6,-5,-1,-3,-5,-3,-6,2,1,-4,0,1,0,-2,-2,-3,-5,-5,-4,1,-2,1,7,10,9,8,7,7,9,11,13,14,14,18,19,18,20,15,13,18,22,24,24,23,23,24,32,35,33,31,38,39,35,33,35,34,33,35,34,34,30,26,25,23,25,26,21,22,20,17,13,11,12,11,12,12,8,8,6,-1,2,0,-1,0,0,-2,-7,-9,-6,-4,-6,-4,-3,-3,-1,-2,-2,-1,-4,-4,-7,-6,-8,-8,-7,-7,-5,-10,-9,-3,-8,-20,-13,-15,-13,-6,-4,-6,-1,1,1,2,-2,-3,-2,-2,1,-4,-9,-7,-7,-8,-5,-1,-4,-6,-3,-6,-11,-7,-6,-5,-5,-4,-4,-6,-8,-4,1,-5,-2,3,1,0,-1,-3,-5,-6,-6,-2,3,-2,3,5,8,7,8,6,8,11,12,16,18,17,20,22,20,18,14,13,14,15,20,19,21,22,22,28,35,32,32,38,40,38,35,36,34,35,41,49,63,52,28,39,32,22,22,17,19,19,18,14,13,12,9,10,9,8,7,4,3,6,-2,0,2,0,-1,-8,-11,-4,-4,-2,-3,-5,-3,-1,-2,-1,-1,-7,-1,-5,-8,-7,-1,-5,-5,-3,-4,-1,-2,-3,-7,-10,-12,-12,-8,-7,-6,0,2,-3,-1,2,-1,2,5,-3,-4,-6,-6,-5,-12,-18,-6,-8,-11,3,2,-2,1,-3,0,-1,-3,-2,-3,-4,0,1,-3,2,3,2,-1,-5,-4,-2,-4,-1,5,-2,2,4,5,8,8,9,9,12,13,15,18,21,20,24,24,23,16,15,16,16,15,17,16,18,23,29,32,33,34,34,48,43,40,40,46,42,33,44,59,71,57,34,47,47,23,19,17,17,21,21,18,15,14,11,8,6,6,5,4,7,7,1,1,2,-3,-4,-8,-6,-3,-6,-4,-2,-3,0,-1,-3,-2,-3,-8,-1,0,-6,-1,2,-1,-5,-6,-2,-1,-5,-7,-4,-6,-9,-7,-8,-9,-4,1,-1,-5,-1,0,-1,2,5,1,-3,-2,-1,0,-8,-20,-11,-7,-9,2,3,1,3,-2,2,0,-1,-1,0,2,5,5,1,0,-1,-1,-3,-4,-2,0,-1,-3,4,-1,0,2,8,12,11,12,13,13,15,20,23,23,23,23,24,23,18,16,19,19,17,17,19,16,20,31,37,36,36,35,53,51,44,37,52,61,44,38,50,57,48,40,41,52,26,16,16,14,17,20,18,11,13,11,6,4,4,4,4,10,10,5,2,2,-2,-8,-13,-3,-5,-8,-3,0,0,0,0,-3,-4,-4,-6,-6,-7,-5,0,0,1,-4,-7,-4,-2,-5,-8,-7,-8,-9,-3,-6,-8,-8,-7,-2,-4,-5,-7,-6,0,6,6,0,0,4,3,1,0,-3,-7,-5,2,2,1,1,-2,-2,-2,2,-1,1,1,2,4,3,0,-2,-1,-1,1,1,0,1,0,1,0,-2,0,7,8,10,14,13,11,16,23,26,23,23,22,22,24,22,18,18,20,18,18,18,15,17,26,32,35,36,36,51,49,45,36,42,56,54,40,36,42,37,38,31,39,30,16,15,14,13,15,16,14,10,9,6,5,5,4,4,8,8,7,3,0,-2,-6,-10,-4,-5,-5,0,1,0,-1,-1,-1,-3,-3,-6,-8,-10,-2,-1,-1,-2,-3,-5,-8,-3,-3,-4,-2,-3,-7,-10,-9,-9,-11,-13,-6,-6,-9,-7,-7,-2,5,6,4,1,5,3,4,8,3,-6,-2,6,4,1,-1,-3,-6,-3,2,0,2,-2,-2,2,3,3,0,-1,2,6,5,4,5,8,3,0,1,1,3,5,9,13,13,14,20,24,25,26,26,25,26,28,25,22,19,20,19,17,15,16,18,22,24,32,36,37,55,45,42,40,38,37,39,41,38,35,31,28,26,24,34,22,14,14,13,12,13,16,9,7,4,8,6,6,6,5,6,9,3,0,-2,-8,-4,-4,-4,2,0,-3,-2,-2,-3,-1,-1,-4,-7,-8,-7,-2,-4,-4,-5,-5,-4,-4,-4,-3,-3,0,3,-2,-20,-17,-16,-6,-10,-14,-13,-8,-5,-4,-1,0,4,5,3,6,3,5,4,4,3,2,5,5,1,-1,-3,-2,0,0,1,3,0,-1,1,2,3,2,2,4,7,8,10,9,11,7,4,6,8,7,9,11,10,13,18,23,23,23,29,30,29,30,30,25,25,21,18,17,15,16,19,20,21,21,27,30,34,55,49,50,47,42,40,33,35,37,32,31,26,25,22,26,24,14,14,14,14,13,13,9,6,5,7,6,6,7,5,6,6,4,2,-5,-7,-2,-3,0,1,-1,-5,-4,-3,-1,-2,-5,-7,-6,-6,-5,-5,-5,6,8,-4,-4,-1,-8,-5,1,0,4,0,-16,-13,-14,-7,-2,-8,-13,-9,-6,-5,-3,-1,4,7,8,8,5,8,6,6,7,4,2,4,3,-4,-4,1,0,0,3,2,3,0,-1,-1,1,6,9,9,8,11,12,10,12,10,12,13,15,16,13,13,10,12,18,21,22,24,27,27,29,31,29,27,27,23,17,16,16,18,20,20,22,24,22,23,32,63,54,59,58,46,44,41,35,32,30,29,25,24,24,18,23,23,16,17,13,9,12,9,6,6,5,5,6,5,3,4,4,3,-2,-5,2,1,-2,1,-3,-4,-4,-1,2,0,0,11,2,-4,-1,1,-1,-1,10,13,-1,-4,-3,-8,-5,2,0,2,-4,-10,-5,-6,-4,0,-1,-8,-9,-2,-4,-4,2,6,10,9,9,8,5,5,6,5,3,2,4,4,-1,4,5,1,3,3,1,2,-2,0,0,2,9,13,11,11,12,13,11,11,10,13,16,16,16,15,14,12,11,15,21,23,25,27,27,30,32,29,29,29,27,23,19,18,19,22,20,23,24,22,25,28,93,73,68,65,53,45,38,35,31,30,27,25,24,24,19,21,28,20,15,11,7,10,10,8,6,5,5,5,3,3,1,3,0,-5,-6,5,1,-2,2,1,-2,-1,4,6,3,4,27,16,0,5,2,0,0,-3,-1,-1,-3,-1,-2,-2,0,-6,-6,-9,-10,-7,-4,1,-2,-4,-8,-7,-2,1,2,6,7,4,4,10,12,7,7,5,1,1,5,4,5,7,11,7,7,9,7,3,0,-1,2,4,7,8,11,12,13,12,12,13,11,11,13,15,15,15,16,14,12,14,14,20,22,25,28,30,29,32,29,29,30,31,30,25,20,20,22,22,21,20,19,23,25,149,114,82,69,66,62,49,40,35,32,27,27,27,27,22,21,20,17,15,13,13,10,7,10,10,7,4,1,5,5,1,3,2,-2,-4,-6,-4,-2,1,4,2,2,4,6,8,7,11,8,8,8,1,-1,2,-1,-3,-1,0,1,2,0,-2,-9,-3,-4,-7,-9,-7,-4,-5,-9,-11,-10,-7,2,3,5,6,0,4,10,9,9,11,5,4,4,7,7,9,8,7,9,10,11,10,6,1,3,4,7,13,12,10,11,12,13,13,14,12,12,15,15,14,14,15,15,13,16,18,19,21,27,27,28,27,29,28,30,32,32,32,32,28,22,22,23,21,20,17,19,23,203,144,103,91,93,95,83,56,41,35,32,31,29,26,23,22,16,16,14,12,15,10,8,10,11,9,7,5,8,5,4,5,4,-1,-4,-10,-4,-2,0,2,2,5,8,8,6,5,3,1,9,7,6,3,3,0,-2,-2,0,-2,-1,-2,-4,-6,2,3,-3,-7,-6,-8,-6,-10,-9,-7,-5,3,0,-2,2,3,9,10,7,7,8,9,9,9,10,11,8,5,9,12,11,10,11,8,3,5,4,7,13,16,13,11,10,15,14,14,15,15,14,15,14,13,14,15,15,16,17,19,21,26,26,25,27,28,27,29,32,32,33,33,32,29,26,25,22,20,21,22,24,239,174,144,147,149,131,101,66,44,39,34,30,28,23,21,22,18,16,12,13,15,9,11,10,10,11,10,10,9,5,4,7,3,-1,-4,-3,-1,-5,-3,0,1,5,9,8,5,1,2,6,7,8,8,3,0,1,0,-3,-2,-4,5,7,3,4,4,2,-1,3,2,-6,-4,-7,-4,-2,0,4,1,-2,1,6,10,10,15,11,8,10,11,12,11,12,9,9,11,11,11,12,11,13,9,2,3,9,12,15,13,13,11,15,17,16,17,15,14,15,14,14,14,15,17,16,17,20,19,23,26,26,27,30,29,29,32,32,31,32,30,31,30,26,23,22,25,28,30,270,228,210,223,222,180,121,76,47,40,34,26,28,27,20,23,22,18,14,17,13,11,13,13,13,11,9,10,8,6,6,4,3,0,-2,2,2,-7,-6,-1,-1,3,6,7,5,4,3,7,14,10,5,0,-3,-2,-1,-3,-3,8,32,38,30,21,9,3,1,8,5,-2,-3,-1,-2,0,6,-2,-5,-1,-2,4,6,12,17,13,11,10,13,13,6,11,12,11,9,10,12,11,10,14,14,6,7,10,13,13,13,15,13,17,19,17,15,13,15,15,15,14,14,16,16,18,20,20,18,20,24,26,28,31,31,30,33,33,30,32,28,31,32,28,27,25,29,31,35,278,272,270,271,244,194,146,99,58,41,37,29,31,29,21,26,25,18,15,20,17,15,16,15,13,12,12,12,7,5,3,1,7,-1,-3,2,2,-4,-3,0,2,5,8,6,4,5,10,7,11,10,7,5,0,1,-2,-7,-9,6,40,56,42,13,10,10,4,3,-1,-3,-1,3,1,6,9,-3,-5,-2,-7,-3,2,12,7,8,10,11,13,11,9,11,13,12,12,13,11,9,8,12,15,10,9,9,12,13,11,13,16,17,16,15,16,15,15,16,15,16,16,16,20,20,18,20,25,24,24,29,32,35,32,30,32,32,29,29,29,33,36,34,30,27,31,32,33,269,278,284,282,226,166,152,126,72,42,38,34,31,27,23,26,22,19,18,19,18,19,17,18,17,16,13,11,8,4,2,8,6,1,-3,-2,-2,-3,-3,0,1,5,8,7,4,3,10,9,7,9,10,5,3,6,0,-6,-7,1,26,49,36,10,20,19,5,2,-1,-3,-1,1,1,7,5,-1,1,-1,-6,-3,0,8,11,10,9,7,12,12,10,11,16,14,15,17,12,10,3,7,12,10,11,12,12,9,8,13,18,15,14,16,19,19,15,17,16,20,18,15,20,22,22,24,28,27,27,30,31,33,32,31,31,30,30,31,32,33,35,35,33,29,32,33,33,255,269,277,280,222,149,137,133,87,53,40,37,31,28,27,23,20,22,21,18,17,19,17,18,19,17,14,9,8,7,8,6,3,2,-1,-2,-4,-5,-7,-3,0,3,6,7,5,7,11,9,8,6,4,0,-2,0,-1,-3,1,11,20,30,48,30,16,12,3,2,1,1,2,-1,-2,4,1,3,3,0,-3,0,-1,4,12,9,9,11,11,10,11,14,15,13,18,16,14,11,7,7,9,11,11,10,11,11,10,8,13,11,16,18,18,18,18,19,18,18,18,14,17,22,25,26,27,28,27,28,30,31,30,31,31,30,30,32,32,33,34,35,35,31,31,37,40,220,240,264,274,218,148,113,107,108,93,54,38,33,34,31,21,19,21,25,23,23,21,18,17,19,17,15,14,10,11,10,7,4,3,4,0,-4,-9,-7,-4,1,4,7,8,9,13,13,13,8,0,1,3,3,-1,-3,-1,0,2,6,10,35,38,9,1,1,-1,-1,6,5,6,0,-6,-2,4,2,3,0,1,-1,1,9,10,13,12,7,7,13,14,14,17,18,16,15,12,12,14,13,12,14,15,13,9,7,4,1,6,15,15,15,13,20,19,17,15,16,17,20,23,26,28,28,29,28,28,28,29,30,30,32,33,34,35,34,35,35,31,30,32,31,38,43,167,204,261,287,253,186,127,86,108,136,99,57,38,37,28,24,27,24,26,27,27,26,23,20,19,16,14,14,12,11,11,8,6,7,4,0,-5,-7,-8,-4,2,4,7,12,12,12,15,14,7,4,2,8,5,3,-1,0,0,-2,2,10,23,37,31,9,-1,-3,0,8,16,23,16,2,0,5,3,5,5,2,-2,2,6,12,13,12,10,11,13,15,15,15,15,12,12,10,10,14,16,16,15,14,14,11,10,10,2,7,11,14,17,14,17,17,15,17,19,19,24,24,26,30,31,31,30,29,27,28,30,31,34,33,36,37,34,33,31,29,31,31,34,40,43,149,180,249,307,292,219,143,89,84,120,122,77,43,33,30,28,28,27,23,26,28,26,25,23,21,17,15,15,13,14,13,4,3,5,2,-1,-5,-3,-12,-11,1,3,6,14,14,10,14,11,6,6,6,7,2,0,0,1,-2,-3,-3,11,22,23,30,9,-4,0,-2,3,14,10,11,16,15,7,0,2,4,5,1,6,5,10,12,10,11,12,15,15,13,11,13,12,13,13,14,16,15,16,16,15,13,13,12,8,7,9,7,13,18,15,16,17,15,17,20,21,24,24,29,34,32,29,30,29,29,30,30,32,34,36,35,34,33,31,29,32,35,33,35,41,44,141,146,211,283,274,215,144,86,68,83,86,60,42,38,34,33,31,27,26,27,31,26,26,25,21,22,22,18,19,18,13,10,10,3,-1,0,-7,-5,-5,-10,-7,0,5,8,9,6,11,11,9,10,15,8,2,-2,-1,2,-1,-5,-7,-2,5,11,13,4,1,6,-1,-3,5,1,-2,2,7,4,1,-2,-2,4,4,3,6,9,10,12,12,14,17,14,14,14,14,15,12,14,14,18,15,14,13,14,13,12,12,8,7,8,5,8,12,14,16,18,17,19,23,25,24,27,29,30,32,32,31,30,31,32,31,32,36,37,37,33,33,32,31,36,37,33,36,43,45,119,128,172,225,224,177,128,86,66,62,57,50,45,41,37,35,36,28,26,31,30,29,35,34,24,29,29,29,26,18,13,10,10,6,-3,-3,-3,-7,-6,-4,-10,-4,2,3,4,4,9,13,17,18,16,14,6,2,0,-2,-2,-2,-3,-4,-4,3,6,3,4,7,-1,-8,-2,5,9,5,4,7,6,3,0,-4,-2,4,11,10,11,13,15,17,16,13,16,16,16,19,12,10,11,11,12,7,10,13,15,10,9,7,5,4,6,4,7,15,16,17,18,25,24,25,26,27,31,30,32,35,33,31,33,34,33,30,33,34,35,35,32,35,38,40,38,35,36,39,43,108,110,132,173,192,149,104,80,65,58,57,51,45,42,38,36,34,31,29,32,33,32,41,51,38,39,41,36,29,23,16,13,9,6,5,4,2,-2,0,4,-7,-9,-2,-1,0,5,13,19,21,20,15,12,10,4,2,3,3,1,1,-1,-4,-1,1,-5,-5,1,-3,-6,3,9,6,3,3,4,0,1,2,-4,-3,7,9,10,14,11,12,16,17,13,12,15,18,15,14,12,10,3,7,6,13,17,15,15,14,9,4,4,6,4,1,9,13,18,22,25,24,23,24,26,28,30,27,31,35,34,34,35,34,33,33,32,33,33,33,36,37,37,37,37,36,35,39,116,93,98,127,151,138,113,82,61,57,56,49,43,41,39,36,35,36,35,35,38,46,70,84,73,58,49,35,29,25,14,12,10,10,10,6,4,3,3,1,-6,-9,-2,-2,1,6,12,14,18,16,4,2,6,2,3,4,5,1,-2,-1,-1,0,-6,-8,2,-1,-4,-5,-1,2,0,-4,-8,-4,-1,4,-3,-7,-1,2,7,10,13,10,9,12,15,15,15,16,18,16,15,12,10,7,6,9,15,16,14,12,12,7,4,0,3,5,6,10,16,22,25,26,27,25,22,23,26,27,29,30,34,34,32,33,33,35,35,33,35,34,33,34,34,35,33,33,38,34,38,106,88,87,94,103,101,108,92,62,56,54,50,45,41,39,38,35,36,40,41,55,87,129,144,114,80,57,36,31,26,22,20,20,17,10,6,5,3,2,3,-4,-7,1,9,8,9,12,9,13,13,1,2,0,3,5,4,2,-2,3,1,-4,0,-4,-8,3,3,-4,-5,-4,-3,-5,-7,-8,-2,-1,1,-2,-6,-1,2,3,8,9,10,11,10,13,12,13,14,13,15,15,15,11,6,1,10,17,14,9,9,5,3,2,-3,4,6,10,14,20,22,20,24,24,22,19,24,28,26,28,31,31,31,30,28,31,36,35,35,35,35,34,34,33,34,32,31,36,37,42,91,83,83,79,78,74,69,65,59,56,53,49,44,40,37,38,34,38,46,56,86,138,186,191,148,115,77,46,36,28,25,23,23,20,15,10,7,5,3,2,-1,-1,3,8,11,14,15,17,11,14,14,9,6,6,6,6,1,0,6,1,0,0,2,-4,-3,2,2,-1,0,-4,-3,-5,-4,0,-5,-4,-3,-2,-2,0,2,6,8,9,11,11,14,11,7,7,10,15,16,17,13,14,7,10,14,12,11,6,5,6,4,7,8,9,6,11,21,23,19,22,21,17,23,27,29,26,25,28,26,26,29,30,32,33,35,36,35,34,37,37,32,33,33,33,36,38,42,99,85,79,77,76,73,68,62,60,56,52,48,43,40,39,38,38,43,53,74,108,165,217,221,185,154,111,66,43,34,34,29,22,19,16,11,10,11,6,3,0,-4,3,10,13,17,17,19,10,11,14,9,8,7,9,6,4,5,2,0,2,1,1,0,-3,0,3,-3,-4,-6,-1,-3,-3,3,0,-3,-1,1,-1,-2,3,7,5,5,7,10,14,13,11,7,10,15,15,14,16,16,13,13,14,13,13,6,5,4,5,9,9,8,8,7,11,17,20,21,21,25,26,24,24,26,23,24,22,24,27,28,29,33,35,35,36,34,34,35,34,34,35,37,37,38,41,84,82,77,78,74,69,67,64,60,54,49,47,45,42,41,38,41,53,67,98,132,177,229,240,213,170,115,74,52,42,43,33,27,22,22,19,15,15,9,7,4,1,8,11,15,17,15,15,12,9,8,9,11,8,8,9,8,7,6,3,4,4,3,0,-9,-2,-5,-6,-6,-4,2,0,-4,2,4,0,3,2,1,-2,5,8,2,5,4,5,12,12,12,13,7,11,14,14,16,14,13,13,12,14,10,4,6,6,7,14,13,6,7,4,6,12,14,17,20,22,23,24,24,24,22,21,21,25,23,23,26,29,31,32,34,35,34,33,35,36,36,36,37,40,45,67,70,75,72,67,62,62,61,56,49,47,54,49,40,42,40,42,64,93,132,173,216,259,267,256,202,131,90,63,50,45,37,39,47,40,25,17,15,13,11,6,2,7,8,17,19,18,17,13,11,10,14,13,10,10,11,11,13,9,4,4,8,4,-2,-4,5,3,-6,-6,0,0,1,5,1,-1,1,5,0,-3,-1,6,6,6,6,5,5,8,10,13,14,10,11,17,16,13,14,16,14,12,14,11,6,5,9,13,19,17,10,9,9,10,9,13,17,21,21,22,25,23,24,25,25,23,26,22,22,25,26,26,31,32,33,35,35,36,37,39,38,36,38,43,63,68,70,65,64,62,59,58,53,48,48,48,44,38,36,40,54,84,128,169,213,259,315,320,282,209,137,94,69,59,58,58,72,60,39,25,19,18,15,9,0,1,9,11,17,18,17,15,15,15,13,16,14,12,13,12,12,12,9,5,1,5,5,0,3,1,2,2,2,1,-1,2,6,2,0,2,4,-2,-2,1,6,5,5,4,3,0,-3,3,11,9,10,12,18,20,15,17,16,16,15,16,13,8,10,12,14,19,19,14,15,11,8,11,20,25,24,25,22,21,25,24,24,24,23,23,23,22,25,26,25,29,29,29,34,39,40,43,44,41,39,35,37,60,62,65,64,63,60,58,56,54,51,48,46,43,40,38,45,69,109,171,220,260,306,336,332,277,196,135,113,97,82,93,99,77,45,29,24,22,28,30,11,-2,2,11,15,16,16,17,13,16,19,18,15,17,14,13,14,14,10,6,4,4,6,5,7,7,1,-1,4,5,4,-3,3,9,3,4,5,1,2,5,8,7,5,5,5,1,0,0,3,10,8,8,6,10,16,20,19,18,15,17,16,11,9,14,16,17,17,17,18,19,18,18,21,22,24,25,24,23,24,26,25,25,24,26,23,25,23,23,23,24,28,30,31,34,42,43,45,43,41,39,37,37,54,58,61,62,60,58,58,56,55,52,48,46,44,43,43,46,71,116,181,244,282,313,316,312,277,206,178,170,140,98,93,94,63,42,30,23,30,63,71,33,2,0,13,19,18,17,18,14,15,17,17,17,19,16,14,14,15,10,4,3,6,6,5,9,8,5,-1,4,4,2,-3,1,4,-1,1,6,2,4,9,11,7,3,8,7,3,4,2,2,11,10,8,9,9,12,20,21,19,14,13,12,9,9,13,15,18,17,18,21,23,25,25,26,26,27,26,26,25,28,31,29,26,23,24,23,19,20,23,24,28,30,32,34,35,39,40,42,42,40,37,38,38,55,57,58,57,56,53,54,53,52,51,49,45,45,48,47,45,60,94,146,206,239,270,276,275,277,248,254,236,175,120,81,62,53,41,28,28,61,106,92,34,2,0,12,21,21,19,18,17,13,12,17,22,18,16,17,17,16,9,5,8,8,4,7,7,6,9,7,5,2,3,2,-1,-1,5,1,5,4,2,6,-1,4,7,7,5,3,3,0,4,11,8,6,11,10,10,13,17,16,11,11,13,10,8,14,15,18,19,20,23,25,29,26,25,30,29,26,30,32,30,35,35,30,23,24,23,21,22,26,32,35,34,35,39,40,38,37,40,42,42,38,37,42,58,57,58,53,49,50,50,47,48,50,49,49,47,49,48,47,55,78,122,149,168,201,214,228,280,297,303,280,210,147,99,61,45,36,35,47,92,125,86,27,1,-1,5,16,19,19,15,16,15,15,22,25,18,14,21,18,11,11,8,10,11,10,14,13,10,8,4,3,7,4,3,3,5,8,8,9,2,1,4,3,7,10,6,6,3,2,5,4,4,4,7,10,10,12,11,14,15,16,14,12,8,11,16,18,19,19,19,24,26,26,26,25,29,33,31,31,33,31,35,38,36,30,26,23,27,30,33,41,42,43,43,40,39,37,39,40,46,48,44,41,43,56,57,56,51,49,47,48,47,47,48,48,47,46,48,47,48,53,70,94,104,115,140,154,180,241,291,294,263,207,145,97,59,42,41,54,82,131,123,68,25,5,0,3,11,18,22,20,18,21,25,26,22,23,20,19,18,16,14,10,11,12,14,18,15,12,6,1,3,4,2,4,7,4,5,7,7,4,4,5,6,8,8,6,7,8,1,1,2,1,1,4,8,8,9,10,15,15,17,18,13,10,13,16,18,20,20,18,21,26,24,26,25,27,32,33,33,34,32,33,39,39,36,30,30,33,39,42,43,44,45,46,44,41,38,43,42,47,49,48,47,41,54,55,52,50,48,47,49,47,46,45,45,44,46,47,47,50,52,58,67,77,90,111,124,147,181,232,243,211,177,130,82,52,47,61,90,126,148,115,71,45,17,0,4,11,17,22,19,21,22,28,27,22,23,22,19,19,18,15,13,12,12,15,19,16,11,5,1,4,7,5,4,5,7,7,5,3,5,4,4,0,3,4,2,2,6,2,-1,1,2,1,4,5,4,5,8,8,12,17,18,18,17,18,18,18,21,20,19,20,23,25,27,26,28,32,37,39,38,31,31,39,40,38,38,39,42,45,46,46,45,43,42,42,43,42,43,45,48,53,50,44,39,51,51,52,51,49,49,50,45,45,44,44,44,44,44,45,50,53,57,63,71,84,96,103,120,135,170,193,166,144,110,65,52,71,92,139,180,158,103,57,44,19,-2,1,12,17,17,14,19,23,28,24,21,20,18,21,20,18,17,14,11,12,16,19,17,9,6,6,7,7,8,5,6,8,8,7,6,7,5,4,-2,2,8,5,0,1,1,-2,-1,0,2,5,4,5,6,7,7,8,12,11,17,22,19,20,21,21,20,20,20,22,27,27,28,31,35,39,41,39,32,32,40,42,41,43,45,46,48,48,44,43,40,40,42,43,44,47,48,49,51,48,42,42,49,48,52,51,50,47,46,44,44,44,44,43,42,42,45,48,51,57,64,70,77,82,87,96,109,145,165,134,113,92,77,92,107,150,187,206,175,111,73,50,15,4,1,8,16,18,16,16,20,25,23,21,16,16,24,24,17,20,17,11,9,14,17,12,10,11,10,6,9,7,2,3,1,6,11,7,1,6,4,2,2,3,4,0,-2,0,3,3,-1,2,8,3,5,4,7,11,9,11,13,17,18,17,19,19,19,20,23,21,23,25,27,28,31,33,36,39,41,36,33,41,41,41,43,43,44,41,41,42,43,39,41,47,47,49,50,50,48,49,51,47,45,45,46,48,46,45,45,45,45,42,41,42,41,42,41,44,46,49,54,59,63,68,73,79,83,91,114,131,112,86,82,100,118,139,163,163,177,154,105,83,43,13,7,3,6,13,17,17,12,15,21,28,24,19,17,21,23,19,22,17,10,11,12,11,9,9,12,10,4,5,4,2,0,-3,3,8,4,-2,1,1,-2,-2,-2,-1,-1,-1,0,5,4,1,2,4,4,2,3,6,10,13,13,16,16,16,16,16,18,19,22,23,23,22,24,28,29,29,30,33,38,38,36,35,38,38,38,39,41,42,39,37,43,45,42,46,52,54,55,53,50,48,50,52,50,49,45,47,46,44,43,45,45,43,41,38,40,40,41,44,43,45,49,51,55,58,63,68,73,76,79,85,91,89,88,85,76,89,121,119,103,118,105,80,51,20,14,11,5,6,11,14,15,14,16,21,28,26,23,16,19,21,20,19,12,11,15,14,9,8,6,7,9,7,2,0,4,5,4,7,7,4,1,3,7,-2,2,3,1,1,2,2,-2,1,2,5,2,1,2,4,8,10,11,12,18,19,18,16,16,18,18,20,23,23,25,27,28,28,29,29,32,32,33,35,34,35,38,39,39,38,43,42,40,44,45,48,52,55,56,55,56,52,48,50,53,53,51,45,48,49,45,44,44,43,41,40,35,37,36,39,43,43,44,47,51,54,57,63,65,70,72,75,77,73,93,109,82,76,75,66,63,60,58,60,56,25,16,18,12,7,3,10,16,19,18,18,22,25,29,25,19,16,17,19,17,11,13,16,13,10,7,7,9,9,10,7,4,5,4,4,7,6,6,8,7,3,4,2,5,4,3,1,3,-2,-1,4,7,3,2,2,6,10,11,8,11,22,24,18,17,18,18,17,19,23,25,26,26,27,28,27,27,26,26,34,35,36,36,39,38,35,39,42,41,42,42,44,52,54,58,61,59,56,55,52,53,56,56,55,45,46,48,45,41,42,43,39,36,34,35,33,37,40,42,42,46,51,54,57,62,65,68,72,78,81,97,118,116,119,139,121,78,56,38,32,36,34,25,22,16,9,4,3,8,14,20,19,18,20,26,27,23,21,21,20,22,22,18,17,14,12,10,6,7,6,4,9,12,12,7,2,2,5,3,0,7,4,-3,-6,-2,3,1,4,2,1,1,1,3,4,6,7,5,7,10,11,12,11,23,21,19,17,17,17,18,19,23,25,25,29,33,34,32,29,27,29,34,34,35,36,34,35,35,41,40,38,41,43,45,50,55,56,60,62,59,57,57,59,57,58,59,43,42,43,41,40,39,41,39,37,37,33,34,37,39,41,45,48,49,54,57,60,63,66,74,81,87,117,140,134,168,173,138,122,75,48,47,30,23,25,19,14,10,2,3,8,14,17,19,21,22,26,23,25,23,23,21,18,23,26,21,16,17,17,8,3,4,3,7,12,13,11,7,2,2,-2,-4,-4,-3,-4,-4,0,4,3,3,2,0,1,4,2,5,8,8,8,7,9,10,14,15,20,20,20,19,17,18,20,21,24,27,33,38,39,40,40,34,32,33,36,35,33,35,34,35,38,39,40,41,41,42,42,46,51,53,58,62,62,60,61,62,62,63,62,44,42,36,39,38,35,36,37,35,36,32,34,36,39,41,44,48,51,53,56,57,61,72,95,113,109,131,170,178,199,167,110,102,86,87,63,27,21,23,18,11,5,1,8,15,17,16,19,24,27,26,26,27,26,25,23,21,22,24,23,20,23,17,10,8,8,6,9,12,14,15,10,5,1,-2,-4,-9,-9,-1,7,7,3,2,3,3,2,3,5,2,5,8,6,7,6,7,9,15,18,17,19,20,21,20,21,20,23,30,36,42,44,42,43,44,41,40,41,41,40,37,39,41,39,36,38,42,45,45,44,44,46,51,53,58,63,63,65,64,62,64,66,65,47,43,35,39,40,38,34,33,35,34,35,33,35,39,41,43,48,51,53,54,60,73,113,150,146,126,167,230,233,201,158,97,51,79,93,46,21,19,18,12,2,-2,7,17,21,19,17,22,26,28,29,29,28,28,28,27,26,23,20,17,20,20,15,12,11,9,7,9,11,11,11,7,3,-2,-3,-6,-9,-7,0,0,6,6,-1,-1,2,2,5,5,3,2,3,6,7,5,6,8,15,17,19,20,20,21,21,21,23,30,36,41,45,45,43,45,46,46,46,47,41,45,43,40,44,44,41,43,47,49,53,56,55,55,56,55,59,63,65,69,66,63,63,64,65,44,41,39,36,40,40,36,34,36,33,32,32,33,37,41,44,48,50,52,53,67,109,153,173,166,162,202,259,230,163,136,92,43,51,48,24,15,10,1,-1,5,9,17,21,23,23,23,26,29,29,30,28,28,28,26,23,25,24,21,18,19,19,19,14,13,14,12,14,11,8,5,0,-1,-2,-3,-5,-5,-2,-2,-4,0,5,2,-2,-2,0,4,6,4,3,3,8,12,12,13,13,15,14,19,21,20,22,20,20,26,34,35,40,44,44,43,45,48,45,47,49,46,49,50,47,47,51,49,49,49,51,57,57,60,61,61,62,61,60,65,67,68,67,65,67,68,42,43,40,36,36,37,36,34,32,31,30,31,33,37,40,42,45,48,50,56,73,120,141,160,209,229,227,242,200,128,92,79,56,30,22,18,10,2,2,11,19,17,18,20,23,27,28,27,27,28,27,27,28,28,24,22,23,25,23,23,21,22,21,14,13,19,20,17,10,8,5,-1,1,3,1,0,1,3,0,1,1,1,0,-2,0,2,2,4,5,5,5,9,15,18,16,14,14,14,17,22,23,22,21,21,25,34,37,42,46,44,43,44,45,45,50,51,52,52,53,52,54,54,52,49,51,55,58,57,62,62,64,65,63,61,64,66,72,71,71,71,73,44,45,42,39,36,36,33,32,30,31,33,33,34,36,38,42,45,47,53,62,74,98,137,188,241,253,218,197,172,120,69,54,42,23,22,13,3,6,18,24,22,19,19,20,28,31,28,27,27,26,25,27,30,27,24,26,27,27,28,26,26,22,17,15,13,16,17,10,6,8,9,6,4,4,5,3,2,-1,1,0,0,-1,-1,0,2,3,1,4,5,5,7,12,18,20,16,15,16,21,20,23,22,22,22,21,23,30,36,40,45,44,44,44,44,48,49,50,55,53,53,55,56,53,50,48,55,58,59,62,63,60,62,64,61,60,62,67,73,73,74,75,78,44,43,41,40,40,35,31,33,33,31,32,34,34,36,37,41,44,48,55,62,69,92,156,219,238,205,165,136,118,97,59,31,20,21,16,5,3,14,21,20,21,24,26,27,30,29,29,29,29,28,27,28,29,29,27,26,27,27,29,27,28,23,17,16,17,14,11,9,7,11,11,9,4,0,2,4,0,-4,1,2,1,-2,2,4,1,0,1,5,6,8,13,17,21,18,16,17,20,23,26,23,22,23,23,22,23,25,28,29,32,37,42,43,48,51,49,50,53,53,54,55,54,55,53,52,55,60,61,62,62,58,60,63,60,61,65,68,71,72,75,77,79,42,41,39,38,38,35,35,32,30,28,30,33,33,35,37,39,44,55,65,73,69,87,137,192,198,150,109,105,88,54,33,21,19,15,4,2,9,17,18,18,23,23,27,28,27,28,29,28,26,28,28,27,26,27,28,25,25,26,27,25,26,23,17,12,13,15,13,10,11,13,12,7,3,0,1,4,0,2,5,4,3,-1,4,6,2,1,3,4,11,14,17,19,18,15,15,19,21,23,26,26,26,28,27,25,25,25,25,25,28,33,38,45,49,50,51,54,54,55,53,50,52,55,56,56,58,62,65,63,63,60,61,62,63,65,67,68,72,74,75,75,77,41,40,39,37,35,35,35,30,28,29,31,30,32,32,37,39,44,57,70,99,106,96,130,158,131,106,73,74,64,29,18,14,14,4,1,6,12,14,16,18,21,22,23,24,27,31,30,28,26,29,28,28,26,24,24,27,26,26,28,26,23,20,14,13,14,17,14,11,12,14,13,5,3,4,4,5,1,4,7,4,3,3,3,1,3,1,3,6,13,17,20,18,15,16,19,21,25,27,27,28,27,29,29,28,26,26,25,25,31,31,34,44,49,47,49,54,54,54,51,50,53,55,55,56,60,62,64,63,62,63,63,64,67,67,67,70,73,74,74,75,79,40,38,39,38,36,35,32,32,32,31,31,28,29,29,34,38,42,50,74,126,171,153,146,145,95,65,50,34,21,17,16,8,3,2,7,11,12,11,12,16,18,22,23,27,31,30,28,31,28,29,28,31,27,25,25,28,28,28,28,24,21,18,18,17,17,14,8,10,11,12,8,3,3,7,8,10,7,6,7,5,4,6,1,0,2,0,3,7,11,16,19,19,15,16,16,22,27,30,30,30,31,31,32,29,23,20,22,28,33,30,30,37,45,45,47,48,51,51,51,51,55,58,56,55,59,59,59,62,62,64,66,68,69,69,71,72,71,69,74,78,80,39,37,37,37,34,32,33,33,32,31,31,27,27,27,29,35,43,57,96,160,219,194,132,116,94,46,25,18,13,15,11,3,0,8,10,12,11,11,12,15,16,21,27,30,31,29,27,32,29,29,31,30,25,29,29,28,29,27,21,19,19,19,19,14,6,5,4,5,4,1,2,3,3,5,12,15,12,8,10,8,5,4,2,5,3,4,7,9,15,19,19,18,15,13,12,20,27,31,34,34,35,36,33,28,22,15,21,30,32,33,31,34,39,43,45,45,49,52,53,53,55,55,55,55,58,59,61,63,63,64,69,70,71,72,72,70,69,68,77,82,79,37,38,37,36,36,34,32,32,30,31,30,26,26,28,29,34,53,78,105,169,225,188,109,73,65,33,15,19,22,14,11,6,10,11,12,11,10,13,14,15,16,21,27,29,30,32,31,32,31,28,32,30,27,29,31,31,32,27,20,17,16,14,13,9,4,7,6,2,0,-2,0,2,5,8,14,15,15,8,12,11,6,3,1,6,5,6,8,12,19,19,17,17,16,14,16,24,29,32,37,38,34,34,31,29,25,21,25,27,30,32,34,35,35,39,43,45,48,50,52,50,49,48,52,55,56,59,62,62,62,67,69,70,69,71,70,72,70,69,79,82,82,37,39,38,38,39,37,33,32,29,29,28,25,25,31,35,33,50,74,86,135,183,159,96,52,30,16,17,33,26,11,9,10,15,13,15,13,12,15,16,15,18,24,27,29,28,32,34,32,29,28,31,29,31,34,34,33,31,27,22,17,14,10,9,7,5,5,3,2,3,1,0,2,8,14,13,14,16,15,13,14,10,3,-2,4,6,7,7,13,18,17,15,15,17,17,19,29,32,33,36,37,34,33,32,34,29,23,26,24,28,29,36,36,35,36,40,44,47,48,48,45,43,44,50,55,55,59,60,59,63,69,70,70,68,68,71,76,77,76,79,83,84,40,40,39,37,36,35,33,31,31,29,25,26,26,28,34,26,33,45,53,86,116,118,73,33,20,16,31,36,14,6,8,12,12,13,14,18,13,14,15,15,20,26,29,29,25,30,31,32,30,33,35,31,32,33,33,32,30,25,21,21,17,12,9,5,1,3,0,0,3,5,4,8,11,13,11,13,15,18,17,16,15,8,0,-1,6,10,4,10,17,20,20,14,18,18,21,26,32,33,34,33,36,36,36,39,34,27,25,24,24,28,37,48,43,38,41,42,45,43,43,45,44,44,49,54,54,56,59,60,65,68,70,71,69,68,73,78,81,83,81,84,85,40,40,37,33,33,31,30,30,31,29,28,28,25,22,24,22,31,37,34,46,61,68,40,20,16,23,31,17,7,8,12,12,11,13,13,14,12,11,17,21,23,27,31,33,33,33,30,33,35,35,36,33,33,33,32,31,29,26,19,22,21,14,10,6,3,3,2,1,4,7,9,12,11,10,12,12,13,16,16,15,16,16,12,5,6,10,6,12,15,18,21,23,22,22,22,20,29,31,34,36,37,39,39,42,42,34,29,26,26,31,51,74,57,40,39,40,40,39,40,43,45,43,45,49,53,53,57,62,64,66,69,72,70,70,73,77,80,80,79,80,82,39,37,37,41,38,30,29,29,31,30,29,29,26,23,25,24,28,32,27,28,31,29,17,18,33,37,20,11,11,15,15,12,11,13,13,11,12,11,18,21,25,29,31,34,35,36,33,31,35,35,33,33,33,33,31,29,26,24,19,23,24,14,13,11,4,3,4,6,8,11,11,11,11,11,10,11,12,16,19,19,16,19,18,14,4,5,6,10,14,16,17,23,25,22,19,17,26,31,34,37,38,41,41,41,41,37,34,28,24,30,48,67,50,37,42,44,41,39,38,45,49,46,45,45,49,49,53,58,61,65,67,72,73,71,74,76,78,79,76,75,77,38,34,34,45,40,32,31,31,34,33,28,29,36,24,25,25,23,23,21,22,22,17,15,28,53,37,16,14,13,16,15,11,12,13,13,13,14,15,20,22,28,35,33,33,33,34,34,31,34,36,32,32,32,30,28,27,24,21,20,24,25,16,18,14,6,4,6,6,9,11,9,8,9,12,12,12,12,18,22,20,16,18,17,10,2,2,6,10,11,13,16,21,23,20,17,17,23,36,34,36,39,40,40,38,35,37,39,37,31,30,33,38,37,40,46,45,45,42,42,49,53,50,48,47,49,47,47,52,60,64,68,75,76,72,72,72,75,76,73,74,75,36,35,33,35,32,32,33,33,33,32,26,28,34,25,25,25,25,22,20,21,20,20,32,38,32,18,15,13,12,16,16,14,15,12,13,13,14,17,20,24,32,36,34,34,31,33,34,32,33,37,33,33,30,27,25,25,24,21,17,23,29,23,19,14,10,7,10,9,9,9,7,6,5,10,16,16,13,19,22,15,14,12,13,8,4,6,9,11,12,14,18,20,20,17,15,18,24,34,36,38,37,35,41,39,37,37,40,44,44,34,34,38,40,43,45,43,46,46,45,49,53,51,48,47,47,46,44,50,56,62,71,76,75,74,72,69,72,74,72,74,77,33,32,35,33,33,35,33,32,26,27,25,23,24,25,25,23,25,26,20,21,23,38,40,25,13,16,16,12,15,15,15,16,17,16,15,13,14,18,22,24,28,34,34,34,32,33,33,32,34,35,34,34,30,25,29,23,19,21,16,23,29,24,18,14,9,10,11,9,6,7,8,4,8,16,14,18,18,14,15,15,13,13,15,11,6,8,8,7,11,14,16,16,18,17,16,19,23,29,36,38,37,37,40,39,38,40,44,44,44,42,40,43,44,44,45,42,43,45,46,50,52,50,45,44,45,45,45,48,53,65,73,74,75,72,72,71,72,75,75,76,79,33,31,32,34,31,32,30,28,25,24,22,25,26,26,25,26,24,23,22,31,40,36,24,17,18,19,17,15,16,14,17,18,15,17,17,17,18,16,19,24,24,30,34,33,34,33,31,33,30,34,35,32,30,29,27,20,17,17,19,22,25,22,17,15,15,11,10,13,9,8,7,6,27,22,12,17,18,12,15,19,17,17,18,13,9,9,7,5,11,13,14,18,17,16,18,20,20,26,31,35,37,38,37,39,40,42,42,43,44,44,44,44,46,45,47,45,45,46,48,53,54,52,48,44,47,48,49,48,56,68,72,73,75,71,74,72,69,73,73,75,79,35,36,33,36,31,27,26,25,23,23,26,26,28,28,26,27,24,30,46,52,41,19,21,20,20,18,14,14,15,17,17,16,17,17,18,18,16,14,19,25,25,30,33,32,34,32,31,30,28,34,36,34,31,28,22,19,19,18,23,23,24,24,18,17,19,14,10,13,12,12,8,10,17,15,15,16,17,16,19,24,20,19,20,18,14,12,5,6,12,16,20,20,17,15,22,24,18,22,29,36,36,36,39,41,43,41,40,43,44,44,45,47,46,45,47,45,46,47,48,53,53,52,51,49,49,49,54,53,62,71,70,70,71,68,72,75,73,72,74,79,83,37,36,33,32,32,28,28,27,27,27,27,26,26,29,26,25,31,66,91,63,28,21,18,18,18,14,11,15,15,17,17,17,20,20,20,17,16,17,22,24,26,32,32,30,32,33,34,31,33,32,34,34,28,26,22,19,19,20,23,26,26,28,21,18,18,18,15,17,15,10,12,16,15,14,13,14,18,16,17,24,23,22,22,20,18,9,1,6,14,18,23,22,20,22,20,22,21,22,29,35,37,39,40,41,43,41,41,42,42,44,45,46,46,48,47,44,45,44,46,49,49,50,53,52,52,54,57,57,63,68,67,67,68,70,72,73,71,69,78,86,90,35,35,33,32,34,29,29,29,28,30,28,24,24,25,26,28,46,84,80,43,23,21,15,14,17,17,14,16,17,18,18,19,21,20,20,16,18,19,19,18,22,30,33,31,31,32,34,31,31,31,32,32,30,27,21,17,18,23,25,29,29,30,24,17,18,21,21,25,24,17,18,21,22,18,15,14,19,19,19,24,22,23,21,19,23,14,4,6,13,16,18,19,20,22,21,22,26,23,26,32,37,40,41,42,43,41,40,41,41,44,47,47,48,48,48,46,46,44,46,49,48,51,56,59,56,55,55,57,57,60,62,62,65,66,67,69,67,70,75,86,91,36,35,35,35,32,30,31,31,29,30,29,23,23,25,26,43,59,52,33,24,18,18,17,15,17,19,18,20,23,23,20,18,19,20,18,18,19,20,19,19,19,27,31,31,30,28,28,28,28,29,28,31,33,31,21,18,17,19,25,25,24,27,23,20,22,25,23,26,26,19,17,18,18,19,20,20,19,19,20,21,21,23,21,21,23,18,8,7,11,14,15,18,21,21,23,21,20,20,26,30,33,35,36,40,37,39,40,41,42,45,46,47,48,47,47,47,45,47,52,51,49,52,57,58,59,55,53,55,56,56,58,58,60,61,62,64,64,70,74,84,90,34,39,37,33,32,34,34,30,27,26,27,25,25,24,25,49,51,24,18,21,21,17,20,18,18,20,21,22,23,23,19,15,20,23,19,20,18,16,18,18,18,21,22,25,24,24,28,26,28,26,28,32,32,29,24,22,19,22,28,25,24,25,22,22,24,27,24,28,29,19,19,19,16,20,22,22,21,19,19,18,21,23,22,21,20,16,10,8,10,14,19,21,20,16,18,19,17,22,26,29,29,29,28,31,33,33,38,40,42,44,47,48,45,46,48,50,46,47,54,56,55,55,57,59,61,59,54,54,58,59,60,60,58,58,60,61,61,66,74,80,88,36,37,36,32,31,34,33,31,29,26,29,28,27,28,32,31,23,17,21,22,21,19,27,25,22,24,24,23,23,20,20,21,21,23,22,19,16,16,17,17,18,18,17,20,23,23,26,39,48,31,27,31,32,30,24,24,22,23,27,25,25,24,23,24,24,26,28,31,26,20,16,16,18,20,23,23,22,22,20,20,18,19,18,18,20,14,9,8,9,12,16,17,17,17,17,19,21,23,24,27,29,28,28,27,29,32,37,43,45,46,47,47,46,53,56,56,54,52,54,57,59,58,57,60,60,57,56,57,58,57,57,61,58,57,58,61,64,67,73,77,80,39,37,39,41,36,35,31,29,29,30,29,28,30,39,44,31,19,19,20,25,24,24,29,27,25,25,26,27,25,23,24,25,23,25,28,25,22,19,20,19,18,18,17,18,20,22,22,47,78,51,25,30,30,28,25,22,22,24,24,25,24,22,26,24,23,25,28,28,25,23,19,19,19,18,20,22,22,22,22,22,21,20,19,19,19,14,10,10,10,10,15,17,18,20,20,24,22,20,21,24,28,29,28,30,31,33,38,42,46,46,46,47,47,55,60,60,62,61,57,62,63,63,62,62,62,60,60,58,57,57,59,57,58,61,63,67,73,76,75,79,80,39,36,38,43,39,35,31,31,30,31,30,30,33,36,31,22,18,21,20,25,25,25,29,31,29,27,29,31,31,30,29,31,28,31,47,58,49,38,26,22,21,22,24,22,22,20,15,33,75,73,33,29,31,29,25,25,27,28,24,26,28,24,27,25,23,28,28,27,26,24,21,20,20,19,22,22,21,19,19,21,22,19,21,21,19,14,9,10,11,9,13,17,18,20,23,22,18,19,23,26,26,26,28,32,33,35,39,40,43,45,47,50,53,57,62,65,67,69,69,69,68,69,67,66,66,63,58,58,59,60,58,58,65,68,72,74,76,76,76,78,80,40,37,39,40,37,34,34,36,30,29,33,32,33,27,23,20,20,26,28,30,27,25,33,37,34,32,32,34,35,37,37,38,33,39,77,106,97,73,40,24,22,35,52,34,21,20,18,23,49,64,35,29,30,27,25,24,26,29,25,25,30,28,26,26,25,27,28,27,25,23,20,22,20,18,20,21,20,20,20,21,21,20,21,23,21,11,6,9,10,11,13,13,19,20,22,21,18,17,24,28,26,26,31,33,35,37,39,41,41,45,47,49,58,61,63,69,69,72,72,68,70,70,70,71,66,65,63,62,63,64,57,59,67,73,75,78,79,77,78,79,79,41,39,37,37,37,36,37,36,34,34,34,30,27,25,24,22,25,29,32,33,33,32,34,37,39,39,38,39,40,41,41,39,33,39,65,104,121,82,40,27,25,33,59,53,38,34,28,26,29,34,29,28,29,28,23,24,27,28,30,28,30,28,25,26,25,24,26,25,24,24,23,22,19,18,18,19,20,19,21,20,21,17,18,22,18,13,8,8,10,11,15,17,16,17,17,20,19,20,26,29,27,29,33,36,37,36,37,39,40,44,51,55,62,63,68,71,69,71,71,73,74,74,75,74,74,77,75,66,65,64,61,62,67,72,74,78,79,78,77,81,79,43,42,38,38,37,37,38,37,38,37,31,28,27,27,23,23,30,35,34,37,38,39,36,38,44,45,45,46,45,43,43,43,39,41,49,67,82,60,32,31,28,27,46,67,58,63,50,26,25,26,27,28,32,33,28,29,29,31,32,32,32,30,27,24,27,26,25,25,24,28,25,18,18,19,18,20,21,22,21,21,21,18,19,18,16,15,13,12,14,14,14,18,16,15,17,18,19,25,30,33,31,31,34,36,37,37,36,37,38,51,60,63,64,64,68,71,71,72,75,78,76,78,79,78,82,81,80,75,70,66,63,61,64,71,76,77,76,78,79,79,81,43,41,39,40,39,38,38,38,38,33,30,28,29,25,22,28,35,41,41,43,45,45,44,47,50,52,53,53,52,50,51,51,47,50,47,42,40,37,46,56,58,49,38,56,50,59,61,28,23,24,30,32,35,41,38,28,27,30,30,31,31,33,29,24,25,25,24,23,32,36,21,19,19,19,22,24,24,23,21,22,23,20,20,18,19,19,19,22,24,21,18,15,14,19,21,22,20,28,34,33,33,33,34,34,34,39,39,38,40,52,62,64,64,66,67,70,72,75,77,79,79,79,78,78,82,82,81,80,75,73,68,61,61,68,75,75,75,79,78,79,82,44,43,40,40,41,41,43,40,34,33,34,26,25,23,26,33,40,41,45,50,54,59,59,55,58,63,65,66,65,59,57,58,54,47,46,43,44,47,77,93,73,63,47,39,36,39,52,43,26,24,28,35,54,49,40,33,33,32,31,29,30,34,30,25,23,23,25,23,28,28,19,18,19,22,23,23,26,23,21,21,21,19,20,20,24,28,26,27,26,25,22,16,14,18,21,25,25,28,33,32,31,31,34,34,33,37,39,42,44,48,56,61,62,63,64,70,74,77,76,77,81,79,79,82,82,81,81,80,78,74,69,64,61,64,74,75,78,78,77,78,81,46,44,44,45,43,42,40,37,35,37,35,25,24,24,29,36,42,45,53,61,66,76,84,71,77,88,93,95,93,81,71,66,68,72,59,46,62,75,82,80,51,49,53,40,38,34,35,39,29,26,25,44,59,35,33,36,32,30,29,29,31,35,30,22,20,21,22,22,20,22,22,22,22,24,25,25,24,22,24,21,20,21,21,28,32,31,29,31,27,23,20,18,15,17,19,23,30,32,32,33,32,31,35,36,37,38,40,43,46,48,52,59,62,65,67,71,73,74,77,80,80,78,82,82,82,79,81,84,80,75,72,67,64,65,70,72,75,77,77,78,82,47,47,48,45,45,42,37,36,38,39,34,26,23,26,29,35,40,45,55,64,75,95,117,104,116,127,136,143,139,116,88,85,107,110,78,48,56,67,60,50,43,40,42,42,36,31,31,32,32,28,26,45,44,25,30,34,32,29,28,28,30,34,28,19,18,20,19,21,17,20,21,20,24,24,23,23,22,19,22,25,26,26,25,31,34,32,31,30,27,20,17,16,16,19,20,20,26,32,31,32,32,33,38,39,38,40,40,41,44,46,48,55,63,69,71,71,73,75,77,80,79,77,81,83,82,80,82,85,81,79,76,71,68,65,68,74,76,76,76,78,85,48,48,47,45,46,45,39,34,34,32,31,27,24,26,33,37,40,45,55,68,83,102,131,144,170,198,211,219,200,149,105,95,123,108,73,64,61,56,50,57,71,59,48,67,69,47,34,36,35,31,29,34,33,28,30,32,30,29,29,29,33,34,27,21,21,22,17,16,17,19,23,22,21,24,23,21,22,23,24,28,34,34,31,35,35,33,31,26,23,21,20,19,22,22,19,21,23,28,33,33,31,34,38,40,40,40,40,40,43,44,46,53,63,67,70,71,72,75,78,79,78,77,80,82,80,82,84,86,84,83,78,75,71,66,66,70,73,74,73,76,83,47,47,51,46,39,40,36,32,31,28,27,25,24,29,39,41,45,52,68,95,121,120,123,162,220,252,255,244,205,159,125,101,102,100,103,112,86,64,58,67,95,85,61,69,79,62,40,39,38,37,32,26,28,30,32,34,30,29,30,31,33,32,25,21,19,20,22,18,21,25,30,31,27,25,22,18,22,30,32,35,40,38,38,38,36,33,26,22,24,26,24,23,20,19,19,20,23,28,34,34,33,34,38,40,41,39,41,40,45,50,52,55,59,67,69,71,75,75,78,80,81,78,77,82,80,82,82,85,85,83,80,80,74,68,66,65,67,71,73,77,84,46,43,44,39,35,34,34,33,32,29,27,24,22,30,38,46,57,63,81,108,140,166,170,179,201,203,189,171,149,128,112,101,94,96,123,144,115,79,62,69,102,107,92,68,50,45,40,38,39,39,35,34,32,30,30,33,32,29,27,29,30,27,26,25,22,19,23,28,34,38,40,39,37,32,27,29,33,36,37,38,40,38,36,37,35,31,24,23,25,27,27,24,19,22,22,21,24,28,32,33,34,35,35,39,41,39,42,41,48,53,56,58,60,64,67,70,77,76,76,81,81,80,85,82,84,83,84,86,85,84,85,82,76,70,68,67,67,70,74,81,89,43,42,38,36,35,35,34,36,37,31,25,24,25,36,43,52,63,71,80,94,119,157,190,195,179,159,141,136,133,128,121,107,95,92,100,120,127,95,65,69,100,119,93,61,48,43,41,42,40,39,39,39,33,29,30,32,32,29,29,29,28,26,29,29,26,20,26,36,40,43,43,43,43,41,45,44,41,40,42,40,38,38,35,36,36,32,26,25,27,28,31,27,23,26,24,23,25,28,33,36,36,35,35,36,39,38,40,41,45,53,57,58,60,62,65,69,74,76,75,78,81,78,82,76,84,87,86,86,86,86,86,83,78,74,76,75,73,75,79,86,93,44,42,39,38,37,38,38,37,35,29,27,25,27,39,47,53,63,74,80,87,102,133,180,219,210,172,158,173,190,186,169,137,108,97,91,86,97,97,73,69,85,93,94,83,64,50,42,41,40,38,36,37,34,30,31,33,33,29,28,29,29,31,32,29,27,26,29,38,40,40,44,45,44,47,50,49,46,45,44,42,39,41,40,37,37,37,31,27,30,31,31,29,28,31,31,25,25,28,34,35,36,33,34,37,38,38,39,41,41,50,56,59,60,63,64,68,73,76,76,77,81,78,81,79,81,87,88,87,89,91,89,85,80,80,79,79,78,79,79,86,92,42,40,39,39,42,42,38,35,34,32,29,26,28,40,48,51,60,69,77,100,127,158,211,255,258,219,209,235,258,251,208,155,119,109,97,82,78,78,72,67,63,61,78,97,75,49,45,45,42,42,43,34,34,31,32,33,32,30,29,31,32,31,30,30,28,28,29,37,42,42,44,45,47,49,47,48,50,47,45,41,43,43,43,40,40,43,40,30,28,31,31,30,30,32,33,28,28,31,31,31,31,31,34,36,36,37,39,41,42,43,50,56,58,60,64,69,70,76,82,82,77,79,85,84,86,90,91,90,91,91,90,90,86,86,83,79,83,86,86,88,92,42,42,42,45,43,41,39,39,36,33,30,26,30,42,53,57,62,69,85,127,173,213,253,282,298,291,294,305,311,294,231,173,146,123,99,89,84,77,72,69,66,61,57,64,62,50,53,52,41,43,45,34,32,32,33,32,34,33,30,32,34,32,33,30,28,29,30,36,42,45,46,47,48,50,49,48,49,48,47,45,47,47,46,43,41,43,43,36,29,28,31,34,33,34,34,31,30,31,29,31,31,33,34,34,35,35,37,41,42,42,47,49,52,54,58,68,72,76,79,81,81,79,91,89,86,88,90,92,91,91,90,93,90,87,88,85,88,92,94,94,96,45,46,46,48,44,41,43,43,39,35,29,25,32,42,49,57,67,77,96,136,188,249,283,307,330,336,343,340,335,319,284,240,200,153,109,96,93,85,76,71,67,63,55,49,51,52,55,49,41,39,38,33,32,32,34,33,35,35,31,32,34,33,33,31,27,29,31,37,46,47,48,49,47,50,49,47,49,48,49,50,49,49,47,46,43,42,43,37,31,30,32,34,35,35,36,34,29,27,29,30,32,34,33,31,32,34,35,37,39,42,48,49,52,55,56,63,68,70,73,78,82,80,87,87,85,87,88,93,93,93,92,91,89,90,90,89,93,96,97,98,98,51,49,49,49,46,43,43,43,40,36,28,25,32,42,48,55,65,80,102,128,172,243,292,322,348,351,348,343,344,334,330,293,229,166,117,109,110,95,77,73,67,60,60,58,54,56,54,50,46,40,37,35,31,32,34,34,34,35,34,32,33,35,31,32,29,28,31,36,48,48,49,50,47,50,49,47,50,49,51,51,50,50,50,48,45,43,41,36,30,31,32,34,36,37,37,36,29,25,33,33,30,32,31,28,33,36,35,36,37,40,46,51,53,58,61,62,62,66,70,76,78,79,83,85,88,89,89,93,94,95,93,93,94,94,91,94,100,99,101,100,101,55,54,52,48,46,43,37,36,36,32,26,25,32,41,50,59,68,81,114,151,188,235,287,327,359,358,346,340,338,327,326,266,193,153,142,137,110,95,82,78,69,67,66,61,57,62,61,58,52,47,42,39,33,32,35,36,37,36,34,33,32,32,31,31,31,30,35,41,49,49,49,50,50,51,51,50,52,51,52,52,51,50,51,49,47,44,43,39,33,31,32,34,36,38,37,38,36,35,40,39,31,30,30,29,32,34,34,36,39,38,41,47,51,59,66,64,63,68,71,73,77,80,83,86,90,91,92,92,93,97,98,95,95,96,94,97,102,101,103,102,101,54,51,47,44,42,39,35,32,31,27,28,27,35,44,50,62,81,101,135,187,243,295,330,355,370,362,353,344,339,329,315,270,208,177,186,159,115,97,88,79,76,75,71,78,78,73,68,61,53,49,45,40,35,35,36,37,37,36,34,33,30,28,32,32,31,33,41,46,48,51,51,49,51,51,52,51,52,52,53,52,49,50,48,48,48,47,46,43,41,37,32,33,34,38,37,39,41,42,42,41,36,35,33,31,28,31,35,35,37,35,37,45,50,59,67,64,64,68,71,74,78,78,80,86,89,91,93,93,94,97,97,95,95,98,100,101,102,103,101,102,101,51,46,44,43,41,40,39,35,27,25,28,30,37,45,54,64,85,114,152,209,286,353,375,377,360,342,331,313,312,318,318,316,280,256,232,181,134,112,96,81,85,84,88,112,110,85,66,60,54,51,45,41,38,37,36,37,37,35,34,32,28,31,32,34,31,34,44,47,46,50,51,51,53,53,52,51,53,54,51,51,50,50,48,48,48,47,46,46,42,40,33,31,31,37,40,40,43,44,43,42,41,40,35,31,29,31,33,33,33,33,40,47,53,60,67,68,66,68,71,73,78,80,82,85,88,90,91,93,94,95,96,98,98,100,101,101,102,103,102,104,106,49,47,48,44,44,42,39,32,26,28,27,33,41,48,55,62,79,110,154,207,282,354,375,359,318,287,270,251,248,261,294,329,320,326,282,205,158,136,117,99,95,100,131,150,117,86,80,70,57,51,43,42,40,37,36,37,37,34,33,33,29,32,33,34,35,34,41,46,48,52,52,54,55,54,52,52,54,54,51,49,51,51,50,50,49,47,46,42,38,35,32,30,30,35,39,41,43,44,43,46,45,41,35,30,31,31,31,34,36,40,45,48,57,63,68,71,71,71,74,74,76,82,85,86,88,91,91,93,95,95,95,98,100,101,101,99,102,103,105,104,105,52,52,50,45,41,36,30,26,28,30,32,35,43,51,57,63,77,105,142,187,254,334,359,312,267,230,206,195,194,226,270,317,326,342,329,269,211,187,161,126,108,121,154,145,99,107,120,84,58,52,48,42,40,38,37,37,37,35,33,34,33,32,33,34,37,36,39,46,50,52,54,56,55,54,53,53,53,53,53,53,54,54,52,51,49,48,44,40,37,32,29,32,35,35,40,43,43,45,46,47,46,46,39,34,32,32,35,37,43,47,49,52,59,66,69,73,77,77,79,77,73,77,86,88,91,93,94,96,97,96,98,100,99,101,103,102,102,104,105,103,105,53,51,46,41,34,30,26,26,27,29,34,36,41,48,58,67,80,103,130,175,236,306,336,277,221,186,160,164,197,244,290,326,336,347,355,336,305,264,208,152,140,154,156,122,98,123,134,99,68,57,51,43,41,39,37,38,38,35,34,35,35,34,33,33,33,38,44,48,52,52,54,57,54,53,53,53,52,52,55,55,55,56,54,52,50,48,44,41,35,31,31,35,37,40,43,42,45,44,46,44,45,47,45,41,35,36,39,41,44,48,54,58,61,69,73,78,82,81,82,78,74,76,84,90,91,93,96,95,97,98,99,100,99,101,103,104,102,103,105,105,104,51,44,43,39,32,32,28,25,27,27,32,38,42,49,59,69,79,97,131,185,231,262,289,251,188,153,136,156,216,265,316,345,353,362,366,361,364,323,244,196,204,204,174,137,124,124,137,120,81,64,53,46,43,38,39,38,38,36,34,35,35,35,35,34,34,41,47,49,52,54,54,55,53,52,53,55,54,53,57,57,55,55,54,53,50,48,46,42,34,31,32,36,36,40,43,43,45,44,44,44,46,46,47,46,39,39,40,43,46,48,54,59,63,72,76,82,83,81,82,83,79,79,84,91,91,92,95,94,96,100,98,99,100,100,102,104,103,104,107,107,103,48,43,46,43,38,40,33,27,28,28,30,42,48,53,59,65,73,86,127,181,211,217,219,207,168,133,125,154,211,258,297,327,352,365,369,369,368,348,291,257,267,251,203,186,179,156,147,124,90,64,56,51,45,41,38,39,38,36,35,35,33,32,35,33,35,40,45,47,49,54,54,54,52,54,57,55,56,57,57,58,56,53,52,51,49,47,45,42,37,34,33,37,36,38,44,44,45,45,45,46,46,45,47,48,42,38,40,45,47,49,54,61,66,74,80,82,82,84,84,85,83,83,87,91,92,92,92,94,95,99,98,99,100,101,103,104,105,105,107,107,106]};var{facadePad:f1,canvasPBR:p1,patchSurface:Vu,rng:Xu,tileFbm:Wu}=_n,pl=(i,e,t=8,n=5)=>{let{w:s,h:r}=i;i.box(0,0,s,r,{color:"#ece6da",up:128,paint:1,rough:.82});for(let a=0;a<t;a++)for(let o=-1;o<n;o++){let l=e()>.5?255:120,c=(o+a%2*.5)*s/n,h=a*r/t;i.c.fillStyle=`rgba(${l},${l},${l*.94},${e()*.07})`,i.c.fillRect(c,h,s/n,r/t),i.c.fillStyle="rgba(90,78,62,.13)",i.c.fillRect(c,h,2,r/t),i.c.fillRect(0,h,s,2),i.d.fillStyle="rgb(119,119,119)",i.d.fillRect(c,h,3,r/t),i.d.fillRect(0,h,s,3)}},Bs=(i,e,t,n,s,r,a,o,l=0,c=6)=>{i.box(e,t,n,s,{color:o,up:100,rough:.45,arch:l});let h=(n-c)/r,d=(s-c)/a;for(let f=0;f<r;f++)for(let u=0;u<a;u++){let m=e+c+f*h,y=t+c+u*d,g=(m+h/2-e-n/2)/(n/2-4),x=Math.max(0,(t+l-y)/(l||1));l&&g*g+x*x>.95||i.box(m,y,h-c,d-c,{color:"#1c2529",up:78,rough:.1,glass:1})}};function Y4(i,e,t,n,s,r,a,o){for(let l=0;l<r;l++)for(let[c,h]of[[i.c,l%2?a:o],[i.d,l%2?"rgb(176,176,176)":"rgb(168,168,168)"],[i.m,l%2?"rgb(0,150,0)":"rgb(0,120,0)"]])c.beginPath(),c.arc(e,t,s,Math.PI+l/r*Math.PI,Math.PI+(l+1)/r*Math.PI),c.arc(e,t,n,Math.PI+(l+1)/r*Math.PI,Math.PI+l/r*Math.PI,!0),c.closePath(),c.fillStyle=h,c.fill()}function yn(i,e,t,n,s,r){i.beginPath();for(let a=0;a<s*2;a++){let o=a/s*Math.PI,l=a%2?n*.62:n;i[a?"lineTo":"moveTo"](e+Math.cos(o)*l,t+Math.sin(o)*l)}i.closePath(),i.fillStyle=r,i.fill()}function Z4(i,e,t){pl(i,e,16,3);let n=256,s=148,r=420,a="#a98745";i.box(0,0,512,40,{color:"#d9d2c4",up:190,paint:.7}),i.box(0,60,512,86,{color:"#e2dac9",up:150,paint:.6});for(let o=0;o<8;o++)yn(i.c,32+o*64,103,28,8,"#8f8a80"),yn(i.c,32+o*64,103,17,8,"#efe9dc"),yn(i.d,32+o*64,103,28,8,"rgb(120,120,120)");i.shade(0,146,512,30,.35),i.box(0,940,512,84,{color:"#5d5a58",up:160,paint:.1,rough:.35}),i.box(0,930,512,12,{color:"#cfc7b6",up:190,paint:.5}),Y4(i,n,r,s,s+56,17,"#f3efe6","#7f8183");for(let o of[-1,1])for(let l=0;l<12;l++)i.box(o<0?n-s-56:n+s,r+l*43,56,43,{color:l%2?"#f3efe6":"#7f8183",up:l%2?176:168,rough:.55});if(i.box(n-s,r-s,s*2,936-r+s,{color:"#3a342b",up:60,arch:s,rough:.7}),Bs(i,n-s+14,r-s+14,s*2-28,t?330:640,8,t?10:19,a,s-14,5),t){i.box(n-s+10,612,s*2-20,324,{color:"#4b3420",up:96,rough:.4});for(let o of[0,1]){let l=n-s+16+o*136;i.box(l,620,130,312,{color:"#5d4025",up:118,rough:.4});for(let c=0;c<5;c++)for(let h=0;h<2;h++)yn(i.c,l+33+h*64,652+c*62,27,8,"#b8934a"),yn(i.c,l+33+h*64,652+c*62,15,8,"#6b4a2a"),yn(i.d,l+33+h*64,652+c*62,27,8,"rgb(150,150,150)")}}i.shade(n-s,r-s,s*2,190,.6,s),i.shade(n-s,r-s,34,936-r+s,.5,s,!1);for(let o of[n-s-6,n+s-14])i.box(o,r+4,20,520,{color:"#f1ede4",up:205,rough:.35}),i.box(o-6,r-20,32,30,{color:a,up:220,rough:.3}),i.box(o-6,906,32,30,{color:a,up:215,rough:.3})}function $4(i,e,t){let{w:n,h:s}=i,r=n/2;if(pl(i,e,7,3),t==="hotelLengkung"&&(i.box(r-118,92,236,452,{color:"#f4efe3",up:165,paint:.7,arch:118}),Bs(i,r-88,124,176,404,3,5,"#6e5a42",88),i.shade(r-88,124,176,90,.5,88),i.box(r-130,544,260,22,{color:"#e9e2d3",up:200,paint:.8}),i.shade(r-130,566,260,40,.35)),t==="hotelRawasyin"){i.box(r-130,70,260,500,{color:"#6a4a2f",up:205,rough:.6}),i.box(r-142,60,284,26,{color:"#553a24",up:230});for(let a=0;a<3;a++)for(let o=0;o<3;o++)Bs(i,r-118+o*80,108+a*148,74,132,5,8,"#7d5a3a",0,5);i.box(r-142,566,284,24,{color:"#553a24",up:230}),i.shade(r-142,590,284,44,.5)}if(t==="hotelLurus"){i.box(56,110,n-112,440,{color:"#d9d0be",up:145,paint:.7}),Bs(i,76,130,n-152,330,4,2,"#8a8172"),i.box(56,470,n-112,90,{color:"#cdc3b0",up:210,paint:.8});for(let a=0;a<9;a++)yn(i.c,90+a*41.5,515,17,8,"#8d7d66");i.shade(76,130,n-152,70,.55)}t==="toko"&&(i.box(0,0,n,100,{color:"#ddd3c0",up:180,paint:.7}),i.box(40,112,n-80,74,{color:["#2f5a48","#6b4327","#2b4a66"][e()*3|0],up:160,rough:.4}),Bs(i,40,196,n-80,s-220,4,2,"#5a5148"),i.box(0,s-26,n,26,{color:"#6d655b",up:170}),i.shade(40,196,n-80,90,.5)),t==="masjid"&&(i.box(r-116,96,232,500,{color:"#e9e4d8",up:170,arch:116,rough:.8}),i.box(r-84,130,168,440,{color:"#3b2a1c",up:80,arch:84}),Bs(i,r-76,138,152,424,4,9,"#7a5a36",76,5),i.shade(r-84,130,168,100,.5,84))}function J4(){let i=f1(1024,1024),e=Xu(17),t=16,n=64;i.box(0,0,1024,1024,{color:"#e4e1da",up:150,rough:.5});for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=222+e()*20,o=r===0||s===0||r===15||s===15;i.box(r*n,s*n,n,n,{color:o?`rgb(${a*.66},${a*.63},${a*.6})`:`rgb(${a},${a*.985},${a*.95})`,up:148+e()*5,rough:o?.4:.32+e()*.2})}for(let[s,r,a,o]of[[i.c,"#8d8880","#efece4","#a3695a"]])s.save(),s.translate(512,512),yn(s,0,0,236,8,r),yn(s,0,0,206,8,a),s.rotate(Math.PI/8),yn(s,0,0,120,8,r),yn(s,0,0,96,8,o),yn(s,0,0,48,8,a),s.restore();for(let s=0;s<90;s++){i.c.strokeStyle=`rgba(120,118,116,${.05+e()*.1})`,i.c.lineWidth=1+e()*1.5,i.c.beginPath();let r=e()*1024,a=e()*1024;i.c.moveTo(r,a);for(let o=0;o<4;o++)i.c.lineTo(r+=e()*70-35,a+=e()*70-35);i.c.stroke()}for(let s of[i.c,i.d]){s.fillStyle=s===i.c?"rgba(80,76,70,.5)":"rgb(118,118,118)";for(let r=0;r<t;r++)s.fillRect(r*n,0,2,1024),s.fillRect(0,r*n,1024,2)}return p1(...i.C,3)}var d1=(i,e,t,n=40)=>$i(512,(s,r)=>{let a=Wu(s,r,n,4,t),o=Wu(s,r,4,4,t+3),l=.7+a*.5;return{h:a,r:(i[0]+(e[0]-i[0])*o)*l,g:(i[1]+(e[1]-i[1])*o)*l,b:(i[2]+(e[2]-i[2])*o)*l,rough:.95}},{strength:4});function qu(i){let e=(h,d={},f="plain")=>Vu(new Rt({...h,roughness:1,...d}),i,f),t=(h,d)=>{for(let f of Object.values(h))f.repeat.setScalar(1/d);return h},n=h=>({polygonOffset:!0,polygonOffsetFactor:-h,polygonOffsetUnits:-h*6}),s=(h,d)=>{let f=new Rt(h);return f.userData.noTint=!0,Vu(f,i,d??"plain")},r=Xu(41),a={},o=(h,d,f,u,m=7)=>{let y=f1(d,f);u(y);let g=p1(...y.C,m);return a[h]=e(g,{},"facade"),g},l=[];for(let[h,d]of[["nabawi",!1],["nabawiPintu",!0]]){let f=o(h,512,1024,u=>Z4(u,r,d));a[h].emissiveMap=f.map,a[h].emissive.set(16768942),l.push(a[h])}for(let h of["hotelLengkung","hotelRawasyin","hotelLurus","toko","masjid"])o(h,512,640,d=>$4(d,r,h));o("polos",256,256,h=>pl(h,r,4,2),4);let c=d1([.24,.24,.245],[.3,.295,.29],5,60);return Object.assign(a,{menara:e(t(p1(...(h=>(pl(h,r,6,3),h.C))(f1(512,512)),3),1.4),{emissive:16769976}),emas:e({},{color:13146684,metalness:.85,roughness:.3,emissive:13144634}),kubahHijau:e({},{color:1928003,roughness:.5,emissive:1928003}),kubahPerak:e({},{color:12172476,roughness:.34,metalness:.55,emissive:10132636}),kubahBatu:e({},{color:14275267,roughness:.7,emissive:14272678}),atap:e(t(Xr({nx:6,ny:6,base:[.83,.8,.74],tintB:[.72,.68,.62],vary:.05,seed:3,gap:.03,round:.04}),9)),atapDatar:e(t(s1({seed:12,stain:.3}),6),{color:13222580}),besi:e({},{color:3881527,roughness:.5,metalness:.4}),dasar:e(t(Xr({nx:8,ny:8,base:[.66,.62,.55],tintB:[.6,.55,.49],vary:.07,seed:4,gap:.014,round:.04,strength:3}),5),{},"ground"),marmer:e(t(J4(),12.8),{color:16773599,...n(2)},"polished"),aspal:e(t(c,5),n(4),"ground"),kerb:e({},{color:13617338,roughness:.85,...n(3)},"ground"),jalur:e(t(Xr({nx:5,ny:10,base:[.72,.66,.58],tintB:[.62,.5,.43],vary:.08,seed:8,gap:.05}),2.4),n(5),"ground"),garis:e({},{color:14210508,roughness:.8,...n(6)},"ground"),rumput:e(t(r1(),3),n(5),"ground"),pasir:e(t(d1([.58,.5,.41],[.68,.6,.5],9),7),n(3),"ground"),gunung:e(t(d1([.8,.78,.76],[1,.98,.95],11,12),420))}),a.malam=h=>{for(let d of l)d.emissiveIntensity=h*.26;a.menara.emissiveIntensity=h*.2,a.emas.emissiveIntensity=h*.45,a.kubahHijau.emissiveIntensity=h*.22,a.kubahPerak.emissiveIntensity=h*.3,a.kubahBatu.emissiveIntensity=h*.16},{M:a,polos:s}}var{pairs:vn,outward:_l,sweep:Mn,cap:bi,inside:Ei,ringArea:K4}=_n,xl=[[.93,.87,.76],[.98,.93,.84],[.88,.8,.69],[.96,.9,.85],[.85,.79,.72],[1,.97,.91]],Ki=461699097,ml=486835591,j4=369055309,Zt=[[-343,-358],[322,-358],[322,-46],[228,-14],[212,6],[212,197],[-343,197]],Ti=(i,e,t,n)=>[[i-t/2,e-n/2],[i+t/2,e-n/2],[i+t/2,e+n/2],[i-t/2,e+n/2]];function ta(i,e,t,n,s,r,a,o,l=0){let c=_l(e,t)[2],h=Math.max(1,Math.round(c/r)),d=Math.max(1,Math.round((s-n)/a));i.quad([t[0],n,t[1]],[e[0],n,e[1]],[e[0],s,e[1]],[t[0],s,t[1]],[0,0,h,0,h,d,0,d],[...o,l])}function Q4(i){let e=`${i.e??""} ${i.n??""}`;if(i.h>6&&i.h<80)return i.h/3.5;if(i.l)return i.l;if(i.w||/^\s*\d{3}/.test(e)||Ei(Zt,i.x,i.z))return 0;if(i.z>195&&i.z<248&&i.x>-312&&i.x<190)return 2;if(/Museum|Laundry|Ministry|Court|Direct/i.test(e))return 4;if(i.a<60)return 1;let t=i.r();return i.t==="hotel"||/hotel|suites|tower/i.test(e)||i.a>1100?10+t*5|0:i.a>420?7+t*5|0:2+t*5|0}function Yu(i,e,t){let n=new wi(170),s=new Qr,r=vn(i.buildings.find(u=>u.id===Ki).p),a=new Map,o=25,l=[],c=[];for(let u of i.buildings){let m=vn(u.p),y=m.map(M=>M[0]),g=m.map(M=>M[1]),x={...u,ring:m,x:(Math.min(...y)+Math.max(...y))/2,z:(Math.min(...g)+Math.max(...g))/2,r:si(u.id)};if(!(u.id!==Ki&&Ei(r,x.x,x.z)||u.k==="roof"||u.m)){x.lt=u.id===Ki||u.id===ml?0:Q4(x),x.H=u.id===Ki||u.id===ml?12.6:x.w?x.a>600?8.5:7:x.lt?x.lt===1?4:5+(x.lt-1)*3.5:5,l.push(x),s.add(m);for(let M=Math.floor(Math.min(...y)/o);M<=Math.max(...y)/o;M++)for(let w=Math.floor(Math.min(...g)/o);w<=Math.max(...g)/o;w++){let S=`${M},${w}`;(a.get(S)??a.set(S,[]).get(S)).push(x)}}}let h=(u,m)=>(a.get(`${Math.floor(u/o)},${Math.floor(m/o)}`)??[]).find(y=>Ei(y.ring,u,m));for(let u of l){if(u.id===Ki)continue;let{ring:m,H:y,r:g}=u,x=_=>n.at(u.x,u.z,_),M=u.id===ml?[1,.98,.94]:u.id===j4?[.62,.58,.54]:xl[g()*xl.length|0],w=[...M,0],S=[...M.map(_=>_*1.06),0],T=(_,p,v,R,A)=>m.forEach((P,L)=>{let k=m[(L+1)%m.length],B=_l(P,k)[2];B>.3&&ta(x(B<R*.6?"polos":v),P,k,_,p,R,B<R*.6?3.8:A,M,g())});if(u.id===ml){T(0,y,"nabawi",6,20),m1(u,x,w,1.1);continue}if(u.w){em(u,x,T,M,w);continue}if(u.lt<5){let _=u.lt<2;T(0,_?y:5,_?u.a>100?"masjid":"polos":"toko",_?4.6:5,9),_||T(5,y,"hotelLengkung",3.8,3.5)}else{let _=["hotelLengkung","hotelRawasyin","hotelLurus"][g()*3|0],p=g()<.5?"hotelLengkung":_,v=5+3.5*2,R=y-3.5;T(0,5,"toko",5,9),T(5,v,p,3.8,3.5),T(v,R,_,3.8,3.5),T(R,y,"hotelLengkung",3.8,3.5);for(let A of[5,v,R])Mn(x("polos"),m,[[0,A-.3],[.35,A-.1],[.35,A+.15],[0,A+.3]],S,.3)}if(Mn(x("polos"),m,[[0,y-.5],[.55,y-.1],[.55,y+.15],[0,y+.3]],S,.3),m1(u,x,w,u.lt>4?1.3:.7),u.a>250)for(let _=0,p=Math.min(9,u.a/130);_<p;_++){let v=qr(m),R=(g()*1.5-.75)*v.hl,A=(g()*1.4-.7)*v.hw,P=v.x+v.dx*R-v.dz*A,L=v.z+v.dz*R+v.dx*A;Ei(m,P,L)&&c.push({x:P,z:L,y,ry:Math.atan2(-v.dz,v.dx),s:_?[1.6+g()*2,1.3+g(),1.4+g()*1.4]:[6,3.4,5]})}}tm(i,e,t,n,s);for(let u of n.meshes(e))t.add(u);let d=new qt(1,1,1).translate(0,.5,0),f=new Rt({color:12169893,roughness:.8});return Nn(t,[{geometry:d,material:f}],c,{cell:260}),{list:l,col:s,at:h,masjid:r}}function m1(i,e,t,n){let{ring:s,H:r}=i;Mn(e("polos"),s,[[0,r],[0,r+n],[-.35,r+n],[-.35,r]],t,.3),bi(e("atapDatar"),s,r+.05,[.95,.95,.95,0])}function em(i,e,t,n,s){let{ring:r,H:a,r:o}=i,l=qr(r),c=(y,g)=>[l.x+l.dx*y-l.dz*g,l.z+l.dz*y+l.dx*g];t(0,a,"masjid",4.4,20),Mn(e("polos"),r,[[0,a-.5],[.3,a-.2],[.3,a+.1],[0,a+.2]],s,.3),m1(i,e,s,.8);let h=Math.max(1,Math.round(l.hl/5.5)),d=Math.max(1,Math.round(l.hw/6)),f=Math.min(l.hl/h,l.hw/d)*.74;for(let y=0;y<h;y++)for(let g=0;g<d;g++){let[x,M]=c(((y+.5)/h*2-1)*l.hl*.92,((g+.5)/d*2-1)*l.hw*.92);Ei(r,x,M)&&zs(e,x,M,a,f,1.1,"kubahBatu",[1.08,1.06,1.02,0])}let[u,m]=c(l.hl*.84,l.hw*.78);Ei(r,u,m)&&g1(e,u,m,a+15,1.35,n)}var gl=(i,e,t,n,s=Math.PI/n)=>Array.from({length:n},(r,a)=>{let o=s+a/n*Math.PI*2;return[i+Math.cos(o)*t,e+Math.sin(o)*t]});function zs(i,e,t,n,s,r,a,o,{n:l=24,tinggi:c=1.02,puncak:h=!0}={}){Mn(i("polos"),gl(e,t,s*1.04,l),[[0,n-.3],[0,n+r-.2],[s*.06,n+r-.05],[s*.06,n+r+.12],[-.1,n+r+.2]],[1,.98,.93,0],.3);let d=[],f=12,u=n+r+.1;for(let m=0;m<=f;m++){let y=m/f*Math.PI/2;d.push(new ae(Math.max(0,s*Math.cos(y)*(1+.05*Math.sin(y*2))),s*c*(Math.sin(y)+.09*Math.pow(m/f,5))))}return i(a).add(new jt(d,l),new Ze().makeTranslation(e,u,t),o),h&&Zu(i,e,u+s*c*1.08,t,Math.max(.35,s*.13)),u+s*c*1.09}function Zu(i,e,t,n,s){let r=(...l)=>new ae(...l),a=new jt([r(.32,0),r(.12,.5),r(.34,1),r(.34,1.3),r(.1,1.8),r(.24,2.2),r(.07,2.6),r(.05,4)],10),o=new Ze().makeScale(s,s,s).setPosition(e,t,n);i("emas").add(a,o),i("emas").add(new Ar(.8,.13,6,20,4.9).rotateZ(Math.PI/2+.69).translate(0,4.8,0),o)}function g1(i,e,t,n,s,r=[1,1,1],a="saudi"){let o=[...r,0],l=[r[0]*.82,r[1]*.8,r[2]*.78,0],c=i("menara"),h=Math.SQRT2,d=(_,p,v,R)=>{Mn(c,_,[[0,p-R],[v*.3,p-R*.7],[v*.38,p-R*.45],[v*.75,p-R*.2],[v,p],[v,p+.28],[v+.12,p+.3],[v+.12,p+.42],[v-.1,p+.42],[v-.1,p+1.25],[v-.25,p+1.25],[v-.25,p+.3],[0,p+.3]],o,.33)},f=(_,p,v,R)=>{let A=gl(e,t,p,_),P=R-v;Mn(c,A,[[0,v],[0,R]],o,.33);for(let L of[.12,.5,.86])Mn(c,A,[[0,v+P*L-.3],[s*.06,v+P*L-.15],[s*.06,v+P*L+.15],[0,v+P*L+.3]],l,.33);return A},u=[0,.27,.5,.74,.84].map(_=>_*n),m=f(4,s*h,0,u[1]);Mn(c,m,[[s*.1,0],[s*.1,n*.02],[0,n*.025]],l,.33),d(m,u[1],s*.42,s*.75);for(let _=0;_<4;_++){let p=_*Math.PI/2,v=[Math.cos(p),Math.sin(p)],R=[-v[1],v[0]];for(let A of[.35,.68]){let P=(k,B)=>[e+v[0]*(s+.04)-R[0]*k,u[1]*A+B,t+v[1]*(s+.04)-R[1]*k],L=s*.3;i("besi").quad(P(-L,-s*.7),P(L,-s*.7),P(L,s*.6),P(-L,s*.6)),i("besi").tri(P(-L,s*.6),P(L,s*.6),P(0,s))}}let y=f(8,s*.92,u[1],u[2]);d(y,u[2],s*.42,s*.7);let g=f(a==="lama"?12:16,s*.72,u[2],u[3]);d(g,u[3],s*.36,s*.6);for(let _=0;_<8;_++){let p=_/8*6.2832;c.add(new Ln(s*.07,s*.08,u[4]-u[3],6),new Ze().makeTranslation(e+Math.cos(p)*s*.5,(u[3]+u[4])/2,t+Math.sin(p)*s*.5),o,1)}Mn(c,gl(e,t,s*.26,8),[[0,u[3]],[0,u[4]]],l,.33);let x=gl(e,t,s*.62,16);Mn(c,x,[[0,u[4]-.3],[s*.14,u[4]],[s*.14,u[4]+.3],[-s*.1,u[4]+.4]],o,.33),bi(c,x,u[4]-.3,l);let M=(..._)=>new ae(..._),w=n*.065,S=a==="lama"?[M(s*.6,0),M(s*.5,w*.4),M(s*.1,w*1.5),M(0,w*1.55)]:[M(s*.5,0),M(s*.5,w*.35),M(s*.58,w*.55),M(s*.5,w*.95),M(s*.24,w*1.35),M(s*.1,w*1.6),M(0,w*1.62)];c.add(new jt(S,16),new Ze().makeTranslation(e,u[4]+.4,t),o);let T=u[4]+.4+w*1.55;Zu(i,e,T,t,Math.max(.2,(n-T)/5.75))}function tm(i,e,t,n,s){let r=vn(i.parks.find(u=>u.k==="cemetery").p),a=si(3),o=Ji(r,0),l=i.roads.filter(u=>u.k==="footway").map(u=>vn(u.p));s.add(r),o.forEach((u,m)=>{let y=o[(m+1)%o.length],[g,x,M]=_l(u,y),w=Math.ceil(M/60);for(let S=0;S<w;S++){let T=[u[0]+(y[0]-u[0])*S/w,u[1]+(y[1]-u[1])*S/w],_=[u[0]+(y[0]-u[0])*(S+1)/w,u[1]+(y[1]-u[1])*(S+1)/w],p=.3,v=[[T[0]+g*p,T[1]+x*p],[_[0]+g*p,_[1]+x*p],[_[0]-g*p,_[1]-x*p],[T[0]-g*p,T[1]-x*p]],R=n.at((T[0]+_[0])/2,(T[1]+_[1])/2,"polos");K4(v)<0&&v.reverse(),Mn(R,v,[[.12,0],[.12,.5],[0,.6],[0,2.3],[.15,2.4],[.15,2.6],[0,2.7]],[.95,.9,.82,0],.3),bi(R,v,2.7,[.95,.9,.82,0])}});let c=[],h=new gr(.34,0).scale(1,.75,.7).translate(0,.08,0),d=(u,m)=>l.some(y=>y.some((g,x)=>{if(!x)return!1;let M=y[x-1],w=M[0]-g[0],S=M[1]-g[1],T=Math.min(1,Math.max(0,((u-g[0])*w+(m-g[1])*S)/(w*w+S*S||1)));return Math.hypot(u-g[0]-w*T,m-g[1]-S*T)<2.6}));for(let u=234;u<806;u+=5.2)for(let m=-86;m<336;m+=2.7){let y=u+a()*.8,g=m+a()*.5;a()<.12||!Ei(r,y,g)||d(y,g)||c.push({x:y,z:g,ry:a()*6,s:.8+a()*.7})}let f=new Rt({color:9206890,roughness:.95});Nn(t,[{geometry:h,material:f,shadow:!1}],c,{cell:120})}var x1=i=>i.roads.filter(e=>!/footway|path|cycleway|track|steps|pedestrian/.test(e.k));function $u(i,e,t){let n=[],s=[1,1,1,0],r=(l,c,h)=>{let d=new Qt;h(d);let f=new mt(d.build(),e[l]);f.receiveShadow=!0,f.renderOrder=c,f.matrixAutoUpdate=!1,t.add(f),n.push(f)},a=x1(i),o=l=>Ei(Zt,(l[0][0]+l.at(-1)[0])/2,(l[0][1]+l.at(-1)[1])/2);return r("dasar",-8,l=>{for(let d=0;d<48;d++){let f=y=>[Math.cos(y/48*6.2832)*3e3,0,Math.sin(y/48*6.2832)*3e3],u=f(d),m=f(d+1);l.tri([0,0,0],m,u,[0,0,m[0],m[2],u[0],u[2]],[.95,.93,.9,0])}}),r("marmer",-7,l=>bi(l,Zt,0,s)),r("pasir",-6,l=>bi(l,vn(i.parks.find(c=>c.k==="cemetery").p),0,s)),r("kerb",-5,l=>{for(let c of a)Yr(l,vn(c.p),c.w+.7,0,s)}),r("aspal",-4,l=>{for(let c of a)Yr(l,vn(c.p),c.w,0,s)}),r("jalur",-3,l=>{for(let c of i.areas)c.k==="pedestrian"&&!o(vn(c.p))&&Math.abs(c.p[0])>100&&bi(l,vn(c.p),0,s);for(let c of i.roads){let h=vn(c.p);/footway|path|pedestrian/.test(c.k)&&!o(h)&&Yr(l,h,c.k==="pedestrian"?5:2,0,s)}}),r("rumput",-2,l=>{for(let c of i.parks)c.k!=="cemetery"&&bi(l,vn(c.p),0,s)}),r("garis",-1,l=>{for(let c of a){if(c.w<7)continue;let h=vn(c.p),d=0;for(let f=1;f<h.length;f++){let[u,m,y]=_l(h[f-1],h[f]),g=-m,x=u;for(;d<y;d+=9){let M=Math.min(y,d+3),w=(S,T)=>[h[f-1][0]+g*S+u*T,0,h[f-1][1]+x*S+m*T];l.quad(w(d,-.08),w(M,-.08),w(M,.08),w(d,.08),void 0,s,[0,1,0])}d-=y}}}),n}function Ju(i,e,t){let{n,half:s,h:r}=i,a=2*s/(n-1),o=(w,S)=>{let T=(w+s)/a,_=(S+s)/a,p=Math.min(n-2,Math.max(0,T|0)),v=Math.min(n-2,Math.max(0,_|0)),R=T-p,A=_-v,P=Math.hypot(w,S),L=Math.min(1,Math.max(0,(P-950)/500));return((r[v*n+p]*(1-R)+r[v*n+p+1]*R)*(1-A)+(r[(v+1)*n+p]*(1-R)+r[(v+1)*n+p+1]*R)*A-5)*L-2*(1-L)},l=2,c=(n-1)*l+1,h=new vt,d=[],f=[],u=[],m=[];for(let w=0;w<c;w++)for(let S=0;S<c;S++){let T=-s+S*a/l,_=-s+w*a/l,p=o(T,_),v=Math.hypot(o(T+60,_)-p,o(T,_+60)-p)/60,R=Math.min(1,Math.max(0,v*4.5-.35));if(d.push(T,p+R*(tn((T/2400%1+1)%1,(_/2400%1+1)%1,14,3,5)-.5)*46,_),u.push(T,_),f.push(.62-R*.33,.55-R*.33,.47-R*.29,0),S&&w){let A=w*c+S;Math.hypot(T,_)>950&&m.push(A-c-1,A-1,A,A-c-1,A,A-c)}}h.setAttribute("position",new Xe(d,3)),h.setAttribute("uv",new Xe(u,2)),h.setAttribute("aTint",new Xe(f,4)),h.setIndex(m),h.computeVertexNormals();let y=new mt(h,e.gunung);y.matrixAutoUpdate=!1,t.add(y);let g=si(99),x=new wi(1100),M=[y];for(let w=-3e3;w<3e3;w+=44)for(let S=-3e3;S<3e3;S+=40){let T=w+g()*14,_=S+g()*12,p=Math.hypot(T,_),v=o(T,_);if(p<930||p>2950||g()<.2||v>14||Math.abs((T+6e3)%330-160)<11||Math.abs((_+6e3)%410-200)<11)continue;let R=16+g()*18,A=15+g()*14,P=7+g()*11+(g()<.08?18:0),L=Math.max(0,v)-3,k=Ti(T,_,R,A),B=xl[g()*xl.length|0].map(Y=>Y*.92),H=x.at(T,_,p<1500?"hotelLurus":"polos");k.forEach((Y,N)=>ta(H,Y,k[(N+1)%4],L,L+P+3,3.8,3.5,B,g())),bi(x.at(T,_,"atapDatar"),k,L+P+3,[.92,.9,.86,0])}for(let w of x.meshes(e))w.castShadow=!1,t.add(w),M.push(w);return M}var{pairs:Ku,outward:nm,sweep:_1,cap:ju,inside:yl,ringArea:im}=_n,Hs=[1,.985,.95,0],lt=12.6,vl=[[[-32,-101],[21,-101],[21,-64],[-32,-64]],[[-32,-47],[20,-47],[20,-9],[-32,-9]]],y1=[25,26];function Qu(i,e,t){let n=new wi(130),s=Ku(i.buildings.find(h=>h.id===Ki).p),r=[],a=(h,d,f)=>h.forEach((u,m)=>{let y=h[(m+1)%h.length],[g,x,M]=nm(u,y),w=(u[0]+y[0])/2,S=(u[1]+y[1])/2,T=_=>n.at(w,S,_);if(!(M<.3)){if(M<3.4)ta(T("polos"),u,y,0,d,4,4,[1,.985,.95]);else{let _=Math.max(1,Math.round(M/6));for(let p=0;p<_;p++){let v=A=>[u[0]+(y[0]-u[0])*A/_,u[1]+(y[1]-u[1])*A/_],R=f&&M>14&&(_<6?p>0&&p<_-1:p%5===2);ta(T(R?"nabawiPintu":"nabawi"),v(p),v(p+1),0,d,9,40,[1,.985,.95],(m*7+p)*.618%1)}}for(let _=.8;_<M-.4;_+=1.5)r.push({x:u[0]+(y[0]-u[0])*_/M-g*.2,z:u[1]+(y[1]-u[1])*_/M-x*.2,y:d+1,ry:Math.atan2(g,x)})}});a(s,lt,!0);for(let h of vl)a([...h].reverse(),lt,!1);let o=h=>n.at(0,-100,h),l=vl.map(h=>h.map(d=>new ae(...d)));for(let h of[s,...vl])_1(o("polos"),h,h===s?[[0,lt-.6],[.35,lt-.35],[.35,lt-.1],[.7,lt+.1],[.7,lt+.35],[.1,lt+.45],[.1,lt+1],[-.5,lt+1],[-.5,lt]]:[[.5,lt],[.5,lt+1],[0,lt+1],[0,lt]],Hs,.3);{let h=s.map(f=>new ae(...f)),d=[...h,...l.flat()];for(let[f,u,m]of Cn.triangulateShape(h,l)){let y=[d[f],d[m],d[u]];im(y.map(g=>[g.x,g.y]))>0&&(y=[y[0],y[2],y[1]]),o("atap").tri(...y.map(g=>[g.x,lt,g.y]),y.flatMap(g=>[g.x,g.y]),Hs)}}let c=[];for(let h of[-1,1])for(let d=0;d<3;d++)for(let f=0;f<4;f++)c.push([-3+h*(92+d*34),-38-f*34]);for(let h of[-37,-3,31])c.push([h,-176]);for(let[h,d]of c){let f=Ti(h,d,18,18),u=m=>n.at(h,d,m);_1(u("polos"),f,[[0,lt],[0,lt+1.7],[.4,lt+1.9],[.4,lt+2.3],[-.4,lt+2.5]],Hs,.3),ju(u("atap"),Ji(f,-.4),lt+2.5,Hs),zs(u,h,d,lt+2.4,7.3,1.1,"kubahBatu",[1.02,.98,.9,0],{n:32,tinggi:.86})}for(let h=-49;h<38;h+=7)for(let d=1;d<50;d+=7)yl(s,h,d)&&Math.hypot(h-y1[0],d-y1[1])>13&&Math.hypot(h-3,d-37)>8&&Math.hypot(Math.abs(h+5)-40,d-42)>7&&zs(o,h,d,lt,2.5,.7,"kubahBatu",[1.04,1.03,1,0],{n:14,puncak:!1});{let[h,d]=y1,f=Ti(h,d,18,18);_1(o("polos"),f,[[0,lt],[0,lt+2.2],[.3,lt+2.4],[.3,lt+2.7],[-.3,lt+2.8]],Hs,.3),ju(o("atap"),f,lt+2.75,Hs);let u=7.6,m=lt+2.7,y=4.2;for(let g=0;g<16;g++){let x=g/16*6.2832,M=[Math.cos(x),Math.sin(x)],w=[-M[1],M[0]],S=(T,_)=>[h+M[0]*7.98-w[0]*T,m+_,d+M[1]*7.98-w[1]*T];o("besi").quad(S(-.55,1),S(.55,1),S(.55,2.9),S(-.55,2.9)),o("besi").tri(S(-.55,2.9),S(.55,2.9),S(0,3.5))}zs(o,h,d,m,u,y,"kubahHijau",[1,1,1,0],{n:48,tinggi:1.06}),zs(o,3,37,lt,4.7,3,"kubahPerak",[1,1,1,0],{n:36})}for(let h of i.buildings.filter(d=>d.m==="tower"&&d.h>50)){let d=Ku(h.p),f=d.reduce((m,y)=>m+y[0],0)/d.length,u=d.reduce((m,y)=>m+y[1],0)/d.length;g1(m=>n.at(f,u,m),f,u,h.h,h.h>90?3.5:2.7,[1,.98,.94],h.h>90||u<0?"saudi":"lama")}for(let h of n.meshes(e))t.add(h);Nn(t,[{geometry:new Er(new bs([[-.5,0],[.5,0],[.5,.5],[.28,.5],[.28,.85],[.12,.85],[0,1.25],[-.12,.85],[-.28,.85],[-.28,.5],[-.5,.5]].map(h=>new ae(...h))),{depth:.3,bevelEnabled:!1}).translate(0,0,-.15),material:new Rt({color:15327954,roughness:.8}),shadow:!1}],r,{cell:140})}function e2(i,e,t,n){let s={value:1},r={p:[],q:[],n:[],c:[],i:[]},a=32,o=6;for(let v=0;v<=o;v++)for(let R=0;R<a;R++){let A=v/o,P=R/a*6.2832,L=12.2/Math.max(Math.abs(Math.cos(P)),Math.abs(Math.sin(P))),k=Math.abs(Math.sin(P*2)),B=.35+(L-.35)*A,H=11.2+3.1*Math.pow(A,.62)-(R%2?0:.22*A)+k*A*A*.5,Y=.32+Math.sin(Math.min(1,A*1.15)*Math.PI*.86)*(R%2?.95:.5);r.p.push(Math.cos(P)*B,H,Math.sin(P)*B),r.q.push(Math.cos(P)*Y,10.6+A*10,Math.sin(P)*Y);let N=v===o?[.55,.5,.42]:v===1||v===5?R%4<2?[.36,.46,.56]:[.95,.9,.8]:[.96,.92,.83];if(r.c.push(...N),v){let J=(v-1)*a+R,W=(v-1)*a+(R+1)%a,K=v*a+R,he=v*a+(R+1)%a;r.i.push(J,K,W,W,K,he)}}let l=new vt,c=(v,R)=>l.setAttribute(v,new Xe(R,3));c("position",r.q),l.setIndex(r.i),l.computeVertexNormals();let h=l.attributes.normal.clone();c("position",r.p),l.computeVertexNormals(),l.setAttribute("aLipat",new Xe(r.q,3)),l.setAttribute("aLipatN",h),c("color",r.c);let d=(v,R)=>(v.onBeforeCompile=A=>{R?.(A),A.uniforms.uBuka=s,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLipat,aLipatN;uniform float uBuka;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=mix(aLipatN,objectNormal,uBuka);`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float b=uBuka*uBuka*(3.-2.*uBuka);transformed=mix(aLipat,transformed,b);transformed.y+=sin(b*3.1416)*1.5*length(position.xz)*.12;}`)},v),f=new Rt({vertexColors:!0,side:Nt,roughness:.8,emissive:16770752,emissiveIntensity:.3});f.userData.noTint=!0,ri(f,i),d(f,f.onBeforeCompile),f.customProgramCacheKey=()=>"payung-kain";let u=d(new Ts({depthPacking:Rc}));u.customProgramCacheKey=()=>"payung-dalam";let m=(...v)=>new ae(...v),y=new jt([m(.95,0),m(.95,.35),m(.8,.45),m(.7,1.5),m(.48,1.75),m(.42,2.2),m(.4,9.4),m(.55,9.7),m(.75,10.3),m(.5,10.7),m(.3,11.4),m(.2,13),m(.16,20.6),m(0,21.6)],16),g=new jt([m(.44,4.2),m(.62,4.35),m(.62,4.5),m(.44,4.65)],16),x=new jt([m(.43,4.7),m(.74,5),m(.7,5.7),m(.43,5.9)],12),M=v=>{let R=new Rt(v);return R.userData.noTint=!0,ri(R,i)},w=new Rt({color:16183520,emissive:16773330,emissiveIntensity:0,roughness:.4}),S=[],T=25.6;for(let v=-330.4;v<322;v+=T)for(let R=-345;R<197;R+=T){if(!yl(Zt,v,R)||!yl(Zt,v+5,R+5)||!yl(Zt,v-5,R-5))continue;let P=!0;for(let L=-12;L<=12&&P;L+=4)for(let k=-12;k<=12&&P;k+=4)t(v+L,R+k)&&(P=!1);P&&!(v>-62&&v<96&&R>50&&R<160)&&S.push({x:v,z:R})}let _=vl.flatMap(v=>{let R=(v[0][0]+v[1][0])/2,A=(v[0][1]+v[2][1])/2;return[-17,0,17].flatMap(P=>[-9,9].map(L=>({x:R+P,z:A+L,s:[.68,.78,.68]})))}),p=Nn(e,[{geometry:l,material:f},{geometry:y,material:M({color:15130834,roughness:.45})},{geometry:g,material:M({color:12622405,metalness:.8,roughness:.3}),shadow:!1},{geometry:x,material:w,shadow:!1}],[...S,..._],{cell:155});for(let v of p.groups)v.children[0].customDepthMaterial=u,v.children[0].computeBoundingSphere();for(let v of S)n.add(Ti(v.x,v.z,1.7,1.7));return{titik:S,uBuka:s,kacaLampu:w,kain:f}}var t2=[[-14,112,5],[-96,-292,4],[262,62,3],[-412,262,3],[-104,184,4]];var{inside:n2,rng:sm}=_n,$t=(i,e,t,n=1,s=n,r=n,a=0,o=0)=>new Ze().compose(new D(i,e,t),new pn().setFromEuler(new rn(a,0,o)),new D(n,s,r)),Ai=(i,e)=>new jt(i.map(t=>new ae(...t)),e),v1=class{constructor(){this.b=new Qt,this.k=[]}add(e,t,n,s=0){let r=this.b.p.length;this.b.add(e,t);for(let a=(this.b.p.length-r)/3;a--;)this.k.push(n,s);return this}jadi(){let e=this.b.build();return e.deleteAttribute("uv"),e.deleteAttribute("aTint"),e.setAttribute("aBagian",new Xe(this.k,2)),e}};function i2(i,e){let t=new v1,n=e?14:6,s=e?10:5,r=new kn(1,s,e?8:4),a=(h,d=0,f=1)=>t.add(r,$t(0,h,d,.092*f,.122*f,.104*f),2),o=(h=.5)=>{for(let d of[-1,1])t.add(new Ln(.062,.05,.56,e?8:4),$t(d*.245,1.11,.02,1,1,1,-.12,d*.1),h>.9?2:0,d<0?3:4),e&&t.add(r,$t(d*.275,.8,.055,.038,.055,.038),2,d<0?3:4)},l=(h,d)=>{for(let f of[-1,1])h&&t.add(new Ln(.088,.062,h,e?8:4),$t(f*.09,h/2+.05,0),d,f<0?1:2),t.add(new qt(.085,.07,.25),$t(f*.09,.035,.045),3,f<0?1:2)};if(i==="duduk")return t.add(Ai([[0,0],[.4,.02],[.43,.1],[.36,.2],[.2,.28],[.17,.5],[.2,.72],[.1,.84],[.05,.88]],n),$t(0,0,.04,1,1,.9),0).add(r,$t(0,1,.06,.092,.122,.104),2).add(Ai([[.112,.99],[.108,1.08],[.09,1.13],[0,1.135]],n),$t(0,0,.045),4).add(Ai([[.25,.62],[.19,.8],[.13,.92],[.128,1.04],[.07,1.13],[0,1.14]],n),$t(0,0,.02),5),t.jadi();if(i==="wanita"){if(t.add(Ai([[.3,.05],[.27,.4],[.22,.9],[.21,1.2],[.19,1.32]],n),$t(0,0,0,1,1,.76),0),a(1.56,.022,.97),t.add(Ai([[.315,.82],[.29,1.02],[.25,1.24],[.19,1.38],[.12,1.47],[.12,1.6],[.088,1.675],[0,1.7]],n),$t(0,0,-.022,1,1,.86),1),l(0),e)for(let h of[-1,1])t.add(r,$t(h*.2,.84,.15,.036,.05,.036),2);return t.jadi()}let c=i==="gamis";return t.add(Ai(c?[[.225,.12],[.205,.5],[.19,.95],[.2,1.2],[.215,1.36],[.15,1.46],[.062,1.5],[.055,1.56]]:[[.185,.8],[.19,1.05],[.21,1.34],[.15,1.45],[.062,1.49],[.055,1.56]],n),$t(0,0,0,1,1,.7),0),l(c?0:.86,1),o(.5),a(1.645,.008),t.add(r,$t(0,1.672,-.018,.099,.112,.104),6).add(Ai([[.106,1.67],[.104,1.76],[.09,1.785],[0,1.79]],n),$t(0,0,-.008),4).add(Ai([[.24,1.24],[.225,1.36],[.155,1.49],[.127,1.6],[.122,1.71],[.07,1.78],[0,1.79]],n),$t(0,0,-.045,1,1,.95),5),t.jadi()}var s2=`attribute vec2 aBagian;attribute vec4 iP,iQ;attribute vec3 iA,iB,iC;uniform float uJam;varying vec3 vWarna;
void sikap(inout vec3 p,inout vec3 n){float L=iP.w,jalan=step(.01,L),d=mod(uJam*iQ.y+iQ.x,max(2.*L,.01)),s=d<L?d:2.*L-d,f=(uJam*iQ.y+iQ.x)*4.4,w=sin(f)*jalan,a=0.,py=.9;int b=int(aBagian.x+.5),g=int(aBagian.y+.5),gy=int(iQ.w+.5);
if((b==4&&gy!=1)||(b==5&&gy!=2)||(b==6&&gy==2)){p=vec3(0.,1.2,0.);}
if(g==1)a=w*.5;else if(g==2)a=-w*.5;else if(g==3){a=-w*.42;py=1.36;}else if(g==4){a=w*.42;py=1.36;}else if(b==0&&p.y<.9)p.z+=sign(p.z)*abs(w)*(.9-p.y)*.16+w*sign(p.x)*(.9-p.y)*-.1;
float c=cos(a),q=sin(a);if(g>0){p.y-=py;p.yz=mat2(c,q,-q,c)*p.yz;p.y+=py;n.yz=mat2(c,q,-q,c)*n.yz;}p.y+=jalan*abs(cos(f))*.022;p.x+=(1.-jalan)*sin(uJam*.6+iQ.x)*.012*p.y;
float h=iP.z+3.14159*(jalan*(smoothstep(L-.7,L+.0,d)-smoothstep(2.*L-.7,2.*L,d)));c=cos(h);q=sin(h);p*=iQ.z;p.xz=mat2(c,-q,q,c)*p.xz;n.xz=mat2(c,-q,q,c)*n.xz;p.x+=iP.x+sin(iP.z)*s*jalan;p.z+=iP.y+cos(iP.z)*s*jalan;
vWarna=b==0?iA:b==2?iC:b==3?vec3(.05,.04,.035):b==6?vec3(.02,.016,.014):b==4&&gy==1?(iB.r+iB.g>.9?iB:vec3(.75)):iB;}`,rm=[14725260,13209448,11038794,8212275,5912613,14066300],am=[16052972,16052972,15394006,14274493,10331046,7170659,4015696],om=[1184276,1513243,1842472,2827040,2239786],lm=[1184276,1513243,15789282,8362635,12160902,9403296,13086854,4284538],cm=[15262938,5994128,9067068,5139282,11048304,7094074,3622746],hm=[2303275,3815992,5919301,1844272];function r2(i,e,t,n=2600){let s=sm(2026),r=_=>_[s()*_.length|0],a=new $e,o=_=>a.set(_).toArray(),l=new Map,c=120,h={value:0},d=(_,p,v,R,A,P)=>{let L=_==="wanita",k=_==="gamis"||_==="duduk",B=P??r(L?om:k?am:cm),H=L?P&&s()<.8?P:r(lm):k?s()<.35?12076348:15921128:r(hm),Y=L?0:_==="kemeja"?s()<.4?1:0:s()<.4?2:s()<.6?1:0,N=`${_}|${Math.floor(p/c)},${Math.floor(v/c)}`;return(l.get(N)??l.set(N,[]).get(N)).push({P:[p,v,R,A],Q:[0,0,0,Y],A:o(B),B:o(Y===2&&s()<.5?15921128:H),C:o(r(rm))}),l.get(N).at(-1)},f=(_,p,v,R)=>{for(let A=0;A<=R;A+=.8)if(!e(_+Math.sin(v)*A,p+Math.cos(v)*A))return!1;return!0},u=0,m=0;for(;u<n&&m++<n*30;){let _,p,v;if(s()<.82){let N=s()<.55;if(_=N?-250+s()*500:-340+s()*660,p=N?-275+s()*400:-355+s()*550,!n2(Zt,_,p))continue;v=s()<.75?(s()*4|0)*Math.PI/2+(s()-.5)*.5:s()*6.28}else{let N=r(t),J=1+(s()*(N.length-1)|0),W=N[J-1],K=N[J],he=s();if(_=W[0]+(K[0]-W[0])*he+(s()-.5)*3,p=W[1]+(K[1]-W[1])*he+(s()-.5)*3,v=Math.atan2(K[0]-W[0],K[1]-W[1]),Math.hypot(_,p)>860)continue}if(t2.some(N=>Math.hypot(N[0]-_,N[1]-p)<N[2]))continue;let A=s();if(A<.16&&n2(Zt,_,p)){let N=2+(s()*5|0);if(!e(_,p))continue;for(let J=0;J<N;J++){let W=J/N*6.28+s()*.5,K=.75+N*.12,he=_+Math.cos(W)*K,ye=p+Math.sin(W)*K;if(e(he,ye)){let $=d("duduk",he,ye,Math.atan2(_-he,p-ye),0);$.Q=[s()*50,0,.94+s()*.12,$.Q[3]],u++}}continue}let P=A<.32,L=1+(s()*s()*6|0),k=L>3&&s()<.6?r([4284538,8010566,5008207,9071162,5851514]):void 0,B=P?0:12+s()*30,H=.85+s()*.55,Y=s()*200;if(f(_,p,v,B))for(let N=0;N<L;N++){let J=N/3|0,W=(N%3-1)*.72+(s()-.5)*.2,K=P?_+Math.cos(N/L*6.28)*.6:_+Math.cos(v)*W-Math.sin(v)*J*.95,he=P?p+Math.sin(N/L*6.28)*.6:p-Math.sin(v)*W-Math.cos(v)*J*.95;if(!f(K,he,v,B))continue;let ye=s(),$=ye<.4?"gamis":ye<.74?"wanita":"kemeja",z=d($,K,he,P?Math.atan2(_-K,p-he)+s()*.4:v,B,k),ee=L>1&&s()<.1;z.Q=[Y+s()*.5,B?H:0,ee?.62+s()*.12:($==="wanita"?.95:1)+s()*.09-.04,z.Q[3]],u++}}let y=new Rt({roughness:.85,side:Nt});y.userData.noTint=!0,ri(y,i.uniforms);let g=y.onBeforeCompile;y.onBeforeCompile=_=>{g(_),_.uniforms.uJam=h,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
${s2}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal,pose=position;sikap(pose,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=pose;"),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWarna;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=vWarna;`)},y.customProgramCacheKey=()=>"orang";let x={value:.4},M=new Dt({uniforms:{uJam:h,uGelap:x,uSun:i.atmosphere.u.uSunDir},transparent:!0,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-60,depthFunc:gs,vertexShader:`uniform vec3 uSun;${s2}void main(){vec3 p=position,n=normal;sikap(p,n);p.xz-=uSun.xz/max(uSun.y,.26)*p.y;p.y=.012;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"uniform float uGelap;varying vec3 vWarna;void main(){gl_FragColor=vec4(.05,.045,.05,uGelap+vWarna.r*0.);}"}),w={};for(let _ of["gamis","wanita","kemeja","duduk"])w[_]=[i2(_,!0),i2(_,!1)];let S=[];for(let[_,p]of l){let v=_.split("|")[0],R={iP:new an(new Float32Array(p.flatMap(N=>N.P)),4),iQ:new an(new Float32Array(p.flatMap(N=>N.Q)),4),iA:new an(new Float32Array(p.flatMap(N=>N.A)),3),iB:new an(new Float32Array(p.flatMap(N=>N.B)),3),iC:new an(new Float32Array(p.flatMap(N=>N.C)),3)},A=[0,1].map(N=>p.reduce((J,W)=>J+W.P[N],0)/p.length),P=new Wn(new D(A[0],1,A[1]),c*.72+44),L=N=>{let J=new Hi;return J.index=w[v][N].index,Object.assign(J.attributes,w[v][N].attributes,R),J.instanceCount=p.length,J.boundingSphere=P,J},[k,B]=[L(0),L(1)],H=new mt(k,y),Y=new mt(B,M);Y.renderOrder=3;for(let N of[H,Y])N.matrixAutoUpdate=!1,i.scene.add(N);S.push({m:H,b:Y,hi:k,lo:B,c:A,n:p.length})}let T={jumlah:u,bagian:1,bayangan:S.map(_=>_.b),periksa(){let _=0;for(let p of l.values())for(let{P:[v,R,A,P]}of p)for(let L=0;L<=P;L+=.8)if(!e(v+Math.sin(A)*L,R+Math.cos(A)*L)){_++;break}return{jumlah:u,salah:_}},malam(_){x.value=.42*(1-_)},atur(_){T.bagian=_;for(let p of S)p.hi.instanceCount=p.lo.instanceCount=Math.ceil(p.n*_)},tampil(_){T.mati=!_;for(let p of S)p.m.visible=p.b.visible=_}};return i.hooks.push((_,p)=>{if(h.value=p,T.mati)return;let v=i.camera.position;for(let R of S){let A=Math.hypot(R.c[0]-v.x,R.c[1]-v.z,v.y);R.m.geometry=A<115?R.hi:R.lo,R.m.visible=A<900,R.b.visible=A<420&&x.value>.05}}),T}var{pairs:ji,outward:M1,inside:na}=_n,um=(...i)=>new ae(...i),a2=(i,e=10)=>new jt(i.map(t=>um(...t)),e),ai=[1,1,1,0],oi=(i,e,t)=>new Ze().makeTranslation(i,e,t);function dm(){let i=document.createElement("canvas");i.width=512,i.height=128;let e=i.getContext("2d"),t=si(6);e.lineCap="round";for(let s=0;s<92;s++){let r=14+s*5.2,a=Math.sin(Math.min(1,s/92*1.06+.1)*Math.PI)**.6*58;for(let o of[-1,1]){let l=.55+t()*.45;e.strokeStyle=`rgb(${92*l+14},${116*l+14},${58*l+8})`,e.lineWidth=3.4,e.beginPath(),e.moveTo(r,64),e.lineTo(r+24+t()*8,64+o*a),e.stroke()}}e.strokeStyle="#8f8a58",e.lineWidth=6,e.beginPath(),e.moveTo(0,64),e.lineTo(500,64),e.stroke();let n=new dr(i);return n.colorSpace=Ft,n.anisotropy=4,n}function fm(i,e){let t=new Qt,n=new Qt,s=si(i),r=7.2+s()*1.6,a=[],o=e?1:12,l=e?2:5,c=e?13:26;for(let h=0;h<=o;h++){let d=h/o*r;a.push([.27-.07*h/o+h%2*.035+(h?0:.12),d])}t.add(a2(a,e?4:9),new Ze,ai),e||t.add(new kn(.42,8,6),oi(0,r,0),[.8,.7,.5,0]);for(let h=0;h<c;h++){let d=h*2.39996,f=1.15-h/c*1.75,u=3+s()*.7,m=e?.8:.52,y=[Math.cos(d),Math.sin(d)],g=[0,r+.15],x=f,M=[];for(let w=0;w<=l;w++)M.push([...g]),g=[g[0]+Math.cos(x)*u/l,g[1]+Math.sin(x)*u/l],x-=1.5/l;for(let w=0;w<l;w++)for(let S of[-1,1]){let T=(R,A)=>[y[0]*R[0]-y[1]*A,R[1]-Math.abs(A)*.55,y[1]*R[0]+y[0]*A],_=w/l,p=(w+1)/l,v=.5+.5*Math.min(1,(w+1)/l*1.43);n.quad(T(M[w],0),T(M[w+1],0),T(M[w+1],S*m),T(M[w],S*m),[_,.5,p,.5,p,S>0?1:0,_,S>0?1:0],[v,v,v,0],[y[0]*.3,.9,y[1]*.3])}}return[t.build(),n.build()]}function pm(i){let e=new Qt,t=new Qt,n=(o,l,c,h,d,f=0,u=ai)=>o.add(new qt(l,c,h),oi(0,d,f),u);if(i)n(e,2.5,2.7,11.6,1.75),n(t,2.54,1,10.9,2.15),n(t,2.2,1.35,11.66,2,0);else{n(e,1.8,.62,4.5,.66);let o=new qt(1.6,.56,2.5),l=o.attributes.position;for(let c=0;c<l.count;c++)l.getY(c)>0&&(l.setX(c,l.getX(c)*.82),l.setZ(c,l.getZ(c)*.68));o.computeVertexNormals(),t.add(o,oi(0,1.22,-.15),ai),n(e,1.3,.05,1.65,1.51,-.15)}let s=i?3.6:1.4,r=i?1.12:.82,a=i?.48:.33;for(let o of[-s,s])for(let l of[-r,r])t.add(new Ln(a,a,.26,12).rotateZ(Math.PI/2),oi(l,a,o),[.4,.4,.4,0]);return[e.build(),t.build()]}function o2(i,e,t,n,s,r){let{scene:a,uniforms:o}=i,l=si(31),c=x1(e),h=e.roads.filter($=>/footway|path|pedestrian/.test($.k)),d=c.map($=>({w:$.w,p:ji($.p)})),f=($,z,ee=0)=>d.some(({w:re,p:O})=>O.some((X,j)=>{if(!j)return!1;let Ce=O[j-1],me=Ce[0]-X[0],ke=Ce[1]-X[1],Oe=Math.min(1,Math.max(0,(($-X[0])*me+(z-X[1])*ke)/(me*me+ke*ke||1)));return Math.hypot($-X[0]-me*Oe,z-X[1]-ke*Oe)<re/2+ee})),u=($,z,ee=1.2)=>![[0,0],[ee,0],[-ee,0],[0,ee],[0,-ee]].some(([re,O])=>t.at($+re,z+O)),m=ji(e.parks.find($=>$.k==="cemetery").p),y=($,z,ee,re)=>{let O=ji($.p),X=z*.5,j=1;for(let Ce=1;Ce<O.length;Ce++){let[me,ke,Oe]=M1(O[Ce-1],O[Ce]);for(;X<Oe;X+=z)for(j of[-1,1]){let ie=j*($.w/2+ee);re(O[Ce-1][0]-ke*X+me*ie,O[Ce-1][1]+me*X+ke*ie,Math.atan2(-me*j,-ke*j))}X-=Oe}},g=[],x=($,z,ee=7)=>{Math.hypot($,z)<885&&!na(Zt,$,z)&&!na(m,$,z)&&u($,z)&&!f($,z,.9)&&!g.some(re=>Math.hypot(re.x-$,re.z-z)<ee)&&g.push({x:$,z,ry:l()*6.28,s:.85+l()*.35})};for(let $ of e.trees)x(...$,2);for(let $ of c)/secondary|primary|tertiary|trunk/.test($.k)&&y($,17,2.2,(z,ee)=>l()<.8&&x(z,ee,10));for(let $ of h)$.k==="pedestrian"&&y({...$,w:5},14,1.6,(z,ee)=>l()<.6&&x(z,ee));for(let $ of e.parks)if($.k!=="cemetery"){let z=ji($.p),ee=z.map(O=>O[0]),re=z.map(O=>O[1]);for(let O=0;O<24;O++){let X=Math.min(...ee)+l()*(Math.max(...ee)-Math.min(...ee)),j=Math.min(...re)+l()*(Math.max(...re)-Math.min(...re));na(z,X,j)&&x(X,j,5)}}let M=ri(new Rt({color:8219218,roughness:.95}),o),w=ri(new Rt({map:dm(),alphaTest:.4,side:Nt,roughness:.7}),o),S=[[],[]];for(let $ of g)S[l()*2|0].push($),t.col.add(Ti($.x,$.z,.5,.5));let T=[],_=[];[5,19].forEach(($,z)=>{for(let[ee,re]of[[!1,T],[!0,_]]){let[O,X]=fm($,ee);re.push(...Nn(a,[{geometry:O,material:M},{geometry:X,material:w}],S[z],{cell:130}).groups)}}),i.hooks.push(()=>{let $=i.camera.position;T.forEach((z,ee)=>{let re=Math.hypot(z.userData.cx-$.x,z.userData.cz-$.z,$.y)<150;z.visible=re,_[ee].visible=!re})});let p=[];for(let $ of c)$.w>=7&&y($,30,1.1,(z,ee,re)=>{Math.hypot(z,ee)<880&&u(z,ee,.6)&&!f(z,ee,.5)&&!na(Zt,z,ee)&&!p.some(O=>Math.hypot(O.x-z,O.z-ee)<20)&&p.push({x:z,z:ee,ry:re})});let v=new Qt,R=new qt(.34,.08,.8).translate(0,8.52,1.7);v.add(a2([[.2,0],[.2,.5],[.1,.7],[.06,8.3]]),new Ze,ai),v.add(new qt(.07,.07,2),oi(0,8.4,.9).multiply(new Ze().makeRotationX(-.12)),ai),v.add(new qt(.4,.1,.9),oi(0,8.6,1.7),ai);let A=new Rt({color:16183520,emissive:16772552,emissiveIntensity:0});Nn(a,[{geometry:v.build(),material:r({color:5591886,roughness:.5,metalness:.4})},{geometry:R,material:A,shadow:!1}],p,{cell:200});for(let $ of p)t.col.add(Ti($.x,$.z,.4,.4));let P=[];for(let $ of e.buildings)if($.id===461699097){let z=ji($.p);z.forEach((ee,re)=>{let O=z[(re+1)%z.length],[X,j,Ce]=M1(ee,O);for(let me=5;me<Ce;me+=10)P.push([ee[0]+(O[0]-ee[0])*me/Ce+X*4,ee[1]+(O[1]-ee[1])*me/Ce+j*4,.8])})}o.uLampColor.value.setRGB(1,.87,.66),h1(o,[...n.titik.map($=>[$.x,$.z,1.15]),...p.map($=>[$.x+Math.sin($.ry)*1.7,$.z+Math.cos($.ry)*1.7,.9]),...P],{half:900,radius:21,size:1024});let L=c.map($=>({w:$,p:ji($.p)})).map($=>({...$,l:$.p.reduce((z,ee,re)=>re?z+Math.hypot(ee[0]-$.p[re-1][0],ee[1]-$.p[re-1][1]):0,0)})).filter($=>$.l>90&&$.w.w>=5&&Math.hypot(...$.p[0])<850),k=[15921903,15921903,14277078,9277586,2829616,7217698,3097174,12891279],B=[[],[]],H=0;for(let $ of L)for(let z=0,ee=Math.ceil($.l/85);z<ee&&H<150;z++,H++){let re=l()<.22;B[+re].push({o:$,s:l()*$.l,v:6+l()*5,c:re?[16053488,15327951,4160860][l()*3|0]:k[l()*k.length|0]})}let Y=r({roughness:.35,metalness:.1}),N=r({color:1382427,roughness:.15}),J=B.map(($,z)=>pm(z===1).map((ee,re)=>{let O=new Fi(ee,re?N:Y,$.length);return re||$.forEach((X,j)=>O.setColorAt(j,new $e(X.c))),O.frustumCulled=!1,a.add(O),O})),W=new Bt,K=$=>B.forEach((z,ee)=>{z.forEach((re,O)=>{re.s=(re.s+re.v*$)%re.o.l;let X=re.s,j=1,Ce,me=re.o.p;for(;j<me.length-1&&X>(Ce=Math.hypot(me[j][0]-me[j-1][0],me[j][1]-me[j-1][1]));j++)X-=Ce;let[ke,Oe]=M1(me[j-1],me[j]),ie=-Math.min(re.o.w.w/4,3);W.position.set(me[j-1][0]-Oe*X+ke*ie,0,me[j-1][1]+ke*X+Oe*ie),W.rotation.y=Math.atan2(-Oe,ke),W.scale.setScalar(Math.max(.001,Math.min(1,re.s/8,(re.o.l-re.s)/8))),W.updateMatrix();for(let fe of J[ee])fe.setMatrixAt(O,W.matrix)});for(let re of J[ee])re.instanceMatrix.needsUpdate=!0});K(0),i.hooks.push(K);let he=new Qt;he.add(new kn(.075,7,5).scale(.8,.85,1.7),oi(0,.12,0),ai),he.add(new kn(.036,6,5),oi(0,.22,.1),ai),he.add(new mr(.05,.13,5).rotateX(-1.75),oi(0,.12,-.16),ai);let ye=[];for(let[$,z,ee]of[[222,70,70],[-60,172,45],[-300,60,40],[-420,252,25]])for(let re=0;re<ee;re++){let O=l()*6.28,X=Math.sqrt(l())*8,j=$+Math.cos(O)*X,Ce=z+Math.sin(O)*X;u(j,Ce,.3)&&!na(m,j,Ce)&&ye.push({x:j,z:Ce,ry:l()*6.28,rx:l()<.4?.5:0,s:1+l()*.3,color:[9146520,7107195,12172480,5659491][l()*4|0]})}return Nn(a,[{geometry:he.build(),material:r({roughness:.8}),shadow:!1}],ye,{cell:120}),{armada:J.flat(),jalur:h.map($=>ji($.p)).filter($=>$.length>1),dijalan:f,kosong:u,makam:m,malam($){A.emissiveIntensity=$*6,n.kacaLampu.emissiveIntensity=$*4.5}}}var Mt=i=>document.querySelector(i),Ml=1.7,{clamp:ia}=Br,Gs=(...i)=>new D(...i),mm=`#stik{position:fixed;width:112px;height:112px;margin:-56px;border-radius:50%;border:2px solid rgba(244,238,225,.55);background:rgba(20,15,12,.25);pointer-events:none}#stik i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(244,238,225,.8)}
#bidik{position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 0 4px rgba(0,0,0,.7);pointer-events:none;display:none}.bidik #bidik{display:block}
#udara{position:fixed;right:14px;bottom:150px;display:none;gap:8px}#udara button{min-width:56px;min-height:48px;background:var(--panel)}.sentuh #udara{display:grid}`,l2=i=>document.querySelectorAll("[data-suasana]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.suasana===i.preset));function c2(i,e,t,{batas:n=470,tinggi:s=220,tanpa:r=[],isi:a=()=>!1}={}){let{camera:o}=i,l=Mt("#scene"),c=Object.keys(e),h=matchMedia("(prefers-reduced-motion:reduce)").matches;document.head.append(Object.assign(document.createElement("style"),{textContent:mm})),Mt("#ui").insertAdjacentHTML("beforeend",'<div id="stik" hidden><i></i></div><div id="bidik"></div><div id="udara"><button id="naik" hidden>Naik</button><button id="turun" hidden>Turun</button><button id="terbang" aria-pressed="false">Terbang</button></div>'),matchMedia("(pointer:coarse)").matches&&document.body.classList.add("sentuh");let d=new Set,f={x:0,y:0},u=Gs(),m={yaw:0,pitch:0},y=0,g=0,x=!1,M=!1,w=null,S=null,T=0,_=0,p=()=>{let O=new rn().setFromQuaternion(o.quaternion,"YXZ");m.yaw=y=O.y,m.pitch=g=O.x},v=O=>{x=O;for(let X of["#naik","#turun"])Mt(X).hidden=!O;Mt("#terbang").setAttribute("aria-pressed",O)},R=()=>{let O=o.position;for(let X=0;X<160;X+=2)for(let j=0,Ce=X?16:1;j<Ce;j++){let me=O.x+Math.cos(j/Ce*6.283)*X,ke=O.z+Math.sin(j/Ce*6.283)*X;if(!a(me,ke)){O.x=me,O.z=ke,t.push(O,.5);return}}},A=()=>{L(),x?(R(),M=!0):M=!1,v(!x),x&&(u.y=7)};i.onview=(O,X)=>{v(!!X.terbang),M=!1,u.set(0,0,0),p(),Mt("#nama").textContent=X.nama,Mt("#teks").textContent=X.teks,Mt("#info").hidden=!1,document.querySelectorAll("[data-tempat]").forEach(j=>j.setAttribute("aria-pressed",j.dataset.tempat===O))};let P=O=>{let X=o.position.clone(),j=o.quaternion.clone();if(i.setView(O),h)return;let Ce=o.position.clone(),me=o.quaternion.clone(),ke=X.distanceTo(Ce);ke<.5||(S={t:0,lama:ia(1+ke/260,1.2,2.8),p0:X,q0:j,p1:Ce,q1:me,naik:Math.max(0,Math.min(90,ke*.28)-Math.max(X.y,Ce.y)*.5)},o.position.copy(X),o.quaternion.copy(j))},L=()=>{S&&(o.position.copy(S.p1),o.quaternion.copy(S.q1),S=null,p()),w&&(w=null,Mt("#tur").setAttribute("aria-pressed",!1),p())},k=(O,X,j)=>{m.yaw+=O*j,m.pitch=ia(m.pitch+X*j,-1.4,1.4)},B=()=>document.pointerLockElement===l;addEventListener("keydown",O=>{if(O.target.matches("select")||O.ctrlKey||O.metaKey||O.altKey)return;if(/^(Key[WASDQEC]|Arrow|Space)/.test(O.code)){if(O.code==="Space"&&O.target.matches("button,input,summary,a"))return;O.preventDefault(),L()}if(d.add(O.code),O.repeat)return;O.code==="KeyH"&&document.body.classList.toggle("bersih"),O.code==="KeyF"&&A();let j=/^Digit([1-9])$/.exec(O.code)?.[1];j&&c[j-1]&&(L(),P(c[j-1]))}),addEventListener("keyup",O=>d.delete(O.code)),addEventListener("blur",()=>d.clear());let H=new Map,Y=Mt("#stik"),N=O=>{Y.hidden=!O,O&&(Y.style.left=O.x0+"px",Y.style.top=O.y0+"px",Y.firstChild.style.transform=`translate(${f.x*40}px,${f.y*40}px)`)};l.addEventListener("pointerdown",O=>{if(B())return;l.setPointerCapture(O.pointerId);let X={x:O.clientX,y:O.clientY,x0:O.clientX,y0:O.clientY,t:performance.now(),jalan:O.pointerType!=="mouse"&&O.clientX<innerWidth*.42&&![...H.values()].some(j=>j.jalan)};H.set(O.pointerId,X),L(),X.jalan&&N(X)}),l.addEventListener("pointermove",O=>{let X=H.get(O.pointerId);if(!(!X||B())){if(X.jalan){let j=(O.clientX-X.x0)/50,Ce=(O.clientY-X.y0)/50,me=Math.hypot(j,Ce);me>1&&(j/=me,Ce/=me),f.x=j,f.y=Ce,N(X)}else k(O.clientX-X.x,O.clientY-X.y,O.pointerType==="mouse"?.0034:.0052);X.x=O.clientX,X.y=O.clientY}});for(let O of["pointerup","pointercancel"])l.addEventListener(O,X=>{let j=H.get(X.pointerId);j?.jalan&&(f.x=f.y=0,N()),H.delete(X.pointerId),O==="pointerup"&&j&&X.pointerType==="mouse"&&X.button===0&&performance.now()-j.t<260&&Math.hypot(X.clientX-j.x0,X.clientY-j.y0)<5&&l.requestPointerLock?.()?.catch?.(()=>{})});document.addEventListener("mousemove",O=>{B()&&Math.abs(O.movementX)<400&&((w||S)&&L(),k(-O.movementX,-O.movementY,.0021))}),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("bidik",B()),H.clear()});let J=o.fov,W=J;l.addEventListener("wheel",O=>{O.preventDefault(),J=ia(J+Math.sign(O.deltaY)*4,22,W+8)},{passive:!1});let K=(...O)=>O.some(X=>d.has(X))?1:0,he=Gs(0,1,0),ye=O=>{if(Math.abs(o.fov-J)>.05&&(o.fov+=(J-o.fov)*(1-Math.exp(-O*12)),o.updateProjectionMatrix()),S){let ue=S;ue.t=Math.min(1,ue.t+O/ue.lama);let Be=ue.t*ue.t*(3-2*ue.t);o.position.lerpVectors(ue.p0,ue.p1,Be),o.position.y+=Math.sin(Math.PI*Be)*ue.naik,o.quaternion.slerpQuaternions(ue.q0,ue.q1,Be),ue.t===1&&(S=null,p());return}if(w){w.t+=O;let ue=e[c[w.i]],Be=Math.min(1,w.t/9),De=Gs(...ue.from),Je=Gs(...ue.to),je=Je.clone().sub(De).setY(0).normalize(),at=Be*Be*(3-2*Be);o.position.copy(De).addScaledVector(je,at*5).addScaledVector(Gs(-je.z,0,je.x),Math.sin(at*1.2)*1.2),o.lookAt(Je),w.t>9&&(w.i=(w.i+1)%c.length,w.t=0,P(c[w.i]));return}m.yaw+=(K("KeyQ","ArrowLeft")-K("KeyE","ArrowRight"))*O*1.9;let X=1-Math.exp(-O*24);y+=(m.yaw-y)*X,g+=(m.pitch-g)*X,o.rotation.set(g,y,0,"YXZ");let j=o.position,Ce=Math.hypot(f.x,f.y),me=K("ShiftLeft","ShiftRight")||Ce>.97,ke=x?ia(j.y*.55,9,60)*(me?2.4:1):me?10:4.4,Oe=Gs(K("KeyD")-K("KeyA")+f.x,0,K("KeyS","ArrowDown")-K("KeyW","ArrowUp")+f.y);Oe.lengthSq()>1&&Oe.normalize(),x?Oe.applyQuaternion(o.quaternion):Oe.applyAxisAngle(he,y),x&&(Oe.y+=K("Space")-K("KeyC")+_),Oe.multiplyScalar(ke);let ie=u.y;u.lerp(Oe,1-Math.exp(-O*(Oe.lengthSq()?8:11))),x||(u.y=ie);let fe=Math.hypot(u.x,u.z)*O,de=Math.max(1,Math.ceil(fe/.2));for(let ue=0;ue<de;ue++)j.x+=u.x*O/de,j.z+=u.z*O/de,x||t.push(j);let Re=Math.hypot(j.x,j.z);Re>n&&(j.x*=n/Re,j.z*=n/Re),x?j.y=ia(j.y+u.y*O,Ml,s):M?(j.y+=(Ml-j.y)*(1-Math.exp(-O*5)),j.y<Ml+.02&&(M=!1)):(T+=fe*1.9,u.y=0,j.y=Ml+(h?0:Math.sin(T*2)*.014*Math.min(1,fe/O/4)))};for(let[O,X]of c.entries()){let j=document.createElement("button");j.textContent=e[X].nama,j.dataset.tempat=X,O<9&&(j.title=`Tombol ${O+1}`),j.onclick=()=>{L(),P(X)},Mt("#tempat").append(j)}let $=O=>{Mt("#tirai").classList.add("gelap"),setTimeout(()=>{O(),Mt("#tirai").classList.remove("gelap")},260)};document.querySelectorAll("[data-suasana]").forEach(O=>{O.onclick=()=>$(()=>i.setPreset(O.dataset.suasana))});let z=Object.entries({shadows:"Bayangan",ao:"Ambient occlusion",mirror:"Refleksi",wet:"Permukaan basah",lamps:"Cahaya lampu",fog:"Kabut",shafts:"Berkas cahaya",bloom:"Bloom",tonemap:"Tone mapping ACES",grading:"Color grading"}).filter(([O])=>!r.includes(O)),ee=()=>document.querySelectorAll("[data-efek]").forEach(O=>{O.checked=i.effects[O.dataset.efek].get()});for(let[O,X]of z){let j=document.createElement("label"),Ce=document.createElement("input");Ce.type="checkbox",Ce.dataset.efek=O,Ce.onchange=()=>i.effects[O].set(Ce.checked),j.append(Ce,X),Mt("#efek").append(j)}ee();let re=i.onquality;i.onquality=O=>{re?.(O),Mt("#mutu").value=i.auto?"auto":O,ee()},Mt("#mutu").value=i.auto?"auto":i.quality,Mt("#mutu").onchange=O=>{i.auto=O.target.value==="auto",i.setQuality(i.auto?"sedang":O.target.value),O.target.blur()},Mt("#tur").onclick=()=>{if(w)return L();L(),w={i:0,t:0},P(c[0]),Mt("#tur").setAttribute("aria-pressed",!0)},Mt("#sembunyi").onclick=()=>document.body.classList.add("bersih"),Mt("#tampil").onclick=()=>document.body.classList.remove("bersih"),Mt("#terbang").onclick=A;for(let[O,X]of[["#naik",1],["#turun",-1]]){Mt(O).onpointerdown=()=>{_=X};for(let j of["onpointerup","onpointercancel","onpointerleave"])Mt(O)[j]=()=>{_=0}}return ye}var Qi=i=>document.querySelector(i),gm=matchMedia("(pointer:coarse)").matches,Vs=new URLSearchParams(location.search),es=Os;delete es.hujan;var Sl={wet:0,rain:0,fogFall:.012};Object.assign(es,{subuh:{...es.senja,...Sl,sun:[104,3],sunColor:[1,.62,.42],sunPower:.55,zenith:[.035,.07,.2],horizon:[.42,.27,.3],glow:[.75,.33,.16],cloudLit:[.55,.3,.28],cloudDark:[.07,.08,.15],cover:.42,fog:16e-5,night:.95,exposure:1.2,stars:.5,shafts:0,env:1,tint:[1,1,1.02]},pagi:{...es.pagi,...Sl,sun:[112,42],sunColor:[1,.9,.74],sunPower:4.4,zenith:[.17,.29,.5],horizon:[.8,.78,.74],glow:[.7,.56,.36],cover:.3,fog:11e-5,exposure:.95,shafts:.1,env:.72},senja:{...es.senja,...Sl,sun:[252,13],fog:18e-5,night:.5,exposure:.84,shafts:.5},malam:{...es.malam,...Sl,fog:14e-5,cover:.3,exposure:1.35}});var S1={hijau:{nama:"Kubah Hijau",from:[-14,1.7,112],to:[24,17,26],teks:"Kubah di sisi selatan Masjid Nabawi, di atas makam Nabi Muhammad \uFDFA. Dicat hijau pada 1837."},payung:{nama:"Payung pelataran",from:[-96,1.7,-292],to:[-20,10,-236],teks:"Payung raksasa meneduhkan pelataran marmer di siang hari dan dilipat saat matahari terbenam. Tekan Payung untuk mencobanya."},baqi:{nama:"Baqi",from:[345,5.5,72],to:[140,13,-20],terbang:!0,teks:"Pemakaman utama Madinah sejak masa Nabi, tepat di timur pelataran. Makamnya sederhana, tanpa nama."},ghamama:{nama:"Masjid Ghamama",from:[-412,1.7,262],to:[-430,7,215],teks:"Masjid kecil di barat daya. Menurut riwayat, tempat ini pernah dipakai Nabi untuk salat Id."},kiblat:{nama:"Pelataran selatan",from:[-104,1.7,184],to:[-4,24,30],teks:"Sisi kiblat menghadap selatan, ke arah Makkah."},hotel:{nama:"Kawasan hotel utara",from:[-250,42,-262],to:[-60,16,-430],terbang:!0,teks:"Deretan hotel di utara masjid. Tinggi gedungnya perkiraan karena belum tercatat di peta."},uhud:{nama:"Arah Gunung Uhud",from:[20,78,150],to:[40,40,-700],terbang:!0,teks:"Gunung Uhud di cakrawala utara. Bentuk gunungnya dari data ketinggian asli."},atas:{nama:"Dari atas",from:[330,215,330],to:[-10,0,-90],terbang:!0,teks:"Denah masjid, menara, dan jalan mengikuti data OpenStreetMap."}};async function xm(){let i=_=>(Qi("#status").textContent=_,new Promise(p=>setTimeout(p,30))),e=window.stage=new jr(Qi("#scene"),{far:14e3,near:.25,quality:Vs.get("mutu")??(gm?"rendah":"sedang"),preset:"pagi",auto:!Vs.has("mutu")}),{scene:t,camera:n,uniforms:s,renderer:r,atmosphere:a}=e;await i("Menyiapkan marmer dan batu");let{M:o,polos:l}=qu(s);await i("Membangun kota");let c=$u(ea,o,t),h=Yu(ea,o,t);await i("Membangun Masjid Nabawi"),Qu(ea,o,t);let d=e2(s,t,h.at,h.col);await i("Membentuk pegunungan");let f=Ju(Gu,o,t);await i("Menanam kurma");let u=o2(e,ea,h,d,o,l);await i("Menyambut peziarah");let m=new Set(d.titik.flatMap(_=>[0,1,-1].flatMap(p=>[0,1,-1].map(v=>`${Math.round(_.x)+p},${Math.round(_.z)+v}`)))),y=(_,p)=>u.kosong(_,p,.8)&&!m.has(`${Math.round(_)},${Math.round(p)}`)&&!Fs(u.makam,_,p)&&(Fs(Zt,_,p)||!u.dijalan(_,p,.3)),g=e.orang=r2(e,y,u.jalur);e.mirror.hide.push(...c,...f,...g.bayangan,...u.armada),e.mirror.always=_=>_.position.y<60,e.effects.orang={get:()=>!g.mati,set:_=>g.tampil(_)};let x=new zi(16766880,0);x.position.set(300,160,420),t.add(x);let M=1,w=_=>{M=_,Qi("#payung").setAttribute("aria-pressed",!!_)};Qi("#payung").onclick=()=>w(M?0:1),e.hooks.push(_=>{let p=d.uBuka;p.value!==M&&(p.value+=Math.sign(M-p.value)*Math.min(Math.abs(M-p.value),_/5),a.sun.shadow.needsUpdate=!0),a.setRange(n.position.y>45?380:n.position.y>14?190:95)});let S=()=>{let _=s.uNight.value;o.malam(_),u.malam(_),x.intensity=_>.4?_*.55:0,d.kain.emissiveIntensity=.3*(1-_)**2+.02,g.malam(Math.min(1,_*1.05)),l2(e),w(e.preset==="pagi"?1:0),e.siap||(d.uBuka.value=M)};e.onpreset=S,S(),e.onquality=_=>g.atur({rendah:.45,sedang:.75}[_]??1),e.onquality(e.quality),Object.assign(e.views,S1);let T=c2(e,S1,h.col,{batas:860,tinggi:420,tanpa:["wet"],isi:(_,p)=>!!h.at(_,p)||Fs(u.makam,_,p)});delete e.effects.rain,e.setView(Vs.get("tempat")in S1?Vs.get("tempat"):"hijau"),Vs.get("suasana")in es&&e.setPreset(Vs.get("suasana")),await i("Menyalakan lampu"),await r.compileAsync(t,n),e.render(0),e.siap=!0,Qi("#muat").hidden=!0,Qi("#ui").hidden=!1,e.start(T)}xm().catch(i=>{console.error(i),Qi("#status").textContent="Scene gagal dimuat. Pastikan akselerasi grafis (WebGL 2) di browser aktif, lalu muat ulang halaman. Rincian: "+i.message});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
