(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const bl="180",Ko={ROTATE:0,DOLLY:1,PAN:2},qo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,h0=1,bu=2,El=1,Eu=2,Si=3,ui=0,pn=1,He=2,$i=0,ci=1,yc=2,u0=3,f0=4,Tu=5,lo=100,Au=101,Cu=102,Ru=103,Pu=104,Du=200,Iu=201,Lu=202,Uu=203,wc=204,Sc=205,Nu=206,Fu=207,Ou=208,zu=209,Bu=210,ku=211,Hu=212,Vu=213,Gu=214,bc=0,Ec=1,Tc=2,es=3,Ac=4,Cc=5,Rc=6,Pc=7,$d=0,Wu=1,Xu=2,Pi=0,qu=1,$u=2,Zu=3,ju=4,Ku=5,Ju=6,Yu=7,Zd=300,ns=301,is=302,Dc=303,Ic=304,ra=306,Mn=1e3,uo=1001,Lc=1002,Fn=1003,Qu=1004,nr=1005,si=1006,ya=1007,fo=1008,fi=1009,jd=1010,Kd=1011,zs=1012,Tl=1013,xo=1014,ri=1015,Ks=1016,Al=1017,Cl=1018,Bs=1020,Jd=35902,Yd=35899,Qd=1021,th=1022,Qn=1023,ks=1026,Hs=1027,Rl=1028,Pl=1029,eh=1030,Dl=1031,Il=1033,Br=33776,kr=33777,Hr=33778,Vr=33779,Uc=35840,Nc=35841,Fc=35842,Oc=35843,zc=36196,Bc=37492,kc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,$c=37814,Zc=37815,jc=37816,Kc=37817,Jc=37818,Yc=37819,Qc=37820,tl=37821,el=36492,nl=36494,il=36495,ol=36283,sl=36284,rl=36285,al=36286,tf=3200,ef=3201,nh=0,nf=1,Ai="",Ie="srgb",os="srgb-linear",Zr="linear",Fe="srgb",Co=7680,p0=519,of=512,sf=513,rf=514,ih=515,af=516,cf=517,lf=518,df=519,m0=35044,g0="300 es",ai=2e3,jr=2001;class wo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const o=i[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,a=o.length;s<a;s++)o[s].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _0=1234567;const Jo=Math.PI/180,ss=180/Math.PI;function So(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Ll(n,t){return(n%t+t)%t}function hf(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function uf(n,t,e){return n!==t?(e-n)/(t-n):0}function Is(n,t,e){return(1-e)*n+e*t}function ff(n,t,e,i){return Is(n,t,1-Math.exp(-e*i))}function pf(n,t=1){return t-Math.abs(Ll(n,t*2)-t)}function mf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _f(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xf(n,t){return n+Math.random()*(t-n)}function vf(n){return n*(.5-Math.random())}function Mf(n){n!==void 0&&(_0=n);let t=_0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yf(n){return n*Jo}function wf(n){return n*ss}function Sf(n){return(n&n-1)===0&&n!==0}function bf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tf(n,t,e,i,o){const s=Math.cos,a=Math.sin,c=s(e/2),d=a(e/2),l=s((t+i)/2),h=a((t+i)/2),u=s((t-i)/2),f=a((t-i)/2),m=s((i-t)/2),g=a((i-t)/2);switch(o){case"XYX":n.set(c*h,d*u,d*f,c*l);break;case"YZY":n.set(d*f,c*h,d*u,c*l);break;case"ZXZ":n.set(d*u,d*f,c*h,c*l);break;case"XZX":n.set(c*h,d*g,d*m,c*l);break;case"YXY":n.set(d*m,c*h,d*g,c*l);break;case"ZYZ":n.set(d*g,d*m,c*h,c*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Xo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qn={DEG2RAD:Jo,RAD2DEG:ss,generateUUID:So,clamp:le,euclideanModulo:Ll,mapLinear:hf,inverseLerp:uf,lerp:Is,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:_f,randFloat:xf,randFloatSpread:vf,seededRandom:Mf,degToRad:yf,radToDeg:wf,isPowerOfTwo:Sf,ceilPowerOfTwo:bf,floorPowerOfTwo:Ef,setQuaternionFromProperEuler:Tf,normalize:_n,denormalize:Xo};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*o+t.x,this.y=s*o+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ii{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,a,c){let d=i[o+0],l=i[o+1],h=i[o+2],u=i[o+3];const f=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(c===0){t[e+0]=d,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(c===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||d!==f||l!==m||h!==g){let _=1-c;const p=d*f+l*m+h*g+u*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const A=Math.sqrt(b),T=Math.atan2(A,p*v);_=Math.sin(_*T)/A,c=Math.sin(c*T)/A}const y=c*v;if(d=d*_+f*y,l=l*_+m*y,h=h*_+g*y,u=u*_+x*y,_===1-c){const A=1/Math.sqrt(d*d+l*l+h*h+u*u);d*=A,l*=A,h*=A,u*=A}}t[e]=d,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,o,s,a){const c=i[o],d=i[o+1],l=i[o+2],h=i[o+3],u=s[a],f=s[a+1],m=s[a+2],g=s[a+3];return t[e]=c*g+h*u+d*m-l*f,t[e+1]=d*g+h*f+l*u-c*m,t[e+2]=l*g+h*m+c*f-d*u,t[e+3]=h*g-c*u-d*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,a=t._order,c=Math.cos,d=Math.sin,l=c(i/2),h=c(o/2),u=c(s/2),f=d(i/2),m=d(o/2),g=d(s/2);switch(a){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],a=e[1],c=e[5],d=e[9],l=e[2],h=e[6],u=e[10],f=i+c+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-d)*m,this._y=(s-l)*m,this._z=(a-o)*m}else if(i>c&&i>u){const m=2*Math.sqrt(1+i-c-u);this._w=(h-d)/m,this._x=.25*m,this._y=(o+a)/m,this._z=(s+l)/m}else if(c>u){const m=2*Math.sqrt(1+c-i-u);this._w=(s-l)/m,this._x=(o+a)/m,this._y=.25*m,this._z=(d+h)/m}else{const m=2*Math.sqrt(1+u-i-c);this._w=(a-o)/m,this._x=(s+l)/m,this._y=(d+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,a=t._w,c=e._x,d=e._y,l=e._z,h=e._w;return this._x=i*h+a*c+o*l-s*d,this._y=o*h+a*d+s*c-i*l,this._z=s*h+a*l+i*d-o*c,this._w=a*h-i*c-o*d-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,a=this._w;let c=a*t._w+i*t._x+o*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=o,this._z=s,this;const d=1-c*c;if(d<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*o+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(d),h=Math.atan2(l,c),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=o*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(x0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(x0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,a=t.y,c=t.z,d=t.w,l=2*(a*o-c*i),h=2*(c*e-s*o),u=2*(s*i-a*e);return this.x=e+d*l+a*u-c*h,this.y=i+d*h+c*l-s*u,this.z=o+d*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,a=e.x,c=e.y,d=e.z;return this.x=o*d-s*c,this.y=s*a-i*d,this.z=i*c-o*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new U,x0=new Ii;class he{constructor(t,e,i,o,s,a,c,d,l){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,a,c,d,l)}set(t,e,i,o,s,a,c,d,l){const h=this.elements;return h[0]=t,h[1]=o,h[2]=c,h[3]=e,h[4]=s,h[5]=d,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,a=i[0],c=i[3],d=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],g=i[8],x=o[0],_=o[3],p=o[6],v=o[1],b=o[4],y=o[7],A=o[2],T=o[5],C=o[8];return s[0]=a*x+c*v+d*A,s[3]=a*_+c*b+d*T,s[6]=a*p+c*y+d*C,s[1]=l*x+h*v+u*A,s[4]=l*_+h*b+u*T,s[7]=l*p+h*y+u*C,s[2]=f*x+m*v+g*A,s[5]=f*_+m*b+g*T,s[8]=f*p+m*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8];return e*a*h-e*c*l-i*s*h+i*c*d+o*s*l-o*a*d}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8],u=h*a-c*l,f=c*d-h*s,m=l*s-a*d,g=e*u+i*f+o*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(o*l-h*i)*x,t[2]=(c*i-o*a)*x,t[3]=f*x,t[4]=(h*e-o*d)*x,t[5]=(o*s-c*e)*x,t[6]=m*x,t[7]=(i*d-l*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,a,c){const d=Math.cos(s),l=Math.sin(s);return this.set(i*d,i*l,-i*(d*a+l*c)+a+t,-o*l,o*d,-o*(-l*a+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new he;function oh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Af(){const n=Vs("canvas");return n.style.display="block",n}const v0={};function Gs(n){n in v0||(v0[n]=!0,console.warn(n))}function Cf(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const M0=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y0=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){const n={enabled:!0,workingColorSpace:os,spaces:{},convert:function(o,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Fe&&(o.r=Di(o.r),o.g=Di(o.g),o.b=Di(o.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(o.r=Yo(o.r),o.g=Yo(o.g),o.b=Yo(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ai?Zr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,a){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[os]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:M0,fromXYZ:y0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:M0,fromXYZ:y0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),n}const Ce=Rf();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ro;class Pf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ro===void 0&&(Ro=Vs("canvas")),Ro.width=t.width,Ro.height=t.height;const o=Ro.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),i=Ro}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Df=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let a=0,c=o.length;a<c;a++)o[a].isDataTexture?s.push(ba(o[a].image)):s.push(ba(o[a]))}else s=ba(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let If=0;const Ea=new U;class an extends wo{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,i=uo,o=uo,s=si,a=fo,c=Qn,d=fi,l=an.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=So(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=d,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case uo:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case uo:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Zd;an.DEFAULT_ANISOTROPY=1;class ze{constructor(t=0,e=0,i=0,o=1){ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*o+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*o+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*o+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*o+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const d=t.elements,l=d[0],h=d[4],u=d[8],f=d[1],m=d[5],g=d[9],x=d[2],_=d[6],p=d[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+_)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,y=(m+1)/2,A=(p+1)/2,T=(h+f)/4,C=(u+x)/4,R=(g+_)/4;return b>y&&b>A?b<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(b),o=T/i,s=C/i):y>A?y<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),i=T/o,s=R/o):A<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(A),i=C/s,o=R/s),this.set(i,o,s,e),this}let v=Math.sqrt((_-g)*(_-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lf extends wo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);const o={width:t,height:e,depth:i.depth},s=new an(o);this.textures=[];const a=i.count;for(let c=0;c<a;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Ul(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vo extends Lf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class sh extends an{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uf extends an{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(s,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ir.copy(i.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const o=t.children;for(let s=0,a=o.length;s<a;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),or.subVectors(this.max,xs),Po.subVectors(t.a,xs),Do.subVectors(t.b,xs),Io.subVectors(t.c,xs),Ni.subVectors(Do,Po),Fi.subVectors(Io,Do),eo.subVectors(Po,Io);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-eo.z,eo.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,eo.z,0,-eo.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-eo.y,eo.x,0];return!Ta(e,Po,Do,Io,or)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Po,Do,Io,or))?!1:(sr.crossVectors(Ni,Fi),e=[sr.x,sr.y,sr.z],Ta(e,Po,Do,Io,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new U,new U,new U,new U,new U,new U,new U,new U],Zn=new U,ir=new Ui,Po=new U,Do=new U,Io=new U,Ni=new U,Fi=new U,eo=new U,xs=new U,or=new U,sr=new U,no=new U;function Ta(n,t,e,i,o){for(let s=0,a=n.length-3;s<=a;s+=3){no.fromArray(n,s);const c=o.x*Math.abs(no.x)+o.y*Math.abs(no.y)+o.z*Math.abs(no.z),d=t.dot(no),l=e.dot(no),h=i.dot(no);if(Math.max(-Math.max(d,l,h),Math.min(d,l,h))>c)return!1}return!0}const Nf=new Ui,vs=new U,Aa=new U;class bo{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Nf.setFromPoints(t).getCenter(i);let o=0;for(let s=0,a=t.length;s<a;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(vs,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Aa)),this.expandByPoint(vs.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _i=new U,Ca=new U,rr=new U,Oi=new U,Ra=new U,ar=new U,Pa=new U;class Js{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){Ca.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Ca);const s=t.distanceTo(e)*.5,a=-this.direction.dot(rr),c=Oi.dot(this.direction),d=-Oi.dot(rr),l=Oi.lengthSq(),h=Math.abs(1-a*a);let u,f,m,g;if(h>0)if(u=a*d-c,f=a*c-d,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,m=u*(u+a*f+2*c)+f*(a*u+f+2*d)+l}else f=s,u=Math.max(0,-(a*f+c)),m=-u*u+f*(f+2*d)+l;else f=-s,u=Math.max(0,-(a*f+c)),m=-u*u+f*(f+2*d)+l;else f<=-g?(u=Math.max(0,-(-a*s+c)),f=u>0?-s:Math.min(Math.max(-s,-d),s),m=-u*u+f*(f+2*d)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-d),s),m=f*(f+2*d)+l):(u=Math.max(0,-(a*s+c)),f=u>0?s:Math.min(Math.max(-s,-d),s),m=-u*u+f*(f+2*d)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+c)),m=-u*u+f*(f+2*d)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(Ca).addScaledVector(rr,f),m}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const i=_i.dot(this.direction),o=_i.dot(_i)-i*i,s=t.radius*t.radius;if(o>s)return null;const a=Math.sqrt(s-o),c=i-a,d=i+a;return d<0?null:c<0?this.at(d,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,a,c,d;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,o=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,o=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>o||((s>i||isNaN(i))&&(i=s),(a<o||isNaN(o))&&(o=a),u>=0?(c=(t.min.z-f.z)*u,d=(t.max.z-f.z)*u):(c=(t.max.z-f.z)*u,d=(t.min.z-f.z)*u),i>d||c>o)||((c>i||i!==i)&&(i=c),(d<o||o!==o)&&(o=d),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,o,s){Ra.subVectors(e,t),ar.subVectors(i,t),Pa.crossVectors(Ra,ar);let a=this.direction.dot(Pa),c;if(a>0){if(o)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Oi.subVectors(this.origin,t);const d=c*this.direction.dot(ar.crossVectors(Oi,ar));if(d<0)return null;const l=c*this.direction.dot(Ra.cross(Oi));if(l<0||d+l>a)return null;const h=-c*Oi.dot(Pa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,i,o,s,a,c,d,l,h,u,f,m,g,x,_){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,a,c,d,l,h,u,f,m,g,x,_)}set(t,e,i,o,s,a,c,d,l,h,u,f,m,g,x,_){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=o,p[1]=s,p[5]=a,p[9]=c,p[13]=d,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Lo.setFromMatrixColumn(t,0).length(),s=1/Lo.setFromMatrixColumn(t,1).length(),a=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,a=Math.cos(i),c=Math.sin(i),d=Math.cos(o),l=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,m=a*u,g=c*h,x=c*u;e[0]=d*h,e[4]=-d*u,e[8]=l,e[1]=m+g*l,e[5]=f-x*l,e[9]=-c*d,e[2]=x-f*l,e[6]=g+m*l,e[10]=a*d}else if(t.order==="YXZ"){const f=d*h,m=d*u,g=l*h,x=l*u;e[0]=f+x*c,e[4]=g*c-m,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-c,e[2]=m*c-g,e[6]=x+f*c,e[10]=a*d}else if(t.order==="ZXY"){const f=d*h,m=d*u,g=l*h,x=l*u;e[0]=f-x*c,e[4]=-a*u,e[8]=g+m*c,e[1]=m+g*c,e[5]=a*h,e[9]=x-f*c,e[2]=-a*l,e[6]=c,e[10]=a*d}else if(t.order==="ZYX"){const f=a*h,m=a*u,g=c*h,x=c*u;e[0]=d*h,e[4]=g*l-m,e[8]=f*l+x,e[1]=d*u,e[5]=x*l+f,e[9]=m*l-g,e[2]=-l,e[6]=c*d,e[10]=a*d}else if(t.order==="YZX"){const f=a*d,m=a*l,g=c*d,x=c*l;e[0]=d*h,e[4]=x-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-c*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*d,m=a*l,g=c*d,x=c*l;e[0]=d*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=c*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,i){const o=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),zi.crossVectors(i,Dn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),zi.crossVectors(i,Dn)),zi.normalize(),cr.crossVectors(Dn,zi),o[0]=zi.x,o[4]=cr.x,o[8]=Dn.x,o[1]=zi.y,o[5]=cr.y,o[9]=Dn.y,o[2]=zi.z,o[6]=cr.z,o[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,a=i[0],c=i[4],d=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],g=i[2],x=i[6],_=i[10],p=i[14],v=i[3],b=i[7],y=i[11],A=i[15],T=o[0],C=o[4],R=o[8],M=o[12],S=o[1],D=o[5],z=o[9],L=o[13],F=o[2],X=o[6],W=o[10],V=o[14],Z=o[3],rt=o[7],ut=o[11],j=o[15];return s[0]=a*T+c*S+d*F+l*Z,s[4]=a*C+c*D+d*X+l*rt,s[8]=a*R+c*z+d*W+l*ut,s[12]=a*M+c*L+d*V+l*j,s[1]=h*T+u*S+f*F+m*Z,s[5]=h*C+u*D+f*X+m*rt,s[9]=h*R+u*z+f*W+m*ut,s[13]=h*M+u*L+f*V+m*j,s[2]=g*T+x*S+_*F+p*Z,s[6]=g*C+x*D+_*X+p*rt,s[10]=g*R+x*z+_*W+p*ut,s[14]=g*M+x*L+_*V+p*j,s[3]=v*T+b*S+y*F+A*Z,s[7]=v*C+b*D+y*X+A*rt,s[11]=v*R+b*z+y*W+A*ut,s[15]=v*M+b*L+y*V+A*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],a=t[1],c=t[5],d=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],x=t[7],_=t[11],p=t[15];return g*(+s*d*u-o*l*u-s*c*f+i*l*f+o*c*m-i*d*m)+x*(+e*d*m-e*l*f+s*a*f-o*a*m+o*l*h-s*d*h)+_*(+e*l*u-e*c*m-s*a*u+i*a*m+s*c*h-i*l*h)+p*(-o*c*h-e*d*u+e*c*f+o*a*u-i*a*f+i*d*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],x=t[13],_=t[14],p=t[15],v=u*_*l-x*f*l+x*d*m-c*_*m-u*d*p+c*f*p,b=g*f*l-h*_*l-g*d*m+a*_*m+h*d*p-a*f*p,y=h*x*l-g*u*l+g*c*m-a*x*m-h*c*p+a*u*p,A=g*u*d-h*x*d-g*c*f+a*x*f+h*c*_-a*u*_,T=e*v+i*b+o*y+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=v*C,t[1]=(x*f*s-u*_*s-x*o*m+i*_*m+u*o*p-i*f*p)*C,t[2]=(c*_*s-x*d*s+x*o*l-i*_*l-c*o*p+i*d*p)*C,t[3]=(u*d*s-c*f*s-u*o*l+i*f*l+c*o*m-i*d*m)*C,t[4]=b*C,t[5]=(h*_*s-g*f*s+g*o*m-e*_*m-h*o*p+e*f*p)*C,t[6]=(g*d*s-a*_*s-g*o*l+e*_*l+a*o*p-e*d*p)*C,t[7]=(a*f*s-h*d*s+h*o*l-e*f*l-a*o*m+e*d*m)*C,t[8]=y*C,t[9]=(g*u*s-h*x*s-g*i*m+e*x*m+h*i*p-e*u*p)*C,t[10]=(a*x*s-g*c*s+g*i*l-e*x*l-a*i*p+e*c*p)*C,t[11]=(h*c*s-a*u*s-h*i*l+e*u*l+a*i*m-e*c*m)*C,t[12]=A*C,t[13]=(h*x*o-g*u*o+g*i*f-e*x*f-h*i*_+e*u*_)*C,t[14]=(g*c*o-a*x*o-g*i*d+e*x*d+a*i*_-e*c*_)*C,t[15]=(a*u*o-h*c*o+h*i*d-e*u*d-a*i*f+e*c*f)*C,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,a=t.x,c=t.y,d=t.z,l=s*a,h=s*c;return this.set(l*a+i,l*c-o*d,l*d+o*c,0,l*c+o*d,h*c+i,h*d-o*a,0,l*d-o*c,h*d+o*a,s*d*d+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,a){return this.set(1,i,s,0,t,1,a,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,a=e._y,c=e._z,d=e._w,l=s+s,h=a+a,u=c+c,f=s*l,m=s*h,g=s*u,x=a*h,_=a*u,p=c*u,v=d*l,b=d*h,y=d*u,A=i.x,T=i.y,C=i.z;return o[0]=(1-(x+p))*A,o[1]=(m+y)*A,o[2]=(g-b)*A,o[3]=0,o[4]=(m-y)*T,o[5]=(1-(f+p))*T,o[6]=(_+v)*T,o[7]=0,o[8]=(g+b)*C,o[9]=(_-v)*C,o[10]=(1-(f+x))*C,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=Lo.set(o[0],o[1],o[2]).length();const a=Lo.set(o[4],o[5],o[6]).length(),c=Lo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],jn.copy(this);const l=1/s,h=1/a,u=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=s,i.y=a,i.z=c,this}makePerspective(t,e,i,o,s,a,c=ai,d=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(i-o),f=(e+t)/(e-t),m=(i+o)/(i-o);let g,x;if(d)g=s/(a-s),x=a*s/(a-s);else if(c===ai)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(c===jr)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,o,s,a,c=ai,d=!1){const l=this.elements,h=2/(e-t),u=2/(i-o),f=-(e+t)/(e-t),m=-(i+o)/(i-o);let g,x;if(d)g=1/(a-s),x=a/(a-s);else if(c===ai)g=-2/(a-s),x=-(a+s)/(a-s);else if(c===jr)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Lo=new U,jn=new Ue,Ff=new U(0,0,0),Of=new U(1,1,1),zi=new U,cr=new U,Dn=new U,w0=new Ue,S0=new Ii;class ni{constructor(t=0,e=0,i=0,o=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],a=o[4],c=o[8],d=o[1],l=o[5],h=o[9],u=o[2],f=o[6],m=o[10];switch(e){case"XYZ":this._y=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return w0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(w0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return S0.setFromEuler(this),this.setFromQuaternion(S0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zf=0;const b0=new U,Uo=new Ii,xi=new Ue,lr=new U,Ms=new U,Bf=new U,kf=new Ii,E0=new U(1,0,0),T0=new U(0,1,0),A0=new U(0,0,1),C0={type:"added"},Hf={type:"removed"},No={type:"childadded",child:null},Da={type:"childremoved",child:null};class $e extends wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new U,e=new ni,i=new Ii,o=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ue},normalMatrix:{value:new he}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.multiply(Uo),this}rotateOnWorldAxis(t,e){return Uo.setFromAxisAngle(t,e),this.quaternion.premultiply(Uo),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(T0,t)}rotateZ(t){return this.rotateOnAxis(A0,t)}translateOnAxis(t,e){return b0.copy(t).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(T0,t)}translateZ(t){return this.translateOnAxis(A0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lr.copy(t):lr.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ms,lr,this.up):xi.lookAt(lr,Ms,this.up),this.quaternion.setFromRotationMatrix(xi),o&&(xi.extractRotation(o.matrixWorld),Uo.setFromRotationMatrix(xi),this.quaternion.premultiply(Uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(C0),No.child=t,this.dispatchEvent(No),No.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(C0),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(c=>({...c})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let l=0,h=d.length;l<h;l++){const u=d[l];s(t.shapes,u)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,l=this.material.length;d<l;d++)c.push(s(t.materials,this.material[d]));o.material=c}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];o.animations.push(s(t.animations,d))}}if(e){const c=a(t.geometries),d=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);c.length>0&&(i.geometries=c),d.length>0&&(i.materials=d),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=o,i;function a(c){const d=[];for(const l in c){const h=c[l];delete h.metadata,d.push(h)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}$e.DEFAULT_UP=new U(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kn=new U,vi=new U,Ia=new U,Mi=new U,Fo=new U,Oo=new U,R0=new U,La=new U,Ua=new U,Na=new U,Fa=new ze,Oa=new ze,za=new ze;class Xn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Kn.subVectors(t,e),o.cross(Kn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){Kn.subVectors(o,e),vi.subVectors(i,e),Ia.subVectors(t,e);const a=Kn.dot(Kn),c=Kn.dot(vi),d=Kn.dot(Ia),l=vi.dot(vi),h=vi.dot(Ia),u=a*l-c*c;if(u===0)return s.set(0,0,0),null;const f=1/u,m=(l*d-c*h)*f,g=(a*h-c*d)*f;return s.set(1-m-g,g,m)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,o,s,a,c,d){return this.getBarycoord(t,e,i,o,Mi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,Mi.x),d.addScaledVector(a,Mi.y),d.addScaledVector(c,Mi.z),d)}static getInterpolatedAttribute(t,e,i,o,s,a){return Fa.setScalar(0),Oa.setScalar(0),za.setScalar(0),Fa.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,i),za.fromBufferAttribute(t,o),a.setScalar(0),a.addScaledVector(Fa,s.x),a.addScaledVector(Oa,s.y),a.addScaledVector(za,s.z),a}static isFrontFacing(t,e,i,o){return Kn.subVectors(i,e),vi.subVectors(t,e),Kn.cross(vi).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let a,c;Fo.subVectors(o,i),Oo.subVectors(s,i),La.subVectors(t,i);const d=Fo.dot(La),l=Oo.dot(La);if(d<=0&&l<=0)return e.copy(i);Ua.subVectors(t,o);const h=Fo.dot(Ua),u=Oo.dot(Ua);if(h>=0&&u<=h)return e.copy(o);const f=d*u-h*l;if(f<=0&&d>=0&&h<=0)return a=d/(d-h),e.copy(i).addScaledVector(Fo,a);Na.subVectors(t,s);const m=Fo.dot(Na),g=Oo.dot(Na);if(g>=0&&m<=g)return e.copy(s);const x=m*l-d*g;if(x<=0&&l>=0&&g<=0)return c=l/(l-g),e.copy(i).addScaledVector(Oo,c);const _=h*g-m*u;if(_<=0&&u-h>=0&&m-g>=0)return R0.subVectors(s,o),c=(u-h)/(u-h+(m-g)),e.copy(o).addScaledVector(R0,c);const p=1/(_+x+f);return a=x*p,c=f*p,e.copy(i).addScaledVector(Fo,a).addScaledVector(Oo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Ba(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,o=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,o),this}setHSL(t,e,i,o=Ce.workingColorSpace){if(t=Ll(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ba(a,s,t+1/3),this.g=Ba(a,s,t),this.b=Ba(a,s,t-1/3)}return Ce.colorSpaceToWorking(this,o),this}setStyle(t,e=Ie){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=o[1],c=o[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=rh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Ce.workingToColorSpace(fn.copy(this),t),Math.round(le(fn.r*255,0,255))*65536+Math.round(le(fn.g*255,0,255))*256+Math.round(le(fn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(fn.copy(this),e);const i=fn.r,o=fn.g,s=fn.b,a=Math.max(i,o,s),c=Math.min(i,o,s);let d,l;const h=(c+a)/2;if(c===a)d=0,l=0;else{const u=a-c;switch(l=h<=.5?u/(a+c):u/(2-a-c),a){case i:d=(o-s)/u+(o<s?6:0);break;case o:d=(s-i)/u+2;break;case s:d=(i-o)/u+4;break}d/=6}return t.h=d,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ie){Ce.workingToColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,o=fn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(dr);const i=Is(Bi.h,dr.h,e),o=Is(Bi.s,dr.s,e),s=Is(Bi.l,dr.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Yt;Yt.NAMES=rh;let Vf=0;class Eo extends wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ci,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Sc,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Sc&&(i.blendDst=this.blendDst),this.blendEquation!==lo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Co&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Co&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Co&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const a=[];for(const c in s){const d=s[c];delete d.metadata,a.push(d)}return a}if(e){const s=o(t.textures),a=o(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class us extends Eo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=$d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new U,hr=new Rt;let Gf=0;class On{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xo(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xo(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xo(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),o=_n(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),o=_n(o,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==m0&&(t.usage=this.usage),t}}class ah extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ch extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ae extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Wf=0;const Gn=new Ue,ka=new $e,zo=new U,In=new Ui,ys=new Ui,rn=new U;class Ve extends wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?ch:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new he().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const a=t[o];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(i,3))}else{const i=Math.min(t.length,e.count);for(let o=0;o<i;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const c=e[s];ys.setFromBufferAttribute(c),this.morphTargetsRelative?(rn.addVectors(In.min,ys.min),In.expandByPoint(rn),rn.addVectors(In.max,ys.max),In.expandByPoint(rn)):(In.expandByPoint(ys.min),In.expandByPoint(ys.max))}In.getCenter(i);let o=0;for(let s=0,a=t.count;s<a;s++)rn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(rn));if(e)for(let s=0,a=e.length;s<a;s++){const c=e[s],d=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)rn.fromBufferAttribute(c,l),d&&(zo.fromBufferAttribute(t,l),rn.add(zo)),o=Math.max(o,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),c=[],d=[];for(let R=0;R<i.count;R++)c[R]=new U,d[R]=new U;const l=new U,h=new U,u=new U,f=new Rt,m=new Rt,g=new Rt,x=new U,_=new U;function p(R,M,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),m.sub(f),g.sub(f);const D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(D),_.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(D),c[R].add(x),c[M].add(x),c[S].add(x),d[R].add(_),d[M].add(_),d[S].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,M=v.length;R<M;++R){const S=v[R],D=S.start,z=S.count;for(let L=D,F=D+z;L<F;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new U,y=new U,A=new U,T=new U;function C(R){A.fromBufferAttribute(o,R),T.copy(A);const M=c[R];b.copy(M),b.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(T,M);const D=y.dot(d[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,D)}for(let R=0,M=v.length;R<M;++R){const S=v[R],D=S.start,z=S.count;for(let L=D,F=D+z;L<F;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const o=new U,s=new U,a=new U,c=new U,d=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),x=t.getX(f+1),_=t.getX(f+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),h.subVectors(a,s),u.subVectors(o,s),h.cross(u),c.fromBufferAttribute(i,g),d.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.add(h),d.add(h),l.add(h),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,d.x,d.y,d.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(o,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(c,d){const l=c.array,h=c.itemSize,u=c.normalized,f=new l.constructor(d.length*h);let m=0,g=0;for(let x=0,_=d.length;x<_;x++){c.isInterleavedBufferAttribute?m=d[x]*c.data.stride+c.offset:m=d[x]*h;for(let p=0;p<h;p++)f[g++]=l[m++]}return new On(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,i=this.index.array,o=this.attributes;for(const c in o){const d=o[c],l=t(d,i);e.setAttribute(c,l)}const s=this.morphAttributes;for(const c in s){const d=[],l=s[c];for(let h=0,u=l.length;h<u;h++){const f=l[h],m=t(f,i);d.push(m)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,d=a.length;c<d;c++){const l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const l in d)d[l]!==void 0&&(t[l]=d[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const d in i){const l=i[d];t.data.attributes[d]=l.toJSON(t.data)}const o={};let s=!1;for(const d in this.morphAttributes){const l=this.morphAttributes[d],h=[];for(let u=0,f=l.length;u<f;u++){const m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(o[d]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const o=t.attributes;for(const l in o){const h=o[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const P0=new Ue,io=new Js,ur=new bo,D0=new U,fr=new U,pr=new U,mr=new U,Ha=new U,gr=new U,I0=new U,_r=new U;class Y extends $e{constructor(t=new Ve,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const c=this.morphTargetInfluences;if(s&&c){gr.set(0,0,0);for(let d=0,l=s.length;d<l;d++){const h=c[d],u=s[d];h!==0&&(Ha.fromBufferAttribute(u,t),a?gr.addScaledVector(Ha,h):gr.addScaledVector(Ha.sub(e),h))}e.add(gr)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(s),io.copy(t.ray).recast(t.near),!(ur.containsPoint(io.origin)===!1&&(io.intersectSphere(ur,D0)===null||io.origin.distanceToSquared(D0)>(t.far-t.near)**2))&&(P0.copy(s).invert(),io.copy(t.ray).applyMatrix4(P0),!(i.boundingBox!==null&&io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}_computeIntersections(t,e,i){let o;const s=this.geometry,a=this.material,c=s.index,d=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(c!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=a[_.materialIndex],v=Math.max(_.start,m.start),b=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let y=v,A=b;y<A;y+=3){const T=c.getX(y),C=c.getX(y+1),R=c.getX(y+2);o=xr(this,p,t,i,l,h,u,T,C,R),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=_.materialIndex,e.push(o))}}else{const g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let _=g,p=x;_<p;_+=3){const v=c.getX(_),b=c.getX(_+1),y=c.getX(_+2);o=xr(this,a,t,i,l,h,u,v,b,y),o&&(o.faceIndex=Math.floor(_/3),e.push(o))}}else if(d!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=a[_.materialIndex],v=Math.max(_.start,m.start),b=Math.min(d.count,Math.min(_.start+_.count,m.start+m.count));for(let y=v,A=b;y<A;y+=3){const T=y,C=y+1,R=y+2;o=xr(this,p,t,i,l,h,u,T,C,R),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=_.materialIndex,e.push(o))}}else{const g=Math.max(0,m.start),x=Math.min(d.count,m.start+m.count);for(let _=g,p=x;_<p;_+=3){const v=_,b=_+1,y=_+2;o=xr(this,a,t,i,l,h,u,v,b,y),o&&(o.faceIndex=Math.floor(_/3),e.push(o))}}}}function Xf(n,t,e,i,o,s,a,c){let d;if(t.side===pn?d=i.intersectTriangle(a,s,o,!0,c):d=i.intersectTriangle(o,s,a,t.side===ui,c),d===null)return null;_r.copy(c),_r.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(_r);return l<e.near||l>e.far?null:{distance:l,point:_r.clone(),object:n}}function xr(n,t,e,i,o,s,a,c,d,l){n.getVertexPosition(c,fr),n.getVertexPosition(d,pr),n.getVertexPosition(l,mr);const h=Xf(n,t,e,i,fr,pr,mr,I0);if(h){const u=new U;Xn.getBarycoord(I0,fr,pr,mr,u),o&&(h.uv=Xn.getInterpolatedAttribute(o,c,d,l,u,new Rt)),s&&(h.uv1=Xn.getInterpolatedAttribute(s,c,d,l,u,new Rt)),a&&(h.normal=Xn.getInterpolatedAttribute(a,c,d,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:c,b:d,c:l,normal:new U,materialIndex:0};Xn.getNormal(fr,pr,mr,f.normal),h.face=f,h.barycoord=u}return h}class Je extends Ve{constructor(t=1,e=1,i=1,o=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:a};const c=this;o=Math.floor(o),s=Math.floor(s),a=Math.floor(a);const d=[],l=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,o,a,2),g("x","z","y",1,-1,t,i,-e,o,a,3),g("x","y","z",1,-1,t,e,i,o,s,4),g("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(d),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(x,_,p,v,b,y,A,T,C,R,M){const S=y/C,D=A/R,z=y/2,L=A/2,F=T/2,X=C+1,W=R+1;let V=0,Z=0;const rt=new U;for(let ut=0;ut<W;ut++){const j=ut*D-L;for(let ft=0;ft<X;ft++){const lt=ft*S-z;rt[x]=lt*v,rt[_]=j*b,rt[p]=F,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[_]=0,rt[p]=T>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(ft/C),u.push(1-ut/R),V+=1}}for(let ut=0;ut<R;ut++)for(let j=0;j<C;j++){const ft=f+j+X*ut,lt=f+j+X*(ut+1),wt=f+(j+1)+X*(ut+1),ot=f+(j+1)+X*ut;d.push(ft,lt,ot),d.push(lt,wt,ot),Z+=6}c.addGroup(m,Z,M),m+=Z,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function xn(n){const t={};for(let e=0;e<n.length;e++){const i=rs(n[e]);for(const o in i)t[o]=i[o]}return t}function qf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const dh={clone:rs,merge:xn};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Eo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const a=this.uniforms[o].value;a&&a.isTexture?e.uniforms[o]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[o]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[o]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[o]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[o]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[o]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[o]={type:"m4",value:a.toArray()}:e.uniforms[o]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class hh extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new U,L0=new Rt,U0=new Rt;class An extends hh{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,L0,U0),e.subVectors(U0,L0)}setViewOffset(t,e,i,o,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const a=this.view;if(this.view!==null&&this.view.enabled){const d=a.fullWidth,l=a.fullHeight;s+=a.offsetX*o/d,e-=a.offsetY*i/l,o*=a.width/d,i*=a.height/l}const c=this.filmOffset;c!==0&&(s+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bo=-90,ko=1;class jf extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new An(Bo,ko,t,e);o.layers=this.layers,this.add(o);const s=new An(Bo,ko,t,e);s.layers=this.layers,this.add(s);const a=new An(Bo,ko,t,e);a.layers=this.layers,this.add(a);const c=new An(Bo,ko,t,e);c.layers=this.layers,this.add(c);const d=new An(Bo,ko,t,e);d.layers=this.layers,this.add(d);const l=new An(Bo,ko,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,a,c,d]=e;for(const l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,c,d,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,a),t.setRenderTarget(i,2,o),t.render(e,c),t.setRenderTarget(i,3,o),t.render(e,d),t.setRenderTarget(i,4,o),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,o),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class uh extends an{constructor(t=[],e=ns,i,o,s,a,c,d,l,h){super(t,e,i,o,s,a,c,d,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kf extends vo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new uh(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Je(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:$i});s.uniforms.tEquirect.value=e;const a=new Y(o,s),c=e.minFilter;return e.minFilter===fo&&(e.minFilter=si),new jf(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,o=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,o);t.setRenderTarget(s)}}class At extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jf={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,a=null;const c=this._targetRay,d=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const _=e.getJointPose(x,i),p=this._getHandJoint(l,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return c!==null&&(c.visible=o!==null),d!==null&&(d.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new At;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Fl{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new Fl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fh extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yf extends an{constructor(t=null,e=1,i=1,o,s,a,c,d,l=Fn,h=Fn,u,f){super(null,a,c,d,l,h,o,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class N0 extends On{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ho=new Ue,F0=new Ue,vr=[],O0=new Ui,Qf=new Ue,ws=new Y,Ss=new bo;class yi extends Y{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new N0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,Qf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ho),O0.copy(t.boundingBox).applyMatrix4(Ho),this.boundingBox.union(O0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ho),Ss.copy(t.boundingSphere).applyMatrix4(Ho),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let c=0;c<i.length;c++)i[c]=o[a+c]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(i),t.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Ho),F0.multiplyMatrices(i,Ho),ws.matrixWorld=F0,ws.raycast(t,vr);for(let a=0,c=vr.length;a<c;a++){const d=vr[a];d.instanceId=s,d.object=this,e.push(d)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new N0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yf(new Float32Array(o*this.count),o,this.count,Rl,ri));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const c=this.geometry.morphTargetsRelative?1:1-a,d=o*t;s[d]=c,s.set(i,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ga=new U,tp=new U,ep=new he;class Vi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Ga.subVectors(i,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ga),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ep.getNormalMatrix(t),o=this.coplanarPoint(Ga).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oo=new bo,np=new Rt(.5,.5),Mr=new U;class Ol{constructor(t=new Vi,e=new Vi,i=new Vi,o=new Vi,s=new Vi,a=new Vi){this.planes=[t,e,i,o,s,a]}set(t,e,i,o,s,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(o),c[4].copy(s),c[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){const o=this.planes,s=t.elements,a=s[0],c=s[1],d=s[2],l=s[3],h=s[4],u=s[5],f=s[6],m=s[7],g=s[8],x=s[9],_=s[10],p=s[11],v=s[12],b=s[13],y=s[14],A=s[15];if(o[0].setComponents(l-a,m-h,p-g,A-v).normalize(),o[1].setComponents(l+a,m+h,p+g,A+v).normalize(),o[2].setComponents(l+c,m+u,p+x,A+b).normalize(),o[3].setComponents(l-c,m-u,p-x,A-b).normalize(),i)o[4].setComponents(d,f,_,y).normalize(),o[5].setComponents(l-d,m-f,p-_,A-y).normalize();else if(o[4].setComponents(l-d,m-f,p-_,A-y).normalize(),e===ai)o[5].setComponents(l+d,m+f,p+_,A+y).normalize();else if(e===jr)o[5].setComponents(d,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(t){oo.center.set(0,0,0);const e=np.distanceTo(t.center);return oo.radius=.7071067811865476+e,oo.applyMatrix4(t.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(Mr.x=o.normal.x>0?t.max.x:t.min.x,Mr.y=o.normal.y>0?t.max.y:t.min.y,Mr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zl extends Eo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kr=new U,Jr=new U,z0=new Ue,bs=new Js,yr=new bo,Wa=new U,B0=new U;class ip extends $e{constructor(t=new Ve,e=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let o=1,s=e.count;o<s;o++)Kr.fromBufferAttribute(e,o-1),Jr.fromBufferAttribute(e,o),i[o]=i[o-1],i[o]+=Kr.distanceTo(Jr);t.setAttribute("lineDistance",new ae(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(o),yr.radius+=s,t.ray.intersectsSphere(yr)===!1)return;z0.copy(o).invert(),bs.copy(t.ray).applyMatrix4(z0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,_=g-1;x<_;x+=l){const p=h.getX(x),v=h.getX(x+1),b=wr(this,t,bs,d,p,v,x);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(g-1),_=h.getX(m),p=wr(this,t,bs,d,x,_,g-1);p&&e.push(p)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=m,_=g-1;x<_;x+=l){const p=wr(this,t,bs,d,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=wr(this,t,bs,d,g-1,m,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function wr(n,t,e,i,o,s,a){const c=n.geometry.attributes.position;if(Kr.fromBufferAttribute(c,o),Jr.fromBufferAttribute(c,s),e.distanceSqToSegment(Kr,Jr,Wa,B0)>i)return;Wa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Wa);if(!(l<t.near||l>t.far))return{distance:l,point:B0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const k0=new U,H0=new U;class ph extends ip{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let o=0,s=e.count;o<s;o+=2)k0.fromBufferAttribute(e,o),H0.fromBufferAttribute(e,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+k0.distanceTo(H0);t.setAttribute("lineDistance",new ae(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mh extends Eo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const V0=new Ue,cl=new Js,Sr=new bo,br=new U;class op extends $e{constructor(t=new Ve,e=new mh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(o),Sr.radius+=s,t.ray.intersectsSphere(Sr)===!1)return;V0.copy(o).invert(),cl.copy(t.ray).applyMatrix4(V0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,x=m;g<x;g++){const _=l.getX(g);br.fromBufferAttribute(u,_),G0(br,_,d,o,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,x=m;g<x;g++)br.fromBufferAttribute(u,g),G0(br,g,d,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function G0(n,t,e,i,o,s,a){const c=cl.distanceSqToPoint(n);if(c<e){const d=new U;cl.closestPointToPoint(n,d),d.applyMatrix4(i);const l=o.ray.origin.distanceTo(d);if(l<o.near||l>o.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:d,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bn extends an{constructor(t,e,i,o,s,a,c,d,l){super(t,e,i,o,s,a,c,d,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends an{constructor(t,e,i=xo,o,s,a,c=Fn,d=Fn,l,h=ks,u=1){if(h!==ks&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,o,s,a,c,d,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Bl extends Ve{constructor(t=1,e=1,i=4,o=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:o,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),s=Math.max(1,Math.floor(s));const a=[],c=[],d=[],l=[],h=e/2,u=Math.PI/2*t,f=e,m=2*u+f,g=i*2+s,x=o+1,_=new U,p=new U;for(let v=0;v<=g;v++){let b=0,y=0,A=0,T=0;if(v<=i){const M=v/i,S=M*Math.PI/2;y=-h-t*Math.cos(S),A=t*Math.sin(S),T=-t*Math.cos(S),b=M*u}else if(v<=i+s){const M=(v-i)/s;y=-h+M*e,A=t,T=0,b=u+M*f}else{const M=(v-i-s)/i,S=M*Math.PI/2;y=h+t*Math.sin(S),A=t*Math.cos(S),T=t*Math.sin(S),b=u+f+M*u}const C=Math.max(0,Math.min(1,b/m));let R=0;v===0?R=.5/o:v===g&&(R=-.5/o);for(let M=0;M<=o;M++){const S=M/o,D=S*Math.PI*2,z=Math.sin(D),L=Math.cos(D);p.x=-A*L,p.y=y,p.z=A*z,c.push(p.x,p.y,p.z),_.set(-A*L,T,A*z),_.normalize(),d.push(_.x,_.y,_.z),l.push(S+R,C)}if(v>0){const M=(v-1)*x;for(let S=0;S<o;S++){const D=M+S,z=M+S+1,L=v*x+S,F=v*x+S+1;a.push(D,z,L),a.push(z,F,L)}}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class go extends Ve{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const s=[],a=[],c=[],d=[],l=new U,h=new Rt;a.push(0,0,0),c.push(0,0,1),d.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=i+u/e*o;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,d.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends Ve{constructor(t=1,e=1,i=1,o=32,s=1,a=!1,c=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:d};const l=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],f=[],m=[];let g=0;const x=[],_=i/2;let p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2));function v(){const y=new U,A=new U;let T=0;const C=(e-t)/i;for(let R=0;R<=s;R++){const M=[],S=R/s,D=S*(e-t)+t;for(let z=0;z<=o;z++){const L=z/o,F=L*d+c,X=Math.sin(F),W=Math.cos(F);A.x=D*X,A.y=-S*i+_,A.z=D*W,u.push(A.x,A.y,A.z),y.set(X,C,W).normalize(),f.push(y.x,y.y,y.z),m.push(L,1-S),M.push(g++)}x.push(M)}for(let R=0;R<o;R++)for(let M=0;M<s;M++){const S=x[M][R],D=x[M+1][R],z=x[M+1][R+1],L=x[M][R+1];(t>0||M!==0)&&(h.push(S,D,L),T+=3),(e>0||M!==s-1)&&(h.push(D,z,L),T+=3)}l.addGroup(p,T,0),p+=T}function b(y){const A=g,T=new Rt,C=new U;let R=0;const M=y===!0?t:e,S=y===!0?1:-1;for(let z=1;z<=o;z++)u.push(0,_*S,0),f.push(0,S,0),m.push(.5,.5),g++;const D=g;for(let z=0;z<=o;z++){const F=z/o*d+c,X=Math.cos(F),W=Math.sin(F);C.x=M*W,C.y=_*S,C.z=M*X,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=X*.5+.5,T.y=W*.5*S+.5,m.push(T.x,T.y),g++}for(let z=0;z<o;z++){const L=A+z,F=D+z;y===!0?h.push(F,F+1,L):h.push(F+1,F,L),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ls extends pe{constructor(t=1,e=1,i=32,o=1,s=!1,a=0,c=Math.PI*2){super(0,t,e,i,o,s,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Ls(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class aa extends Ve{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],a=[];c(o),l(i),h(),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(s.slice(),3)),this.setAttribute("uv",new ae(a,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const b=new U,y=new U,A=new U;for(let T=0;T<e.length;T+=3)m(e[T+0],b),m(e[T+1],y),m(e[T+2],A),d(b,y,A,v)}function d(v,b,y,A){const T=A+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const M=v.clone().lerp(y,R/T),S=b.clone().lerp(y,R/T),D=T-R;for(let z=0;z<=D;z++)z===0&&R===T?C[R][z]=M:C[R][z]=M.clone().lerp(S,z/D)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const S=Math.floor(M/2);M%2===0?(f(C[R][S+1]),f(C[R+1][S]),f(C[R][S])):(f(C[R][S+1]),f(C[R+1][S+1]),f(C[R+1][S]))}}function l(v){const b=new U;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(v),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function h(){const v=new U;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];const y=_(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(y,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const b=a[v+0],y=a[v+2],A=a[v+4],T=Math.max(b,y,A),C=Math.min(b,y,A);T>.9&&C<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,b){const y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){const v=new U,b=new U,y=new U,A=new U,T=new Rt,C=new Rt,R=new Rt;for(let M=0,S=0;M<s.length;M+=9,S+=6){v.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),A.copy(v).add(b).add(y).divideScalar(3);const D=_(A);x(T,S+0,v,D),x(C,S+2,b,D),x(R,S+4,y,D)}}function x(v,b,y,A){A<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.vertices,t.indices,t.radius,t.details)}}class kl extends aa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-i,0,-o,i,0,o,-i,0,o,i,-o,-i,0,-o,i,0,o,-i,0,o,i,0,-i,0,-o,i,0,-o,-i,0,o,i,0,o],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kl(t.radius,t.detail)}}const Er=new U,Tr=new U,Xa=new U,Ar=new Xn;class sp extends Ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos(Jo*e),a=t.getIndex(),c=t.getAttribute("position"),d=a?a.count:c.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},m=[];for(let g=0;g<d;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:x,b:_,c:p}=Ar;if(x.fromBufferAttribute(c,l[0]),_.fromBufferAttribute(c,l[1]),p.fromBufferAttribute(c,l[2]),Ar.getNormal(Xa),u[0]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,u[1]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,u[2]=`${Math.round(p.x*o)},${Math.round(p.y*o)},${Math.round(p.z*o)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const b=(v+1)%3,y=u[v],A=u[b],T=Ar[h[v]],C=Ar[h[b]],R=`${y}_${A}`,M=`${A}_${y}`;M in f&&f[M]?(Xa.dot(f[M].normal)<=s&&(m.push(T.x,T.y,T.z),m.push(C.x,C.y,C.z)),f[M]=null):R in f||(f[R]={index0:l[v],index1:l[b],normal:Xa.clone()})}}for(const g in f)if(f[g]){const{index0:x,index1:_}=f[g];Er.fromBufferAttribute(c,x),Tr.fromBufferAttribute(c,_),m.push(Er.x,Er.y,Er.z),m.push(Tr.x,Tr.y,Tr.z)}this.setAttribute("position",new ae(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let o=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let c=0,d=s-1,l;for(;c<=d;)if(o=Math.floor(c+(d-c)/2),l=i[o]-a,l<0)c=o+1;else if(l>0)d=o-1;else{d=o;break}if(o=d,i[o]===a)return o/(s-1);const h=i[o],f=i[o+1]-h,m=(a-h)/f;return(o+m)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const a=this.getPoint(o),c=this.getPoint(s),d=e||(a.isVector2?new Rt:new U);return d.copy(c).sub(a).normalize(),d}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,o=[],s=[],a=[],c=new U,d=new Ue;for(let m=0;m<=t;m++){const g=m/t;o[m]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),c.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],c),a[0].crossVectors(o[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),c.crossVectors(o[m-1],o[m]),c.length()>Number.EPSILON){c.normalize();const g=Math.acos(le(o[m-1].dot(o[m]),-1,1));s[m].applyMatrix4(d.makeRotationAxis(c,g))}a[m].crossVectors(o[m],s[m])}if(e===!0){let m=Math.acos(le(s[0].dot(s[t]),-1,1));m/=t,o[0].dot(c.crossVectors(s[0],s[t]))>0&&(m=-m);for(let g=1;g<=t;g++)s[g].applyMatrix4(d.makeRotationAxis(o[g],m*g)),a[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hl extends pi{constructor(t=0,e=0,i=1,o=1,s=0,a=Math.PI*2,c=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=d}getPoint(t,e=new Rt){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(a?s=0:s=o),this.aClockwise===!0&&!a&&(s===o?s=-o:s=s-o);const c=this.aStartAngle+t*s;let d=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=d-this.aX,m=l-this.aY;d=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return i.set(d,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rp extends Hl{constructor(t,e,i,o,s,a){super(t,e,i,i,o,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let n=0,t=0,e=0,i=0;function o(s,a,c,d){n=s,t=c,e=-3*s+3*a-2*c-d,i=2*s-2*a+c+d}return{initCatmullRom:function(s,a,c,d,l){o(a,c,l*(c-s),l*(d-a))},initNonuniformCatmullRom:function(s,a,c,d,l,h,u){let f=(a-s)/l-(c-s)/(l+h)+(c-a)/h,m=(c-a)/h-(d-a)/(h+u)+(d-c)/u;f*=h,m*=h,o(a,c,f,m)},calc:function(s){const a=s*s,c=a*s;return n+t*s+e*a+i*c}}}const Cr=new U,qa=new Vl,$a=new Vl,Za=new Vl;class Cn extends pi{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new U){const i=e,o=this.points,s=o.length,a=(s-(this.closed?0:1))*t;let c=Math.floor(a),d=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:d===0&&c===s-1&&(c=s-2,d=1);let l,h;this.closed||c>0?l=o[(c-1)%s]:(Cr.subVectors(o[0],o[1]).add(o[0]),l=Cr);const u=o[c%s],f=o[(c+1)%s];if(this.closed||c+2<s?h=o[(c+2)%s]:(Cr.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Cr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),_<1e-4&&(_=x),qa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,_),$a.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,_),Za.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,_)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$a.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(qa.calc(d),$a.calc(d),Za.calc(d)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new U().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function W0(n,t,e,i,o){const s=(i-t)*.5,a=(o-e)*.5,c=n*n,d=n*c;return(2*e-2*i+s+a)*d+(-3*e+3*i-2*s-a)*c+s*n+e}function ap(n,t){const e=1-n;return e*e*t}function cp(n,t){return 2*(1-n)*n*t}function lp(n,t){return n*n*t}function Us(n,t,e,i){return ap(n,t)+cp(n,e)+lp(n,i)}function dp(n,t){const e=1-n;return e*e*e*t}function hp(n,t){const e=1-n;return 3*e*e*n*t}function up(n,t){return 3*(1-n)*n*n*t}function fp(n,t){return n*n*n*t}function Ns(n,t,e,i,o){return dp(n,t)+hp(n,e)+up(n,i)+fp(n,o)}class xh extends pi{constructor(t=new Rt,e=new Rt,i=new Rt,o=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new Rt){const i=e,o=this.v0,s=this.v1,a=this.v2,c=this.v3;return i.set(Ns(t,o.x,s.x,a.x,c.x),Ns(t,o.y,s.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pp extends pi{constructor(t=new U,e=new U,i=new U,o=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new U){const i=e,o=this.v0,s=this.v1,a=this.v2,c=this.v3;return i.set(Ns(t,o.x,s.x,a.x,c.x),Ns(t,o.y,s.y,a.y,c.y),Ns(t,o.z,s.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vh extends pi{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mp extends pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mh extends pi{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){const i=e,o=this.v0,s=this.v1,a=this.v2;return i.set(Us(t,o.x,s.x,a.x),Us(t,o.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends pi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,o=this.v0,s=this.v1,a=this.v2;return i.set(Us(t,o.x,s.x,a.x),Us(t,o.y,s.y,a.y),Us(t,o.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const i=e,o=this.points,s=(o.length-1)*t,a=Math.floor(s),c=s-a,d=o[a===0?a:a-1],l=o[a],h=o[a>o.length-2?o.length-1:a+1],u=o[a>o.length-3?o.length-1:a+2];return i.set(W0(c,d.x,l.x,h.x,u.x),W0(c,d.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new Rt().fromArray(o))}return this}}var Yr=Object.freeze({__proto__:null,ArcCurve:rp,CatmullRomCurve3:Cn,CubicBezierCurve:xh,CubicBezierCurve3:pp,EllipseCurve:Hl,LineCurve:vh,LineCurve3:mp,QuadraticBezierCurve:Mh,QuadraticBezierCurve3:yh,SplineCurve:wh});class gp extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const a=o[s]-i,c=this.curves[s],d=c.getLength(),l=d===0?0:1-a/d;return c.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const a=s[o],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,d=a.getPoints(c);for(let l=0;l<d.length;l++){const h=d[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new Yr[o.type]().fromJSON(o))}return this}}class Ws extends gp{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new vh(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new Mh(this.currentPoint.clone(),new Rt(t,e),new Rt(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,a){const c=new xh(this.currentPoint.clone(),new Rt(t,e),new Rt(i,o),new Rt(s,a));return this.curves.push(c),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new wh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,a){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(t+c,e+d,i,o,s,a),this}absarc(t,e,i,o,s,a){return this.absellipse(t,e,i,i,o,s,a),this}ellipse(t,e,i,o,s,a,c,d){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,o,s,a,c,d),this}absellipse(t,e,i,o,s,a,c,d){const l=new Hl(t,e,i,o,s,a,c,d);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class yn extends Ws{constructor(t){super(t),this.uuid=So(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new Ws().fromJSON(o))}return this}}function _p(n,t,e=2){const i=t&&t.length,o=i?t[0]*e:n.length;let s=Sh(n,0,o,e,!0);const a=[];if(!s||s.next===s.prev)return a;let c,d,l;if(i&&(s=wp(n,t,s,e)),n.length>80*e){c=1/0,d=1/0;let h=-1/0,u=-1/0;for(let f=e;f<o;f+=e){const m=n[f],g=n[f+1];m<c&&(c=m),g<d&&(d=g),m>h&&(h=m),g>u&&(u=g)}l=Math.max(h-c,u-d),l=l!==0?32767/l:0}return Xs(s,a,e,c,d,l,0),a}function Sh(n,t,e,i,o){let s;if(o===Lp(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=X0(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=X0(a/i|0,n[a],n[a+1],s);return s&&as(s,s.next)&&($s(s),s=s.next),s}function Mo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(as(e,e.next)||qe(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xs(n,t,e,i,o,s,a){if(!n)return;!a&&s&&Ap(n,i,o,s);let c=n;for(;n.prev!==n.next;){const d=n.prev,l=n.next;if(s?vp(n,i,o,s):xp(n)){t.push(d.i,n.i,l.i),$s(n),n=l.next,c=l.next;continue}if(n=l,n===c){a?a===1?(n=Mp(Mo(n),t),Xs(n,t,e,i,o,s,2)):a===2&&yp(n,t,e,i,o,s):Xs(Mo(n),t,e,i,o,s,1);break}}}function xp(n){const t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;const o=t.x,s=e.x,a=i.x,c=t.y,d=e.y,l=i.y,h=Math.min(o,s,a),u=Math.min(c,d,l),f=Math.max(o,s,a),m=Math.max(c,d,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Cs(o,c,s,d,a,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vp(n,t,e,i){const o=n.prev,s=n,a=n.next;if(qe(o,s,a)>=0)return!1;const c=o.x,d=s.x,l=a.x,h=o.y,u=s.y,f=a.y,m=Math.min(c,d,l),g=Math.min(h,u,f),x=Math.max(c,d,l),_=Math.max(h,u,f),p=ll(m,g,t,e,i),v=ll(x,_,t,e,i);let b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=_&&b!==o&&b!==a&&Cs(c,h,d,u,l,f,b.x,b.y)&&qe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=m&&y.x<=x&&y.y>=g&&y.y<=_&&y!==o&&y!==a&&Cs(c,h,d,u,l,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=_&&b!==o&&b!==a&&Cs(c,h,d,u,l,f,b.x,b.y)&&qe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=_&&y!==o&&y!==a&&Cs(c,h,d,u,l,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mp(n,t){let e=n;do{const i=e.prev,o=e.next.next;!as(i,o)&&Eh(i,e,e.next,o)&&qs(i,o)&&qs(o,i)&&(t.push(i.i,e.i,o.i),$s(e),$s(e.next),e=n=o),e=e.next}while(e!==n);return Mo(e)}function yp(n,t,e,i,o,s){let a=n;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Pp(a,c)){let d=Th(a,c);a=Mo(a,a.next),d=Mo(d,d.next),Xs(a,t,e,i,o,s,0),Xs(d,t,e,i,o,s,0);return}c=c.next}a=a.next}while(a!==n)}function wp(n,t,e,i){const o=[];for(let s=0,a=t.length;s<a;s++){const c=t[s]*i,d=s<a-1?t[s+1]*i:n.length,l=Sh(n,c,d,i,!1);l===l.next&&(l.steiner=!0),o.push(Rp(l))}o.sort(Sp);for(let s=0;s<o.length;s++)e=bp(o[s],e);return e}function Sp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=i-o}return e}function bp(n,t){const e=Ep(n,t);if(!e)return t;const i=Th(e,n);return Mo(i,i.next),Mo(e,e.next)}function Ep(n,t){let e=t;const i=n.x,o=n.y;let s=-1/0,a;if(as(n,e))return e;do{if(as(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const c=a,d=a.x,l=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=d&&i!==e.x&&bh(o<l?i:s,o,d,l,o<l?s:i,o,e.x,e.y)){const u=Math.abs(o-e.y)/(i-e.x);qs(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Tp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==c);return a}function Tp(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function Ap(n,t,e,i){let o=n;do o.z===0&&(o.z=ll(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,Cp(o)}function Cp(n){let t,e=1;do{let i=n,o;n=null;let s=null;for(t=0;i;){t++;let a=i,c=0;for(let l=0;l<e&&(c++,a=a.nextZ,!!a);l++);let d=e;for(;c>0||d>0&&a;)c!==0&&(d===0||!a||i.z<=a.z)?(o=i,i=i.nextZ,c--):(o=a,a=a.nextZ,d--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;i=a}s.nextZ=null,e*=2}while(t>1);return n}function ll(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Rp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bh(n,t,e,i,o,s,a,c){return(o-a)*(t-c)>=(n-a)*(s-c)&&(n-a)*(i-c)>=(e-a)*(t-c)&&(e-a)*(s-c)>=(o-a)*(i-c)}function Cs(n,t,e,i,o,s,a,c){return!(n===a&&t===c)&&bh(n,t,e,i,o,s,a,c)}function Pp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dp(n,t)&&(qs(n,t)&&qs(t,n)&&Ip(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||as(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function as(n,t){return n.x===t.x&&n.y===t.y}function Eh(n,t,e,i){const o=Pr(qe(n,t,e)),s=Pr(qe(n,t,i)),a=Pr(qe(e,i,n)),c=Pr(qe(e,i,t));return!!(o!==s&&a!==c||o===0&&Rr(n,e,t)||s===0&&Rr(n,i,t)||a===0&&Rr(e,n,i)||c===0&&Rr(e,t,i))}function Rr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Pr(n){return n>0?1:n<0?-1:0}function Dp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qs(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function Ip(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Th(n,t){const e=dl(n.i,n.x,n.y),i=dl(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function X0(n,t,e,i){const o=dl(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function $s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(n,t,e,i){let o=0;for(let s=t,a=e-i;s<e;s+=i)o+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return o}class Up{static triangulate(t,e,i=2){return _p(t,e,i)}}class Ci{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];q0(t),$0(i,t);let a=t.length;e.forEach(q0);for(let d=0;d<e.length;d++)o.push(a),a+=e[d].length,$0(i,e[d]);const c=Up.triangulate(i,o);for(let d=0;d<c.length;d+=3)s.push(c.slice(d,d+3));return s}}function q0(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ei extends Ve{constructor(t=new yn([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let c=0,d=t.length;c<d;c++){const l=t[c];a(l)}this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(s,2)),this.computeVertexNormals();function a(c){const d=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Np;let b,y=!1,A,T,C,R;p&&(b=p.getSpacedPoints(h),y=!0,f=!1,A=p.computeFrenetFrames(h,!1),T=new U,C=new U,R=new U),f||(_=0,m=0,g=0,x=0);const M=c.extractPoints(l);let S=M.shape;const D=M.holes;if(!Ci.isClockWise(S)){S=S.reverse();for(let B=0,J=D.length;B<J;B++){const st=D[B];Ci.isClockWise(st)&&(D[B]=st.reverse())}}function L(B){const st=10000000000000001e-36;let O=B[0];for(let it=1;it<=B.length;it++){const et=it%B.length,dt=B[et],Dt=dt.x-O.x,Ft=dt.y-O.y,I=Dt*Dt+Ft*Ft,E=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(O.x),Math.abs(O.y)),q=st*E*E;if(I<=q){B.splice(et,1),it--;continue}O=dt}}L(S),D.forEach(L);const F=D.length,X=S;for(let B=0;B<F;B++){const J=D[B];S=S.concat(J)}function W(B,J,st){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(J,st)}const V=S.length;function Z(B,J,st){let O,it,et;const dt=B.x-J.x,Dt=B.y-J.y,Ft=st.x-B.x,I=st.y-B.y,E=dt*dt+Dt*Dt,q=dt*I-Dt*Ft;if(Math.abs(q)>Number.EPSILON){const ct=Math.sqrt(E),bt=Math.sqrt(Ft*Ft+I*I),_t=J.x-Dt/ct,Vt=J.y+dt/ct,Nt=st.x-I/bt,qt=st.y+Ft/bt,H=((Nt-_t)*I-(qt-Vt)*Ft)/(dt*I-Dt*Ft);O=_t+dt*H-B.x,it=Vt+Dt*H-B.y;const G=O*O+it*it;if(G<=2)return new Rt(O,it);et=Math.sqrt(G/2)}else{let ct=!1;dt>Number.EPSILON?Ft>Number.EPSILON&&(ct=!0):dt<-Number.EPSILON?Ft<-Number.EPSILON&&(ct=!0):Math.sign(Dt)===Math.sign(I)&&(ct=!0),ct?(O=-Dt,it=dt,et=Math.sqrt(E)):(O=dt,it=Dt,et=Math.sqrt(E/2))}return new Rt(O/et,it/et)}const rt=[];for(let B=0,J=X.length,st=J-1,O=B+1;B<J;B++,st++,O++)st===J&&(st=0),O===J&&(O=0),rt[B]=Z(X[B],X[st],X[O]);const ut=[];let j,ft=rt.concat();for(let B=0,J=F;B<J;B++){const st=D[B];j=[];for(let O=0,it=st.length,et=it-1,dt=O+1;O<it;O++,et++,dt++)et===it&&(et=0),dt===it&&(dt=0),j[O]=Z(st[O],st[et],st[dt]);ut.push(j),ft=ft.concat(j)}let lt;if(_===0)lt=Ci.triangulateShape(X,D);else{const B=[],J=[];for(let st=0;st<_;st++){const O=st/_,it=m*Math.cos(O*Math.PI/2),et=g*Math.sin(O*Math.PI/2)+x;for(let dt=0,Dt=X.length;dt<Dt;dt++){const Ft=W(X[dt],rt[dt],et);nt(Ft.x,Ft.y,-it),O===0&&B.push(Ft)}for(let dt=0,Dt=F;dt<Dt;dt++){const Ft=D[dt];j=ut[dt];const I=[];for(let E=0,q=Ft.length;E<q;E++){const ct=W(Ft[E],j[E],et);nt(ct.x,ct.y,-it),O===0&&I.push(ct)}O===0&&J.push(I)}}lt=Ci.triangulateShape(B,J)}const wt=lt.length,ot=g+x;for(let B=0;B<V;B++){const J=f?W(S[B],ft[B],ot):S[B];y?(C.copy(A.normals[0]).multiplyScalar(J.x),T.copy(A.binormals[0]).multiplyScalar(J.y),R.copy(b[0]).add(C).add(T),nt(R.x,R.y,R.z)):nt(J.x,J.y,0)}for(let B=1;B<=h;B++)for(let J=0;J<V;J++){const st=f?W(S[J],ft[J],ot):S[J];y?(C.copy(A.normals[B]).multiplyScalar(st.x),T.copy(A.binormals[B]).multiplyScalar(st.y),R.copy(b[B]).add(C).add(T),nt(R.x,R.y,R.z)):nt(st.x,st.y,u/h*B)}for(let B=_-1;B>=0;B--){const J=B/_,st=m*Math.cos(J*Math.PI/2),O=g*Math.sin(J*Math.PI/2)+x;for(let it=0,et=X.length;it<et;it++){const dt=W(X[it],rt[it],O);nt(dt.x,dt.y,u+st)}for(let it=0,et=D.length;it<et;it++){const dt=D[it];j=ut[it];for(let Dt=0,Ft=dt.length;Dt<Ft;Dt++){const I=W(dt[Dt],j[Dt],O);y?nt(I.x,I.y+b[h-1].y,b[h-1].x+st):nt(I.x,I.y,u+st)}}}K(),Q();function K(){const B=o.length/3;if(f){let J=0,st=V*J;for(let O=0;O<wt;O++){const it=lt[O];at(it[2]+st,it[1]+st,it[0]+st)}J=h+_*2,st=V*J;for(let O=0;O<wt;O++){const it=lt[O];at(it[0]+st,it[1]+st,it[2]+st)}}else{for(let J=0;J<wt;J++){const st=lt[J];at(st[2],st[1],st[0])}for(let J=0;J<wt;J++){const st=lt[J];at(st[0]+V*h,st[1]+V*h,st[2]+V*h)}}i.addGroup(B,o.length/3-B,0)}function Q(){const B=o.length/3;let J=0;xt(X,J),J+=X.length;for(let st=0,O=D.length;st<O;st++){const it=D[st];xt(it,J),J+=it.length}i.addGroup(B,o.length/3-B,1)}function xt(B,J){let st=B.length;for(;--st>=0;){const O=st;let it=st-1;it<0&&(it=B.length-1);for(let et=0,dt=h+_*2;et<dt;et++){const Dt=V*et,Ft=V*(et+1),I=J+O+Dt,E=J+it+Dt,q=J+it+Ft,ct=J+O+Ft;Ct(I,E,q,ct)}}}function nt(B,J,st){d.push(B),d.push(J),d.push(st)}function at(B,J,st){Xt(B),Xt(J),Xt(st);const O=o.length/3,it=v.generateTopUV(i,o,O-3,O-2,O-1);N(it[0]),N(it[1]),N(it[2])}function Ct(B,J,st,O){Xt(B),Xt(J),Xt(O),Xt(J),Xt(st),Xt(O);const it=o.length/3,et=v.generateSideWallUV(i,o,it-6,it-3,it-2,it-1);N(et[0]),N(et[1]),N(et[3]),N(et[1]),N(et[2]),N(et[3])}function Xt(B){o.push(d[B*3+0]),o.push(d[B*3+1]),o.push(d[B*3+2])}function N(B){s.push(B.x),s.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fp(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const c=e[t.shapes[s]];i.push(c)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Yr[o.type]().fromJSON(o)),new ei(i,t.options)}}const Np={generateTopUV:function(n,t,e,i,o){const s=t[e*3],a=t[e*3+1],c=t[i*3],d=t[i*3+1],l=t[o*3],h=t[o*3+1];return[new Rt(s,a),new Rt(c,d),new Rt(l,h)]},generateSideWallUV:function(n,t,e,i,o,s){const a=t[e*3],c=t[e*3+1],d=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[o*3],m=t[o*3+1],g=t[o*3+2],x=t[s*3],_=t[s*3+1],p=t[s*3+2];return Math.abs(c-h)<Math.abs(a-l)?[new Rt(a,1-d),new Rt(l,1-u),new Rt(f,1-g),new Rt(x,1-p)]:[new Rt(c,1-d),new Rt(h,1-u),new Rt(m,1-g),new Rt(_,1-p)]}};function Fp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class li extends aa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class zn extends Ve{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=le(o,0,Math.PI*2);const s=[],a=[],c=[],d=[],l=[],h=1/e,u=new U,f=new Rt,m=new U,g=new U,x=new U;let _=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:_=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-_,m.z=p*0,x.copy(m),m.normalize(),d.push(m.x,m.y,m.z);break;case t.length-1:d.push(x.x,x.y,x.z);break;default:_=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,m.x=p*1,m.y=-_,m.z=p*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),d.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){const b=i+v*h*o,y=Math.sin(b),A=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),c.push(f.x,f.y);const C=d[3*T+0]*y,R=d[3*T+1],M=d[3*T+0]*A;l.push(C,R,M)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){const y=b+v*t.length,A=y,T=y+t.length,C=y+t.length+1,R=y+1;s.push(A,T,R),s.push(C,R,T)}this.setIndex(s),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(c,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.points,t.segments,t.phiStart,t.phiLength)}}class wn extends Ve{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,a=e/2,c=Math.floor(i),d=Math.floor(o),l=c+1,h=d+1,u=t/c,f=e/d,m=[],g=[],x=[],_=[];for(let p=0;p<h;p++){const v=p*f-a;for(let b=0;b<l;b++){const y=b*u-s;g.push(y,-v,0),x.push(0,0,1),_.push(b/c),_.push(1-p/d)}}for(let p=0;p<d;p++)for(let v=0;v<c;v++){const b=v+l*p,y=v+l*(p+1),A=v+1+l*(p+1),T=v+1+l*p;m.push(b,y,T),m.push(y,A,T)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zi extends Ve{constructor(t=new yn([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],a=[];let c=0,d=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(c,d,h),c+=d,d=0;this.setIndex(i),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(s,3)),this.setAttribute("uv",new ae(a,2));function l(h){const u=o.length/3,f=h.extractPoints(e);let m=f.shape;const g=f.holes;Ci.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,p=g.length;_<p;_++){const v=g[_];Ci.isClockWise(v)===!0&&(g[_]=v.reverse())}const x=Ci.triangulateShape(m,g);for(let _=0,p=g.length;_<p;_++){const v=g[_];m=m.concat(v)}for(let _=0,p=m.length;_<p;_++){const v=m[_];o.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let _=0,p=x.length;_<p;_++){const v=x[_],b=v[0]+u,y=v[1]+u,A=v[2]+u;i.push(b,y,A),d+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Op(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const a=e[t.shapes[o]];i.push(a)}return new Zi(i,t.curveSegments)}}function Op(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class de extends Ve{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const d=Math.min(a+c,Math.PI);let l=0;const h=[],u=new U,f=new U,m=[],g=[],x=[],_=[];for(let p=0;p<=i;p++){const v=[],b=p/i;let y=0;p===0&&a===0?y=.5/e:p===i&&d===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(o+T*s)*Math.sin(a+b*c),u.y=t*Math.cos(a+b*c),u.z=t*Math.sin(o+T*s)*Math.sin(a+b*c),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),_.push(T+y,1-b),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const b=h[p][v+1],y=h[p][v],A=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&m.push(b,y,T),(p!==i-1||d<Math.PI)&&m.push(y,A,T)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xe extends Ve{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const a=[],c=[],d=[],l=[],h=new U,u=new U,f=new U;for(let m=0;m<=i;m++)for(let g=0;g<=o;g++){const x=g/o*s,_=m/i*Math.PI*2;u.x=(t+e*Math.cos(_))*Math.cos(x),u.y=(t+e*Math.cos(_))*Math.sin(x),u.z=e*Math.sin(_),c.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),d.push(f.x,f.y,f.z),l.push(g/o),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=o;g++){const x=(o+1)*m+g-1,_=(o+1)*(m-1)+g-1,p=(o+1)*(m-1)+g,v=(o+1)*m+g;a.push(x,_,v),a.push(_,p,v)}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vn extends Ve{constructor(t=new yh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const c=new U,d=new U,l=new Rt;let h=new U;const u=[],f=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(m,2));function x(){for(let b=0;b<e;b++)_(b);_(s===!1?e:0),v(),p()}function _(b){h=t.getPointAt(b/e,h);const y=a.normals[b],A=a.binormals[b];for(let T=0;T<=o;T++){const C=T/o*Math.PI*2,R=Math.sin(C),M=-Math.cos(C);d.x=M*y.x+R*A.x,d.y=M*y.y+R*A.y,d.z=M*y.z+R*A.z,d.normalize(),f.push(d.x,d.y,d.z),c.x=h.x+i*d.x,c.y=h.y+i*d.y,c.z=h.z+i*d.z,u.push(c.x,c.y,c.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=o;y++){const A=(o+1)*(b-1)+(y-1),T=(o+1)*b+(y-1),C=(o+1)*b+y,R=(o+1)*(b-1)+y;g.push(A,T,R),g.push(T,C,R)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=o;y++)l.x=b/e,l.y=y/o,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vn(new Yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class St extends Eo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ee extends St{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zp extends Eo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bp extends Eo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ja={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class kp{constructor(t,e,i){const o=this;let s=!1,a=0,c=0,d;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&o.onStart!==void 0&&o.onStart(h,a,c),s=!0},this.itemEnd=function(h){a++,o.onProgress!==void 0&&o.onProgress(h,a,c),a===c&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return d?d(h):h},this.setURLModifier=function(h){return d=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ah=new kp;class Gl{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(o,s){i.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vo=new WeakMap;class Hp extends Gl{constructor(t){super(t)}load(t,e,i,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ja.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Vo.get(a);u===void 0&&(u=[],Vo.set(a,u)),u.push({onLoad:e,onError:o})}return a}const c=Vs("img");function d(){h(),e&&e(this);const u=Vo.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onLoad&&m.onLoad(this)}Vo.delete(this),s.manager.itemEnd(t)}function l(u){h(),o&&o(u),ja.remove(`image:${t}`);const f=Vo.get(this)||[];for(let m=0;m<f.length;m++){const g=f[m];g.onError&&g.onError(u)}Vo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){c.removeEventListener("load",d,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",d,!1),c.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ja.add(`image:${t}`,c),s.manager.itemStart(t),c.src=t,c}}class Wl extends Gl{constructor(t){super(t)}load(t,e,i,o){const s=new an,a=new Hp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){s.image=c,s.needsUpdate=!0,e!==void 0&&e(s)},i,o),s}}class Ys extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vp extends Ys{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new Ue,Z0=new U,j0=new U;class Xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Z0.setFromMatrixPosition(t.matrixWorld),e.position.copy(Z0),j0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(j0),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Gp extends Xl{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ss*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Wp extends Ys{constructor(t,e,i=0,o=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=i,this.angle=o,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Gp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const K0=new Ue,Es=new U,Ja=new U;class Xp extends Xl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new ze(2,1,1,1),new ze(0,1,1,1),new ze(3,1,1,1),new ze(1,1,1,1),new ze(3,0,1,1),new ze(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Es.setFromMatrixPosition(t.matrixWorld),i.position.copy(Es),Ja.copy(i.position),Ja.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ja),i.updateMatrixWorld(),o.makeTranslation(-Es.x,-Es.y,-Es.z),K0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(K0,i.coordinateSystem,i.reversedDepth)}}class ca extends Ys{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ch extends hh{constructor(t=-1,e=1,i=1,o=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,a=i+t,c=o+e,d=o-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,c-=h*this.view.offsetY,d=c-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qp extends Xl{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ql extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $p extends Ys{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Zp extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const J0=new Ue;class $l{constructor(t,e,i=0,o=1/0){this.ray=new Js(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return J0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(J0),this}intersectObject(t,e=!0,i=[]){return hl(t,this,i,e),i.sort(Y0),i}intersectObjects(t,e=!0,i=[]){for(let o=0,s=t.length;o<s;o++)hl(t[o],this,i,e);return i.sort(Y0),i}}function Y0(n,t){return n.distance-t.distance}function hl(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let a=0,c=s.length;a<c;a++)hl(s[a],t,e,!0)}}class Q0{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jp extends ph{constructor(t=10,e=10,i=4473924,o=8947848){i=new Yt(i),o=new Yt(o);const s=e/2,a=t/e,c=t/2,d=[],l=[];for(let f=0,m=0,g=-c;f<=e;f++,g+=a){d.push(-c,0,g,c,0,g),d.push(g,0,-c,g,0,c);const x=f===s?i:o;x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3}const h=new Ve;h.setAttribute("position",new ae(d,3)),h.setAttribute("color",new ae(l,3));const u=new zl({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Kp extends wo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function td(n,t,e,i){const o=Jp(i);switch(e){case Qd:return n*t;case Rl:return n*t/o.components*o.byteLength;case Pl:return n*t/o.components*o.byteLength;case eh:return n*t*2/o.components*o.byteLength;case Dl:return n*t*2/o.components*o.byteLength;case th:return n*t*3/o.components*o.byteLength;case Qn:return n*t*4/o.components*o.byteLength;case Il:return n*t*4/o.components*o.byteLength;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Uc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ol:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case rl:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(n){switch(n){case fi:case jd:return{byteLength:1,components:1};case zs:case Kd:case Ks:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case xo:case Tl:case ri:return{byteLength:4,components:1};case Jd:case Yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);function Rh(){let n=null,t=!1,e=null,i=null;function o(s,a){e(s,a),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Yp(n){const t=new WeakMap;function e(c,d){const l=c.array,h=c.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(d,f),n.bufferData(d,l,h),c.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,d,l){const h=d.array,u=d.updateRanges;if(n.bindBuffer(l,c),u.length===0)n.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const x=u[m];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=t.get(c);d&&(n.deleteBuffer(d.buffer),t.delete(c))}function a(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=t.get(c);if(l===void 0)t.set(c,e(c,d));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,d),l.version=c.version}}return{get:o,remove:s,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Xm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Jm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ym=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c1=`#if defined( USE_POINTS_UV )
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
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,O1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,r2=`#define DISTANCE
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
}`,a2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g2=`#define MATCAP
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
}`,_2=`#define MATCAP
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
}`,x2=`#define NORMAL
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
}`,v2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M2=`#define PHONG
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
}`,y2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,w2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,b2=`#define TOON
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
}`,E2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,R2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Qp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:om,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:cm,begin_vertex:lm,beginnormal_vertex:dm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:_m,color_fragment:xm,color_pars_fragment:vm,color_pars_vertex:Mm,color_vertex:ym,common:wm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Pm,envmap_fragment:Dm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Xm,envmap_vertex:Nm,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:zm,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Hm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:$m,lights_phong_fragment:Zm,lights_phong_pars_fragment:jm,lights_physical_fragment:Km,lights_physical_pars_fragment:Jm,lights_fragment_begin:Ym,lights_fragment_maps:Qm,lights_fragment_end:t1,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:o1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:c1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:d1,morphinstance_vertex:h1,morphcolor_vertex:u1,morphnormal_vertex:f1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:_1,normal_pars_fragment:x1,normal_pars_vertex:v1,normal_vertex:M1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:E1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:C1,project_vertex:R1,dithering_fragment:P1,dithering_pars_fragment:D1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:L1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:N1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:z1,skinning_pars_vertex:B1,skinning_vertex:k1,skinnormal_vertex:H1,specularmap_fragment:V1,specularmap_pars_fragment:G1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:q1,transmission_pars_fragment:$1,uv_pars_fragment:Z1,uv_pars_vertex:j1,uv_vertex:K1,worldpos_vertex:J1,background_vert:Y1,background_frag:Q1,backgroundCube_vert:t2,backgroundCube_frag:e2,cube_vert:n2,cube_frag:i2,depth_vert:o2,depth_frag:s2,distanceRGBA_vert:r2,distanceRGBA_frag:a2,equirect_vert:c2,equirect_frag:l2,linedashed_vert:d2,linedashed_frag:h2,meshbasic_vert:u2,meshbasic_frag:f2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:_2,meshnormal_vert:x2,meshnormal_frag:v2,meshphong_vert:M2,meshphong_frag:y2,meshphysical_vert:w2,meshphysical_frag:S2,meshtoon_vert:b2,meshtoon_frag:E2,points_vert:T2,points_frag:A2,shadow_vert:C2,shadow_frag:R2,sprite_vert:P2,sprite_frag:D2},Zt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},oi={basic:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:xn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:xn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:xn([Zt.points,Zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:xn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:xn([Zt.common,Zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:xn([Zt.sprite,Zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:xn([Zt.common,Zt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:xn([Zt.lights,Zt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};oi.physical={uniforms:xn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Dr={r:0,b:0,g:0},so=new ni,I2=new Ue;function L2(n,t,e,i,o,s,a){const c=new Yt(0);let d=s===!0?0:1,l,h,u=null,f=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1;const A=g(b);A===null?p(c,d):A&&A.isColor&&(p(A,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===ra)?(h===void 0&&(h=new Y(new Je(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:rs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),so.copy(y.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I2.makeRotationFromEuler(so)),h.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Fe,(u!==A||f!==A.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,m=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Y(new wn(2,2),new Li({name:"BackgroundMaterial",uniforms:rs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,m=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(Dr,lh(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return c},setClearColor:function(b,y=1){c.set(b),d=y,p(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(b){d=b,p(c,d)},render:x,addToRenderList:_,dispose:v}}function U2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let s=o,a=!1;function c(S,D,z,L,F){let X=!1;const W=u(L,z,D);s!==W&&(s=W,l(s.object)),X=m(S,L,z,F),X&&g(S,L,z,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(S,D,z,L),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function d(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,z){const L=z.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let X=F[D.id];X===void 0&&(X={},F[D.id]=X);let W=X[L];return W===void 0&&(W=f(d()),X[L]=W),W}function f(S){const D=[],z=[],L=[];for(let F=0;F<e;F++)D[F]=0,z[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:S,attributes:{},index:null}}function m(S,D,z,L){const F=s.attributes,X=D.attributes;let W=0;const V=z.getAttributes();for(const Z in V)if(V[Z].location>=0){const ut=F[Z];let j=X[Z];if(j===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),ut===void 0||ut.attribute!==j||j&&ut.data!==j.data)return!0;W++}return s.attributesNum!==W||s.index!==L}function g(S,D,z,L){const F={},X=D.attributes;let W=0;const V=z.getAttributes();for(const Z in V)if(V[Z].location>=0){let ut=X[Z];ut===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));const j={};j.attribute=ut,ut&&ut.data&&(j.data=ut.data),F[Z]=j,W++}s.attributes=F,s.attributesNum=W,s.index=L}function x(){const S=s.newAttributes;for(let D=0,z=S.length;D<z;D++)S[D]=0}function _(S){p(S,0)}function p(S,D){const z=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;z[S]=1,L[S]===0&&(n.enableVertexAttribArray(S),L[S]=1),F[S]!==D&&(n.vertexAttribDivisor(S,D),F[S]=D)}function v(){const S=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==S[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function b(S,D,z,L,F,X,W){W===!0?n.vertexAttribIPointer(S,D,z,F,X):n.vertexAttribPointer(S,D,z,L,F,X)}function y(S,D,z,L){x();const F=L.attributes,X=z.getAttributes(),W=D.defaultAttributeValues;for(const V in X){const Z=X[V];if(Z.location>=0){let rt=F[V];if(rt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ut=rt.normalized,j=rt.itemSize,ft=t.get(rt);if(ft===void 0)continue;const lt=ft.buffer,wt=ft.type,ot=ft.bytesPerElement,K=wt===n.INT||wt===n.UNSIGNED_INT||rt.gpuType===Tl;if(rt.isInterleavedBufferAttribute){const Q=rt.data,xt=Q.stride,nt=rt.offset;if(Q.isInstancedInterleavedBuffer){for(let at=0;at<Z.locationSize;at++)p(Z.location+at,Q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<Z.locationSize;at++)_(Z.location+at);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let at=0;at<Z.locationSize;at++)b(Z.location+at,j/Z.locationSize,wt,ut,xt*ot,(nt+j/Z.locationSize*at)*ot,K)}else{if(rt.isInstancedBufferAttribute){for(let Q=0;Q<Z.locationSize;Q++)p(Z.location+Q,rt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Q=0;Q<Z.locationSize;Q++)_(Z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Q=0;Q<Z.locationSize;Q++)b(Z.location+Q,j/Z.locationSize,wt,ut,j*ot,j/Z.locationSize*Q*ot,K)}}else if(W!==void 0){const ut=W[V];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(Z.location,ut);break;case 3:n.vertexAttrib3fv(Z.location,ut);break;case 4:n.vertexAttrib4fv(Z.location,ut);break;default:n.vertexAttrib1fv(Z.location,ut)}}}}v()}function A(){R();for(const S in i){const D=i[S];for(const z in D){const L=D[z];for(const F in L)h(L[F].object),delete L[F];delete D[z]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const z in D){const L=D[z];for(const F in L)h(L[F].object),delete L[F];delete D[z]}delete i[S.id]}function C(S){for(const D in i){const z=i[D];if(z[S.id]===void 0)continue;const L=z[S.id];for(const F in L)h(L[F].object),delete L[F];delete z[S.id]}}function R(){M(),a=!0,s!==o&&(s=o,l(s.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:_,disableUnusedAttributes:v}}function N2(n,t,e){let i;function o(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function c(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function d(l,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=o,this.render=s,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function F2(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(C){return!(C!==Qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(C){const R=C===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==fi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!R)}function d(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=d(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:T}}function O2(n){const t=this;let e=null,i=0,o=!1,s=!1;const a=new Vi,c=new he,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||i!==0||o;return o=f,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,x=u.clipIntersection,_=u.clipShadows,p=n.get(u);if(!o||g===null||g.length===0||s&&!_)s?h(null):l();else{const v=s?0:i,b=v*4;let y=p.clippingState||null;d.value=y,y=h(g,f,b,m);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){d.value!==e&&(d.value=e,d.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,g){const x=u!==null?u.length:0;let _=null;if(x!==0){if(_=d.value,g!==!0||_===null){const p=m+x*4,v=f.matrixWorldInverse;c.getNormalMatrix(v),(_===null||_.length<p)&&(_=new Float32Array(p));for(let b=0,y=m;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(v,c),a.normal.toArray(_,y),_[y+3]=a.constant}d.value=_,d.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function z2(n){let t=new WeakMap;function e(a,c){return c===Dc?a.mapping=ns:c===Ic&&(a.mapping=is),a}function i(a){if(a&&a.isTexture){const c=a.mapping;if(c===Dc||c===Ic)if(t.has(a)){const d=t.get(a).texture;return e(d,a.mapping)}else{const d=a.image;if(d&&d.height>0){const l=new Kf(d.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",o),e(l.texture,a.mapping)}else return null}}return a}function o(a){const c=a.target;c.removeEventListener("dispose",o);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const $o=4,ed=[.125,.215,.35,.446,.526,.582],ho=20,Ya=new Ch,nd=new Yt;let Qa=null,tc=0,ec=0,nc=!1;const ao=(1+Math.sqrt(5))/2,Go=1/ao,id=[new U(-ao,Go,0),new U(ao,Go,0),new U(-Go,0,ao),new U(Go,0,ao),new U(0,ao,-Go),new U(0,ao,Go),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],B2=new U;class ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100,s={}){const{size:a=256,position:c=B2}=s;Qa=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,i,o,d,c),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,tc,ec),this._renderer.xr.enabled=nc,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),ec=this._renderer.getActiveMipmapLevel(),nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ks,format:Qn,colorSpace:os,depthBuffer:!1},o=od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k2(s)),this._blurMaterial=H2(s,t,e)}return o}_compileMaterial(t){const e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,i,o,s){const d=new An(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(nd),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null));const x=new us({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),_=new Y(new Je,x);let p=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(nd),p=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(d.up.set(0,l[b],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x+h[b],s.y,s.z)):y===1?(d.up.set(0,0,l[b]),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y+h[b],s.z)):(d.up.set(0,l[b],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y,s.z+h[b]));const A=this._cubeSize;Ir(o,y*A,b>2?A:0,A,A),u.setRenderTarget(o),p&&u.render(_,d),u.render(t,d)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===ns||t.mapping===is;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());const s=o?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=t;const d=this._cubeSize;Ir(e,0,0,3*d,2*d),i.setRenderTarget(e),i.render(a,Ya)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=id[(o-s-1)%id.length];this._blur(t,s-1,s,a,c)}e.autoClear=i}_blur(t,e,i,o,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,o,"latitudinal",s),this._halfBlur(a,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,a,c){const d=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Y(this._lodPlanes[o],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ho-1),x=s/g,_=isFinite(s)?1+Math.floor(h*x):ho;_>ho&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${ho}`);const p=[];let v=0;for(let C=0;C<ho;++C){const R=C/x,M=Math.exp(-R*R/2);p.push(M),C===0?v+=M:C<_&&(v+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=a==="latitudinal",c&&(f.poleAxis.value=c);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const y=this._sizeLods[o],A=3*y*(o>b-$o?o-b+$o:0),T=4*(this._cubeSize-y);Ir(e,A,T,3*y,2*y),d.setRenderTarget(e),d.render(u,Ya)}}function k2(n){const t=[],e=[],i=[];let o=n;const s=n-$o+1+ed.length;for(let a=0;a<s;a++){const c=Math.pow(2,o);e.push(c);let d=1/c;a>n-$o?d=ed[a-n+$o-1]:a===0&&(d=0),i.push(d);const l=1/(c-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,_=2,p=1,v=new Float32Array(x*g*m),b=new Float32Array(_*g*m),y=new Float32Array(p*g*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,R=T>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(M,x*g*T),b.set(f,_*g*T);const S=[T,T,T,T,T,T];y.set(S,p*g*T)}const A=new Ve;A.setAttribute("position",new On(v,x)),A.setAttribute("uv",new On(b,_)),A.setAttribute("faceIndex",new On(y,p)),t.push(A),o>$o&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function od(n,t,e){const i=new vo(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function H2(n,t,e){const i=new Float32Array(ho),o=new U(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:ho,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function sd(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function rd(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Zl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function V2(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){const d=c.mapping,l=d===Dc||d===Ic,h=d===ns||d===is;if(l||h){let u=t.get(c);const f=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return e===null&&(e=new ul(n)),u=l?e.fromEquirectangular(c,u):e.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{const m=c.image;return l&&m&&m.height>0||h&&m&&o(m)?(e===null&&(e=new ul(n)),u=l?e.fromEquirectangular(c):e.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",s),u.texture):null}}}return c}function o(c){let d=0;const l=6;for(let h=0;h<l;h++)c[h]!==void 0&&d++;return d===l}function s(c){const d=c.target;d.removeEventListener("dispose",s);const l=t.get(d);l!==void 0&&(t.delete(d),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function G2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Gs("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function W2(n,t,e,i){const o={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete o[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(u,f){return o[f.id]===!0||(f.addEventListener("dispose",a),o[f.id]=!0,e.memory.geometries++),f}function d(u){const f=u.attributes;for(const m in f)t.update(f[m],n.ARRAY_BUFFER)}function l(u){const f=[],m=u.index,g=u.attributes.position;let x=0;if(m!==null){const v=m.array;x=m.version;for(let b=0,y=v.length;b<y;b+=3){const A=v[b+0],T=v[b+1],C=v[b+2];f.push(A,T,T,C,C,A)}}else if(g!==void 0){const v=g.array;x=g.version;for(let b=0,y=v.length/3-1;b<y;b+=3){const A=b+0,T=b+1,C=b+2;f.push(A,T,T,C,C,A)}}else return;const _=new(oh(f)?ch:ah)(f,1);_.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,_)}function h(u){const f=s.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return s.get(u)}return{get:c,update:d,getWireframeAttribute:h}}function X2(n,t,e){let i;function o(f){i=f}let s,a;function c(f){s=f.type,a=f.bytesPerElement}function d(f,m){n.drawElements(i,m,s,f*a),e.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,f*a,g),e.update(m,i,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,g);let _=0;for(let p=0;p<g;p++)_+=m[p];e.update(_,i,1)}function u(f,m,g,x){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],x[p]);else{_.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=m[v]*x[v];e.update(p,i,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function q2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(s/3);break;case n.LINES:e.lines+=c*(s/2);break;case n.LINE_STRIP:e.lines+=c*(s-1);break;case n.LINE_LOOP:e.lines+=c*s;break;case n.POINTS:e.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function $2(n,t,e){const i=new WeakMap,o=new ze;function s(a,c,d){const l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(c);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(c),c.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,p=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),_===!0&&(y=3);let A=c.attributes.position.count*y,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*u),R=new sh(C,A,T,u);R.type=ri,R.needsUpdate=!0;const M=y*4;for(let D=0;D<u;D++){const z=p[D],L=v[D],F=b[D],X=A*T*4*D;for(let W=0;W<z.count;W++){const V=W*M;g===!0&&(o.fromBufferAttribute(z,W),C[X+V+0]=o.x,C[X+V+1]=o.y,C[X+V+2]=o.z,C[X+V+3]=0),x===!0&&(o.fromBufferAttribute(L,W),C[X+V+4]=o.x,C[X+V+5]=o.y,C[X+V+6]=o.z,C[X+V+7]=0),_===!0&&(o.fromBufferAttribute(F,W),C[X+V+8]=o.x,C[X+V+9]=o.y,C[X+V+10]=o.z,C[X+V+11]=F.itemSize===4?o.w:1)}}f={count:u,texture:R,size:new Rt(A,T)},i.set(c,f),c.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<l.length;_++)g+=l[_];const x=c.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",l)}d.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Z2(n,t,e,i){let o=new WeakMap;function s(d){const l=i.render.frame,h=d.geometry,u=t.get(d,h);if(o.get(u)!==l&&(t.update(u),o.set(u,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),o.get(d)!==l&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,l))),d.isSkinnedMesh){const f=d.skeleton;o.get(f)!==l&&(f.update(),o.set(f,l))}return u}function a(){o=new WeakMap}function c(d){const l=d.target;l.removeEventListener("dispose",c),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const Ph=new an,ad=new gh(1,1),Dh=new sh,Ih=new Uf,Lh=new uh,cd=[],ld=[],dd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function fs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=cd[o];if(s===void 0&&(s=new Float32Array(o),cd[o]=s),t!==0){i.toArray(s,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(s,c)}return s}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function la(n,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function j2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function J2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function Y2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function Q2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;ud.set(i),n.uniformMatrix2fv(this.addr,!1,ud),sn(e,i)}}function tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),sn(e,i)}}function eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;dd.set(i),n.uniformMatrix4fv(this.addr,!1,dd),sn(e,i)}}function ng(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function dg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(ad.compareFunction=ih,s=ad):s=Ph,e.setTexture2D(t||s,o)}function hg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||Ih,o)}function ug(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||Lh,o)}function fg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Dh,o)}function pg(n){switch(n){case 5126:return j2;case 35664:return K2;case 35665:return J2;case 35666:return Y2;case 35674:return Q2;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(n,t){n.uniform1fv(this.addr,t)}function gg(n,t){const e=fs(t,this.size,2);n.uniform2fv(this.addr,e)}function _g(n,t){const e=fs(t,this.size,3);n.uniform3fv(this.addr,e)}function xg(n,t){const e=fs(t,this.size,4);n.uniform4fv(this.addr,e)}function vg(n,t){const e=fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mg(n,t){const e=fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yg(n,t){const e=fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wg(n,t){n.uniform1iv(this.addr,t)}function Sg(n,t){n.uniform2iv(this.addr,t)}function bg(n,t){n.uniform3iv(this.addr,t)}function Eg(n,t){n.uniform4iv(this.addr,t)}function Tg(n,t){n.uniform1uiv(this.addr,t)}function Ag(n,t){n.uniform2uiv(this.addr,t)}function Cg(n,t){n.uniform3uiv(this.addr,t)}function Rg(n,t){n.uniform4uiv(this.addr,t)}function Pg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture2D(t[a]||Ph,s[a])}function Dg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture3D(t[a]||Ih,s[a])}function Ig(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTextureCube(t[a]||Lh,s[a])}function Lg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture2DArray(t[a]||Dh,s[a])}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return Mg;case 35676:return yg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}class Ng{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,a=o.length;s!==a;++s){const c=o[s];c.setValue(t,e[c.id],i)}}}const ic=/(\w+)(\])?(\[|\.)?/g;function fd(n,t){n.seq.push(t),n.map[t.id]=t}function zg(n,t,e){const i=n.name,o=i.length;for(ic.lastIndex=0;;){const s=ic.exec(i),a=ic.lastIndex;let c=s[1];const d=s[2]==="]",l=s[3];if(d&&(c=c|0),l===void 0||l==="["&&a+2===o){fd(e,l===void 0?new Ng(c,n,t):new Fg(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new Og(c),fd(e,u)),e=u}}}class Gr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),a=t.getUniformLocation(e,s.name);zg(s,a,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,a=e.length;s!==a;++s){const c=e[s],d=i[c.id];d.needsUpdate!==!1&&c.setValue(t,d.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const a=t[o];a.id in e&&i.push(a)}return i}}function pd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Bg=37297;let kg=0;function Hg(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=o;a<s;a++){const c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}const md=new he;function Vg(n){Ce._getMatrix(md,Ce.workingColorSpace,n);const t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Zr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Hg(n.getShaderSource(t),c)}else return s}function Gg(n,t){const e=Vg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(n,t){let e;switch(t){case qu:e="Linear";break;case $u:e="Reinhard";break;case Zu:e="Cineon";break;case ju:e="ACESFilmic";break;case Ju:e="AgX";break;case Yu:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new U;function Xg(){Ce.getLuminanceCoefficients(Lr);const n=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function $g(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),a=s.name;let c=1;s.type===n.FLOAT_MAT2&&(c=2),s.type===n.FLOAT_MAT3&&(c=3),s.type===n.FLOAT_MAT4&&(c=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function Rs(n){return n!==""}function _d(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(n){return n.replace(jg,Jg)}const Kg=new Map;function Jg(n,t){let e=ue[t];if(e===void 0){const i=Kg.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(Yg,Qg)}function Qg(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Md(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function i_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $d:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case Xu:t="ENVMAP_BLENDING_ADD";break}return t}function o_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s_(n,t,e,i){const o=n.getContext(),s=e.defines;let a=e.vertexShader,c=e.fragmentShader;const d=t_(e),l=e_(e),h=n_(e),u=i_(e),f=o_(e),m=qg(e),g=$g(s),x=o.createProgram();let _,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(_=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?ue.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=fl(a),a=_d(a,e),a=xd(a,e),c=fl(c),c=_d(c,e),c=xd(c,e),a=vd(a),c=vd(c),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===g0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===g0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=v+_+a,y=v+p+c,A=pd(o,o.VERTEX_SHADER,b),T=pd(o,o.FRAGMENT_SHADER,y);o.attachShader(x,A),o.attachShader(x,T),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function C(D){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(x)||"",L=o.getShaderInfoLog(A)||"",F=o.getShaderInfoLog(T)||"",X=z.trim(),W=L.trim(),V=F.trim();let Z=!0,rt=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,A,T);else{const ut=gd(o,A,"vertex"),j=gd(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ut+`
`+j)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||V==="")&&(rt=!1);rt&&(D.diagnostics={runnable:Z,programLog:X,vertexShader:{log:W,prefix:_},fragmentShader:{log:V,prefix:p}})}o.deleteShader(A),o.deleteShader(T),R=new Gr(o,x),M=Zg(o,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(x,Bg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c_(t),e.set(t,i)),i}}class c_{constructor(t){this.id=r_++,this.code=t,this.usedTimes=0}}function l_(n,t,e,i,o,s,a){const c=new Nl,d=new a_,l=new Set,h=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let m=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,S,D,z,L){const F=z.fog,X=L.geometry,W=M.isMeshStandardMaterial?z.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),Z=V&&V.mapping===ra?V.image.height:null,rt=g[M.type];M.precision!==null&&(m=o.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,j=ut!==void 0?ut.length:0;let ft=0;X.morphAttributes.position!==void 0&&(ft=1),X.morphAttributes.normal!==void 0&&(ft=2),X.morphAttributes.color!==void 0&&(ft=3);let lt,wt,ot,K;if(rt){const te=oi[rt];lt=te.vertexShader,wt=te.fragmentShader}else lt=M.vertexShader,wt=M.fragmentShader,d.update(M),ot=d.getVertexShaderID(M),K=d.getFragmentShaderID(M);const Q=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,at=L.isBatchedMesh===!0,Ct=!!M.map,Xt=!!M.matcap,N=!!V,B=!!M.aoMap,J=!!M.lightMap,st=!!M.bumpMap,O=!!M.normalMap,it=!!M.displacementMap,et=!!M.emissiveMap,dt=!!M.metalnessMap,Dt=!!M.roughnessMap,Ft=M.anisotropy>0,I=M.clearcoat>0,E=M.dispersion>0,q=M.iridescence>0,ct=M.sheen>0,bt=M.transmission>0,_t=Ft&&!!M.anisotropyMap,Vt=I&&!!M.clearcoatMap,Nt=I&&!!M.clearcoatNormalMap,qt=I&&!!M.clearcoatRoughnessMap,H=q&&!!M.iridescenceMap,G=q&&!!M.iridescenceThicknessMap,gt=ct&&!!M.sheenColorMap,Pt=ct&&!!M.sheenRoughnessMap,Tt=!!M.specularMap,It=!!M.specularColorMap,kt=!!M.specularIntensityMap,$=bt&&!!M.transmissionMap,Lt=bt&&!!M.thicknessMap,Ot=!!M.gradientMap,Gt=!!M.alphaMap,vt=M.alphaTest>0,mt=!!M.alphaHash,zt=!!M.extensions;let Wt=Pi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Wt=n.toneMapping);const $t={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:wt,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:at,batchingColor:at&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:os,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:Xt,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:Z,aoMap:B,lightMap:J,bumpMap:st,normalMap:O,displacementMap:f&&it,emissiveMap:et,normalMapObjectSpace:O&&M.normalMapType===nf,normalMapTangentSpace:O&&M.normalMapType===nh,metalnessMap:dt,roughnessMap:Dt,anisotropy:Ft,anisotropyMap:_t,clearcoat:I,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:qt,dispersion:E,iridescence:q,iridescenceMap:H,iridescenceThicknessMap:G,sheen:ct,sheenColorMap:gt,sheenRoughnessMap:Pt,specularMap:Tt,specularColorMap:It,specularIntensityMap:kt,transmission:bt,transmissionMap:$,thicknessMap:Lt,gradientMap:Ot,opaque:M.transparent===!1&&M.blending===ci&&M.alphaToCoverage===!1,alphaMap:Gt,alphaTest:vt,alphaHash:mt,combine:M.combine,mapUv:Ct&&x(M.map.channel),aoMapUv:B&&x(M.aoMap.channel),lightMapUv:J&&x(M.lightMap.channel),bumpMapUv:st&&x(M.bumpMap.channel),normalMapUv:O&&x(M.normalMap.channel),displacementMapUv:it&&x(M.displacementMap.channel),emissiveMapUv:et&&x(M.emissiveMap.channel),metalnessMapUv:dt&&x(M.metalnessMap.channel),roughnessMapUv:Dt&&x(M.roughnessMap.channel),anisotropyMapUv:_t&&x(M.anisotropyMap.channel),clearcoatMapUv:Vt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:G&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(M.sheenRoughnessMap.channel),specularMapUv:Tt&&x(M.specularMap.channel),specularColorMapUv:It&&x(M.specularColorMap.channel),specularIntensityMapUv:kt&&x(M.specularIntensityMap.channel),transmissionMapUv:$&&x(M.transmissionMap.channel),thicknessMapUv:Lt&&x(M.thicknessMap.channel),alphaMapUv:Gt&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(O||Ft),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(Ct||Gt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===Fe,decodeVideoTextureEmissive:et&&M.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(M.emissiveMap.colorSpace)===Fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===He,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(v(S,M),b(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),S.gradientMap&&c.enable(22),M.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reversedDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),M.push(c.mask)}function y(M){const S=g[M.type];let D;if(S){const z=oi[S];D=dh.clone(z.uniforms)}else D=M.uniforms;return D}function A(M,S){let D;for(let z=0,L=h.length;z<L;z++){const F=h[z];if(F.cacheKey===S){D=F,++D.usedTimes;break}}return D===void 0&&(D=new s_(n,S,M,s),h.push(D)),D}function T(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){d.remove(M)}function R(){d.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function d_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function o(a,c,d){n.get(a)[c]=d}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function h_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wd(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function a(u,f,m,g,x,_){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:_},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=_),t++,p}function c(u,f,m,g,x,_){const p=a(u,f,m,g,x,_);m.transmission>0?i.push(p):m.transparent===!0?o.push(p):e.push(p)}function d(u,f,m,g,x,_){const p=a(u,f,m,g,x,_);m.transmission>0?i.unshift(p):m.transparent===!0?o.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||h_),i.length>1&&i.sort(f||yd),o.length>1&&o.sort(f||yd)}function h(){for(let u=t,f=n.length;u<f;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:c,unshift:d,finish:h,sort:l}}function u_(){let n=new WeakMap;function t(i,o){const s=n.get(i);let a;return s===void 0?(a=new wd,n.set(i,[a])):o>=s.length?(a=new wd,s.push(a)):a=s[o],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function f_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function p_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let m_=0;function g_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function __(n){const t=new f_,e=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);const o=new U,s=new Ue,a=new Ue;function c(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,g=0,x=0,_=0,p=0,v=0,b=0,y=0,A=0,T=0,C=0;l.sort(g_);for(let M=0,S=l.length;M<S;M++){const D=l[M],z=D.color,L=D.intensity,F=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*L,u+=z.g*L,f+=z.b*L;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],L);C++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,v++}i.directional[m]=W,m++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(L),W.distance=F,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[x]=W;const V=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,V.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=V.matrix,D.castShadow){const Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=X,y++}x++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(L),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=W,_++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const V=D.shadow,Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(L),W.groundColor.copy(D.groundColor).multiplyScalar(L),i.hemi[p]=W,p++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==_||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=_,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=C,i.version=m_++)}function d(l,h){let u=0,f=0,m=0,g=0,x=0;const _=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const b=l[p];if(b.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(_),u++}else if(b.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(_),m++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),a.identity(),s.copy(b.matrixWorld),s.premultiply(_),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(_),x++}}}return{setup:c,setupView:d,state:i}}function Sd(n){const t=new __(n),e=[],i=[];function o(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:c,setupLightsView:d,pushLight:s,pushShadow:a}}function x_(n){let t=new WeakMap;function e(o,s=0){const a=t.get(o);let c;return a===void 0?(c=new Sd(n),t.set(o,[c])):s>=a.length?(c=new Sd(n),a.push(c)):c=a[s],c}function i(){t=new WeakMap}return{get:e,dispose:i}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y_(n,t,e){let i=new Ol;const o=new Rt,s=new Rt,a=new ze,c=new zp({depthPacking:ef}),d=new Bp,l={},h=e.maxTextureSize,u={[ui]:pn,[pn]:ui,[He]:He},f=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:v_,fragmentShader:M_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ve;g.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Y(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let p=this.type;this.render=function(T,C,R){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending($i),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=p!==Si&&this.type===Si,F=p===Si&&this.type!==Si;for(let X=0,W=T.length;X<W;X++){const V=T[X],Z=V.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;o.copy(Z.mapSize);const rt=Z.getFrameExtents();if(o.multiply(rt),s.copy(Z.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/rt.x),o.x=s.x*rt.x,Z.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/rt.y),o.y=s.y*rt.y,Z.mapSize.y=s.y)),Z.map===null||L===!0||F===!0){const j=this.type!==Si?{minFilter:Fn,magFilter:Fn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new vo(o.x,o.y,j),Z.map.texture.name=V.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();const ut=Z.getViewportCount();for(let j=0;j<ut;j++){const ft=Z.getViewport(j);a.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),z.viewport(a),Z.updateMatrices(V,j),i=Z.getFrustum(),y(C,R,Z.camera,V,this.type)}Z.isPointLightShadow!==!0&&this.type===Si&&v(Z,R),Z.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(M,S,D)};function v(T,C){const R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new vo(o.x,o.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,R,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,R,m,x,null)}function b(T,C,R,M){let S=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?d:c,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=S.uuid,L=C.uuid;let F=l[z];F===void 0&&(F={},l[z]=F);let X=F[L];X===void 0&&(X=S.clone(),F[L]=X,C.addEventListener("dispose",A)),S=X}if(S.visible=C.visible,S.wireframe=C.wireframe,M===Si?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=n.properties.get(S);z.light=R}return S}function y(T,C,R,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Si)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const L=t.update(T),F=T.material;if(Array.isArray(F)){const X=L.groups;for(let W=0,V=X.length;W<V;W++){const Z=X[W],rt=F[Z.materialIndex];if(rt&&rt.visible){const ut=b(T,rt,M,S);T.onBeforeShadow(n,T,C,R,L,ut,Z),n.renderBufferDirect(R,null,L,ut,T,Z),T.onAfterShadow(n,T,C,R,L,ut,Z)}}}else if(F.visible){const X=b(T,F,M,S);T.onBeforeShadow(n,T,C,R,L,X,null),n.renderBufferDirect(R,null,L,X,T,null),T.onAfterShadow(n,T,C,R,L,X,null)}}const z=T.children;for(let L=0,F=z.length;L<F;L++)y(z[L],C,R,M,S)}function A(T){T.target.removeEventListener("dispose",A);for(const R in l){const M=l[R],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const w_={[bc]:Ec,[Tc]:Rc,[Ac]:Pc,[es]:Cc,[Ec]:bc,[Rc]:Tc,[Pc]:Ac,[Cc]:es};function S_(n,t){function e(){let $=!1;const Lt=new ze;let Ot=null;const Gt=new ze(0,0,0,0);return{setMask:function(vt){Ot!==vt&&!$&&(n.colorMask(vt,vt,vt,vt),Ot=vt)},setLocked:function(vt){$=vt},setClear:function(vt,mt,zt,Wt,$t){$t===!0&&(vt*=Wt,mt*=Wt,zt*=Wt),Lt.set(vt,mt,zt,Wt),Gt.equals(Lt)===!1&&(n.clearColor(vt,mt,zt,Wt),Gt.copy(Lt))},reset:function(){$=!1,Ot=null,Gt.set(-1,0,0,0)}}}function i(){let $=!1,Lt=!1,Ot=null,Gt=null,vt=null;return{setReversed:function(mt){if(Lt!==mt){const zt=t.get("EXT_clip_control");mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Lt=mt;const Wt=vt;vt=null,this.setClear(Wt)}},getReversed:function(){return Lt},setTest:function(mt){mt?Q(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(mt){Ot!==mt&&!$&&(n.depthMask(mt),Ot=mt)},setFunc:function(mt){if(Lt&&(mt=w_[mt]),Gt!==mt){switch(mt){case bc:n.depthFunc(n.NEVER);break;case Ec:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case Ac:n.depthFunc(n.EQUAL);break;case Cc:n.depthFunc(n.GEQUAL);break;case Rc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=mt}},setLocked:function(mt){$=mt},setClear:function(mt){vt!==mt&&(Lt&&(mt=1-mt),n.clearDepth(mt),vt=mt)},reset:function(){$=!1,Ot=null,Gt=null,vt=null,Lt=!1}}}function o(){let $=!1,Lt=null,Ot=null,Gt=null,vt=null,mt=null,zt=null,Wt=null,$t=null;return{setTest:function(te){$||(te?Q(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(te){Lt!==te&&!$&&(n.stencilMask(te),Lt=te)},setFunc:function(te,me,_e){(Ot!==te||Gt!==me||vt!==_e)&&(n.stencilFunc(te,me,_e),Ot=te,Gt=me,vt=_e)},setOp:function(te,me,_e){(mt!==te||zt!==me||Wt!==_e)&&(n.stencilOp(te,me,_e),mt=te,zt=me,Wt=_e)},setLocked:function(te){$=te},setClear:function(te){$t!==te&&(n.clearStencil(te),$t=te)},reset:function(){$=!1,Lt=null,Ot=null,Gt=null,vt=null,mt=null,zt=null,Wt=null,$t=null}}}const s=new e,a=new i,c=new o,d=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,m=[],g=null,x=!1,_=null,p=null,v=null,b=null,y=null,A=null,T=null,C=new Yt(0,0,0),R=0,M=!1,S=null,D=null,z=null,L=null,F=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=V>=1):Z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=V>=2);let rt=null,ut={};const j=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),lt=new ze().fromArray(j),wt=new ze().fromArray(ft);function ot($,Lt,Ot,Gt){const vt=new Uint8Array(4),mt=n.createTexture();n.bindTexture($,mt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Ot;zt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(Lt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return mt}const K={};K[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Q(n.DEPTH_TEST),a.setFunc(es),st(!1),O(h0),Q(n.CULL_FACE),B($i);function Q($){h[$]!==!0&&(n.enable($),h[$]=!0)}function xt($){h[$]!==!1&&(n.disable($),h[$]=!1)}function nt($,Lt){return u[$]!==Lt?(n.bindFramebuffer($,Lt),u[$]=Lt,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Lt),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function at($,Lt){let Ot=m,Gt=!1;if($){Ot=f.get(Lt),Ot===void 0&&(Ot=[],f.set(Lt,Ot));const vt=$.textures;if(Ot.length!==vt.length||Ot[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,zt=vt.length;mt<zt;mt++)Ot[mt]=n.COLOR_ATTACHMENT0+mt;Ot.length=vt.length,Gt=!0}}else Ot[0]!==n.BACK&&(Ot[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Ot)}function Ct($){return g!==$?(n.useProgram($),g=$,!0):!1}const Xt={[lo]:n.FUNC_ADD,[Au]:n.FUNC_SUBTRACT,[Cu]:n.FUNC_REVERSE_SUBTRACT};Xt[Ru]=n.MIN,Xt[Pu]=n.MAX;const N={[Du]:n.ZERO,[Iu]:n.ONE,[Lu]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Ou]:n.DST_COLOR,[Nu]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[zu]:n.ONE_MINUS_DST_COLOR,[Fu]:n.ONE_MINUS_DST_ALPHA,[ku]:n.CONSTANT_COLOR,[Hu]:n.ONE_MINUS_CONSTANT_COLOR,[Vu]:n.CONSTANT_ALPHA,[Gu]:n.ONE_MINUS_CONSTANT_ALPHA};function B($,Lt,Ot,Gt,vt,mt,zt,Wt,$t,te){if($===$i){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),$!==Tu){if($!==_||te!==M){if((p!==lo||y!==lo)&&(n.blendEquation(n.FUNC_ADD),p=lo,y=lo),te)switch($){case ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFunc(n.ONE,n.ONE);break;case u0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case f0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case u0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,b=null,A=null,T=null,C.set(0,0,0),R=0,_=$,M=te}return}vt=vt||Lt,mt=mt||Ot,zt=zt||Gt,(Lt!==p||vt!==y)&&(n.blendEquationSeparate(Xt[Lt],Xt[vt]),p=Lt,y=vt),(Ot!==v||Gt!==b||mt!==A||zt!==T)&&(n.blendFuncSeparate(N[Ot],N[Gt],N[mt],N[zt]),v=Ot,b=Gt,A=mt,T=zt),(Wt.equals(C)===!1||$t!==R)&&(n.blendColor(Wt.r,Wt.g,Wt.b,$t),C.copy(Wt),R=$t),_=$,M=!1}function J($,Lt){$.side===He?xt(n.CULL_FACE):Q(n.CULL_FACE);let Ot=$.side===pn;Lt&&(Ot=!Ot),st(Ot),$.blending===ci&&$.transparent===!1?B($i):B($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const Gt=$.stencilWrite;c.setTest(Gt),Gt&&(c.setMask($.stencilWriteMask),c.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),c.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),et($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st($){S!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),S=$)}function O($){$!==Su?(Q(n.CULL_FACE),$!==D&&($===h0?n.cullFace(n.BACK):$===bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),D=$}function it($){$!==z&&(W&&n.lineWidth($),z=$)}function et($,Lt,Ot){$?(Q(n.POLYGON_OFFSET_FILL),(L!==Lt||F!==Ot)&&(n.polygonOffset(Lt,Ot),L=Lt,F=Ot)):xt(n.POLYGON_OFFSET_FILL)}function dt($){$?Q(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Dt($){$===void 0&&($=n.TEXTURE0+X-1),rt!==$&&(n.activeTexture($),rt=$)}function Ft($,Lt,Ot){Ot===void 0&&(rt===null?Ot=n.TEXTURE0+X-1:Ot=rt);let Gt=ut[Ot];Gt===void 0&&(Gt={type:void 0,texture:void 0},ut[Ot]=Gt),(Gt.type!==$||Gt.texture!==Lt)&&(rt!==Ot&&(n.activeTexture(Ot),rt=Ot),n.bindTexture($,Lt||K[$]),Gt.type=$,Gt.texture=Lt)}function I(){const $=ut[rt];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function q(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt($){lt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),lt.copy($))}function Pt($){wt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),wt.copy($))}function Tt($,Lt){let Ot=l.get(Lt);Ot===void 0&&(Ot=new WeakMap,l.set(Lt,Ot));let Gt=Ot.get($);Gt===void 0&&(Gt=n.getUniformBlockIndex(Lt,$.name),Ot.set($,Gt))}function It($,Lt){const Gt=l.get(Lt).get($);d.get(Lt)!==Gt&&(n.uniformBlockBinding(Lt,Gt,$.__bindingPointIndex),d.set(Lt,Gt))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ut={},u={},f=new WeakMap,m=[],g=null,x=!1,_=null,p=null,v=null,b=null,y=null,A=null,T=null,C=new Yt(0,0,0),R=0,M=!1,S=null,D=null,z=null,L=null,F=null,lt.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),c.reset()}return{buffers:{color:s,depth:a,stencil:c},enable:Q,disable:xt,bindFramebuffer:nt,drawBuffers:at,useProgram:Ct,setBlending:B,setMaterial:J,setFlipSided:st,setCullFace:O,setLineWidth:it,setPolygonOffset:et,setScissorTest:dt,activeTexture:Dt,bindTexture:Ft,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:H,texImage3D:G,updateUBOMapping:Tt,uniformBlockBinding:It,texStorage2D:Nt,texStorage3D:qt,texSubImage2D:ct,texSubImage3D:bt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Vt,scissor:gt,viewport:Pt,reset:kt}}function b_(n,t,e,i,o,s,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Vs("canvas")}function x(I,E,q){let ct=1;const bt=Ft(I);if((bt.width>q||bt.height>q)&&(ct=q/Math.max(bt.width,bt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const _t=Math.floor(ct*bt.width),Vt=Math.floor(ct*bt.height);u===void 0&&(u=g(_t,Vt));const Nt=E?g(_t,Vt):u;return Nt.width=_t,Nt.height=Vt,Nt.getContext("2d").drawImage(I,0,0,_t,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+_t+"x"+Vt+")."),Nt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),I;return I}function _(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,E,q,ct,bt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t=E;if(E===n.RED&&(q===n.FLOAT&&(_t=n.R32F),q===n.HALF_FLOAT&&(_t=n.R16F),q===n.UNSIGNED_BYTE&&(_t=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.R8UI),q===n.UNSIGNED_SHORT&&(_t=n.R16UI),q===n.UNSIGNED_INT&&(_t=n.R32UI),q===n.BYTE&&(_t=n.R8I),q===n.SHORT&&(_t=n.R16I),q===n.INT&&(_t=n.R32I)),E===n.RG&&(q===n.FLOAT&&(_t=n.RG32F),q===n.HALF_FLOAT&&(_t=n.RG16F),q===n.UNSIGNED_BYTE&&(_t=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RG8UI),q===n.UNSIGNED_SHORT&&(_t=n.RG16UI),q===n.UNSIGNED_INT&&(_t=n.RG32UI),q===n.BYTE&&(_t=n.RG8I),q===n.SHORT&&(_t=n.RG16I),q===n.INT&&(_t=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),q===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),q===n.UNSIGNED_INT&&(_t=n.RGB32UI),q===n.BYTE&&(_t=n.RGB8I),q===n.SHORT&&(_t=n.RGB16I),q===n.INT&&(_t=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),q===n.UNSIGNED_INT&&(_t=n.RGBA32UI),q===n.BYTE&&(_t=n.RGBA8I),q===n.SHORT&&(_t=n.RGBA16I),q===n.INT&&(_t=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),E===n.RGBA){const Vt=bt?Zr:Ce.getTransfer(ct);q===n.FLOAT&&(_t=n.RGBA32F),q===n.HALF_FLOAT&&(_t=n.RGBA16F),q===n.UNSIGNED_BYTE&&(_t=Vt===Fe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function y(I,E){let q;return I?E===null||E===xo||E===Bs?q=n.DEPTH24_STENCIL8:E===ri?q=n.DEPTH32F_STENCIL8:E===zs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xo||E===Bs?q=n.DEPTH_COMPONENT24:E===ri?q=n.DEPTH_COMPONENT32F:E===zs&&(q=n.DEPTH_COMPONENT16),q}function A(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fn&&I.minFilter!==si?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){const E=I.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function C(I){const E=I.target;E.removeEventListener("dispose",C),S(E)}function R(I){const E=i.get(I);if(E.__webglInit===void 0)return;const q=I.source,ct=f.get(q);if(ct){const bt=ct[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&M(I),Object.keys(ct).length===0&&f.delete(q)}i.remove(I)}function M(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const q=I.source,ct=f.get(q);delete ct[E.__cacheKey],a.memory.textures--}function S(I){const E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let bt=0;bt<E.__webglFramebuffer[ct].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=I.textures;for(let ct=0,bt=q.length;ct<bt;ct++){const _t=i.get(q[ct]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(q[ct])}i.remove(I)}let D=0;function z(){D=0}function L(){const I=D;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),D+=1,I}function F(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function X(I,E){const q=i.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,I,E);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function W(I,E){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function V(I,E){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function Z(I,E){const q=i.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const rt={[Mn]:n.REPEAT,[uo]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},ut={[Fn]:n.NEAREST,[Qu]:n.NEAREST_MIPMAP_NEAREST,[nr]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[fo]:n.LINEAR_MIPMAP_LINEAR},j={[of]:n.NEVER,[df]:n.ALWAYS,[sf]:n.LESS,[ih]:n.LEQUAL,[rf]:n.EQUAL,[lf]:n.GEQUAL,[af]:n.GREATER,[cf]:n.NOTEQUAL};function ft(I,E){if(E.type===ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===si||E.magFilter===ya||E.magFilter===nr||E.magFilter===fo||E.minFilter===si||E.minFilter===ya||E.minFilter===nr||E.minFilter===fo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,rt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ut[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,j[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fn||E.minFilter!==nr&&E.minFilter!==fo||E.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function lt(I,E){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));const ct=E.source;let bt=f.get(ct);bt===void 0&&(bt={},f.set(ct,bt));const _t=F(E);if(_t!==I.__cacheKey){bt[_t]===void 0&&(bt[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),bt[_t].usedTimes++;const Vt=bt[I.__cacheKey];Vt!==void 0&&(bt[I.__cacheKey].usedTimes--,Vt.usedTimes===0&&M(E)),I.__cacheKey=_t,I.__webglTexture=bt[_t].texture}return q}function wt(I,E,q){return Math.floor(Math.floor(I/q)/E)}function ot(I,E,q,ct){const _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,ct,E.data);else{_t.sort((G,gt)=>G.start-gt.start);let Vt=0;for(let G=1;G<_t.length;G++){const gt=_t[Vt],Pt=_t[G],Tt=gt.start+gt.count,It=wt(Pt.start,E.width,4),kt=wt(gt.start,E.width,4);Pt.start<=Tt+1&&It===kt&&wt(Pt.start+Pt.count-1,E.width,4)===It?gt.count=Math.max(gt.count,Pt.start+Pt.count-gt.start):(++Vt,_t[Vt]=Pt)}_t.length=Vt+1;const Nt=n.getParameter(n.UNPACK_ROW_LENGTH),qt=n.getParameter(n.UNPACK_SKIP_PIXELS),H=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let G=0,gt=_t.length;G<gt;G++){const Pt=_t[G],Tt=Math.floor(Pt.start/4),It=Math.ceil(Pt.count/4),kt=Tt%E.width,$=Math.floor(Tt/E.width),Lt=It,Ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,kt,$,Lt,Ot,q,ct,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H)}}function K(I,E,q){let ct=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=n.TEXTURE_3D);const bt=lt(I,E),_t=E.source;e.bindTexture(ct,I.__webglTexture,n.TEXTURE0+q);const Vt=i.get(_t);if(_t.version!==Vt.__version||bt===!0){e.activeTexture(n.TEXTURE0+q);const Nt=Ce.getPrimaries(Ce.workingColorSpace),qt=E.colorSpace===Ai?null:Ce.getPrimaries(E.colorSpace),H=E.colorSpace===Ai||Nt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let G=x(E.image,!1,o.maxTextureSize);G=Dt(E,G);const gt=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type);let Tt=b(E.internalFormat,gt,Pt,E.colorSpace,E.isVideoTexture);ft(ct,E);let It;const kt=E.mipmaps,$=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||bt===!0,Ot=_t.dataReady,Gt=A(E,G);if(E.isDepthTexture)Tt=y(E.format===Hs,E.type),Lt&&($?e.texStorage2D(n.TEXTURE_2D,1,Tt,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,Tt,G.width,G.height,0,gt,Pt,null));else if(E.isDataTexture)if(kt.length>0){$&&Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,Tt,kt[0].width,kt[0].height);for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,Pt,It.data):e.texImage2D(n.TEXTURE_2D,vt,Tt,It.width,It.height,0,gt,Pt,It.data);E.generateMipmaps=!1}else $?(Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,Tt,G.width,G.height),Ot&&ot(E,G,gt,Pt)):e.texImage2D(n.TEXTURE_2D,0,Tt,G.width,G.height,0,gt,Pt,G.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Tt,kt[0].width,kt[0].height,G.depth);for(let vt=0,mt=kt.length;vt<mt;vt++)if(It=kt[vt],E.format!==Qn)if(gt!==null)if($){if(Ot)if(E.layerUpdates.size>0){const zt=td(It.width,It.height,E.format,E.type);for(const Wt of E.layerUpdates){const $t=It.data.subarray(Wt*zt/It.data.BYTES_PER_ELEMENT,(Wt+1)*zt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Wt,It.width,It.height,1,gt,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,G.depth,gt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Tt,It.width,It.height,G.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,G.depth,gt,Pt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Tt,It.width,It.height,G.depth,0,gt,Pt,It.data)}else{$&&Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,Tt,kt[0].width,kt[0].height);for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],E.format!==Qn?gt!==null?$?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Tt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,Pt,It.data):e.texImage2D(n.TEXTURE_2D,vt,Tt,It.width,It.height,0,gt,Pt,It.data)}else if(E.isDataArrayTexture)if($){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Tt,G.width,G.height,G.depth),Ot)if(E.layerUpdates.size>0){const vt=td(G.width,G.height,E.format,E.type);for(const mt of E.layerUpdates){const zt=G.data.subarray(mt*vt/G.data.BYTES_PER_ELEMENT,(mt+1)*vt/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,G.width,G.height,1,gt,Pt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,gt,Pt,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,G.width,G.height,G.depth,0,gt,Pt,G.data);else if(E.isData3DTexture)$?(Lt&&e.texStorage3D(n.TEXTURE_3D,Gt,Tt,G.width,G.height,G.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,gt,Pt,G.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,G.width,G.height,G.depth,0,gt,Pt,G.data);else if(E.isFramebufferTexture){if(Lt)if($)e.texStorage2D(n.TEXTURE_2D,Gt,Tt,G.width,G.height);else{let vt=G.width,mt=G.height;for(let zt=0;zt<Gt;zt++)e.texImage2D(n.TEXTURE_2D,zt,Tt,vt,mt,0,gt,Pt,null),vt>>=1,mt>>=1}}else if(kt.length>0){if($&&Lt){const vt=Ft(kt[0]);e.texStorage2D(n.TEXTURE_2D,Gt,Tt,vt.width,vt.height)}for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,gt,Pt,It):e.texImage2D(n.TEXTURE_2D,vt,Tt,gt,Pt,It);E.generateMipmaps=!1}else if($){if(Lt){const vt=Ft(G);e.texStorage2D(n.TEXTURE_2D,Gt,Tt,vt.width,vt.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,G)}else e.texImage2D(n.TEXTURE_2D,0,Tt,gt,Pt,G);_(E)&&p(ct),Vt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,q){if(E.image.length!==6)return;const ct=lt(I,E),bt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);const _t=i.get(bt);if(bt.version!==_t.__version||ct===!0){e.activeTexture(n.TEXTURE0+q);const Vt=Ce.getPrimaries(Ce.workingColorSpace),Nt=E.colorSpace===Ai?null:Ce.getPrimaries(E.colorSpace),qt=E.colorSpace===Ai||Vt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const H=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let mt=0;mt<6;mt++)!H&&!G?gt[mt]=x(E.image[mt],!0,o.maxCubemapSize):gt[mt]=G?E.image[mt].image:E.image[mt],gt[mt]=Dt(E,gt[mt]);const Pt=gt[0],Tt=s.convert(E.format,E.colorSpace),It=s.convert(E.type),kt=b(E.internalFormat,Tt,It,E.colorSpace),$=E.isVideoTexture!==!0,Lt=_t.__version===void 0||ct===!0,Ot=bt.dataReady;let Gt=A(E,Pt);ft(n.TEXTURE_CUBE_MAP,E);let vt;if(H){$&&Lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,kt,Pt.width,Pt.height);for(let mt=0;mt<6;mt++){vt=gt[mt].mipmaps;for(let zt=0;zt<vt.length;zt++){const Wt=vt[zt];E.format!==Qn?Tt!==null?$?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Wt.width,Wt.height,Tt,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,kt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Wt.width,Wt.height,Tt,It,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,kt,Wt.width,Wt.height,0,Tt,It,Wt.data)}}}else{if(vt=E.mipmaps,$&&Lt){vt.length>0&&Gt++;const mt=Ft(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,kt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(G){$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,gt[mt].width,gt[mt].height,Tt,It,gt[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,kt,gt[mt].width,gt[mt].height,0,Tt,It,gt[mt].data);for(let zt=0;zt<vt.length;zt++){const $t=vt[zt].image[mt].image;$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,$t.width,$t.height,Tt,It,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,kt,$t.width,$t.height,0,Tt,It,$t.data)}}else{$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Tt,It,gt[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,kt,Tt,It,gt[mt]);for(let zt=0;zt<vt.length;zt++){const Wt=vt[zt];$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,Tt,It,Wt.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,kt,Tt,It,Wt.image[mt])}}}_(E)&&p(n.TEXTURE_CUBE_MAP),_t.__version=bt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,q,ct,bt,_t){const Vt=s.convert(q.format,q.colorSpace),Nt=s.convert(q.type),qt=b(q.internalFormat,Vt,Nt,q.colorSpace),H=i.get(E),G=i.get(q);if(G.__renderTarget=E,!H.__hasExternalTextures){const gt=Math.max(1,E.width>>_t),Pt=Math.max(1,E.height>>_t);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,_t,qt,gt,Pt,E.depth,0,Vt,Nt,null):e.texImage2D(bt,_t,qt,gt,Pt,0,Vt,Nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,bt,G.__webglTexture,0,it(E)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,bt,G.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const ct=E.depthTexture,bt=ct&&ct.isDepthTexture?ct.type:null,_t=y(E.stencilBuffer,bt),Vt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=it(E);et(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,_t,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,_t,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_t,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Vt,n.RENDERBUFFER,I)}else{const ct=E.textures;for(let bt=0;bt<ct.length;bt++){const _t=ct[bt],Vt=s.convert(_t.format,_t.colorSpace),Nt=s.convert(_t.type),qt=b(_t.internalFormat,Vt,Nt,_t.colorSpace),H=it(E);q&&et(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,qt,E.width,E.height):et(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,qt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,qt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=i.get(E.depthTexture);ct.__renderTarget=E,(!ct.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const bt=ct.__webglTexture,_t=it(E);if(E.depthTexture.format===ks)et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(E.depthTexture.format===Hs)et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Ct(I){const E=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ct=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){const bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",bt)};ct.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=ct}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ct=I.texture.mipmaps;ct&&ct.length>0?at(E.__webglFramebuffer[0],I):at(E.__webglFramebuffer,I)}else if(q){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=n.createRenderbuffer(),nt(E.__webglDepthbuffer[ct],I,!1);else{const bt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,_t)}}else{const ct=I.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),nt(E.__webglDepthbuffer,I,!1);else{const bt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,_t)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(I,E,q){const ct=i.get(I);E!==void 0&&xt(ct.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ct(I)}function N(I){const E=I.texture,q=i.get(I),ct=i.get(E);I.addEventListener("dispose",C);const bt=I.textures,_t=I.isWebGLCubeRenderTarget===!0,Vt=bt.length>1;if(Vt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=E.version,a.memory.textures++),_t){q.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Nt]=[];for(let qt=0;qt<E.mipmaps.length;qt++)q.__webglFramebuffer[Nt][qt]=n.createFramebuffer()}else q.__webglFramebuffer[Nt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)q.__webglFramebuffer[Nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Vt)for(let Nt=0,qt=bt.length;Nt<qt;Nt++){const H=i.get(bt[Nt]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&et(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Nt=0;Nt<bt.length;Nt++){const qt=bt[Nt];q.__webglColorRenderbuffer[Nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Nt]);const H=s.convert(qt.format,qt.colorSpace),G=s.convert(qt.type),gt=b(qt.internalFormat,H,G,qt.colorSpace,I.isXRRenderTarget===!0),Pt=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,gt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),ft(n.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)xt(q.__webglFramebuffer[Nt][qt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,qt);else xt(q.__webglFramebuffer[Nt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);_(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Nt=0,qt=bt.length;Nt<qt;Nt++){const H=bt[Nt],G=i.get(H);let gt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,G.__webglTexture),ft(gt,H),xt(q.__webglFramebuffer,I,H,n.COLOR_ATTACHMENT0+Nt,gt,0),_(H)&&p(gt)}e.unbindTexture()}else{let Nt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Nt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,ct.__webglTexture),ft(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)xt(q.__webglFramebuffer[qt],I,E,n.COLOR_ATTACHMENT0,Nt,qt);else xt(q.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Nt,0);_(E)&&p(Nt),e.unbindTexture()}I.depthBuffer&&Ct(I)}function B(I){const E=I.textures;for(let q=0,ct=E.length;q<ct;q++){const bt=E[q];if(_(bt)){const _t=v(I),Vt=i.get(bt).__webglTexture;e.bindTexture(_t,Vt),p(_t),e.unbindTexture()}}}const J=[],st=[];function O(I){if(I.samples>0){if(et(I)===!1){const E=I.textures,q=I.width,ct=I.height;let bt=n.COLOR_BUFFER_BIT;const _t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=i.get(I),Nt=E.length>1;if(Nt)for(let H=0;H<E.length;H++)e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const qt=I.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let H=0;H<E.length;H++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[H]);const G=i.get(E[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,q,ct,0,0,q,ct,bt,n.NEAREST),d===!0&&(J.length=0,st.length=0,J.push(n.COLOR_ATTACHMENT0+H),I.depthBuffer&&I.resolveDepthBuffer===!1&&(J.push(_t),st.push(_t),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Nt)for(let H=0;H<E.length;H++){e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[H]);const G=i.get(E[H]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,G,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&d){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function it(I){return Math.min(o.maxSamples,I.samples)}function et(I){const E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(I){const E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Dt(I,E){const q=I.colorSpace,ct=I.format,bt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==os&&q!==Ai&&(Ce.getTransfer(q)===Fe?(ct!==Qn||bt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=Z,this.rebindTextures=Xt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=et}function E_(n,t){function e(i,o=Ai){let s;const a=Ce.getTransfer(o);if(i===fi)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return n.BYTE;if(i===Kd)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===xo)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Ks)return n.HALF_FLOAT;if(i===Qd)return n.ALPHA;if(i===th)return n.RGB;if(i===Qn)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===eh)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===Br||i===kr||i===Hr||i===Vr)if(a===Fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===Nc||i===Fc||i===Oc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Bc||i===kc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zc||i===Bc)return a===Fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===$c||i===Zc||i===jc||i===Kc||i===Jc||i===Yc||i===Qc||i===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===nl||i===il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===el)return a===Fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===sl||i===rl||i===al)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ol)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new _h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Li({vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends wo{constructor(t,e){super();const i=this;let o=null,s=1,a=null,c="local-floor",d=1,l=null,h=null,u=null,f=null,m=null,g=null;const x=typeof XRWebGLBinding<"u",_=new C_,p={},v=e.getContextAttributes();let b=null,y=null;const A=[],T=[],C=new Rt;let R=null;const M=new An;M.viewport=new ze;const S=new An;S.viewport=new ze;const D=[M,S],z=new Zp;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=A[K];return Q===void 0&&(Q=new Va,A[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=A[K];return Q===void 0&&(Q=new Va,A[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=A[K];return Q===void 0&&(Q=new Va,A[K]=Q),Q.getHandSpace()};function X(K){const Q=T.indexOf(K.inputSource);if(Q===-1)return;const xt=A[Q];xt!==void 0&&(xt.update(K.inputSource,K.frame,l||a),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){o.removeEventListener("select",X),o.removeEventListener("selectstart",X),o.removeEventListener("selectend",X),o.removeEventListener("squeeze",X),o.removeEventListener("squeezestart",X),o.removeEventListener("squeezeend",X),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",V);for(let K=0;K<A.length;K++){const Q=T[K];Q!==null&&(T[K]=null,A[K].disconnect(Q))}L=null,F=null,_.reset();for(const K in p)delete p[K];t.setRenderTarget(b),m=null,f=null,u=null,o=null,y=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){c=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(o,e)),u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(b=t.getRenderTarget(),o.addEventListener("select",X),o.addEventListener("selectstart",X),o.addEventListener("selectend",X),o.addEventListener("squeeze",X),o.addEventListener("squeezestart",X),o.addEventListener("squeezeend",X),o.addEventListener("end",W),o.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,nt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Hs:ks,nt=v.stencil?Bs:xo);const Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ct),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new vo(f.textureWidth,f.textureHeight,{format:Qn,type:fi,depthTexture:new gh(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(o,e,xt),o.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new vo(m.framebufferWidth,m.framebufferHeight,{format:Qn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(d),l=null,a=await o.requestReferenceSpace(c),ot.setContext(o),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(K){for(let Q=0;Q<K.removed.length;Q++){const xt=K.removed[Q],nt=T.indexOf(xt);nt>=0&&(T[nt]=null,A[nt].disconnect(xt))}for(let Q=0;Q<K.added.length;Q++){const xt=K.added[Q];let nt=T.indexOf(xt);if(nt===-1){for(let Ct=0;Ct<A.length;Ct++)if(Ct>=T.length){T.push(xt),nt=Ct;break}else if(T[Ct]===null){T[Ct]=xt,nt=Ct;break}if(nt===-1)break}const at=A[nt];at&&at.connect(xt)}}const Z=new U,rt=new U;function ut(K,Q,xt){Z.setFromMatrixPosition(Q.matrixWorld),rt.setFromMatrixPosition(xt.matrixWorld);const nt=Z.distanceTo(rt),at=Q.projectionMatrix.elements,Ct=xt.projectionMatrix.elements,Xt=at[14]/(at[10]-1),N=at[14]/(at[10]+1),B=(at[9]+1)/at[5],J=(at[9]-1)/at[5],st=(at[8]-1)/at[0],O=(Ct[8]+1)/Ct[0],it=Xt*st,et=Xt*O,dt=nt/(-st+O),Dt=dt*-st;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),at[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ft=Xt+dt,I=N+dt,E=it-Dt,q=et+(nt-Dt),ct=B*N/I*Ft,bt=J*N/I*Ft;K.projectionMatrix.makePerspective(E,q,ct,bt,Ft,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function j(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let Q=K.near,xt=K.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),z.near=S.near=M.near=Q,z.far=S.far=M.far=xt,(L!==z.near||F!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,F=z.far),z.layers.mask=K.layers.mask|6,M.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;const nt=K.parent,at=z.cameras;j(z,nt);for(let Ct=0;Ct<at.length;Ct++)j(at[Ct],nt);at.length===2?ut(z,M,S):z.projectionMatrix.copy(M.projectionMatrix),ft(K,z,nt)};function ft(K,Q,xt){xt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ss*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return d},this.setFoveation=function(K){d=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(K){return p[K]};let lt=null;function wt(K,Q){if(h=Q.getViewerPose(l||a),g=Q,h!==null){const xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let nt=!1;xt.length!==z.cameras.length&&(z.cameras.length=0,nt=!0);for(let N=0;N<xt.length;N++){const B=xt[N];let J=null;if(m!==null)J=m.getViewport(B);else{const O=u.getViewSubImage(f,B);J=O.viewport,N===0&&(t.setRenderTargetTextures(y,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(y))}let st=D[N];st===void 0&&(st=new An,st.layers.enable(N),st.viewport=new ze,D[N]=st),st.matrix.fromArray(B.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(B.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(J.x,J.y,J.width,J.height),N===0&&(z.matrix.copy(st.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),nt===!0&&z.cameras.push(st)}const at=o.enabledFeatures;if(at&&at.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const N=u.getDepthInformation(xt[0]);N&&N.isValid&&N.texture&&_.init(N,o.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<xt.length;N++){const B=xt[N].camera;if(B){let J=p[B];J||(J=new _h,p[B]=J);const st=u.getCameraImage(B);J.sourceTexture=st}}}}for(let xt=0;xt<A.length;xt++){const nt=T[xt],at=A[xt];nt!==null&&at!==void 0&&at.update(nt,Q,l||a)}lt&&lt(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ot=new Rh;ot.setAnimationLoop(wt),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}}const ro=new ni,P_=new Ue;function D_(n,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,lh(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function o(_,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),u(_,p)):p.isMeshPhongMaterial?(s(_,p),h(_,p)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&m(_,p,y)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),x(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&c(_,p)):p.isPointsMaterial?d(_,p,v,b):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===pn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===pn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const v=t.get(p),b=v.envMap,y=v.envMapRotation;b&&(_.envMap.value=b,ro.copy(y),ro.x*=-1,ro.y*=-1,ro.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),_.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ro)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function c(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function d(_,p,v,b){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*v,_.scale.value=b*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function m(_,p,v){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){const v=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function I_(n,t,e,i){let o={},s={},a=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(v,b){const y=b.program;i.uniformBlockBinding(v,y)}function l(v,b){let y=o[v.id];y===void 0&&(g(v),y=h(v),o[v.id]=y,v.addEventListener("dispose",_));const A=b.program;i.updateUBOMapping(v,A);const T=t.render.frame;s[v.id]!==T&&(f(v),s[v.id]=T)}function h(v){const b=u();v.__bindingPointIndex=b;const y=n.createBuffer(),A=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let v=0;v<c;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const b=o[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,C=y.length;T<C;T++){const R=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,S=R.length;M<S;M++){const D=R[M];if(m(D,T,M,A)===!0){const z=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let X=0;X<L.length;X++){const W=L[X],V=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,z+F,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,b,y,A){const T=v.value,C=b+"_"+y;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const R=A[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){const b=v.uniforms;let y=0;const A=16;for(let C=0,R=b.length;C<R;C++){const M=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,D=M.length;S<D;S++){const z=M[S],L=Array.isArray(z.value)?z.value:[z.value];for(let F=0,X=L.length;F<X;F++){const W=L[F],V=x(W),Z=y%A,rt=Z%V.boundary,ut=Z+rt;y+=rt,ut!==0&&A-ut<V.storage&&(y+=A-ut),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=V.storage}}}const T=y%A;return T>0&&(y+=A-T),v.__size=y,v.__cache={},this}function x(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function _(v){const b=v.target;b.removeEventListener("dispose",_);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete s[b.id]}function p(){for(const v in o)n.deleteBuffer(o[v]);a=[],o={},s={}}return{bind:d,update:l,dispose:p}}class L_{constructor(t={}){const{canvas:e=Af(),context:i=null,depth:o=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),x=new Int32Array(4);let _=null,p=null;const v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=Ie;let T=0,C=0,R=null,M=-1,S=null;const D=new ze,z=new ze;let L=null;const F=new Yt(0);let X=0,W=e.width,V=e.height,Z=1,rt=null,ut=null;const j=new ze(0,0,W,V),ft=new ze(0,0,W,V);let lt=!1;const wt=new Ol;let ot=!1,K=!1;const Q=new Ue,xt=new U,nt=new ze,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function Xt(){return R===null?Z:1}let N=i;function B(P,tt){return e.getContext(P,tt)}try{const P={alpha:!0,depth:o,stencil:s,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){const tt="webgl2";if(N=B(tt,P),N===null)throw B(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let J,st,O,it,et,dt,Dt,Ft,I,E,q,ct,bt,_t,Vt,Nt,qt,H,G,gt,Pt,Tt,It,kt;function $(){J=new G2(N),J.init(),Tt=new E_(N,J),st=new F2(N,J,t,Tt),O=new S_(N,J),st.reversedDepthBuffer&&f&&O.buffers.depth.setReversed(!0),it=new q2(N),et=new d_,dt=new b_(N,J,O,et,st,Tt,it),Dt=new z2(y),Ft=new V2(y),I=new Yp(N),It=new U2(N,I),E=new W2(N,I,it,It),q=new Z2(N,E,I,it),G=new $2(N,st,dt),Nt=new O2(et),ct=new l_(y,Dt,Ft,J,st,It,Nt),bt=new D_(y,et),_t=new u_,Vt=new x_(J),H=new L2(y,Dt,Ft,O,q,m,d),qt=new y_(y,q,st),kt=new I_(N,it,st,O),gt=new N2(N,J,it),Pt=new X2(N,J,it),it.programs=ct.programs,y.capabilities=st,y.extensions=J,y.properties=et,y.renderLists=_t,y.shadowMap=qt,y.state=O,y.info=it}$();const Lt=new R_(y,N);this.xr=Lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=J.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=J.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(P){P!==void 0&&(Z=P,this.setSize(W,V,!1))},this.getSize=function(P){return P.set(W,V)},this.setSize=function(P,tt,yt=!0){if(Lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,V=tt,e.width=Math.floor(P*Z),e.height=Math.floor(tt*Z),yt===!0&&(e.style.width=P+"px",e.style.height=tt+"px"),this.setViewport(0,0,P,tt)},this.getDrawingBufferSize=function(P){return P.set(W*Z,V*Z).floor()},this.setDrawingBufferSize=function(P,tt,yt){W=P,V=tt,Z=yt,e.width=Math.floor(P*yt),e.height=Math.floor(tt*yt),this.setViewport(0,0,P,tt)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,tt,yt,Mt){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,tt,yt,Mt),O.viewport(D.copy(j).multiplyScalar(Z).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,tt,yt,Mt){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,tt,yt,Mt),O.scissor(z.copy(ft).multiplyScalar(Z).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(P){O.setScissorTest(lt=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,tt=!0,yt=!0){let Mt=0;if(P){let pt=!1;if(R!==null){const Ht=R.texture.format;pt=Ht===Il||Ht===Dl||Ht===Pl}if(pt){const Ht=R.texture.type,jt=Ht===fi||Ht===xo||Ht===zs||Ht===Bs||Ht===Al||Ht===Cl,Qt=H.getClearColor(),Jt=H.getClearAlpha(),se=Qt.r,re=Qt.g,ee=Qt.b;jt?(g[0]=se,g[1]=re,g[2]=ee,g[3]=Jt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=se,x[1]=re,x[2]=ee,x[3]=Jt,N.clearBufferiv(N.COLOR,0,x))}else Mt|=N.COLOR_BUFFER_BIT}tt&&(Mt|=N.DEPTH_BUFFER_BIT),yt&&(Mt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),H.dispose(),_t.dispose(),Vt.dispose(),et.dispose(),Dt.dispose(),Ft.dispose(),q.dispose(),It.dispose(),kt.dispose(),ct.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",_e),Lt.removeEventListener("sessionend",Re),Ye.stop()};function Ot(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=it.autoReset,tt=qt.enabled,yt=qt.autoUpdate,Mt=qt.needsUpdate,pt=qt.type;$(),it.autoReset=P,qt.enabled=tt,qt.autoUpdate=yt,qt.needsUpdate=Mt,qt.type=pt}function vt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function mt(P){const tt=P.target;tt.removeEventListener("dispose",mt),zt(tt)}function zt(P){Wt(P),et.remove(P)}function Wt(P){const tt=et.get(P).programs;tt!==void 0&&(tt.forEach(function(yt){ct.releaseProgram(yt)}),P.isShaderMaterial&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,tt,yt,Mt,pt,Ht){tt===null&&(tt=at);const jt=pt.isMesh&&pt.matrixWorld.determinant()<0,Qt=Qi(P,tt,yt,Mt,pt);O.setMaterial(Mt,jt);let Jt=yt.index,se=1;if(Mt.wireframe===!0){if(Jt=E.getWireframeAttribute(yt),Jt===void 0)return;se=2}const re=yt.drawRange,ee=yt.attributes.position;let Me=re.start*se,Ne=(re.start+re.count)*se;Ht!==null&&(Me=Math.max(Me,Ht.start*se),Ne=Math.min(Ne,(Ht.start+Ht.count)*se)),Jt!==null?(Me=Math.max(Me,0),Ne=Math.min(Ne,Jt.count)):ee!=null&&(Me=Math.max(Me,0),Ne=Math.min(Ne,ee.count));const Ze=Ne-Me;if(Ze<0||Ze===1/0)return;It.setup(pt,Mt,Qt,yt,Jt);let ke,Be=gt;if(Jt!==null&&(ke=I.get(Jt),Be=Pt,Be.setIndex(ke)),pt.isMesh)Mt.wireframe===!0?(O.setLineWidth(Mt.wireframeLinewidth*Xt()),Be.setMode(N.LINES)):Be.setMode(N.TRIANGLES);else if(pt.isLine){let ne=Mt.linewidth;ne===void 0&&(ne=1),O.setLineWidth(ne*Xt()),pt.isLineSegments?Be.setMode(N.LINES):pt.isLineLoop?Be.setMode(N.LINE_LOOP):Be.setMode(N.LINE_STRIP)}else pt.isPoints?Be.setMode(N.POINTS):pt.isSprite&&Be.setMode(N.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Be.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Be.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{const ne=pt._multiDrawStarts,Ge=pt._multiDrawCounts,Te=pt._multiDrawCount,Rn=Jt?I.get(Jt).bytesPerElement:1,Ao=et.get(Mt).currentProgram.getUniforms();for(let Pn=0;Pn<Te;Pn++)Ao.setValue(N,"_gl_DrawID",Pn),Be.render(ne[Pn]/Rn,Ge[Pn])}else if(pt.isInstancedMesh)Be.renderInstances(Me,Ze,pt.count);else if(yt.isInstancedBufferGeometry){const ne=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Ge=Math.min(yt.instanceCount,ne);Be.renderInstances(Me,Ze,Ge)}else Be.render(Me,Ze)};function $t(P,tt,yt){P.transparent===!0&&P.side===He&&P.forceSinglePass===!1?(P.side=pn,P.needsUpdate=!0,Yi(P,tt,yt),P.side=ui,P.needsUpdate=!0,Yi(P,tt,yt),P.side=He):Yi(P,tt,yt)}this.compile=function(P,tt,yt=null){yt===null&&(yt=P),p=Vt.get(yt),p.init(tt),b.push(p),yt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(p.pushLight(pt),pt.castShadow&&p.pushShadow(pt))}),P!==yt&&P.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(p.pushLight(pt),pt.castShadow&&p.pushShadow(pt))}),p.setupLights();const Mt=new Set;return P.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;const Ht=pt.material;if(Ht)if(Array.isArray(Ht))for(let jt=0;jt<Ht.length;jt++){const Qt=Ht[jt];$t(Qt,yt,pt),Mt.add(Qt)}else $t(Ht,yt,pt),Mt.add(Ht)}),p=b.pop(),Mt},this.compileAsync=function(P,tt,yt=null){const Mt=this.compile(P,tt,yt);return new Promise(pt=>{function Ht(){if(Mt.forEach(function(jt){et.get(jt).currentProgram.isReady()&&Mt.delete(jt)}),Mt.size===0){pt(P);return}setTimeout(Ht,10)}J.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let te=null;function me(P){te&&te(P)}function _e(){Ye.stop()}function Re(){Ye.start()}const Ye=new Rh;Ye.setAnimationLoop(me),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(P){te=P,Lt.setAnimationLoop(P),P===null?Ye.stop():Ye.start()},Lt.addEventListener("sessionstart",_e),Lt.addEventListener("sessionend",Re),this.render=function(P,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(tt),tt=Lt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,tt,R),p=Vt.get(P,b.length),p.init(tt),b.push(p),Q.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),wt.setFromProjectionMatrix(Q,ai,tt.reversedDepth),K=this.localClippingEnabled,ot=Nt.init(this.clippingPlanes,K),_=_t.get(P,v.length),_.init(),v.push(_),Lt.enabled===!0&&Lt.isPresenting===!0){const Ht=y.xr.getDepthSensingMesh();Ht!==null&&mi(Ht,tt,-1/0,y.sortObjects)}mi(P,tt,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(rt,ut),Ct=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Ct&&H.addToRenderList(_,P),this.info.render.frame++,ot===!0&&Nt.beginShadows();const yt=p.state.shadowsArray;qt.render(yt,P,tt),ot===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Mt=_.opaque,pt=_.transmissive;if(p.setupLights(),tt.isArrayCamera){const Ht=tt.cameras;if(pt.length>0)for(let jt=0,Qt=Ht.length;jt<Qt;jt++){const Jt=Ht[jt];ms(Mt,pt,P,Jt)}Ct&&H.render(P);for(let jt=0,Qt=Ht.length;jt<Qt;jt++){const Jt=Ht[jt];$n(_,P,Jt,Jt.viewport)}}else pt.length>0&&ms(Mt,pt,P,tt),Ct&&H.render(P),$n(_,P,tt);R!==null&&C===0&&(dt.updateMultisampleRenderTarget(R),dt.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,tt),It.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ot===!0&&Nt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?_=v[v.length-1]:_=null};function mi(P,tt,yt,Mt){if(P.visible===!1)return;if(P.layers.test(tt.layers)){if(P.isGroup)yt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(tt);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||wt.intersectsSprite(P)){Mt&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const jt=q.update(P),Qt=P.material;Qt.visible&&_.push(P,jt,Qt,yt,nt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||wt.intersectsObject(P))){const jt=q.update(P),Qt=P.material;if(Mt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),nt.copy(jt.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Qt)){const Jt=jt.groups;for(let se=0,re=Jt.length;se<re;se++){const ee=Jt[se],Me=Qt[ee.materialIndex];Me&&Me.visible&&_.push(P,jt,Me,yt,nt.z,ee)}}else Qt.visible&&_.push(P,jt,Qt,yt,nt.z,null)}}const Ht=P.children;for(let jt=0,Qt=Ht.length;jt<Qt;jt++)mi(Ht[jt],tt,yt,Mt)}function $n(P,tt,yt,Mt){const pt=P.opaque,Ht=P.transmissive,jt=P.transparent;p.setupLightsView(yt),ot===!0&&Nt.setGlobalState(y.clippingPlanes,yt),Mt&&O.viewport(D.copy(Mt)),pt.length>0&&Ji(pt,tt,yt),Ht.length>0&&Ji(Ht,tt,yt),jt.length>0&&Ji(jt,tt,yt),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function ms(P,tt,yt,Mt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Mt.id]===void 0&&(p.state.transmissionRenderTarget[Mt.id]=new vo(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ks:fi,minFilter:fo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Ht=p.state.transmissionRenderTarget[Mt.id],jt=Mt.viewport||D;Ht.setSize(jt.z*y.transmissionResolutionScale,jt.w*y.transmissionResolutionScale);const Qt=y.getRenderTarget(),Jt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(Ht),y.getClearColor(F),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ct&&H.render(yt);const re=y.toneMapping;y.toneMapping=Pi;const ee=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),p.setupLightsView(Mt),ot===!0&&Nt.setGlobalState(y.clippingPlanes,Mt),Ji(P,yt,Mt),dt.updateMultisampleRenderTarget(Ht),dt.updateRenderTargetMipmap(Ht),J.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ne=0,Ze=tt.length;Ne<Ze;Ne++){const ke=tt[Ne],Be=ke.object,ne=ke.geometry,Ge=ke.material,Te=ke.group;if(Ge.side===He&&Be.layers.test(Mt.layers)){const Rn=Ge.side;Ge.side=pn,Ge.needsUpdate=!0,gs(Be,yt,Mt,ne,Ge,Te),Ge.side=Rn,Ge.needsUpdate=!0,Me=!0}}Me===!0&&(dt.updateMultisampleRenderTarget(Ht),dt.updateRenderTargetMipmap(Ht))}y.setRenderTarget(Qt,Jt,se),y.setClearColor(F,X),ee!==void 0&&(Mt.viewport=ee),y.toneMapping=re}function Ji(P,tt,yt){const Mt=tt.isScene===!0?tt.overrideMaterial:null;for(let pt=0,Ht=P.length;pt<Ht;pt++){const jt=P[pt],Qt=jt.object,Jt=jt.geometry,se=jt.group;let re=jt.material;re.allowOverride===!0&&Mt!==null&&(re=Mt),Qt.layers.test(yt.layers)&&gs(Qt,tt,yt,Jt,re,se)}}function gs(P,tt,yt,Mt,pt,Ht){P.onBeforeRender(y,tt,yt,Mt,pt,Ht),P.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),pt.onBeforeRender(y,tt,yt,Mt,P,Ht),pt.transparent===!0&&pt.side===He&&pt.forceSinglePass===!1?(pt.side=pn,pt.needsUpdate=!0,y.renderBufferDirect(yt,tt,Mt,pt,P,Ht),pt.side=ui,pt.needsUpdate=!0,y.renderBufferDirect(yt,tt,Mt,pt,P,Ht),pt.side=He):y.renderBufferDirect(yt,tt,Mt,pt,P,Ht),P.onAfterRender(y,tt,yt,Mt,pt,Ht)}function Yi(P,tt,yt){tt.isScene!==!0&&(tt=at);const Mt=et.get(P),pt=p.state.lights,Ht=p.state.shadowsArray,jt=pt.state.version,Qt=ct.getParameters(P,pt.state,Ht,tt,yt),Jt=ct.getProgramCacheKey(Qt);let se=Mt.programs;Mt.environment=P.isMeshStandardMaterial?tt.environment:null,Mt.fog=tt.fog,Mt.envMap=(P.isMeshStandardMaterial?Ft:Dt).get(P.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&P.envMap===null?tt.environmentRotation:P.envMapRotation,se===void 0&&(P.addEventListener("dispose",mt),se=new Map,Mt.programs=se);let re=se.get(Jt);if(re!==void 0){if(Mt.currentProgram===re&&Mt.lightsStateVersion===jt)return dn(P,Qt),re}else Qt.uniforms=ct.getUniforms(P),P.onBeforeCompile(Qt,y),re=ct.acquireProgram(Qt,Jt),se.set(Jt,re),Mt.uniforms=Qt.uniforms;const ee=Mt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=Nt.uniform),dn(P,Qt),Mt.needsLights=Kt(P),Mt.lightsStateVersion=jt,Mt.needsLights&&(ee.ambientLightColor.value=pt.state.ambient,ee.lightProbe.value=pt.state.probe,ee.directionalLights.value=pt.state.directional,ee.directionalLightShadows.value=pt.state.directionalShadow,ee.spotLights.value=pt.state.spot,ee.spotLightShadows.value=pt.state.spotShadow,ee.rectAreaLights.value=pt.state.rectArea,ee.ltc_1.value=pt.state.rectAreaLTC1,ee.ltc_2.value=pt.state.rectAreaLTC2,ee.pointLights.value=pt.state.point,ee.pointLightShadows.value=pt.state.pointShadow,ee.hemisphereLights.value=pt.state.hemi,ee.directionalShadowMap.value=pt.state.directionalShadowMap,ee.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,ee.spotShadowMap.value=pt.state.spotShadowMap,ee.spotLightMatrix.value=pt.state.spotLightMatrix,ee.spotLightMap.value=pt.state.spotLightMap,ee.pointShadowMap.value=pt.state.pointShadowMap,ee.pointShadowMatrix.value=pt.state.pointShadowMatrix),Mt.currentProgram=re,Mt.uniformsList=null,re}function To(P){if(P.uniformsList===null){const tt=P.currentProgram.getUniforms();P.uniformsList=Gr.seqWithValue(tt.seq,P.uniforms)}return P.uniformsList}function dn(P,tt){const yt=et.get(P);yt.outputColorSpace=tt.outputColorSpace,yt.batching=tt.batching,yt.batchingColor=tt.batchingColor,yt.instancing=tt.instancing,yt.instancingColor=tt.instancingColor,yt.instancingMorph=tt.instancingMorph,yt.skinning=tt.skinning,yt.morphTargets=tt.morphTargets,yt.morphNormals=tt.morphNormals,yt.morphColors=tt.morphColors,yt.morphTargetsCount=tt.morphTargetsCount,yt.numClippingPlanes=tt.numClippingPlanes,yt.numIntersection=tt.numClipIntersection,yt.vertexAlphas=tt.vertexAlphas,yt.vertexTangents=tt.vertexTangents,yt.toneMapping=tt.toneMapping}function Qi(P,tt,yt,Mt,pt){tt.isScene!==!0&&(tt=at),dt.resetTextureUnits();const Ht=tt.fog,jt=Mt.isMeshStandardMaterial?tt.environment:null,Qt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:os,Jt=(Mt.isMeshStandardMaterial?Ft:Dt).get(Mt.envMap||jt),se=Mt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,re=!!yt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),ee=!!yt.morphAttributes.position,Me=!!yt.morphAttributes.normal,Ne=!!yt.morphAttributes.color;let Ze=Pi;Mt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const ke=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Be=ke!==void 0?ke.length:0,ne=et.get(Mt),Ge=p.state.lights;if(ot===!0&&(K===!0||P!==S)){const gn=P===S&&Mt.id===M;Nt.setState(Mt,P,gn)}let Te=!1;Mt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ge.state.version||ne.outputColorSpace!==Qt||pt.isBatchedMesh&&ne.batching===!1||!pt.isBatchedMesh&&ne.batching===!0||pt.isBatchedMesh&&ne.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&ne.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&ne.instancing===!1||!pt.isInstancedMesh&&ne.instancing===!0||pt.isSkinnedMesh&&ne.skinning===!1||!pt.isSkinnedMesh&&ne.skinning===!0||pt.isInstancedMesh&&ne.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&ne.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&ne.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&ne.instancingMorph===!1&&pt.morphTexture!==null||ne.envMap!==Jt||Mt.fog===!0&&ne.fog!==Ht||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Nt.numPlanes||ne.numIntersection!==Nt.numIntersection)||ne.vertexAlphas!==se||ne.vertexTangents!==re||ne.morphTargets!==ee||ne.morphNormals!==Me||ne.morphColors!==Ne||ne.toneMapping!==Ze||ne.morphTargetsCount!==Be)&&(Te=!0):(Te=!0,ne.__version=Mt.version);let Rn=ne.currentProgram;Te===!0&&(Rn=Yi(Mt,tt,pt));let Ao=!1,Pn=!1,_s=!1;const We=Rn.getUniforms(),Hn=ne.uniforms;if(O.useProgram(Rn.program)&&(Ao=!0,Pn=!0,_s=!0),Mt.id!==M&&(M=Mt.id,Pn=!0),Ao||S!==P){O.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),We.setValue(N,"projectionMatrix",P.projectionMatrix),We.setValue(N,"viewMatrix",P.matrixWorldInverse);const En=We.map.cameraPosition;En!==void 0&&En.setValue(N,xt.setFromMatrixPosition(P.matrixWorld)),st.logarithmicDepthBuffer&&We.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&We.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Pn=!0,_s=!0)}if(pt.isSkinnedMesh){We.setOptional(N,pt,"bindMatrix"),We.setOptional(N,pt,"bindMatrixInverse");const gn=pt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),We.setValue(N,"boneTexture",gn.boneTexture,dt))}pt.isBatchedMesh&&(We.setOptional(N,pt,"batchingTexture"),We.setValue(N,"batchingTexture",pt._matricesTexture,dt),We.setOptional(N,pt,"batchingIdTexture"),We.setValue(N,"batchingIdTexture",pt._indirectTexture,dt),We.setOptional(N,pt,"batchingColorTexture"),pt._colorsTexture!==null&&We.setValue(N,"batchingColorTexture",pt._colorsTexture,dt));const Vn=yt.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&G.update(pt,yt,Rn),(Pn||ne.receiveShadow!==pt.receiveShadow)&&(ne.receiveShadow=pt.receiveShadow,We.setValue(N,"receiveShadow",pt.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(Hn.envMap.value=Jt,Hn.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&tt.environment!==null&&(Hn.envMapIntensity.value=tt.environmentIntensity),Pn&&(We.setValue(N,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&Ut(Hn,_s),Ht&&Mt.fog===!0&&bt.refreshFogUniforms(Hn,Ht),bt.refreshMaterialUniforms(Hn,Mt,Z,V,p.state.transmissionRenderTarget[P.id]),Gr.upload(N,To(ne),Hn,dt)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Gr.upload(N,To(ne),Hn,dt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&We.setValue(N,"center",pt.center),We.setValue(N,"modelViewMatrix",pt.modelViewMatrix),We.setValue(N,"normalMatrix",pt.normalMatrix),We.setValue(N,"modelMatrix",pt.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){const gn=Mt.uniformsGroups;for(let En=0,Ma=gn.length;En<Ma;En++){const to=gn[En];kt.update(to,Rn),kt.bind(to,Rn)}}return Rn}function Ut(P,tt){P.ambientLightColor.needsUpdate=tt,P.lightProbe.needsUpdate=tt,P.directionalLights.needsUpdate=tt,P.directionalLightShadows.needsUpdate=tt,P.pointLights.needsUpdate=tt,P.pointLightShadows.needsUpdate=tt,P.spotLights.needsUpdate=tt,P.spotLightShadows.needsUpdate=tt,P.rectAreaLights.needsUpdate=tt,P.hemisphereLights.needsUpdate=tt}function Kt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,tt,yt){const Mt=et.get(P);Mt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),et.get(P.texture).__webglTexture=tt,et.get(P.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:yt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,tt){const yt=et.get(P);yt.__webglFramebuffer=tt,yt.__useDefaultFramebuffer=tt===void 0};const oe=N.createFramebuffer();this.setRenderTarget=function(P,tt=0,yt=0){R=P,T=tt,C=yt;let Mt=!0,pt=null,Ht=!1,jt=!1;if(P){const Jt=et.get(P);if(Jt.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(N.FRAMEBUFFER,null),Mt=!1;else if(Jt.__webglFramebuffer===void 0)dt.setupRenderTarget(P);else if(Jt.__hasExternalTextures)dt.rebindTextures(P,et.get(P.texture).__webglTexture,et.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ee=P.depthTexture;if(Jt.__boundDepthTexture!==ee){if(ee!==null&&et.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(P)}}const se=P.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(jt=!0);const re=et.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(re[tt])?pt=re[tt][yt]:pt=re[tt],Ht=!0):P.samples>0&&dt.useMultisampledRTT(P)===!1?pt=et.get(P).__webglMultisampledFramebuffer:Array.isArray(re)?pt=re[yt]:pt=re,D.copy(P.viewport),z.copy(P.scissor),L=P.scissorTest}else D.copy(j).multiplyScalar(Z).floor(),z.copy(ft).multiplyScalar(Z).floor(),L=lt;if(yt!==0&&(pt=oe),O.bindFramebuffer(N.FRAMEBUFFER,pt)&&Mt&&O.drawBuffers(P,pt),O.viewport(D),O.scissor(z),O.setScissorTest(L),Ht){const Jt=et.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Jt.__webglTexture,yt)}else if(jt){const Jt=tt;for(let se=0;se<P.textures.length;se++){const re=et.get(P.textures[se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+se,re.__webglTexture,yt,Jt)}}else if(P!==null&&yt!==0){const Jt=et.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,yt)}M=-1},this.readRenderTargetPixels=function(P,tt,yt,Mt,pt,Ht,jt,Qt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Jt=Jt[jt]),Jt){O.bindFramebuffer(N.FRAMEBUFFER,Jt);try{const se=P.textures[Qt],re=se.format,ee=se.type;if(!st.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=P.width-Mt&&yt>=0&&yt<=P.height-pt&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(tt,yt,Mt,pt,Tt.convert(re),Tt.convert(ee),Ht))}finally{const se=R!==null?et.get(R).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(P,tt,yt,Mt,pt,Ht,jt,Qt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Jt=Jt[jt]),Jt)if(tt>=0&&tt<=P.width-Mt&&yt>=0&&yt<=P.height-pt){O.bindFramebuffer(N.FRAMEBUFFER,Jt);const se=P.textures[Qt],re=se.format,ee=se.type;if(!st.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.bufferData(N.PIXEL_PACK_BUFFER,Ht.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(tt,yt,Mt,pt,Tt.convert(re),Tt.convert(ee),0);const Ne=R!==null?et.get(R).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,Ne);const Ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Cf(N,Ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Me),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ht),N.deleteBuffer(Me),N.deleteSync(Ze),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,tt=null,yt=0){const Mt=Math.pow(2,-yt),pt=Math.floor(P.image.width*Mt),Ht=Math.floor(P.image.height*Mt),jt=tt!==null?tt.x:0,Qt=tt!==null?tt.y:0;dt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,yt,0,0,jt,Qt,pt,Ht),O.unbindTexture()};const be=N.createFramebuffer(),hn=N.createFramebuffer();this.copyTextureToTexture=function(P,tt,yt=null,Mt=null,pt=0,Ht=null){Ht===null&&(pt!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ht=pt,pt=0):Ht=0);let jt,Qt,Jt,se,re,ee,Me,Ne,Ze;const ke=P.isCompressedTexture?P.mipmaps[Ht]:P.image;if(yt!==null)jt=yt.max.x-yt.min.x,Qt=yt.max.y-yt.min.y,Jt=yt.isBox3?yt.max.z-yt.min.z:1,se=yt.min.x,re=yt.min.y,ee=yt.isBox3?yt.min.z:0;else{const Vn=Math.pow(2,-pt);jt=Math.floor(ke.width*Vn),Qt=Math.floor(ke.height*Vn),P.isDataArrayTexture?Jt=ke.depth:P.isData3DTexture?Jt=Math.floor(ke.depth*Vn):Jt=1,se=0,re=0,ee=0}Mt!==null?(Me=Mt.x,Ne=Mt.y,Ze=Mt.z):(Me=0,Ne=0,Ze=0);const Be=Tt.convert(tt.format),ne=Tt.convert(tt.type);let Ge;tt.isData3DTexture?(dt.setTexture3D(tt,0),Ge=N.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(dt.setTexture2DArray(tt,0),Ge=N.TEXTURE_2D_ARRAY):(dt.setTexture2D(tt,0),Ge=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,tt.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,tt.unpackAlignment);const Te=N.getParameter(N.UNPACK_ROW_LENGTH),Rn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ao=N.getParameter(N.UNPACK_SKIP_PIXELS),Pn=N.getParameter(N.UNPACK_SKIP_ROWS),_s=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ke.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ke.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,se),N.pixelStorei(N.UNPACK_SKIP_ROWS,re),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);const We=P.isDataArrayTexture||P.isData3DTexture,Hn=tt.isDataArrayTexture||tt.isData3DTexture;if(P.isDepthTexture){const Vn=et.get(P),gn=et.get(tt),En=et.get(Vn.__renderTarget),Ma=et.get(gn.__renderTarget);O.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let to=0;to<Jt;to++)We&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.get(P).__webglTexture,pt,ee+to),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.get(tt).__webglTexture,Ht,Ze+to)),N.blitFramebuffer(se,re,jt,Qt,Me,Ne,jt,Qt,N.DEPTH_BUFFER_BIT,N.NEAREST);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(pt!==0||P.isRenderTargetTexture||et.has(P)){const Vn=et.get(P),gn=et.get(tt);O.bindFramebuffer(N.READ_FRAMEBUFFER,be),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,hn);for(let En=0;En<Jt;En++)We?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vn.__webglTexture,pt,ee+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vn.__webglTexture,pt),Hn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,Ht,Ze+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,Ht),pt!==0?N.blitFramebuffer(se,re,jt,Qt,Me,Ne,jt,Qt,N.COLOR_BUFFER_BIT,N.NEAREST):Hn?N.copyTexSubImage3D(Ge,Ht,Me,Ne,Ze+En,se,re,jt,Qt):N.copyTexSubImage2D(Ge,Ht,Me,Ne,se,re,jt,Qt);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Hn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ge,Ht,Me,Ne,Ze,jt,Qt,Jt,Be,ne,ke.data):tt.isCompressedArrayTexture?N.compressedTexSubImage3D(Ge,Ht,Me,Ne,Ze,jt,Qt,Jt,Be,ke.data):N.texSubImage3D(Ge,Ht,Me,Ne,Ze,jt,Qt,Jt,Be,ne,ke):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ht,Me,Ne,jt,Qt,Be,ne,ke.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ht,Me,Ne,ke.width,ke.height,Be,ke.data):N.texSubImage2D(N.TEXTURE_2D,Ht,Me,Ne,jt,Qt,Be,ne,ke);N.pixelStorei(N.UNPACK_ROW_LENGTH,Te),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ao),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,_s),Ht===0&&tt.generateMipmaps&&N.generateMipmap(Ge),O.unbindTexture()},this.initRenderTarget=function(P){et.get(P).__webglFramebuffer===void 0&&dt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?dt.setTextureCube(P,0):P.isData3DTexture?dt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?dt.setTexture2DArray(P,0):dt.setTexture2D(P,0),O.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,O.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const bd={type:"change"},jl={type:"start"},Uh={type:"end"},Ur=new Js,Ed=new Vi,U_=Math.cos(70*qn.DEG2RAD),tn=new U,Tn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oc=1e-6;class N_ extends Kp{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ko.ROTATE,MIDDLE:Ko.DOLLY,RIGHT:Ko.PAN},this.touches={ONE:qo.ROTATE,TWO:qo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ii,this._lastTargetPosition=new U,this._quat=new Ii().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Q0,this._sphericalDelta=new Q0,this._scale=1,this._panOffset=new U,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new U,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O_.bind(this),this._onPointerDown=F_.bind(this),this._onPointerUp=z_.bind(this),this._onContextMenu=X_.bind(this),this._onMouseWheel=H_.bind(this),this._onKeyDown=V_.bind(this),this._onTouchStart=G_.bind(this),this._onTouchMove=W_.bind(this),this._onMouseDown=B_.bind(this),this._onMouseMove=k_.bind(this),this._interceptControlDown=q_.bind(this),this._interceptControlUp=$_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bd),this.update(),this.state=Oe.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),o<-Math.PI?o+=Tn:o>Math.PI&&(o-=Tn),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const c=tn.length();a=this._clampDistance(c*this._scale);const d=c-a;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),s=!!d}else if(this.object.isOrthographicCamera){const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=d!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(c),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<U_?this.object.lookAt(this.target):(Ed.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(Ed,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oc||this._lastTargetPosition.distanceToSquared(this.target)>oc?(this.dispatchEvent(bd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Tn/60*this.autoRotateSpeed*t:Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;tn.copy(o).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,s=e-i.top,a=i.width,c=i.height;this._mouse.x=o/a*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function F_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function O_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function z_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uh),this.state=Oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function B_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ko.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Oe.DOLLY;break;case Ko.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}break;case Ko.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(jl)}function k_(n){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function H_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(n.preventDefault(),this.dispatchEvent(jl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Uh))}function V_(n){this.enabled!==!1&&this._handleKeyDown(n)}function G_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case qo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Oe.TOUCH_ROTATE;break;case qo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case qo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Oe.TOUCH_DOLLY_PAN;break;case qo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(jl)}function W_(n){switch(this._trackPointer(n),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Oe.NONE}}function X_(n){this.enabled!==!1&&n.preventDefault()}function q_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Td=new Map;function Nh(n,t,e){const i=`${n}|${t}|${e}`;let o=Td.get(i);return o||(o=new Je(n,t,e),Td.set(i,o)),o}const Z_=new Wl;let Kl=4;function j_(n){Kl=Math.min(16,n.capabilities.getMaxAnisotropy())}function sc(n,t,e,i=!1){const o=Z_.load(`/textures/${n}_${t}.jpg`);return o.wrapS=o.wrapT=Mn,o.repeat.set(...e),o.anisotropy=Kl,i&&(o.colorSpace=Ie),o}function Nn(n,t={}){const{repeat:e=[1,1],color:i=16777215,roughness:o=1,metalness:s=0,normalScale:a=.35,useColorMap:c=!0,envMapIntensity:d=1}=t;return new St({color:i,map:c?sc(n,"color",e,!0):null,normalMap:sc(n,"normal",e),normalScale:new Rt(a,a),roughnessMap:sc(n,"roughness",e),roughness:o,metalness:s,envMapIntensity:d})}const K_=512;let rc=null;const ac=new Map;function Fh(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ad(n,t,e,i){const o=Fh(t),s=[];for(let d=0;d<e;d+=1){const l=i*2**d,h=3+d*2;for(let u=0;u<h;u+=1)s.push({fx:Math.round((o()*2-1)*l),fy:Math.round((o()*2-1)*l),phase:o()*Math.PI*2,amp:1/2**d})}const a=new Float32Array(n*n);let c=0;for(const d of s)c+=d.amp;for(let d=0;d<n;d+=1)for(let l=0;l<n;l+=1){let h=0;for(const u of s)h+=u.amp*Math.sin(2*Math.PI*(u.fx*l+u.fy*d)/n+u.phase);a[d*n+l]=h/c*.5+.5}return a}function J_(){const n=K_,t=Fh(90210),e=Ad(n,1337,3,2),i=Ad(n,4242,4,4),o=new Float32Array(n*n);for(let _=0;_<o.length;_+=1)o[_]=t();const s=document.createElement("canvas"),a=document.createElement("canvas"),c=document.createElement("canvas");s.width=a.width=c.width=n,s.height=a.height=c.height=n;const d=s.getContext("2d"),l=a.getContext("2d"),h=c.getContext("2d"),u=d.createImageData(n,n),f=l.createImageData(n,n),m=h.createImageData(n,n),g=new Float32Array(n*n);for(let _=0;_<g.length;_+=1)g[_]=i[_]*.6+o[_]*.4;for(let _=0;_<n;_+=1)for(let p=0;p<n;p+=1){const v=_*n+p,b=v*4,y=Math.max(0,e[v]-.55)*.5+Math.max(0,.42-e[v])*.35,A=Math.round(255*(1-y*.16-(o[v]-.5)*.05));u.data[b]=A,u.data[b+1]=A,u.data[b+2]=A,u.data[b+3]=255;const T=.82+(i[v]-.5)*.22+(o[v]-.5)*.1,C=Math.round(255*Math.min(1,Math.max(0,T)));m.data[b]=C,m.data[b+1]=C,m.data[b+2]=C,m.data[b+3]=255;const R=g[_*n+(p-1+n)%n],M=g[_*n+(p+1)%n],S=g[(_-1+n)%n*n+p],D=g[(_+1)%n*n+p],z=1.6;let L=(R-M)*z,F=(S-D)*z,X=1;const W=1/Math.hypot(L,F,X);L*=W,F*=W,X*=W,f.data[b]=Math.round((L*.5+.5)*255),f.data[b+1]=Math.round((F*.5+.5)*255),f.data[b+2]=Math.round((X*.5+.5)*255),f.data[b+3]=255}d.putImageData(u,0,0),l.putImageData(f,0,0),h.putImageData(m,0,0);const x=(_,p)=>{const v=new Bn(_);return v.wrapS=v.wrapT=Mn,v.anisotropy=Kl,p&&(v.colorSpace=Ie),v};return{grunge:x(s,!0),normal:x(a,!1),rough:x(c,!1)}}function cc(n,t){rc||(rc=J_());const e=`${n}:${t[0]}x${t[1]}`;if(ac.has(e))return ac.get(e);const i=rc[n].clone();return i.repeat.set(t[0],t[1]),i.needsUpdate=!0,ac.set(e,i),i}function je(n,t={}){const{grunge:e=0,normalScale:i=0,rough:o=!1,repeat:s=[2,2]}=t;return e>0&&!n.map&&(n.map=cc("grunge",s)),i>0&&!n.normalMap&&(n.normalMap=cc("normal",s),n.normalScale=new Rt(i,i)),o&&!n.roughnessMap&&(n.roughnessMap=cc("rough",s)),n.needsUpdate=!0,n}const Ts=new U;function Wn(n,t,e,i,o,s){const a=2*Math.PI*o/4,c=Math.max(s-2*o,0),d=Math.PI/4;Ts.copy(t),Ts[i]=0,Ts.normalize();const l=.5*a/(a+c),h=1-Ts.angleTo(n)/d;return Math.sign(Ts[e])===1?h*l:c/(a+c)+l+l*(1-h)}class Jl extends Je{constructor(t=1,e=1,i=1,o=2,s=.1){const a=o*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:o,radius:s},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const d=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,x=new U,_=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(d.fromArray(u,p),l.copy(d),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=h.x*Math.sign(d.x)+l.x*s,u[p+1]=h.y*Math.sign(d.y)+l.y*s,u[p+2]=h.z*Math.sign(d.z)+l.z*s,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),m[v+0]=Wn(x,l,"z","y",s,i),m[v+1]=1-Wn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),m[v+0]=1-Wn(x,l,"z","y",s,i),m[v+1]=1-Wn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),m[v+0]=1-Wn(x,l,"x","z",s,t),m[v+1]=Wn(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),m[v+0]=1-Wn(x,l,"x","z",s,t),m[v+1]=1-Wn(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),m[v+0]=1-Wn(x,l,"x","y",s,t),m[v+1]=1-Wn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),m[v+0]=Wn(x,l,"x","y",s,t),m[v+1]=1-Wn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Jl(t.width,t.height,t.depth,t.segments,t.radius)}}const Y_=10,Q_=Y_/1e3,r=n=>n*Q_,tx=r(1804),Oh=r(1444),ce=r(375),ge=r(705),Ke=r(1005),ex=r(-72),nx=r(1852),pl=r(40),Pe=r(402),Ei=r(1444),Cd=Pe-pl,Jn=r(922),Ae=r(735),Ps=Ae,Wr=r(10),Yn=n=>n<=Jn?Ps+(Ke-Ps)*(n-Pe)/(Jn-Pe):Ps+(Ke-Ps)*(Ei-n)/(Ei-Jn),zh=r(24),fe={1:r(12),2:r(162),3:r(372),4:r(522),5:r(712),7:r(1312),8:r(1792)},we={A:r(12),C:r(402),E:r(592),F:r(922),G:r(1312),H:r(1432)},w=n=>Oh-n;function k(n,t,e,i,o=0,s=0,a=0){const c=new Y(Nh(n,t,e),i);return c.position.set(o,s,a),c.castShadow=!0,c.receiveShadow=!0,c}function Et(n,t,e,i=0,o=0,s=0,a=24){const c=new Y(new pe(n,n,t,a),e);return c.position.set(i,o,s),c.castShadow=!0,c.receiveShadow=!0,c}function ht(n,t,e,i,o,s=0,a=0,c=0,d=3){const l=new Y(new Jl(n,t,e,d,i),o);return l.position.set(s,a,c),l.castShadow=!0,l.receiveShadow=!0,l}function Le(n,t,e,i,o,s=12){const a=new U(...n),c=new U(...t),d=c.clone().sub(a),l=new Y(new pe(i,e,d.length(),s,1),o);return l.position.copy(a.clone().add(c).multiplyScalar(.5)),l.quaternion.setFromUnitVectors(new U(0,1,0),d.normalize()),l.castShadow=!0,l.receiveShadow=!0,l}function en(n,t,e,i,o=e){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),d=k(e,c.length(),o,i);return d.position.copy(s.add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),d}function Rd(n,t,{x:e,y:i,z:o,mirrorZ:s,stoolZ:a}){const c=new At;c.name="FrenchVanity",t.add(c);const d=w(o),l=w(s),h=w(a),u=i+.75,f=C=>(c.add(C),C),m=new St({color:15656406,roughness:.34,metalness:.04}),g=new St({color:14207413,roughness:.42}),x=new St({color:12163682,roughness:.26,metalness:.78}),_=new St({color:15262166,roughness:.25,metalness:.04}),p=n.glass;for(const C of[-1,1]){const R=e+C*.56;f(ht(.255,.52,.4,.035,m,R,i+.35,d+.012,6)),f(ht(.215,.39,.018,.018,g,R,i+.37,w(o-.198),5)),f(ht(.19,.34,.012,.012,m,R,i+.37,w(o-.209),5)),f(k(.23,.018,.025,x,R,i+.56,w(o-.219))),f(ht(.31,.07,.45,.025,g,R,i+.045,d+.01,5)),f(k(.27,.012,.014,x,R,i+.085,w(o-.22)));for(const M of[-1,1]){const S=d+M*.145;f(Le([R,i+.02,S],[R-C*.035,i+.42,S+M*.018],.026,.018,m,16)),f(Et(.028,.045,x,R,i+.025,S,16))}}f(ht(.62,.12,.4,.025,g,e,i+.65,d+.012,5));for(let C=0;C<2;C+=1){const R=i+.64-C*.105;f(ht(.56,.087,.025,.018,m,e,R,w(o-.205),5)),f(k(.47,.009,.008,x,e,R+.032,w(o-.22))),f(k(.47,.009,.008,x,e,R-.032,w(o-.22)));for(const M of[-.205,.205]){const S=new Y(new de(.018,16,12),x);S.position.set(e+M,R,w(o-.235)),f(S)}}f(ht(1.5,.065,.52,.025,_,e,u,d,6)),f(k(1.42,.008,.012,x,e,u-.034,w(o-.244)));const v=(C,R)=>{const M=new yn;return M.moveTo(-C/2,-R/2),M.lineTo(-C/2,R*.18),M.quadraticCurveTo(-C/2,R/2,0,R/2),M.quadraticCurveTo(C/2,R/2,C/2,R*.18),M.lineTo(C/2,-R/2),M.closePath(),new Zi(M,32)},b=i+1.39;for(const[C,R,M]of[[0,.48,.98],[-.39,.22,.72],[.39,.22,.72]]){const S=new Y(v(R+.045,M+.045),x);S.position.set(e+C,b,l),f(S);const D=new Y(v(R,M),p);D.position.set(e+C,b,l+.008),D.castShadow=!1,f(D)}const y=new Y(new de(.075,24,16),x);y.scale.set(1.25,.72,.28),y.position.set(e,b+.515,l+.012),f(y);for(const C of[-.57,.57]){f(ht(.055,.22,.045,.02,x,e+C,b+.02,l+.02,5));const R=new Y(new de(.027,16,12),n.light);R.position.set(e+C,b+.035,l+.052),f(R)}f(ht(.19,.018,.13,.02,x,e-.49,u+.042,w(o-.03),5)),f(ht(.16,.012,.105,.016,m,e-.49,u+.054,w(o-.03),5));const A=new Y(new pe(.024,.03,.09,20),p);A.position.set(e-.5,u+.105,w(o-.03)),f(A),f(Et(.015,.025,x,e-.5,u+.16,w(o-.03),16)),f(ht(.11,.075,.09,.018,g,e-.18,u+.047,w(o-.03),5)),f(new Y(new pe(.205,.19,.12,48),m)),c.children[c.children.length-1].position.set(e,i+.47,h);const T=new Y(new xe(.192,.012,10,48),x);T.rotation.x=Math.PI/2,T.position.set(e,i+.535,h),f(T),f(new Y(new pe(.19,.19,.025,48),g)).position.set(e,i+.535,h);for(const[C,R]of[[-.14,-.12],[.14,-.12],[-.14,.12],[.14,.12]]){const M=e+C,S=w(a+R);f(Le([M,i+.01,S],[M-C*.12,i+.43,S-R*.12],.022,.014,m,14)),f(Et(.022,.035,x,M,i+.02,S,14))}return c}function ix(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=["#9a826b","#a08a72","#927a64","#a58d73","#988069","#9f866c","#947c65","#a18970"];let i=733;const o=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let a=0;a<8;a+=1){const c=a*64;t.fillStyle=e[a],t.fillRect(c,0,64,512);for(let d=0;d<65;d+=1){const l=c+o()*64,h=(o()-.5)*12;t.beginPath(),t.moveTo(l,-10),t.bezierCurveTo(l+h,150,l-h,340,l+h*.3,522),t.strokeStyle=o()>.45?"#5c4938":"#c6b094",t.globalAlpha=.035+o()*.075,t.lineWidth=.4+o()*1.1,t.stroke()}t.globalAlpha=.42,t.fillStyle="#4b3b2e",t.fillRect(c,0,1,512);for(let d=0;d<3;d+=1){const l=(d*197+a*71)%512;t.fillRect(c,l,64,1)}}t.globalAlpha=1;const s=new Bn(n);return s.colorSpace=Ie,s.wrapS=s.wrapT=Mn,s.repeat.set(4,4),s.anisotropy=8,s}const Bh=[];let Pd=0;const lc=new Ui,Dd=new Map;function ox(n){const t=Dd.get(n)||0;return Dd.set(n,t+1),t===0?n:`${n}（${t+1}）`}function Yl(n,t){if(!n||!t)return n;Pd+=1;const e=Object.assign({},t,{category:t.category||"other",name:ox(t.name)});n.updateWorldMatrix(!0,!0),lc.setFromObject(n);const i=lc.getSize(new U),o=lc.getCenter(new U);return n.userData.tag=Object.assign({id:`F${String(Pd).padStart(2,"0")}`},e,{size:{w:i.x,h:i.y,d:i.z},center:{x:o.x,y:o.y,z:o.z},cloneMaterials:()=>{n.traverse(s=>{s.isMesh&&!s.userData._matCloned&&!s.userData.tagbox&&(s.material=s.material.clone(),s.userData._matCloned=!0)})}}),Bh.push(n),n}function ie(n,t){return Yl(n,{...t,category:t.category||"furniture"})}function di(n,t){return Yl(n,{...t,category:t.category||"other"})}function Se(n,t,e){const i=new At;return i.name=e.name,n.add(i),t(i),Yl(i,{...e,category:e.category||"furniture"})}const sx=new us({transparent:!0,opacity:0,depthWrite:!1});function Nr(n,t,e,i,o,s,a){const c=new Y(new Je(o,s,a),sx);return c.position.set(t,e,i),c.renderOrder=-1,c.userData.tagbox=!0,c.castShadow=!1,c.receiveShadow=!1,n.add(c),n}function rx(){return Bh}function ax(n){const t=Nn("fine_grained_wood",{repeat:[4,4],color:16777215,normalScale:.22,roughness:.68,useColorMap:!1,envMapIntensity:.85});t.map=ix(),t.bumpMap=t.map,t.bumpScale=.004;const e=document.createElement("canvas");e.width=512,e.height=512;const i=e.getContext("2d");i.fillStyle="#f2f0ec",i.fillRect(0,0,512,512);let o=137;const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let p=0;p<38;p+=1){const v=s()*512,b=s()*512,y=(s()-.5)*280,A=(s()-.5)*280,T=.015+s()*.04;i.strokeStyle=s()>.6?"#b8b0a4":s()>.5?"#8c8478":"#cfc8bc",i.globalAlpha=T,i.lineWidth=.8+s()*5,i.beginPath(),i.moveTo(v,b),i.bezierCurveTo(v+y*.3,b+A*.3,v+y*.7,b-A*.2,v+y,b+A),i.stroke()}i.globalAlpha=1;for(let p=0;p<60;p+=1)i.fillStyle="#e8e5e0",i.globalAlpha=.04+s()*.06,i.beginPath(),i.ellipse(s()*512,s()*512,4+s()*18,3+s()*12,s()*3.14,0,6.28),i.fill();i.globalAlpha=1;const a=new Bn(e);a.colorSpace=Ie,a.wrapS=a.wrapT=Mn,a.repeat.set(2,2),a.anisotropy=8;const c=new Ee({map:a,color:16118767,roughness:.18,metalness:.02,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1.2,bumpMap:a,bumpScale:.001}),d=Nn("concrete_floor_03",{repeat:[4,4],color:14475999,normalScale:.4,roughness:.82}),l=new Ee({color:13222322,roughness:.94,sheen:.55,sheenRoughness:.6,sheenColor:new Yt(16775144)});je(l,{normalScale:.35,rough:!0,repeat:[3,3]});const h=new Ee({color:7306619,roughness:.92,sheen:.6,sheenRoughness:.55,sheenColor:new Yt(14674148)});je(h,{normalScale:.35,rough:!0,repeat:[3,3]});const u=new Ee({color:15657439,roughness:.97,sheen:.45,sheenRoughness:.7,sheenColor:new Yt(16777215)});je(u,{normalScale:.3,rough:!0,repeat:[3,3]});const f=new Ee({color:8416084,roughness:.58,clearcoat:.4,clearcoatRoughness:.5});je(f,{normalScale:.25,rough:!0,repeat:[2,2]});const m=new St({color:11450296,roughness:.22,metalness:.9});je(m,{rough:!0,repeat:[2,2]});const g=new St({color:2106920,roughness:.32,metalness:.35});je(g,{normalScale:.15,rough:!0,repeat:[2,2]});const x=new Ee({color:15987437,roughness:.5,clearcoat:.6,clearcoatRoughness:.28});je(x,{normalScale:.12,rough:!0,repeat:[2,2]});const _=new St({color:3235408,roughness:.85});return je(_,{grunge:1,normalScale:.3,rough:!0,repeat:[2,2]}),{...n,floor:t,marble:c,tile:d,fabric:l,fabricDark:h,linen:u,leather:f,metal:m,black:g,white:x,green:_,light:new St({color:16774104,emissive:16767386,emissiveIntensity:.42})}}function Ql(n,t,e,i,o,s,a,c=null){const d=new Je(i-e,r(14),s-o),l=new Y(d,c?[c,c,t,c,c,c]:t);if(l.position.set((e+i)/2,a-r(7),w((o+s)/2)),l.castShadow=!0,l.receiveShadow=!0,n.add(l),c){const h=a-r(14),u=Math.min(-r(45),h-r(14));n.add(k(i-e,h-u,s-o,c,(e+i)/2,(h+u)/2,w((o+s)/2)))}}function t0(n,t,e,i={}){const{stairOpening:o=!1,bathroomDrop:s=!1,serviceRoom:a=!1,foundation:c=!1,northAnteroom:d=!1,northAnteroomFrom:l=r(1100)}=i,h=(u,f,m,g,x,_=e)=>Ql(n,u,f,m,g,x,_,c?t.plinth:null);h(t.floor,fe[2],fe[4],we.A,we.C),h(t.floor,fe[3],fe[4],we.C,we.E),h(s?t.tile:t.floor,fe[1],fe[3],we.C,we.E,s?e-r(40):e),h(t.floor,fe[1],fe[3],we.E,we.F),h(t.floor,fe[3],fe[4],we.E,we.F),h(t.floor,fe[2],fe[4],we.F,we.G),h(t.floor,fe[4],r(800),we.A,r(442)),h(t.floor,fe[4],fe[7],r(442),r(922)),h(t.floor,fe[7],fe[8],r(292),r(922)),h(t.floor,fe[4],fe[5],r(922),d?l:we.G),d&&h(t.tile,fe[4],fe[5],l,we.G,e-r(40)),h(s?t.tile:t.floor,fe[4],fe[5],we.G,we.H,s?e-r(40):e),o?h(t.floor,fe[5],r(982),r(1312),we.H):h(t.floor,fe[5],r(982),r(922),we.H),h(a?t.tile:t.floor,fe[7],fe[8],r(922),we.H,a?e-r(5):e)}function dc(n,t,e,i,o=0,s=2.5,a=3){const c=new At;c.add(ht(s,.24,.9,.035,n.fabricDark,0,.28,0,4)),c.add(ht(s,.65,.2,.05,n.fabricDark,0,.66,-.38,4)),c.add(ht(.18,.52,.9,.055,n.fabricDark,-s/2+.09,.49,0,4)),c.add(ht(.18,.52,.9,.055,n.fabricDark,s/2-.09,.49,0,4));for(const l of[-s/2+.09,s/2-.09])c.add(ht(.2,.04,.92,.018,n.leather,l,.77,0,3));c.add(ht(s,.05,.23,.02,n.leather,0,1,-.38,3));const d=(s-.42)/a;for(let l=0;l<a;l+=1){const h=-s/2+.21+d*(l+.5);c.add(ht(d-.025,.14,.65,.05,n.fabric,h,.47,.06,4));const u=ht(d-.04,.42,.15,.06,n.fabric,h,.75,-.28,4);u.rotation.x=-.12,c.add(u)}for(const l of[-1,1]){const h=ht(.3,.3,.11,.04,n.leather,l*(s/2-.36),.7,-.14,4);h.rotation.z=l*.18,c.add(h)}for(const l of[-s/2+.16,s/2-.16])for(const h of[-.3,.3])c.add(Le([l,.01,h],[l,.16,h],.02,.025,n.dark,14));return c.position.set(t,i,w(e)),c.rotation.y=o,c}function cx(n,t,e,i,o=0){const s=new At,a=new St({color:15656406,roughness:.36}),c=new St({color:14273465,roughness:.78}),d=new St({color:12163682,roughness:.25,metalness:.78});s.add(ht(.416,.08,.416,.025,a,0,.384,0,5)),s.add(ht(.37,.055,.37,.035,c,0,.447,0,6)),s.add(ht(.34,.47,.075,.035,a,0,.63,-.17,6)),s.add(ht(.29,.37,.025,.025,c,0,.66,-.212,6)),s.add(ht(.38,.045,.08,.025,a,0,.87,-.17,6));const l=new Y(new de(.045,18,12),d);l.scale.set(1.6,.55,.3),l.position.set(0,.87,-.22),s.add(l);for(const[u,f]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])s.add(Le([u,.012,f],[u*.86,.37,f*.86],.018,.026,a,16)),s.add(Et(.02,.04,d,u,.02,f,14));const h=[[-.178,.478,-.178],[.178,.478,-.178],[.178,.478,.178],[-.178,.478,.178]].map(u=>new U(...u));return s.add(new Y(new vn(new Cn(h,!0),48,.004,8,!0),d)),s.position.set(t,i,w(e)),s.rotation.y=o,s}function Qr(n,t={}){const{textureBase:e="#6b4b38",wood:i=14274501,darkWood:o=11049355,raisedWood:s=14669259,doorWood:a=12891816,roughness:c=.46,clearcoat:d=.12}=t,l=document.createElement("canvas");l.width=512,l.height=512;const h=l.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,512);let u=417;const f=()=>(u=u*16807%2147483647,(u-1)/2147483646);for(let x=0;x<520;x+=1){const _=f()*512,p=(f()-.5)*26;h.beginPath(),h.moveTo(_,-16),h.bezierCurveTo(_+p,130,_-p*.6,340,_+p*.25,528),h.strokeStyle=f()>.5?"#2a1c13":"#a9886c",h.globalAlpha=.012+f()*.035,h.lineWidth=.35+f()*1.4,h.stroke()}for(let x=0;x<22;x+=1){const _=f()*512,p=(f()-.5)*60;h.beginPath(),h.moveTo(_,-20),h.bezierCurveTo(_+p,140,_-p*.5,360,_+p*.2,532),h.strokeStyle=x%3===0?"#a9886c":"#33231a",h.globalAlpha=.014+f()*.026,h.lineWidth=1.5+f()*4,h.stroke()}for(let x=0;x<120;x+=1){const _=f()*512,p=f()*512;h.beginPath(),h.moveTo(_,p),h.lineTo(_+(f()-.5)*2,p+3+f()*12),h.strokeStyle="#1d130d",h.globalAlpha=.025+f()*.045,h.lineWidth=.45+f()*.7,h.stroke()}h.globalAlpha=1;const m=new Bn(l);m.colorSpace=Ie,m.wrapS=m.wrapT=Mn,m.repeat.set(1.5,1),m.anisotropy=n.wood.map.anisotropy;const g=(x,_,p=!1)=>{const v=new Ee({color:x,map:m,normalMap:n.wood.normalMap,normalScale:new Rt(.14,.14),roughnessMap:n.wood.roughnessMap,roughness:_,metalness:0,envMapIntensity:.9,clearcoat:d,clearcoatRoughness:.52,bumpMap:m,bumpScale:.005});return p&&(v.map=m.clone(),v.map.center.set(.5,.5),v.map.rotation=Math.PI/2,v.map.repeat.set(1,1.5),v.bumpMap=v.map),v};return{wood:g(i,c),darkWood:g(o,c+.06),raisedWood:g(s,c-.04,!0),doorWood:g(a,c+.02,!0)}}function Id(n,t,e,i,o=0){const s=new At,a=n.wood,c=n.darkWood||n.dark,d=n.raisedWood||a,l=.336,h=(v,b,y=a,A=56,T=16)=>{const C=new Cn(v.map(R=>new U(...R)));return new Y(new vn(C,A,b,T,!1),y)},u=(v=1)=>{const b=.224*v,y=-.203*v,A=.112*v,T=.224*v,C=.098*v,R=new yn;return R.moveTo(-b,y),R.lineTo(b,y),R.lineTo(b,A),R.quadraticCurveTo(b,T,C,T),R.lineTo(-C,T),R.quadraticCurveTo(-b,T,-b,A),R.closePath(),R},f=new Y(new ei(u(),{depth:.049,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:28}),a);f.rotation.x=-Math.PI/2,f.position.y=l-.0245,f.castShadow=!0,f.receiveShadow=!0,s.add(f);const m=new Y(new ei(u(.92),{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3,curveSegments:28}),d);m.rotation.x=-Math.PI/2,m.position.y=l+.028,s.add(m),s.add(ht(.392,.049,.018,.006,c,0,l-.05,-.175)),s.add(ht(.413,.049,.018,.006,c,0,l-.05,.186));for(const v of[-.2,.2])s.add(ht(.018,.049,.35,.006,c,v,l-.05,0));for(const v of[-1,1]){for(const b of[-1,1])s.add(Le([v*.21,.02,b*.182],[v*.2,l-.021,b*.165],.024,.02,a,20));s.add(Le([v*.2,.105,-.168],[v*.2,.105,.168],.008,.008,c,14))}s.add(Le([-.2,.119,.168],[.2,.119,.168],.011,.011,a,16)),s.add(Le([-.2,.091,-.168],[.2,.091,-.168],.009,.009,c,14)),s.add(h([[-.175,l-.042,.2],[-.105,l-.091,.2],[0,l-.105,.2],[.105,l-.091,.2],[.175,l-.042,.2]],.01,d,48));const g=[[.231,.56,.175],[.259,.588,.056],[.245,.63,-.119],[.175,.679,-.217],[0,.714,-.252],[-.175,.679,-.217],[-.245,.63,-.119],[-.259,.588,.056],[-.231,.56,.175]];s.add(h(g,.024,a,96));for(const v of[-1,1]){const b=new Y(new de(.024,24,16),a);b.position.set(v*.231,.56,.175),s.add(b),s.add(h([[v*.189,l+.014,.154],[v*.21,.441,.168],[v*.231,.56,.175]],.018)),s.add(h([[v*.189,l+.014,-.14],[v*.21,.504,-.161],[v*.224,.658,-.175]],.019)),s.add(h([[v*.203,l+.021,.014],[v*.224,.469,.01],[v*.252,.602,-.014]],.013,c))}const x=new yn;x.moveTo(-.07,0),x.bezierCurveTo(-.091,.084,-.06,.189,-.084,.301),x.quadraticCurveTo(0,.336,.084,.301),x.bezierCurveTo(.06,.189,.091,.084,.07,0),x.closePath();const _=new Y(new ei(x,{depth:.018,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:3,curveSegments:32}),d);_.position.set(0,l+.01,-.172),_.rotation.x=-.11,s.add(_);const p=new Y(new xe(.039,.006,12,40),c);return p.scale.y=1.35,p.position.set(0,.553,-.144),s.add(p),s.position.set(t,i,w(e)),s.rotation.y=o,s}function lx(n,t,e){const s=new At;t.add(s);const a=new St({color:15656406,roughness:.34}),c=new St({color:13877933,roughness:.42}),d=new St({color:12163682,roughness:.24,metalness:.8}),l=new St({color:15196115,roughness:.25});s.add(Et(.78,.08,l,11.6,e+.765,w(5.9),112));const h=new Y(new xe(.758,.016,14,112),d);h.rotation.x=Math.PI/2,h.position.set(11.6,e+.765,w(5.9)),s.add(h);const u=new Y(new xe(.69,.004,10,128),d);u.rotation.x=Math.PI/2,u.position.set(11.6,e+.807,w(5.9)),s.add(u),s.add(Et(.69,.105,c,11.6,e+.675,w(5.9),96));const f=new Y(new xe(.69,.012,10,96),d);f.rotation.x=Math.PI/2,f.position.set(11.6,e+.625,w(5.9)),s.add(f);const m=new Y(new xe(.704,.008,10,96),a);m.rotation.x=Math.PI/2,m.position.set(11.6,e+.72,w(5.9)),s.add(m);const g=new Y(new zn([[.17,.04],[.23,.075],[.22,.12],[.16,.17],[.125,.24],[.14,.31],[.12,.39],[.15,.48],[.19,.56],[.21,.63],[.19,.7],[.17,.73]].map(([p,v])=>new Rt(p,v)),72),a);g.position.set(11.6,e,w(5.9)),g.castShadow=!0,g.receiveShadow=!0,s.add(g);for(const[p,v]of[[.15,.2],[.13,.41],[.19,.69]]){const b=new Y(new xe(p,.006,10,56),d);b.rotation.x=Math.PI/2,b.position.set(11.6,e+v,w(5.9)),s.add(b)}for(let p=0;p<4;p+=1){const v=p*Math.PI/2+Math.PI/4,b=11.6+Math.sin(v)*.31,y=w(5.9+Math.cos(v)*.31);s.add(Le([11.6+Math.sin(v)*.13,e+.36,w(5.9+Math.cos(v)*.13)],[b,e+.035,y],.065,.038,a,20));const A=new Y(new de(.075,20,12),d);A.scale.set(1.15,.42,.72),A.position.set(b,e+.055,y),s.add(A)}s.add(Et(.42,.018,n.glass,11.6,e+.845,w(5.9),72));const x=new Y(new xe(.42,.006,8,72),d);x.rotation.x=Math.PI/2,x.position.set(11.6,e+.854,w(5.9)),s.add(x),s.add(Et(.055,.13,n.white,11.6,e+.925,w(5.9),32)),s.add(Et(.035,.03,n.white,11.6,e+1.005,w(5.9),32));for(const[p,v,b]of[[.03,.01,.2],[-.04,-.03,-.25],[.01,-.05,.1]]){const y=new Y(new pe(.004,.006,.22,8),n.dark);y.position.set(11.6+p,e+1.12,w(5.9+v)),y.rotation.z=b,s.add(y);const A=new Y(new de(.018,12,10),n.white);A.position.set(11.6+p+Math.sin(b)*.11,e+1.24,w(5.9+v)),s.add(A)}ie(s,{name:"堂屋 · 八仙圆桌",room:"堂屋",floor:"一层",material:"细木圆桌 / 玻璃转盘",desc:"堂屋中心八仙圆桌，独脚柱石座，转盘上供白瓷瓶。"});const _=["北","东北","东","东南","南","西南","西","西北"];for(let p=0;p<8;p+=1){const v=p*Math.PI/4,b=Math.sin(v),y=Math.cos(v);t.add(ie(cx(n,11.6+b*1.1,5.9+y*1.1,e,-v),{name:`堂屋 · 圆桌餐椅 ${_[p]}（${p+1}号）`,room:"堂屋",floor:"一层",material:"细木椅 / 软包座面",desc:"八仙圆桌围合的第 "+(p+1)+" 把餐椅，面心而放。"}))}for(let p=0;p<8;p+=1){const v=p*Math.PI/4,b=Math.sin(v),y=Math.cos(v),A=new At;A.add(Et(.13,.01,n.white,0,.833,0,40)),A.add(Et(.105,.005,n.white,0,.84,0,40)),A.position.set(11.6+b*.52,e,w(5.9+y*.52)),t.add(ie(A,{name:`堂屋 · 圆桌茶盏 ${_[p]}（${p+1}号）`,room:"堂屋",floor:"一层",material:"白瓷 / 叠盏",desc:"八仙圆桌转盘上的第 "+(p+1)+" 只茶盏。"}))}}function dx(n,t,e,i,o){const s=new At,a=new St({color:2435370,roughness:.38,metalness:.72,envMapIntensity:.85}),c=new St({color:4209205,roughness:.3,metalness:.78,envMapIntensity:1}),d=new St({color:1119253,roughness:.28,metalness:.82}),l=new Ee({color:10137522,roughness:.1,metalness:.08,transparent:!0,opacity:.2,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.12,side:He}),h=[new St({color:16757575,emissive:16742942,emissiveIntensity:2.6,roughness:1}),new St({color:16767370,emissive:16757575,emissiveIntensity:3.2,roughness:1}),new St({color:16742958,emissive:16734738,emissiveIntensity:2.2,roughness:1})],u=new St({color:16751164,emissive:16731918,emissiveIntensity:1.8,roughness:1}),f=new St({color:2365973,roughness:.92,emissive:16734738,emissiveIntensity:.3}),m=.62,g=1.36,x=.13,_=.69,p=_-x,v=-m/2-.014;s.add(ht(.7,.13,1.48,.014,a,0,.065,0,3)),s.add(ht(.68,.018,1.46,.005,d,0,.131,0,2)),s.add(k(m,.035,g,a,0,x+.0175,0)),s.add(k(m,.035,g,a,0,_-.0175,0)),s.add(k(.024,p-.04,g,a,m/2-.012,(x+_)/2,0));for(const ut of[-m/2+.018,m/2-.018])for(const j of[-g/2+.018,g/2-.018])s.add(ht(.036,p-.04,.036,.004,a,ut,(x+_)/2,j,2));const b=.425;for(const ut of[-.44,.44])s.add(ht(.035,.43,.035,.005,d,v,b,ut,2));for(const ut of[.2275,.6225])s.add(ht(.035,.035,.92,.005,d,v,ut,0,2));const y=k(.006,.36,.85,l,v+.006,b,0);y.castShadow=!1,y.receiveShadow=!1,s.add(y);for(const ut of[-.405,.405])for(const j of[.245,.605]){const ft=new Y(new de(.008,10,8),n.brass);ft.position.set(v-.021,j,ut),s.add(ft)}s.add(ht(.008,.006,.78,.002,n.brass,v-.02,.655,0,2)),s.add(ht(.035,.065,.92,.004,a,v,.1775,0,2));const A=Et(.009,.3,d,v-.042,.18,0,12);A.rotation.x=Math.PI/2,s.add(A);for(const ut of[-.11,.11]){const j=Et(.007,.035,d,v-.025,.18,ut,10);j.rotation.z=Math.PI/2,s.add(j)}s.add(Et(.012,.15,d,v-.06,.43,-.41,16));for(const ut of[.37,.49]){const j=Et(.008,.045,d,v-.038,ut,-.41,12);j.rotation.z=Math.PI/2,s.add(j)}for(const ut of[.28,.57])s.add(Et(.014,.07,d,v-.012,ut,.41,16));for(const ut of[-1,1]){const j=ut*(g/2+.004),ft=k(.4,.245,.006,l,-.01,b,j);ft.castShadow=!1,ft.receiveShadow=!1,s.add(ft);for(const lt of[b-.14,b+.14])s.add(ht(.47,.035,.025,.004,d,-.01,lt,j,2));for(const lt of[-.215,.195])s.add(ht(.035,.315,.025,.004,d,lt,b,j,2));s.add(k(m-.05,.075,.024,a,0,.1925,j)),s.add(k(m-.05,.065,.024,a,0,.6225,j))}s.add(k(.012,.39,1.25,f,m/2-.03,.415,0)),s.add(k(.5,.018,1.25,f,-.015,.178,0));for(const[ut,j,ft,lt]of[[-.1,.225,-.04,1.05],[.08,.225,.05,.95],[-.02,.28,0,.78]]){const wt=Et(.045,lt,n.wood,ut,j,ft,16);wt.rotation.x=Math.PI/2,s.add(wt)}for(const[ut,j,ft]of[[-.12,-.5,.035],[-.08,.42,.04],[.02,-.3,.038],[.09,.33,.033],[.11,-.06,.036],[.04,.12,.034]]){const lt=new Y(new de(ft,12,8),u);lt.scale.y=.5,lt.position.set(ut,.198,j),s.add(lt)}const T=[],C=[[-.12,-.5,.8,.24,2],[-.08,-.28,1,.34,0],[0,-.06,1.05,.4,1],[.08,.16,.95,.36,0],[.12,.42,.85,.3,1],[-.04,.5,.8,.26,2],[.02,.28,.9,.32,0]];for(const[ut,j,ft,lt,wt]of C){const K=[new Rt(0,-lt*.5),new Rt(.0465,-lt*.42),new Rt(.075,-lt*.17),new Rt(.06149999999999999,lt*.08),new Rt(.0405,lt*.29),new Rt(.0165,lt*.43),new Rt(0,lt*.5)],Q=new zn(K,18),xt=new At,nt=new Y(Q,h[wt]);nt.castShadow=!1,nt.receiveShadow=!1;const at=new Y(Q,h[wt===2?1:2]);at.scale.set(.48,.68,.48),at.position.y=-lt*.025,at.castShadow=!1,at.receiveShadow=!1,xt.add(nt,at),xt.position.set(ut,.22+lt/2,j),xt.scale.z=ft,xt.userData.baseY=.22,xt.userData.fullHeight=lt,s.add(xt),T.push(xt)}const R=[],M=new de(.005,6,5),S=new us({color:16761975,transparent:!0,opacity:.8,blending:yc,depthWrite:!1});for(let ut=0;ut<7;ut+=1){const j=new Y(M,S.clone());j.position.set(-.12+ut%4*.075,.26+ut%3*.04,-.38+ut*.12),j.userData.phase=ut*.73,j.userData.baseX=j.position.x,j.castShadow=!1,j.receiveShadow=!1,s.add(j),R.push(j)}const D=new ca(16747325,1.5,3.4,2);D.userData.alwaysOn=!0,D.position.set(-.08,.43,0),s.add(D),s.userData.update=ut=>{T.forEach((ft,lt)=>{const wt=ut*(6.5+lt*1.45)+lt*1.9;ft.scale.x=.88+Math.sin(wt)*.14,ft.scale.y=.82+Math.sin(wt*1.35+1.1)*.2,ft.position.y=ft.userData.baseY+ft.userData.fullHeight*ft.scale.y/2,ft.rotation.z=Math.sin(wt*.75)*.07});const j=.82+Math.sin(ut*9.3)*.09+Math.sin(ut*23.7+2)*.05;D.intensity=1.5*j,f.emissiveIntensity=.24+j*.12,u.emissiveIntensity=1.55+Math.sin(ut*5.1)*.24+Math.sin(ut*13.7)*.08,R.forEach(ft=>{const lt=(ut*.42+ft.userData.phase)%1;ft.position.y=.24+lt*.29,ft.position.x=ft.userData.baseX+Math.sin(ut*2.1+ft.userData.phase)*.025,ft.material.opacity=Math.max(0,Math.sin(lt*Math.PI))*.72,ft.scale.setScalar(.55+Math.sin(ut*8+ft.userData.phase)*.22)})},s.add(ht(.867,.04,1.6,.012,c,0,.71,0,3));const z=Et(.012,1.42,d,-.405,.665,0,16);z.rotation.x=Math.PI/2,s.add(z);for(const ut of[-.6,.6]){const j=Et(.01,.09,d,-.365,.665,ut,12);j.rotation.z=Math.PI/2,s.add(j)}for(const ut of[-1,1])s.add(ht(.005,.004,1.42,.001,n.brass,ut*.424,.733,0,2)),s.add(ht(.79,.004,.005,.001,n.brass,0,.733,ut*.785,2));const L=(ut,j)=>{s.add(Et(j,.006,d,-.12,.733,ut,40));for(const ft of[j*.42,j*.7,j*.92]){const lt=new Y(new xe(ft,.003,6,40),c);lt.rotation.x=Math.PI/2,lt.position.set(-.12,.738,ut),s.add(lt)}};L(-.42,.14),L(.1,.115);const F=.22,X=.52,W=ce-r(14),V=W-.73;s.add(Et(.057,V,a,F,.73+V/2,X,32)),s.add(Et(.085,.025,d,F,.7425,X,32)),s.add(Et(.082,.02,d,F,W-.01,X,32));const Z=new Y(new xe(.066,.004,8,32),n.brass);Z.rotation.x=Math.PI/2,Z.position.set(.22,.757,.52),s.add(Z);const rt=new Y(new xe(.063,.003,8,32),n.brass);rt.rotation.x=Math.PI/2,rt.position.set(.22,W-.045,.52),s.add(rt),s.rotation.y=Math.PI/2,s.position.set(e,o,w(i)),t.add(s)}function hx(n,t,e,i,o){const s=Qr(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:d}=s,l={...n,...Qr(n,{textureBase:"#573c2c",wood:14735052,darkWood:11049870,raisedWood:15327447,doorWood:13287348,roughness:.38,clearcoat:.28})};t.add(ht(.85,.085,2.35,.012,a,e,o+.78,w(i),4)),t.add(ht(.8,.028,2.26,.008,c,e,o+.735,w(i))),t.add(ht(.77,.018,2.25,.006,d,e,o+.831,w(i)));for(const j of[-.405,.405])t.add(ht(.018,.022,2.28,.006,c,e+j,o+.812,w(i))),t.add(ht(.035,.12,2.04,.012,c,e+j*.82,o+.66,w(i))),t.add(ht(.018,.018,1.94,.006,d,e+j*.84,o+.625,w(i)));for(const j of[-1,1])t.add(ht(.68,.12,.035,.012,c,e,o+.66,w(i+j)));for(const j of[-.32,.32]){for(const ft of[-1,1])t.add(Le([e+j*1.08,o+.03,w(i+ft*1.03)],[e+j*.96,o+.735,w(i+ft*.97)],.036,.028,a,20)),t.add(Le([e+j,o+.53,w(i+ft*.96)],[e+j,o+.69,w(i+ft*.79)],.017,.017,d,12));t.add(Le([e+j*1.08,o+.17,w(i-1.02)],[e+j*1.08,o+.17,w(i+1.02)],.018,.018,a,16))}for(const j of[-1,1])t.add(Le([e-.346,o+.17,w(i+j*1.02)],[e+.346,o+.17,w(i+j*1.02)],.018,.018,a,16));for(const j of[-.63,0,.63])t.add(Id(l,e+.76,i+j,o,-Math.PI/2));t.add(Id(l,e-.67,i,o,Math.PI/2));const h=new Ee({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),u=new Ee({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),f=new St({color:12558440,roughness:.56}),m=new St({color:2302754,roughness:.46}),g=new St({color:4862756,roughness:.5}),x=new Ee({color:8068906,roughness:.22,clearcoat:1,clearcoatRoughness:.2}),_=(j,ft,lt=48)=>new Y(new zn(j.map(([wt,ot])=>new Rt(wt,ot)),lt),ft),p=new At;p.position.set(e,o+.84,w(i)),t.add(p),p.add(ht(.34,.018,.5,.006,m,0,.009,0,3));for(const[j,ft,lt,wt]of[[.02,.5,.16,0],[.02,.5,-.16,0],[.3,.02,0,-.24],[.3,.02,0,.24]])p.add(ht(j,.022,ft,.006,m,lt,.024,wt));for(let j=0;j<12;j+=1)p.add(ht(.019,.007,.44,.003,f,.132-j*.024,.028,0,2));const v=new At;v.position.set(.03,.032,-.12),p.add(v),v.add(_([[0,0],[.044,0],[.049,.004],[.057,.018],[.062,.042],[.057,.066],[.043,.086],[.034,.094]],h));const b=new Y(new de(.035,36,14,0,Math.PI*2,0,Math.PI/2),h);b.scale.y=.5,b.position.y=.094,v.add(b);const y=new Y(new xe(.0345,.0012,6,36),u);y.rotation.x=Math.PI/2,y.position.y=.096,v.add(y),v.add(Et(.004,.007,u,0,.106,0,14));const A=new Y(new de(.0075,18,12),x);A.position.y=.115,v.add(A),v.add(new Y(new vn(new Cn([new U(0,.03,-.05),new U(0,.04,-.072),new U(0,.058,-.09)]),24,.0085,10,!1),h)),v.add(new Y(new vn(new Cn([new U(0,.062,.058),new U(0,.135,.05),new U(0,.168,0),new U(0,.135,-.05),new U(0,.062,-.058)]),48,.0024,8,!1),u));const T=new At;T.position.set(-.095,.032,-.055),p.add(T),T.add(_([[0,0],[.026,0],[.03,.004],[.036,.02],[.038,.04],[.033,.052],[.031,.056]],h));const C=new Y(new xe(.0315,.0011,6,32),u);C.rotation.x=Math.PI/2,C.position.y=.057,T.add(C),T.add(new Y(new vn(new Cn([new U(0,.048,-.034),new U(0,.046,-.054),new U(0,.028,-.058),new U(0,.018,-.038)]),24,.005,8,!1),g));const R=[[0,0],[.013,0],[.017,.002],[.022,.007],[.026,.018],[.0275,.028],[.025,.029],[.0235,.019],[.02,.009],[0,.007]];for(const[j,ft]of[[.08,-.08],[.08,.03],[.08,.14],[-.03,-.08],[-.03,.03],[-.03,.14]]){const lt=_(R,h,40);lt.position.set(j,.032,ft),p.add(lt);const wt=new Y(new xe(.0268,.0011,6,32),u);wt.rotation.x=Math.PI/2,wt.position.set(j,.0605,ft),p.add(wt)}const M=new At;M.position.set(e,o+.84,w(i+.82)),t.add(M);const S=new Ee({color:4542036,roughness:.42,clearcoat:.35,clearcoatRoughness:.4});M.add(ht(.24,.07,.34,.012,S,0,.043,0,3)),M.add(ht(.262,.016,.362,.006,S,0,.084,0,3));for(const[j,ft]of[[-.09,-.13],[-.09,.13],[.09,-.13],[.09,.13]])M.add(ht(.052,.016,.052,.006,S,j,.008,ft,2));const D=new St({color:5269050,roughness:.96});M.add(ht(.22,.016,.318,.005,D,0,.081,0,3));for(const[j,ft,lt]of[[-.05,-.09,.04],[.05,.08,.034],[-.07,.02,.03]]){const wt=new Y(new de(lt,14,10),D);wt.scale.y=.35,wt.position.set(j,.088,ft),M.add(wt)}const z=new St({color:4864558,roughness:.92}),L=(j,ft,lt=28)=>new Y(new vn(new Cn(j.map(wt=>new U(...wt))),lt,ft,12,!1),z),F=[[0,.095,.015],[-.008,.15,0],[0,.198,.032],[-.008,.252,.004],[0,.303,-.018],[-.004,.358,.01]];M.add(L(F.slice(0,3),.032,40)),M.add(L(F.slice(2,5),.021,36)),M.add(L(F.slice(4),.013,28)),M.add(L([[-.004,.165,0],[-.02,.196,-.075],[-.022,.234,-.118]],.012,28)),M.add(L([[0,.205,.031],[0,.232,.09],[0,.26,.124]],.011,28)),M.add(L([[-.008,.252,.004],[.03,.288,-.052],[.046,.306,-.066]],.0085,24)),M.add(L([[-.008,.252,.004],[-.05,.278,.05],[-.06,.294,.062]],.0085,24)),M.add(L([[0,.303,-.018],[0,.34,.022]],.0072,16));let X=233;const W=()=>(X=X*16807%2147483647,(X-1)/2147483646),V=[new St({color:15987436,roughness:.92,flatShading:!0}),new St({color:15198945,roughness:.92,flatShading:!0})],Z=new St({color:8361571,roughness:.9,flatShading:!0}),rt=(j,ft,lt,wt,ot,K)=>{for(let Q=0;Q<K;Q+=1){const xt=W()*Math.PI*2,nt=Math.sqrt(W()),at=.021+W()*.017,Ct=new Y(new li(at,1),V[Q%2]);Ct.position.set(j+Math.cos(xt)*wt*nt,ft+(W()-.5)*.026,lt+Math.sin(xt)*ot*nt),Ct.scale.set(1,.7,1),Ct.castShadow=!0,M.add(Ct)}};rt(-.022,.246,-.12,.056,.078,10),rt(0,.272,.122,.058,.072,10),rt(0,.362,0,.07,.086,13),rt(.048,.312,-.062,.05,.062,8),rt(-.062,.3,.058,.05,.06,8),rt(-.05,.246,-.018,.046,.052,7);for(const[j,ft,lt]of[[-.032,.246,-.168],[-.014,.276,.17],[-.078,.338,.03],[.028,.332,-.104],[.036,.238,.07],[-.088,.288,-.02]]){const wt=new Y(new li(.026,1),Z);wt.position.set(j,ft,lt),wt.scale.y=.62,wt.castShadow=!0,M.add(wt)}const ut=new St({color:9145220,roughness:.9,flatShading:!0});for(const[j,ft,lt]of[[-.06,.12,.024],[-.045,-.115,.02]]){const wt=new Y(new kl(lt,0),ut);wt.position.set(j,.091,ft),wt.rotation.set(j*7,ft*9,j*3),M.add(wt)}}function ux(n,t,e,i,o){const s=Qr(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:d}=s,l=new At;l.position.set(e,o,w(i)),t.add(l);const h=.32,u=2,f=.405,m=2;l.add(k(h-.03,.06,u-.03,c,0,.03,0)),l.add(ht(h,.32,u,.008,a,0,.22,0,3)),l.add(ht(h+.03,.025,u+.03,.006,c,0,f-.0125,0,2));for(const z of[-.75,-.25,.25,.75])l.add(ht(.012,.28,.46,.004,d,h/2+.005,.22,z,2)),l.add(Et(.011,.03,n.brass,h/2+.02,.22,z+.17,12));for(const z of[-.986,u/2-.014])l.add(ht(h,m-f,.028,.006,a,0,(f+m)/2,z,3));l.add(k(.016,m-f,u-.056,d,-h/2+.008,(f+m)/2,0)),l.add(ht(h+.05,.045,u+.05,.008,c,0,m+.0225,0,3));const g=[.72,1.06,1.4,1.72];for(const z of g)l.add(ht(h-.02,.022,u-.05,.004,a,0,z,0,2));for(const z of[-.5,0,.5])l.add(ht(h-.03,m-f-.02,.026,.005,a,0,(f+m)/2,z,2));for(const[z,L,F]of[[-.25,f,.72],[.25,1.06,1.4],[-.75,1.4,1.72],[.75,.72,1.06]])l.add(ht(h-.03,F-L,.024,.005,a,0,(L+F)/2,z,2));const x=new Ee({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),_=new Ee({color:9413516,roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.9}),p=new St({color:4864558,roughness:.62}),v=new St({color:15196112,roughness:.92}),b=new Ee({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),y=new St({color:15920352,roughness:.95}),A=(z,L,F,X=.042,W=.13)=>{const V=new At;V.position.set(.01,L,z),l.add(V),V.add(Et(X,W,F,0,W/2,0,20)),V.add(Et(X*.98,.012,F,0,W-.004,0,20)),V.add(Et(X*1.04,.014,b,0,W+.011,0,20)),V.add(Et(.008,.012,b,0,W+.024,0,10)),V.add(k(.002,.05,.036,y,X+.001,W*.52,0))},T=(z,L,F=x)=>{const X=new Y(new pe(.027,.019,.038,20),F);X.position.set(.01,L+.019,z),l.add(X);const W=new Y(new xe(.0268,.0011,6,24),b);W.rotation.x=Math.PI/2,W.position.set(.01,L+.038,z),l.add(W)},C=(z,L,F=.062)=>{const X=new At;X.position.set(.01,L,z),l.add(X);const W=new Y(new de(F,24,16),x);W.scale.y=.76,W.position.y=F*.76,W.castShadow=!0,X.add(W),X.add(Et(F*.52,.011,x,0,F*1.52-.004,0,20)),X.add(Et(.007,.014,b,0,F*1.52+.006,0,12));const V=Et(.008,.07,x,F*.92,F*.9,0,10);V.rotation.z=-Math.PI/3.2,X.add(V);const Z=new Y(new xe(F*.72,.0035,8,24,Math.PI),b);Z.position.y=F*1.5,X.add(Z)},R=(z,L)=>{const F=new At;F.position.set(.01,L,z),l.add(F);const X=new Y(new pe(.052,.032,.05,20),x);X.position.y=.025,F.add(X);const W=new Y(new de(.05,20,10,0,Math.PI*2,0,Math.PI/2),_);W.scale.y=.42,W.position.y=.05,F.add(W),F.add(Et(.009,.018,_,0,.085,0,12))},M=(z,L,F=1)=>{for(let X=0;X<F;X+=1){const W=Et(.055,.024,v,.01,L+.012+X*.026,z,24);l.add(W),l.add(k(.112,.003,.008,new St({color:9383727,roughness:.8}),.01,L+.024+X*.026,z))}},S=(z,L)=>{l.add(ht(.2,.012,.16,.004,c,.01,L+.006,z,2)),C(z,L+.012,.05),T(z-.062,L+.012),T(z+.062,L+.012)},D=(z,L,F=.1,X=.12)=>{l.add(ht(.13,X,F,.004,d,.005,L+X/2,z,2)),l.add(k(.002,.05,F*.6,y,.071,L+X*.55,z)),l.add(Et(.009,.02,b,.02,L+X+.008,z,12))};A(-.85,f,p),A(-.72,f,x),A(-.6,f,p),M(-.15,f,3),S(.25,f),T(.62,f),T(.72,f),T(.82,f),A(-.72,.7325,x),A(-.58,.7325,p),M(-.2,.7325,2),C(.3,.7325),T(.68,.7325),T(.78,.7325),R(-.75,1.0725),A(.13,1.0725,p),A(.4,1.0725,x),T(.72,1.0725),D(-.9,1.4125),D(-.6,1.4125),C(.3,1.4125,.055),T(.75,1.4125),A(-.3,1.7325,x),A(-.16,1.7325,p),M(.3,1.7325,1),T(.72,1.7325),T(.82,1.7325)}function fx(n,t,e,i){const o=document.createElement("canvas");o.width=512,o.height=512;const s=o.getContext("2d");s.fillStyle="#9a8d7b",s.fillRect(0,0,512,512);let a=733;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<9e3;h+=1)s.fillStyle=c()>.5?"rgba(255, 248, 234, 0.07)":"rgba(62, 54, 42, 0.07)",s.fillRect(c()*512,c()*512,1.3,1.3);for(let h=0;h<512;h+=3)s.fillStyle=h%6===0?"rgba(255, 250, 240, 0.05)":"rgba(58, 50, 40, 0.04)",s.fillRect(h,0,1,512);s.strokeStyle="#776b59",s.lineWidth=34,s.strokeRect(34,34,444,444),s.strokeStyle="#615645",s.lineWidth=3,s.strokeRect(60,60,392,392),s.strokeStyle="rgba(104, 93, 77, 0.7)",s.lineWidth=10,s.strokeRect(80,80,352,352);const d=new Bn(o);d.colorSpace=Ie,d.anisotropy=8;const l=new Y(new Je(3.4,.012,3.4),new St({map:d,roughness:.97}));l.position.set(t,i+.006,w(e)),l.receiveShadow=!0,n.add(l)}function px(n,t,e,i){const o=new At,s=new Ee({color:7960687,roughness:.55,clearcoat:.18,clearcoatRoughness:.5}),a=new Y(new pe(.235,.195,.32,48),s);a.position.y=.16,a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=new Y(new pe(.248,.242,.028,48),s);c.position.y=.334,o.add(c);const d=new Y(new pe(.222,.214,.02,40),new St({color:3878436,roughness:.96}));d.position.y=.348,o.add(d);const l=new St({color:5599295,roughness:.95});for(const[x,_,p]of[[-.1,.05,.05],[.08,-.06,.045],[.02,.1,.038]]){const v=new Y(new de(p,14,10),l);v.scale.y=.3,v.position.set(x,.356,_),o.add(v)}const h=new St({color:5193518,roughness:.93}),u=(x,_,p=32)=>new Y(new vn(new Cn(x.map(v=>new U(...v))),p,_,12,!1),h),f=[[.02,.35,0],[.055,.52,.02],[.01,.7,-.01],[-.055,.88,.01],[-.02,1.06,0],[.045,1.2,.01],[.02,1.32,0]];o.add(u(f.slice(0,4),.048,40)),o.add(u(f.slice(2,6),.032,40)),o.add(u(f.slice(4),.02,32)),o.add(u([[.055,.52,.02],[.15,.58,.03],[.24,.64,.02]],.017,28)),o.add(u([[.01,.7,-.01],[-.13,.76,-.02],[-.22,.82,-.01]],.015,28)),o.add(u([[-.055,.88,.01],[.1,.92,.02],[.21,.96,.01]],.014,28)),o.add(u([[-.02,1.06,0],[-.14,1.1,.01],[-.2,1.14,0]],.012,26)),o.add(u([[.045,1.2,.01],[.14,1.24,0],[.18,1.28,0]],.011,24)),o.add(u([[.02,1.32,0],[-.04,1.38,.01]],.009,20));const m=[new St({color:3887924,roughness:.93,flatShading:!0}),new St({color:4809792,roughness:.93,flatShading:!0})],g=(x,_,p,v,b)=>{for(let y=0;y<6;y+=1){const A=new Y(new li(1,1),m[b]),T=y*1.1+x*5;A.position.set(x+Math.cos(T)*v*.52,_+(y%3-1)*v*.17,p+Math.sin(T)*v*.44),A.scale.set(v*.7,v*.34,v*.6),A.castShadow=!0,o.add(A)}};return g(.25,.64,.02,.15,0),g(-.23,.8,-.01,.14,1),g(.08,.85,.06,.1,0),g(.22,.96,.01,.14,0),g(-.19,1.1,.01,.13,1),g(-.02,1.14,-.06,.1,0),g(.19,1.24,0,.12,0),g(.02,1.38,.01,.12,1),g(-.08,1.3,.06,.1,0),g(.03,1.48,-.01,.09,1),o.position.set(t,i,w(e)),o}function mx(n,t,e,i,o){const l=new At,{wood:h,darkWood:u,raisedWood:f,doorWood:m}=Qr(n,{textureBase:"#6a4633",wood:14471108,darkWood:11180684,raisedWood:15129295,doorWood:13482923,roughness:.44,clearcoat:.22}),g=new Ee({color:12952421,metalness:.88,roughness:.24,envMapIntensity:1.5,clearcoat:.18,clearcoatRoughness:.22}),x=new Ee({color:6705207,metalness:.82,roughness:.34,envMapIntensity:1.25}),_=new Ee({color:15261645,roughness:.18,clearcoat:.85,clearcoatRoughness:.12}),p=new St({color:9979181,roughness:.76}),v=new de(1,10,6),b=(nt,at=.008,Ct=f)=>{const Xt=new Cn(nt.map(N=>new U(...N)));return new Y(new vn(Xt,20,at,7,!1),Ct)},y=(nt,at,Ct,Xt,N=f,B=1)=>{const J=new Y(v,N);return J.scale.set(.032*B,.014*B,.007*B),J.position.set(nt,at,Ct),J.rotation.z=Xt,J},A=(nt,at,Ct,Xt,N,B,J)=>{const O=new yn;O.moveTo(-nt/2+.012,-at/2),O.lineTo(nt/2-.012,-at/2),O.quadraticCurveTo(nt/2,-at/2,nt/2,-at/2+.012),O.lineTo(nt/2,at/2-.012),O.quadraticCurveTo(nt/2,at/2,nt/2-.012,at/2),O.lineTo(-nt/2+.012,at/2),O.quadraticCurveTo(-nt/2,at/2,-nt/2,at/2-.012),O.lineTo(-nt/2,-at/2+.012),O.quadraticCurveTo(-nt/2,-at/2,-nt/2+.012,-at/2);const it=new ei(O,{depth:Ct,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:3}),et=new Y(it,Xt);return et.position.set(N,B,J),et};for(const nt of[-1,1]){const at=nt*1.15;l.add(k(.7,.82,.58,h,at,.5,0)),l.add(k(.76,.07,.63,u,at,.1,0));for(const st of[-.27,.27])for(const O of[-.23,.23])l.add(k(.075,.14,.075,u,at+st,.07,O));l.add(k(.56,.65,.025,u,at,.5,.302)),l.add(A(.48,.57,.018,m,at,.5,.315));for(const st of[-.21,.21])l.add(k(.022,.52,.02,f,at+st,.5,.346));for(const st of[.25,.75])l.add(k(.44,.022,.02,f,at,st,.346));const Ct=new yn;Ct.moveTo(-.035,.06),Ct.bezierCurveTo(-.032,.025,-.065,.005,-.058,-.035),Ct.quadraticCurveTo(0,-.075,.058,-.035),Ct.bezierCurveTo(.065,.005,.032,.025,.035,.06),Ct.closePath();const Xt=new Y(new ei(Ct,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),f);Xt.position.set(at,.39,.342),l.add(Xt);for(const st of[-1,0,1]){const O=at+st*.09,it=st===0?.7:.65;l.add(b([[at,.43,.351],[at+st*.025,.53,.351],[at+st*.065,.59,.351],[O,it,.351]],.006)),l.add(y(at+st*.045-.025,.55,.354,.65)),l.add(y(at+st*.065+.025,.59,.354,-.55));for(let et=0;et<5;et+=1){const dt=et*Math.PI*2/5;l.add(y(O+Math.cos(dt)*.026,it+Math.sin(dt)*.026,.354,dt,f,.65))}}const N=at-nt*.19;l.add(k(.045,.07,.012,g,N,.7,.36));const B=new Y(new de(.017,16,10),g);B.position.set(N,.71,.375),l.add(B);const J=new Y(new xe(.025,.0045,8,24),g);J.position.set(N,.68,.382),l.add(J)}l.add(k(1.6,.75,.025,u,0,.5,-.27)),l.add(k(3.02,.25,.56,h,0,1,0));for(let nt=0;nt<5;nt+=1){const at=(nt-2)*.59;l.add(k(.55,.19,.025,u,at,1,.295)),l.add(A(.49,.135,.018,f,at,1,.315)),l.add(k(.065,.045,.01,g,at,1.015,.35));const Ct=new Y(new de(.016,16,10),g);Ct.position.set(at,1.015,.366),l.add(Ct);const Xt=new Y(new xe(.024,.004,8,24),g);Xt.position.set(at,.99,.373),l.add(Xt)}l.add(ht(3.18,.075,.68,.01,h,0,1.16,0,3)),l.add(k(3.12,.018,.025,f,0,1.135,.35)),l.add(k(3.06,.025,.58,u,0,1.085,0)),l.add(ht(3.04,.03,.022,.006,f,0,.862,.302));for(const nt of[-1.475,-.885,-.295,.295,.885,1.475]){const at=new Y(new xe(.013,.0035,6,18),f);at.position.set(nt,.862,.316),l.add(at)}for(const nt of[-1,1]){l.add(ht(.018,.22,.016,.005,g,nt*1.5,1,.305,2));const at=ht(.24,.065,.7,.012,h,nt*1.57,1.235,0,3);at.rotation.z=nt*.32,l.add(at),l.add(en([nt*1.42,.89,.3],[nt*1.19,1.09,.3],.045,u));const Ct=new Y(new xe(.026,.005,8,20),u);Ct.position.set(nt*1.42,1.11,.305),Ct.rotation.z=Math.PI/2,Ct.scale.y=1.2,l.add(Ct)}const T=new At;T.scale.x=2.15/3.18,T.scale.z=.42/.68,T.position.z=-.34*(1-.42/.68);for(const nt of l.children.splice(0))T.add(nt);l.add(T);const C=.85,M=.05+.43-C/2,S=new At;S.position.set(0,0,M),S.scale.set(C,1,C),l.add(S),S.add(k(1,.075,1,h,0,.79,0)),S.add(k(.95,.02,.95,f,0,.752,0)),S.add(k(.9,.05,.9,u,0,.716,0));for(const nt of[-.44,.44])for(const at of[-.44,.44])S.add(k(.05,.7,.05,h,nt,.35,at)),S.add(k(.06,.028,.06,u,nt,.014,at));for(let nt=0;nt<4;nt+=1){const at=new At;at.rotation.y=nt*Math.PI/2;const Ct=1/2-.065;at.add(k(.83,.11,.05,h,0,.665,Ct));for(const N of[.612,.718])at.add(k(.78,.02,.02,f,0,N,Ct+.03));at.add(k(.72,.022,.022,f,0,.52,Ct+.03));for(const N of[-.33,.33])at.add(k(.022,.11,.022,f,N,.575,Ct+.03));const Xt=new Y(new xe(.03,.005,8,28),f);Xt.position.set(0,.664,Ct+.032),at.add(Xt);for(const N of[-1,1])at.add(b([[N*.025,.664,Ct+.03],[N*.1,.71,Ct+.03],[N*.2,.665,Ct+.03],[N*.18,.575,Ct+.03],[N*.12,.575,Ct+.03],[N*.11,.625,Ct+.03]],.005)),at.add(b([[N*.2,.65,Ct+.03],[N*.26,.7,Ct+.03],[N*.32,.645,Ct+.03],[N*.27,.58,Ct+.03]],.005)),at.add(y(N*.25,.615,Ct+.038,N*.5,f,.6));S.add(at)}const D=[[.055,0],[.085,.015],[.108,.055],[.103,.09],[.082,.115]].map(([nt,at])=>new Rt(nt,at)),z=new Y(new zn(D,40),x);z.position.set(0,1.215,0),l.add(z);for(let nt=0;nt<3;nt+=1){const at=nt*Math.PI*2/3,Ct=new Y(new de(.02,12,8),x);Ct.position.set(Math.cos(at)*.07,1.218,Math.sin(at)*.07),l.add(Ct)}for(const nt of[-1,1]){const at=new Y(new xe(.034,.007,8,24),x);at.rotation.y=Math.PI/2,at.position.set(nt*.112,1.29,0),l.add(at)}l.add(Et(.085,.018,x,0,1.334,0,32));const L=new Y(new de(.018,16,10),x);L.position.set(0,1.35,0),l.add(L);const F=new St({color:12143397,emissive:16734756,emissiveIntensity:.55,roughness:.9});for(const nt of[-.035,0,.035]){l.add(Et(.004,.22,u,nt,1.405,0,8));const at=new Y(new de(.005,8,6),F);at.position.set(nt,1.516,0),l.add(at)}const X=[[.042,0],[.065,.018],[.076,.1],[.068,.18],[.04,.25],[.029,.3],[.03,.34],[.039,.35]].map(([nt,at])=>new Rt(nt,at)),W=new Y(new zn(X,40),_),V=-.7;W.position.set(V,1.2,0),l.add(W);for(const[nt,at,Ct]of[[-.17,.29,.015],[.13,.34,-.02],[.03,.4,.025]])l.add(b([[V,1.51,0],[V+nt*.35,1.62,Ct*.4],[V+nt*.72,1.62+at*.55,Ct*.8],[V+nt,1.51+at,Ct]],.004,u));for(const[nt,at,Ct,Xt]of[[-.8,1.68,.01,.5],[-.86,1.77,.015,-.4],[-.76,1.74,.02,.9],[-.63,1.7,-.015,-.6],[-.58,1.81,-.02,.45],[-.66,1.79,0,-.8],[-.68,1.86,.02,.2],[-.72,1.82,.025,-.5],[-.67,1.91,.025,.8]])l.add(y(nt,at,Ct,Xt,p,.8));const Z=document.createElement("canvas");Z.width=512,Z.height=512;const rt=Z.getContext("2d"),ut=rt.createRadialGradient(256,256,60,256,256,256);ut.addColorStop(0,"#f1e9da"),ut.addColorStop(1,"#e2d7c4"),rt.fillStyle=ut,rt.beginPath(),rt.arc(256,256,254,0,Math.PI*2),rt.fill();let j=913;const ft=()=>(j=j*16807%2147483647,(j-1)/2147483646);rt.lineCap="round";const lt=(nt,at,Ct,Xt,N,B)=>{const J=nt+Math.cos(Ct)*Xt,st=at+Math.sin(Ct)*Xt;if(rt.beginPath(),rt.moveTo(nt,at),rt.quadraticCurveTo((nt+J)/2+(ft()-.5)*Xt*.35,(at+st)/2+(ft()-.5)*Xt*.35,J,st),rt.strokeStyle="rgba(92, 72, 54, 0.62)",rt.lineWidth=N,rt.stroke(),B===0){rt.globalAlpha=.5;for(let it=0;it<9;it+=1)rt.beginPath(),rt.ellipse(J+(ft()-.5)*34,st+(ft()-.5)*30,3+ft()*4,1.6+ft()*2,ft()*Math.PI,0,Math.PI*2),rt.fillStyle=ft()>.55?"#95583a":"#b07f5e",rt.fill();rt.globalAlpha=1;return}const O=2+(ft()>.55?1:0);for(let it=0;it<O;it+=1)lt(J,st,Ct+(ft()-.5)*1.15,Xt*.7,Math.max(1.4,N*.62),B-1)};lt(244,486,-Math.PI/2+.04,128,13,4),lt(296,486,-Math.PI/2-.22,96,8,3);const wt=new Bn(Z);wt.colorSpace=Ie;const ot=new Y(new go(.56,64),new St({map:wt,roughness:.94}));ot.position.set(0,2.12,-.352),l.add(ot);const K=new Y(new xe(.56,.015,10,64),m);K.position.set(0,2.12,-.34),l.add(K);const Q=new Wp(16775150,12,7,Math.PI/5,.82,2);Q.position.set(-1.8,3.05,2.35),Q.target.position.set(0,.82,.1),Q.castShadow=!0,Q.shadow.mapSize.set(1024,1024),Q.shadow.camera.near=.2,Q.shadow.camera.far=7,Q.shadow.bias=-15e-5,Q.shadow.normalBias=.012,l.add(Q,Q.target);const xt=new ca(16249577,1.05,3.8,2);xt.position.set(-.95,2.1,.95),l.add(xt),l.position.set(e,o,w(i)),t.add(l)}function gx(n,t,e,i,o){const s=new At,a=r(120);s.add(ht(a,r(8),a,r(3),n.wood,0,o+r(74),0,3)),s.add(k(r(112),r(2),r(112),n.green,0,o+r(79),0));for(const[c,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(Le([c*r(50),o+r(2),d*r(50)],[c*r(50),o+r(70),d*r(50)],r(4),r(3),n.dark,14));for(const[c,d]of[[-1,0],[1,0],[0,-1],[0,1]]){const l=new At;l.add(ht(r(36),r(42),r(36),r(3),n.tile,0,o+r(21),0,3)),l.add(ht(r(32),r(4),r(32),r(1.4),n.fabric,0,o+r(44),0,3)),l.position.set(c*r(86),0,d*r(86)),s.add(l)}for(const[c,d,l,h]of[[0,-1,r(120),r(4)],[0,1,r(120),r(4)],[-1,0,r(4),r(112)],[1,0,r(4),r(112)]])s.add(k(l,r(3),h,n.wood,c*r(58),o+r(84),d*r(58)));for(const[c,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(k(r(28),r(4),r(9),n.white,c*r(32),o+r(82),d*r(40)));s.position.set(e,0,w(i)),s.rotation.y=Math.PI/4,t.add(s)}function _x(n,t,e,i,o){const s=(d,l)=>{const h=new yn;return h.moveTo(-d+l,-d),h.lineTo(d-l,-d),h.lineTo(d,-d+l),h.lineTo(d,d-l),h.lineTo(d-l,d),h.lineTo(-d+l,d),h.lineTo(-d,d-l),h.lineTo(-d,-d+l),h.closePath(),h},a=(d,l,h,u)=>{const f=new Y(new ei(d,{depth:l,bevelEnabled:!0,bevelSize:.007,bevelThickness:.006,bevelSegments:3,curveSegments:4}),h);f.rotation.x=-Math.PI/2,f.position.set(e,o+u,w(i)),f.castShadow=!0,f.receiveShadow=!0,t.add(f)};a(s(.62,.22),.07,n.wood,.43),a(s(.575,.205),.012,n.linen,.505);const c=o+.525;t.add(k(1.1,.004,.012,n.dark,e,c,w(i))),t.add(k(.012,.004,1.1,n.dark,e,c,w(i)));for(const d of[-1,1]){const l=k(1.42,.004,.01,n.dark,e,c,w(i));l.rotation.y=d*Math.PI/4,t.add(l)}for(const d of[-.44,.44])for(const l of[-.44,.44])t.add(Le([e+d,o+.01,w(i+l)],[e+d,o+.43,w(i+l)],.026,.022,n.dark,16));for(const d of[-.44,.44])t.add(Le([e-.44,o+.15,w(i+d)],[e+.44,o+.15,w(i+d)],.014,.014,n.wood,12));for(const d of[-.44,.44])t.add(Le([e+d,o+.15,w(i-.44)],[e+d,o+.15,w(i+.44)],.014,.014,n.wood,12));t.add(Et(.1,.05,n.white,e+.18,o+.56,w(i-.16),32)),t.add(Et(.055,.06,n.white,e-.2,o+.56,w(i+.14),24))}function Ld(n,t,e,i,o){t.add(ht(.52,.48,.52,.014,n.wood,e,o+.24,w(i),3)),t.add(Et(.14,.03,n.dark,e,o+.5,w(i),32)),t.add(Et(.12,.24,n.linen,e,o+.63,w(i),32)),t.add(Et(.09,.012,n.brass,e,o+.748,w(i),32)),t.add(k(.42,.012,.012,n.dark,e,o+.32,w(i)+.272)),t.add(k(.1,.025,.02,n.brass,e,o+.33,w(i)+.282))}function xx(n,t,e,i,o=0){const s=new At,a=n.wood,c=n.dark;s.add(ht(.36,.05,.36,.012,a,0,.435,0,3)),s.add(ht(.31,.03,.31,.008,c,0,.397,0,2));for(const d of[-.155,.155])s.add(ht(.3,.055,.018,.006,a,0,.383,d,2));for(const d of[-.155,.155])s.add(ht(.018,.055,.3,.006,a,d,.383,0,2));for(const d of[-.145,.145])for(const l of[-.145,.145])s.add(Le([d,.006,l],[d,.42,l],.014,.021,a,14));for(const d of[-.145,.145])s.add(Le([d,.14,-.145],[d,.14,.145],.011,.011,c,10));s.add(Le([-.145,.14,-.145],[.145,.14,-.145],.011,.011,c,10));for(const d of[-.145,.145])s.add(ht(.04,.36,.04,.01,a,d,.62,-.145,2));s.add(ht(.33,.07,.045,.012,a,0,.785,-.145,3));for(const d of[.58,.68])s.add(ht(.26,.045,.032,.008,a,0,d,-.145,2));return s.position.set(t,i,w(e)),s.rotation.y=o,s}function Gi(n,t,e,i){const o=new At;return o.add(ht(.48,.42,.44,.014,n.wood,0,.21,0,3)),o.add(ht(.44,.02,.4,.008,n.white,0,.43,0,2)),o.add(k(.4,.012,.012,n.dark,0,.28,.231)),o.add(k(.4,.012,.012,n.dark,0,.12,.231)),o.add(k(.12,.025,.02,n.brass,0,.33,.241)),o.add(k(.12,.025,.02,n.brass,0,.17,.241)),o.add(ht(.5,.035,.46,.012,n.dark,0,.022,0,2)),o.add(Et(.1,.02,n.dark,0,.46,0,32)),o.add(Et(.11,.01,n.brass,0,.475,0,32)),o.add(Et(.08,.22,n.linen,0,.58,0,32)),o.position.set(t,i,w(e)),o}function po(n,t,e,i,o,s=2.1,a=0){const c=new At,d=.58,l=new St({color:15656406,roughness:.36}),h=new St({color:13944242,roughness:.42}),u=new St({color:12163682,roughness:.27,metalness:.76});c.add(ht(s,2.3,d,.018,l,0,1.15,0,5)),c.add(ht(s+.08,.075,d+.05,.022,h,0,2.31,0,5)),c.add(ht(s+.12,.035,d+.06,.012,u,0,2.36,0,5)),c.add(ht(s+.04,.085,d+.035,.018,h,0,.045,0,5));const f=Math.max(2,Math.round(s/.55)),m=s/f;for(let g=0;g<f;g+=1){const x=-s/2+m*(g+.5);c.add(ht(m-.035,2.13,.035,.012,h,x,1.16,d/2+.012,4)),c.add(ht(m-.075,1.98,.018,.018,u,x,1.16,d/2+.034,5)),c.add(ht(m-.095,1.95,.018,.014,l,x,1.16,d/2+.046,5)),c.add(ht(m-.17,1.72,.012,.012,h,x,1.16,d/2+.058,5)),c.add(ht(m-.205,1.68,.012,.01,l,x,1.16,d/2+.066,5));const _=x+(g%2===0?m*.34:-m*.34);c.add(ht(.018,.25,.025,.008,u,_,1.16,d/2+.082,4));for(const v of[1.04,1.28]){const b=new Y(new de(.018,14,10),u);b.position.set(_,v,d/2+.095),c.add(b)}const p=new Y(new de(.042,18,12),u);p.scale.set(1,1.25,.18),p.position.set(x,1.91,d/2+.072),c.add(p)}c.position.set(e,o,w(i)),c.rotation.y=a,t.add(c)}function vx(n,t,e){const c=new At;t.add(c),c.add(k(3,.02,3.9,n.fabricDark,15.5,e+.01,w(5.05))),c.add(k(3-.2,.02,3.9-.2,n.fabric,15.5,e+.02,w(5.05))),c.add(k(3-.42,.02,3.9-.42,n.fabricDark,15.5,e+.03,w(5.05)));for(let p=-8;p<=8;p+=1)for(const v of[-1,1])c.add(k(.045,.006,.1,n.linen,15.5+p*.17,e+.008,w(5.05+v*(3.9/2+.045))));ie(c,{name:"客厅 · 回字纹织毯",room:"客厅",floor:"一层",material:"深色织毯 / 流苏边",desc:"客厅中央回字纹三层织毯，顶面差 10mm。"});const d=.42,l=.62,h=p=>d+l*p;t.add(ie(dc(n,15.1,6.55,e,0,h(2),2),{name:"客厅 · 北沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"北墙两座沙发，朝南。"})),t.add(ie(dc(n,15.1,3.55,e,Math.PI,h(2),2),{name:"客厅 · 南沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"南墙两座沙发，朝北。"})),t.add(ie(dc(n,13.75,5.05,e,Math.PI/2,h(3),3),{name:"客厅 · 西沙发（三座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"西墙三座沙发，朝东。"})),Se(t,p=>_x(n,p,15.2,5.05,e),{name:"客厅 · 八角茶几",room:"客厅",floor:"一层",material:"细木桌身 / 石材台面",desc:"客厅中央八角茶几，围合三面沙发。"}),Se(t,p=>Ld(n,p,13.65,6.7,e),{name:"客厅 · 西北角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙北侧角几，配沙发扶手。"}),Se(t,p=>Ld(n,p,13.65,3.4,e),{name:"客厅 · 西南角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙南侧角几，配沙发扶手。"});const u=new At;t.add(u),u.add(ht(.38,.44,2.6,.012,n.wood,17.76,e+.22,w(5.25),3)),u.add(k(.06,.98,1.7,n.black,17.55,e+1.32,w(5.25))),u.add(k(.08,.06,.5,n.dark,17.6,e+.48,w(5.25))),u.add(ht(.42,.03,2.66,.008,n.white,17.76,e+.455,w(5.25),3));for(const p of[-.65,0,.65])u.add(k(.012,.36,.012,n.dark,17.555,e+.22,w(5.25+p)));for(const p of[-.32,.32])u.add(k(.012,.03,.1,n.brass,17.545,e+.28,w(5.25+p)));ie(u,{name:"客厅 · 电视柜与电视",room:"客厅",floor:"一层",material:"细木柜体 / 石材台面 / 黑晶电视",desc:"贴东墙的 2.6m 电视柜，石台面、三格门与铜拉手，中央 1.7m 大尺寸电视。"});const f=new At;f.add(ht(.04,2.6,2.9,.008,n.marble,17.775,e+1.3,w(5.25),3));for(const p of[-1.43,1.43])f.add(k(.07,2.62,.06,n.dark,17.765,e+1.3,w(5.25+p)));f.add(k(.07,.06,2.92,n.dark,17.765,e+2.6,w(5.25))),f.add(k(.07,.06,2.92,n.dark,17.765,e+.03,w(5.25)));for(const p of[-.9,.9])f.add(k(.045,2.48,.012,n.brass,17.755,e+1.3,w(5.25+p)));t.add(ie(f,{name:"客厅 · 电视背景墙",room:"客厅",floor:"一层",material:"石纹大板 / 深色木包边 / 黄铜嵌条",desc:"电视柜后东墙的石纹背景墙，2.9m 宽、2.6m 高，深色木包边与双侧黄铜嵌条。"}));const m=new At;m.add(ht(.5,.56,.46,.012,n.wood,0,.28,0,3)),m.add(ht(.54,.03,.5,.008,n.white,0,.575,0,3)),m.add(k(.04,.04,.02,n.brass,-.17,.32,.242)),m.position.set(16.85,e,w(3.55)),m.rotation.y=-Math.PI*3/4,t.add(ie(m,{name:"客厅 · 斜放矮柜",room:"客厅",floor:"一层",material:"细木单门 / 石材顶",desc:"电视柜南侧独立矮柜，斜倚 -135°，单格单门。"}));const g=new At,x=17.625,_=3.55;g.add(ht(.34,1.86,.42,.03,n.white,x,e+.93,w(_),4)),g.add(k(.28,.05,.36,n.dark,x,e+.025,w(_)));for(let p=0;p<9;p+=1)g.add(k(.012,.52,.012,n.dark,x-.172,e+.56,w(_-.16+p*.04)));g.add(k(.03,.15,.34,n.dark,x-.163,e+1.62,w(_)));for(let p=0;p<4;p+=1)g.add(k(.012,.012,.3,n.metal,x-.177,e+1.58+p*.03,w(_)));g.add(k(.008,.05,.12,n.black,x-.172,e+1.3,w(_))),g.add(k(.006,.018,.018,n.light,x-.176,e+1.3,w(_))),t.add(ie(g,{name:"客厅 · 立式空调",room:"客厅",floor:"一层",material:"白色柜机外壳 / 深色格栅",desc:"斜放矮柜东侧、贴东墙内表面的立式空调，0.42×0.34m，高 1.86m。"}))}function Xr(n,t,e,i,o=0){const s=new At;s.add(ht(1.9,.24,2.2,.03,n.wood,0,.12,0,4)),s.add(ht(1.82,.24,2.08,.05,n.linen,0,.35,.02,4)),s.add(ht(1.86,.12,1.42,.045,n.fabric,0,.5,.35,4)),s.add(ht(1.95,1.05,.12,.035,n.fabricDark,0,.56,-1.06,4));for(const a of[-.62,0,.62])s.add(ht(.56,.7,.045,.018,n.fabric,a,.72,-.985,4));s.add(ht(1.86,.02,.42,.01,n.fabricDark,0,.585,.86,3)),s.add(ht(1.86,.035,.12,.012,n.linen,0,.6,-.33,3));for(const a of[-.48,.48]){const c=ht(.72,.15,.42,.05,n.linen,a,.54,-.66,4);c.rotation.x=-.08,s.add(c),s.add(ht(.42,.1,.26,.03,n.leather,a,.655,-.3,3))}return s.position.set(t,i,w(e)),s.rotation.y=o,s}function Mx(n,t,e){const i=e+.86,o=(lt,wt,ot,K)=>{const Q=(lt+wt)/2,xt=w((ot+K)/2);t.add(ht(wt-lt-.02,.86,K-ot-.02,.012,n.wood,Q,e+.43,xt,3)),t.add(ht(wt-lt,.04,K-ot,.008,n.white,Q,i+.02,xt,3))};o(r(1570),r(1720),r(1360),r(1420)),o(r(1720),r(1780),r(1054),r(1360)),o(r(1540),r(1720),r(1054),r(1129)),o(r(1720),r(1780),r(1360),r(1420));const s=new At,a=r(1330),c=r(1444),d=r(1364),l=r(1418),h=.42,u=(a+c)/2,f=(d+l)/2,m=new St({color:9267784,roughness:.92});s.add(k(c-a,.04,l-d,n.dark,u,e+.02,w(f)));for(const lt of[a+.035,c-.035])for(const wt of[d+.035,l-.035])s.add(k(.06,h,.06,n.wood,lt,e+h/2,w(wt)));for(const lt of[.1,.235,.37])s.add(k(c-a-.04,.075,.03,n.wood,u,e+lt,w(d+.03))),s.add(k(c-a-.04,.075,.03,n.wood,u,e+lt,w(l-.03))),s.add(k(.03,.075,l-d-.1,n.wood,a+.03,e+lt,w(f))),s.add(k(.03,.075,l-d-.1,n.wood,c-.03,e+lt,w(f)));for(const[lt,wt,ot]of[[.14,-.11,.94],[.14,.01,.86],[.14,.12,.9],[.25,-.06,.88],[.25,.07,.94],[.33,0,.9]]){const K=Et(.055,ot,m,u+(lt>.3?.02:0),e+lt,w(f+wt),12);K.rotation.z=Math.PI/2,s.add(K)}t.add(ie(s,{name:"厨房 · 柴火矮池",room:"厨房",floor:"一层",material:"木框板条 / 劈柴",desc:"圆槽锅台（柴火灶）北段西侧的敞口矮池，高 0.42m，内堆劈柴。"})),o(r(1450),r(1570),r(1240),r(1420));const g=r(1513),x=r(1312);t.add(Et(.36,.03,n.metal,g,i+.03,w(x),56)),t.add(Et(.31,.02,n.dark,g,i+.045,w(x),56)),t.add(Et(.03,.006,n.metal,g,i+.056,w(x),20));const _=new Y(new xe(.14,.018,14,40,Math.PI),n.metal);_.position.set(g,e+1.06,w(r(1352))),_.rotation.y=Math.PI/2,t.add(_),t.add(Et(.02,.2,n.metal,g,e+.97,w(r(1352)),12));const p=new At,v=17.5,b=r(1197);p.add(k(.36,.008,.56,n.dark,v,i+.042,w(b)));for(const lt of[-.305,.305])p.add(k(.46,.014,.05,n.metal,v,i+.045,w(b+lt)));for(const lt of[-.205,.205])p.add(k(.05,.014,.66,n.metal,v+lt,i+.045,w(b)));p.add(Et(.026,.006,n.metal,v,i+.048,w(b),20)),p.add(Et(.018,.3,n.metal,17.745,i+.17,w(b),16));const y=Et(.016,.26,n.metal,17.625,i+.305,w(b),16);y.rotation.z=Math.PI/2,p.add(y),p.add(Et(.014,.1,n.metal,17.505,i+.27,w(b),12)),p.add(k(.06,.02,.02,n.metal,17.71,i+.33,w(b+.06))),p.add(Et(.13,.06,n.metal,17.48,i+.07,w(r(1112)),24));const A=new St({color:4880956,roughness:.85});for(const[lt,wt]of[[-.04,.02],[.03,-.03],[.05,.04],[-.02,-.05]])p.add(ht(.07,.05,.06,.02,A,17.48+lt,i+.11,w(r(1112))+wt,2));t.add(ie(p,{name:"厨房 · 洗菜水槽",room:"厨房",floor:"一层",material:"不锈钢方槽 / 金属龙头",desc:"东墙窗下柜台上嵌入式洗菜水槽，龙头靠窗，旁置沥水篮。"})),t.add(k(.64,.03,.4,n.black,r(1669),i+.035,w(r(1390))));for(const lt of[r(1654),r(1686)])t.add(Et(.1,.02,n.metal,lt,i+.06,w(r(1390)),24)),t.add(Et(.06,.02,n.dark,lt,i+.075,w(r(1390)),24));for(const lt of[r(1646),r(1662),r(1678),r(1694)])t.add(Et(.014,.025,n.brass,lt,i+.02,w(r(1368)),10));for(const lt of[r(1610),r(1726)])t.add(k(.012,.68,.012,n.dark,lt,e+.45,w(r(1361))));for(const lt of[r(1480),r(1512),r(1544)])t.add(k(.012,.68,.012,n.dark,lt,e+.45,w(r(1241))));const T=new At;t.add(T),T.add(k(.7,.12,.46,n.metal,r(1669),e+1.82,w(r(1390)))),T.add(k(.36,.5,.3,n.metal,r(1669),e+2.13,w(r(1390)))),ie(T,{name:"厨房 · 抽油烟机",room:"厨房",floor:"一层",material:"不锈钢",desc:"贴北墙双眼灶上方，烟罩与罩体一体。"});const C=r(1720),R=r(1780),M=new At;t.add(M);for(const lt of[r(1174),r(1216)])M.add(k(.02,.5,.34,n.black,C-.005,e+.52,w(lt))),M.add(k(.025,.34,.28,n.metal,C-.012,e+.52,w(lt))),M.add(k(.02,.02,.24,n.brass,C-.03,e+.68,w(lt)));ie(M,{name:"厨房 · 嵌入式双电器",room:"厨房",floor:"一层",material:"不锈钢 / 黑色玻璃",desc:"贴东墙柜腿，上下双电器（微波炉/烤箱）。"});for(const lt of[r(1250),r(1340)])t.add(k(.012,.68,.012,n.dark,C-.006,e+.45,w(lt)));const S=r(934),D=r(1034),z=1.9,L=new At;t.add(L),L.add(k(R-C,z,D-S,n.metal,(C+R)/2,e+z/2,w((S+D)/2)));for(const[lt,wt]of[[S,r(984)],[r(984),D]])L.add(k(.03,z-.16,wt-lt-.015,n.white,C-.008,e+z/2,w((lt+wt)/2)));for(const lt of[r(978),r(990)])L.add(k(.02,.9,.02,n.dark,C-.03,e+1.05,w(lt)));ie(L,{name:"厨房 · 双开门冰箱",room:"厨房",floor:"一层",material:"不锈钢 / 白色门板",desc:"东南角双开门冰箱，门朝西。"});const F=new At;t.add(F);const X=(lt,wt,ot)=>{const K=(lt+wt)/2;F.add(ht(wt-lt,.72,.34,.012,n.wood,K,e+1.88,w(r(1403)),3)),F.add(ht(wt-lt,.025,.36,.008,n.white,K,e+2.255,w(r(1403)),2));for(const xt of ot)F.add(k(.012,.66,.012,n.dark,xt,e+1.88,w(r(1386)))),F.add(k(.1,.016,.014,n.metal,xt+(xt-lt>wt-xt?.15:-.15),e+1.72,w(r(1385))));F.add(k(wt-lt-.06,.014,.024,n.light,K,e+1.505,w(r(1388))));const Q=new ca(16769720,6,3.2,2);Q.position.set(K,e+1.42,w(r(1390))),F.add(Q)};X(r(1324),r(1570),[r(1406),r(1478)]),X(r(1706),r(1780),[r(1743)]),ie(F,{name:"厨房 · 北墙吊柜",room:"厨房",floor:"一层",material:"白色烤漆门板 / 石材顶",desc:"贴北墙两段吊柜，柜下暖光灯带夜间点亮。"});for(const lt of[r(1590),r(1655),r(1753)])t.add(k(.1,.016,.014,n.metal,lt,e+.72,w(r(1360))-.012));for(const lt of[r(1465),r(1496),r(1528)])t.add(k(.1,.016,.014,n.metal,lt,e+.72,w(r(1240))-.012));t.add(k(.014,.016,.1,n.metal,C-.012,e+.72,w(r(1295))));const W=i+.04,V=15.3;t.add(ht(.5,.3,.34,.02,n.metal,V,W+.15,w(r(1398)),3)),t.add(k(.4,.24,.015,n.glass,V,W+.14,w(r(1381)))),t.add(k(.016,.03,.1,n.metal,V+.1,W+.09,w(r(1380))));const Z=r(1669);t.add(Et(.13,.15,n.metal,Z,i+.135,w(r(1390)),28)),t.add(Et(.134,.02,n.metal,Z,i+.215,w(r(1390)),28)),t.add(Et(.126,.018,n.metal,Z,i+.24,w(r(1390)),28)),t.add(Et(.018,.032,n.black,Z,i+.265,w(r(1390)),12));for(const lt of[-.13,.13])t.add(Et(.013,.02,n.black,Z,i+.2,w(r(1390))+lt,10));const rt=14.74;t.add(ht(.32,.024,.22,.01,n.wood,rt,W+.012,w(r(1398)),2)),t.add(k(.2,.012,.05,n.metal,rt-.02,W+.031,w(r(1394))));const ut=Et(.013,.09,n.black,rt-.15,W+.037,w(r(1394)),10);ut.rotation.z=Math.PI/2,t.add(ut);const j=new St({color:10119740,roughness:.4,metalness:.1});for(const[lt,wt]of[[r(1602),5143098],[r(1622),15787736],[r(1640),10894378]])t.add(Et(.026,.13,n.glass,lt,W+.075,w(r(1398)),14)),t.add(Et(.02,.09,new St({color:wt,roughness:.8}),lt,W+.05,w(r(1398)),12)),t.add(Et(.02,.016,j,lt,W+.15,w(r(1398)),12));const ft=r(1472);t.add(Et(.08,.05,n.white,ft,W+.025,w(r(1262)),24)),t.add(Et(.065,.045,n.white,ft,W+.07,w(r(1262)),24))}function yx(n,t,e,i=0){const o=new At,s=new At;s.add(Et(r(19),r(42),n.white,r(200),e+r(21),w(r(548)),40));const a=Et(r(21),r(8),n.white,r(200),e+r(45),w(r(548)),40);a.scale.z=1.2,s.add(a),s.add(ht(r(45),r(38),r(16),r(5),n.white,r(200),e+r(56),w(r(578)),3)),ie(s,{name:"卫生间 · 坐便器",room:"卫生间",floor:"一层",material:"陶瓷 / 白色",desc:"贴北墙，水箱靠墙、座圈朝南。"});const c=new At;c.add(ht(r(80),r(12),r(50),r(4),n.white,r(320),e+r(78),w(r(560)),3)),c.add(ht(r(76),r(76),r(46),r(3),n.wood,r(320),e+r(38),w(r(560)),3)),c.add(Et(r(14),r(3),n.white,r(320),e+r(86),w(r(558)),32)),c.add(Et(r(4),r(20),n.metal,r(320),e+r(96),w(r(578)),16)),ie(c,{name:"卫生间 · 木质洗手台",room:"卫生间",floor:"一层",material:"木质柜体 / 白色陶瓷盆",desc:"贴北墙东端，盆与龙头靠墙一侧。"});const d=new At;d.add(k(r(70),r(60),r(3),n.glass,r(320),e+r(160),w(r(588)))),d.add(k(r(60),r(3),r(4),n.metal,r(320),e+r(120),w(r(528)))),ie(d,{name:"卫生间 · 镜柜与毛巾杆",room:"卫生间",floor:"一层",material:"玻璃 / 金属",desc:"洗手台上方镜柜与横杆。"});const l=new At;l.add(Et(r(6),r(1),n.metal,r(265),e+r(1),w(r(480)),16)),l.add(Et(r(4),r(2),n.brass,r(200),e+r(76),w(r(578)),16)),ie(l,{name:"卫生间 · 地漏与冲水按钮",room:"卫生间",floor:"一层",material:"不锈钢 / 黄铜",desc:"地面中部找坡地漏与水箱冲水按钮。"}),o.add(s,c,d,l),o.position.z=i,t.add(o)}function wx(n,t,e){const s=new At;s.add(ht(.58,.07,.82,.06,n.white,1.986,e+.035,w(4.579),5));const a=Et(.17,.022,n.interior,1.986,e+.076,w(4.579),40);a.scale.set(.78,1,1.65),s.add(a);for(const x of[-1,1]){const _=1.986+x*.215;s.add(ht(.11,.025,.6,.018,n.white,_,e+.083,w(4.579),3));for(let p=-3;p<=3;p+=1)s.add(k(.085,.006,.012,n.metal,_,e+.099,w(4.579+p*.07)))}t.add(ie(s,{name:"二层卫生间 · 蹲便器",room:"二层卫生间",floor:"二层",material:"白色陶瓷 / 金属防滑",desc:"按图使用蹲便器，两侧防滑条。"}));const c=new At;c.add(Et(.075,.012,n.metal,1.5,e+.006,w(4.42),24));for(let x=-2;x<=2;x+=1)c.add(k(.1,.005,.008,n.interior,1.5,e+.014,w(4.42+x*.022)));t.add(ie(c,{name:"二层卫生间 · 地面地漏",room:"二层卫生间",floor:"二层",material:"不锈钢篦子",desc:"西南侧地漏，篦子与地面齐平。"}));const d=new At,l=.67,h=4.59;d.add(k(.86,.04,.9,n.tile,l,e+.02,w(h))),d.add(Et(.06,.008,n.metal,l,e+.044,w(4.62),20));const u=k(.01,1.9,.9,n.glass,1.1,e+.99,w(h));u.castShadow=!1,u.receiveShadow=!1,d.add(u),d.add(k(.02,1.9,.03,n.metal,1.1,e+.99,w(4.16))),d.add(k(.02,1.9,.03,n.metal,1.1,e+.99,w(5.02))),d.add(k(.02,.03,.9,n.metal,1.1,e+1.93,w(h))),d.add(Et(.016,1.15,n.metal,l,e+1.045,w(4.2),14)),d.add(k(.03,.03,.18,n.metal,l,e+1.64,w(4.28))),d.add(Et(.1,.015,n.metal,l,e+1.645,w(4.36),24)),d.add(Et(.028,.22,n.metal,l,e+1.02,w(4.24),14)),d.add(k(.24,.02,.12,n.metal,l,e+1.1,w(4.19))),t.add(ie(d,{name:"二层卫生间 · 淋浴区",room:"二层卫生间",floor:"二层",material:"瓷砖底盘 / 玻璃隔断 / 金属花洒",desc:"蹲便器西侧南墙淋浴区，配顶喷与手持花洒。"}));const f=3.15,m=4.445,g=new At;g.add(ht(.84,.74,.56,.018,n.wood,f,e+.37,w(m),3)),g.add(ht(.9,.06,.62,.025,n.white,f,e+.77,w(m),4)),g.add(Et(.2,.035,n.white,f,e+.815,w(m),40)),g.add(Et(.145,.012,n.interior,f,e+.837,w(m),40)),g.add(Et(.025,.23,n.metal,f,e+.915,w(4.23),20)),g.add(k(.04,.035,.16,n.metal,f,e+1.03,w(4.31))),g.add(k(.82,.72,.025,n.glass,f,e+1.46,w(4.145)));for(const x of[-.08,.08])g.add(k(.025,.18,.025,n.brass,f+x,e+.43,w(4.735)));t.add(ie(g,{name:"二层卫生间 · 盥洗台",room:"二层盥洗区",floor:"二层",material:"木质柜体 / 白色台盆",desc:"贴南墙盥洗台，配镜柜与黄铜拉手。"}))}function Sx(n,t,e){const i=new At;i.name="PoolTable_American9ft_Classic",i.position.set(8.5,e,w(6.6)),t.add(i);const o=.805,s=.028575,a=ot=>(ot.castShadow=!0,ot.receiveShadow=!0,i.add(ot),ot),c=Nn("fine_grained_wood",{repeat:[2.8,1.2],color:16777215,normalScale:.24,roughness:.38,envMapIntensity:.86}),d=new Ee({color:10187341,map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:new Rt(.24,.24),roughness:.34,metalness:0,clearcoat:.3,clearcoatRoughness:.28,envMapIntensity:.9}),l=new St({color:2759186,roughness:.44}),h=new Ee({color:4007963,roughness:.36,clearcoat:.18,clearcoatRoughness:.34}),u=new St({color:11766350,metalness:.72,roughness:.27}),f=new St({color:1320222,roughness:.88}),m=new St({color:1512209,roughness:.93,side:He}),g=document.createElement("canvas");g.width=512,g.height=512;const x=g.getContext("2d");x.fillStyle="#174d3b",x.fillRect(0,0,512,512);for(let ot=0;ot<5200;ot+=1){const K=ot*137%512,Q=ot*229%512;x.fillStyle=ot%3?"rgba(218,231,211,0.035)":"rgba(0,15,10,0.055)",x.fillRect(K,Q,1,2)}const _=new Bn(g);_.colorSpace=Ie,_.wrapS=_.wrapT=Mn,_.anisotropy=8;const p=new St({map:_,color:16777215,roughness:.98}),v=new yn;v.moveTo(-1.27,-.49),v.lineTo(-1.27,.49),v.quadraticCurveTo(-1.27,.635,-1.12,.635),v.lineTo(-.17,.635),v.quadraticCurveTo(0,.49,.17,.635),v.lineTo(1.12,.635),v.quadraticCurveTo(1.27,.635,1.27,.49),v.lineTo(1.27,-.49),v.quadraticCurveTo(1.27,-.635,1.12,-.635),v.lineTo(.17,-.635),v.quadraticCurveTo(0,-.49,-.17,-.635),v.lineTo(-1.12,-.635),v.quadraticCurveTo(-1.27,-.635,-1.27,-.49),v.closePath(),a(new Y(new Je(2.78,.09,1.51),l)).position.set(0,o-.085,0);const b=new Y(new Je(2.67,.052,1.39),new St({color:3423033,roughness:.9}));b.position.set(0,o-.039,0),a(b);const y=new Zi(v,48);y.rotateX(-Math.PI/2),y.computeVertexNormals();const A=new Y(y,p);A.position.y=o,A.receiveShadow=!0,i.add(A);const T=o+.026,C=[];for(const ot of[-.73,.73])C.push({x:-.665,z:ot,w:.97,d:.18}),C.push({x:.665,z:ot,w:.97,d:.18});for(const ot of[-1.37,1.37])C.push({x:ot,z:0,w:.18,d:1});for(const ot of C){const K=ht(ot.w,.075,ot.d,.025,d,ot.x,T,ot.z,5);a(K);const Q=Math.abs(ot.z)<.001,xt=Q?ht(ot.d-.055,.034,.042,.012,f,0,o+.017,0,4):ht(ot.w-.055,.034,.042,.012,f,ot.x,o+.017,ot.z>0?.642:-.642,4);Q&&(xt.rotation.y=Math.PI/2,xt.position.set(ot.x>0?1.282:-1.282,o+.017,0)),a(xt);const nt=ot.w>.5?3:0;for(let at=0;at<nt;at+=1){const Ct=new Y(new de(.009,12,8),u);Ct.position.set(ot.x-ot.w*.31+at*ot.w*.31,T+.068,ot.z>0?.744:ot.z<0?-.744:ot.z),Math.abs(ot.z)<.001&&Ct.position.set(ot.x>0?1.384:-1.384,T+.039,-.31+at*.31),Ct.scale.y=.45,a(Ct)}}const R=[{x:-1.235,z:.585,r:.078},{x:0,z:.555,r:.082},{x:1.235,z:.585,r:.078},{x:-1.235,z:-.585,r:.078},{x:0,z:-.555,r:.082},{x:1.235,z:-.585,r:.078}];for(const ot of R){const K=new Y(new go(ot.r,32),new us({color:198149,side:He}));K.rotation.x=-Math.PI/2,K.position.set(ot.x,o+.002,ot.z),K.castShadow=!1,i.add(K);const Q=new Y(new pe(ot.r*.92,ot.r*.56,.19,28,1,!0),m);Q.position.set(ot.x,o-.095,ot.z),Q.castShadow=!1,i.add(Q);const xt=new Y(new go(ot.r*.56,24),m);xt.rotation.x=-Math.PI/2,xt.position.set(ot.x,o-.193,ot.z),xt.castShadow=!1,i.add(xt)}const M=d;for(const ot of[-.68,.68]){a(ht(2.56,.19,.105,.018,M,0,.565,ot,5)),a(ht(1.72,.105,.018,.014,h,0,.565,ot>0?.738:-.738,5)),a(ht(1.62,.009,.008,.004,u,0,.565,ot>0?.75:-.75,3));for(const K of[-.91,.91]){const Q=new Y(new go(.045,24),u);Q.position.set(K,.565,ot>0?.75:-.75),Q.rotation.y=ot>0?0:Math.PI,Q.castShadow=!1,a(Q)}}for(const ot of[-1.31,1.31])a(ht(.105,.19,1.25,.018,M,ot,.565,0,5)),a(ht(.018,.105,.78,.014,h,ot>0?1.372:-1.372,.565,0,5));const S=[[0,.018],[.062,.018],[.074,.055],[.066,.105],[.052,.18],[.061,.235],[.083,.29],[.09,.35],[.073,.41],[.066,.48],[.082,.54],[.095,.585],[.095,.62],[0,.62]].map(([ot,K])=>new Rt(ot,K)),D=new zn(S,48);D.computeVertexNormals();for(const ot of[-1.08,0,1.08])for(const K of[-.55,.55]){const Q=new Y(new pe(.066,.072,.026,32),l);Q.position.set(ot,.013,K),a(Q);const xt=new Y(D,d);xt.position.set(ot,0,K),a(xt);const nt=new Y(new xe(.083,.008,8,32),u);nt.rotation.x=Math.PI/2,nt.position.set(ot,.57,K),a(nt)}const z={1:15779630,2:3234459,3:12860466,4:6834047,5:15039021,6:4028750,7:7617591,8:1513755},L=new Map,F=ot=>{if(L.has(ot))return L.get(ot);const K=z[ot>8?ot-8:ot],Q=ot>8,xt=document.createElement("canvas");xt.width=512,xt.height=256;const nt=xt.getContext("2d");nt.fillStyle=Q?"#f5f2e9":"#"+K.toString(16).padStart(6,"0"),nt.fillRect(0,0,512,256),Q&&(nt.fillStyle="#"+K.toString(16).padStart(6,"0"),nt.fillRect(0,91,512,74));for(const Xt of[128,384])nt.beginPath(),nt.arc(Xt,128,31,0,Math.PI*2),nt.fillStyle="#f8f5ec",nt.fill(),nt.strokeStyle="rgba(25,22,18,.55)",nt.lineWidth=3,nt.stroke(),nt.fillStyle="#171717",nt.font="bold 38px Arial",nt.textAlign="center",nt.textBaseline="middle",nt.fillText(String(ot),Xt,130);const at=new Bn(xt);at.colorSpace=Ie,at.anisotropy=8;const Ct=new Ee({map:at,roughness:.13,clearcoat:1,clearcoatRoughness:.045});return L.set(ot,Ct),Ct},X=new de(s,32,24),W=(ot,K,Q,xt=F(ot))=>{const nt=new Y(X,xt);nt.position.set(K,o+s,Q),nt.castShadow=!0,nt.receiveShadow=!0,a(nt)},V=[[1],[9,2],[3,8,10],[11,4,12,5],[6,13,7,14,15]],Z=s*2.04;let rt=0;V.forEach((ot,K)=>ot.forEach((Q,xt)=>{W(Q,.38+K*Z*.866,(xt-K/2)*Z),rt+=1}));const ut=new Ee({color:16316143,roughness:.12,clearcoat:1});W(0,-.78,0,ut);const j=new At;j.position.set(-1.63,0,0);const ft=new Y(new Je(.16,.045,.46),l);ft.position.set(0,.055,0),j.add(ft);const lt=ht(.13,.88,.09,.025,d,0,.48,-.17,4);j.add(lt);for(const ot of[-.12,.12]){const K=new Y(new xe(.035,.008,8,24),u);K.position.set(0,.15,ot),K.rotation.x=Math.PI/2,j.add(K);const Q=new Y(new xe(.025,.006,8,24),l);Q.position.set(0,.94,ot),Q.rotation.x=Math.PI/2,j.add(Q);const xt=new At,nt=(st,O,it,et,dt)=>{const Dt=new Y(new pe(O,st,it,16),dt);Dt.position.y=et,Dt.castShadow=!0,xt.add(Dt)},at=new St({color:13674872,roughness:.42}),Ct=new St({color:2366231,roughness:.34}),Xt=new St({color:1513497,roughness:.91}),N=new St({color:15262422,roughness:.3}),B=new St({color:3234680,roughness:.76});nt(.0055,.0055,.018,1.775,B),nt(.006,.0065,.045,1.744,N),nt(.0065,.0115,.82,1.311,at),nt(.0115,.014,.055,.874,Ct),nt(.014,.015,.4,.646,Xt),nt(.015,.016,.045,.424,Ct);const J=new Y(new pe(.016,.016,.025,20),u);J.position.y=.389,xt.add(J),xt.position.set(0,0,ot),j.add(xt)}i.add(j);const wt=new Y(new Je(.028,.024,.028),new St({color:3235192,roughness:.78}));wt.position.set(-1.22,o+.012,.43),a(wt),i.userData.poolTable={type:"American nine-foot eight-ball",playingSurface:{length:2.54,width:1.27,height:o},outerDimensions:{length:2.92,width:1.64},objectBallCount:rt,cueBallCount:1,totalBallCount:rt+1,cueCount:2,pocketCount:R.length,floorContactY:e,feetBottomOffset:0}}let bi=null,ml=null;function bx(){const n=document.createElement("canvas");n.width=1280,n.height=720;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,720);e.addColorStop(0,"#071a36"),e.addColorStop(.55,"#24628a"),e.addColorStop(1,"#f1a66e"),t.fillStyle=e,t.fillRect(0,0,1280,720),t.fillStyle="#183b55",t.beginPath(),t.moveTo(0,470),t.lineTo(180,285),t.lineTo(330,430),t.lineTo(520,230),t.lineTo(760,465),t.lineTo(960,300),t.lineTo(1280,485),t.lineTo(1280,720),t.lineTo(0,720),t.fill(),t.fillStyle="#102b3c",t.beginPath(),t.moveTo(0,560),t.lineTo(260,430),t.lineTo(470,560),t.lineTo(760,390),t.lineTo(1030,570),t.lineTo(1280,445),t.lineTo(1280,720),t.lineTo(0,720),t.fill();const i=t.createRadialGradient(930,245,10,930,245,250);i.addColorStop(0,"rgba(255,224,173,.85)"),i.addColorStop(1,"rgba(255,190,130,0)"),t.fillStyle=i,t.fillRect(650,0,630,600),t.fillStyle="rgba(5,16,30,.42)",t.fillRect(70,500,470,145),t.fillStyle="#f7f2e8",t.font="600 24px Arial, sans-serif",t.fillText("家庭影院  ·  HOME CINEMA",105,550),t.font="500 48px Arial, sans-serif",t.fillText("沉浸式观影体验",105,612),t.font="20px Arial, sans-serif",t.fillStyle="rgba(255,255,255,.82)",t.fillText("4K ULTRA HD  /  DOLBY SURROUND",105,660);const o=new Bn(n);return o.colorSpace=Ie,o.anisotropy=8,o}function Ex(n,t,e){const o=w(7.2);bi=new St({color:15921644,roughness:.94,metalness:0,emissive:0,emissiveIntensity:0}),ml=bx(),t.add(k(.13,.14,2.76,n.black,5.34+.08,e+2.5,o));for(const a of[-1.2,1.2])t.add(k(.1,.06,.06,n.dark,5.34+.05,e+2.5,w(7.2+a)));t.add(k(.012,1.52,2.7,n.black,5.34+.062,e+1.67,o));const s=new Y(new wn(2.6,1.42),bi);s.rotation.y=Math.PI/2,s.position.set(5.34+.078,e+1.67,o),s.castShadow=!1,s.receiveShadow=!0,t.add(s),t.add(k(.03,.05,2.72,n.dark,5.34+.064,e+.885,o))}function Tx(n,t,e){const o=ge-r(14),s=w(7.2),a=new St({color:793126,emissive:1788526,emissiveIntensity:.12,roughness:.15,metalness:.2});t.add(k(.18,.03,.18,n.dark,10.41,o-.015,s)),t.add(Et(.024,.28,n.metal,10.41,o-.17,s,16)),t.add(Et(.045,.05,n.black,10.41,o-.325,s,16));const c=new At;c.position.set(10.41,o-.45,s),c.rotation.z=.1,c.add(ht(.38,.13,.29,.02,n.dark,0,0,0,3)),c.add(k(.3,.012,.22,n.black,0,.07,0));for(const f of[-.035,0,.035])c.add(k(.22,.01,.008,n.black,.04,f,.147));const d=Et(.052,.045,n.black,-.195,0,0,24);d.rotation.z=Math.PI/2,c.add(d);const l=Et(.04,.008,a,-.22,0,0,24);l.rotation.z=Math.PI/2,c.add(l),t.add(c);let h=!1;const u=()=>(h=!h,bi&&(bi.map=h?ml:null,bi.emissiveMap=h?ml:null,bi.emissive.setHex(h?16777215:0),bi.emissiveIntensity=h?.72:0,bi.color.setHex(h?16777215:15921644),bi.needsUpdate=!0),a.emissive.setHex(h?9166079:1788526),a.emissiveIntensity=h?2.2:.12,h);c.userData.openingMotion={toggle:u,update:()=>!1}}function Ax(n,t,e,i,o,s=0){const a=new At;a.add(k(.72,.86,.68,n.white,0,.43,0));const c=Et(.24,.055,n.dark,0,.45,.365,40);c.rotation.x=Math.PI/2,a.add(c);const d=Et(.18,.06,n.glass,0,.45,.4,40);d.rotation.x=Math.PI/2,a.add(d),a.add(k(.48,.1,.03,n.metal,0,.75,.35)),a.position.set(e,o,w(i)),a.rotation.y=s,t.add(a)}const wi=r(724),Cx=r(970),Rx=r(970),hc=r(1420),Ud=r(934),Fr=r(18);function ta(n,t,e,i){const a=i/24,c=r(27),d=r(16),l=e>0?Rx:Cx,h=(l-wi-Fr)/2,u=wi+h/2,f=wi+h+Fr+h/2,m=r(1052),g=m+9*c,x=g-13*c,_=e+10*a,p=m-Ud;t.add(k(h,d,p,n.floor,u,e-d/2,w(Ud+p/2)));for(let L=0;L<10;L+=1){const F=e+(L+1)*a;t.add(k(h,d,c,n.floor,u,F-d/2,w(m+L*c)))}for(let L=0;L<14;L+=1){const F=e+(10+L+1)*a;t.add(k(h,d,c,n.floor,f,F-d/2,w(g-L*c)))}for(const[L,F,X,W,V]of[[u-h/2+.08,m,g,e+a-d,_-d],[u+h/2-.08,m,g,e+a-d,_-d],[f-h/2+.08,g,x,_-d,e+i-d],[f+h/2-.08,g,x,_-d,e+i-d]])t.add(en([L,W,w(F)],[L,V,w(X)],.09,n.marble));const v=g+c/2,b=hc-v;t.add(k(l-wi,.16,b,n.floor,(wi+l)/2,_-.08,w((v+hc)/2)));const y=_-.16-e;t.add(k(l-wi,y,b,n.interiorWall,(wi+l)/2,e+y/2,w((v+hc)/2)));const A=wi+.04,T=u+h/2-.04,C=f-h/2+.04,R=f+h/2-.04,M=.9,S=(L,F,X)=>{const W=(Z,rt,ut,j)=>{const ft=new Y(new pe(Z,rt,ut,16),n.brass);ft.position.set(L,F+j,w(X)),ft.castShadow=!0,ft.receiveShadow=!0,t.add(ft)};W(.026,.038,.05,.025),W(.038,.018,.55,.325),W(.018,.024,.13,.655),W(.024,.028,.15,.825);const V=new Y(new de(.042,20,14),n.brass);V.position.set(L,F+.89,w(X)),V.castShadow=!0,t.add(V)};for(const[L,F,X,W,V]of[[A,m,g,e+a+M,_+M],[T,m,g,e+a+M,_+M],[C,g,x,_+a+M,e+i+M],[R,g,x,_+a+M,e+i+M]])t.add(en([L,W,w(F)],[L,V,w(X)],.05,n.wood)),t.add(en([L,W-.22,w(F)],[L,V-.22,w(X)],.035,n.dark)),t.add(en([L,W-.44,w(F)],[L,V-.44,w(X)],.022,n.brass));for(const L of[0,2,5,8])for(const F of[A,T])S(F,e+(L+1)*a,m+L*c);for(const L of[0,4,9,13]){const F=e+(10+L+1)*a;for(const X of[C,R])S(X,F,g-L*c)}const D=e>0?r(944):r(1034),z=wi+h+Fr/2;for(let L=0;L<14;L+=1){const F=g-L*c,X=Math.max(F-c/2,D),W=Math.min(F+c/2,v);if(W-X<=.001)continue;const V=e+(10+L+1)*a-d-e;t.add(k(Fr,V,W-X,n.interiorWall,z,e+V/2,w((X+W)/2)))}}function Px(n,t){ta(n,t,0,ce)}function Dx(n,t){const e=r(847),i=r(944),o=r(1034),s=r(220),a=r(6);for(const l of[i,o])t.add(k(r(18),s,a,n.dark,e,s/2,w(l)));t.add(k(r(18),a,o-i,n.dark,e,s+a/2,w((i+o)/2))),t.add(k(r(18),r(2),o-i,n.brass,e,r(1),w((i+o)/2)));const c=o-i-r(4),d=new At;d.add(k(c,s-r(8),r(5),n.wood,c/2,s/2,0)),d.add(k(r(10),r(6),r(6),n.brass,c-r(14),r(105),r(4))),d.position.set(e,0,w(i)),d.rotation.y=.35,t.add(d)}function Ix(n,t){const e=n.interiorWall,i=-r(40);t.add(k(r(114),.02,r(361),n.tile,r(913),.016,w(r(1114.5))));const o=new At;for(const m of[r(1215),r(1285)]){o.add(k(r(36),r(120),r(30),n.wood,r(943),r(60),w(m)));for(let g=0;g<3;g+=1)o.add(k(r(34),r(3),r(28),n.wood,r(943),r(26)+g*r(38),w(m)))}t.add(ie(o,{name:"储藏室 · 木质货架",room:"储藏室",floor:"一层",material:"木质货架",desc:"贴东墙两层货架，避让上跑斜板净空。"})),Dx(n,t),t.add(k(fe[5]-fe[4],r(40),r(12),e,(fe[4]+fe[5])/2,-r(20),w(r(1100))));const s=new At,a=r(538)+.29,c=r(1202);s.add(k(.58,.85,.6,n.white,a,i+.425,w(c))),s.add(k(.54,.02,.56,n.metal,a,i+.86,w(c))),s.add(k(.02,.14,.52,n.dark,a+.29,i+.76,w(c)));const d=Et(.2,.02,n.glass,a+.29,i+.44,w(c),40);d.rotation.z=Math.PI/2,s.add(d);const l=new Y(new xe(.205,.018,10,40),n.metal);l.rotation.y=Math.PI/2,l.position.set(a+.295,i+.44,w(c)),s.add(l),t.add(ie(s,{name:"盥洗区 · 洗衣机",room:"盥洗区",floor:"一层",material:"白色机身 / 玻璃舱门 / 不锈钢面板",desc:"贴西墙北端的滚筒洗衣机，正面朝东，与南侧洗手台成组布置。"}));const h=new At,u=r(534)+.31,f=r(1131);h.add(ht(.58,.72,.74,.015,n.wood,u,i+.36,w(f),3)),h.add(ht(.62,.06,.8,.02,n.white,u,i+.75,w(f),4)),h.add(ht(.38,.1,.32,.03,n.white,u+.05,i+.83,w(f),3)),h.add(k(.3,.02,.24,n.interior,u+.05,i+.878,w(f))),h.add(Et(.018,.22,n.metal,u-.19,i+.89,w(f),16)),h.add(k(.16,.03,.03,n.metal,u-.11,i+.995,w(f))),h.add(k(.02,.7,.6,n.glass,r(529),i+1.48,w(f)));for(const m of[-.31,.31])h.add(k(.03,.74,.025,n.metal,r(529),i+1.48,w(f+m)));h.add(k(.03,.025,.62,n.metal,r(529),i+1.13,w(f))),h.add(k(.03,.025,.62,n.metal,r(529),i+1.83,w(f))),t.add(ie(h,{name:"盥洗区 · 洗手台",room:"盥洗区",floor:"一层",material:"木质柜体 / 白色方盆 / 镜面",desc:"贴西墙南段的洗手台，方盆配单孔龙头，上方为金属边框镜面，面东使用。"}));for(const m of[r(1200),r(1240)])t.add(k(r(12),r(150),r(28),n.metal,r(532),i+r(75),w(m)))}function kh(n,t,e,i=fe[3]){const o=r(40),s=e-o/2-.02;t.add(k(r(24),o,we.E-we.C,n.interiorWall,fe[1],s,w((we.C+we.E)/2))),t.add(k(r(12),o,we.E-we.C,n.interiorWall,i,s,w((we.C+we.E)/2)));const a=fe[1]+r(12),c=i-r(6);for(const d of[we.C,we.E])t.add(k(c-a,o,r(12),n.interiorWall,(a+c)/2,s,w(d)))}function Hh(n,t,e,i=r(1242)){const o=r(40),s=e-o/2-.02;for(const d of[fe[4],fe[5]])t.add(k(r(12),o,we.H-i,n.interiorWall,d,s,w((i+we.H)/2)));const a=fe[4]+r(6),c=fe[5]-r(6);t.add(k(c-a,o,r(12),n.interiorWall,(a+c)/2,s,w(i))),t.add(k(c-a,o,r(24),n.wall,(a+c)/2,s,w(we.H)))}function Lx(n,t,e){const i=new At,o=r(562),s=r(1294);i.add(ht(r(64),r(5),r(48),r(2),n.white,o,e+r(2.5),w(s),3));const a=Et(r(15),r(1.6),n.interior,o+r(3),e+r(4.4),w(s),32);a.scale.z=.62,i.add(a),i.add(Et(r(3.5),r(1),n.metal,o-r(22),e+r(5.3),w(s),16));for(const h of[-r(13),r(13)])i.add(k(r(18),r(2),r(10),n.white,o+r(21),e+r(6),w(s+h)));i.add(Et(r(2),r(80),n.metal,r(529),e+r(100),w(s),12)),i.add(k(r(10),r(10),r(6),n.metal,r(533),e+r(120),w(s))),t.add(ie(i,{name:"北卫生间 · 蹲便器",room:"北卫生间",floor:"一层",material:"白色陶瓷 / 金属冲洗阀",desc:"西墙南段蹲便器，排水口在西端、脚踏板朝东，贴西墙设冲洗阀。"}));const c=new At,d=r(573),l=r(1374);c.add(k(r(90),r(2),r(88),n.tile,d,e+r(1),w(l))),c.add(Et(r(6),r(1),n.metal,d+r(12),e+r(2.6),w(l+r(14)),16)),c.add(Et(r(2.6),r(100),n.metal,r(533),e+r(110),w(l),14)),c.add(k(r(30),r(2.6),r(3),n.metal,r(548),e+r(160),w(l))),c.add(Et(r(10),r(1.6),n.metal,r(563),e+r(159),w(l),24)),c.add(k(r(3),r(18),r(3),n.metal,r(533),e+r(95),w(l+r(14)))),c.add(Et(r(4),r(3),n.metal,r(533),e+r(104),w(l+r(16)),16)),c.add(k(r(26),r(2),r(12),n.metal,r(541),e+r(85),w(r(1402)))),t.add(ie(c,{name:"北卫生间 · 淋浴洁具",room:"北卫生间",floor:"一层",material:"瓷砖底盘 / 金属花洒",desc:"西墙北端 0.9×0.88m 淋浴区，与蹲便器同侧且不设隔挡，配顶喷、手持花洒与地漏，地面 1% 找坡。"}))}function Ux(n,t,e){const i="二层北卫生间",o=r(706),s=new At,a=r(102);s.add(k(r(178),r(1.2),a,n.tile,r(617),e+r(.6),w(r(1369)))),s.add(k(r(84),r(4),r(6),n.tile,r(582),e+r(2),w(r(1318)))),s.add(k(r(6),r(4),r(44),n.tile,r(624),e+r(2),w(r(1340)))),s.add(k(r(82),r(4),r(6),n.tile,r(665),e+r(2),w(r(1362)))),s.add(Et(r(6),r(.8),n.metal,r(682),e+r(1.4),w(r(1398)),24));for(const u of[-r(2),r(2)])s.add(k(r(9),r(.4),r(.8),n.dark,r(682),e+r(1.9),w(r(1398)+u)));s.add(Et(r(1.3),r(100),n.metal,r(703),e+r(160),w(r(1362)),14)),s.add(k(r(32),r(2),r(2),n.metal,r(690),e+r(212),w(r(1362)))),s.add(Et(r(10),r(1.6),n.metal,r(674),e+r(210),w(r(1362)),24)),s.add(k(r(5),r(10),r(16),n.metal,r(702),e+r(105),w(r(1362)))),s.add(Et(r(1.2),r(70),n.metal,r(703),e+r(140),w(r(1378)),12)),s.add(Et(r(3.6),r(2.4),n.metal,r(694),e+r(112),w(r(1378)),16)),t.add(ie(s,{name:`${i} · 淋浴洁具`,room:i,floor:"二层",material:"瓷砖石基 / 金属花洒",desc:"二层平面图北端淋浴区：东墙立杆配顶喷与手持花洒，东北角地漏，z13.18/z13.62 设 L 形挡水条。"}));const c=new At,d=r(1242);c.add(ht(r(17),r(40),r(50),r(2),n.white,o-r(8.5),e+r(55),w(d),3)),c.add(ht(r(50),r(16),r(38),r(10),n.white,r(660),e+r(36),w(d),4)),c.add(ht(r(46),r(3),r(34),r(3),n.white,r(660),e+r(45.5),w(d),4)),c.add(k(r(20),r(32),r(30),n.white,r(672),e+r(16),w(d))),c.add(Et(r(2.5),r(1.2),n.metal,r(697),e+r(75.6),w(d),20)),t.add(ie(c,{name:`${i} · 坐便器`,room:i,floor:"二层",material:"白色陶瓷 / 金属冲水按钮",desc:"二层平面图中部坐便器：水箱贴东墙、便器朝西，避让北侧淋浴挡水条。"}));const l=new At,h=r(1129);l.add(ht(r(62),r(70),r(86),r(1.5),n.wood,r(673),e+r(35),w(h),3)),l.add(ht(r(66),r(4),r(90),r(1.2),n.white,r(673),e+r(72),w(h),4)),l.add(ht(r(35),r(9),r(47),r(2),n.white,r(666),e+r(78),w(h),3)),l.add(k(r(30),r(2),r(40),n.interior,r(666),e+r(83),w(h))),l.add(Et(r(1.6),r(20),n.metal,r(699),e+r(87),w(h),14)),l.add(k(r(14),r(2.4),r(2.4),n.metal,r(692),e+r(96),w(h))),l.add(k(r(2),r(72),r(80),n.glass,r(705),e+r(150),w(h)));for(const u of[-r(42),r(42)])l.add(k(r(2.4),r(76),r(2.4),n.metal,r(705),e+r(150),w(h+u)));t.add(ie(l,{name:`${i} · 洗手台`,room:i,floor:"二层",material:"木质柜体 / 陶瓷方盆 / 镜面",desc:"二层平面图南端洗手台：贴东墙，台面 900 长、660 深，方盆配单孔龙头，上方挂镜。"}))}function Vh(n,t,e){const i=[];for(const[o,s]of[[10.7,6.2],[15.2,5.8],[4.4,3],[15.4,11.5]]){n.add(Et(.22,.045,t.light,o,e-.06,w(s),32));const a=new ca(16767144,0,9.5,2);a.position.set(o,e-.24,w(s)),a.userData.maxIntensity=45,n.add(a),i.push(a)}n.userData.lamps=i}function Nx(n,t,e){const s=new At;s.add(ht(.34,.95,1.2,.012,n.wood,5.45,e+.475,w(3.66),3)),s.add(ht(.38,.04,1.26,.008,n.white,5.45,e+.97,w(3.66),3));for(const l of[-.4,0,.4])s.add(k(.012,.78,.012,n.dark,5.45+.17,e+.49,w(3.66+l)));for(const l of[-.2,.2])s.add(k(.02,.025,.1,n.brass,5.45+.18,e+.56,w(3.66+l)));s.add(Et(.07,.18,n.white,5.45,e+1.08,w(3.66+.42),16)),t.add(ie(s,{name:"门厅 · 鞋柜",room:"门厅",floor:"一层",material:"木质柜体 / 白色台面 / 黄铜拉手",desc:"门厅西墙鞋柜，柜门朝东，三格门配黄铜拉手，台面点缀花器。"}));const a=6.02,c=3.66,d=new At;d.add(ht(.34,.09,.46,.035,n.fabric,a,e+.44,w(c),4));for(const[l,h]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]])d.add(Le([a+l,e+.005,w(c+h)],[a+l,e+.4,w(c+h)],.014,.019,n.dark,12));d.add(ht(.36,.015,.48,.006,n.leather,a,e+.5,w(c),2)),t.add(ie(d,{name:"门厅 · 软包换鞋凳",room:"门厅",floor:"一层",material:"软包凳面 / 细木腿",desc:"鞋柜前东侧的软包换鞋凳，凳面皮革滚边。"}))}function Fx(n,t){const e=-r(45)+.4;t.add(k(13-9.94,.4,14.32-9.28,n.plinth,(9.94+13)/2,e-.22,w((9.28+14.32)/2)));const i=E=>(E.castShadow=!0,E.receiveShadow=!0,t.add(E),E),o=new St({color:3813156,roughness:1}),s=new St({color:3099218,roughness:.12,metalness:.35}),a=new St({color:7304303,roughness:.85}),c=new St({color:2763816,roughness:.95,side:pn}),d=new St({color:4156218,roughness:.95,flatShading:!0}),l=new St({color:5603138,roughness:.95,flatShading:!0}),h=new St({color:3102003,roughness:.95,flatShading:!0}),u=new At,f=E=>(E.castShadow=!0,E.receiveShadow=!0,u.add(E),E);u.add(k(.5,.05,2.36,o,12.74,e+.397,w(11.9)));const m=[14256539,15920610,15123279];for(const[E,q]of[11.05,11.9,12.75].entries()){for(const[ct,bt,_t,Vt,Nt]of[[0,0,.66,.24,d],[-.1,-.14,.56,.18,l],[.08,.16,.58,.17,h],[.02,-.02,.82,.16,l]])f(new Y(new li(Vt,1),Nt)).position.set(12.78+ct,e+_t,w(q+bt));for(const[ct,[bt,_t,Vt]]of[[-.12,.1,.86],[.12,-.06,.92],[0,.22,.8],[.06,-.2,.84],[-.06,-.02,.98]].entries()){u.add(Et(.005,Vt-.42,h,12.78+bt,e+(Vt+.42)/2,w(q+_t),6));const Nt=new St({color:m[(E+ct)%3],roughness:.7});f(new Y(new li(.035,1),Nt)).position.set(12.78+bt,e+Vt,w(q+_t))}}u.position.y=-.4,t.add(ie(u,{name:"天井 · 石砌花池",room:"天井",floor:"室外",material:"培土 / 灌木花枝",desc:"贴天井东侧的地栽绿化带，长 2.4m、宽 0.5m，无池壁边框，三丛灌木与点缀花枝。"}));const g=new St({color:9146505,roughness:.9}),x=new St({color:4935754,roughness:.95}),_=9.34,p=14.32,v=9.94,b=10.94,y=12.1;i(k(13-b,.03,p-_,g,(b+13)/2,e-.017,w((_+p)/2))),i(k(b-v,.03,y-_,g,(v+b)/2,e-.017,w((_+y)/2)));for(let E=_+.59;E<p-.04;E+=.59){const q=E>y?b:v;i(k(13-q,.004,.012,x,(q+13)/2,e+.001,w(E)))}for(let E=v+.76;E<13-.05;E+=.76)i(k(.012,.004,y-_,x,E,e+.001,w((_+y)/2))),E>b&&i(k(.012,.004,p-y,x,E,e+.001,w((y+p)/2)));const A=-r(45),T=9.82,C=13.12;for(const[E,q,ct]of[[14.32,14.62,0],[14.62,14.92,-.225]])i(k(C-T,ct-.03-A,q-E,n.plinth,(T+C)/2,(ct-.03+A)/2,w((E+q)/2))),i(k(C-T,.03,q-E,g,(T+C)/2,ct-.03/2,w((E+q)/2)));const R=new St({color:3813156,roughness:1});i(k(b-v-.04,.05,p-y-.04,R,(v+b)/2,e-.005,w((y+p)/2)));const M=new St({color:5012029,roughness:.9}),S=new St({color:3038003,roughness:.85,side:He}),D=10.44,z=13.15;for(const[E,q,ct,bt,_t]of[[.02,.02,1.12,.33,.18],[-.2,.16,.94,.3,.34],[.22,-.14,.88,.28,.36],[-.12,-.22,.76,.27,.42],[.16,.26,.72,.26,.44],[-.24,-.06,.58,.24,.5],[.1,-.04,.5,.23,.52]]){const Vt=D+E,Nt=z+q;i(Le([D,e+.02,w(z)],[Vt,e+ct,w(Nt)],.02,.013,M,8));const qt=i(new Y(new de(1,14,10),S));qt.position.set(Vt,e+ct,w(Nt)),qt.scale.set(bt,.022,bt*.88),qt.rotation.set(_t,E*2.2,q*1.6)}const L=10.4,F=w(11.5),X=w(10.6),W=w(9.9);i(new Y(new pe(.56,.6,.12,8),n.plinth)).position.set(L,e+.06,F);const Z=[[.36,0],[.44,0],[.46,.05],[.46,.42],[.44,.48],[.38,.5],[.33,.48],[.33,.08]].map(([E,q])=>new Rt(E,q));i(new Y(new zn(Z,48),n.plinth)).position.set(L,e+.12,F),i(new Y(new pe(.328,.328,.4,32,1,!0),c)).position.set(L,e+.36,F),t.add(Et(.326,.01,s,L,e+.3,F,32));const j=new St({color:3815990,roughness:.55,metalness:.4});t.add(k(.32,.06,.28,j,L,e+.5,F)),t.add(k(.16,.44,.18,j,L,e+.75,F)),t.add(Et(.022,.14,j,L,e+1.04,F,12));const ft=i(new Y(new Je(.38,.03,.03),j));ft.position.set(L+.19,e+1.04,F),t.add(ft),t.add(Et(.025,.06,j,L+.38,e+1.04,F,10));const lt=new St({color:11051666,roughness:.4,metalness:.6}),wt=i(new Y(new pe(.025,.025,.9,16),lt));wt.rotation.x=Math.PI/2,wt.position.set(L,e+.6,w(11.05)),t.add(wt);const ot=new St({color:10132122,roughness:.6,metalness:.35});t.add(k(.44,.05,.34,n.plinth,L,e+.025,X)),t.add(k(.4,.28,.3,ot,L,e+.19,X)),t.add(k(.18,.16,.2,ot,L,e+.41,X-.05)),t.add(k(.1,.08,.06,ot,L-.18,e+.34,X+.12));const K=i(new Y(new pe(.025,.025,.72,16),lt));K.rotation.x=Math.PI/2,K.position.set(L,e+.6,w(10.36)),t.add(K);const Q=new St({color:15262940,roughness:.55,metalness:.15});t.add(k(.9,.06,.9,n.plinth,L,e+.03,W)),t.add(Et(.4,2,Q,L,e+1.06,W,32));const xt=[[0,0],[.08,.24],[.18,.36],[.3,.4],[.4,.4],[.4,0]].map(([E,q])=>new Rt(E,q)),nt=i(new Y(new zn(xt,32),Q));nt.position.set(L,e+2.06,W),t.add(nt);const at=i(nt.clone());at.rotation.z=Math.PI,at.position.set(L,e+.06,W),t.add(at),t.add(Et(.02,.06,j,L,e+2.54,W,10)),t.add(Et(.04,.015,j,L+.41,e+1.5,W,12)),t.add(k(.08,.3,.6,ot,L-.28,e+.21,W)),t.add(k(.08,.3,.6,ot,L+.28,e+.21,W));const Ct=i(new Y(new pe(.02,.02,2.2,14),lt));Ct.rotation.z=Math.PI/2,Ct.position.set(L-1,e+.6,W+.1),t.add(Ct);const Xt=9.98,N=12.38,B=9.36,J=9.86,st=(Xt+N)/2,O=w((B+J)/2),it=e+.82;t.add(k(N-Xt-.16,.08,J-B-.16,a,st,e+.04,O)),t.add(k(N-Xt-.04,.68,J-B-.04,n.plinth,st,e+.42,O));for(const E of[10.58,11.18,11.78])t.add(k(.008,.56,.006,a,E,e+.44,w(J-.018)));const et=(E,q,ct,bt)=>t.add(k(q-E,.05,bt-ct,n.white,(E+q)/2,it-.025,w((ct+bt)/2)));et(Xt,10.29,B,J),et(10.81,N,B,J),et(10.29,10.81,B,9.44),et(10.29,10.81,9.8,J);const dt=10.55,Dt=9.62;for(const E of[-1,1])t.add(k(.58,.012,.03,n.metal,dt,it+.002,w(Dt+E*.195))),t.add(k(.03,.012,.42,n.metal,dt+E*.275,it+.002,w(Dt))),t.add(k(.52,.18,.012,n.metal,dt,it-.09,w(Dt+E*.174))),t.add(k(.012,.18,.36,n.metal,dt+E*.254,it-.09,w(Dt)));t.add(k(.52,.012,.36,n.metal,dt,it-.18,w(Dt))),t.add(Et(.035,.006,n.dark,dt,it-.172,w(Dt),16)),t.add(Et(.032,.03,n.metal,dt,it+.015,w(9.4),16)),i(new Y(new vn(new Cn([new U(dt,it+.02,w(9.4)),new U(dt,it+.24,w(9.4)),new U(dt,it+.32,w(9.48)),new U(dt,it+.3,w(9.58)),new U(dt,it+.22,w(9.6))]),24,.014,10),n.metal)),t.add(k(.05,.015,.02,n.metal,dt+.05,it+.06,w(9.4))),t.add(ht(.42,.025,.3,.01,n.wood,11.6,it+.013,w(9.7),2)),t.add(k(.16,.008,.035,n.metal,11.56,it+.03,w(9.7))),t.add(k(.07,.02,.025,n.dark,11.43,it+.032,w(9.7)));const Ft=[[.04,0],[.12,.015],[.165,.1],[.17,.105],[.16,.11],[.115,.03],[.04,.012]].map(([E,q])=>new Rt(E,q));for(const E of[0,.05])i(new Y(new zn(Ft,32),n.white)).position.set(12.12,it+E,w(9.68));for(const[E,q]of[[-.05,-.03],[.05,.02],[0,-.06]])i(new Y(new li(.05,1),l)).position.set(12.12+E,it+.14,w(9.68+q));const I=Et(.012,.42,n.metal,11.75,e+.6,w(J+.03),12);I.rotation.z=Math.PI/2,t.add(I);for(const E of[-1,1])t.add(k(.02,.03,.05,n.metal,11.75+E*.2,e+.6,w(J+.005)));t.add(ht(.24,.32,.02,.008,n.linen,11.75,e+.45,w(J+.045),2))}function Ox(n,t,e){const s=w(4.73),a=new St({color:726562,emissive:2056076,emissiveIntensity:.5,roughness:.24,metalness:.1});t.add(k(.36,.04,.28,n.black,12.57,e+.02,s)),t.add(ht(.42,.92,.38,.012,n.dark,12.57,e+.5,s,3)),t.add(k(.44,.02,.4,n.black,12.57,e+.97,s)),t.add(k(.34,.014,.012,n.brass,12.57,e+.88,w(4.54+.008))),t.add(k(.05,.016,.012,n.light,12.57+.12,e+.8,w(4.54+.008)));const c=new At;c.position.set(12.57,e+.97,s-.03),c.rotation.x=.3,c.add(k(.36,.26,.02,n.black,0,.15,0)),c.add(k(.32,.22,.008,a,0,.15,-.013)),t.add(c),t.add(k(.3,.015,.1,n.dark,12.57,e+.74,w(4.54+.41)));for(const d of[-.07,.07]){const l=Et(.017,.18,n.black,12.57+d,e+.756,w(4.95),12);l.rotation.z=Math.PI/2,t.add(l);const h=Et(.021,.025,n.brass,12.57+d+.09,e+.756,w(4.54+.41),12);h.rotation.z=Math.PI/2,t.add(h)}}function zx(n,t,e){const i=ge-r(14),o=i-e,s=document.createElement("canvas");s.width=1024,s.height=1024;const a=s.getContext("2d"),c=a.createImageData(1024,1024);for(let Ut=0;Ut<1024;Ut+=1)for(let Kt=0;Kt<1024;Kt+=1){const oe=Kt+8*Math.sin(Ut*.011)+3*Math.sin(Ut*.037+Kt*.006),be=Math.sin(oe*.16)*4.2+Math.sin(oe*.51)*2.1+Math.sin(oe*1.43)*.8,hn=Math.sin(Kt*12.9898+Ut*78.233)*43758.5453%1,P=be+hn*2.4,tt=(Ut*1024+Kt)*4;c.data[tt]=181+P,c.data[tt+1]=142+P*.82,c.data[tt+2]=104+P*.62,c.data[tt+3]=255}a.putImageData(c,0,0);let d=911;const l=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let Ut=0;Ut<250;Ut+=1){const Kt=l()*1024,oe=(l()-.5)*22;a.beginPath(),a.moveTo(Kt,-12),a.bezierCurveTo(Kt+oe,280,Kt-oe,730,Kt+oe*.3,1036),a.strokeStyle=l()>.42?"#806044":"#e0c39d",a.globalAlpha=.035+l()*.055,a.lineWidth=.45+l()*1.1,a.stroke()}for(let Ut=0;Ut<5;Ut+=1){const Kt=l()*1024,oe=l()*1024;for(let be=12;be<76;be+=8)a.beginPath(),a.ellipse(Kt,oe,be*.3,be,.03,0,Math.PI*2),a.strokeStyle="#76543a",a.globalAlpha=.045,a.lineWidth=1.2,a.stroke()}a.globalAlpha=1;const h=new Bn(s);h.colorSpace=Ie,h.wrapS=h.wrapT=Mn,h.anisotropy=8;const u=(Ut,Kt,oe=0)=>{const be=h.clone();return be.repeat.set(Ut,Kt),be.center.set(.5,.5),be.rotation=oe,new Ee({map:be,bumpMap:be,bumpScale:.0014,color:16777215,roughness:.62,clearcoat:.1,clearcoatRoughness:.55,specularIntensity:.35,envMapIntensity:.65})},f=u(1.1,1.1),m=u(3.5/.9,1,Math.PI/2),g=u(1.4/.9,o/.9),x=u(1,1),_=u(1,1);_.color.setHex(10127479);const p=document.createElement("canvas");p.width=256,p.height=256;const v=p.getContext("2d");v.fillStyle="#f3f0e9",v.fillRect(0,0,256,256);for(let Ut=0;Ut<256;Ut+=3)v.strokeStyle=Ut%6===0?"rgba(105,91,73,.13)":"rgba(255,255,255,.28)",v.beginPath(),v.moveTo(Ut+.5,0),v.lineTo(Ut+.5,256),v.stroke(),v.beginPath(),v.moveTo(0,Ut+.5),v.lineTo(256,Ut+.5),v.stroke();const b=new Bn(p);b.colorSpace=Ie,b.wrapS=b.wrapT=Mn,b.repeat.set(5,5),b.anisotropy=8;const y=Ut=>new Ee({color:Ut,map:b,bumpMap:b,bumpScale:8e-4,roughness:.93,sheen:.62,sheenRoughness:.68,sheenColor:new Yt(16775146),envMapIntensity:.65}),A=y(13352103),T=y(14537149),C=y(12168085),R=y(13221288),M=new At;t.add(M);const S=.43,D=new At,z=1.4,L=.34,F=o-.02;D.add(ht(z,.06,L-.055,.012,_,0,.03,-.012,3)),D.add(ht(z,S-.045,L,.012,g,0,.045+(S-.045)/2,0,3)),D.add(k(z,F-S,.03,g,0,S+(F-S)/2,-L/2+.015));for(const Ut of[-1,1])D.add(k(.05,F-S,L,g,Ut*(z/2-.025),S+(F-S)/2,0));D.add(k(z,.05,L,g,0,F-.025,0)),D.add(k(.55,F-S-.05,.024,g,-.4,S+(F-S)/2,L/2-.008));const X=Et(.014,.03,n.brass,-.2,1.05,L/2+.012,14);X.rotation.x=Math.PI/2,D.add(X),D.add(k(.04,F-S,L-.04,g,-.125,S+(F-S)/2,0));const W=4,V=(F-S-.1)/W;for(let Ut=0;Ut<=W;Ut+=1){const Kt=S+.05+Ut*V;D.add(k(.775,.035,L-.05,g,.2875,Kt,.01)),Ut>0&&D.add(k(.72,.012,.018,n.light,.2875,Kt-.026,.1))}const Z=[5859166,10848866,14142388,7295296,9476237].map(Ut=>new St({color:Ut,roughness:.9}));for(let Ut=0;Ut<W;Ut+=1){const Kt=S+.05+Ut*V+.0175;for(let oe=0;oe<6;oe+=1){const be=.22+(oe*5+Ut*2)%4*.024,hn=k(.05+oe%2*.014,be,.2,Z[(oe+Ut)%5],-.05+oe*.068,Kt+be/2,.02);oe===5&&(hn.rotation.z=-.14),D.add(hn)}}D.position.set(17.75,e,w(3.68)),D.rotation.y=-Math.PI/2,M.add(D);const rt=new At,ut=3.3,j=.34;rt.add(ht(ut,.06,j-.055,.012,_,0,.03,-.012,3)),rt.add(ht(ut,S-.045,j,.012,g,0,.045+(S-.045)/2,0,3)),rt.add(k(ut,F-S,.03,g,0,S+(F-S)/2,-j/2+.015));for(const Ut of[-1,1])rt.add(k(.05,F-S,j,g,Ut*(ut/2-.025),S+(F-S)/2,0));rt.add(k(ut,.05,j,g,0,F-.025,0));const ft=4,lt=(F-S-.1)/ft;for(let Ut=0;Ut<=ft;Ut+=1){const Kt=S+.05+Ut*lt;rt.add(k(ut-.14,.035,j-.05,g,0,Kt,.01)),Ut>0&&rt.add(k(ut-.2,.012,.018,n.light,0,Kt-.026,.1))}for(let Ut=0;Ut<ft;Ut+=1){const Kt=S+.05+Ut*lt+.0175;for(let oe=0;oe<14;oe+=1){const be=.22+(oe*5+Ut*2)%4*.024,hn=k(.05+oe%2*.014,be,.2,Z[(oe+Ut)%5],-1.35+oe*.2,Kt+be/2,.02);oe===13&&(hn.rotation.z=-.14),rt.add(hn)}}rt.position.set(17.75,e,w(6.03)),rt.rotation.y=-Math.PI/2,M.add(rt);const wt=new St({color:9209984,roughness:.9}),ot=new At,K=.85,Q=.55,xt=1.02;ot.add(ht(K+.06,.08,Q+.04,.02,wt,0,.04,0,3)),ot.add(ht(K,xt,Q,.02,n.dark,0,.08+xt/2,0,4)),ot.add(ht(K+.03,.04,Q+.03,.008,n.dark,0,.08+xt+.02,0,3)),ot.add(k(K-.1,.006,.012,n.brass,0,.08+xt-.05,-Q/2-.004));const nt=new Y(new pe(.2,.2,.02,32),new St({color:2236445,roughness:.6,metalness:.35}));nt.rotation.x=Math.PI/2,nt.position.set(0,.08+xt*.45,Q/2+.005),ot.add(nt);const at=Et(.011,.16,n.brass,0,.08+xt*.45,Q/2+.025,10);at.rotation.x=Math.PI/2,ot.add(at),ot.add(Et(.05,.015,n.brass,K/4,.08+xt+.05,0,16)),ot.add(k(.005,.005,.05,n.brass,K/4,.08+xt+.045,.025)),ot.position.set(17.645,e,w(8.405)),ot.rotation.y=-Math.PI/2,M.add(ot);const Ct=16.68,Xt=3.75,N=1.8;M.add(ht(N-.14,.06,1.14,.012,_,Ct,e+.03,w(Xt-.025),3)),M.add(ht(N,S-.045,1.38,.018,m,Ct,e+.045+(S-.045)/2,w(Xt),4)),M.add(ht(N-.08,.16,1.26,.06,T,Ct,e+S+.08,w(Xt),5));for(const Ut of[-.58,.58])M.add(k(.009,.31,.009,_,Ct+Ut,e+.245,w(3.754)));const B=Et(.12,.56,T,16.7,e+S+.28,w(3.75),32);B.rotation.z=Math.PI/2,M.add(B);const J=new At,st=.42,O=.42,it=.95;J.add(ht(st+.02,.05,O+.02,.01,n.dark,0,.025,0,3)),J.add(ht(st,it-.05,O,.02,n.white,0,.05+(it-.05)/2,0,4)),J.add(k(st-.1,.18,.012,n.dark,0,it-.22,O/2+.004)),J.add(k(st-.1,.02,.012,n.brass,0,it-.12,O/2+.004)),J.add(Et(.05,.16,n.glass,0,it-.22,O/2+.03,20)),J.add(k(st-.06,.06,.05,n.dark,0,it-.4,O/2+.018)),J.position.set(13.81,e,w(3.25)),M.add(J);const et=15.3,dt=5.99,Dt=.45,Ft=1.65,I=.32,E=new yn;E.moveTo(-Dt,-Ft),E.lineTo(Dt,-Ft),E.lineTo(Dt,Ft),E.lineTo(-Dt+I,Ft),E.absarc(-Dt+I,Ft-I,I,Math.PI/2,Math.PI,!1),E.lineTo(-Dt,-Ft),E.closePath();const q=new Y(new ei(E,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:3,curveSegments:32}),f);q.rotation.x=-Math.PI/2,q.position.set(et,e+.745,w(dt)),q.castShadow=!0,q.receiveShadow=!0,M.add(q),M.add(ht(.78,.745,.13,.032,f,et,e+.3725,w(7.575),5)),M.add(ht(.78,.745,.18,.026,m,et,e+.3725,w(4.43),5)),M.add(ht(.66,.055,.12,.012,_,et,e+.0275,w(7.575),3));const ct=e+.843,bt=[[.045,0],[.095,.02],[.115,.11],[.095,.2],[.05,.26],[.055,.3]].map(([Ut,Kt])=>new Rt(Ut,Kt)),_t=new Y(new zn(bt,36),n.white);_t.position.set(et,ct,w(4.85)),_t.castShadow=!0,M.add(_t);const Vt=new St({color:9072466,roughness:.9});for(let Ut=0;Ut<7;Ut+=1){const Kt=Ut*Math.PI*2/7,oe=[et+Math.cos(Kt)*.19,ct+.62+Ut%3*.09,w(4.85)+Math.sin(Kt)*.15];M.add(Le([et,ct+.28,w(4.85)],oe,.004,.002,Vt,8));const be=new Y(new li(.045,1),n.linen);be.scale.y=.8,be.position.set(...oe),M.add(be)}const Nt=(Ut,Kt,oe,be,hn,P=0)=>{const tt=new At;tt.add(ht(Ut,oe,Kt,.006,be,0,0,0,2)),tt.add(k(Ut-.016,oe-.01,Kt-.012,n.white,.01,0,0)),tt.position.set(et,ct+oe/2,w(hn)),tt.rotation.y=P,M.add(tt)};Nt(.32,.44,.03,n.leather,5.2,.06),Nt(.29,.4,.026,n.linen,5.24,-.05);const qt=new Ee({color:12571352,roughness:.05,transparent:!0,opacity:.55});M.add(Et(.036,.115,n.glass,et+.06,ct+.0575,w(5.9),24)),M.add(Et(.031,.07,qt,et+.06,ct+.045,w(5.9),24)),M.add(ht(.05,.018,.16,.008,n.black,et-.05,ct+.009,w(6.5),2)),Nt(.3,.42,.025,n.fabricDark,7,.1);const H=new At,G=2.9;H.add(ht(G-.12,.1,.78,.02,x,0,.05,0,3)),H.add(ht(G,.24,.88,.055,A,0,.22,0,5)),H.add(ht(G,.46,.17,.055,A,0,.56,-.355,5));for(let Ut=0;Ut<3;Ut+=1){const Kt=(Ut-1)*.88;H.add(ht(.85,.17,.7,.065,T,Kt,.425,.05,5));const oe=ht(.83,.4,.16,.065,T,Kt,.68,-.235,5);oe.rotation.x=-.1,H.add(oe)}for(const Ut of[-1,1])H.add(ht(.15,.36,.86,.055,A,Ut*(G/2-.075),.5,0,5));H.position.set(14.41,e,w(6.3)),H.rotation.y=-Math.PI/2,t.add(H);const gt=new At,Pt=.52,Tt=2.2,It=.38;gt.add(ht(Pt,.05,Tt,.018,x,0,It,0,3)),gt.add(ht(Pt-.09,.022,Tt-.1,.01,_,0,.14,0,3));for(const Ut of[-1,1])for(const Kt of[-1,1])gt.add(Le([Ut*(Pt/2-.055),0,Kt*(Tt/2-.085)],[Ut*(Pt/2-.045),It-.02,Kt*(Tt/2-.075)],.015,.02,x,12));gt.add(k(.26,.012,.34,n.black,-.03,It+.031,.16)),gt.add(k(.22,.02,.3,n.linen,-.03,It+.047,.16)),gt.position.set(13.47,e,w(6.3)),t.add(gt),t.add(k(2.9,.014,4.2,C,16.1,e+.007,w(5.86))),t.add(k(2.7,.014,4,R,16.1,e+.018,w(5.86)));const kt=new At;kt.add(ht(.56,.05,.54,.015,x,0,.42,0,3)),kt.add(ht(.52,.1,.5,.045,T,0,.49,.01,5));const $=ht(.5,.42,.09,.045,T,0,.74,-.225,5);$.rotation.x=-.13,kt.add($);for(const Ut of[-1,1])kt.add(Le([Ut*.27,.005,.26],[Ut*.23,.44,.22],.017,.024,x,14)),kt.add(Le([Ut*.27,.005,-.26],[Ut*.21,.9,-.27],.017,.022,x,14)),kt.add(Le([Ut*.225,.66,-.24],[Ut*.25,.62,.2],.018,.018,x,14)),kt.add(Le([Ut*.25,.44,.22],[Ut*.25,.62,.2],.014,.014,x,12));kt.add(ht(.5,.05,.05,.015,x,0,.93,-.285,3)),kt.position.set(16.2,e,w(5.3)),kt.rotation.y=-Math.PI/2+.15,t.add(kt);const Lt=new At,Ot=new St({color:14275527,roughness:.82}),Gt=[[.135,0],[.17,.025],[.195,.32],[.185,.39],[.17,.4]].map(([Ut,Kt])=>new Rt(Ut,Kt)),vt=new Y(new zn(Gt,48),Ot);vt.castShadow=!0,vt.receiveShadow=!0,Lt.add(vt),Lt.add(Et(.155,.018,n.dark,0,.372,0,32));const mt=new wn(.13,.48,4,12),zt=mt.attributes.position;for(let Ut=0;Ut<zt.count;Ut+=1){const Kt=(zt.getY(Ut)+.24)/.48;zt.setX(Ut,zt.getX(Ut)*Math.pow(Math.sin(Math.PI*Kt),.65)),zt.setY(Ut,Kt*.48),zt.setZ(Ut,Math.sin(Kt*Math.PI)*.065-Kt*Kt*.075)}mt.computeVertexNormals();const Wt=[2707254,3629639].map(Ut=>new St({color:Ut,roughness:.78,side:He})),$t=new St({color:6713426,roughness:.9});for(const[Ut,Kt,oe,be]of[[0,0,1.28,.04],[-.065,.045,1.02,-.09],[.06,-.045,.82,.1]]){const hn=Ut+be,P=.37+oe;Lt.add(Le([Ut,.36,Kt],[hn,P,Kt],.014,.007,$t,12));for(let tt=0;tt<7;tt+=1){const yt=tt*2.399+Ut*11,Mt=new Y(mt,Wt[tt%2]);Mt.position.set(hn+Math.cos(yt)*.055,P-.1-tt%3*.12,Kt+Math.sin(yt)*.055),Mt.rotation.set(.42+tt%2*.32,yt,(tt%2?-1:1)*(.48+tt%3*.13)),Mt.scale.setScalar(.82+tt%3*.1),Mt.castShadow=!0,Lt.add(Mt)}}Lt.position.set(12.55,e,w(4.15)),t.add(Lt);const te=Lt.clone(!0);te.position.set(15.1,e,w(3.4)),te.rotation.y=.9,t.add(te);const me=new At,_e=.34,Re=.34,Ye=1.72;me.add(ht(_e,Ye,Re,.03,n.white,0,Ye/2,0,5)),me.add(k(_e-.05,.06,Re-.05,n.dark,0,Ye-.045,0)),me.add(k(_e-.16,.1,.012,n.light,0,Ye-.28,Re/2-.002)),me.add(ht(_e+.01,.03,Re+.01,.008,n.white,0,.015,0,3)),me.position.set(16.25,e,w(8.81)),t.add(me);const mi=(Ut,Kt,oe)=>{t.add(k(Ut,Kt,.022,x,17.2,oe,w(3.06))),t.add(k(Ut-.05,Kt-.05,.012,n.linen,17.2,oe,w(3.06)-.012))};mi(.26,.32,e+1.6),mi(.22,.26,e+1.98),t.add(k(4,.1,.16,x,15.6,i-.11,w(3.38))),t.add(k(3.9,.018,.03,n.light,15.6,i-.05,w(3.24))),t.add(k(.16,.1,4.1,x,17.62,i-.11,w(6.65))),t.add(k(.03,.018,4,n.light,17.76,i-.05,w(6.65)));for(const[Ut,Kt]of[[16.1,4.9],[17.15,4.9],[16.1,7.2],[17.15,7.2]])t.add(k(.11,.014,.11,n.white,Ut,i-.007,w(Kt))),t.add(k(.065,.016,.065,n.light,Ut,i-.01,w(Kt)));const $n=new Ee({color:16447214,roughness:.95,transparent:!0,opacity:.34,side:He,depthWrite:!1,sheen:.4,sheenColor:new Yt(16777215)}),ms=(Ut,Kt,oe,be,hn)=>{const P=new wn(Ut,Kt,72,1),tt=P.attributes.position;for(let Mt=0;Mt<tt.count;Mt+=1)tt.setZ(Mt,Math.sin((tt.getX(Mt)/Ut+.5)*Math.PI*2*be)*hn);P.computeVertexNormals();const yt=new Y(P,oe);return yt.castShadow=!1,yt.receiveShadow=!1,yt},Ji=i-.04-(e+.63),gs=ms(3.5,Ji,$n,10,.035);gs.position.set(15.75,e+.63+Ji/2,w(3.13)),t.add(gs);const Yi=i-.04-(e+.02),To=ms(4.1,Yi,$n,11,.035);To.rotation.y=Math.PI/2,To.position.set(17.85,e+.02+Yi/2,w(6.65)),t.add(To);const dn=new At;dn.name="SecondFloor_Lounge_CeilingFan",dn.add(Et(.025,.34,n.dark,0,.24,0,24));const Qi=new At;Qi.add(Et(.12,.12,x,0,0,0,40)),Qi.add(Et(.1,.045,n.light,0,-.08,0,40));for(let Ut=0;Ut<3;Ut+=1){const Kt=new At;Kt.rotation.y=Ut*Math.PI*2/3+.18,Kt.position.y=.012;const oe=ht(.98,.024,.19,.045,x,.55,0,0,5);oe.rotation.x=.065,oe.userData.noShadow=!0,Kt.add(oe);const be=ht(.74,.006,.012,.003,n.light,.49,.015,0,3);be.rotation.x=.065,be.userData.noShadow=!0,Kt.add(be),Qi.add(Kt)}dn.add(Qi),dn.userData.interactiveFan=!0,dn.userData.rotor=Qi,dn.userData.spinEnabled=!1,dn.userData.spinSpeed=2.2,dn.userData.toggleSpin=()=>(dn.userData.spinEnabled=!dn.userData.spinEnabled,dn.userData.spinEnabled),dn.position.set(15.2,ge-.43,w(5.8)),t.add(dn)}function Bx(n,t,e){Ax(n,t,17.45,9.65,e,-Math.PI/2);const i=new At;i.add(k(.6,.55,.5,n.white,0,.275,0)),i.add(k(.5,.02,.4,n.metal,0,.56,0)),i.position.set(17.3,e,w(10.4)),i.rotation.y=-.35,t.add(i);const o=e+2.15,s=ge-r(14);t.add(k(2.6,.04,.04,n.metal,15.6,o,w(12.9)));for(const a of[14.4,16.8]){const c=s-o;t.add(k(.035,c,.035,n.metal,a,o+c/2,w(12.9)))}}function kx(n){const t=new At;t.name="InteriorFloor1",t0(t,n,0,{bathroomDrop:!0,serviceRoom:!0,foundation:!0,northAnteroom:!0}),kh(n,t,0),Hh(n,t,0),lx(n,t,0),Se(t,e=>(hx(n,e,6.84,6.09,0),Nr(e,6.84,.79,w(6.09),.95,.9,2.45)),{name:"堂屋 · 条案",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 圆材腿",desc:"西侧条案，案上设茶席。"}),Se(t,e=>(ux(n,e,5.44,6.09,0),Nr(e,5.44,1,w(6.09),.36,2.1,2.05)),{name:"堂屋 · 茶叶茶具陈列架",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 青瓷茶具",desc:"西墙博古架，下柜收纳茶叶，上部错落格子陈列茶壶、盖碗、茶杯与茶饼。"}),Se(t,e=>(fx(e,9.17,7.15,0),Nr(e,9.17,.04,w(7.15),3.1,.12,4)),{name:"堂屋 · 手工织毯",room:"堂屋",floor:"一层",material:"织毯 / 羊毛混纺",desc:"堂屋中央地毯，带传统回字纹边框。"}),Se(t,e=>(mx(n,e,9.17,8.8,0),Nr(e,9.17,.8,w(8.8),2.15,1.7,.5)),{name:"堂屋 · 神案",room:"堂屋",floor:"一层",material:"深红胡桃 / 铜拉手",desc:"北墙正中供桌，五抽屉配两侧雕花柜。"}),t.add(ie(px(n,11,8.35,0),{name:"堂屋 · 松树盆景",room:"堂屋",floor:"一层",material:"松柏 / 石盆",desc:"神案前东侧的松柏盆景，与条案相呼应。"})),Se(t,e=>gx(n,e,r(660),r(220),0),{name:"堂屋 · 麻将桌",room:"堂屋",floor:"一层",material:"细木桌面 / 塑料牌",desc:"45° 摆位方桌，四周配四把矮凳与牌墙。"}),vx(n,t,0),Se(t,e=>dx(n,e,16.98,8.0765,0),{name:"客厅 · 燃木壁炉",room:"客厅",floor:"一层",material:"钢制炉体 / 石砌炉床",desc:"1.6m 长边东西向摆放，北距客厅北墙 0.65m，炉口朝南面向沙发，火苗循环动画。"});for(const[e,i,o,s]of[[16.55,8.85,0,"北一"],[17.4,8.85,0,"北二"],[16.55,7.3,Math.PI,"南一"],[17.4,7.3,Math.PI,"南二"]])t.add(ie(xx(n,e,i,0,o),{name:`客厅 · 木方凳（${s}）`,room:"客厅",floor:"一层",material:"实木方座 / 木靠背",desc:"炉边方凳，带靠背，面向壁炉围坐。"}));return t.add(ie(Xr(n,2.85,1.85,0,Math.PI/2),{name:"西南卧室 · 双人床",room:"西南卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,1.9,2.95,0),{name:"西南卧室 · 床头柜 A",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),t.add(ie(Gi(n,1.9,.75,0),{name:"西南卧室 · 床头柜 B",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),Se(t,e=>po(n,e,2.8,3.7,0,2.1,0),{name:"西南卧室 · 通高衣柜",room:"西南卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿北墙布置，深 0.58m 通高收纳。"}),t.add(ie(Xr(n,1.65,7.85,0,0),{name:"西中卧室 · 双人床",room:"西中卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠北墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,.4,8.85,0),{name:"西中卧室 · 床头柜 A",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,2.85,8.85,0),{name:"西中卧室 · 床头柜 B",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),Se(t,e=>po(n,e,3.42,8.15,0,1.6,-Math.PI/2),{name:"西中卧室 · 沿墙衣柜",room:"西中卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿东墙布置，避让房门洞。"}),t.add(ie(Xr(n,2.8,11.45,0,Math.PI/2),{name:"西北卧室 · 双人床",room:"西北卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,1.9,12.55,0),{name:"西北卧室 · 床头柜 A",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,1.9,10.35,0),{name:"西北卧室 · 床头柜 B",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),Se(t,e=>po(n,e,2.8,9.6,0,2.1,Math.PI),{name:"西北卧室 · 通高衣柜",room:"西北卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿南墙布置，深 0.58m 通高收纳。"}),Se(t,e=>Mx(n,e,-r(5)),{name:"一层 · 整体厨房",room:"厨房",floor:"一层",material:"白色烤漆柜门 / 不锈钢台面",desc:"L 型操作台，含水槽、灶台、油烟机、冰箱与微波炉。"}),Se(t,e=>yx(n,e,-r(40)),{name:"一层 · 主卫洁具",room:"卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),Se(t,e=>Lx(n,e,-r(40)),{name:"一层 · 北卫洁具",room:"北卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),Se(t,e=>Ix(n,e),{name:"一层 · 储藏与盥洗",room:"储藏 / 盥洗",floor:"一层",material:"木质货架 / 洗衣机 / 陶瓷盆",desc:"梯下储藏室货架、储间门，盥洗区洗衣机与洗手台。"}),Se(t,e=>Px(n,e),{name:"一层 · 双跑楼梯",room:"楼梯间",floor:"一层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"西下东上的双跑楼梯，下跑 10 级、上跑 14 级，踏面与室内木地板同色。"}),Se(t,e=>Nx(n,e,0),{name:"门厅 · 鞋柜与换鞋凳",room:"门厅",floor:"一层",material:"木质柜体 / 软包凳面",desc:"入口鞋柜配软包换鞋凳，台面点缀花器。"}),Se(t,e=>Fx(n,e),{name:"天井 · 庭院景",room:"露天天井",floor:"一层",material:"石砌花池 / 压水井 / 水泵 / 无塔供水器 / 不锈钢水槽",desc:"石砌绿化带、压水井-水泵-1吨无塔供水器给排水组、贴墙厨房粗洗平台。"}),Vh(t,n,ce),t}function Hx(n){const t=new At;t.name="InteriorFloor2",t0(t,n,ce,{stairOpening:!0,bathroomDrop:!0,serviceRoom:!0,northAnteroom:!0,northAnteroomFrom:r(1084)}),Ql(t,n.floor,fe[5],r(982),we.F,r(930),ce),kh(n,t,ce,r(366)),Hh(n,t,ce,r(1084)),Se(t,o=>Sx(n,o,ce),{name:"二层 · 台球桌",room:"二层起居室",floor:"二层",material:"木质柜体 / 绒面台呢",desc:"起居室中央台球桌，配球架与球杆。"}),Se(t,o=>Ox(n,o,ce),{name:"家庭厅 · 点歌机",room:"家庭厅",floor:"二层",material:"深色柜体 / 钢化触控屏 / 无线麦克风",desc:"推拉门东侧墙垛前的落地点歌台，斜屏朝北面向家庭厅，前方托板放两支无线麦。"}),Se(t,o=>Ex(n,o,ce),{name:"家庭厅 · 投影幕布",room:"家庭厅",floor:"二层",material:"白塑幕面 / 深色电动幕盒",desc:"台球桌以西的西墙内表面，120 英寸 16:9 画框幕，幕面朝东正对台球桌。"}),Se(t,o=>Tx(n,o),{name:"家庭厅 · 投影机",room:"家庭厅",floor:"二层",material:"深色机身 / 玻璃镜头 / 金属吊架",desc:"幕布以东 5m 的天花板吊装投影机，镜头朝西略下仰对准幕面中心。"}),Se(t,o=>zx(n,o,ce),{name:"二层 · 一体化木作",room:"二层起居室",floor:"二层",material:"浅橡木一体成型",desc:"东墙高柜 → 南窗卧榻 → 西端直角书桌的 U 型一体木作。"}),Se(t,o=>Bx(n,o,ce-r(5)),{name:"二层 · 洗衣区",room:"二层起居室",floor:"二层",material:"不锈钢洗衣机 / 石材洗衣盆",desc:"洗衣机、洗衣盆与吊杆晾衣区。"});const e=[{label:"二层西南卧室",bedZ:2,nsA:3.18,nsB:.82},{label:"二层西北卧室",bedZ:11.1,nsA:12.28,nsB:9.92}];for(const o of e)t.add(ie(Xr(n,2.85,o.bedZ,ce,Math.PI/2),{name:`${o.label} · 双人床`,room:o.label,floor:"二层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,2,o.nsA,ce),{name:`${o.label} · 床头柜 A`,room:o.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,2,o.nsB,ce),{name:`${o.label} · 床头柜 B`,room:o.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"}));Se(t,o=>po(n,o,7.51,2.25,ce,3.9,-Math.PI/2),{name:"衣帽间10㎡ · 东墙通长衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿东墙通长布置，柜门朝西，深 0.58m 通高收纳。"}),Se(t,o=>po(n,o,5.63,1.35,ce,2.2,Math.PI/2),{name:"衣帽间10㎡ · 西墙衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿西墙内表面布置，北端齐门洞南沿、南端抵南墙内表面，柜门朝东，深 0.58m。"}),Se(t,o=>{Rd(n,o,{x:6.28,y:ce,z:4.06,mirrorZ:4.288,stoolZ:3.44})},{name:"衣帽间10㎡ · 北墙梳妆台",room:"衣帽间10㎡",floor:"二层",material:"胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳",desc:"1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。"}),Se(t,o=>po(n,o,2.1,6.33,ce,3.6,Math.PI),{name:"衣帽间 · 南墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿南墙通长布置，深 0.58m 通高收纳。"}),Se(t,o=>po(n,o,1.3,8.81,ce,2,0),{name:"衣帽间 · 北墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿北墙西段布置，深 0.58m 通高收纳。"}),Se(t,o=>{Rd(n,o,{x:3.05,y:ce,z:8.86,mirrorZ:9.088,stoolZ:8.24})},{name:"衣帽间 · 北墙梳妆台",room:"衣帽间",floor:"二层",material:"胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳",desc:"1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。"}),Se(t,o=>wx(n,o,ce-r(40)),{name:"二层 · 主卫洁具",room:"二层卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"蹲便器与洗手台。"}),Se(t,o=>Ux(n,o,ce-r(40)),{name:"二层 · 北卫洁具",room:"二层北卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"东墙淋浴区、坐便器与洗手台。"}),Se(t,o=>ta(n,o,ce,ge-ce),{name:"二层 · 双跑楼梯",room:"楼梯间",floor:"二层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"上跑 14 级通往阁楼，下跑 10 级回至一层，踏面与室内木地板同色。"});const i=Se(t,o=>ta(n,o,0,ce),{name:"二层剖切 · 一层上行楼梯",room:"楼梯间",floor:"一层至二层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"二层剖切专用显示：从一层地面向上通至二层，共 10 级下跑、14 级上跑，含北端休息平台与扶手。"});return i.userData.showOnlyInFloor2=!0,Vh(t,n,ge),t}function Vx(n){const t=new At;t.name="InteriorAttic",t0(t,n,ge,{stairOpening:!0}),Ql(t,n.floor,fe[5],r(982),we.F,r(930),ge);const e=(B,J,st,O)=>ie(B,{name:J,room:"阁楼",floor:"阁楼",material:st,desc:O}),i=new At;i.name="AtticStairWellDisplay",ta(n,i,ce,ge-ce),t.add(e(i,"阁楼 · 楼梯井 · 双跑楼梯","木踏步 / 石材斜梁 / 黄铜栏杆","从阁楼楼板开口向下可见的二层至阁楼双跑楼梯；西跑下行、北端平台折返、东跑上行，共 24 级。")),i.userData.hideWhenRoofVisible=!0;const o=(B,J,st,O)=>{const it=new U(J[0]-B[0],J[1]-B[1],J[2]-B[2]);it.length(),it.normalize();const et=new Ii().setFromUnitVectors(new U(0,1,0),it),dt=new U(1,0,0).applyQuaternion(et),Dt=new U(0,0,1).applyQuaternion(et),E=st/2*(Math.abs(dt.y)+Math.abs(Dt.y))+.025,q=[B[0],B[1]-E,B[2]],ct=[J[0],J[1]-E,J[2]];return en(q,ct,st,O)},s=r(1310),a=Ae+r(66.5)+(Ke-(Ae+r(66.5)))*r(2)/r(390);t.add(e(o([r(522),Ke,w(r(922))],[r(522),a,w(s)],r(12),n.wood),"阁楼 · 木梁 · 轴线④斜梁（x5.22）","木梁 120×120","南北向斜梁：南端 z9.22 顶标高 9.850 → 北端 z13.10 顶标高约 8.024；在 G 线西段墙南侧留 20mm 净缝。")),t.add(e(o([r(162),r(735),w(r(402))],[r(162),Ke,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线②斜梁（x1.62）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(792),r(735),w(r(402))],[r(792),Ke,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 斜梁 x7.92","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(1312),r(735),w(r(402))],[r(1312),Ke,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线⑦斜梁（x13.12）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(k(r(36),r(190),r(36),n.wood,r(477),ge+r(95),w(r(327))),"阁楼 · 柱 · 中柱①（x4.77，z3.27）","木方柱 360×360","方柱：中心 x4.77 / z3.27，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(k(r(36),r(190),r(36),n.wood,r(477),ge+r(95),w(r(717))),"阁楼 · 柱 · 中柱②（x4.77，z7.17）","木方柱 360×360","方柱：中心 x4.77 / z7.17，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(o([r(477),r(895),w(r(717))],[r(477),Ke,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 中柱斜梁（x4.77）","木梁 120×120","南北向斜梁：z7.17 顶标高 8.950（落柱顶）→ z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(477),r(895),w(r(327))],[r(477),r(895),w(r(717))],r(12),n.wood),"阁楼 · 木梁 · 中柱水平连梁（x4.77）","木梁 120×120","水平连梁：连接 z3.27 与 z7.17 柱顶，顶标高 8.950。")),t.add(e(o([r(477),r(895),w(r(717))],[r(792),r(735),w(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁①","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x7.92，z4.02）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(717))],[r(162),r(735),w(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁②","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x1.62，z4.02）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(327))],[r(792),r(735),w(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁③","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x7.92，z0.12）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(327))],[r(162),r(735),w(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁④","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x1.62，z0.12）顶标高 7.350。"));const c=r(60),d=r(8),l=r(12);let h=0;for(let B=Pe+c/2;B<Jn;B+=c){const J=r(792),st=r(1301),it=Yn(B)+d/2-l;h+=1;const et=en([J,it,w(B)],[st,it,w(B)],d,n.wood);t.add(e(et,`阁楼 · 檩条 · 主南坡（第${h}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`主南坡东西向檩条第 ${h} 根：架于斜梁x7.92至轴线⑦墙西侧面内收 10mm 的 x13.01 之间，planZ=${B.toFixed(2)}，截面 80×80mm，南北间距 550mm，层次瓦面>檩条>斜梁。`))}const u=B=>Ae+(r(895)-Ae)*(B-Pe)/(r(717)-Pe);let f=0;for(let B=Pe+c/2;B<r(717);B+=c){const J=r(1194)-B,st=r(792),it=u(B)+d/2-l;f+=1;const et=en([J,it,w(B)],[st,it,w(B)],d,n.wood);t.add(e(et,`阁楼 · 檩条 · 四坡北坡（第${f}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`四坡北坡东西向檩条第 ${f} 根：西端落对角斜梁①（x=${J.toFixed(2)}），东端落斜梁x7.92，planZ=${B.toFixed(2)}，截面 80×80mm，沿 z 间距 550mm。`))}const m=B=>Ae+(r(895)-Ae)*(B-r(12))/(r(327)-r(12));let g=0;for(let B=r(12)+c/2;B<r(327);B+=c){const J=r(162)+(r(477)-r(162))*(B-r(12))/(r(327)-r(12)),st=r(792)-(r(792)-r(477))*(B-r(12))/(r(327)-r(12)),it=m(B)+d/2-l;g+=1;const et=en([J,it,w(B)],[st,it,w(B)],d,n.wood);t.add(e(et,`阁楼 · 檩条 · 四坡南坡（第${g}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`四坡南坡东西向檩条第 ${g} 根：架于对角斜梁④与对角斜梁③之间三角区，planZ=${B.toFixed(2)}，截面 80×80mm。`))}const x=r(8),_=r(60);let p=0;for(let B=r(477)+_;B<r(792);B+=_){const st=r(895)-r(160)*(B-r(477))/r(315)+r(6)+x/2-l,O=r(804)-B,it=r(1194)-B;p+=1;const et=en([B,st,w(O)],[B,st,w(it)],x,n.wood);t.add(e(et,`阁楼 · 檩条 · 对角梁①~③南北向（第${p}根，x${B.toFixed(2)}）`,"檩条 80×80 方木",`对角梁①~③之间南北向檩条第 ${p} 根：planX=${B.toFixed(2)}，南端落对角斜梁③（planZ=${O.toFixed(2)}），北端落对角斜梁①（planZ=${it.toFixed(2)}），截面 80×80mm，沿 x 间距 550mm。`))}const v=B=>r(895)+(Ke-r(895))*(B-r(717))/(Jn-r(717));let b=0;for(let B=r(717)+c/2;B<Jn;B+=c){const st=v(B)+d/2-l;b+=1;const O=en([r(477),st,w(B)],[r(792),st,w(B)],d,n.wood);t.add(e(O,`阁楼 · 檩条 · 中柱~x7.92 过渡段（第${b}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`中柱斜梁x4.77~斜梁x7.92 间过渡段东西向檩条第 ${b} 根：planZ=${B.toFixed(2)}，x=4.77~7.92 等宽，截面 80×80mm，间距 550mm。`))}let y=0;for(let B=r(402)+c/2;B<r(922);B+=c){const J=Ae+(Ke-Ae)*(B-r(402))/(r(922)-r(402));y+=1;const st=en([r(12),J+d/2-l,w(B)],[r(162),J+d/2-l,w(B)],d,n.wood);t.add(e(st,`阁楼 · 檩条 · 西山墙~轴线②南坡（第${y}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`西山墙x0.12~轴线②斜梁x1.62 南坡东西向檩条第 ${y} 根：planZ=${B.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}const A=Ke,T=Ae+r(66.5),C=r(922),R=r(1312),M=B=>A-(A-T)*(B-C)/(R-C);let S=0;for(let B=r(922)+c/2;B<r(1312);B+=c){const J=M(B);S+=1;const st=en([r(162),J+d/2-l,w(B)],[r(522),J+d/2-l,w(B)],d,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线②~④北坡（第${S}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线②山墙x1.62~轴线④斜梁x5.22 北坡东西向檩条第 ${S} 根：planZ=${B.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}let D=0;for(let B=r(922)+c/2;B<r(1312);B+=c){const J=M(B);D+=1;const st=en([r(522),J+d/2-l,w(B)],[r(712),J+d/2-l,w(B)],d,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线④~③北坡（第${D}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线④斜梁x5.22~轴线③隔墙x7.12 北坡东西向檩条第 ${D} 根：planZ=${B.toFixed(2)}，西端落斜梁顶，东端落隔墙顶，截面 80×80mm，间距 550mm。`))}let z=0;for(let B=r(922)+c/2;B<r(1442);B+=c){const J=Ke-(Ke-Ae)*(B-r(922))/r(520);z+=1;const st=en([r(723),J+d/2-l,w(B)],[r(971),J+d/2-l,w(B)],d,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线③~⑥北坡（第${z}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线③~⑥隔墙净跨x7.22~x9.72北坡檩条第 ${z} 根：planZ=${B.toFixed(2)}，两端与墙面各留 10mm 净缝，截面 80×80mm，间距 550mm，不穿墙。`))}let L=0;for(let B=r(922)+c/2;B<r(1442);B+=c){const J=Ke-(Ke-Ae)*(B-r(922))/r(520);L+=1;const st=en([r(1323),J+d/2-l,w(B)],[r(1781),J+d/2-l,w(B)],d,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线⑦~东山墙北坡（第${L}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线⑦~东山墙北坡东西向檩条第 ${L} 根：净跨 x13.23~17.81，与两端墙面各留 10mm 净缝，截面 80×80mm，间距 550mm。`))}const F=[{z:r(1090),name:"阁楼 · 设备箱 · 设备箱①（z10.90）"},{z:r(660),name:"阁楼 · 设备箱 · 设备箱②（z6.60）"}];for(const B of F){const J=new At;J.name=B.name,J.add(k(r(60),r(60),r(60),n.metal,r(432),ge+r(30),w(B.z))),J.add(k(r(66),r(4),r(66),n.dark,r(432),ge+r(62),w(B.z))),t.add(e(J,B.name,"金属设备箱",`阁楼设备箱：中心 x4.32 / z${B.z===r(1090)?"10.90":"6.60"}，含 600×600 金属箱体与顶板。`))}const X=r(60),W=r(8),V=r(1323),Z=r(1781);let rt=0;for(let B=Pe+X/2;B<Jn;B+=X){const J=Yn(B)+W/2-l;rt+=1;const st=en([V,J,w(B)],[Z,J,w(B)],W,n.wood);t.add(e(st,`阁楼 · 檩条 · 南坡东段（第${rt}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`南坡东段东西向檩条第 ${rt} 根：净跨轴线⑦墙东侧 x13.23 至东山墙西侧 x17.81，距墙面各留 10mm，底面紧贴斜梁顶，中心 z=${B.toFixed(2)}m，截面 80×80mm，南北间距 550mm。`))}const ut=r(38),j=r(8),ft=r(1.7),lt=V,wt=Z,ot=Math.floor((wt-lt)/ut),K=r(1);let Q=0;for(let B=1;B<=ot;B+=1){const J=lt+B*ut,st=wt-j/2-K,O=B===ot?Math.min(J,st):J,it=Pe,et=Yn(it)+W+ft/2,dt=Jn,Dt=Yn(dt)+W+ft/2;Q+=1;const Ft=en([O,et,w(it)],[O,Dt,w(dt)],j,n.wood,ft);t.add(e(Ft,`阁楼 · 顺水条 · 南坡东段（第${Q}根，x=${O.toFixed(2)}）`,"顺水条 80×17mm",`南坡东段南北向顺水条第 ${Q} 根：x=${O.toFixed(2)}m，z=4.02~9.22，截面 80×17mm，间距 380mm，钉于檩条顶面。`))}const xt=r(37),nt=r(3),at=r(2),Ct=lt,Xt=wt-r(6);let N=0;for(let B=Pe+xt/2;B<Jn;B+=xt){const J=Yn(B)+W+ft+at/2;N+=1;const st=en([Ct,J,w(B)],[Xt,J,w(B)],nt,n.wood,at);st.userData.hideWhenRoofVisible=!0,t.add(e(st,`阁楼 · 挂瓦条 · 南坡东段（第${N}根，z=${B.toFixed(2)}）`,"挂瓦条 30×20mm",`南坡东段东西向挂瓦条第 ${N} 根：z=${B.toFixed(2)}m，x13.22~17.76，截面 30×20mm，东端内收避免穿出封檐，南北间距 370mm，钉于顺水条顶面。`))}return t}function Gx(n){const t=ax(n),e=kx(t),i=Hx(t),o=Vx(t);return{floor1:e,floor2:i,attic:o,lighting:{material:t.light,lamps:[...e.userData.lamps||[],...i.userData.lamps||[]]}}}const Wx=[{id:"E1",dir:"x",at:r(12),from:r(162),to:r(800),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)},{code:"C1227",from:r(597),to:r(717),sill:r(45),head:r(315),room:"堂屋"}]},{id:"E2",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"C1527",from:r(572),to:r(722),sill:r(45),head:r(315)},{code:"FDM1833",from:r(827),to:r(1007),sill:0,head:r(330),kind:"insulated"},{code:"C1527",from:r(1107),to:r(1257),sill:r(45),head:r(315)}]},{id:"E3",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3027",from:r(1402),to:r(1702),sill:r(45),head:r(315)}]},{id:"E4",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0921",from:r(447),to:r(537),sill:r(105),head:r(315)},{code:"C2127",from:r(652),to:r(862),sill:r(45),head:r(315)}]},{id:"E5a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"E5b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"E6",dir:"z",at:r(1792),from:r(292),to:r(1444),t:r(24),openings:[{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]},{id:"E7a",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0921",from:r(572),to:r(662),sill:r(105),head:r(315)},{code:"C1518",from:r(772),to:r(922),sill:r(265),head:r(373),kind:"opening",room:"楼梯间"}]},{id:"E7b",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"E8",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)}]},{id:"E9",dir:"z",at:r(800),from:r(0),to:r(280),t:r(24),openings:[],exteriorSide:"positiveX"},{id:"E9b",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"E10a",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1515",from:r(994),to:r(1144),sill:r(90),head:r(240)}]},{id:"E10b",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"M0922",from:r(954),to:r(1044),sill:0,head:r(220),kind:"securitydoor"},{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]}],Xx=[{id:"I1",dir:"z",at:r(372),from:r(402),to:r(922),t:r(24),openings:[{code:"M0822",from:r(424),to:r(504),sill:0,head:r(220)},{code:"M0922",from:r(614),to:r(704),sill:0,head:r(220)}]},{id:"I2",dir:"x",at:r(402),from:r(12),to:r(372),t:r(12),openings:[]},{id:"I3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I4",dir:"x",at:r(922),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I5",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(12),openings:[{code:"洞口",from:r(790),to:r(910),sill:0,head:r(220),kind:"opening"}]},{id:"I7a",dir:"x",at:r(922),from:r(522),to:r(982),t:r(12),openings:[{code:"洞口",from:r(534),to:r(654),sill:0,head:r(220)}]},{id:"I7b",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(12),openings:[{code:"C1821",from:r(1057),to:r(1237),sill:r(105),head:r(315)}]},{id:"I7c",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(12),openings:[{code:"M1822",from:r(1372),to:r(1552),sill:0,head:r(220),kind:"glassdoor"}]},{id:"I8a",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[{code:"洞口",from:r(928),to:r(1046),sill:0,head:r(220),kind:"opening"}]},{id:"I8c",dir:"x",at:r(1242),from:r(522),to:r(712),t:r(12),openings:[{code:"M0822",from:r(615),to:r(695),sill:0,head:r(220)}]}],qx=[{id:"F2-S",dir:"x",at:r(12),from:r(162),to:r(792),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)},{code:"C1218",from:r(597),to:r(717),sill:r(30),head:r(270)}]},{id:"F2-W1",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0918",from:r(447),to:r(537),sill:r(90),head:r(270)},{code:"C2124",from:r(652),to:r(862),sill:r(30),head:r(270)}]},{id:"F2-W2a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"F2-W2b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"F2-N1",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)}]},{id:"F2-N2",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0918",from:r(572),to:r(662),sill:r(90),head:r(270)},{code:"C1518",from:r(772),to:r(922),sill:-r(110),head:r(130),room:"楼梯间"}]},{id:"F2-N3",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"F2-E",dir:"z",at:r(1792),from:r(292),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-SE",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3024",from:r(1402),to:r(1702),sill:r(30),head:r(270)}]},{id:"F2-SW",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"F2-T",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"M3027",from:r(902),to:r(1202),sill:0,head:r(270),kind:"slider"}]},{id:"F2-TW",dir:"z",at:r(792),from:r(0),to:r(442),t:r(24),openings:[],exteriorSide:"positiveX"},{id:"F2-CW",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[]},{id:"F2-CE",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-C",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(24),openings:[{code:"C1818",from:r(1057),to:r(1237),sill:r(90),head:r(270)}]},{id:"F2-BS",dir:"x",at:r(922),from:r(522),to:r(712),t:r(24),openings:[]},{id:"F2-LN",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(24),openings:[{code:"M0922",from:r(1312),to:r(1402),sill:0,head:r(220)}]}],$x=[{id:"J4",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(24),openings:[{code:"洞口",from:r(247),to:r(367),sill:0,head:r(220),kind:"opening"},{code:"M0922",from:r(430),to:r(556),sill:0,head:r(220),kind:"opening"},{code:"洞口",from:r(960),to:r(1040),sill:0,head:r(220),kind:"opening"}]},{id:"J1",dir:"x",at:r(402),from:r(12),to:r(384),t:r(24),openings:[]},{id:"J1b",dir:"z",at:r(264),from:r(414),to:r(580),t:r(12),openings:[{code:"M0822",from:r(496),to:r(576),sill:0,head:r(220)}]},{id:"J2b",dir:"z",at:r(372),from:r(414),to:r(454),t:r(24),openings:[]},{id:"J2c",dir:"x",at:r(442),from:r(384),to:r(510),t:r(24),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220),kind:"door"}]},{id:"J3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(24),openings:[{code:"M0922",from:r(412),to:r(502),sill:0,head:r(220)}]},{id:"J5",dir:"x",at:r(922),from:r(12),to:r(522),t:r(24),openings:[{code:"洞口",from:r(380),to:r(500),sill:0,head:r(220),kind:"opening"}]},{id:"J6",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[]},{id:"J8",dir:"x",at:r(922),from:r(712),to:r(982),t:r(12),openings:[{code:"洞口",from:r(716),to:r(978),sill:0,head:r(220),kind:"opening"}]}],Zx={E1:"门厅",E2:"堂屋",E3:"客厅",E4:"西南卫生间",E5a:"卧室",E5b:"卧室",E6:"厨房",E7a:"北卫生间",E7b:"厨房",E8:"卧室",E9:"门厅",E9b:"门廊",E10a:"天井",E10b:"厨房",I1:"卫生间",I2:"卫生间",I3:"卧室",I4:"西北卧室",I5:"堂屋",I7a:"堂屋",I7b:"堂屋",I7c:"堂屋",I8a:"楼梯间",I8c:"北卫生间","F2-S":"西南卧室","F2-W1":"西卫生间","F2-W2a":"卧室","F2-W2b":"卧室","F2-N1":"西北卧室","F2-N2":"北卫生间","F2-N3":"洗衣区","F2-E":"洗衣区","F2-SE":"客厅","F2-SW":"客厅","F2-T":"家庭厅","F2-TW":"衣帽间","F2-CW":"天井","F2-CE":"洗衣区","F2-C":"家庭厅","F2-BS":"北卫生间","F2-LN":"客厅",J4:"家庭厅",J1:"西卫生间",J1b:"西卫生间",J2b:"西卫生间",J2c:"盥洗区",J3:"衣帽间",J5:"衣帽间",J6:"北卫生间",J8:"家庭厅"};function Bt(n,t,e,i,o=0,s=0,a=0){const c=new Y(Nh(n,t,e),i);return c.position.set(o,s,a),c.castShadow=!0,c.receiveShadow=!0,c}function Ln(n,t,e,i,o=e){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),d=Bt(e,c.length(),o,i);return d.position.copy(s.add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),d}function uc(n,t,e,i,o=16){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),d=new Y(new pe(e,e,c.length(),o),i);return d.position.copy(s.clone().add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new U(0,1,0),c.clone().normalize()),d.castShadow=!0,d.receiveShadow=!0,d}function jx(n){const t=new At,e=n.kind==="mountain",i=e?.365:.352,o=e?.052:.022,s=i-o-.004,a=e?.283:.307,c=-.525,d=.525,l=[-.055,.355,0],h=[-.205,.735,0],u=[.265,.685,0],f=[.235,.485,0],m=new Ee({color:n.frameColor,metalness:.24,roughness:.29,clearcoat:.78,clearcoatRoughness:.18}),g=new Ee({color:n.accentColor,metalness:.18,roughness:.34,clearcoat:.45}),x=new St({color:1513756,roughness:.62}),_=new St({color:1053204,roughness:.93}),p=new St({color:e?13158854:1382685,roughness:.32,metalness:.72}),v=new St({color:11449784,roughness:.31,metalness:.86}),b=new St({color:3818055,roughness:.4,metalness:.78}),y=new Ee({color:1513755,roughness:.58,clearcoat:.12}),A=new St({color:1579548,roughness:.9}),T=new St({color:8752014,roughness:.34,metalness:.88}),C=new St({color:2435372,roughness:.78}),R=V=>(V.castShadow=!0,V.receiveShadow=!0,t.add(V),V),M=(V,Z,rt,ut,j=12)=>R(uc(V,Z,rt,ut,j)),S=(V,Z,rt,ut=24)=>{const j=new Cn(V.map(ft=>new U(...ft)));return R(new Y(new vn(j,ut,Z,8,!1),rt))},D=(V,Z,rt,ut,j,ft)=>{const lt=new Y(new pe(ut,ut,j,24),ft);return lt.rotation.x=Math.PI/2,lt.position.set(V,Z,rt),R(lt)},z=(V,Z)=>{const rt=new At;rt.position.set(V,i,0),t.add(rt);const ut=new Y(new xe(s,o,e?18:14,88),_);if(ut.castShadow=!0,ut.receiveShadow=!0,rt.add(ut),e){for(let wt=0;wt<32;wt+=1){const ot=wt/32*Math.PI*2,K=new Y(new Je(.034,.014,.068),_);K.position.set(Math.cos(ot)*(s+o),Math.sin(ot)*(s+o),0),K.rotation.z=ot-Math.PI/2,K.castShadow=!0,rt.add(K)}for(const wt of[-1,1])for(let ot=0;ot<18;ot+=1){const K=ot/18*Math.PI*2,Q=new Y(new Je(.027,.012,.018),_);Q.position.set(Math.cos(K)*(s+o*.65),Math.sin(K)*(s+o*.65),wt*.037),Q.rotation.z=K-Math.PI/2,rt.add(Q)}}for(const wt of[-1,1]){const ot=new Y(new xe(a,.0055,9,88),p);ot.position.z=wt*(e?.047:.026),rt.add(ot);const K=new Y(new xe(a+.009,.002,6,88),b);K.position.z=wt*(e?.047:.026),rt.add(K);const Q=e?18:16;for(let xt=0;xt<Q;xt+=1){const nt=xt/Q*Math.PI*2,at=nt+(xt%2===0?.2:-.2),Ct=[Math.cos(at)*.018,Math.sin(at)*.018,wt*.018],Xt=[Math.cos(nt)*(a-.006),Math.sin(nt)*(a-.006),wt*(e?.047:.026)],N=uc(Ct,Xt,.00135,v,6);N.castShadow=!1,rt.add(N)}}const j=new Y(new pe(.018,.018,e?.145:.13,24),b);if(j.rotation.x=Math.PI/2,rt.add(j),e)for(const wt of[-1,1]){const ot=new Y(new xe(.116,.0038,8,56),v);ot.position.z=wt*.068,rt.add(ot);for(let K=0;K<10;K+=1){const Q=K*Math.PI*2/10,xt=new Y(new de(.0035,8,6),b);xt.position.set(Math.cos(Q)*.093,Math.sin(Q)*.093,wt*.069),rt.add(xt)}}const ft=Z?2.15:.75,lt=uc([Math.cos(ft)*(a-.01),Math.sin(ft)*(a-.01),.03],[Math.cos(ft)*(a+.018),Math.sin(ft)*(a+.018),.03],.0025,b,8);rt.add(lt)};z(c,!0),z(d,!1);const L=e?.018:.014;M(l,h,L,m,16),M(h,u,L*.9,m,16),M(f,l,L*1.12,m,16),M(f,u,e?.024:.021,g,16);for(const V of[-1,1])M([l[0],l[1],V*.034],[c,i,V*.028],L*.72,m,12),M([h[0],h[1],V*.034],[c,i,V*.028],L*.62,m,12);if(e){for(const V of[-1,1])M([f[0],f[1],V*.042],[d,i+.035,V*.052],.022,g,14),M([f[0]+.012,f[1]+.055,V*.042],[d-.02,i+.17,V*.052],.01,v,12),M([l[0],l[1],V*.04],[c,i,V*.03],.012,g,12);M([d-.065,i+.18,-.055],[d-.065,i+.18,.055],.026,m,12);for(const V of[-1,1]){const Z=new Y(new pe(.021,.022,.055,16),x);Z.position.set(d-.01,i+.115,V*.052),R(Z)}}else for(const V of[-1,1])M([f[0],f[1],V*.034],[d,i,V*.03],.012,g,14);D(h[0],h[1],0,.022,.05,x),M(h,[-.23,.805,0],.012,e?v:g,12);const F=new Y(new de(1,24,16),y);if(F.scale.set(e?.17:.155,.026,e?.075:.056),F.position.set(-.24,.825,0),R(F),e){M([.285,.7,-.285],[.285,.7,.285],.012,x,16);for(const V of[-1,1]){const Z=new Y(new pe(.019,.019,.11,16),A);Z.rotation.x=Math.PI/2,Z.position.set(.285,.7,V*.235),R(Z),M([.285,.7,V*.18],[.305,.645,V*.18],.006,v,8),M([.285,.7,V*.13],[.34,.67,V*.13],.006,C,8)}}else M(u,[.39,.705,0],.013,x,12),S([[.39,.705,-.205],[.435,.69,-.225],[.45,.625,-.23],[.43,.555,-.22],[.36,.52,-.205],[.31,.55,-.195]],.011,x,28),S([[.39,.705,.205],[.435,.69,.225],[.45,.625,.23],[.43,.555,.22],[.36,.52,.205],[.31,.55,.195]],.011,x,28),M([.39,.705,-.205],[.39,.705,.205],.01,x,12);D(l[0],l[1],0,.022,.15,b);const X=new Y(new xe(e?.088:.092,.0045,8,48),T);X.position.set(l[0],l[1],.067),R(X);const W=new Y(new xe(.046,.0035,8,40),T);W.position.set(c,i,.073),R(W),M([l[0],l[1]+.09,.074],[c,i+.046,.074],.003,T,8),M([c,i-.046,.074],[l[0],l[1]-.09,.074],.003,T,8);for(const V of[-1,1]){const Z=V>0?0:Math.PI,rt=l[0]+Math.cos(Z)*.14,ut=l[1]+Math.sin(Z)*.14;M([l[0],l[1],V*.08],[rt,ut,V*.105],.009,v,10);const j=new Y(new Je(.078,.014,.034),x);j.position.set(rt,ut,V*.12),R(j)}if(S([[c-.025,i-.02,.085],[c-.05,i-.1,.09],[c+.01,i-.125,.09]],.008,x,16),e)for(const V of[c+.03,d-.02]){const Z=new Y(new Je(.055,.07,.035),x);Z.position.set(V,i+.11,.075),R(Z)}else for(const V of[c+.015,d-.015])M([V-.045,i+.305,-.045],[V,i+.335,0],.0055,x,8),M([V+.045,i+.305,.045],[V,i+.335,0],.0055,x,8);return S([[.42,.69,.02],[.22,.58,.025],[.05,.46,.024],[-.08,.38,.025]],.0025,C,18),S([[.42,.69,-.02],[.2,.58,-.025],[0,.48,-.025],[-.18,.52,-.025]],.0025,C,18),e?(M([-.13,.405,.023],[.1,.48,.023],.0045,g,12),M([-.17,.68,.023],[.17,.655,.023],.0045,g,12)):(M([f[0],f[1],0],[u[0],u[1],0],.024,x,16),M([-.19,.72,.024],[-.08,.55,.024],.004,x,10)),M([-.1,.34,.08],[-.19,.012,.15],.006,x,10),M([-.19,.012,.15],[-.14,.012,.15],.007,x,8),t}function Kx(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=128,i=5;let o=20261117;const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let c=0;c<4;c+=1)for(let d=0;d<4;d+=1){const l=52+s()*10+(c+d)%2*3;t.fillStyle=`hsl(${200+s()*12}, ${4+s()*3}%, ${l}%)`,t.fillRect(c*e,d*e,e,e);for(let h=0;h<42;h+=1)t.fillStyle=s()>.5?"rgba(255,255,255,0.05)":"rgba(20,26,30,0.06)",t.fillRect(c*e+s()*e,d*e+s()*e,1+s()*2,1+s()*2)}t.strokeStyle="rgba(38,44,48,0.85)",t.lineWidth=i;for(let c=0;c<=4;c+=1)t.beginPath(),t.moveTo(c*e,0),t.lineTo(c*e,512),t.stroke(),t.beginPath(),t.moveTo(0,c*e),t.lineTo(512,c*e),t.stroke();const a=new Bn(n);return a.colorSpace=Ie,a.wrapS=a.wrapT=Mn,a.anisotropy=8,a}function Jx(){const n=Nn("grey_plaster_02",{repeat:[4,2],color:13223096,useColorMap:!1,normalScale:.38,roughness:.94});n.transparent=!1,n.opacity=1,n.alphaTest=0,n.blending=ci,n.depthTest=!0,n.depthWrite=!0,n.colorWrite=!0,n.side=ui,n.needsUpdate=!0,je(n,{grunge:1,repeat:[3,2]});const t=Nn("grey_plaster_02",{repeat:[2,2],color:15921641,useColorMap:!1,normalScale:.3,roughness:.82});je(t,{grunge:1,repeat:[2,2]});const e=Nn("fine_grained_wood",{color:14990733,normalScale:.42,roughness:.62}),i=Nn("grey_plaster_02",{repeat:[3,2],color:12107452,useColorMap:!1,normalScale:.34,roughness:.96});i.transparent=!1,i.opacity=1,i.alphaTest=0,i.blending=ci,i.depthTest=!0,i.depthWrite=!0,i.colorWrite=!0,i.side=ui,i.needsUpdate=!0,je(i,{grunge:1,repeat:[3,2]});const o=new St({color:8887204,roughness:.88});je(o,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const s=new Ee({color:1845552,roughness:.34,metalness:.42,clearcoat:.25});je(s,{normalScale:.12,rough:!0,repeat:[2,2]});const a=Nn("concrete_floor_02",{repeat:[4,1],color:3950670,useColorMap:!1,normalScale:.5,roughness:.88});je(a,{grunge:1,repeat:[4,1]});const c=Nn("concrete_floor_02",{repeat:[4,1],color:10133666,useColorMap:!1,normalScale:.45,roughness:.92});je(c,{grunge:1,repeat:[4,1]});const d=(()=>{const v=Kx();v.repeat.set(27.3,6);const b=new St({map:v,roughness:.93,metalness:.02});return je(b,{normalScale:.3,rough:!0,repeat:[27.3,6]}),b})(),l=new St({color:3752522,roughness:.95});je(l,{grunge:1,normalScale:.3,rough:!0,repeat:[3,3]});const h=Nn("grey_roof_01",{repeat:[2.7,1.65],color:9215398,normalScale:.72,roughness:.94,metalness:.008});Object.assign(h,{transparent:!1,opacity:1,alphaTest:0,depthTest:!0,depthWrite:!0,colorWrite:!0,blending:ci,side:He}),h.needsUpdate=!0;const u=new St({color:3425099,roughness:.88,metalness:.035});je(u,{grunge:1,normalScale:.3,rough:!0,repeat:[3,2]});const f=new St({color:3160897,roughness:.97,metalness:.008});je(f,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const m=new St({color:1515814,roughness:.94});je(m,{normalScale:.25,rough:!0,repeat:[3,3]});const g=new St({color:14210249,roughness:1,side:He});je(g,{normalScale:.2,rough:!0,repeat:[2,2]});const x=new Ee({color:8889523,roughness:.03,metalness:.05,transparent:!0,opacity:.62,transmission:.48,thickness:.035,ior:1.5,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),_=new Ee({color:11652053,roughness:.025,transparent:!0,opacity:.28,transmission:.68,thickness:.025,ior:1.5,envMapIntensity:2.2,clearcoat:1,side:He,depthWrite:!1}),p=new St({color:12163688,roughness:.26,metalness:.78});return je(p,{rough:!0,repeat:[2,2]}),{wall:n,trim:t,wood:e,interiorWall:i,siding:o,dark:s,plinth:a,gutterConcrete:c,yardPaver:d,accentStrip:l,roof:h,roofEdge:u,roofFlat:f,interior:m,curtain:g,glass:x,railingGlass:_,brass:p}}function Nd(n,t,e){const i=new wn(n,t,20,1),o=i.attributes.position;for(let s=0;s<o.count;s+=1)o.setZ(s,Math.sin(o.getX(s)/n*Math.PI*12)*.025);return i.computeVertexNormals(),new Y(i,e)}function Ki(n,t){const e=(c,d)=>d==="rotationY"?c.rotation.y:d==="rotationX"?c.rotation.x:c.position.x,i=(c,d,l)=>{d==="rotationY"?c.rotation.y=l:d==="rotationX"?c.rotation.x=l:c.position.x=l},o=t.map(({node:c,axis:d="rotationY",openValue:l})=>({node:c,axis:d,closedValue:e(c,d),openValue:l,target:0,value:0})),s=(c,d)=>{const l=o[c];l&&(l.target=d?1:0)},a={states:o,togglePart(c){const d=o[c];d&&s(c,d.target<.5)},toggle(){const c=o.some(d=>d.target<.5);o.forEach((d,l)=>s(l,c))},setOpen(c){o.forEach((d,l)=>s(l,c))},getState(){return o.map(c=>c.target>=.5)},restoreState(c){Array.isArray(c)&&o.forEach((d,l)=>{typeof c[l]=="boolean"&&(d.target=c[l]?1:0,d.value=d.target,i(d.node,d.axis,d.closedValue+(d.openValue-d.closedValue)*d.value))})},update(c){let d=!1;const l=1-Math.exp(-Math.max(0,c)*10);for(const h of o)h.value+=(h.target-h.value)*l,Math.abs(h.target-h.value)<.002&&(h.value=h.target),i(h.node,h.axis,h.closedValue+(h.openValue-h.closedValue)*h.value),h.value!==h.target&&(d=!0);return d}};return o.forEach((c,d)=>{c.node.userData.openLeafMotion={toggle:()=>a.togglePart(d),setOpen:l=>s(d,l)}}),n.userData.openingMotion=a,a}function gl(n,{width:t,height:e,code:i="",curtains:o=!1,columns:s=2,rows:a=1,transom:c=!0,bottomTransom:d=!1,largeCenter:l=!1,noGlass:h=!1}){const u=new At,f=.065,m=.115,g=n.dark,x=[],_=l?[-t/2+f,-t/2+t*.24,-t/2+t*.76,t/2-f]:Array.from({length:s+1},(y,A)=>-t/2+f+(t-f*2)*A/s),p=[-e/2+f,e/2-f];if(l)p.splice(1,0,-e/2+e*.23,-e/2+e*.77);else{for(let y=1;y<a;y+=1)p.splice(p.length-1,0,-e/2+(e-f*2)*y/a);if(c){const y=e/2-Math.min(.6,e*.28);y>p[0]+.12&&y<p[p.length-1]-.12&&p.push(y)}if(d){const y=-e/2+Math.min(.55,e*.22);y>p[0]+.12&&y<p[p.length-1]-.12&&p.push(y)}p.sort((y,A)=>y-A)}u.add(Bt(t,f,m,g,0,e/2-f/2,.06)),u.add(Bt(t,f,m,g,0,-e/2+f/2,.06)),u.add(Bt(f,e,m,g,-t/2+f/2,0,.06)),u.add(Bt(f,e,m,g,t/2-f/2,0,.06));for(let y=1;y<_.length-1;y+=1)u.add(Bt(.042,e-f*2,m,g,_[y],0,.065));for(let y=1;y<p.length-1;y+=1)u.add(Bt(t-f*2,.042,m,g,0,p[y],.065));let v=0,b=1/0;for(let y=0;y<p.length-1;y+=1){const A=(p[y]+p[y+1])/2;Math.abs(A)<b&&(b=Math.abs(A),v=y)}for(let y=0;y<p.length-1;y+=1)for(let A=0;A<_.length-1;A+=1){const T=_[A],C=_[A+1],R=p[y],M=p[y+1],S=C-T,D=M-R,z=(T+C)/2,L=(R+M)/2;if(!h&&y===v&&(l?A!==1:!0)){const X=["C2127","C3027","C2124","C3024","C1818","C1821"].includes(i),W=A===0?T:C,V=A===0?1:-1,Z=new At,rt=new At;if(X){const lt=A===0?1:-1,wt=z;Z.position.set(0,L,l?-.018:A===0?.073:.037),rt.position.x=wt,Z.add(rt),x.push({node:rt,axis:"positionX",openValue:wt+lt*S})}else Z.position.set(W,L,.055),rt.position.x=V*S/2,Z.add(rt),x.push({node:Z,axis:"rotationY",openValue:V*1.02});const ut=new Y(new wn(Math.max(.04,S-.065),Math.max(.04,D-.065)),n.glass);ut.position.z=.022,ut.castShadow=!1,rt.add(ut);const j=.032;rt.add(Bt(S-.018,j,.07,g,0,D/2-j/2,.035)),rt.add(Bt(S-.018,j,.07,g,0,-D/2+j/2,.035)),rt.add(Bt(j,D-.018,.07,g,-S/2+j/2,0,.035)),rt.add(Bt(j,D-.018,.07,g,S/2-j/2,0,.035));const ft=new Y(new pe(.008,.008,.045,12),n.brass);ft.rotation.x=Math.PI/2,ft.position.set(-V*(S/2-.045),0,.075),rt.add(ft),u.add(Z)}else if(!h){const X=new Y(new wn(Math.max(.04,S-.055),Math.max(.04,D-.055)),n.glass);X.position.set(z,L,.025),X.castShadow=!1,u.add(X)}}if(u.add(Bt(t+.16,.065,.24,g,0,-e/2-.055,.07)),o){const y=t*.22,A=Nd(y,e-.15,n.curtain);A.position.set(-t/2+y/2+.06,0,-.035),u.add(A);const T=Nd(y,e-.15,n.curtain);T.position.set(t/2-y/2-.06,0,-.035),u.add(T)}return x.length&&Ki(u,x),u}function Gh(n,t,e){const i=new At;i.add(Bt(t,e,.045,n.dark,0,0,0));const o=Math.max(5,Math.round(e/.13)),s=[];for(let a=0;a<o;a+=1){const c=-e/2+(a+.5)*e/o,d=new At;d.position.set(0,c,.055),d.add(Bt(t-.1,.035,.075,n.roofEdge,0,0,0)),i.add(d),s.push({node:d,axis:"rotationX",openValue:-.48})}return Ki(i,s),i}function ea(n,{hingeX:t,centerOffset:e,width:i,height:o,depth:s=.075,openAngle:a=1.12,material:c,materials:d,glass:l=!1,panelStyle:h="plain"}){const u=new At;u.position.set(t,0,.045);const f=new At;f.position.x=e,u.add(f);const m=i,g=o;if(h!=="raised"&&f.add(Bt(m,g,s,c,0,0,0)),h==="raised"){const p=new St({color:15656406,roughness:.34}),v=new St({color:14075828,roughness:.42}),b=new St({color:12163682,roughness:.26,metalness:.78});f.add(Bt(m,g,s,p,0,0,0));for(const[y,A,T]of[[g*.22,m*.68,g*.34],[-g*.27,m*.68,g*.42]]){f.add(Bt(A,T,.018,v,0,y,s/2+.012)),f.add(Bt(A-.055,T-.055,.012,p,0,y,s/2+.024));for(const C of[-1,1])f.add(Bt(A-.06,.009,.008,b,0,y+C*(T/2-.025),s/2+.033))}f.add(Bt(m-.08,.018,.012,b,0,-g*.49+.04,s/2+.025))}if(l){const p=new Y(new wn(Math.max(.05,m-.16),g*.56),d.glass);p.position.set(0,g*.13,s/2+.014),p.castShadow=!1,f.add(p),f.add(Bt(m-.12,.035,.025,d.wood,0,g*.13,s/2+.03))}const x=e>0?1:-1,_=new Y(new pe(.009,.009,.18,12),d.brass);return _.rotation.x=Math.PI/2,_.position.set(x*(m/2-.065),-.025,s/2+.035),f.add(_),n.add(u),{node:u,axis:"rotationY",openValue:Math.sign(a)*Math.abs(a)}}function Yx(n,t,e){const i=new At,o=.065;i.add(Bt(t+.12,o,.15,n.dark,0,e/2-o/2,-.02)),i.add(Bt(o,e,.15,n.dark,-t/2+o/2,0,-.02)),i.add(Bt(o,e,.15,n.dark,t/2-o/2,0,-.02));const s=(t-o*2-.025)/2,a=e-.12,c=[ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:a,material:new St({color:15656406,roughness:.34}),materials:n,glass:!0,panelStyle:"raised",openAngle:-1.12}),ea(i,{hingeX:t/2-o,centerOffset:-s/2,width:s,height:a,material:new St({color:15656406,roughness:.34}),materials:n,glass:!0,panelStyle:"raised",openAngle:1.12})];return Ki(i,c),i}function Wh(n,t,e){const i=new At,o=.055,s=t-o*2-.018;i.add(Bt(t+.04,o,.115,n.dark,0,e/2-o/2,-.015)),i.add(Bt(o,e,.115,n.dark,-t/2+o/2,0,-.015)),i.add(Bt(o,e,.115,n.dark,t/2-o/2,0,-.015));const a=ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:e-.06,material:new St({color:15656406,roughness:.34}),materials:n,panelStyle:"raised",openAngle:-1.1});return Ki(i,[a]),i}function Qx(n,t,e){const i=new At,o=.06,s=t/2;i.add(Bt(t,o,.1,n.dark,0,e/2-o/2,.04)),i.add(Bt(t,o,.1,n.dark,0,-e/2+o/2,.04)),i.add(Bt(o,e,.1,n.dark,-t/2+o/2,0,.04)),i.add(Bt(o,e,.1,n.dark,t/2-o/2,0,.04));const a=[];for(const c of[-1,1]){const d=new At,l=c*s/2;d.position.set(l,0,.045);const h=new Y(new wn(s-o*2,e-o*2),n.glass);h.position.z=.025,h.castShadow=!1,d.add(h),d.add(Bt(s,o,.07,n.dark,0,e/2-o/2,.04)),d.add(Bt(s,o,.07,n.dark,0,-e/2+o/2,.04)),d.add(Bt(o,e,.07,n.dark,-s/2+o/2,0,.04)),d.add(Bt(o,e,.07,n.dark,s/2-o/2,0,.04)),i.add(d),a.push({node:d,axis:"positionX",openValue:-c*s/2})}return Ki(i,a),i}function Xh(n,t,e){const i=new At,o=.06,s=t-o*2-.02;i.add(Bt(t+.04,o,.12,n.dark,0,e/2-o/2,.03)),i.add(Bt(t+.04,o,.12,n.dark,0,-e/2+o/2,.03)),i.add(Bt(o,e,.12,n.dark,-t/2+o/2,0,.03)),i.add(Bt(o,e,.12,n.dark,t/2-o/2,0,.03));const a=ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:e-o*2,depth:.06,material:n.dark,materials:n,glass:!0,openAngle:-1.1});return Ki(i,[a]),i}function qh(n,t,e){const i=new At,o=.06,s=t-o*2-.012,a=e-o-.02;i.add(Bt(t,o,.16,n.dark,0,e/2-o/2,-.06)),i.add(Bt(o,e,.16,n.dark,-t/2+o/2,0,-.06)),i.add(Bt(o,e,.16,n.dark,t/2-o/2,0,-.06)),i.add(Bt(t,.02,.16,n.metal,0,-e/2+.01,-.06));const c=new At,d=-t/2+o;c.position.set(d,-o/2+.005,-.025);const l=new At;l.position.x=s/2,c.add(l),l.add(Bt(s,a,.07,n.dark,0,0,0));for(const u of[-.22,.22])l.add(Bt(s-.18,.025,.075,n.metal,0,u*e,0));const h=new Y(new pe(.009,.009,.18,12),n.metal);return h.rotation.x=Math.PI/2,h.position.set(s/2-.1,-.05,.055),l.add(h),i.add(c),Ki(i,[{node:c,axis:"rotationY",openValue:-1.12}]),i}function tv(n,t,e){const i=new At,o=.075;i.add(Bt(t,o,.17,n.dark,0,e/2-o/2,-.06)),i.add(Bt(o,e,.17,n.dark,-t/2+o/2,0,-.06)),i.add(Bt(o,e,.17,n.dark,t/2-o/2,0,-.06)),i.add(Bt(t-o*2,.025,.2,n.metal,0,-e/2+.0125,-.05));const s=(t-o*2-.012)/2,a=e-o-.02,c=[];for(const d of[-1,1]){const l=d<0?-t/2+o:t/2-o,h=d<0?s/2:-s/2,u=new At;u.position.set(l,-o/2+.005,-.035);const f=new At;f.position.x=h,u.add(f),f.add(Bt(s,a,.09,n.dark,0,0,0));for(const g of[-.22,.22])f.add(Bt(s-.14,.03,.095,n.metal,0,g*a/2,.012));f.add(Bt(s-.06,.18,.095,n.metal,0,-a/2+.1,.012));const m=new Y(new pe(.009,.009,.22,12),n.metal);m.rotation.x=Math.PI/2,m.position.set(-d*(s/2-.085),-.05,.06),f.add(m),i.add(u),c.push({node:u,axis:"rotationY",openValue:d<0?-1.1:1.1})}return Ki(i,c),i}const ev={entry:{type:"入户门",material:"钢制门樘 / 木饰门扇 / 玻璃"},insulated:{type:"保温防盗门",material:"钢制门樘 / 保温门扇"},securitydoor:{type:"防盗门",material:"钢制门樘 / 保温门扇"},door:{type:"门",material:"木饰面门扇"},glassdoor:{type:"玻璃门",material:"金属框 / 落地玻璃"},slider:{type:"推拉门",material:"金属框 / 玻璃推拉扇"},vent:{type:"百叶窗",material:"深色金属百叶"},frame:{type:"窗框",material:"深色金属窗框（无玻璃）"}};function da(n){return n===0?"一层":Math.abs(n-ce)<.01?"二层":Math.abs(n-ge)<.01?"阁楼":"建筑"}function $h(n,t,e,i){const o=ev[t.kind]||{type:"窗",material:"深色金属窗框 / 中空玻璃"},s=t.code&&t.code!=="洞口"?t.code:"",a=t.room||e.room,c=`${o.type}:${s}`,d=(i.get(c)||0)+1;i.set(c,d);const l=Math.round(t.width*1e3),h=Math.round(t.height*1e3),u=Math.round((t.bottom||0)*1e3),f=`${e.floor} · ${a} · ${o.type}${s?` ${s}`:""}${d>1?`（${d}）`:""}`;di(n,{category:"opening",name:f,room:a,floor:e.floor,material:o.material,desc:`${s?`图纸编号 ${s}，`:""}洞口净宽 ${l}mm × 净高 ${h}mm，窗台/门槛高 ${u}mm。${n.userData.openingMotion?" 点击活动扇可开合；固定玻璃/门框可切换整樘开合。":""}`})}function Zh(n,t){const{length:e,baseY:i,height:o,thickness:s=.24,openings:a=[],material:c=n.wall,meta:d=null}=t,l=new Map,h=d||{floor:da(i),room:"屋面山墙"},u=new At,f=[...a].sort((p,v)=>p.u-v.u),m=[];let g=-e/2;for(const p of f){const v=p.u-p.width/2,b=p.u+p.width/2,y=p.bottom||0,A=y+p.height;if(!(Number.isFinite(v)&&Number.isFinite(b)&&Number.isFinite(y)&&Number.isFinite(A)&&Number.isFinite(p.height)&&p.width>0&&p.height>0&&A<=o+1e-6&&v>=-e/2-1e-6&&b<=e/2+1e-6&&v>=g-1e-6)){console.warn("[house] Invalid or overlapping wall opening skipped:",{wall:h.wallId||h.room,opening:p});continue}m.push(p),g=b}const x=d?.wallId==="E3"||d?.wallId==="F2-SE";if(x){const p=new yn;p.moveTo(-e/2,0),p.lineTo(e/2,0),p.lineTo(e/2,o),p.lineTo(-e/2,o),p.closePath();for(const y of m){const A=y.u-y.width/2,T=y.u+y.width/2,C=y.bottom||0,R=C+y.height,M=new Ws;M.moveTo(A,C),M.lineTo(T,C),M.lineTo(T,R),M.lineTo(A,R),M.closePath(),p.holes.push(M)}const v=new ei(p,{depth:s,bevelEnabled:!1,curveSegments:12});v.translate(0,0,-s/2),v.computeVertexNormals();const b=new Y(v,c);b.castShadow=!0,b.receiveShadow=!0,u.add(b)}let _=-e/2;for(const p of m){const v=p.u-p.width/2,b=p.u+p.width/2;!x&&v>_&&u.add(Bt(v-_,o,s,c,(_+v)/2,o/2,0));const y=p.bottom||0,A=y+p.height;!x&&y>0&&u.add(Bt(p.width,y,s,c,p.u,y/2,0)),!x&&A<o&&u.add(Bt(p.width,o-A,s,c,p.u,A+(o-A)/2,0));let T;if(p.kind==="opening"?T=null:p.kind==="vent"?T=Gh(n,p.width,p.height):p.kind==="entry"?T=Yx(n,p.width,p.height):p.kind==="insulated"?T=tv(n,p.width,p.height):p.kind==="slider"?T=Qx(n,p.width,p.height):p.kind==="door"?T=Wh(n,p.width,p.height):p.kind==="glassdoor"?T=Xh(n,p.width,p.height):p.kind==="securitydoor"?T=qh(n,p.width,p.height):p.kind==="frame"?T=gl(n,{...p,noGlass:!0}):T=gl(n,p),T){const C=Math.min(.0125,s/2-.1075);T.position.set(p.u,y+p.height/2,C),u.add(T),$h(T,p,h,l)}_=b}!x&&_<e/2&&u.add(Bt(e/2-_,o,s,c,(_+e/2)/2,o/2,0)),u.userData.facadeInfo={length:e,height:o,thickness:s,openings:m};for(const p of u.children)p.isMesh&&p.material===c&&(p.userData.facade=u);return u.position.y=i,u}function Hi(n,t,e,i,o,s,a,c=[],d=!1,l,h=zh,u=null){const f=i-e,m=(e+i)/2,g=c.map(v=>({...v,u:(d?i-v.x:v.x-e)-f/2})),x=Zh(n,{length:f,baseY:s,height:a,openings:g,material:l,thickness:h,meta:u});x.position.set(m,s,w(o)),x.rotation.y=d?Math.PI:0,t.add(x);const _=u?.floor||da(s),p=u?.orient||(o>r(1e3)?"北墙":"南墙");return di(x,{category:"wall",name:u?.tagName||_+" · 墙 · "+p+"（x"+e.toFixed(2)+"~"+i.toFixed(2)+" / z"+o.toFixed(2)+"）",room:u?.room||"墙体",floor:_,material:u?.exterior?"外墙涂料 / 石材":"内墙涂料 / 混凝土",desc:u?(u.floor||"")+(u.orient||"")+"："+(u.room||"")+"（"+(u.wallId||"")+"），长 "+f.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。":_+p+"墙体，长 "+f.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。"}),x}function nv(n,t,e,i,o,s,a,c=[],d=!0,l,h=zh,u=null){const f=o-i,m=(i+o)/2,g=c.map(v=>({...v,u:d?v.z-i-f/2:f/2-(v.z-i)})),x=Zh(n,{length:f,baseY:s,height:a,openings:g,material:l,thickness:h,meta:u});x.position.set(e,s,w(m)),x.rotation.y=d?Math.PI/2:-Math.PI/2,t.add(x);const _=u?.floor||da(s),p=u?.orient||(e>r(900)?"东墙":"西墙");return di(x,{category:"wall",name:u?.tagName||_+" · 墙 · "+p+"（x"+e.toFixed(2)+" / z"+i.toFixed(2)+"~"+o.toFixed(2)+"）",room:u?.room||"墙体",floor:_,material:u?.exterior?"外墙涂料 / 石材":"内墙涂料 / 混凝土",desc:u?(u.floor||"")+(u.orient||"")+"："+(u.room||"")+"（"+(u.wallId||"")+"），长 "+f.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。":_+p+"墙体，长 "+f.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。"}),x}function iv(){const n=new Wl,t=(e,i=!1)=>{const o=n.load(`/textures/cladding/28506_${e}.jpg`);return o.wrapS=o.wrapT=Mn,o.repeat.set(1/.285,1/.075),o.anisotropy=8,i&&(o.colorSpace=Ie),o};return new St({map:t("color",!0),normalMap:t("normal"),normalScale:new Rt(.42,.42),roughnessMap:t("roughness"),roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}function ov(n,t,e){const{length:i,thickness:o}=n.userData.facadeInfo,s=t-e,a=(t+e)/2,c=new wn(i,s),d=c.attributes.position,l=c.attributes.uv;for(let u=0;u<l.count;u+=1)l.setXY(u,d.getX(u),d.getY(u));c.translate(0,a,0);const h=new Y(c,iv());h.position.z=o/2+.012,h.castShadow=!1,h.receiveShadow=!0,h.name="StoneBand_28506",n.add(h)}function sv(n){if(n.startsWith("洞口")||n.startsWith("柜口"))return"opening";if(n==="M3027")return"slider";if(n.startsWith("FDM"))return"entry";if(n.startsWith("M"))return"door"}function rv(n){const t=n.to-n.from,e=(n.from+n.to)/2;return{u:e,x:e,z:e,code:n.code,width:t,bottom:n.sill,height:n.head-n.sill,kind:n.kind||sv(n.code),room:n.room,columns:t>r(170)?2:1,largeCenter:t>=r(290),curtains:t>=r(140),bottomTransom:n.sill>=r(90)}}function av(n,t,e,i,o,s,a=!1){const c=e.openings.map(rv),d=e.dir==="x",l=r(922);let h="";d?h=e.at>l?"北墙":"南墙":h=e.at>r(900)?"东墙":"西墙";const u=da(i),f=Zx[e.id]||"屋面山墙",m=a?`室外${u} · ${h} · ${f}`:`${u} · ${f}（${e.id}）`,g={floor:u,room:f,wallId:e.id,orient:h,tagName:m,exterior:a},x=Math.min(e.from,e.to),_=Math.max(e.from,e.to);let p;if(e.dir==="x")p=Hi(t,n,x,_,e.at,i,o,c,e.at>r(1e3),s,e.t,g);else{const v=e.exteriorSide==="positiveX"?!0:e.exteriorSide==="negativeX"?!1:e.at>r(1500);p=nv(t,n,e.at,x,_,i,o,c,v,s,e.t,g)}a&&e.id==="E6"&&ov(p,ce,ce-.2)}function Or(n,t,e,i,o,s){for(const a of e)av(n,t,a,i,o,s?t.wall:t.interiorWall,s)}function Xe(n,t){const e=new Ve,i=n.flatMap(([a,c,d])=>[a,c,w(d)]);e.setAttribute("position",new ae(i,3)),e.setIndex(n.length===3?[0,1,2]:[0,1,2,0,2,3]);const o=n.flatMap(([a,,c])=>[a/19.2,c/6]);e.setAttribute("uv",new ae(o,2)),e.computeVertexNormals();const s=new Y(e,t);return s.castShadow=!0,s.receiveShadow=!0,s}function cv(n,t){const o=t.trim,s=(T,C,R,M,S,D=o)=>{const z=C-T,L=M-R,F=(T+C)/2,X=w((R+M)/2);n.add(Bt(z,Math.max(S- -.45-.02,.02),L,t.plinth,F,(S-.02+-.45)/2,X)),n.add(Bt(z,.02,L,D,F,S-.02/2,X))};s(r(800),r(1300),r(100),r(442),0),s(r(1300),r(1804),r(100),r(292),0),s(r(162),r(1804),r(-260),r(10),-.43,t.yardPaver),s(r(827),r(1007),r(-260),r(10),-.415,t.accentStrip),s(r(162),r(1804),r(-266),r(-256),-.405,t.accentStrip);const a=2,c=r(90)/a;for(let T=1;T<=a;T+=1){const C=r(100)-c*(T-1),R=-.15*T;for(const[M,S]of[[r(800),r(1140)],[r(1290),r(1804)]])s(M,S,C-c,C,R,t.yardPaver)}const d=Math.hypot(r(90),.45),l=Math.atan2(.45,r(90)),h=Bt(r(150),r(2),d,t.yardPaver,0,0,0);h.rotation.x=l,h.position.set(r(1215),-.235,w(r(55))),n.add(h);const u=new St({color:3747882,roughness:1}),f=new St({color:2901282,roughness:.96}),m=new St({color:3363114,roughness:.9}),g=new St({color:9085012,roughness:.92}),x=new St({color:6260087,roughness:.85}),_=new St({color:4930091,roughness:.95}),p=new St({color:5205303,roughness:.9}),v=new $e;let b=917;const y=()=>(b=b*16807%2147483647,(b-1)/2147483646),A=(T,C,R,M,S,D,z,L=-.45,F=.45,X="前坪花池",W=!0)=>{const V=new At,Z=Math.min(r(25),(C-T)/5,(M-R)/5),rt=w((R+M)/2);W&&(V.add(Bt(C-T,F,Z,o,(T+C)/2,L+F/2,w(R+Z/2))),V.add(Bt(C-T,F,Z,o,(T+C)/2,L+F/2,w(M-Z/2))),V.add(Bt(Z,F,M-R-2*Z,o,T+Z/2,L+F/2,rt)),V.add(Bt(Z,F,M-R-2*Z,o,C-Z/2,L+F/2,rt)));const ut=W?Z:.02;V.add(Bt(C-T-2*ut,.06,M-R-2*ut,u,(T+C)/2,L+F-.03,rt));const j=(dt,Dt)=>n.add(di(V,{name:`前坪 · ${X}`,room:"前坪",floor:"室外",material:dt,desc:Dt}));if(X==="大门东侧花池"){const dt=L+F,Dt=(T+C)/2,Ft=w((R+M)/2),I=new St({color:5718319,roughness:.96}),E=new St({color:6836282,roughness:.95}),q=new Y(new pe(.034,.055,.43,12),I);q.position.set(Dt,dt+.215,Ft),q.castShadow=!0,V.add(q);const ct=[[[0,.19,0],[-.25,.52,.08]],[[0,.22,0],[.22,.55,.14]],[[0,.24,0],[.04,.66,-.23]],[[0,.26,0],[-.14,.62,-.18]]];for(const[Gt,vt]of ct){const mt=new U(Dt+Gt[0],dt+Gt[1],Ft+Gt[2]),zt=new U(Dt+vt[0],dt+vt[1],Ft+vt[2]),Wt=zt.clone().sub(mt),$t=new Y(new pe(.012,.022,Wt.length(),8),E);$t.position.copy(mt.add(zt).multiplyScalar(.5)),$t.quaternion.setFromUnitVectors(new U(0,1,0),Wt.normalize()),$t.castShadow=!0,V.add($t)}const bt=new li(1,4),_t=bt.attributes.position,Vt=[],Nt=new Yt(2640433),qt=new Yt(4811582),H=new Yt(7440459);for(let Gt=0;Gt<_t.count;Gt+=1){const vt=_t.getX(Gt),mt=_t.getY(Gt),zt=_t.getZ(Gt),Wt=Math.sin(vt*13+mt*17+zt*9)*.035+Math.sin(mt*24-vt*8+zt*15)*.018,$t=1+Wt,te=.385+mt*.35*$t,me=.96-Math.max(0,-mt)*.1;_t.setXYZ(Gt,vt*.385*$t*me,te,zt*.385*$t*me);const _e=qn.clamp((mt+.55)*.72+Wt*2.2,0,1),Re=Nt.clone().lerp(qt,_e).lerp(H,Math.max(0,mt)*.18);Vt.push(Re.r,Re.g,Re.b)}bt.setAttribute("color",new ae(Vt,3)),bt.computeVertexNormals();const G=new Y(bt,new St({color:16777215,vertexColors:!0,roughness:.94,metalness:0}));G.position.set(Dt,dt+.015,Ft),G.castShadow=!0,G.receiveShadow=!0,V.add(G);const gt=new yn;gt.moveTo(0,-.5),gt.quadraticCurveTo(-.34,-.02,0,.5),gt.quadraticCurveTo(.34,-.02,0,-.5);const Pt=new Zi(gt,8),Tt=new St({color:16777215,roughness:.88,side:He}),It=560,kt=new yi(Pt,Tt,It),$=[2706738,3497273,4352833,5601353,6849098,7901266],Lt=new Yt,Ot=new $e;for(let Gt=0;Gt<It;Gt+=1){const vt=y()*2-1,mt=y()*Math.PI*2,zt=Math.sqrt(Math.max(0,1-vt*vt)),Wt=Math.cos(mt)*zt,$t=Math.sin(mt)*zt,me=1+(Math.sin(Wt*13+vt*17+$t*9)*.035+Math.sin(vt*24-Wt*8+$t*15)*.018),_e=.96-Math.max(0,-vt)*.1,Re=new U(Wt,vt,$t).normalize();Ot.position.set(Dt+Wt*.385*me*_e,dt+.385+vt*.35*me,Ft+$t*.385*me*_e),Ot.quaternion.setFromUnitVectors(new U(0,0,1),Re),Ot.rotateZ(y()*Math.PI*2);const Ye=.72+y()*.58;Ot.scale.set(.048*Ye,.135*Ye,1),Ot.updateMatrix(),kt.setMatrixAt(Gt,Ot.matrix),Lt.setHex($[Math.floor(y()*$.length)]),kt.setColorAt(Gt,Lt)}kt.instanceMatrix.needsUpdate=!0,kt.instanceColor&&(kt.instanceColor.needsUpdate=!0),kt.castShadow=!0,kt.receiveShadow=!0,V.add(kt),j("单株常绿阔叶灌木 / 自然连冠 / 培土","大门东侧种植一株常绿阔叶灌木：单主干分枝、自然不规则连冠、细叶片层叠；花池位置和 800×800mm 尺寸保持不变。");return}if(S===1&&D===0&&z===0){const dt=(T+C)/2,Dt=w((R+M)/2),Ft=L+F,I=Math.min(1,(C-T)/1,(M-R)/1),E=new Y(new pe(.04*I,.06*I,.36*I,12),_);E.position.set(dt,Ft+.16*I,Dt),E.castShadow=!0,V.add(E);for(const[q,ct,bt,_t]of[[0,.62,0,.42],[-.24,.52,.1,.27],[.22,.55,-.12,.29],[.04,.86,.03,.24]]){const Vt=new Y(new de(_t*I,18,13),m);Vt.position.set(dt+q*I,Ft+ct*I,Dt+bt*I),Vt.scale.y=.82,Vt.castShadow=!0,Vt.receiveShadow=!0,V.add(Vt)}j("单株常绿灌木 / 培土",`地栽花池，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((M-R)*1e3).toFixed(0)}mm，中央栽一株常绿灌木。`);return}if(S===0&&D===0&&z===0){const dt=(T+C)/2,Dt=w((R+M)/2),Ft=L+F,I=1.7,E=new Y(new pe(.055,.09,I,12),_);E.position.set(dt,Ft+I/2,Dt),E.castShadow=!0,V.add(E);for(const[vt,mt]of[[[0,Ft+1.35,0],[.55,Ft+2.25,.3]],[[0,Ft+1.45,0],[-.6,Ft+2.3,-.22]],[[0,Ft+1.55,0],[.18,Ft+2.55,-.5]],[[0,Ft+1.5,0],[-.25,Ft+2.5,.45]]]){const zt=new U(dt+vt[0],vt[1],Dt+vt[2]),Wt=new U(dt+mt[0],mt[1],Dt+mt[2]),$t=Wt.clone().sub(zt),te=new Y(new pe(.022,.04,$t.length(),8),_);te.position.copy(zt.clone().add(Wt).multiplyScalar(.5)),te.quaternion.setFromUnitVectors(new U(0,1,0),$t.clone().normalize()),te.castShadow=!0,V.add(te)}for(const[vt,mt,zt,Wt]of[[.55,2.35,.3,.3],[-.6,2.4,-.22,.28],[.18,2.65,-.5,.26],[-.25,2.6,.45,.27],[.05,2.85,.05,.3],[.75,2.55,-.15,.22],[-.8,2.6,.1,.22],[.35,2.72,.45,.2],[-.3,2.8,-.4,.2],[.62,2.35,-.55,.19],[-.62,2.3,.55,.19],[.1,2.45,.6,.18]]){const $t=new Y(new de(Wt,14,10),p);$t.position.set(dt+vt,Ft+mt,Dt+zt),$t.scale.set(1,.66,1),$t.castShadow=!0,V.add($t)}const q=[14241615,15249978,14716848,9072580,15921123,14842172],ct=72,bt=6,_t=new yi((()=>{const vt=new pe(.006,.008,1,5);return vt.translate(0,.5,0),vt})(),new St({color:5073716,roughness:.92}),ct),Vt=new yi(new de(1,8,6),new St({color:5535290,roughness:.9}),ct*2),Nt=new yi(new de(1,10,8),new St({color:16777215,roughness:.62}),ct*bt),qt=new yi(new de(1,10,8),new St({color:15321423,roughness:.8}),ct),H=T+.2,G=C-.2,gt=R+.2,Pt=M-.2,Tt=new Yt;let It=0,kt=0;for(;It<ct&&kt<ct*20;){kt+=1;const vt=H+y()*(G-H),mt=gt+y()*(Pt-gt);if(Math.hypot(vt-dt,mt-(R+M)/2)<.2)continue;const zt=w(mt),Wt=.24+y()*.22,$t=.045+y()*.02;v.position.set(vt,Ft,zt),v.rotation.set(0,0,0),v.scale.set(1,Wt,1),v.updateMatrix(),_t.setMatrixAt(It,v.matrix);for(let _e=0;_e<2;_e+=1){const Re=y()*Math.PI*2,Ye=.3+y()*.35;v.rotation.order="YXZ",v.rotation.set(-.55-y()*.3,Re,0),v.position.set(vt+Math.sin(Re)*.015,Ft+Wt*Ye,zt+Math.cos(Re)*.015),v.scale.set($t*.42,$t*.12,$t*.95),v.updateMatrix(),Vt.setMatrixAt(It*2+_e,v.matrix)}const te=Ft+Wt,me=y()*Math.PI*2;for(let _e=0;_e<bt;_e+=1){const Re=me+_e*Math.PI*2/bt;v.rotation.order="YXZ",v.rotation.set(-.42,Re,0),v.position.set(vt+Math.sin(Re)*$t*.62,te,zt+Math.cos(Re)*$t*.62),v.scale.set($t*.58,$t*.15,$t*1.02),v.updateMatrix(),Nt.setMatrixAt(It*bt+_e,v.matrix),Tt.setHex(q[It%q.length]),Nt.setColorAt(It*bt+_e,Tt)}v.rotation.set(0,y()*Math.PI,0),v.position.set(vt,te+$t*.14,zt),v.scale.set($t*.3,$t*.22,$t*.3),v.updateMatrix(),qt.setMatrixAt(It,v.matrix),It+=1}v.rotation.order="XYZ";for(const vt of[_t,Vt,Nt,qt])vt.count=It*(vt===Vt?2:vt===Nt?bt:1),vt.castShadow=!0,V.add(vt);V.add(Bt(C-T-.36,.02,M-R-.36,new St({color:4613679,roughness:.95}),(T+C)/2,Ft+.01,w((R+M)/2)));const $=420,Lt=new Ls(.016,.21,4);Lt.translate(0,.105,0);const Ot=new yi(Lt,new St({color:16777215,roughness:.95}),$),Gt=[5141043,6061882,4352556,6654271];for(let vt=0;vt<$;vt+=1){const mt=T+.18+y()*(C-T-.36),zt=R+.18+y()*(M-R-.36),Wt=y()*Math.PI*2,$t=.12+y()*.35;v.position.set(mt,Ft,w(zt)),v.rotation.set(Math.sin(Wt)*$t,Wt,Math.cos(Wt)*$t);const te=.7+y()*.75;v.scale.set(te,te,te),v.updateMatrix(),Ot.setMatrixAt(vt,v.matrix),Tt.setHex(Gt[vt%Gt.length]),Ot.setColorAt(vt,Tt)}Ot.castShadow=!0,V.add(Ot),j("3m 稀叶小乔木 / 各色花丛 / 绿草地被 / 培土",`花池内栽一株 3m 高稀叶小乔木，树下点缀红、黄、粉、紫、白、橙各色花丛，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((M-R)*1e3).toFixed(0)}mm。`);return}const ft=W?Math.min(.16,(C-T)/10,(M-R)/10):.03,lt=T+ut+ft,wt=C-ut-ft,ot=R+ut+ft,K=M-ut-ft,Q=Math.min(.3,(M-R)*.3),xt=Math.min(.3,(K-ot)*.32);V.add(Bt(wt-lt,Q,xt,f,(lt+wt)/2,L+F+Q/2,w(ot))),V.add(Bt(wt-lt,Q,xt,f,(lt+wt)/2,L+F+Q/2,w(K))),V.add(Bt(xt,Q,K-ot,f,lt,L+F+Q/2,(w(ot)+w(K))/2)),V.add(Bt(xt,Q,K-ot,f,wt,L+F+Q/2,(w(ot)+w(K))/2));const nt=Math.min(1,(C-T)/2.4,M-R),at=Math.min(.5,(wt-lt)*.3),Ct=Math.min(.5,(K-ot)*.3),Xt=[];for(let dt=0;dt<S+D+z;dt+=1)Xt.push([lt+at+y()*Math.max(0,wt-lt-2*at),ot+Ct+y()*Math.max(0,K-ot-2*Ct)]);const N=new yi(new de(1,18,13),m,S);for(let dt=0;dt<S;dt+=1){const Dt=(.3+.08*(dt%3))*nt;v.position.set(Xt[dt][0],L+F+Dt*.72,w(Xt[dt][1])),v.rotation.set(0,y()*Math.PI,0),v.scale.set(Dt,Dt*.82,Dt),v.updateMatrix(),N.setMatrixAt(dt,v.matrix)}N.castShadow=!0,V.add(N);const B=new Ls(.02,.62,4);B.translate(0,.31,0);const J=new yi(B,g,D*9);let st=0;for(let dt=0;dt<D;dt+=1){const[Dt,Ft]=Xt[S+dt];for(let I=0;I<9;I+=1){const E=.16+y()*.3,q=I*Math.PI*2/9+y()*.5;v.position.set(Dt+Math.sin(q)*.03,L+F+.05*nt,w(Ft+Math.cos(q)*.03)),v.rotation.set(Math.sin(q)*E,q,Math.cos(q)*E);const ct=(.75+y()*.5)*nt;v.scale.set(ct,ct,ct),v.updateMatrix(),J.setMatrixAt(st,v.matrix),st+=1}}J.castShadow=!0,V.add(J);const O=new Ls(.055,.58,5);O.translate(0,.29,0),O.scale(1,1,.45);const it=new yi(O,x,z*13);let et=0;for(let dt=0;dt<z;dt+=1){const[Dt,Ft]=Xt[S+D+dt];for(let I=0;I<13;I+=1){const E=.5+y()*.45,q=I*Math.PI*2/13+y()*.4;v.position.set(Dt,L+F+.04*nt,w(Ft)),v.rotation.set(Math.sin(q)*E,q,Math.cos(q)*E);const ct=(.8+y()*.4)*nt;v.scale.set(ct,ct,ct),v.updateMatrix(),it.setMatrixAt(et,v.matrix),et+=1}}it.castShadow=!0,V.add(it),j(W?"白色池壁 / 培土 / 绿篱与观赏草":"培土 / 绿篱与观赏草（无边框）",W?`前坪绿框花池，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((M-R)*1e3).toFixed(0)}mm，池壁高 ${(F*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`:`前坪地栽花池（无池壁边框），长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((M-R)*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`)};A(r(1035),r(1115),r(160),r(240),1,0,0,0,.1,"大门东侧花池",!1),A(r(1470),r(1770),r(130),r(215),3,3,1,0,.1,"客厅前花池",!1),A(r(650),r(960),r(-140),r(10),0,0,0,-.43,.28,"低前坪西花池"),A(r(1444),r(1804),r(-90),r(10),4,4,1,-.43,.1,"低前坪东花池",!1);for(const T of[{x:r(1160),kind:"road",frameColor:15790315,accentColor:1513757,label:"公路车（白黑）"},{x:r(1250),kind:"mountain",frameColor:13184565,accentColor:15921385,label:"山地车（红白）"}]){const C=jx(T);C.position.set(T.x,0,w(r(290))),C.rotation.y=Math.PI/2,n.add(di(C,{name:`堂屋 · ${T.label}`,room:"前坪高坪",floor:"室外",material:T.kind==="road"?"白色车架 / 黑色弯把 / 700C 公路细胎":"红色车架 / 白色避震前叉 / 山地宽齿胎 / 前后碟刹",desc:T.kind==="road"?"白黑配色公路自行车，弯把、轻量车架、细胎轮组与夹器制动。":"红白配色山地自行车，平把、避震前叉、宽齿胎与前后碟刹。"}))}n.add(Bt(r(24),1.5,r(178),t.wall,r(1792),.75,w(r(191)))),n.add(Bt(r(24)+.03,.03,r(178)+.03,t.trim,r(1792),1.515,w(r(191)))),n.add(Bt(r(24)+.08,.07,r(178)+.08,t.trim,r(1792),1.565,w(r(191))))}function lv(n,t){const e=new At;e.name="二层南阳台";const i=(f,m,g,x,_=0)=>{const p=x-r(10),v=w(g),b=m-f,y=Math.max(2,Math.round(b/r(180)));for(let A=0;A<=y;A+=1)e.add(Bt(.045,.95+_,.055,t.dark,f+b*A/y,p+.5+_/2,v));for(let A=0;A<y;A+=1){const T=Bt(b/y-.06,.8+_,.022,t.railingGlass,f+(A+.5)*b/y,p+.49+_/2,v);T.castShadow=!1,e.add(T)}e.add(Bt(b+.1,.052,.065,t.dark,(f+m)/2,p+.98+_,v))},o=(f,m,g,x,_=0)=>{const p=x-r(10),v=f,b=g-m,y=Math.max(2,Math.round(b/r(180)));for(let A=0;A<=y;A+=1)e.add(Bt(.055,.95+_,.045,t.dark,v,p+.5+_/2,w(m+b*A/y)));for(let A=0;A<y;A+=1){const T=Bt(.022,.8+_,b/y-.06,t.railingGlass,v,p+.49+_/2,w(m+(A+.5)*b/y));T.castShadow=!1,e.add(T)}e.add(Bt(.065,.052,b+.1,t.dark,v,p+.98+_,w((m+g)/2)))};i(r(792),r(1804),r(172),ce,.1),o(r(1804),r(172),r(292),ce,.1);const s=Nn("concrete_floor_03",{repeat:[4,4],color:14475999,normalScale:.4,roughness:.82});e.add(Bt(r(512),r(14),r(270),s,r(1056),ce-r(17),w(r(307)))),e.add(Bt(r(492),r(14),r(120),s,r(1558),ce-r(17),w(r(232))));const a=ce-r(10),c=a-r(14),d=a,l=c,h=d-l,u=(d+l)/2;e.add(Bt(r(1012),h,r(3),s,r(1298),u,w(r(172)))),e.add(Bt(r(3),h,r(120),s,r(1804),u,w(r(232)))),n.add(di(e,{name:"二层 · 南阳台",room:"南阳台",floor:"二层",material:"石材地面 / 钢化玻璃栏板 / 深色金属立柱",desc:"二层南阳台完成面 3.650：西段 x7.92~13.12、z1.72~4.42；东段随客厅外延至 x18.04、z1.72~2.92，南缘与西段齐平。石材地面按 3.650 铺设，沿 z1.72 通长布置约 1.05m 高玻璃栏板，东缘收至客厅南墙。"}))}const jh={x1:r(138),x2:r(792),ridgeX:r(465),south:r(-12),north:r(378),ridgeZ1:r(315),ridgeZ2:r(705),ridgeY1:r(855),ridgeY2:r(879.8)};function dv(n,t){const e=t.roof.clone();Object.assign(e,{transparent:!1,opacity:1,alphaTest:0,depthTest:!0,depthWrite:!0,colorWrite:!0,blending:ci,side:He}),e.needsUpdate=!0;const i=ex,o=nx,s=Jn,a=Ke,c=Ps,d=r(1041),l=r(1229),h=r(992),u=jh,f=r(477),m=r(327),g=r(717),x=r(895),_=Yn(g);n.add(Xe([[i,c,Pe],[r(162),c,Pe],[r(162),a,s],[i,a,s]],e)),n.add(Xe([[r(792),c,Pe],[o,c,Pe],[o,a,s],[r(792),a,s]],e)),n.add(Xe([[r(162),_,g],[f,x,g],[f,a,s]],e)),n.add(Xe([[r(162),_,g],[f,a,s],[r(162),a,s]],e)),n.add(Xe([[f,x,g],[r(792),_,g],[r(792),a,s]],e)),n.add(Xe([[f,x,g],[r(792),a,s],[f,a,s]],e)),n.add(Xe([[r(162),c,r(12)],[r(792),c,r(12)],[f,x,m]],e)),n.add(Xe([[r(162),c,r(12)],[r(162),c,Pe],[f,x,g],[f,x,m]],e)),n.add(Xe([[r(792),c,r(12)],[f,x,m],[f,x,g],[r(792),c,Pe]],e)),n.add(Xe([[r(162),c,Pe],[r(792),c,Pe],[f,x,g]],e)),n.add(Xe([[r(162),c,Pe],[f,x,g],[r(162),_,g]],e)),n.add(Xe([[r(792),c,Pe],[r(792),_,g],[f,x,g]],e));const p=Yn(h);n.add(Xe([[r(78),p,h],[o,p,h],[o,a,s],[r(78),a,s]],e)),n.add(Xe([[r(522),c,Ei],[d,c,Ei],[d,p,h],[r(522),p,h]],e)),n.add(Xe([[l,c,Ei],[o,c,Ei],[o,p,h],[l,p,h]],e));const v=Ae+r(66.5),b=r(1312),y=r(982),A=O=>s+(r(932)-s)*(O-i)/(r(522)-i),T=O=>O<r(438)?r(1312):r(1322),C=(O,it)=>a+(v-a)*(it-A(O))/(T(O)-A(O));n.add(Xe([[i,a,s],[r(78),a,A(r(78))],[r(78),C(r(78),y),y],[i,C(i,y),y]],e)),n.add(Xe([[r(78),a,A(r(78))],[r(438),a,A(r(438))],[r(438),v,b],[r(78),v,b]],e)),n.add(Xe([[r(438),a,A(r(438))],[r(522),a,r(932)],[r(522),v,r(1322)],[r(438),v,r(1322)]],e)),n.add(Xe([[r(438),Ae+r(66.5),r(1322)],[r(522),Ae+r(66.5),r(1322)],[r(522),r(735),r(1432)],[r(438),r(735),r(1432)]],e)),n.add(Xe([[u.x1,c,u.south],[u.x2,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e)),n.add(Xe([[u.x1,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.x1,c,u.north]],e)),n.add(Xe([[u.x2,c,u.south],[u.x2,c,u.north],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e));const R=(O,it,et,dt,Dt=n,Ft=!0,I=0)=>{const E=t.gutterConcrete,q=Math.sign(dt-et),ct=et-q*r(5),bt=dt+q*r(6);Dt.add(Bt(it-O,r(8),Math.abs(dt-et),E,(O+it)/2,ge-r(4)+I,w((et+dt)/2)));const _t=ge;Dt.add(Bt(it-O,Ae-_t,r(10),E,(O+it)/2,(Ae+_t)/2+I,w(ct)));const Vt=[ct];Ft&&(Dt.add(Bt(it-O,Ae-ge,r(12),E,(O+it)/2,(Ae+ge)/2+I,w(bt))),Vt.push(bt));for(const Nt of Vt)Dt.add(Bt(it-O,r(4),r(14),E,(O+it)/2,Ae+r(2)+I,w(Nt)))},M=(O,it,et,dt,Dt=n)=>{const Ft=t.gutterConcrete,I=Math.sign(it-O),E=O-I*r(5),q=it+I*r(6);Dt.add(Bt(Math.abs(it-O),r(8),dt-et,Ft,(O+it)/2,ge-r(4),w((et+dt)/2))),Dt.add(Bt(r(10),Ae-ge,dt-et,Ft,E,(Ae+ge)/2,w((et+dt)/2))),Dt.add(Bt(r(12),Ae-ge,dt-et,Ft,q,(Ae+ge)/2,w((et+dt)/2)));for(const ct of[E,q])Dt.add(Bt(r(14),r(4),dt-et,Ft,ct,Ae+r(2),w((et+dt)/2)))},S=[{name:"阁楼 · 天沟 · 南主天沟西段",desc:"主屋面南檐天沟西段（x−0.72~1.62），轴线②~⑥ 之间无天沟。",fn:O=>R(i,r(162),Cd,Pe,O)},{name:"阁楼 · 天沟 · 南主天沟东段西截",desc:"主屋面南檐天沟东段 x7.92~13.12，北挡水墙南移 0.40m 回至 C 线 z4.02；轴线②~⑥ 之间无天沟。",fn:O=>R(r(792),r(1312),Cd,r(396),O)},{name:"阁楼 · 天沟 · 南主天沟东段东截",desc:"主屋面南檐天沟东段 x13.12~18.52，南挡水墙自檐口南移 0.70m 至 z2.87，北挡水墙 z4.02。",fn:O=>R(r(1312),o,r(292),r(396),O)},{name:"阁楼 · 天沟 · 北天沟西段（抬升南移段）",desc:"北檐天沟 x0.78~4.38，整段抬升 0.665m（挡水墙顶 8.015），z13.12~13.52（已整体北移 0.12m）。",fn:O=>R(r(78),r(438),r(1352),r(1312),O,!0,r(66.5))},{name:"阁楼 · 天沟 · 北天沟西段（原段位）",desc:"北檐天沟 x4.38~10.41 原位段，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:O=>R(r(438),d,r(1484),r(1444),O)},{name:"阁楼 · 天沟 · 北天沟东段",desc:"主屋面北檐东段天沟 x12.29~18.52，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:O=>R(l,o,r(1484),r(1444),O)},{name:"阁楼 · 天沟 · 披屋南天沟",desc:"前部披屋南檐天沟（x1.38~7.92，z≈−0.20），接檐口出挑。",fn:O=>R(u.x1,u.x2,u.south-pl,u.south,O)},{name:"阁楼 · 天沟 · 披屋西天沟",desc:"披屋西侧南北向天沟，东挡水墙位于 x1.62（原 x1.44，整体东移 180mm），收披屋西坡落水。",fn:O=>M(r(116),r(156),u.south,u.north,O)},{name:"阁楼 · 天沟 · 披屋东天沟",desc:"披屋东侧南北向天沟（x≈8.01，z−0.12~3.78），收披屋东坡落水。",fn:O=>M(u.x2+pl,u.x2,u.south,u.north,O)}];for(const O of S){const it=new At;it.name=O.name,O.fn(it),n.add(di(it,{name:O.name,room:"阁楼屋面",floor:"阁楼",material:"现浇混凝土天沟 / 挡水墙压顶",desc:O.desc}))}const D=new St({color:10134184,roughness:.36,metalness:.72}),z=new Ee({color:1452864,roughness:.14,metalness:.42,clearcoat:.85,clearcoatRoughness:.08}),L=qn.degToRad(30),F=r(120),X=r(90),W=r(340),V=r(734.5),Z=O=>V+(O-W)*Math.tan(L);for(let O=0;O<4;O+=1){const it=r(1387)+O*r(130),et=new At,dt=new At;dt.add(Bt(F,r(3),X,D,0,0,0)),dt.add(Bt(F-r(6),r(1.5),X-r(6),z,0,r(2.2),0)),dt.rotation.x=L,et.add(dt);for(const Dt of[r(306),r(374)])et.add(Ln([0,ge-V,W-Dt],[0,Z(Dt)-r(1.5)-V,W-Dt],r(8),t.dark));et.position.set(it,V,w(W)),n.add(di(et,{name:`阁楼 · 光伏板 · 南主天沟东段东截（${O+1}）`,room:"阁楼屋面",floor:"阁楼",material:"单晶硅光伏组件 / 铝合金边框 / 深色钢支架",desc:`南主天沟东段东截沟内并列光伏板（第 ${O+1} 块，x${it.toFixed(2)}）：4 块沿沟长并列，板面与阁楼楼板成 30°、正面朝南（南低北高），支架落于沟底 7.050，板面占 z3.01~3.79。`}))}for(const O of[d,l])n.add(Xe([[O,c,h],[O,c,Ei],[O,p,h]],t.wall));const rt=Ke,ut=Ae,j=Pe+r(6),ft=r(396)+r(6),lt=r(1444)-r(6),wt=(O,it,et,dt)=>di(O,{name:it,room:"阁楼屋面",floor:"阁楼",material:et,desc:dt});n.add(wt(Ln([i,ut,w(j)],[i,rt,w(s)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡西博风板（x−0.72）","深色木博风板","南坡西端博风板：低端落南主天沟西段内墙顶 7.350（z4.08），高端屋脊 9.850。")),n.add(wt(Ln([o,ut,w(ft)],[o,rt,w(s)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡东博风板（x18.52）","深色木博风板","南坡东端博风板：低端落南主天沟东段内墙顶 7.350（z4.02），高端屋脊 9.850。")),n.add(wt(Ln([i,rt,w(s)],[i,C(i,y),w(y)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡西博风板（x−0.72，截断段）","深色木博风板","北坡西端博风板：低端随屋面截断线落 z9.82（标高 9.568），高端屋脊 9.850。")),n.add(wt(Ln([o,rt,w(s)],[o,ut,w(lt)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡东博风板（x18.52）","深色木博风板","北坡东端博风板：低端落北天沟东段内墙顶 7.350（z14.38），高端屋脊 9.850。"));const ot=[{ax:u.x1,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋西南博风板",desc:"披屋西南博风板：檐口（x1.38，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x2,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋东南博风板",desc:"披屋东南博风板：檐口（x7.92，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x1,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋西北博风板",desc:"披屋西北博风板：檐口（x1.38，z3.78）→ 屋脊端（x4.65，z7.05）。"},{ax:u.x2,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋东北博风板",desc:"披屋东北博风板：檐口（x7.92，z3.78）→ 屋脊端（x4.65，z7.05）。"}];for(const O of ot)n.add(wt(Ln([O.ax,c,w(O.az)],[O.bx,O.by,w(O.bz)],r(16),t.dark,r(12)),O.name,"深色木博风板",O.desc));n.add(wt(Ln([i,a+r(5),w(s)],[o,a+r(5),w(s)],r(16),t.roofEdge),"阁楼 · 屋脊 · 主屋脊","金属屋脊压顶","主屋顶屋脊梁：x−0.72~18.52，z9.22，标高约 10.000。")),n.add(wt(Ln([u.ridgeX,u.ridgeY1+r(1.5),w(u.ridgeZ1)],[u.ridgeX,u.ridgeY2+r(1.5),w(u.ridgeZ2)],r(10),t.roofEdge,r(6)),"阁楼 · 屋脊 · 披屋屋脊","金属屋脊压顶 100×60mm","披屋屋脊压顶：沿屋面脊线设置，中心高出屋面15mm，截面100×60mm；与四坡水平屋脊留10mm横向净距。")),n.add(wt(Ln([f,x+r(1.5),w(m)],[f,x+r(1.5),w(g)],r(12),t.roofEdge,r(6)),"阁楼 · 屋脊 · 四坡屋脊（水平段）","金属屋脊压顶 120×60mm","四坡水平屋脊压顶：x4.77，z3.27~7.17；中心高出屋面15mm，截面120×60mm；与披屋屋脊相邻但不重叠。")),n.add(wt(Ln([f,x+r(1.5),w(g)],[f,a+r(1.5),w(s)],r(12),t.roofEdge,r(6)),"阁楼 · 屋脊 · 四坡屋脊（斜段）","金属屋脊压顶 120×60mm","四坡斜屋脊压顶：x4.77，z7.17~9.22；与水平段采用同一120×60mm截面，连续接至主屋脊。"));const K=[{ax:f,az:g,ay:x,bx:r(792),bz:Pe,by:c,name:"阁楼 · 屋脊 · 四坡东南斜脊"},{ax:f,az:g,ay:x,bx:r(162),bz:Pe,by:c,name:"阁楼 · 屋脊 · 四坡西南斜脊"},{ax:f,az:m,ay:x,bx:r(792),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡东北斜脊"},{ax:f,az:m,ay:x,bx:r(162),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡西北斜脊"}];for(const O of K)n.add(wt(Ln([O.ax,O.ay+r(8),w(O.az)],[O.bx,O.by+r(8),w(O.bz)],r(14),t.roofEdge,r(10)),O.name,"金属屋脊压顶",`四坡斜脊压顶（${O.name}）：盖住对角斜梁穿透。`));const Q=(O,it,et,dt)=>n.add(Ln([O,dt,w(et)],[it,dt,w(et)],r(2.2),t.roofEdge,r(3.5))),xt=(O,it,et,dt,Dt)=>n.add(Ln([O,it,w(Dt)],[et,dt,w(Dt)],r(2.2),t.roofEdge,r(3.5))),nt=O=>c+(x-c)*(O-Pe)/(g-Pe),at=O=>{const it=(O-Pe)/(g-Pe);return[r(162)+(f-r(162))*it,r(792)-(r(792)-f)*it]},Ct=O=>c+(x-c)*(O-r(12))/(m-r(12)),Xt=O=>{const it=(O-r(12))/(m-r(12));return[r(162)+(f-r(162))*it,r(792)-(r(792)-f)*it]},N=O=>x+(a-x)*(O-g)/(s-g),B=O=>a+(Ae+r(66.5)-a)*(O-s)/(r(1312)-s),J=O=>a+(Ae+r(66.5)-a)*(O-s)/(r(1322)-s),st=O=>Ae+r(66.5)+(r(735)-(Ae+r(66.5)))*(O-r(1322))/(r(1432)-r(1322));for(let O=1;O<27;O+=1){const it=O/27,et=s+(Pe-s)*it,dt=Yn(et)+r(3.5);if(Q(i,r(162),et,dt),Q(r(792),o,et,dt),et<g){const[Dt,Ft]=at(et);Q(Dt,Ft,et,nt(et)+r(3.5))}else if(et>g){const Dt=Yn(et)+r(3.5),Ft=N(et)+r(3.5);xt(r(162),Dt,f,Ft,et),xt(f,Ft,r(792),Dt,et)}}for(let O=1;O<9;O+=1){const it=r(12)+(m-r(12))*O/9,[et,dt]=Xt(it);Q(et,dt,it,Ct(it)+r(3.5))}for(let O=1;O<27;O+=1){const it=O/27,et=s+(Ei-s)*it,dt=Yn(et)+r(3.5);if(et<=r(1322)){const Ft=et>y?r(78):i,I=B(et)+(J(et)-B(et))*(Ft-i)/(r(522)-i);xt(Ft,I+r(3.5),r(522),J(et)+r(3.5),et)}else et<=r(1432)&&Q(r(438),r(522),et,st(et)+r(3.5));const Dt=r(522);et<h?Q(Dt,o,et,dt):(Q(Dt,d,et,dt),Q(l,o,et,dt))}}function hv(n,t){const e=r(2),i=new Map,o=g=>Yn(Math.max(Pe,Math.min(Ei,g))),s=(g,x,_,p,v=[],b=!0)=>{const y=[x,_];for(let M=x+r(20);M<_;M+=r(20))y.push(M);for(const M of[Jn,jh.ridgeZ1])M>x&&M<_&&y.push(M);y.sort((M,S)=>M-S);const A=new yn;A.moveTo(0,0),A.lineTo(_-x,0);for(let M=y.length-1;M>=0;M-=1){const S=y[M];A.lineTo(S-x,Math.max(r(4),p(S)-ge-e))}A.closePath();const T=M=>{const S=M.bottom||0,D=M.z-M.width/2,z=M.z+M.width/2,L=Math.min(p(D),p(z))-ge-e;return Math.min(M.height,L-S)},C=v.filter(M=>{const S=M.z-M.width/2,D=M.z+M.width/2,z=M.bottom||0,L=T(M),F=Number.isFinite(S)&&Number.isFinite(D)&&Number.isFinite(z)&&Number.isFinite(M.height)&&M.width>0&&M.height>0&&S>=x-1e-6&&D<=_+1e-6&&L>=r(10);return F||console.warn("[house] Skip attic opening outside wall/roof profile:",M),F});for(const M of C){const S=M.z-M.width/2-x,D=M.z+M.width/2-x,z=M.bottom||0,L=z+T(M),F=new Ws;F.moveTo(S,z),F.lineTo(S,L),F.lineTo(D,L),F.lineTo(D,z),F.closePath(),A.holes.push(F)}const R=new Y(new ei(A,{depth:r(20),bevelEnabled:!1}),t.wall);R.rotation.y=Math.PI/2,R.position.set(g-r(10),ge,w(x)),R.castShadow=!0,R.receiveShadow=!0,n.add(R),di(R,{category:"wall",name:"阁楼 · 墙 · x"+g.toFixed(2)+" · z"+x.toFixed(2)+"~"+_.toFixed(2),room:"阁楼墙体",floor:"阁楼",material:"现浇混凝土墙",desc:"阁楼斜顶墙体，x="+g.toFixed(2)+"m，z="+x.toFixed(2)+"~"+_.toFixed(2)+"m，按屋面坡度收头。"});for(const M of C){const S=T(M);let D;if(M.kind==="opening")continue;M.kind==="vent"?D=Gh(t,M.width,S):M.kind==="door"?D=Wh(t,M.width,S):M.kind==="glassdoor"?D=Xh(t,M.width,S):M.kind==="securitydoor"?D=qh(t,M.width,S):D=gl(t,{...M,height:S});const z=Math.min(.0125,r(20)/2-.1075);D.position.set(g+(b?z:-z),ge+(M.bottom||0)+S/2,w(M.z)),D.rotation.y=b?Math.PI/2:-Math.PI/2,n.add(D),$h(D,{...M,width:M.width,height:S,code:M.code},{floor:"阁楼",room:"阁楼山墙"},i)}};Hi(t,n,r(162),r(522),r(1312),ge,r(32),[],!0,t.wall,r(20));const a=(g,x,_,p)=>v=>x+(p-x)*(v-g)/(_-g),c=g=>g+Wr+e-r(1),d=r(922),l=c(Ke),h=r(1442),u=c(r(735));s(r(12),r(402),r(922),a(r(402),c(r(735)),r(922),c(Ke)),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"西山墙",code:"BY1"}],!1),s(r(162),r(922),r(1312),a(r(922),c(Ke),r(1312),c(Ae+r(66.5))),[{z:r(1057),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"轴线②山墙",code:"BY2"}],!1),s(r(1792),r(402),r(922),a(r(402),c(r(735)),r(922),c(Ke)),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙南坡",code:"BY3"}],!0),s(r(1792),d,h,a(d,l,h,u),[{z:r(1060),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙北坡",code:"BY4"}],!0),s(r(712),d,h,a(d,l,h,u)),s(r(982),d,h,a(d,l,h,u)),s(r(1312),d,h,a(d,l,h,u)),s(r(522),r(1312),r(1432),a(r(1312),c(Ae+r(66.5)),r(1432),c(r(735))));const f=o(r(922))+Wr-ge-r(16);Hi(t,n,r(12),r(162),r(922),ge,f,[],!0,t.wall,r(20)),Hi(t,n,r(162),r(522),r(922),ge,f,[{x:r(462),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20)),Hi(t,n,r(522),r(982),r(922),ge,f,[{x:r(767),width:r(90),height:r(220),bottom:0,kind:"door"}],!0,t.wall,r(20)),Hi(t,n,r(982),r(1312),r(922),ge,f,[{x:r(1147),width:r(180),height:r(120),bottom:r(75),kind:"vent",room:"F线屋脊墙",code:"BY5"}],!0,t.wall,r(20)),Hi(t,n,r(1312),r(1792),r(922),ge,f,[{x:r(1552),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20));const m=(o(r(442))+Wr-ge-r(1))*.5;Hi(t,n,r(792),r(1312),r(442),ge,m,[],!1,t.wall,r(20))}function uv(n,t){const i=(o,s,a,c)=>n.add(Bt(s-o,.45,c-a,t.plinth,(o+s)/2,-.225,w((a+c)/2)));i(1.02,1.62,0,4.02),i(-.48,.12,4.02,9.22),i(1.02,1.62,9.22,13.12),i(1.62,5.22,13.12,13.72),i(4.62,5.22,13.12,14.32),i(5.22,9.82,14.32,14.92),i(13.12,18.04,14.32,14.92),i(18.04,18.64,2.92,14.44)}function fv(){const n=new At;n.name="PDFVilla",n.position.set(-tx/2,0,-Oh/2);const t=Jx(),e=new At,i=new At,o=new At,s=new At;e.name="ExteriorFloor1",i.name="ExteriorFloor2",o.name="IntegratedRoof",s.name="AtticShell";const a=r(2);Or(e,t,Wx,0,ce-a,!0),Or(e,t,Xx,0,ce-a,!1),cv(e,t),uv(e,t),Or(i,t,qx,ce,ge-ce-a,!0),Or(i,t,$x,ce,ge-ce-a,!1),lv(i,t),dv(o,t),hv(s,t);const c=new At;c.name="Gutters";for(const u of[...o.children])u.userData.tag&&String(u.userData.tag.name).includes("天沟")&&(o.remove(u),c.add(u));o.position.y+=Wr;const d=Gx(t);n.add(e,i,s,o,c,d.floor1,d.floor2,d.attic);const{lighting:l,...h}=d;return n.userData.layers={exterior1:e,exterior2:i,atticShell:s,roof:o,gutters:c,...h},n.userData.lighting=l,n.traverse(u=>{u.isMesh&&(u.castShadow=!u.userData.tagbox&&!u.userData.noShadow&&!u.material.transparent,u.receiveShadow=!0)}),n}function pv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},a={},c=n[0].morphTargetsRelative,d=new Ve;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;d.addGroup(l,m,h),l+=m}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[f].attributes.position.count}d.setIndex(u)}for(const h in s){const u=Fd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;d.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[h]=[];for(let f=0;f<u;++f){const m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][f]);const g=Fd(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;d.morphAttributes[h].push(g)}}return d}function Fd(n){let t,e,i,o=-1,s=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),c=new On(a,e,i);let d=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=d/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);c.setComponent(f+u,g,x)}}else a.set(h.array,d);d+=h.count*e}return o!==void 0&&(c.gpuType=o),c}const Kh=["28501","28521","28504","28524","28505","28525","28506","28526","28507","28527"],mv=.285,gv=.075,co={"finish-ivory-brick":{label:"米白小砖 145×45",width:.145,height:.045,kind:"brick"},"finish-sand-rib":{label:"暖米横纹板",width:.6,height:.18,kind:"sand"},"finish-charcoal-stone":{label:"炭灰粗纹石材",width:.3,height:.9,kind:"stone"},"finish-blue-rib":{label:"蓝灰细纹板",width:.6,height:.12,kind:"blue"},"finish-ivory-splitstone":{label:"暖白粗面长条石砖",width:.3,height:.9,kind:"ivory-stone"},"finish-charcoal-splitstone":{label:"深炭灰粗面长条石砖",width:.3,height:.9,kind:"charcoal-stone"}},_v=[...Kh,...Object.keys(co)];function xv(n){const t=document.createElement("canvas");t.width=512;const e={brick:.145/.045,sand:.6/.18,stone:.3/.9,blue:.6/.12,"ivory-stone":.3/.9,"charcoal-stone":.3/.9}[n];t.height=Math.round(t.width/e);const i=t.getContext("2d");let o={brick:14501,sand:22031,stone:33017,blue:44021,"ivory-stone":55221,"charcoal-stone":66331}[n];const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);i.scale(1,t.height/256);const a={brick:"#e9e6dc",sand:"#bca17d",stone:"#343638",blue:"#687985","ivory-stone":"#e9e5dc","charcoal-stone":"#343638"}[n];if(i.fillStyle=a,i.fillRect(0,0,512,256),n==="brick"){for(let d=0;d<256;d+=256)i.fillStyle="#c9c7bf",i.fillRect(0,d,512,8),i.fillStyle="#f5f2e9",i.fillRect(5,d+5,502,246),i.fillStyle="#e6e3d9",i.fillRect(5,d+5,502,3);i.strokeStyle="rgba(130,128,119,.42)",i.lineWidth=5,i.strokeRect(2.5,2.5,507,251);for(let d=0;d<9e3;d++){const l=s()>.5?255:105;i.fillStyle=`rgba(${l},${l},${l},${.025+s()*.07})`,i.fillRect(s()*512,s()*256,1+s()*3,1+s()*2)}}else if(n==="sand"||n==="blue"){const d=n==="sand"?22:9;for(let l=0;l<256;l+=d)i.fillStyle=n==="sand"?"rgba(71,55,37,.25)":"rgba(24,37,46,.32)",i.fillRect(0,l,512,n==="sand"?3:1.5),i.fillStyle=n==="sand"?"rgba(255,238,208,.28)":"rgba(220,232,238,.22)",i.fillRect(0,l+(n==="sand"?3:1.5),512,n==="sand"?2:1.5);for(let l=0;l<11e3;l++){const h=.018+s()*.055;i.fillStyle=s()>.5?`rgba(255,255,255,${h})`:`rgba(20,25,28,${h})`,i.fillRect(s()*512,s()*256,1+s()*8,1)}}else{const d=n==="ivory-stone";for(let l=0;l<22e3;l++){const h=.018+s()*(d?.085:.14),u=s()>(d?.46:.53);i.fillStyle=u?`rgba(${d?"255,252,244":"205,205,198"},${h})`:`rgba(0,0,0,${h*(d?.65:1)})`;const f=s()*512,m=s()*256;i.beginPath(),i.ellipse(f,m,.5+s()*4.5,.5+s()*3.2,s()*Math.PI,0,Math.PI*2),i.fill()}for(let l=0;l<256;l+=85.33)i.fillStyle=d?"rgba(120,116,106,.32)":"rgba(190,190,184,.24)",i.fillRect(0,l,512,2.2),i.fillStyle=d?"rgba(255,255,255,.5)":"rgba(0,0,0,.22)",i.fillRect(0,l+2.2,512,1.3);for(let l=0;l<28;l++){i.strokeStyle=d?`rgba(145,138,126,${.018+s()*.045})`:`rgba(210,208,199,${.018+s()*.055})`,i.lineWidth=.6+s()*1.8;const h=s()*256;i.beginPath(),i.moveTo(0,h),i.bezierCurveTo(120,h-8,360,h+10,512,h+(s()-.5)*18),i.stroke()}}const c=new Bn(t);return c.colorSpace=Ie,c.wrapS=c.wrapT=Mn,c.anisotropy=16,c}const Wo=[{id:"full",factor:1,label:"整面墙",help:"点击外墙即整面铺贴所选型号；同型号同模式再点一次取消。"},{id:"half",factor:.5,label:"半高墙",help:"点击外墙自底部铺贴 1/2 墙高；同型号同模式再点一次取消。"},{id:"quarter",factor:.25,label:"¼高墙",help:"点击外墙自底部铺贴 1/4 墙高；同型号同模式再点一次取消。"},{id:"drag",factor:0,label:"局部框选",help:"在外墙按住左键拖拽框选更换区域；门窗会自动避让。"}];function vv({renderer:n,camera:t,controls:e,layers:i,setView:o,showToast:s,requestRender:a=()=>{}}){const c=n.domElement,d=new $l,l=new Rt,h=new Wl,u=new Map,f=new Map,m=new Map,g=new Map,x=[],_=document.querySelector("#cladding-toggle"),p=document.querySelector("#cladding-controls"),v=document.querySelector("#cladding-models"),b=document.querySelector("#cladding-modes"),y=document.querySelector("#cladding-help"),A=document.querySelector("#cladding-history"),T=document.querySelector("#cladding-version-count");let C=!1,R=Kh[0],M="full",S=null,D=null,z=null,L=null,F={currentId:null,versions:[]};function X(H,G,gt=!1){const Pt=h.load(`/textures/cladding/${H}_${G}.jpg`);return Pt.wrapS=Pt.wrapT=Mn,Pt.repeat.set(1/mv,1/gv),Pt.anisotropy=Math.min(16,n.capabilities.getMaxAnisotropy()),gt&&(Pt.colorSpace=Ie),Pt}function W(H){if(!u.has(H)){const G=co[H];if(G){const gt=xv(G.kind);gt.repeat.set(1/G.width,1/G.height);const Pt=gt.clone();Pt.colorSpace=Ai,u.set(H,new St({map:gt,roughness:G.kind==="stone"?.96:.88,metalness:.015,bumpMap:Pt,bumpScale:G.kind==="brick"?.012:.018,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}else u.set(H,new St({map:X(H,"color",!0),normalMap:X(H,"normal"),normalScale:new Rt(.42,.42),roughnessMap:X(H,"roughness"),roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}return u.get(H)}function V(H){if(H.userData.claddingKey)return H.userData.claddingKey;H.updateWorldMatrix(!0,!1);const G=H.getWorldPosition(new U),gt=new ni().setFromQuaternion(H.getWorldQuaternion(new Ii)),{length:Pt,height:Tt}=H.userData.facadeInfo,It=[G.x,G.y,G.z,gt.y,Pt,Tt].map(kt=>Math.round(kt*1e3)).join(":");return H.userData.claddingKey=It,It}for(const H of[i.exterior1,i.exterior2])H.traverse(G=>{G.userData.facadeInfo&&f.set(V(G),G)});function Z(H){return H.userData.tag?.name||"外墙"}function rt(H,G=!1){const{x1:gt,x2:Pt,y1:Tt,y2:It,facade:kt}=H,$=new yn;if($.moveTo(gt,Tt),$.lineTo(Pt,Tt),$.lineTo(Pt,It),$.lineTo(gt,It),$.closePath(),G)for(const Lt of kt.userData.facadeInfo.openings){const Ot=Lt.u-Lt.width/2,Gt=Lt.u+Lt.width/2,vt=Lt.bottom||0,mt=vt+Lt.height,zt=Math.max(gt,Ot),Wt=Math.min(Pt,Gt),$t=Math.max(Tt,vt),te=Math.min(It,mt);if(Wt-zt>.005&&te-$t>.005){const me=new Ws;me.moveTo(zt,$t),me.lineTo(zt,te),me.lineTo(Wt,te),me.lineTo(Wt,$t),me.closePath(),$.holes.push(me)}}return $}function ut(H,G){const{length:gt,height:Pt}=H.userData.facadeInfo,Tt=Wo.find(It=>It.id===G)?.factor??1;return{facade:H,x1:-gt/2,x2:gt/2,y1:0,y2:Pt*Tt}}function j(H,G,gt){const Pt=new Zi(rt(H,!0)),Tt=new Y(Pt,W(G));return Tt.position.z=gt,Tt.castShadow=!1,Tt.receiveShadow=!0,Tt.userData.facade=H.facade,Tt.userData.isCladding=!0,Tt.userData.model=G,Tt.name=`Cladding_${G}`,H.facade.add(Tt),Tt}function ft(H,G,gt){const{length:Pt,thickness:Tt,openings:It}=H.userData.facadeInfo,kt=.012,$=[],Lt=(mt,zt,Wt,$t,te,me,_e)=>{const Re=new wn(mt,zt),Ye=Re.attributes.position,mi=Re.attributes.uv;for(let $n=0;$n<mi.count;$n+=1)mi.setXY($n,Ye.getX($n),Ye.getY($n));Re.rotateX(me),Re.rotateY(_e),Re.translate(Wt,$t,te),$.push(Re)};Lt(Tt,G,Pt/2+kt,G/2,0,0,Math.PI/2),Lt(Tt,G,-Pt/2-kt,G/2,0,0,-Math.PI/2);let Ot=-Pt/2;const Gt=It.filter(mt=>(mt.bottom||0)<G-.001&&(mt.bottom||0)+mt.height>G+.001).sort((mt,zt)=>mt.u-zt.u);for(const mt of Gt){const zt=mt.u-mt.width/2,Wt=mt.u+mt.width/2;zt>Ot&&Lt(zt-Ot,Tt,(Ot+zt)/2,G+kt,0,-Math.PI/2,0),Ot=Wt}Ot<Pt/2&&Lt(Pt/2-Ot,Tt,(Ot+Pt/2)/2,G+kt,0,-Math.PI/2,0);for(const mt of It){const zt=mt.u-mt.width/2,Wt=mt.u+mt.width/2,$t=mt.bottom||0,te=$t+mt.height,me=Math.max(0,$t),_e=Math.min(G,te);if(_e-me<=.005)continue;const Re=(me+_e)/2;Lt(Tt,_e-me,zt+kt,Re,0,0,Math.PI/2),Lt(Tt,_e-me,Wt-kt,Re,0,0,-Math.PI/2),te<=G+.001&&Lt(mt.width,Tt,mt.u,te-kt,0,Math.PI/2,0),$t>0&&Lt(mt.width,Tt,mt.u,$t+kt,0,-Math.PI/2,0)}const vt=new Y(pv($),W(gt));for(const mt of $)mt.dispose();return vt.castShadow=!1,vt.receiveShadow=!0,vt.userData.facade=H,vt.userData.isCladding=!0,vt.name=`CladdingSides_${gt}`,H.add(vt),vt}function lt(H){return H.userData.facadeInfo.thickness/2+.012}function wt(H,G){return H.userData.facadeInfo.thickness/2+.016+G*15e-5}function ot(H){H.parent?.remove(H),H.geometry.dispose()}function K(H){const G=g.get(H);G&&(ot(G.front),ot(G.sides),g.delete(H));const gt=m.get(H),Pt=f.get(H);if(!gt||!Pt)return;const Tt=ut(Pt,gt.mode),It=j(Tt,gt.model,lt(Pt)),kt=ft(Pt,Tt.y2,gt.model);g.set(H,{front:It,sides:kt})}function Q(){for(const H of g.values())ot(H.front),ot(H.sides);g.clear(),m.clear();for(const H of x)ot(H.mesh);x.length=0}function xt(){D&&(D.parent?.remove(D),D.geometry.dispose(),D.material.dispose(),D=null)}function nt(H){if(xt(),!H)return;const G=new Zi(rt(H)),gt=new us({color:5625533,transparent:!0,opacity:.36,side:He,depthTest:!1,depthWrite:!1});D=new Y(G,gt),D.position.z=H.facade.userData.facadeInfo.thickness/2+.045,D.renderOrder=20,H.facade.add(D),a()}const at=H=>Math.round(H*1e4)/1e4;function Ct(){return{walls:Object.fromEntries([...m].map(([H,G])=>[H,{model:G.model,mode:G.mode}])),patches:x.map(({data:H})=>({facade:H.facade,model:H.model,x1:at(H.x1),x2:at(H.x2),y1:at(H.y1),y2:at(H.y2)}))}}function Xt(H){const G={full:0,half:0,quarter:0};for(const Tt of Object.values(H.walls))G[Tt.mode]+=1;const gt=[];G.full&&gt.push(`整面×${G.full}`),G.half&&gt.push(`半高×${G.half}`),G.quarter&&gt.push("¼高×"+G.quarter),H.patches.length&&gt.push(`局部×${H.patches.length}`);const Pt=[...new Set([...Object.values(H.walls).map(Tt=>Tt.model),...H.patches.map(Tt=>Tt.model)])];return Pt.length&&gt.push(Pt.join("/")),gt.join(" · ")||"空白"}function N(H){Q();for(const[G,gt]of Object.entries(H.walls||{}))!f.get(G)||!Wo.some(Tt=>Tt.id===gt.mode&&Tt.id!=="drag")||(m.set(G,{model:gt.model,mode:gt.mode}),K(G));for(const G of H.patches||[]){const gt=f.get(G.facade);if(!gt)continue;const Pt={facade:G.facade,model:G.model,x1:G.x1,x2:G.x2,y1:G.y1,y2:G.y2},Tt=j({facade:gt,...Pt},G.model,wt(gt,x.length));x.push({mesh:Tt,data:Pt})}a()}let B=Promise.resolve();function J(H,G){const gt=()=>fetch(`/api/cladding${H}`,G).then(Pt=>{if(!Pt.ok)throw new Error(`HTTP ${Pt.status}`);return Pt.json()});return B=B.catch(()=>{}).then(gt),B}function st(){if(T.textContent=String(F.versions.length),A.textContent="",!F.versions.length){const H=document.createElement("p");H.className="control-help",H.textContent="暂无历史版本，修改后自动保存。",A.appendChild(H);return}for(const H of[...F.versions].reverse()){const G=document.createElement("div");G.className=`cladding-version${H.id===F.currentId?" current":""}`;const gt=document.createElement("div");gt.className="cv-info";const Pt=document.createElement("span");Pt.className="cv-title";const Tt=new Date(H.createdAt),It=$=>String($).padStart(2,"0");Pt.textContent=`#${H.id} · ${It(Tt.getMonth()+1)}-${It(Tt.getDate())} ${It(Tt.getHours())}:${It(Tt.getMinutes())}`;const kt=document.createElement("span");if(kt.className="cv-label",kt.textContent=H.label||Xt(H.state),gt.append(Pt,kt),G.appendChild(gt),H.id===F.currentId){const $=document.createElement("span");$.className="cv-current",$.textContent="当前",G.appendChild($)}else G.title="点击切换到该版本";G.addEventListener("click",()=>it(H.id)),A.appendChild(G)}}function O(){const H=Ct();J("/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({state:H,label:Xt(H)})}).then(G=>{F=G,st()}).catch(()=>s("服务器保存失败，效果仅保留在本页"))}function it(H){const G=F.versions.find(gt=>gt.id===H);!G||H===F.currentId||(N(G.state),F.currentId=H,st(),s(`已切换到版本 #${H}`),J("/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:H})}).then(gt=>{F=gt,st()}).catch(()=>s("服务器记录切换失败，本地已应用该版本")))}J("/state").then(H=>{F=H;const G=H.versions.find(gt=>gt.id===H.currentId);G&&N(G.state),st()}).catch(()=>st());function et(H){for(let G=H;G;G=G.parent)if(!G.visible)return!1;return!0}function dt(H){const G=c.getBoundingClientRect();return l.set((H.clientX-G.left)/G.width*2-1,-((H.clientY-G.top)/G.height)*2+1),d.setFromCamera(l,t),d.intersectObjects([i.exterior1,i.exterior2],!0).find(Pt=>Pt.object.userData.facade&&et(Pt.object))}function Dt(H){if(!S||!H||H.object.userData.facade!==S.facade)return;const G=S.facade.worldToLocal(H.point.clone()),{length:gt,height:Pt}=S.facade.userData.facadeInfo,Tt=qn.clamp(G.x,-gt/2,gt/2),It=qn.clamp(G.y,0,Pt);S.x1=Math.min(S.startX,Tt),S.x2=Math.max(S.startX,Tt),S.y1=Math.min(S.startY,It),S.y2=Math.max(S.startY,It),nt(S)}function Ft(H){const G=V(H),gt=m.get(G),Pt=Wo.find(Tt=>Tt.id===M)?.label||"";gt&&gt.model===R&&gt.mode===M?(m.delete(G),K(G),s(`已取消 ${Z(H)} 的装修`)):(m.set(G,{model:R,mode:M}),K(G),s(`${Z(H)} · ${Pt} · ${R}`)),xt(),z=null,O(),a()}function I(H){const{facade:G,x1:gt,x2:Pt,y1:Tt,y2:It}=H;if(Pt-gt<.035||It-Tt<.035)return;const kt={facade:V(G),model:R,x1:gt,x2:Pt,y1:Tt,y2:It},$=j(H,R,wt(G,x.length));x.push({mesh:$,data:kt}),s(`已应用 ${co[R]?.label||R} 外墙饰面`),O(),a()}function E(H){if(!C||H.button!==0)return;if(M!=="drag"){L={x:H.clientX,y:H.clientY,moved:!1};return}const G=dt(H);if(!G)return;const gt=G.object.userData.facade,Pt=gt.worldToLocal(G.point.clone()),{length:Tt,height:It}=gt.userData.facadeInfo,kt=qn.clamp(Pt.x,-Tt/2,Tt/2),$=qn.clamp(Pt.y,0,It);S={facade:gt,startX:kt,startY:$,x1:kt,x2:kt,y1:$,y2:$,pointerId:H.pointerId},e.enabled=!1,c.setPointerCapture(H.pointerId),nt(S),H.preventDefault(),H.stopImmediatePropagation()}function q(H){if(!C)return;if(M==="drag"){if(!S)return;Dt(dt(H)),H.preventDefault(),H.stopImmediatePropagation();return}if(L){Math.hypot(H.clientX-L.x,H.clientY-L.y)>6&&(L.moved=!0,xt());return}const G=dt(H),gt=G?V(G.object.userData.facade):null;gt!==z&&(z=gt,nt(G?ut(G.object.userData.facade,M):null))}function ct(H,G){S&&(G&&(Dt(dt(H)),I(S)),xt(),c.hasPointerCapture(S.pointerId)&&c.releasePointerCapture(S.pointerId),S=null,e.enabled=!0,H.preventDefault(),H.stopImmediatePropagation())}function bt(H){if(C){if(M==="drag"){ct(H,!0);return}if(L&&!L.moved&&H.button===0){const G=dt(H);G&&Ft(G.object.userData.facade)}L=null}}function _t(H){if(M==="drag"){ct(H,!1);return}L=null,xt()}function Vt(){Q(),O(),a(),s("已清除全部外墙装修")}function Nt(H){M=H,S&&ct({preventDefault(){},stopImmediatePropagation(){}},!1),L=null,z=null,xt(),b.querySelectorAll(".cladding-mode").forEach(G=>{G.classList.toggle("active",G.dataset.mode===H)}),y.textContent=Wo.find(G=>G.id===H)?.help||"",a()}function qt(H){C=typeof H=="boolean"?H:!C,C&&o("hero"),xt(),S=null,L=null,z=null,e.enabled=!0,p.hidden=!C,document.querySelector("#environment-controls").hidden=C,document.querySelector("#display-controls").hidden=C,_.classList.toggle("active",C),_.querySelector("span").textContent=C?"完成外墙装修":"外墙装修",c.style.cursor=C?M==="drag"?"crosshair":"pointer":"grab",C&&s(y.textContent)}for(const H of Wo){const G=document.createElement("button");G.className=`cladding-mode${H.id===M?" active":""}`,G.dataset.mode=H.id,G.textContent=H.label,G.addEventListener("click",()=>{Nt(H.id),c.style.cursor=C?H.id==="drag"?"crosshair":"pointer":"grab"}),b.appendChild(G)}y.textContent=Wo[0].help;for(const H of _v){const G=document.createElement("button");G.className=`cladding-model${H===R?" active":""}`,G.dataset.model=H,co[H]?G.innerHTML=`<span class="cladding-swatch swatch-${co[H].kind}" aria-hidden="true"></span><span>${co[H].label}</span>`:G.innerHTML=`<img src="/textures/cladding/${H}_color.jpg" alt="丹霞石 ${H}"><span>${H}</span>`,G.addEventListener("click",()=>{R=H,v.querySelectorAll(".cladding-model").forEach(Pt=>Pt.classList.toggle("active",Pt.dataset.model===H));const gt=co[H]?.label||H;s(`已选择 ${gt}，${M==="drag"?"请在外墙框选区域":"点击外墙应用"}`)}),v.appendChild(G)}return _.addEventListener("click",()=>qt()),document.querySelector("#clear-cladding").addEventListener("click",Vt),c.addEventListener("pointerdown",E,{capture:!0}),c.addEventListener("pointermove",q,{capture:!0}),c.addEventListener("pointerup",bt,{capture:!0}),c.addEventListener("pointercancel",_t,{capture:!0}),c.addEventListener("pointerleave",()=>{z=null,xt()}),window.addEventListener("keydown",H=>{H.key==="Escape"&&C&&qt(!1)}),{toggle:qt,clearPatches:Vt,isActive:()=>C}}class ha extends Y{constructor(){const t=ha.SkyShader,e=new Li({name:t.name,uniforms:dh.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:pn,depthWrite:!1});super(new Je(1,1,1),e),this.isSky=!0}}ha.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},up:{value:new U(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Mv=n=>Math.min(1,Math.max(0,n)),fc=(n,t,e)=>{const i=Mv((e-n)/(t-n));return i*i*(3-2*i)};function yv(n){const t=(n%24+24)%24,e=Math.floor(t),i=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function wv(){const t=new Float32Array(2700);let e=20261116;const i=()=>(e=e*16807%2147483647,(e-1)/2147483646);for(let c=0;c<900;c+=1){const d=i()*Math.PI*2,l=Math.acos(i()*.96),h=118+i()*10;t[c*3]=Math.sin(l)*Math.cos(d)*h,t[c*3+1]=Math.cos(l)*h+2,t[c*3+2]=Math.sin(l)*Math.sin(d)*h}const o=new Ve;o.setAttribute("position",new On(t,3));const s=new mh({color:14674431,size:.42,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),a=new op(o,s);return a.visible=!1,a.frustumCulled=!1,a}function Sv({scene:n,renderer:t,sun:e,hemisphere:i,fill:o,lighting:s,onUpdate:a}){const c={hours:10.5,auto:!1,secondsPerDay:120,dayFactor:1,elevation:1,lampLevel:0,sunScale:1},d=new U(0,1.6,0),l=new U,h=new ha;h.scale.setScalar(180),h.material.uniforms.sunPosition.value.set(0,1,0),n.add(h);const u=new Yt(660260),f=wv();n.add(f);const m=new ql(9417446,0);m.position.set(-18,26,-12),n.add(m);const g=new ul(t),x=new fh;let _=null,p=-100;const v=new Yt,b=new Yt,y=new Yt(14479103),A=new Yt(16761492),T=new Yt(2570588),C=new Yt(6778971),R=new Yt(1449256),M=new Yt(16755553),S=new Yt(16774111),D=new Yt(13228242),z=new Yt(14199171),L=new Yt(1252398),F=new Yt(12901608),X=new Yt(10466520);function W(){x.add(h);const Z=g.fromScene(x,.02,1,400);n.add(h),_&&_.dispose(),_=Z,n.environment=Z.texture,p=c.hours}function V(Z){const rt=(c.hours-6)/24*Math.PI*2,ut=Math.sin(rt),j=Math.cos(rt);l.set(j*.9,ut,.45).normalize(),c.elevation=ut;const ft=fc(-.06,.22,ut);c.dayFactor=ft;const lt=1-fc(.04,.52,Math.max(ut,0));c.warm=lt;const wt=1-ft;e.position.copy(l).multiplyScalar(46).add(d),e.target.position.copy(d),e.target.updateMatrixWorld(),e.intensity=ft*3.2*c.sunScale,e.color.copy(v.copy(M).lerp(S,fc(.02,.55,ut))),m.intensity=wt*.5,m.position.copy(l).multiplyScalar(-38),m.position.y=Math.max(18,-l.y*38);const ot=h.material.uniforms;ot.sunPosition.value.copy(l),ot.turbidity.value=4.5,ot.rayleigh.value=1.5+lt*1.2,ot.mieCoefficient.value=.004+lt*.035,ot.mieDirectionalG.value=.8+lt*.16,h.visible=ft>.015,n.background=h.visible?null:u,f.visible=wt>.05,f.material.opacity=wt*.85,ft>.02&&Math.abs(c.hours-p)>.25&&W(),n.environmentIntensity=.1+ft*.7,i.color.copy(v.copy(T).lerp(y,ft).lerp(A,lt*ft*.55)),i.groundColor.copy(b.copy(R).lerp(C,ft)),i.intensity=.22+ft*.78,o.intensity=.12+ft*.4,o.color.copy(v.copy(F).lerp(X,wt)),n.fog&&n.fog.color.copy(v.copy(L).lerp(D,ft).lerp(z,lt*ft*.65)),t.toneMappingExposure=.82+ft*.22;const K=ut<.14?1:0;if(c.lampLevel+=(K-c.lampLevel)*(1-Math.exp(-Z*1.6)),s){s.material.emissiveIntensity=.12+c.lampLevel*2.6;for(const Q of s.lamps)Q.intensity=c.lampLevel*Q.userData.maxIntensity}a&&a(c)}return{state:c,update(Z){c.auto&&(c.hours=(c.hours+Z*24/c.secondsPerDay)%24),V(Z)},setTime(Z){c.hours=(Z%24+24)%24,V(0)},setAuto(Z){c.auto=Z},setSpeed(Z){c.secondsPerDay=Z}}}const bv=document.querySelector("#scene"),Sn=new fh;Sn.fog=new Fl(13360608,90,225);const mn=new An(32,window.innerWidth/window.innerHeight,.25,160);mn.position.set(23,10.5,27);const De=new L_({antialias:!0,preserveDrawingBuffer:!1});De.setSize(window.innerWidth,window.innerHeight);const Jh=(navigator.maxTouchPoints||0)>0||window.innerWidth<760,Yh=Jh||(navigator.hardwareConcurrency||8)<=4||navigator.deviceMemory&&navigator.deviceMemory<=4,Ev=Jh?1.25:Yh?1.5:2,Qh=()=>Math.min(window.devicePixelRatio||1,Ev);De.setPixelRatio(Qh());De.shadowMap.enabled=!0;De.shadowMap.autoUpdate=!0;De.shadowMap.type=El;De.toneMapping=Pi;De.outputColorSpace=Ie;bv.appendChild(De.domElement);j_(De);const ve=new N_(mn,De.domElement);ve.target.set(0,3.4,.8);ve.enableDamping=!0;ve.dampingFactor=.065;ve.minDistance=11;ve.maxDistance=48;ve.minPolarAngle=.2;ve.maxPolarAngle=Math.PI/2-.025;let _l=!0;function cn(){_l=!0}ve.addEventListener("change",cn);for(const n of["pointerdown","pointermove","wheel","touchstart","touchmove"])De.domElement.addEventListener(n,cn,{passive:!0});window.addEventListener("keydown",cn);Ah.onLoad=cn;const na=document.querySelector(".ui-layer");if(na)for(const n of["input","change","click"])na.addEventListener(n,cn);ve.autoRotateSpeed=.65;ve.update();const xl=new Vp(14479103,7828581,.95);Sn.add(xl);const bn=new ql(16773859,3.2);bn.position.set(-11,17,16);bn.castShadow=!0;const Od=Yh?1024:2048;bn.shadow.mapSize.set(Od,Od);bn.shadow.camera.left=-18;bn.shadow.camera.right=18;bn.shadow.camera.top=18;bn.shadow.camera.bottom=-18;bn.shadow.camera.near=1;bn.shadow.camera.far=110;bn.shadow.bias=-18e-5;bn.shadow.normalBias=.018;bn.shadow.radius=3;bn.shadow.camera.updateProjectionMatrix();Sn.add(bn);const e0=new ql(13359327,.32);e0.position.set(14,9,-12);Sn.add(e0);const tu=new $p(16774370,.25);Sn.add(tu);const Tv=Nn("grass_path_2",{repeat:[32,32],color:8690534,normalScale:.68,roughness:1}),ua=new Y(new wn(150,150),Tv);ua.rotation.x=-Math.PI/2;ua.position.y=-.46;ua.receiveShadow=!0;Sn.add(ua);const Av=Nn("concrete_floor_03",{repeat:[4,4],color:13157304,normalScale:.22,roughness:.92}),n0=new Y(new Je(30,.09,7.78),Av);n0.position.set(0,-.45,1.33);n0.receiveShadow=!0;Sn.add(n0);const ln=fv();Sn.add(ln);const Cv=new Set(ln.userData.lighting.lamps);ln.traverse(n=>{(n.isPointLight||n.isSpotLight)&&!Cv.has(n)&&!n.userData.alwaysOn&&(n.userData.maxIntensity=n.intensity,ln.userData.lighting.lamps.push(n))});const vl=[],eu=[],i0=[];ln.traverse(n=>{n.userData.update&&vl.push(n.userData.update),n.userData.openingMotion&&eu.push(n.userData.openingMotion),n.userData.interactiveFan&&n.userData.rotor&&i0.push(n)});const o0=rx(),pc=new $l,mc=new Rt;let Rv=null;const _o=document.querySelector("#furniture-panel"),Pv=document.querySelector("#fp-name"),Dv=document.querySelector("#fp-id"),Iv=document.querySelector("#fp-room"),Lv=document.querySelector("#fp-floor"),Uv=document.querySelector("#fp-dims"),Nv=document.querySelector("#fp-material"),Fv=document.querySelector("#fp-desc"),Qo=document.querySelector("#detail-view-toggle");Qo?.addEventListener("click",()=>{const n=Qo.getAttribute("aria-checked")!=="true";Qo.setAttribute("aria-checked",String(n)),n||cs(),fa()});Qo?.setAttribute("aria-checked","true");function zd(n){let t=n;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function nu(n){!_o||Qo?.getAttribute("aria-checked")!=="true"||(Pv.textContent=n.name,Dv.textContent=n.id,Iv.textContent=n.room||"—",Lv.textContent=n.floor||"—",Uv.textContent=`${(n.size.w*1e3).toFixed(0)} × ${(n.size.d*1e3).toFixed(0)} × ${(n.size.h*1e3).toFixed(0)} mm`,Nv.textContent=n.material||"—",Fv.textContent=n.desc||"—",_o.classList.add("open"),_o.setAttribute("aria-hidden","false"))}function cs(){_o&&(_o.classList.remove("open"),_o.setAttribute("aria-hidden","true"))}function Ov(n){let t=n;for(;t;){if(t.userData&&t.userData.tag)return t;t=t.parent}return null}function zv(n){let t=n;for(;t&&t!==ln;){if(t.userData?.openLeafMotion)return t.userData.openLeafMotion;if(t.userData?.openingMotion)return t.userData.openingMotion;t=t.parent}return null}const ls=document.querySelector("#component-tree-panel"),s0=document.querySelector("#component-tree-toggle"),Bv=document.querySelector("#component-tree-close"),zr=document.querySelector("#component-tree-list"),iu=document.querySelector("#component-tree-filter"),kv=document.querySelector("#component-tree-count"),ou=[{id:"furniture",label:"家具与设备"},{id:"opening",label:"门窗"},{id:"wall",label:"墙体"}],ia=o0.filter(n=>n.userData?.tag&&ou.some(t=>t.id===n.userData.tag.category)).map(n=>({piece:n,tag:n.userData.tag})).sort((n,t)=>{const e={一层:1,二层:2,阁楼:3,室外:4};return(e[n.tag.floor]||9)-(e[t.tag.floor]||9)||n.tag.name.localeCompare(t.tag.name,"zh-CN")}),su="/api/cladding/scene-state";let ru=!1,Bd=Promise.resolve();function au(n){const t=[n.category,n.floor,n.room,n.name].join("|");let e=2166136261;for(let i=0;i<t.length;i+=1)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return"c"+(e>>>0).toString(16).padStart(8,"0")}function Hv(){const n={};for(const{piece:i,tag:o}of ia){if(!o?.id)continue;const s={name:o.name,category:o.category,visible:i.visible},a=i.userData?.openingMotion;a?.getState&&(s.open=a.getState()),n[au(o)]=s}const t=document.querySelector("#text-ui-toggle"),e=document.querySelector("#detail-view-toggle");return{components:n,settings:{textUiVisible:t?.getAttribute("aria-checked")==="true",detailViewEnabled:e?.getAttribute("aria-checked")!=="false"}}}function fa(){if(!ru)return;const n=Hv();Bd=Bd.catch(()=>{}).then(()=>fetch(su+"/save",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",cache:"no-store",body:JSON.stringify(n)})).then(async t=>{if(!t.ok)throw new Error("HTTP "+t.status);if(!(await t.json())?.ok)throw new Error("服务端未确认保存")}).catch(t=>console.error("[scene-state] 保存交互状态失败：",t))}async function Vv(){try{const n=await fetch(su+"/state",{cache:"no-store"});if(!n.ok)throw new Error("HTTP "+n.status);const t=await n.json(),e=t?.components||{},i=t?.settings||{};typeof i.textUiVisible=="boolean"&&(document.querySelector("#text-ui-toggle")?.setAttribute("aria-checked",String(i.textUiVisible)),na?.classList.toggle("text-ui-hidden",!i.textUiVisible)),typeof i.detailViewEnabled=="boolean"&&(Qo?.setAttribute("aria-checked",String(i.detailViewEnabled)),i.detailViewEnabled||cs());for(const{piece:o,tag:s}of ia){const a=e[au(s)];a&&(typeof a.visible=="boolean"&&(o.visible=a.visible),Array.isArray(a.open)&&o.userData?.openingMotion?.restoreState&&o.userData.openingMotion.restoreState(a.open))}}catch(n){console.error("[scene-state] 读取交互状态失败：",n)}finally{ru=!0,pa(),cn()}}Vv();const gc=new Map,Gv=n=>n?'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7" stroke="currentColor" stroke-width="1.6"/></svg>':'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A9.6 9.6 0 0 1 12 6c6.2 0 9.5 6 9.5 6a15.8 15.8 0 0 1-3.1 3.6M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.3 6 9.5 6c1.3 0 2.4-.3 3.4-.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';function cu(n){let t=n;for(;t&&t!==ln;){if(t.userData?.tag&&!t.visible)return!1;t=t.parent}return!0}function kd(n,t,e,i){const o=cu(e);n.innerHTML=Gv(o),n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",(o?"隐藏 ":"显示 ")+i.name),n.title=o?"隐藏该组件":"显示该组件",t.classList.toggle("is-hidden",!o)}function pa(){if(!zr)return;const n=(iu?.value||"").trim().toLocaleLowerCase();zr.replaceChildren(),gc.clear(),kv.textContent=ia.length+" 项";let t=0;for(const e of ou){const i=ia.filter(({tag:l})=>l.category!==e.id?!1:n?[l.name,l.floor,l.room,l.material,l.desc].filter(Boolean).join(" ").toLocaleLowerCase().includes(n):!0);if(n&&i.length===0)continue;const o=document.createElement("section");o.className="component-tree-group expanded";const s=document.createElement("button");s.type="button",s.className="component-tree-group-toggle",s.innerHTML='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m5 3 5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';const a=document.createElement("span");a.textContent=e.label;const c=document.createElement("span");c.className="component-tree-group-count",c.textContent=i.length+" 项",s.append(a,c);const d=document.createElement("div");d.className="component-tree-items",s.addEventListener("click",()=>o.classList.toggle("expanded")),o.append(s,d);for(const l of i){const{piece:h,tag:u}=l;t+=1;const f=document.createElement("div");f.className="component-tree-item";const m=document.createElement("button");m.type="button",m.className="component-tree-eye",kd(m,f,h,u),m.addEventListener("click",x=>{if(x.stopPropagation(),!cu(h)){let p=h.parent;for(;p&&p!==ln;)p.userData?.tag&&(p.visible=!0),p=p.parent;h.visible=!0}else h.visible=!1;De.shadowMap.needsUpdate=!0;for(const p of gc.values())kd(p.eye,p.row,p.piece,p.tag);fa(),h.visible,cn()});const g=document.createElement("button");g.type="button",g.className="component-tree-name",g.textContent=u.name,g.title=[u.floor,u.room].filter(Boolean).join(" · "),g.addEventListener("click",()=>{ls.classList.remove("open"),ls.setAttribute("aria-hidden","true"),s0.setAttribute("aria-expanded","false"),nu(u)}),f.append(m,g),d.append(f),gc.set(h,{eye:m,row:f,piece:h,tag:u})}zr.append(o)}if(t===0){const e=document.createElement("div");e.className="component-tree-empty",e.textContent="没有匹配的组件",zr.append(e)}}function r0(n){ls.classList.toggle("open",n),ls.setAttribute("aria-hidden",String(!n)),s0.setAttribute("aria-expanded",String(n)),n&&pa()}pa();s0?.addEventListener("click",()=>{r0(!ls.classList.contains("open"))});Bv?.addEventListener("click",()=>r0(!1));iu?.addEventListener("input",pa);window.addEventListener("keydown",n=>{n.key==="Escape"&&ls?.classList.contains("open")&&r0(!1)});let lu=0,du=0,Ml=!1;De.domElement.addEventListener("pointerdown",n=>{lu=n.clientX,du=n.clientY,Ml=!0});De.domElement.addEventListener("pointerup",n=>{if(!Ml||(Ml=!1,Math.hypot(n.clientX-lu,n.clientY-du)>6)||kn||hs?.isActive())return;mc.x=n.clientX/window.innerWidth*2-1,mc.y=-(n.clientY/window.innerHeight)*2+1,pc.setFromCamera(mc,mn);for(const c of i0)if(zd(c)&&pc.intersectObject(c,!0).length){c.userData.toggleSpin?.(),cn();return}const e=o0.filter(zd),i=pc.intersectObjects(e,!0);if(!i.length){cs();return}const o=i[0],s=Ov(o.object);if(!s){cs();return}const a=zv(o.object);a?.toggle&&(a.toggle(),fa(),cn()),nu(s.userData.tag)});document.querySelector("#fp-close")?.addEventListener("click",cs);window.addEventListener("keydown",n=>{n.key==="Escape"&&_o?.classList.contains("open")&&cs()});const Zs=document.querySelector("#roam-toggle"),hu=document.querySelector("#roam-hint"),uu=document.querySelector("#roam-pad"),Un=new Set,Xi=new $l,Hd=new U,As=new U;let kn=!1,Wi=0,js=.16,Ti=null,Ds=null,Fs=null,Ri=null,qr=null,qi=null,Os=!1,yl=[],oa=[];const ts=new Map,Zo=2,ye=new At;ye.name="RoamingButterfly";const ma=new St({color:2695977,roughness:.62}),Wv=new St({color:7031092,roughness:.78}),fu=new St({color:15050811,roughness:.48}),Xv=new St({color:15764264,roughness:.56,side:He,transparent:!0,opacity:.96,depthWrite:!1}),qv=new St({color:16761947,roughness:.58,side:He,transparent:!0,opacity:.94,depthWrite:!1}),$v=new St({color:2695466,roughness:.66,side:He}),Zv=new St({color:16771261,roughness:.5,side:He}),ga=new Y(new de(.075,20,16),ma);ga.position.y=.43;ga.scale.set(.78,1.55,.8);ga.castShadow=!0;ye.add(ga);const a0=new Y(new Bl(.047,.28,5,12),Wv);a0.position.set(0,.22,-.012);a0.castShadow=!0;ye.add(a0);for(let n=0;n<4;n+=1){const t=new Y(new xe(.047-n*.003,.005,6,16),fu);t.rotation.x=Math.PI/2,t.position.set(0,.13+n*.065,-.012),t.scale.set(.82,1,1),ye.add(t)}const c0=new Y(new de(.073,20,16),ma);c0.position.set(0,.57,.018);c0.castShadow=!0;ye.add(c0);for(const n of[-1,1]){const t=new Y(new de(.018,12,10),new St({color:526604,roughness:.24}));t.position.set(n*.047,.585,.071),ye.add(t);const e=new Cn([new U(n*.025,.62,.02),new U(n*.055,.73,.035),new U(n*.105,.79,.045)]);ye.add(new Y(new vn(e,10,.006,5,!1),ma));const i=new Y(new de(.012,10,8),fu);i.position.set(n*.105,.79,.045),ye.add(i)}const pu=[];function Vd(n,t,e,i){const o=new yn;o.moveTo(t[0][0],t[0][1]);for(let c=1;c+2<t.length;c+=3)o.bezierCurveTo(t[c][0],t[c][1],t[c+1][0],t[c+1][1],t[c+2][0],t[c+2][1]);o.closePath();const s=new Y(new Zi(o,18),e);s.position.z=i,s.castShadow=!0,n.add(s);const a=new ph(new sp(s.geometry,12),new zl({color:3154218,transparent:!0,opacity:.92}));a.position.z=i+.002,n.add(a)}const jv=[[.018,.015],[.14,.28],[.36,.48],[.53,.39],[.64,.29],[.59,.08],[.43,-.055],[.25,-.105],[.09,-.075],[.018,.015]],Kv=[[.012,-.015],[.16,-.1],[.36,-.2],[.39,-.36],[.36,-.49],[.23,-.51],[.12,-.4],[.045,-.25],[.012,-.015],[.012,-.015]];for(const n of[-1,1]){const t=new At;t.position.set(n*.035,.48,0),t.scale.x=n,ye.add(t),Vd(t,jv,Xv,.018),Vd(t,Kv,qv,-.012);const e=[[[.025,.025],[.18,.16],[.43,.36]],[[.025,.025],[.22,.08],[.57,.22]],[[.025,.025],[.19,-.015],[.48,-.035]],[[.025,.015],[.15,-.13],[.34,-.32]],[[.025,.015],[.11,-.22],[.22,-.46]]];for(const i of e){const o=new Cn(i.map(([s,a])=>new U(s,a,.025)));t.add(new Y(new vn(o,12,.0045,5,!1),$v))}for(const[i,o,s]of[[.43,.28,.026],[.51,.17,.018],[.29,-.36,.022],[.22,-.43,.014]]){const a=new Y(new go(s,14),Zv);a.position.set(i,o,.029),t.add(a)}pu.push({hinge:t,side:n})}for(const n of[-1,1])for(let t=0;t<3;t+=1){const e=n*(.035+t*.008),i=.39-t*.065,o=new Cn([new U(e,i,0),new U(e+n*.075,i-.045,.025),new U(e+n*.11,i-.13,.04)]);ye.add(new Y(new vn(o,7,.005,5,!1),ma))}ye.visible=!1;Sn.add(ye);function Jv(n){let t=n;for(;t&&t!==ln;){if(!t.visible)return!1;t=t.parent}return!0}function Yv(n,t){const e=t?18:7.5,i=Math.sin(n*e);for(const{hinge:o,side:s}of pu)o.rotation.z=s*(.08+i*(t?.62:.3)),o.rotation.x=Math.cos(n*e)*(t?.12:.055);ye.rotation.z=t?Math.sin(n*4.5)*.035:Math.sin(n*2.2)*.012,ye.position.y=.12+Math.sin(n*(t?9:3.8))*(t?.075:.025)}const ds={x:0,y:0},Gd=document.querySelector("#roam-pad-base"),sa=document.querySelector("#roam-pad-knob");let Qs=null,jo=null;function mu(n,t){if(!jo)return;const e=n-jo.x,i=t-jo.y,o=jo.radius,s=Math.hypot(e,i),a=s>o?o/s:1,c=e*a,d=i*a;ds.x=qn.clamp(c/o,-1,1),ds.y=qn.clamp(d/o,-1,1),sa&&(sa.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${d}px))`)}function _a(){Qs=null,jo=null,ds.x=0,ds.y=0,sa&&(sa.style.transform="translate(-50%, -50%)")}Gd?.addEventListener("pointerdown",n=>{if(!kn)return;n.preventDefault(),n.stopPropagation();const t=Gd.getBoundingClientRect();Qs=n.pointerId,jo={x:t.left+t.width/2,y:t.top+t.height/2,radius:t.width*.34},mu(n.clientX,n.clientY)});window.addEventListener("pointermove",n=>{Qs===n.pointerId&&(n.preventDefault(),mu(n.clientX,n.clientY))});window.addEventListener("pointerup",n=>{Qs===n.pointerId&&_a()});window.addEventListener("pointercancel",n=>{Qs===n.pointerId&&_a()});function Qv(){yl=[],oa=[],ts.clear(),ln.updateMatrixWorld(!0);const n=new Ui,t=(e,i)=>{let o=ts.get(e);o||(o=[],ts.set(e,o)),o.push(i)};ln.traverse(e=>{if(!e.isMesh||!Jv(e)||e.userData.tagbox||e.material?.transparent&&e.material.opacity===0||(yl.push(e),e.userData?.facade&&oa.push(e),n.setFromObject(e),n.isEmpty()))return;const i=Math.floor(n.min.x/Zo),o=Math.floor(n.max.x/Zo),s=Math.floor(n.min.z/Zo),a=Math.floor(n.max.z/Zo);if((o-i+1)*(a-s+1)>12){t("global",e);return}for(let c=i;c<=o;c+=1)for(let d=s;d<=a;d+=1)t(c+":"+d,e)})}function tM(n,t){const e=Math.floor(n/Zo),i=Math.floor(t/Zo),o=new Set(ts.get("global")||[]);for(let s=-1;s<=1;s+=1)for(let a=-1;a<=1;a+=1){const c=ts.get(e+s+":"+(i+a));if(c)for(const d of c)o.add(d)}return[...o]}function Wd(n,t){if(n.lengthSq()<1e-8)return!1;Hd.copy(n).normalize(),Xi.set(new U(ye.position.x,.88,ye.position.z),Hd),Xi.near=0,Xi.far=t+.24;const e=tM(ye.position.x,ye.position.z);return!Xi.intersectObjects(e,!1).some(o=>o.distance>.035&&o.distance<t+.24)}function eM(n,t){if(!kn)return!1;const e=new U(-Math.sin(Wi),0,-Math.cos(Wi)),i=new U(Math.cos(Wi),0,-Math.sin(Wi)),o=new U;(Un.has("w")||Un.has("arrowup"))&&o.add(e),(Un.has("s")||Un.has("arrowdown"))&&o.sub(e),(Un.has("d")||Un.has("arrowright"))&&o.add(i),(Un.has("a")||Un.has("arrowleft"))&&o.sub(i),o.addScaledVector(e,-ds.y),o.addScaledVector(i,ds.x);const s=o.lengthSq()>.025;if(s){o.normalize();const m=Math.min(2.65*n,.105),g=new U(o.x,0,0),x=new U(0,0,o.z);Math.abs(g.x)>1e-4&&Wd(g,m)&&(ye.position.x+=g.x*m),Math.abs(x.z)>1e-4&&Wd(x,m)&&(ye.position.z+=x.z*m),ye.position.x=qn.clamp(ye.position.x,-10.2,10.2),ye.position.z=qn.clamp(ye.position.z,-7.8,8.1);let p=Math.atan2(o.x,o.z)-ye.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),ye.rotation.y+=p*(1-Math.exp(-n*11))}if(Ri&&qi){const m=Math.hypot(ye.position.x-qi.x,ye.position.z-qi.z),g=Ri.getState?.()||[];m<1.55&&g.some(x=>!x)?(Ri.setOpen?.(!0),Os=!0):m>2.65&&Os&&(Ri.setOpen?.(!1),Os=!1)}Yv(t,s);const a=window.innerWidth<680?3:3.55,c=Math.cos(js)*a;As.set(ye.position.x,ye.position.y+.52,ye.position.z);const l=new U(Math.sin(Wi)*c,1.12+Math.sin(js)*a,Math.cos(Wi)*c).clone().normalize();let h=a;Xi.set(As,l),Xi.near=.12,Xi.far=a;const u=Xi.intersectObjects(oa,!1).find(m=>m.object.visible);u&&(h=Math.max(.72,u.distance-.22));const f=As.clone().addScaledVector(l,h);return mn.position.lerp(f,1-Math.exp(-n*9)),ve.target.copy(As),mn.lookAt(As),cn(),!0}function nM(){if(kn)return;hs?.isActive()&&hs.toggle(!1),ii=null,ve.autoRotate=!1,tr(!1),Ds={position:mn.position.clone(),target:ve.target.clone(),enabled:ve.enabled},Fs=new Map,ln.traverse(t=>Fs.set(t,t.visible)),nn.exterior1.visible=!0,nn.floor1.visible=!0,nn.exterior2.visible=!1,nn.floor2.visible=!1,nn.atticShell.visible=!1,nn.attic.visible=!1,nn.roof.visible=!1,nn.gutters.visible=!1,De.shadowMap.needsUpdate=!0;const n=o0.find(t=>t.userData?.tag?.name?.includes("FDM1833"));Ri=n?.userData?.openingMotion||null,qr=Ri?.getState?.()||null,ln.updateMatrixWorld(!0),qi=n?n.getWorldPosition(new U):null,Os=!1,qi?ye.position.set(qi.x,.12,qi.z+1.8):ye.position.set(.15,.12,3.72),ye.rotation.y=Math.PI,ye.visible=!0,Wi=0,js=.12,Un.clear(),_a(),Qv(),ve.enabled=!1,kn=!0,De.domElement.style.touchAction="none",document.body.classList.add("roaming-active"),Zs?.classList.add("active"),Zs?.setAttribute("aria-pressed","true"),hu.hidden=!1,uu.hidden=window.innerWidth>=760,document.querySelectorAll(".view-button").forEach(t=>{t.disabled=!0}),cn()}function l0(){if(kn){if(kn=!1,Un.clear(),_a(),ye.visible=!1,Fs)for(const[n,t]of Fs)n.visible=t;Ri?.restoreState&&qr&&Ri.restoreState(qr),De.shadowMap.needsUpdate=!0,yl=[],oa=[],ts.clear(),qi=null,Os=!1,Ds?(mn.position.copy(Ds.position),ve.target.copy(Ds.target),ve.enabled=Ds.enabled,ve.update()):ve.enabled=!0,De.domElement.style.touchAction="",document.body.classList.remove("roaming-active"),Zs?.classList.remove("active"),Zs?.setAttribute("aria-pressed","false"),hu.hidden=!0,uu.hidden=!0,document.querySelectorAll(".view-button").forEach(n=>{n.disabled=!1}),Fs=null,Ri=null,qr=null,cn()}}Zs?.addEventListener("click",()=>kn?l0():nM());window.addEventListener("keydown",n=>{if(!kn||n.target instanceof HTMLInputElement)return;const t=n.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)&&(n.preventDefault(),Un.add(t)),t==="escape"&&l0()});window.addEventListener("keyup",n=>Un.delete(n.key.toLowerCase()));window.addEventListener("blur",()=>Un.clear());De.domElement.addEventListener("pointerdown",n=>{!kn||n.button!==0||n.pointerType==="touch"&&n.clientX<window.innerWidth*.43||(Ti={x:n.clientX,y:n.clientY,pointerId:n.pointerId})});window.addEventListener("pointermove",n=>{if(!kn||!Ti||n.pointerId!==Ti.pointerId)return;const t=n.clientX-Ti.x,e=n.clientY-Ti.y;Ti.x=n.clientX,Ti.y=n.clientY,Wi-=t*.0042,js=qn.clamp(js+e*.003,-.08,.62),cn()});window.addEventListener("pointerup",()=>{Ti=null});window.addEventListener("pointercancel",()=>{Ti=null});document.querySelector("#roam-exit")?.addEventListener("click",l0);let Xd=0;const ti=Sv({scene:Sn,renderer:De,sun:bn,hemisphere:xl,fill:e0,lighting:ln.userData.lighting,onUpdate:n=>{Math.abs(n.lampLevel-Xd)>.002&&(Xd=n.lampLevel,cn()),tu.intensity=(hi==="interior"?.45:.28)+n.lampLevel*.25;const t=hi==="interior"?.55:1;Sn.environmentIntensity=(.12+n.dayFactor*.78)*t,xl.intensity=(.18+n.dayFactor*.72)*(hi==="interior"?.72:1),document.querySelector("#time-value").value=yv(n.hours);const e=document.querySelector("#daytime");document.activeElement!==e&&(e.value=n.hours.toFixed(2))}});window.__debug={scene:Sn,camera:mn,controls:ve,renderer:De,house:ln,daynight:ti};const ps=new jp(42,42,6585718,9544862);ps.position.y=-.395;ps.material.transparent=!0;ps.material.opacity=.25;ps.visible=!1;Sn.add(ps);const iM={hero:{position:[23,10.5,27],target:[0,3.4,.8]},floor1:{position:[8,27,11],target:[0,.2,0]},floor2:{position:[8,30,11],target:[0,3.75,0]},attic:{position:[10,22,12],target:[0,7.2,0]},interior1:{position:[-.3,1.65,.4],target:[6.2,1.35,.3]},interior2:{position:[1.5,5.4,.8],target:[6.2,5.15,2.2]},roof:{position:[0,33,.01],target:[0,0,0]},plan1:{position:[0,46,2.4],target:[0,0,0]},plan2:{position:[0,46,2.4],target:[0,3.75,0]}},nn=ln.userData.layers;let ii=null,hi="hero",gu=1,hs;function tr(n){ve.autoRotate=n,document.querySelector("#rotate-toggle").setAttribute("aria-checked",String(n))}const oM={hero:{src:"/drawings/page-7.png",caption:"立面图"},floor1:{src:"/drawings/page-2.png",caption:"一层平面图"},floor2:{src:"/drawings/page-3.jpg",caption:"二层平面图"},attic:{src:"/drawings/page-4.jpg",caption:"阁楼平面图"},interior:{src:"/drawings/page-9.png",caption:"1-1 剖面图"},roof:{src:"/drawings/page-6.jpg",caption:"屋顶平面图"}},_u=document.querySelector("#drawing-image"),xu=document.querySelector("#drawing-caption");function sM(n){const t=oM[n];t&&(_u.src=t.src,xu.textContent=t.caption)}const xa=document.querySelector("#drawing-modal"),vu=document.querySelector("#drawing-modal-image"),rM=document.querySelector("#drawing-modal-caption");function aM(){vu.src=_u.src,rM.textContent=xu.textContent,xa.hidden=!1}function Mu(){xa.hidden=!0,vu.removeAttribute("src")}document.querySelector(".drawing-viewport").addEventListener("click",aM);xa.addEventListener("click",n=>{n.target.closest("[data-close-drawing]")&&Mu()});window.addEventListener("keydown",n=>{n.key==="Escape"&&!xa.hidden&&Mu()});function cM(n){const t=n==="hero"||n==="roof"||n==="interior";nn.exterior1.visible=t||n==="floor1"||n==="plan1",nn.floor1.visible=t||n==="floor1"||n==="plan1",nn.exterior2.visible=t||n==="floor2"||n==="plan2",nn.floor2.visible=t||n==="floor2"||n==="plan2",nn.floor2.traverse(e=>{e.userData.showOnlyInFloor2&&(e.visible=n==="floor2")}),nn.atticShell.visible=t||n==="attic",nn.attic.visible=t||n==="attic",nn.attic.traverse(e=>{e.userData.hideWhenRoofVisible&&(e.visible=!t)}),nn.roof.visible=t,nn.gutters.visible=t||n==="attic",De.shadowMap.needsUpdate=!0,document.querySelector("#interior-controls").hidden=n!=="interior",ve.minDistance=n==="interior"?.7:8,ve.maxDistance=n==="interior"?11:65,ve.minPolarAngle=n==="interior"?.2:.001,ve.maxPolarAngle=n==="interior"?Math.PI*.72:Math.PI/2-.025}function ji(n,t=!1){hs?.isActive()&&n!=="hero"&&hs.toggle(!1),hi=n;const e=n==="interior"?`interior${gu}`:n,i=iM[e];if(!i)return;tr(!1),cM(n),sM(n),cn(),document.querySelectorAll(".view-button").forEach(a=>{a.classList.toggle("active",a.dataset.view===n)});const o=new U(...i.position),s=new U(...i.target);if(window.innerWidth<680&&n!=="interior"&&n!=="roof"&&o.sub(s).multiplyScalar(1.2).add(s),t){mn.position.copy(o),ve.target.copy(s),ve.update();return}ii={start:performance.now(),duration:950,fromPosition:mn.position.clone(),fromTarget:ve.target.clone(),destination:o,target:s},ve.enabled=!1}function lM(n){gu=n,document.querySelectorAll("[data-interior-floor]").forEach(t=>{t.classList.toggle("active",Number(t.dataset.interiorFloor)===n)}),hi==="interior"&&ji("interior")}document.querySelectorAll("[data-interior-floor]").forEach(n=>{n.addEventListener("click",()=>lM(Number(n.dataset.interiorFloor)))});document.querySelectorAll(".view-button").forEach(n=>{n.addEventListener("click",()=>ji(n.dataset.view))});document.querySelector("#reset-view").addEventListener("click",()=>ji(hi));ve.addEventListener("start",()=>{ve.autoRotate&&tr(!1)});document.querySelector("#rotate-toggle").addEventListener("click",n=>{tr(n.currentTarget.getAttribute("aria-checked")!=="true")});document.querySelector("#wire-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),ln.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.material.wireframe=t)})});document.querySelector("#grid-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),ps.visible=t});function er(n){const t=(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))*100;n.style.background=`linear-gradient(to right, #607d75 ${t}%, #d5dad7 ${t}%)`}const wl=document.querySelector("#sunlight");function yu(){const n=Number(wl.value);ti.state.sunScale=n/2.7,document.querySelector("#sun-value").value=`${Math.round(n/2.7*100)}%`,er(wl)}wl.addEventListener("input",yu);yu();const $r=document.querySelector("#daytime"),mo=document.querySelector("#dayspeed"),Sl=document.querySelector("#daynight-toggle");function va(n){ti.setAuto(n),Sl.setAttribute("aria-checked",String(n))}va(!1);$r.addEventListener("input",()=>{va(!1),ti.setTime(Number($r.value)),er($r)});mo.addEventListener("input",()=>{ti.setSpeed(Number(mo.value)),document.querySelector("#speed-value").value=`${mo.value}s / 天`,er(mo)});Sl.addEventListener("click",()=>{va(Sl.getAttribute("aria-checked")!=="true")});er($r);er(mo);document.querySelector("#panel-toggle").addEventListener("click",()=>{document.querySelector("#control-panel").classList.toggle("collapsed")});const _c=document.querySelector("#text-ui-toggle");_c.addEventListener("click",()=>{const n=_c.getAttribute("aria-checked")!=="true";_c.setAttribute("aria-checked",String(n)),na.classList.toggle("text-ui-hidden",!n),fa()});window.innerWidth<680&&(document.querySelector("#control-panel").classList.add("collapsed"),ji("hero",!0));let qd;function d0(n){const t=document.querySelector("#toast");t.textContent=n,t.classList.add("show"),clearTimeout(qd),qd=setTimeout(()=>t.classList.remove("show"),2200)}hs=vv({renderer:De,camera:mn,controls:ve,layers:nn,setView:ji,showToast:d0,requestRender:cn});document.querySelector("#capture-button").addEventListener("click",()=>{De.render(Sn,mn);const n=document.createElement("a");n.download=`modern-villa-${new Date().toISOString().slice(0,10)}.png`,n.href=De.domElement.toDataURL("image/png"),n.click(),d0("场景图片已保存")});document.querySelector("#fullscreen-button").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{d0("当前浏览器不支持全屏模式")}});window.addEventListener("keydown",n=>{if(n.target instanceof HTMLInputElement)return;const t={1:"hero",2:"floor1",3:"floor2",4:"attic",5:"interior",6:"roof"};t[n.key]&&ji(t[n.key]),n.key.toLowerCase()==="r"&&ji(hi),n.key.toLowerCase()==="a"&&tr(!ve.autoRotate),n.key.toLowerCase()==="g"&&document.querySelector("#grid-toggle").click()});window.addEventListener("resize",()=>{mn.aspect=window.innerWidth/window.innerHeight,mn.updateProjectionMatrix(),De.setSize(window.innerWidth,window.innerHeight),De.setPixelRatio(Qh()),cn()});function dM(n){return n<.5?4*n**3:1-(-2*n+2)**3/2}let xc=0,vc=0;const hM=1e3/60;let Mc=-1;function wu(n){requestAnimationFrame(wu);const t=Math.min(xc?(n-xc)/1e3:0,.05);xc=n;let e=!1;if(ii){e=!0;const d=Math.min((n-ii.start)/ii.duration,1),l=dM(d);mn.position.lerpVectors(ii.fromPosition,ii.destination,l),ve.target.lerpVectors(ii.fromTarget,ii.target,l),d===1&&(ii=null,ve.enabled=!0)}kn?eM(t,n/1e3):ve.update(),ti.update(t);let i=!1,o=!1;for(const d of i0)d.userData.spinEnabled&&d.userData.rotor&&(d.userData.rotor.rotation.y+=t*(d.userData.spinSpeed||2.4),o=!0);for(const d of eu)d.update(t)&&(i=!0);const s=vl.length>0&&(hi==="hero"||hi==="floor1"||hi==="interior");if(s)for(const d of vl)d(n/1e3);i&&(De.shadowMap.needsUpdate=!0);const a=kn||o||ti.state.auto||ve.autoRotate||e||s||i,c=n-vc>=hM-.5;if((a||_l)&&(!vc||c)){_l=!1,vc=n;const d=ti.state.auto?.025:0,l=ti.state.hours;l!==Mc&&Math.abs(l-Mc)>=d&&(Mc=l,De.shadowMap.needsUpdate=!0),De.render(Sn,mn)}}const yo=new URLSearchParams(window.location.search);yo.has("clean")&&(document.querySelector(".ui-layer").hidden=!0);ji(yo.get("view")||"hero",!0);yo.has("time")&&ti.setTime(Number(yo.get("time")));yo.has("speed")&&(mo.value=yo.get("speed"),mo.dispatchEvent(new Event("input")));yo.get("auto")==="0"&&va(!1);ti.update(0);setTimeout(()=>document.querySelector("#loading-screen").classList.add("loaded"),350);requestAnimationFrame(wu);
