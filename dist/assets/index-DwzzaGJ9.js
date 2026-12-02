(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();const Rl="180",Jo={ROTATE:0,DOLLY:1,PAN:2},Xo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uu=0,M0=1,Nu=2,Pl=1,Fu=2,Si=3,ui=0,pn=1,Ke=2,$i=0,ci=1,wc=2,y0=3,w0=4,Ou=5,lo=100,zu=101,Bu=102,ku=103,Hu=104,Vu=200,Gu=201,Wu=202,Xu=203,Sc=204,bc=205,qu=206,$u=207,Zu=208,ju=209,Ju=210,Ku=211,Yu=212,Qu=213,tf=214,Ec=0,Tc=1,Ac=2,es=3,Cc=4,Rc=5,Pc=6,Dc=7,eh=0,ef=1,nf=2,Pi=0,of=1,sf=2,rf=3,af=4,cf=5,lf=6,df=7,nh=300,ns=301,is=302,Ic=303,Lc=304,ra=306,vn=1e3,uo=1001,Uc=1002,Nn=1003,hf=1004,or=1005,si=1006,Sa=1007,fo=1008,fi=1009,ih=1010,oh=1011,ks=1012,Dl=1013,_o=1014,ri=1015,Ys=1016,Il=1017,Ll=1018,Hs=1020,sh=35902,rh=35899,ah=1021,ch=1022,Yn=1023,Vs=1026,Gs=1027,Ul=1028,Nl=1029,lh=1030,Fl=1031,Ol=1033,Br=33776,kr=33777,Hr=33778,Vr=33779,Nc=35840,Fc=35841,Oc=35842,zc=35843,Bc=36196,kc=37492,Hc=37496,Vc=37808,Gc=37809,Wc=37810,Xc=37811,qc=37812,$c=37813,Zc=37814,jc=37815,Jc=37816,Kc=37817,Yc=37818,Qc=37819,tl=37820,el=37821,nl=36492,il=36494,ol=36495,sl=36283,rl=36284,al=36285,cl=36286,uf=3200,ff=3201,dh=0,pf=1,Ai="",Le="srgb",os="srgb-linear",Zr="linear",Oe="srgb",Ao=7680,S0=519,mf=512,gf=513,_f=514,hh=515,xf=516,vf=517,Mf=518,yf=519,b0=35044,E0="300 es",ai=2e3,jr=2001;class yo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const o=i[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const o=i.slice(0);for(let s=0,a=o.length;s<a;s++)o[s].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let T0=1234567;const Ls=Math.PI/180,ss=180/Math.PI;function wo(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function zl(n,t){return(n%t+t)%t}function wf(n,t,e,i,o){return i+(n-t)*(o-i)/(e-t)}function Sf(n,t,e){return n!==t?(e-n)/(t-n):0}function Us(n,t,e){return(1-e)*n+e*t}function bf(n,t,e,i){return Us(n,t,1-Math.exp(-e*i))}function Ef(n,t=1){return t-Math.abs(zl(n,t*2)-t)}function Tf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Af(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rf(n,t){return n+Math.random()*(t-n)}function Pf(n){return n*(.5-Math.random())}function Df(n){n!==void 0&&(T0=n);let t=T0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function If(n){return n*Ls}function Lf(n){return n*ss}function Uf(n){return(n&n-1)===0&&n!==0}function Nf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ff(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Of(n,t,e,i,o){const s=Math.cos,a=Math.sin,c=s(e/2),l=a(e/2),d=s((t+i)/2),h=a((t+i)/2),u=s((t-i)/2),p=a((t-i)/2),m=s((i-t)/2),_=a((i-t)/2);switch(o){case"XYX":n.set(c*h,l*u,l*p,c*d);break;case"YZY":n.set(l*p,c*h,l*u,c*d);break;case"ZXZ":n.set(l*u,l*p,c*h,c*d);break;case"XZX":n.set(c*h,l*_,l*m,c*d);break;case"YXY":n.set(l*m,c*h,l*_,c*d);break;case"ZYZ":n.set(l*_,l*m,c*h,c*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Wo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:Ls,RAD2DEG:ss,generateUUID:wo,clamp:ue,euclideanModulo:zl,mapLinear:wf,inverseLerp:Sf,lerp:Us,damp:bf,pingpong:Ef,smoothstep:Tf,smootherstep:Af,randInt:Cf,randFloat:Rf,randFloatSpread:Pf,seededRandom:Df,degToRad:If,radToDeg:Lf,isPowerOfTwo:Uf,ceilPowerOfTwo:Nf,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:Of,normalize:_n,denormalize:Wo};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6],this.y=o[1]*e+o[4]*i+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),o=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*o+t.x,this.y=s*o+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ii{constructor(t=0,e=0,i=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=o}static slerpFlat(t,e,i,o,s,a,c){let l=i[o+0],d=i[o+1],h=i[o+2],u=i[o+3];const p=s[a+0],m=s[a+1],_=s[a+2],x=s[a+3];if(c===0){t[e+0]=l,t[e+1]=d,t[e+2]=h,t[e+3]=u;return}if(c===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(u!==x||l!==p||d!==m||h!==_){let g=1-c;const f=l*p+d*m+h*_+u*x,v=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const A=Math.sqrt(b),T=Math.atan2(A,f*v);g=Math.sin(g*T)/A,c=Math.sin(c*T)/A}const M=c*v;if(l=l*g+p*M,d=d*g+m*M,h=h*g+_*M,u=u*g+x*M,g===1-c){const A=1/Math.sqrt(l*l+d*d+h*h+u*u);l*=A,d*=A,h*=A,u*=A}}t[e]=l,t[e+1]=d,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,o,s,a){const c=i[o],l=i[o+1],d=i[o+2],h=i[o+3],u=s[a],p=s[a+1],m=s[a+2],_=s[a+3];return t[e]=c*_+h*u+l*m-d*p,t[e+1]=l*_+h*p+d*u-c*m,t[e+2]=d*_+h*m+c*p-l*u,t[e+3]=h*_-c*u-l*p-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,o){return this._x=t,this._y=e,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,o=t._y,s=t._z,a=t._order,c=Math.cos,l=Math.sin,d=c(i/2),h=c(o/2),u=c(s/2),p=l(i/2),m=l(o/2),_=l(s/2);switch(a){case"XYZ":this._x=p*h*u+d*m*_,this._y=d*m*u-p*h*_,this._z=d*h*_+p*m*u,this._w=d*h*u-p*m*_;break;case"YXZ":this._x=p*h*u+d*m*_,this._y=d*m*u-p*h*_,this._z=d*h*_-p*m*u,this._w=d*h*u+p*m*_;break;case"ZXY":this._x=p*h*u-d*m*_,this._y=d*m*u+p*h*_,this._z=d*h*_+p*m*u,this._w=d*h*u-p*m*_;break;case"ZYX":this._x=p*h*u-d*m*_,this._y=d*m*u+p*h*_,this._z=d*h*_-p*m*u,this._w=d*h*u+p*m*_;break;case"YZX":this._x=p*h*u+d*m*_,this._y=d*m*u+p*h*_,this._z=d*h*_-p*m*u,this._w=d*h*u-p*m*_;break;case"XZY":this._x=p*h*u-d*m*_,this._y=d*m*u-p*h*_,this._z=d*h*_+p*m*u,this._w=d*h*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,o=Math.sin(i);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],o=e[4],s=e[8],a=e[1],c=e[5],l=e[9],d=e[2],h=e[6],u=e[10],p=i+c+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-d)*m,this._z=(a-o)*m}else if(i>c&&i>u){const m=2*Math.sqrt(1+i-c-u);this._w=(h-l)/m,this._x=.25*m,this._y=(o+a)/m,this._z=(s+d)/m}else if(c>u){const m=2*Math.sqrt(1+c-i-u);this._w=(s-d)/m,this._x=(o+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-c);this._w=(a-o)/m,this._x=(s+d)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const o=Math.min(1,e/i);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,o=t._y,s=t._z,a=t._w,c=e._x,l=e._y,d=e._z,h=e._w;return this._x=i*h+a*c+o*d-s*l,this._y=o*h+a*l+s*c-i*d,this._z=s*h+a*d+i*l-o*c,this._w=a*h-i*c-o*l-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,o=this._y,s=this._z,a=this._w;let c=a*t._w+i*t._x+o*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=o,this._z=s,this;const l=1-c*c;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*o+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const d=Math.sqrt(l),h=Math.atan2(d,c),u=Math.sin((1-e)*h)/d,p=Math.sin(e*h)/d;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=o*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*o,this.y=s[1]*e+s[4]*i+s[7]*o,this.z=s[2]*e+s[5]*i+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*o+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*o+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*o+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,o=this.z,s=t.x,a=t.y,c=t.z,l=t.w,d=2*(a*o-c*i),h=2*(c*e-s*o),u=2*(s*i-a*e);return this.x=e+l*d+a*u-c*h,this.y=i+l*h+c*d-s*u,this.z=o+l*u+s*h-a*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*o,this.y=s[1]*e+s[5]*i+s[9]*o,this.z=s[2]*e+s[6]*i+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,o=t.y,s=t.z,a=e.x,c=e.y,l=e.z;return this.x=o*l-s*c,this.y=s*a-i*l,this.z=i*c-o*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,o=this.z-t.z;return e*e+i*i+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const o=Math.sin(e)*t;return this.x=o*Math.sin(i),this.y=Math.cos(e)*t,this.z=o*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new U,A0=new Ii;class fe{constructor(t,e,i,o,s,a,c,l,d){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,a,c,l,d)}set(t,e,i,o,s,a,c,l,d){const h=this.elements;return h[0]=t,h[1]=o,h[2]=c,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,a=i[0],c=i[3],l=i[6],d=i[1],h=i[4],u=i[7],p=i[2],m=i[5],_=i[8],x=o[0],g=o[3],f=o[6],v=o[1],b=o[4],M=o[7],A=o[2],T=o[5],C=o[8];return s[0]=a*x+c*v+l*A,s[3]=a*g+c*b+l*T,s[6]=a*f+c*M+l*C,s[1]=d*x+h*v+u*A,s[4]=d*g+h*b+u*T,s[7]=d*f+h*M+u*C,s[2]=p*x+m*v+_*A,s[5]=p*g+m*b+_*T,s[8]=p*f+m*M+_*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],l=t[6],d=t[7],h=t[8];return e*a*h-e*c*d-i*s*h+i*c*l+o*s*d-o*a*l}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],l=t[6],d=t[7],h=t[8],u=h*a-c*d,p=c*l-h*s,m=d*s-a*l,_=e*u+i*p+o*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=u*x,t[1]=(o*d-h*i)*x,t[2]=(c*i-o*a)*x,t[3]=p*x,t[4]=(h*e-o*l)*x,t[5]=(o*s-c*e)*x,t[6]=m*x,t[7]=(i*l-d*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,o,s,a,c){const l=Math.cos(s),d=Math.sin(s);return this.set(i*l,i*d,-i*(l*a+d*c)+a+t,-o*d,o*l,-o*(-d*a+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<9;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new fe;function uh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){const n=Ws("canvas");return n.style.display="block",n}const C0={};function Xs(n){n in C0||(C0[n]=!0,console.warn(n))}function Bf(n,t,e){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const R0=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),P0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kf(){const n={enabled:!0,workingColorSpace:os,spaces:{},convert:function(o,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Oe&&(o.r=Di(o.r),o.g=Di(o.g),o.b=Di(o.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(o.r=Ko(o.r),o.g=Ko(o.g),o.b=Ko(o.b))),o},workingToColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},colorSpaceToWorking:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ai?Zr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,a){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,s){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(o,s)},toWorkingColorSpace:function(o,s){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(o,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[os]:{primaries:t,whitePoint:i,transfer:Zr,toXYZ:R0,fromXYZ:P0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:R0,fromXYZ:P0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}const Ce=kf();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Co;class Hf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Co===void 0&&(Co=Ws("canvas")),Co.width=t.width,Co.height=t.height;const o=Co.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),i=Co}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const o=i.getImageData(0,0,t.width,t.height),s=o.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return i.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vf=0;class Bl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=wo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let a=0,c=o.length;a<c;a++)o[a].isDataTexture?s.push(Ta(o[a].image)):s.push(Ta(o[a]))}else s=Ta(o);i.url=s}return e||(t.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gf=0;const Aa=new U;class an extends yo{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,i=uo,o=uo,s=si,a=fo,c=Yn,l=fi,d=an.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=wo(),this.name="",this.source=new Bl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}o&&i&&o.isVector2&&i.isVector2||o&&i&&o.isVector3&&i.isVector3||o&&i&&o.isMatrix3&&i.isMatrix3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case uo:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case uo:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=nh;an.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,i=0,o=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,o){return this.x=t,this.y=e,this.z=i,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,o=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*o+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*o+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*o+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*o+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,o,s;const l=t.elements,d=l[0],h=l[4],u=l[8],p=l[1],m=l[5],_=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(d+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(d+1)/2,M=(m+1)/2,A=(f+1)/2,T=(h+p)/4,C=(u+x)/4,R=(_+g)/4;return b>M&&b>A?b<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(b),o=T/i,s=C/i):M>A?M<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(M),i=T/o,s=R/o):A<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(A),i=C/s,o=R/s),this.set(i,o,s,e),this}let v=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(u-x)/v,this.z=(p-h)/v,this.w=Math.acos((d+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wf extends yo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const o={width:t,height:e,depth:i.depth},s=new an(o);this.textures=[];const a=i.count;for(let c=0;c<a;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=i,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Bl(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xo extends Wf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class fh extends an{constructor(t=null,e=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xf extends an{constructor(t=null,e=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:o},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(s,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const o=t.children;for(let s=0,a=o.length;s<a;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),rr.subVectors(this.max,vs),Ro.subVectors(t.a,vs),Po.subVectors(t.b,vs),Do.subVectors(t.c,vs),Ni.subVectors(Po,Ro),Fi.subVectors(Do,Po),eo.subVectors(Ro,Do);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-eo.z,eo.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,eo.z,0,-eo.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-eo.y,eo.x,0];return!Ca(e,Ro,Po,Do,rr)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,Ro,Po,Do,rr))?!1:(ar.crossVectors(Ni,Fi),e=[ar.x,ar.y,ar.z],Ca(e,Ro,Po,Do,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,sr=new Ui,Ro=new U,Po=new U,Do=new U,Ni=new U,Fi=new U,eo=new U,vs=new U,rr=new U,ar=new U,no=new U;function Ca(n,t,e,i,o){for(let s=0,a=n.length-3;s<=a;s+=3){no.fromArray(n,s);const c=o.x*Math.abs(no.x)+o.y*Math.abs(no.y)+o.z*Math.abs(no.z),l=t.dot(no),d=e.dot(no),h=i.dot(no);if(Math.max(-Math.max(l,d,h),Math.min(l,d,h))>c)return!1}return!0}const qf=new Ui,Ms=new U,Ra=new U;class So{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):qf.setFromPoints(t).getCenter(i);let o=0;for(let s=0,a=t.length;s<a;s++)o=Math.max(o,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),o=(i-this.radius)*.5;this.center.addScaledVector(Ms,o/i),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Ra)),this.expandByPoint(Ms.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _i=new U,Pa=new U,cr=new U,Oi=new U,Da=new U,lr=new U,Ia=new U;class Qs{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,o){Pa.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Pa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(cr),c=Oi.dot(this.direction),l=-Oi.dot(cr),d=Oi.lengthSq(),h=Math.abs(1-a*a);let u,p,m,_;if(h>0)if(u=a*l-c,p=a*c-l,_=s*h,u>=0)if(p>=-_)if(p<=_){const x=1/h;u*=x,p*=x,m=u*(u+a*p+2*c)+p*(a*u+p+2*l)+d}else p=s,u=Math.max(0,-(a*p+c)),m=-u*u+p*(p+2*l)+d;else p=-s,u=Math.max(0,-(a*p+c)),m=-u*u+p*(p+2*l)+d;else p<=-_?(u=Math.max(0,-(-a*s+c)),p=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+p*(p+2*l)+d):p<=_?(u=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+d):(u=Math.max(0,-(a*s+c)),p=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+p*(p+2*l)+d);else p=a>0?-s:s,u=Math.max(0,-(a*p+c)),m=-u*u+p*(p+2*l)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(Pa).addScaledVector(cr,p),m}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const i=_i.dot(this.direction),o=_i.dot(_i)-i*i,s=t.radius*t.radius;if(o>s)return null;const a=Math.sqrt(s-o),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,o,s,a,c,l;const d=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return d>=0?(i=(t.min.x-p.x)*d,o=(t.max.x-p.x)*d):(i=(t.max.x-p.x)*d,o=(t.min.x-p.x)*d),h>=0?(s=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||s>o||((s>i||isNaN(i))&&(i=s),(a<o||isNaN(o))&&(o=a),u>=0?(c=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(c=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||c>o)||((c>i||i!==i)&&(i=c),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,o,s){Da.subVectors(e,t),lr.subVectors(i,t),Ia.crossVectors(Da,lr);let a=this.direction.dot(Ia),c;if(a>0){if(o)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Oi.subVectors(this.origin,t);const l=c*this.direction.dot(lr.crossVectors(Oi,lr));if(l<0)return null;const d=c*this.direction.dot(Da.cross(Oi));if(d<0||l+d>a)return null;const h=-c*Oi.dot(Ia);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ne{constructor(t,e,i,o,s,a,c,l,d,h,u,p,m,_,x,g){Ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,o,s,a,c,l,d,h,u,p,m,_,x,g)}set(t,e,i,o,s,a,c,l,d,h,u,p,m,_,x,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=o,f[1]=s,f[5]=a,f[9]=c,f[13]=l,f[2]=d,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=_,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,o=1/Io.setFromMatrixColumn(t,0).length(),s=1/Io.setFromMatrixColumn(t,1).length(),a=1/Io.setFromMatrixColumn(t,2).length();return e[0]=i[0]*o,e[1]=i[1]*o,e[2]=i[2]*o,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,o=t.y,s=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(o),d=Math.sin(o),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const p=a*h,m=a*u,_=c*h,x=c*u;e[0]=l*h,e[4]=-l*u,e[8]=d,e[1]=m+_*d,e[5]=p-x*d,e[9]=-c*l,e[2]=x-p*d,e[6]=_+m*d,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,m=l*u,_=d*h,x=d*u;e[0]=p+x*c,e[4]=_*c-m,e[8]=a*d,e[1]=a*u,e[5]=a*h,e[9]=-c,e[2]=m*c-_,e[6]=x+p*c,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,m=l*u,_=d*h,x=d*u;e[0]=p-x*c,e[4]=-a*u,e[8]=_+m*c,e[1]=m+_*c,e[5]=a*h,e[9]=x-p*c,e[2]=-a*d,e[6]=c,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,m=a*u,_=c*h,x=c*u;e[0]=l*h,e[4]=_*d-m,e[8]=p*d+x,e[1]=l*u,e[5]=x*d+p,e[9]=m*d-_,e[2]=-d,e[6]=c*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*d,_=c*l,x=c*d;e[0]=l*h,e[4]=x-p*u,e[8]=_*u+m,e[1]=u,e[5]=a*h,e[9]=-c*h,e[2]=-d*h,e[6]=m*u+_,e[10]=p-x*u}else if(t.order==="XZY"){const p=a*l,m=a*d,_=c*l,x=c*d;e[0]=l*h,e[4]=-u,e[8]=d*h,e[1]=p*u+x,e[5]=a*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=c*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($f,t,Zf)}lookAt(t,e,i){const o=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),zi.crossVectors(i,Pn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),zi.crossVectors(i,Pn)),zi.normalize(),dr.crossVectors(Pn,zi),o[0]=zi.x,o[4]=dr.x,o[8]=Pn.x,o[1]=zi.y,o[5]=dr.y,o[9]=Pn.y,o[2]=zi.z,o[6]=dr.z,o[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,o=e.elements,s=this.elements,a=i[0],c=i[4],l=i[8],d=i[12],h=i[1],u=i[5],p=i[9],m=i[13],_=i[2],x=i[6],g=i[10],f=i[14],v=i[3],b=i[7],M=i[11],A=i[15],T=o[0],C=o[4],R=o[8],y=o[12],S=o[1],D=o[5],z=o[9],L=o[13],F=o[2],X=o[6],W=o[10],V=o[14],j=o[3],rt=o[7],ut=o[11],J=o[15];return s[0]=a*T+c*S+l*F+d*j,s[4]=a*C+c*D+l*X+d*rt,s[8]=a*R+c*z+l*W+d*ut,s[12]=a*y+c*L+l*V+d*J,s[1]=h*T+u*S+p*F+m*j,s[5]=h*C+u*D+p*X+m*rt,s[9]=h*R+u*z+p*W+m*ut,s[13]=h*y+u*L+p*V+m*J,s[2]=_*T+x*S+g*F+f*j,s[6]=_*C+x*D+g*X+f*rt,s[10]=_*R+x*z+g*W+f*ut,s[14]=_*y+x*L+g*V+f*J,s[3]=v*T+b*S+M*F+A*j,s[7]=v*C+b*D+M*X+A*rt,s[11]=v*R+b*z+M*W+A*ut,s[15]=v*y+b*L+M*V+A*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],o=t[8],s=t[12],a=t[1],c=t[5],l=t[9],d=t[13],h=t[2],u=t[6],p=t[10],m=t[14],_=t[3],x=t[7],g=t[11],f=t[15];return _*(+s*l*u-o*d*u-s*c*p+i*d*p+o*c*m-i*l*m)+x*(+e*l*m-e*d*p+s*a*p-o*a*m+o*d*h-s*l*h)+g*(+e*d*u-e*c*m-s*a*u+i*a*m+s*c*h-i*d*h)+f*(-o*c*h-e*l*u+e*c*p+o*a*u-i*a*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],o=t[2],s=t[3],a=t[4],c=t[5],l=t[6],d=t[7],h=t[8],u=t[9],p=t[10],m=t[11],_=t[12],x=t[13],g=t[14],f=t[15],v=u*g*d-x*p*d+x*l*m-c*g*m-u*l*f+c*p*f,b=_*p*d-h*g*d-_*l*m+a*g*m+h*l*f-a*p*f,M=h*x*d-_*u*d+_*c*m-a*x*m-h*c*f+a*u*f,A=_*u*l-h*x*l-_*c*p+a*x*p+h*c*g-a*u*g,T=e*v+i*b+o*M+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=v*C,t[1]=(x*p*s-u*g*s-x*o*m+i*g*m+u*o*f-i*p*f)*C,t[2]=(c*g*s-x*l*s+x*o*d-i*g*d-c*o*f+i*l*f)*C,t[3]=(u*l*s-c*p*s-u*o*d+i*p*d+c*o*m-i*l*m)*C,t[4]=b*C,t[5]=(h*g*s-_*p*s+_*o*m-e*g*m-h*o*f+e*p*f)*C,t[6]=(_*l*s-a*g*s-_*o*d+e*g*d+a*o*f-e*l*f)*C,t[7]=(a*p*s-h*l*s+h*o*d-e*p*d-a*o*m+e*l*m)*C,t[8]=M*C,t[9]=(_*u*s-h*x*s-_*i*m+e*x*m+h*i*f-e*u*f)*C,t[10]=(a*x*s-_*c*s+_*i*d-e*x*d-a*i*f+e*c*f)*C,t[11]=(h*c*s-a*u*s-h*i*d+e*u*d+a*i*m-e*c*m)*C,t[12]=A*C,t[13]=(h*x*o-_*u*o+_*i*p-e*x*p-h*i*g+e*u*g)*C,t[14]=(_*c*o-a*x*o-_*i*l+e*x*l+a*i*g-e*c*g)*C,t[15]=(a*u*o-h*c*o+h*i*l-e*u*l-a*i*p+e*c*p)*C,this}scale(t){const e=this.elements,i=t.x,o=t.y,s=t.z;return e[0]*=i,e[4]*=o,e[8]*=s,e[1]*=i,e[5]*=o,e[9]*=s,e[2]*=i,e[6]*=o,e[10]*=s,e[3]*=i,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,o))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),o=Math.sin(e),s=1-i,a=t.x,c=t.y,l=t.z,d=s*a,h=s*c;return this.set(d*a+i,d*c-o*l,d*l+o*c,0,d*c+o*l,h*c+i,h*l-o*a,0,d*l-o*c,h*l+o*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,o,s,a){return this.set(1,i,s,0,t,1,a,0,e,o,1,0,0,0,0,1),this}compose(t,e,i){const o=this.elements,s=e._x,a=e._y,c=e._z,l=e._w,d=s+s,h=a+a,u=c+c,p=s*d,m=s*h,_=s*u,x=a*h,g=a*u,f=c*u,v=l*d,b=l*h,M=l*u,A=i.x,T=i.y,C=i.z;return o[0]=(1-(x+f))*A,o[1]=(m+M)*A,o[2]=(_-b)*A,o[3]=0,o[4]=(m-M)*T,o[5]=(1-(p+f))*T,o[6]=(g+v)*T,o[7]=0,o[8]=(_+b)*C,o[9]=(g-v)*C,o[10]=(1-(p+x))*C,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,i){const o=this.elements;let s=Io.set(o[0],o[1],o[2]).length();const a=Io.set(o[4],o[5],o[6]).length(),c=Io.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],$n.copy(this);const d=1/s,h=1/a,u=1/c;return $n.elements[0]*=d,$n.elements[1]*=d,$n.elements[2]*=d,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),i.x=s,i.y=a,i.z=c,this}makePerspective(t,e,i,o,s,a,c=ai,l=!1){const d=this.elements,h=2*s/(e-t),u=2*s/(i-o),p=(e+t)/(e-t),m=(i+o)/(i-o);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(c===ai)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(c===jr)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=u,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=_,d[14]=x,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,o,s,a,c=ai,l=!1){const d=this.elements,h=2/(e-t),u=2/(i-o),p=-(e+t)/(e-t),m=-(i+o)/(i-o);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(c===ai)_=-2/(a-s),x=-(a+s)/(a-s);else if(c===jr)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=0,d[12]=p,d[1]=0,d[5]=u,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=_,d[14]=x,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let o=0;o<16;o++)if(e[o]!==i[o])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Io=new U,$n=new Ne,$f=new U(0,0,0),Zf=new U(1,1,1),zi=new U,dr=new U,Pn=new U,D0=new Ne,I0=new Ii;class ni{constructor(t=0,e=0,i=0,o=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,o=this._order){return this._x=t,this._y=e,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const o=t.elements,s=o[0],a=o[4],c=o[8],l=o[1],d=o[5],h=o[9],u=o[2],p=o[6],m=o[10];switch(e){case"XYZ":this._y=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,d),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return D0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(D0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return I0.setFromEuler(this),this.setFromQuaternion(I0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jf=0;const L0=new U,Lo=new Ii,xi=new Ne,hr=new U,ys=new U,Jf=new U,Kf=new Ii,U0=new U(1,0,0),N0=new U(0,1,0),F0=new U(0,0,1),O0={type:"added"},Yf={type:"removed"},Uo={type:"childadded",child:null},La={type:"childremoved",child:null};class qe extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new U,e=new ni,i=new Ii,o=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ne},normalMatrix:{value:new fe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis(U0,t)}rotateY(t){return this.rotateOnAxis(N0,t)}rotateZ(t){return this.rotateOnAxis(F0,t)}translateOnAxis(t,e){return L0.copy(t).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(U0,t)}translateY(t){return this.translateOnAxis(N0,t)}translateZ(t){return this.translateOnAxis(F0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hr.copy(t):hr.set(t,e,i);const o=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ys,hr,this.up):xi.lookAt(hr,ys,this.up),this.quaternion.setFromRotationMatrix(xi),o&&(xi.extractRotation(o.matrixWorld),Lo.setFromRotationMatrix(xi),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O0),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O0),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,o=this.children.length;i<o;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,o=e.length;i<o;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(c=>({...c})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function s(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const l=c.shapes;if(Array.isArray(l))for(let d=0,h=l.length;d<h;d++){const u=l[d];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let l=0,d=this.material.length;l<d;l++)c.push(s(t.materials,this.material[l]));o.material=c}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const l=this.animations[c];o.animations.push(s(t.animations,l))}}if(e){const c=a(t.geometries),l=a(t.materials),d=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),m=a(t.animations),_=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),d.length>0&&(i.textures=d),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=o,i;function a(c){const l=[];for(const d in c){const h=c[d];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const o=t.children[i];this.add(o.clone())}return this}}qe.DEFAULT_UP=new U(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new U,vi=new U,Ua=new U,Mi=new U,No=new U,Fo=new U,z0=new U,Na=new U,Fa=new U,Oa=new U,za=new Be,Ba=new Be,ka=new Be;class Jn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,o){o.subVectors(i,e),Zn.subVectors(t,e),o.cross(Zn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,i,o,s){Zn.subVectors(o,e),vi.subVectors(i,e),Ua.subVectors(t,e);const a=Zn.dot(Zn),c=Zn.dot(vi),l=Zn.dot(Ua),d=vi.dot(vi),h=vi.dot(Ua),u=a*d-c*c;if(u===0)return s.set(0,0,0),null;const p=1/u,m=(d*l-c*h)*p,_=(a*h-c*l)*p;return s.set(1-m-_,_,m)}static containsPoint(t,e,i,o){return this.getBarycoord(t,e,i,o,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,o,s,a,c,l){return this.getBarycoord(t,e,i,o,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(c,Mi.z),l)}static getInterpolatedAttribute(t,e,i,o,s,a){return za.setScalar(0),Ba.setScalar(0),ka.setScalar(0),za.fromBufferAttribute(t,e),Ba.fromBufferAttribute(t,i),ka.fromBufferAttribute(t,o),a.setScalar(0),a.addScaledVector(za,s.x),a.addScaledVector(Ba,s.y),a.addScaledVector(ka,s.z),a}static isFrontFacing(t,e,i,o){return Zn.subVectors(i,e),vi.subVectors(t,e),Zn.cross(vi).dot(o)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,o){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,i,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,o,s){return Jn.getInterpolation(t,this.a,this.b,this.c,e,i,o,s)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,o=this.b,s=this.c;let a,c;No.subVectors(o,i),Fo.subVectors(s,i),Na.subVectors(t,i);const l=No.dot(Na),d=Fo.dot(Na);if(l<=0&&d<=0)return e.copy(i);Fa.subVectors(t,o);const h=No.dot(Fa),u=Fo.dot(Fa);if(h>=0&&u<=h)return e.copy(o);const p=l*u-h*d;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(No,a);Oa.subVectors(t,s);const m=No.dot(Oa),_=Fo.dot(Oa);if(_>=0&&m<=_)return e.copy(s);const x=m*d-l*_;if(x<=0&&d>=0&&_<=0)return c=d/(d-_),e.copy(i).addScaledVector(Fo,c);const g=h*_-m*u;if(g<=0&&u-h>=0&&m-_>=0)return z0.subVectors(s,o),c=(u-h)/(u-h+(m-_)),e.copy(o).addScaledVector(z0,c);const f=1/(g+x+p);return a=x*f,c=p*f,e.copy(i).addScaledVector(No,a).addScaledVector(Fo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ha(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,o=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,o),this}setHSL(t,e,i,o=Ce.workingColorSpace){if(t=zl(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ha(a,s,t+1/3),this.g=Ha(a,s,t),this.b=Ha(a,s,t-1/3)}return Ce.colorSpaceToWorking(this,o),this}setStyle(t,e=Le){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=o[1],c=o[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=ph[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Ce.workingToColorSpace(fn.copy(this),t),Math.round(ue(fn.r*255,0,255))*65536+Math.round(ue(fn.g*255,0,255))*256+Math.round(ue(fn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(fn.copy(this),e);const i=fn.r,o=fn.g,s=fn.b,a=Math.max(i,o,s),c=Math.min(i,o,s);let l,d;const h=(c+a)/2;if(c===a)l=0,d=0;else{const u=a-c;switch(d=h<=.5?u/(a+c):u/(2-a-c),a){case i:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-i)/u+2;break;case s:l=(i-o)/u+4;break}l/=6}return t.h=l,t.s=d,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Le){Ce.workingToColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,o=fn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(ur);const i=Us(Bi.h,ur.h,e),o=Us(Bi.s,ur.s,e),s=Us(Bi.l,ur.l,e);return this.setHSL(i,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*o,this.g=s[1]*e+s[4]*i+s[7]*o,this.b=s[2]*e+s[5]*i+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Yt;Yt.NAMES=ph;let Qf=0;class bo extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=ci,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==bc&&(i.blendDst=this.blendDst),this.blendEquation!==lo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==S0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ao&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ao&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ao&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const a=[];for(const c in s){const l=s[c];delete l.metadata,a.push(l)}return a}if(e){const s=o(t.textures),a=o(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const o=e.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fs extends bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new U,fr=new Ct;let tp=0;class Fn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=b0,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[i+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wo(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wo(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wo(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,o){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),o=_n(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this}setXYZW(t,e,i,o,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),i=_n(i,this.array),o=_n(o,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==b0&&(t.usage=this.usage),t}}class mh extends Fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class gh extends Fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class he extends Fn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ep=0;const Hn=new Ne,Va=new qe,Oo=new U,Dn=new Ui,ws=new Ui,rn=new U;class $e extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new fe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let o=0,s=t.length;o<s;o++){const a=t[o];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{const i=Math.min(t.length,e.count);for(let o=0;o<i;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,o=e.length;i<o;i++){const s=e[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const c=e[s];ws.setFromBufferAttribute(c),this.morphTargetsRelative?(rn.addVectors(Dn.min,ws.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,ws.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(ws.min),Dn.expandByPoint(ws.max))}Dn.getCenter(i);let o=0;for(let s=0,a=t.count;s<a;s++)rn.fromBufferAttribute(t,s),o=Math.max(o,i.distanceToSquared(rn));if(e)for(let s=0,a=e.length;s<a;s++){const c=e[s],l=this.morphTargetsRelative;for(let d=0,h=c.count;d<h;d++)rn.fromBufferAttribute(c,d),l&&(Oo.fromBufferAttribute(t,d),rn.add(Oo)),o=Math.max(o,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),c=[],l=[];for(let R=0;R<i.count;R++)c[R]=new U,l[R]=new U;const d=new U,h=new U,u=new U,p=new Ct,m=new Ct,_=new Ct,x=new U,g=new U;function f(R,y,S){d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,S),h.sub(d),u.sub(d),m.sub(p),_.sub(p);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(D),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),c[R].add(x),c[y].add(x),c[S].add(x),l[R].add(g),l[y].add(g),l[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,y=v.length;R<y;++R){const S=v[R],D=S.start,z=S.count;for(let L=D,F=D+z;L<F;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const b=new U,M=new U,A=new U,T=new U;function C(R){A.fromBufferAttribute(o,R),T.copy(A);const y=c[R];b.copy(y),b.sub(A.multiplyScalar(A.dot(y))).normalize(),M.crossVectors(T,y);const D=M.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,D)}for(let R=0,y=v.length;R<y;++R){const S=v[R],D=S.start,z=S.count;for(let L=D,F=D+z;L<F;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const o=new U,s=new U,a=new U,c=new U,l=new U,d=new U,h=new U,u=new U;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);o.fromBufferAttribute(e,_),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),u.subVectors(o,s),h.cross(u),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),d.fromBufferAttribute(i,g),c.add(h),l.add(h),d.add(h),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let p=0,m=e.count;p<m;p+=3)o.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,s),u.subVectors(o,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(c,l){const d=c.array,h=c.itemSize,u=c.normalized,p=new d.constructor(l.length*h);let m=0,_=0;for(let x=0,g=l.length;x<g;x++){c.isInterleavedBufferAttribute?m=l[x]*c.data.stride+c.offset:m=l[x]*h;for(let f=0;f<h;f++)p[_++]=d[m++]}return new Fn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,i=this.index.array,o=this.attributes;for(const c in o){const l=o[c],d=t(l,i);e.setAttribute(c,d)}const s=this.morphAttributes;for(const c in s){const l=[],d=s[c];for(let h=0,u=d.length;h<u;h++){const p=d[h],m=t(p,i);l.push(m)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,l=a.length;c<l;c++){const d=a[c];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const d=i[l];t.data.attributes[l]=d.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],h=[];for(let u=0,p=d.length;u<p;u++){const m=d[u];h.push(m.toJSON(t.data))}h.length>0&&(o[l]=h,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const o=t.attributes;for(const d in o){const h=o[d];this.setAttribute(d,h.clone(e))}const s=t.morphAttributes;for(const d in s){const h=[],u=s[d];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[d]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let d=0,h=a.length;d<h;d++){const u=a[d];this.addGroup(u.start,u.count,u.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const B0=new Ne,io=new Qs,pr=new So,k0=new U,mr=new U,gr=new U,_r=new U,Ga=new U,xr=new U,H0=new U,vr=new U;class Z extends qe{constructor(t=new $e,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(t,e){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(o,t);const c=this.morphTargetInfluences;if(s&&c){xr.set(0,0,0);for(let l=0,d=s.length;l<d;l++){const h=c[l],u=s[l];h!==0&&(Ga.fromBufferAttribute(u,t),a?xr.addScaledVector(Ga,h):xr.addScaledVector(Ga.sub(e),h))}e.add(xr)}return e}raycast(t,e){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(s),io.copy(t.ray).recast(t.near),!(pr.containsPoint(io.origin)===!1&&(io.intersectSphere(pr,k0)===null||io.origin.distanceToSquared(k0)>(t.far-t.near)**2))&&(B0.copy(s).invert(),io.copy(t.ray).applyMatrix4(B0),!(i.boundingBox!==null&&io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}_computeIntersections(t,e,i){let o;const s=this.geometry,a=this.material,c=s.index,l=s.attributes.position,d=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,m=s.drawRange;if(c!==null)if(Array.isArray(a))for(let _=0,x=p.length;_<x;_++){const g=p[_],f=a[g.materialIndex],v=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,A=b;M<A;M+=3){const T=c.getX(M),C=c.getX(M+1),R=c.getX(M+2);o=Mr(this,f,t,i,d,h,u,T,C,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=g.materialIndex,e.push(o))}}else{const _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=_,f=x;g<f;g+=3){const v=c.getX(g),b=c.getX(g+1),M=c.getX(g+2);o=Mr(this,a,t,i,d,h,u,v,b,M),o&&(o.faceIndex=Math.floor(g/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=p.length;_<x;_++){const g=p[_],f=a[g.materialIndex],v=Math.max(g.start,m.start),b=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,A=b;M<A;M+=3){const T=M,C=M+1,R=M+2;o=Mr(this,f,t,i,d,h,u,T,C,R),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=g.materialIndex,e.push(o))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=_,f=x;g<f;g+=3){const v=g,b=g+1,M=g+2;o=Mr(this,a,t,i,d,h,u,v,b,M),o&&(o.faceIndex=Math.floor(g/3),e.push(o))}}}}function np(n,t,e,i,o,s,a,c){let l;if(t.side===pn?l=i.intersectTriangle(a,s,o,!0,c):l=i.intersectTriangle(o,s,a,t.side===ui,c),l===null)return null;vr.copy(c),vr.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(vr);return d<e.near||d>e.far?null:{distance:d,point:vr.clone(),object:n}}function Mr(n,t,e,i,o,s,a,c,l,d){n.getVertexPosition(c,mr),n.getVertexPosition(l,gr),n.getVertexPosition(d,_r);const h=np(n,t,e,i,mr,gr,_r,H0);if(h){const u=new U;Jn.getBarycoord(H0,mr,gr,_r,u),o&&(h.uv=Jn.getInterpolatedAttribute(o,c,l,d,u,new Ct)),s&&(h.uv1=Jn.getInterpolatedAttribute(s,c,l,d,u,new Ct)),a&&(h.normal=Jn.getInterpolatedAttribute(a,c,l,d,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:c,b:l,c:d,normal:new U,materialIndex:0};Jn.getNormal(mr,gr,_r,p.normal),h.face=p,h.barycoord=u}return h}class De extends $e{constructor(t=1,e=1,i=1,o=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:o,heightSegments:s,depthSegments:a};const c=this;o=Math.floor(o),s=Math.floor(s),a=Math.floor(a);const l=[],d=[],h=[],u=[];let p=0,m=0;_("z","y","x",-1,-1,i,e,t,a,s,0),_("z","y","x",1,-1,i,e,-t,a,s,1),_("x","z","y",1,1,t,i,e,o,a,2),_("x","z","y",1,-1,t,i,-e,o,a,3),_("x","y","z",1,-1,t,e,i,o,s,4),_("x","y","z",-1,-1,t,e,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function _(x,g,f,v,b,M,A,T,C,R,y){const S=M/C,D=A/R,z=M/2,L=A/2,F=T/2,X=C+1,W=R+1;let V=0,j=0;const rt=new U;for(let ut=0;ut<W;ut++){const J=ut*D-L;for(let ft=0;ft<X;ft++){const lt=ft*S-z;rt[x]=lt*v,rt[g]=J*b,rt[f]=F,d.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[f]=T>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(ft/C),u.push(1-ut/R),V+=1}}for(let ut=0;ut<R;ut++)for(let J=0;J<C;J++){const ft=p+J+X*ut,lt=p+J+X*(ut+1),St=p+(J+1)+X*(ut+1),ot=p+(J+1)+X*ut;l.push(ft,lt,ot),l.push(lt,St,ot),j+=6}c.addGroup(m,j,y),m+=j,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const o=n[e][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=o.clone():Array.isArray(o)?t[e][i]=o.slice():t[e][i]=o}}return t}function xn(n){const t={};for(let e=0;e<n.length;e++){const i=rs(n[e]);for(const o in i)t[o]=i[o]}return t}function ip(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _h(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const xh={clone:rs,merge:xn};var op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const a=this.uniforms[o].value;a&&a.isTexture?e.uniforms[o]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[o]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[o]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[o]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[o]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[o]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[o]={type:"m4",value:a.toArray()}:e.uniforms[o]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class vh extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new U,V0=new Ct,G0=new Ct;class Tn extends vh{constructor(t=50,e=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,V0,G0),e.subVectors(G0,V0)}setViewOffset(t,e,i,o,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*e,o=this.aspect*i,s=-.5*o;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,d=a.fullHeight;s+=a.offsetX*o/l,e-=a.offsetY*i/d,o*=a.width/l,i*=a.height/d}const c=this.filmOffset;c!==0&&(s+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zo=-90,Bo=1;class rp extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Tn(zo,Bo,t,e);o.layers=this.layers,this.add(o);const s=new Tn(zo,Bo,t,e);s.layers=this.layers,this.add(s);const a=new Tn(zo,Bo,t,e);a.layers=this.layers,this.add(a);const c=new Tn(zo,Bo,t,e);c.layers=this.layers,this.add(c);const l=new Tn(zo,Bo,t,e);l.layers=this.layers,this.add(l);const d=new Tn(zo,Bo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,o,s,a,c,l]=e;for(const d of e)this.remove(d);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,c,l,d,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,o),t.render(e,s),t.setRenderTarget(i,1,o),t.render(e,a),t.setRenderTarget(i,2,o),t.render(e,c),t.setRenderTarget(i,3,o),t.render(e,l),t.setRenderTarget(i,4,o),t.render(e,d),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,o),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Mh extends an{constructor(t=[],e=ns,i,o,s,a,c,l,d,h){super(t,e,i,o,s,a,c,l,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends xo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},o=[i,i,i,i,i,i];this.texture=new Mh(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new De(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:$i});s.uniforms.tEquirect.value=e;const a=new Z(o,s),c=e.minFilter;return e.minFilter===fo&&(e.minFilter=si),new rp(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,o=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,o);t.setRenderTarget(s)}}class Tt extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let o=null,s=null,a=null;const c=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),f=this._getHandJoint(d,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,_=.005;d.inputState.pinching&&p>m+_?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&p<=m-_&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(o=e.getPose(t.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Hl{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new Hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yh extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lp extends an{constructor(t=null,e=1,i=1,o,s,a,c,l,d=Nn,h=Nn,u,p){super(null,a,c,l,d,h,o,s,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class W0 extends Fn{constructor(t,e,i,o=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ko=new Ne,X0=new Ne,yr=[],q0=new Ui,dp=new Ne,Ss=new Z,bs=new So;class yi extends Z{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new W0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,dp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ko),q0.copy(t.boundingBox).applyMatrix4(ko),this.boundingBox.union(q0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new So),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ko),bs.copy(t.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let c=0;c<i.length;c++)i[c]=o[a+c]}raycast(t,e){const i=this.matrixWorld,o=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,ko),X0.multiplyMatrices(i,ko),Ss.matrixWorld=X0,Ss.raycast(t,yr);for(let a=0,c=yr.length;a<c;a++){const l=yr[a];l.instanceId=s,l.object=this,e.push(l)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new W0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new lp(new Float32Array(o*this.count),o,this.count,Ul,ri));const s=this.morphTexture.source.data.data;let a=0;for(let d=0;d<i.length;d++)a+=i[d];const c=this.geometry.morphTargetsRelative?1:1-a,l=o*t;s[l]=c,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new U,hp=new U,up=new fe;class Vi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,o){return this.normal.set(t,e,i),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const o=Xa.subVectors(i,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Xa),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||up.getNormalMatrix(t),o=this.coplanarPoint(Xa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oo=new So,fp=new Ct(.5,.5),wr=new U;class Vl{constructor(t=new Vi,e=new Vi,i=new Vi,o=new Vi,s=new Vi,a=new Vi){this.planes=[t,e,i,o,s,a]}set(t,e,i,o,s,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(o),c[4].copy(s),c[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){const o=this.planes,s=t.elements,a=s[0],c=s[1],l=s[2],d=s[3],h=s[4],u=s[5],p=s[6],m=s[7],_=s[8],x=s[9],g=s[10],f=s[11],v=s[12],b=s[13],M=s[14],A=s[15];if(o[0].setComponents(d-a,m-h,f-_,A-v).normalize(),o[1].setComponents(d+a,m+h,f+_,A+v).normalize(),o[2].setComponents(d+c,m+u,f+x,A+b).normalize(),o[3].setComponents(d-c,m-u,f-x,A-b).normalize(),i)o[4].setComponents(l,p,g,M).normalize(),o[5].setComponents(d-l,m-p,f-g,A-M).normalize();else if(o[4].setComponents(d-l,m-p,f-g,A-M).normalize(),e===ai)o[5].setComponents(d+l,m+p,f+g,A+M).normalize();else if(e===jr)o[5].setComponents(l,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(t){oo.center.set(0,0,0);const e=fp.distanceTo(t.center);return oo.radius=.7071067811865476+e,oo.applyMatrix4(t.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(t){const e=this.planes,i=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const o=e[i];if(wr.x=o.normal.x>0?t.max.x:t.min.x,wr.y=o.normal.y>0?t.max.y:t.min.y,wr.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wh extends bo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Jr=new U,Kr=new U,$0=new Ne,Es=new Qs,Sr=new So,qa=new U,Z0=new U;class pp extends qe{constructor(t=new $e,e=new wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let o=1,s=e.count;o<s;o++)Jr.fromBufferAttribute(e,o-1),Kr.fromBufferAttribute(e,o),i[o]=i[o-1],i[o]+=Jr.distanceTo(Kr);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(o),Sr.radius+=s,t.ray.intersectsSphere(Sr)===!1)return;$0.copy(o).invert(),Es.copy(t.ray).applyMatrix4($0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,d=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=d){const f=h.getX(x),v=h.getX(x+1),b=br(this,t,Es,l,f,v,x);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(_-1),g=h.getX(m),f=br(this,t,Es,l,x,g,_-1);f&&e.push(f)}}else{const m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let x=m,g=_-1;x<g;x+=d){const f=br(this,t,Es,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){const x=br(this,t,Es,l,_-1,m,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function br(n,t,e,i,o,s,a){const c=n.geometry.attributes.position;if(Jr.fromBufferAttribute(c,o),Kr.fromBufferAttribute(c,s),e.distanceSqToSegment(Jr,Kr,qa,Z0)>i)return;qa.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(qa);if(!(d<t.near||d>t.far))return{distance:d,point:Z0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const j0=new U,J0=new U;class mp extends pp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let o=0,s=e.count;o<s;o+=2)j0.fromBufferAttribute(e,o),J0.fromBufferAttribute(e,o+1),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+j0.distanceTo(J0);t.setAttribute("lineDistance",new he(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Sh extends bo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const K0=new Ne,ll=new Qs,Er=new So,Tr=new U;class gp extends qe{constructor(t=new $e,e=new Sh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,o=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(o),Er.radius+=s,t.ray.intersectsSphere(Er)===!1)return;K0.copy(o).invert(),ll.copy(t.ray).applyMatrix4(K0);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,d=i.index,u=i.attributes.position;if(d!==null){const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=p,x=m;_<x;_++){const g=d.getX(_);Tr.fromBufferAttribute(u,g),Y0(Tr,g,l,o,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,x=m;_<x;_++)Tr.fromBufferAttribute(u,_),Y0(Tr,_,l,o,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const o=e[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const c=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Y0(n,t,e,i,o,s,a){const c=ll.distanceSqToPoint(n);if(c<e){const l=new U;ll.closestPointToPoint(n,l),l.applyMatrix4(i);const d=o.ray.origin.distanceTo(l);if(d<o.near||d>o.far)return;s.push({distance:d,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class On extends an{constructor(t,e,i,o,s,a,c,l,d){super(t,e,i,o,s,a,c,l,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bh extends an{constructor(t,e,i=_o,o,s,a,c=Nn,l=Nn,d,h=Vs,u=1){if(h!==Vs&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,o,s,a,c,l,h,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Eh extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gl extends $e{constructor(t=1,e=1,i=4,o=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:o,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),o=Math.max(3,Math.floor(o)),s=Math.max(1,Math.floor(s));const a=[],c=[],l=[],d=[],h=e/2,u=Math.PI/2*t,p=e,m=2*u+p,_=i*2+s,x=o+1,g=new U,f=new U;for(let v=0;v<=_;v++){let b=0,M=0,A=0,T=0;if(v<=i){const y=v/i,S=y*Math.PI/2;M=-h-t*Math.cos(S),A=t*Math.sin(S),T=-t*Math.cos(S),b=y*u}else if(v<=i+s){const y=(v-i)/s;M=-h+y*e,A=t,T=0,b=u+y*p}else{const y=(v-i-s)/i,S=y*Math.PI/2;M=h+t*Math.sin(S),A=t*Math.cos(S),T=t*Math.sin(S),b=u+p+y*u}const C=Math.max(0,Math.min(1,b/m));let R=0;v===0?R=.5/o:v===_&&(R=-.5/o);for(let y=0;y<=o;y++){const S=y/o,D=S*Math.PI*2,z=Math.sin(D),L=Math.cos(D);f.x=-A*L,f.y=M,f.z=A*z,c.push(f.x,f.y,f.z),g.set(-A*L,T,A*z),g.normalize(),l.push(g.x,g.y,g.z),d.push(S+R,C)}if(v>0){const y=(v-1)*x;for(let S=0;S<o;S++){const D=y+S,z=y+S+1,L=v*x+S,F=v*x+S+1;a.push(D,z,L),a.push(z,F,L)}}}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Yo extends $e{constructor(t=1,e=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:o},e=Math.max(3,e);const s=[],a=[],c=[],l=[],d=new U,h=new Ct;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const m=i+u/e*o;d.x=t*Math.cos(m),d.y=t*Math.sin(m),a.push(d.x,d.y,d.z),c.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class le extends $e{constructor(t=1,e=1,i=1,o=32,s=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:o,heightSegments:s,openEnded:a,thetaStart:c,thetaLength:l};const d=this;o=Math.floor(o),s=Math.floor(s);const h=[],u=[],p=[],m=[];let _=0;const x=[],g=i/2;let f=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(m,2));function v(){const M=new U,A=new U;let T=0;const C=(e-t)/i;for(let R=0;R<=s;R++){const y=[],S=R/s,D=S*(e-t)+t;for(let z=0;z<=o;z++){const L=z/o,F=L*l+c,X=Math.sin(F),W=Math.cos(F);A.x=D*X,A.y=-S*i+g,A.z=D*W,u.push(A.x,A.y,A.z),M.set(X,C,W).normalize(),p.push(M.x,M.y,M.z),m.push(L,1-S),y.push(_++)}x.push(y)}for(let R=0;R<o;R++)for(let y=0;y<s;y++){const S=x[y][R],D=x[y+1][R],z=x[y+1][R+1],L=x[y][R+1];(t>0||y!==0)&&(h.push(S,D,L),T+=3),(e>0||y!==s-1)&&(h.push(D,z,L),T+=3)}d.addGroup(f,T,0),f+=T}function b(M){const A=_,T=new Ct,C=new U;let R=0;const y=M===!0?t:e,S=M===!0?1:-1;for(let z=1;z<=o;z++)u.push(0,g*S,0),p.push(0,S,0),m.push(.5,.5),_++;const D=_;for(let z=0;z<=o;z++){const F=z/o*l+c,X=Math.cos(F),W=Math.sin(F);C.x=y*W,C.y=g*S,C.z=y*X,u.push(C.x,C.y,C.z),p.push(0,S,0),T.x=X*.5+.5,T.y=W*.5*S+.5,m.push(T.x,T.y),_++}for(let z=0;z<o;z++){const L=A+z,F=D+z;M===!0?h.push(F,F+1,L):h.push(F+1,F,L),R+=3}d.addGroup(f,R,M===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ns extends le{constructor(t=1,e=1,i=32,o=1,s=!1,a=0,c=Math.PI*2){super(0,t,e,i,o,s,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class aa extends $e{constructor(t=[],e=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:o};const s=[],a=[];c(o),d(i),h(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(a,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(v){const b=new U,M=new U,A=new U;for(let T=0;T<e.length;T+=3)m(e[T+0],b),m(e[T+1],M),m(e[T+2],A),l(b,M,A,v)}function l(v,b,M,A){const T=A+1,C=[];for(let R=0;R<=T;R++){C[R]=[];const y=v.clone().lerp(M,R/T),S=b.clone().lerp(M,R/T),D=T-R;for(let z=0;z<=D;z++)z===0&&R===T?C[R][z]=y:C[R][z]=y.clone().lerp(S,z/D)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const S=Math.floor(y/2);y%2===0?(p(C[R][S+1]),p(C[R+1][S]),p(C[R][S])):(p(C[R][S+1]),p(C[R+1][S+1]),p(C[R+1][S]))}}function d(v){const b=new U;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(v),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){const v=new U;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];const M=g(v)/2/Math.PI+.5,A=f(v)/Math.PI+.5;a.push(M,1-A)}_(),u()}function u(){for(let v=0;v<a.length;v+=6){const b=a[v+0],M=a[v+2],A=a[v+4],T=Math.max(b,M,A),C=Math.min(b,M,A);T>.9&&C<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function m(v,b){const M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){const v=new U,b=new U,M=new U,A=new U,T=new Ct,C=new Ct,R=new Ct;for(let y=0,S=0;y<s.length;y+=9,S+=6){v.set(s[y+0],s[y+1],s[y+2]),b.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),A.copy(v).add(b).add(M).divideScalar(3);const D=g(A);x(T,S+0,v,D),x(C,S+2,b,D),x(R,S+4,M,D)}}function x(v,b,M,A){A<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=A/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.vertices,t.indices,t.radius,t.details)}}class Wl extends aa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-i,0,-o,i,0,o,-i,0,o,i,-o,-i,0,-o,i,0,o,-i,0,o,i,0,-i,0,-o,i,0,-o,-i,0,o,i,0,o],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wl(t.radius,t.detail)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,o=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(o),e.push(s),o=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let o=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let c=0,l=s-1,d;for(;c<=l;)if(o=Math.floor(c+(l-c)/2),d=i[o]-a,d<0)c=o+1;else if(d>0)l=o-1;else{l=o;break}if(o=l,i[o]===a)return o/(s-1);const h=i[o],p=i[o+1]-h,m=(a-h)/p;return(o+m)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const a=this.getPoint(o),c=this.getPoint(s),l=e||(a.isVector2?new Ct:new U);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new U,o=[],s=[],a=[],c=new U,l=new Ne;for(let m=0;m<=t;m++){const _=m/t;o[m]=this.getTangentAt(_,new U)}s[0]=new U,a[0]=new U;let d=Number.MAX_VALUE;const h=Math.abs(o[0].x),u=Math.abs(o[0].y),p=Math.abs(o[0].z);h<=d&&(d=h,i.set(1,0,0)),u<=d&&(d=u,i.set(0,1,0)),p<=d&&i.set(0,0,1),c.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],c),a[0].crossVectors(o[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),c.crossVectors(o[m-1],o[m]),c.length()>Number.EPSILON){c.normalize();const _=Math.acos(ue(o[m-1].dot(o[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(c,_))}a[m].crossVectors(o[m],s[m])}if(e===!0){let m=Math.acos(ue(s[0].dot(s[t]),-1,1));m/=t,o[0].dot(c.crossVectors(s[0],s[t]))>0&&(m=-m);for(let _=1;_<=t;_++)s[_].applyMatrix4(l.makeRotationAxis(o[_],m*_)),a[_].crossVectors(o[_],s[_])}return{tangents:o,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xl extends pi{constructor(t=0,e=0,i=1,o=1,s=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,e=new Ct){const i=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(a?s=0:s=o),this.aClockwise===!0&&!a&&(s===o?s=-o:s=s-o);const c=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=d-this.aY;l=p*h-m*u+this.aX,d=p*u+m*h+this.aY}return i.set(l,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _p extends Xl{constructor(t,e,i,o,s,a){super(t,e,i,i,o,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ql(){let n=0,t=0,e=0,i=0;function o(s,a,c,l){n=s,t=c,e=-3*s+3*a-2*c-l,i=2*s-2*a+c+l}return{initCatmullRom:function(s,a,c,l,d){o(a,c,d*(c-s),d*(l-a))},initNonuniformCatmullRom:function(s,a,c,l,d,h,u){let p=(a-s)/d-(c-s)/(d+h)+(c-a)/h,m=(c-a)/h-(l-a)/(h+u)+(l-c)/u;p*=h,m*=h,o(a,c,p,m)},calc:function(s){const a=s*s,c=a*s;return n+t*s+e*a+i*c}}}const Ar=new U,$a=new ql,Za=new ql,ja=new ql;class Qn extends pi{constructor(t=[],e=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=o}getPoint(t,e=new U){const i=e,o=this.points,s=o.length,a=(s-(this.closed?0:1))*t;let c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:l===0&&c===s-1&&(c=s-2,l=1);let d,h;this.closed||c>0?d=o[(c-1)%s]:(Ar.subVectors(o[0],o[1]).add(o[0]),d=Ar);const u=o[c%s],p=o[(c+1)%s];if(this.closed||c+2<s?h=o[(c+2)%s]:(Ar.subVectors(o[s-1],o[s-2]).add(o[s-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(d.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(h),m);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),$a.initNonuniformCatmullRom(d.x,u.x,p.x,h.x,_,x,g),Za.initNonuniformCatmullRom(d.y,u.y,p.y,h.y,_,x,g),ja.initNonuniformCatmullRom(d.z,u.z,p.z,h.z,_,x,g)}else this.curveType==="catmullrom"&&($a.initCatmullRom(d.x,u.x,p.x,h.x,this.tension),Za.initCatmullRom(d.y,u.y,p.y,h.y,this.tension),ja.initCatmullRom(d.z,u.z,p.z,h.z,this.tension));return i.set($a.calc(l),Za.calc(l),ja.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new U().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Q0(n,t,e,i,o){const s=(i-t)*.5,a=(o-e)*.5,c=n*n,l=n*c;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*c+s*n+e}function xp(n,t){const e=1-n;return e*e*t}function vp(n,t){return 2*(1-n)*n*t}function Mp(n,t){return n*n*t}function Fs(n,t,e,i){return xp(n,t)+vp(n,e)+Mp(n,i)}function yp(n,t){const e=1-n;return e*e*e*t}function wp(n,t){const e=1-n;return 3*e*e*n*t}function Sp(n,t){return 3*(1-n)*n*n*t}function bp(n,t){return n*n*n*t}function Os(n,t,e,i,o){return yp(n,t)+wp(n,e)+Sp(n,i)+bp(n,o)}class Th extends pi{constructor(t=new Ct,e=new Ct,i=new Ct,o=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new Ct){const i=e,o=this.v0,s=this.v1,a=this.v2,c=this.v3;return i.set(Os(t,o.x,s.x,a.x,c.x),Os(t,o.y,s.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends pi{constructor(t=new U,e=new U,i=new U,o=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=o}getPoint(t,e=new U){const i=e,o=this.v0,s=this.v1,a=this.v2,c=this.v3;return i.set(Os(t,o.x,s.x,a.x,c.x),Os(t,o.y,s.y,a.y,c.y),Os(t,o.z,s.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ah extends pi{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends pi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ch extends pi{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){const i=e,o=this.v0,s=this.v1,a=this.v2;return i.set(Fs(t,o.x,s.x,a.x),Fs(t,o.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rh extends pi{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,o=this.v0,s=this.v1,a=this.v2;return i.set(Fs(t,o.x,s.x,a.x),Fs(t,o.y,s.y,a.y),Fs(t,o.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const i=e,o=this.points,s=(o.length-1)*t,a=Math.floor(s),c=s-a,l=o[a===0?a:a-1],d=o[a],h=o[a>o.length-2?o.length-1:a+1],u=o[a>o.length-3?o.length-1:a+2];return i.set(Q0(c,l.x,d.x,h.x,u.x),Q0(c,l.y,d.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const o=t.points[e];this.points.push(new Ct().fromArray(o))}return this}}var Yr=Object.freeze({__proto__:null,ArcCurve:_p,CatmullRomCurve3:Qn,CubicBezierCurve:Th,CubicBezierCurve3:Ep,EllipseCurve:Xl,LineCurve:Ah,LineCurve3:Tp,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Rh,SplineCurve:Ph});class Ap extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const a=o[s]-i,c=this.curves[s],l=c.getLength(),d=l===0?0:1-a/l;return c.getPointAt(d,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,o=this.curves.length;i<o;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const a=s[o],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let d=0;d<l.length;d++){const h=l[d];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const o=this.curves[e];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const o=t.curves[e];this.curves.push(new Yr[o.type]().fromJSON(o))}return this}}class qs extends Ap{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ah(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,o){const s=new Ch(this.currentPoint.clone(),new Ct(t,e),new Ct(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(t,e,i,o,s,a){const c=new Th(this.currentPoint.clone(),new Ct(t,e),new Ct(i,o),new Ct(s,a));return this.curves.push(c),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ph(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,o,s,a){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,e+l,i,o,s,a),this}absarc(t,e,i,o,s,a){return this.absellipse(t,e,i,i,o,s,a),this}ellipse(t,e,i,o,s,a,c,l){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+d,e+h,i,o,s,a,c,l),this}absellipse(t,e,i,o,s,a,c,l){const d=new Xl(t,e,i,o,s,a,c,l);if(this.curves.length>0){const u=d.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(d);const h=d.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mn extends qs{constructor(t){super(t),this.uuid=wo(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,o=this.holes.length;i<o;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const o=this.holes[e];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const o=t.holes[e];this.holes.push(new qs().fromJSON(o))}return this}}function Cp(n,t,e=2){const i=t&&t.length,o=i?t[0]*e:n.length;let s=Dh(n,0,o,e,!0);const a=[];if(!s||s.next===s.prev)return a;let c,l,d;if(i&&(s=Lp(n,t,s,e)),n.length>80*e){c=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<o;p+=e){const m=n[p],_=n[p+1];m<c&&(c=m),_<l&&(l=_),m>h&&(h=m),_>u&&(u=_)}d=Math.max(h-c,u-l),d=d!==0?32767/d:0}return $s(s,a,e,c,l,d,0),a}function Dh(n,t,e,i,o){let s;if(o===Wp(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=td(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=td(a/i|0,n[a],n[a+1],s);return s&&as(s,s.next)&&(js(s),s=s.next),s}function vo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(as(e,e.next)||Xe(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $s(n,t,e,i,o,s,a){if(!n)return;!a&&s&&zp(n,i,o,s);let c=n;for(;n.prev!==n.next;){const l=n.prev,d=n.next;if(s?Pp(n,i,o,s):Rp(n)){t.push(l.i,n.i,d.i),js(n),n=d.next,c=d.next;continue}if(n=d,n===c){a?a===1?(n=Dp(vo(n),t),$s(n,t,e,i,o,s,2)):a===2&&Ip(n,t,e,i,o,s):$s(vo(n),t,e,i,o,s,1);break}}}function Rp(n){const t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;const o=t.x,s=e.x,a=i.x,c=t.y,l=e.y,d=i.y,h=Math.min(o,s,a),u=Math.min(c,l,d),p=Math.max(o,s,a),m=Math.max(c,l,d);let _=i.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=m&&Rs(o,c,s,l,a,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Pp(n,t,e,i){const o=n.prev,s=n,a=n.next;if(Xe(o,s,a)>=0)return!1;const c=o.x,l=s.x,d=a.x,h=o.y,u=s.y,p=a.y,m=Math.min(c,l,d),_=Math.min(h,u,p),x=Math.max(c,l,d),g=Math.max(h,u,p),f=dl(m,_,t,e,i),v=dl(x,g,t,e,i);let b=n.prevZ,M=n.nextZ;for(;b&&b.z>=f&&M&&M.z<=v;){if(b.x>=m&&b.x<=x&&b.y>=_&&b.y<=g&&b!==o&&b!==a&&Rs(c,h,l,u,d,p,b.x,b.y)&&Xe(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=x&&M.y>=_&&M.y<=g&&M!==o&&M!==a&&Rs(c,h,l,u,d,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=f;){if(b.x>=m&&b.x<=x&&b.y>=_&&b.y<=g&&b!==o&&b!==a&&Rs(c,h,l,u,d,p,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=_&&M.y<=g&&M!==o&&M!==a&&Rs(c,h,l,u,d,p,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dp(n,t){let e=n;do{const i=e.prev,o=e.next.next;!as(i,o)&&Lh(i,e,e.next,o)&&Zs(i,o)&&Zs(o,i)&&(t.push(i.i,e.i,o.i),js(e),js(e.next),e=n=o),e=e.next}while(e!==n);return vo(e)}function Ip(n,t,e,i,o,s){let a=n;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Hp(a,c)){let l=Uh(a,c);a=vo(a,a.next),l=vo(l,l.next),$s(a,t,e,i,o,s,0),$s(l,t,e,i,o,s,0);return}c=c.next}a=a.next}while(a!==n)}function Lp(n,t,e,i){const o=[];for(let s=0,a=t.length;s<a;s++){const c=t[s]*i,l=s<a-1?t[s+1]*i:n.length,d=Dh(n,c,l,i,!1);d===d.next&&(d.steiner=!0),o.push(kp(d))}o.sort(Up);for(let s=0;s<o.length;s++)e=Np(o[s],e);return e}function Up(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),o=(t.next.y-t.y)/(t.next.x-t.x);e=i-o}return e}function Np(n,t){const e=Fp(n,t);if(!e)return t;const i=Uh(e,n);return vo(i,i.next),vo(e,e.next)}function Fp(n,t){let e=t;const i=n.x,o=n.y;let s=-1/0,a;if(as(n,e))return e;do{if(as(n,e.next))return e.next;if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const c=a,l=a.x,d=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ih(o<d?i:s,o,l,d,o<d?s:i,o,e.x,e.y)){const u=Math.abs(o-e.y)/(i-e.x);Zs(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Op(a,e)))&&(a=e,h=u)}e=e.next}while(e!==c);return a}function Op(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function zp(n,t,e,i){let o=n;do o.z===0&&(o.z=dl(o.x,o.y,t,e,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,Bp(o)}function Bp(n){let t,e=1;do{let i=n,o;n=null;let s=null;for(t=0;i;){t++;let a=i,c=0;for(let d=0;d<e&&(c++,a=a.nextZ,!!a);d++);let l=e;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(o=i,i=i.nextZ,c--):(o=a,a=a.nextZ,l--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;i=a}s.nextZ=null,e*=2}while(t>1);return n}function dl(n,t,e,i,o){return n=(n-e)*o|0,t=(t-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ih(n,t,e,i,o,s,a,c){return(o-a)*(t-c)>=(n-a)*(s-c)&&(n-a)*(i-c)>=(e-a)*(t-c)&&(e-a)*(s-c)>=(o-a)*(i-c)}function Rs(n,t,e,i,o,s,a,c){return!(n===a&&t===c)&&Ih(n,t,e,i,o,s,a,c)}function Hp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vp(n,t)&&(Zs(n,t)&&Zs(t,n)&&Gp(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||as(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function as(n,t){return n.x===t.x&&n.y===t.y}function Lh(n,t,e,i){const o=Rr(Xe(n,t,e)),s=Rr(Xe(n,t,i)),a=Rr(Xe(e,i,n)),c=Rr(Xe(e,i,t));return!!(o!==s&&a!==c||o===0&&Cr(n,e,t)||s===0&&Cr(n,i,t)||a===0&&Cr(e,n,i)||c===0&&Cr(e,t,i))}function Cr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Rr(n){return n>0?1:n<0?-1:0}function Vp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zs(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function Gp(n,t){let e=n,i=!1;const o=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&o<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Uh(n,t){const e=hl(n.i,n.x,n.y),i=hl(t.i,t.x,t.y),o=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=o,o.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function td(n,t,e,i){const o=hl(n,t,e);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function js(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(n,t,e,i){let o=0;for(let s=t,a=e-i;s<e;s+=i)o+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return o}class Xp{static triangulate(t,e,i=2){return Cp(t,e,i)}}class Ci{static area(t){const e=t.length;let i=0;for(let o=e-1,s=0;s<e;o=s++)i+=t[o].x*t[s].y-t[s].x*t[o].y;return i*.5}static isClockWise(t){return Ci.area(t)<0}static triangulateShape(t,e){const i=[],o=[],s=[];ed(t),nd(i,t);let a=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)o.push(a),a+=e[l].length,nd(i,e[l]);const c=Xp.triangulate(i,o);for(let l=0;l<c.length;l+=3)s.push(c.slice(l,l+3));return s}}function ed(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ei extends $e{constructor(t=new Mn([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,o=[],s=[];for(let c=0,l=t.length;c<l;c++){const d=t[c];a(d)}this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function a(c){const l=[],d=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:qp;let b,M=!1,A,T,C,R;f&&(b=f.getSpacedPoints(h),M=!0,p=!1,A=f.computeFrenetFrames(h,!1),T=new U,C=new U,R=new U),p||(g=0,m=0,_=0,x=0);const y=c.extractPoints(d);let S=y.shape;const D=y.holes;if(!Ci.isClockWise(S)){S=S.reverse();for(let B=0,Y=D.length;B<Y;B++){const st=D[B];Ci.isClockWise(st)&&(D[B]=st.reverse())}}function L(B){const st=10000000000000001e-36;let O=B[0];for(let it=1;it<=B.length;it++){const et=it%B.length,dt=B[et],Dt=dt.x-O.x,Ft=dt.y-O.y,I=Dt*Dt+Ft*Ft,E=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(O.x),Math.abs(O.y)),q=st*E*E;if(I<=q){B.splice(et,1),it--;continue}O=dt}}L(S),D.forEach(L);const F=D.length,X=S;for(let B=0;B<F;B++){const Y=D[B];S=S.concat(Y)}function W(B,Y,st){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(Y,st)}const V=S.length;function j(B,Y,st){let O,it,et;const dt=B.x-Y.x,Dt=B.y-Y.y,Ft=st.x-B.x,I=st.y-B.y,E=dt*dt+Dt*Dt,q=dt*I-Dt*Ft;if(Math.abs(q)>Number.EPSILON){const ct=Math.sqrt(E),bt=Math.sqrt(Ft*Ft+I*I),_t=Y.x-Dt/ct,Vt=Y.y+dt/ct,Nt=st.x-I/bt,qt=st.y+Ft/bt,H=((Nt-_t)*I-(qt-Vt)*Ft)/(dt*I-Dt*Ft);O=_t+dt*H-B.x,it=Vt+Dt*H-B.y;const G=O*O+it*it;if(G<=2)return new Ct(O,it);et=Math.sqrt(G/2)}else{let ct=!1;dt>Number.EPSILON?Ft>Number.EPSILON&&(ct=!0):dt<-Number.EPSILON?Ft<-Number.EPSILON&&(ct=!0):Math.sign(Dt)===Math.sign(I)&&(ct=!0),ct?(O=-Dt,it=dt,et=Math.sqrt(E)):(O=dt,it=Dt,et=Math.sqrt(E/2))}return new Ct(O/et,it/et)}const rt=[];for(let B=0,Y=X.length,st=Y-1,O=B+1;B<Y;B++,st++,O++)st===Y&&(st=0),O===Y&&(O=0),rt[B]=j(X[B],X[st],X[O]);const ut=[];let J,ft=rt.concat();for(let B=0,Y=F;B<Y;B++){const st=D[B];J=[];for(let O=0,it=st.length,et=it-1,dt=O+1;O<it;O++,et++,dt++)et===it&&(et=0),dt===it&&(dt=0),J[O]=j(st[O],st[et],st[dt]);ut.push(J),ft=ft.concat(J)}let lt;if(g===0)lt=Ci.triangulateShape(X,D);else{const B=[],Y=[];for(let st=0;st<g;st++){const O=st/g,it=m*Math.cos(O*Math.PI/2),et=_*Math.sin(O*Math.PI/2)+x;for(let dt=0,Dt=X.length;dt<Dt;dt++){const Ft=W(X[dt],rt[dt],et);nt(Ft.x,Ft.y,-it),O===0&&B.push(Ft)}for(let dt=0,Dt=F;dt<Dt;dt++){const Ft=D[dt];J=ut[dt];const I=[];for(let E=0,q=Ft.length;E<q;E++){const ct=W(Ft[E],J[E],et);nt(ct.x,ct.y,-it),O===0&&I.push(ct)}O===0&&Y.push(I)}}lt=Ci.triangulateShape(B,Y)}const St=lt.length,ot=_+x;for(let B=0;B<V;B++){const Y=p?W(S[B],ft[B],ot):S[B];M?(C.copy(A.normals[0]).multiplyScalar(Y.x),T.copy(A.binormals[0]).multiplyScalar(Y.y),R.copy(b[0]).add(C).add(T),nt(R.x,R.y,R.z)):nt(Y.x,Y.y,0)}for(let B=1;B<=h;B++)for(let Y=0;Y<V;Y++){const st=p?W(S[Y],ft[Y],ot):S[Y];M?(C.copy(A.normals[B]).multiplyScalar(st.x),T.copy(A.binormals[B]).multiplyScalar(st.y),R.copy(b[B]).add(C).add(T),nt(R.x,R.y,R.z)):nt(st.x,st.y,u/h*B)}for(let B=g-1;B>=0;B--){const Y=B/g,st=m*Math.cos(Y*Math.PI/2),O=_*Math.sin(Y*Math.PI/2)+x;for(let it=0,et=X.length;it<et;it++){const dt=W(X[it],rt[it],O);nt(dt.x,dt.y,u+st)}for(let it=0,et=D.length;it<et;it++){const dt=D[it];J=ut[it];for(let Dt=0,Ft=dt.length;Dt<Ft;Dt++){const I=W(dt[Dt],J[Dt],O);M?nt(I.x,I.y+b[h-1].y,b[h-1].x+st):nt(I.x,I.y,u+st)}}}K(),Q();function K(){const B=o.length/3;if(p){let Y=0,st=V*Y;for(let O=0;O<St;O++){const it=lt[O];at(it[2]+st,it[1]+st,it[0]+st)}Y=h+g*2,st=V*Y;for(let O=0;O<St;O++){const it=lt[O];at(it[0]+st,it[1]+st,it[2]+st)}}else{for(let Y=0;Y<St;Y++){const st=lt[Y];at(st[2],st[1],st[0])}for(let Y=0;Y<St;Y++){const st=lt[Y];at(st[0]+V*h,st[1]+V*h,st[2]+V*h)}}i.addGroup(B,o.length/3-B,0)}function Q(){const B=o.length/3;let Y=0;xt(X,Y),Y+=X.length;for(let st=0,O=D.length;st<O;st++){const it=D[st];xt(it,Y),Y+=it.length}i.addGroup(B,o.length/3-B,1)}function xt(B,Y){let st=B.length;for(;--st>=0;){const O=st;let it=st-1;it<0&&(it=B.length-1);for(let et=0,dt=h+g*2;et<dt;et++){const Dt=V*et,Ft=V*(et+1),I=Y+O+Dt,E=Y+it+Dt,q=Y+it+Ft,ct=Y+O+Ft;Rt(I,E,q,ct)}}}function nt(B,Y,st){l.push(B),l.push(Y),l.push(st)}function at(B,Y,st){Xt(B),Xt(Y),Xt(st);const O=o.length/3,it=v.generateTopUV(i,o,O-3,O-2,O-1);N(it[0]),N(it[1]),N(it[2])}function Rt(B,Y,st,O){Xt(B),Xt(Y),Xt(O),Xt(Y),Xt(st),Xt(O);const it=o.length/3,et=v.generateSideWallUV(i,o,it-6,it-3,it-2,it-1);N(et[0]),N(et[1]),N(et[3]),N(et[1]),N(et[2]),N(et[3])}function Xt(B){o.push(l[B*3+0]),o.push(l[B*3+1]),o.push(l[B*3+2])}function N(B){s.push(B.x),s.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $p(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const c=e[t.shapes[s]];i.push(c)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Yr[o.type]().fromJSON(o)),new ei(i,t.options)}}const qp={generateTopUV:function(n,t,e,i,o){const s=t[e*3],a=t[e*3+1],c=t[i*3],l=t[i*3+1],d=t[o*3],h=t[o*3+1];return[new Ct(s,a),new Ct(c,l),new Ct(d,h)]},generateSideWallUV:function(n,t,e,i,o,s){const a=t[e*3],c=t[e*3+1],l=t[e*3+2],d=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[o*3],m=t[o*3+1],_=t[o*3+2],x=t[s*3],g=t[s*3+1],f=t[s*3+2];return Math.abs(c-h)<Math.abs(a-d)?[new Ct(a,1-l),new Ct(d,1-u),new Ct(p,1-_),new Ct(x,1-f)]:[new Ct(c,1-l),new Ct(h,1-u),new Ct(m,1-_),new Ct(g,1-f)]}};function $p(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class li extends aa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class An extends $e{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:o},e=Math.floor(e),o=ue(o,0,Math.PI*2);const s=[],a=[],c=[],l=[],d=[],h=1/e,u=new U,p=new Ct,m=new U,_=new U,x=new U;let g=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-g,m.z=f*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-g,m.z=f*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(_)}for(let v=0;v<=e;v++){const b=i+v*h*o,M=Math.sin(b),A=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),p.x=v/e,p.y=T/(t.length-1),c.push(p.x,p.y);const C=l[3*T+0]*M,R=l[3*T+1],y=l[3*T+0]*A;d.push(C,R,y)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){const M=b+v*t.length,A=M,T=M+t.length,C=M+t.length+1,R=M+1;s.push(A,T,R),s.push(C,R,T)}this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(c,2)),this.setAttribute("normal",new he(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.points,t.segments,t.phiStart,t.phiLength)}}class yn extends $e{constructor(t=1,e=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:o};const s=t/2,a=e/2,c=Math.floor(i),l=Math.floor(o),d=c+1,h=l+1,u=t/c,p=e/l,m=[],_=[],x=[],g=[];for(let f=0;f<h;f++){const v=f*p-a;for(let b=0;b<d;b++){const M=b*u-s;_.push(M,-v,0),x.push(0,0,1),g.push(b/c),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<c;v++){const b=v+d*f,M=v+d*(f+1),A=v+1+d*(f+1),T=v+1+d*f;m.push(b,M,T),m.push(M,A,T)}this.setIndex(m),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Zi extends $e{constructor(t=new Mn([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],o=[],s=[],a=[];let c=0,l=0;if(Array.isArray(t)===!1)d(t);else for(let h=0;h<t.length;h++)d(t[h]),this.addGroup(c,l,h),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(s,3)),this.setAttribute("uv",new he(a,2));function d(h){const u=o.length/3,p=h.extractPoints(e);let m=p.shape;const _=p.holes;Ci.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,f=_.length;g<f;g++){const v=_[g];Ci.isClockWise(v)===!0&&(_[g]=v.reverse())}const x=Ci.triangulateShape(m,_);for(let g=0,f=_.length;g<f;g++){const v=_[g];m=m.concat(v)}for(let g=0,f=m.length;g<f;g++){const v=m[g];o.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let g=0,f=x.length;g<f;g++){const v=x[g],b=v[0]+u,M=v[1]+u,A=v[2]+u;i.push(b,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zp(e,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const a=e[t.shapes[o]];i.push(a)}return new Zi(i,t.curveSegments)}}function Zp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const o=n[e];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t}class oe extends $e{constructor(t=1,e=32,i=16,o=0,s=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:o,phiLength:s,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+c,Math.PI);let d=0;const h=[],u=new U,p=new U,m=[],_=[],x=[],g=[];for(let f=0;f<=i;f++){const v=[],b=f/i;let M=0;f===0&&a===0?M=.5/e:f===i&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(o+T*s)*Math.sin(a+b*c),u.y=t*Math.cos(a+b*c),u.z=t*Math.sin(o+T*s)*Math.sin(a+b*c),_.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(T+M,1-b),v.push(d++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){const b=h[f][v+1],M=h[f][v],A=h[f+1][v],T=h[f+1][v+1];(f!==0||a>0)&&m.push(b,M,T),(f!==i-1||l<Math.PI)&&m.push(M,A,T)}this.setIndex(m),this.setAttribute("position",new he(_,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xe extends $e{constructor(t=1,e=.4,i=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:o,arc:s},i=Math.floor(i),o=Math.floor(o);const a=[],c=[],l=[],d=[],h=new U,u=new U,p=new U;for(let m=0;m<=i;m++)for(let _=0;_<=o;_++){const x=_/o*s,g=m/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),d.push(_/o),d.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=o;_++){const x=(o+1)*m+_-1,g=(o+1)*(m-1)+_-1,f=(o+1)*(m-1)+_,v=(o+1)*m+_;a.push(x,g,v),a.push(g,f,v)}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wn extends $e{constructor(t=new Rh(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:o,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const c=new U,l=new U,d=new Ct;let h=new U;const u=[],p=[],m=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(m,2));function x(){for(let b=0;b<e;b++)g(b);g(s===!1?e:0),v(),f()}function g(b){h=t.getPointAt(b/e,h);const M=a.normals[b],A=a.binormals[b];for(let T=0;T<=o;T++){const C=T/o*Math.PI*2,R=Math.sin(C),y=-Math.cos(C);l.x=y*M.x+R*A.x,l.y=y*M.y+R*A.y,l.z=y*M.z+R*A.z,l.normalize(),p.push(l.x,l.y,l.z),c.x=h.x+i*l.x,c.y=h.y+i*l.y,c.z=h.z+i*l.z,u.push(c.x,c.y,c.z)}}function f(){for(let b=1;b<=e;b++)for(let M=1;M<=o;M++){const A=(o+1)*(b-1)+(M-1),T=(o+1)*b+(M-1),C=(o+1)*b+M,R=(o+1)*(b-1)+M;_.push(A,T,R),_.push(T,C,R)}}function v(){for(let b=0;b<=e;b++)for(let M=0;M<=o;M++)d.x=b/e,d.y=M/o,m.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wn(new Yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class wt extends bo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ee extends wt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class jp extends bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jp extends bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ja={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Kp{constructor(t,e,i){const o=this;let s=!1,a=0,c=0,l;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,s===!1&&o.onStart!==void 0&&o.onStart(h,a,c),s=!0},this.itemEnd=function(h){a++,o.onProgress!==void 0&&o.onProgress(h,a,c),a===c&&(s=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(h){o.onError!==void 0&&o.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return d.push(h,u),this},this.removeHandler=function(h){const u=d.indexOf(h);return u!==-1&&d.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=d.length;u<p;u+=2){const m=d[u],_=d[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Nh=new Kp;class $l{constructor(t){this.manager=t!==void 0?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(o,s){i.load(t,o,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ho=new WeakMap;class Yp extends $l{constructor(t){super(t)}load(t,e,i,o){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Ja.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Ho.get(a);u===void 0&&(u=[],Ho.set(a,u)),u.push({onLoad:e,onError:o})}return a}const c=Ws("img");function l(){h(),e&&e(this);const u=Ho.get(this)||[];for(let p=0;p<u.length;p++){const m=u[p];m.onLoad&&m.onLoad(this)}Ho.delete(this),s.manager.itemEnd(t)}function d(u){h(),o&&o(u),Ja.remove(`image:${t}`);const p=Ho.get(this)||[];for(let m=0;m<p.length;m++){const _=p[m];_.onError&&_.onError(u)}Ho.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",d,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Ja.add(`image:${t}`,c),s.manager.itemStart(t),c.src=t,c}}class Zl extends $l{constructor(t){super(t)}load(t,e,i,o){const s=new an,a=new Yp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){s.image=c,s.needsUpdate=!0,e!==void 0&&e(s)},i,o),s}}class tr extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qp extends tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new Ne,id=new U,od=new U;class jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tm extends jl{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ss*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class em extends tr{constructor(t,e,i=0,o=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=i,this.angle=o,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new tm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const sd=new Ne,Ts=new U,Ya=new U;class nm extends jl{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,o=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ts),Ya.copy(i.position),Ya.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ya),i.updateMatrixWorld(),o.makeTranslation(-Ts.x,-Ts.y,-Ts.z),sd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd,i.coordinateSystem,i.reversedDepth)}}class ca extends tr{constructor(t,e,i=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=o,this.shadow=new nm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Fh extends vh{constructor(t=-1,e=1,i=1,o=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=o,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,o,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-t,a=i+t,c=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class im extends jl{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new im}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class om extends tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class sm extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const rd=new Ne;class Kl{constructor(t,e,i=0,o=1/0){this.ray=new Qs(t,e),this.near=i,this.far=o,this.camera=null,this.layers=new kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,i=[]){return ul(t,this,i,e),i.sort(ad),i}intersectObjects(t,e=!0,i=[]){for(let o=0,s=t.length;o<s;o++)ul(t[o],this,i,e);return i.sort(ad),i}}function ad(n,t){return n.distance-t.distance}function ul(n,t,e,i){let o=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(o=!1),o===!0&&i===!0){const s=n.children;for(let a=0,c=s.length;a<c;a++)ul(s[a],t,e,!0)}}class cd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rm extends mp{constructor(t=10,e=10,i=4473924,o=8947848){i=new Yt(i),o=new Yt(o);const s=e/2,a=t/e,c=t/2,l=[],d=[];for(let p=0,m=0,_=-c;p<=e;p++,_+=a){l.push(-c,0,_,c,0,_),l.push(_,0,-c,_,0,c);const x=p===s?i:o;x.toArray(d,m),m+=3,x.toArray(d,m),m+=3,x.toArray(d,m),m+=3,x.toArray(d,m),m+=3}const h=new $e;h.setAttribute("position",new he(l,3)),h.setAttribute("color",new he(d,3));const u=new wh({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class am extends yo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ld(n,t,e,i){const o=cm(i);switch(e){case ah:return n*t;case Ul:return n*t/o.components*o.byteLength;case Nl:return n*t/o.components*o.byteLength;case lh:return n*t*2/o.components*o.byteLength;case Fl:return n*t*2/o.components*o.byteLength;case ch:return n*t*3/o.components*o.byteLength;case Yn:return n*t*4/o.components*o.byteLength;case Ol:return n*t*4/o.components*o.byteLength;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:case zc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Oc:return Math.max(n,8)*Math.max(t,8)/2;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nl:case il:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case al:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(n){switch(n){case fi:case ih:return{byteLength:1,components:1};case ks:case oh:case Ys:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case _o:case Dl:case ri:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);function Oh(){let n=null,t=!1,e=null,i=null;function o(s,a){e(s,a),i=n.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(o),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function lm(n){const t=new WeakMap;function e(c,l){const d=c.array,h=c.usage,u=d.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,d,h),c.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,d){const h=l.array,u=l.updateRanges;if(n.bindBuffer(d,c),u.length===0)n.bufferSubData(d,0,h);else{u.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<u.length;m++){const _=u[p],x=u[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,u[p]=x)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){const x=u[m];n.bufferSubData(d,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=t.get(c);if(d===void 0)t.set(c,e(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:o,remove:s,update:a}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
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
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,c1=`struct PhysicalMaterial {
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
}`,l1=`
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,M1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`#include <common>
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
}`,g2=`#if DEPTH_PACKING == 3200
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
}`,_2=`#define DISTANCE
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
}`,x2=`#define DISTANCE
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`uniform float scale;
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
}`,w2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,b2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,T2=`#define LAMBERT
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
}`,A2=`#define MATCAP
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
}`,C2=`#define MATCAP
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
}`,R2=`#define NORMAL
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
}`,P2=`#define NORMAL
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
}`,D2=`#define PHONG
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
}`,I2=`#define PHONG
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
}`,L2=`#define STANDARD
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
}`,U2=`#define STANDARD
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
}`,N2=`#define TOON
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
}`,F2=`#define TOON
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
}`,O2=`uniform float size;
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
}`,z2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,H2=`uniform float rotation;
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
}`,V2=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:dm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:vm,begin_vertex:Mm,beginnormal_vertex:ym,bsdfs:wm,iridescence_fragment:Sm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Pm,color_pars_vertex:Dm,color_vertex:Im,common:Lm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:zm,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:Hm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n1,envmap_vertex:qm,fog_vertex:$m,fog_pars_vertex:Zm,fog_fragment:jm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Ym,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t1,lights_pars_begin:e1,lights_toon_fragment:i1,lights_toon_pars_fragment:o1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:a1,lights_physical_pars_fragment:c1,lights_fragment_begin:l1,lights_fragment_maps:d1,lights_fragment_end:h1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:_1,map_particle_fragment:x1,map_particle_pars_fragment:v1,metalnessmap_fragment:M1,metalnessmap_pars_fragment:y1,morphinstance_vertex:w1,morphcolor_vertex:S1,morphnormal_vertex:b1,morphtarget_pars_vertex:E1,morphtarget_vertex:T1,normal_fragment_begin:A1,normal_fragment_maps:C1,normal_pars_fragment:R1,normal_pars_vertex:P1,normal_vertex:D1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:F1,opaque_fragment:O1,packing:z1,premultiplied_alpha_fragment:B1,project_vertex:k1,dithering_fragment:H1,dithering_pars_fragment:V1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:$1,shadowmask_pars_fragment:Z1,skinbase_vertex:j1,skinning_pars_vertex:J1,skinning_vertex:K1,skinnormal_vertex:Y1,specularmap_fragment:Q1,specularmap_pars_fragment:t2,tonemapping_fragment:e2,tonemapping_pars_fragment:n2,transmission_fragment:i2,transmission_pars_fragment:o2,uv_pars_fragment:s2,uv_pars_vertex:r2,uv_vertex:a2,worldpos_vertex:c2,background_vert:l2,background_frag:d2,backgroundCube_vert:h2,backgroundCube_frag:u2,cube_vert:f2,cube_frag:p2,depth_vert:m2,depth_frag:g2,distanceRGBA_vert:_2,distanceRGBA_frag:x2,equirect_vert:v2,equirect_frag:M2,linedashed_vert:y2,linedashed_frag:w2,meshbasic_vert:S2,meshbasic_frag:b2,meshlambert_vert:E2,meshlambert_frag:T2,meshmatcap_vert:A2,meshmatcap_frag:C2,meshnormal_vert:R2,meshnormal_frag:P2,meshphong_vert:D2,meshphong_frag:I2,meshphysical_vert:L2,meshphysical_frag:U2,meshtoon_vert:N2,meshtoon_frag:F2,points_vert:O2,points_frag:z2,shadow_vert:B2,shadow_frag:k2,sprite_vert:H2,sprite_frag:V2},Zt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},oi={basic:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:xn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:xn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:xn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:xn([Zt.points,Zt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:xn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:xn([Zt.common,Zt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:xn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:xn([Zt.sprite,Zt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:xn([Zt.common,Zt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:xn([Zt.lights,Zt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};oi.physical={uniforms:xn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Pr={r:0,b:0,g:0},so=new ni,G2=new Ne;function W2(n,t,e,i,o,s,a){const c=new Yt(0);let l=s===!0?0:1,d,h,u=null,p=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1;const A=_(b);A===null?f(c,l):A&&A.isColor&&(f(A,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,M){const A=_(M);A&&(A.isCubeTexture||A.mapping===ra)?(h===void 0&&(h=new Z(new De(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:rs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),so.copy(M.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(so)),h.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Oe,(u!==A||p!==A.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,p=A.version,m=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new Z(new yn(2,2),new Li({name:"BackgroundMaterial",uniforms:rs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.toneMapped=Ce.getTransfer(A.colorSpace)!==Oe,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,u=A,p=A.version,m=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null))}function f(b,M){b.getRGB(Pr,_h(n)),i.buffers.color.setClear(Pr.r,Pr.g,Pr.b,M,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return c},setClearColor:function(b,M=1){c.set(b),l=M,f(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(c,l)},render:x,addToRenderList:g,dispose:v}}function X2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=p(null);let s=o,a=!1;function c(S,D,z,L,F){let X=!1;const W=u(L,z,D);s!==W&&(s=W,d(s.object)),X=m(S,L,z,F),X&&_(S,L,z,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(S,D,z,L),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function d(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,z){const L=z.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let X=F[D.id];X===void 0&&(X={},F[D.id]=X);let W=X[L];return W===void 0&&(W=p(l()),X[L]=W),W}function p(S){const D=[],z=[],L=[];for(let F=0;F<e;F++)D[F]=0,z[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:S,attributes:{},index:null}}function m(S,D,z,L){const F=s.attributes,X=D.attributes;let W=0;const V=z.getAttributes();for(const j in V)if(V[j].location>=0){const ut=F[j];let J=X[j];if(J===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),ut===void 0||ut.attribute!==J||J&&ut.data!==J.data)return!0;W++}return s.attributesNum!==W||s.index!==L}function _(S,D,z,L){const F={},X=D.attributes;let W=0;const V=z.getAttributes();for(const j in V)if(V[j].location>=0){let ut=X[j];ut===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor));const J={};J.attribute=ut,ut&&ut.data&&(J.data=ut.data),F[j]=J,W++}s.attributes=F,s.attributesNum=W,s.index=L}function x(){const S=s.newAttributes;for(let D=0,z=S.length;D<z;D++)S[D]=0}function g(S){f(S,0)}function f(S,D){const z=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;z[S]=1,L[S]===0&&(n.enableVertexAttribArray(S),L[S]=1),F[S]!==D&&(n.vertexAttribDivisor(S,D),F[S]=D)}function v(){const S=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==S[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function b(S,D,z,L,F,X,W){W===!0?n.vertexAttribIPointer(S,D,z,F,X):n.vertexAttribPointer(S,D,z,L,F,X)}function M(S,D,z,L){x();const F=L.attributes,X=z.getAttributes(),W=D.defaultAttributeValues;for(const V in X){const j=X[V];if(j.location>=0){let rt=F[V];if(rt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ut=rt.normalized,J=rt.itemSize,ft=t.get(rt);if(ft===void 0)continue;const lt=ft.buffer,St=ft.type,ot=ft.bytesPerElement,K=St===n.INT||St===n.UNSIGNED_INT||rt.gpuType===Dl;if(rt.isInterleavedBufferAttribute){const Q=rt.data,xt=Q.stride,nt=rt.offset;if(Q.isInstancedInterleavedBuffer){for(let at=0;at<j.locationSize;at++)f(j.location+at,Q.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<j.locationSize;at++)g(j.location+at);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let at=0;at<j.locationSize;at++)b(j.location+at,J/j.locationSize,St,ut,xt*ot,(nt+J/j.locationSize*at)*ot,K)}else{if(rt.isInstancedBufferAttribute){for(let Q=0;Q<j.locationSize;Q++)f(j.location+Q,rt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Q=0;Q<j.locationSize;Q++)g(j.location+Q);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Q=0;Q<j.locationSize;Q++)b(j.location+Q,J/j.locationSize,St,ut,J*ot,J/j.locationSize*Q*ot,K)}}else if(W!==void 0){const ut=W[V];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(j.location,ut);break;case 3:n.vertexAttrib3fv(j.location,ut);break;case 4:n.vertexAttrib4fv(j.location,ut);break;default:n.vertexAttrib1fv(j.location,ut)}}}}v()}function A(){R();for(const S in i){const D=i[S];for(const z in D){const L=D[z];for(const F in L)h(L[F].object),delete L[F];delete D[z]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const z in D){const L=D[z];for(const F in L)h(L[F].object),delete L[F];delete D[z]}delete i[S.id]}function C(S){for(const D in i){const z=i[D];if(z[S.id]===void 0)continue;const L=z[S.id];for(const F in L)h(L[F].object),delete L[F];delete z[S.id]}}function R(){y(),a=!0,s!==o&&(s=o,d(s.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:R,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function q2(n,t,e){let i;function o(d){i=d}function s(d,h){n.drawArrays(i,d,h),e.update(h,i,1)}function a(d,h,u){u!==0&&(n.drawArraysInstanced(i,d,h,u),e.update(h,i,u))}function c(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,i,1)}function l(d,h,u,p){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<d.length;_++)a(d[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,h,0,p,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*p[x];e.update(_,i,1)}}this.setMode=o,this.render=s,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function $2(n,t,e,i){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");o=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(C){return!(C!==Yn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(C){const R=C===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==fi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ri&&!R)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const h=l(d);h!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:A,maxSamples:T}}function Z2(n){const t=this;let e=null,i=0,o=!1,s=!1;const a=new Vi,c=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||i!==0||o;return o=p,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!o||_===null||_.length===0||s&&!g)s?h(null):d();else{const v=s?0:i,b=v*4;let M=f.clippingState||null;l.value=M,M=h(_,p,b,m);for(let A=0;A!==b;++A)M[A]=e[A];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,m,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const f=m+x*4,v=p.matrixWorldInverse;c.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,M=m;b!==x;++b,M+=4)a.copy(u[b]).applyMatrix4(v,c),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function j2(n){let t=new WeakMap;function e(a,c){return c===Ic?a.mapping=ns:c===Lc&&(a.mapping=is),a}function i(a){if(a&&a.isTexture){const c=a.mapping;if(c===Ic||c===Lc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const d=new ap(l.height);return d.fromEquirectangularTexture(n,a),t.set(a,d),a.addEventListener("dispose",o),e(d.texture,a.mapping)}else return null}}return a}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const qo=4,dd=[.125,.215,.35,.446,.526,.582],ho=20,Qa=new Fh,hd=new Yt;let tc=null,ec=0,nc=0,ic=!1;const ao=(1+Math.sqrt(5))/2,Vo=1/ao,ud=[new U(-ao,Vo,0),new U(ao,Vo,0),new U(-Vo,0,ao),new U(Vo,0,ao),new U(0,ao,-Vo),new U(0,ao,Vo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],J2=new U;class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,o=100,s={}){const{size:a=256,position:c=J2}=s;tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,o,l,c),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tc,ec,nc),this._renderer.xr.enabled=ic,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tc=this._renderer.getRenderTarget(),ec=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ys,format:Yn,colorSpace:os,depthBuffer:!1},o=fd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K2(s)),this._blurMaterial=Y2(s,t,e)}return o}_compileMaterial(t){const e=new Z(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,i,o,s){const l=new Tn(90,1,e,i),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(hd),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null));const x=new fs({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Z(new De,x);let f=!1;const v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,f=!0):(x.color.copy(hd),f=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,d[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[b],s.y,s.z)):M===1?(l.up.set(0,0,d[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[b],s.z)):(l.up.set(0,d[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[b]));const A=this._cubeSize;Dr(o,M*A,b>2?A:0,A,A),u.setRenderTarget(o),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=p,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,o=t.mapping===ns||t.mapping===is;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());const s=o?this._cubemapMaterial:this._equirectMaterial,a=new Z(this._lodPlanes[0],s),c=s.uniforms;c.envMap.value=t;const l=this._cubeSize;Dr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Qa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),c=ud[(o-s-1)%ud.length];this._blur(t,s-1,s,a,c)}e.autoClear=i}_blur(t,e,i,o,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,o,"latitudinal",s),this._halfBlur(a,t,i,i,o,"longitudinal",s)}_halfBlur(t,e,i,o,s,a,c){const l=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Z(this._lodPlanes[o],d),p=d.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ho-1),x=s/_,g=isFinite(s)?1+Math.floor(h*x):ho;g>ho&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ho}`);const f=[];let v=0;for(let C=0;C<ho;++C){const R=C/x,y=Math.exp(-R*R/2);f.push(y),C===0?v+=y:C<g&&(v+=2*y)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",c&&(p.poleAxis.value=c);const{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-i;const M=this._sizeLods[o],A=3*M*(o>b-qo?o-b+qo:0),T=4*(this._cubeSize-M);Dr(e,A,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Qa)}}function K2(n){const t=[],e=[],i=[];let o=n;const s=n-qo+1+dd.length;for(let a=0;a<s;a++){const c=Math.pow(2,o);e.push(c);let l=1/c;a>n-qo?l=dd[a-n+qo-1]:a===0&&(l=0),i.push(l);const d=1/(c-2),h=-d,u=1+d,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,x=3,g=2,f=1,v=new Float32Array(x*_*m),b=new Float32Array(g*_*m),M=new Float32Array(f*_*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,R=T>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(y,x*_*T),b.set(p,g*_*T);const S=[T,T,T,T,T,T];M.set(S,f*_*T)}const A=new $e;A.setAttribute("position",new Fn(v,x)),A.setAttribute("uv",new Fn(b,g)),A.setAttribute("faceIndex",new Fn(M,f)),t.push(A),o>qo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fd(n,t,e){const i=new xo(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dr(n,t,e,i,o){n.viewport.set(t,e,i,o),n.scissor.set(t,e,i,o)}function Y2(n,t,e){const i=new Float32Array(ho),o=new U(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:ho,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function pd(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function md(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function Q2(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){const l=c.mapping,d=l===Ic||l===Lc,h=l===ns||l===is;if(d||h){let u=t.get(c);const p=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return e===null&&(e=new fl(n)),u=d?e.fromEquirectangular(c,u):e.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{const m=c.image;return d&&m&&m.height>0||h&&m&&o(m)?(e===null&&(e=new fl(n)),u=d?e.fromEquirectangular(c):e.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",s),u.texture):null}}}return c}function o(c){let l=0;const d=6;for(let h=0;h<d;h++)c[h]!==void 0&&l++;return l===d}function s(c){const l=c.target;l.removeEventListener("dispose",s);const d=t.get(l);d!==void 0&&(t.delete(l),d.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function tg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return t[i]=o,o}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const o=e(i);return o===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function eg(n,t,e,i){const o={},s=new WeakMap;function a(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete o[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(u,p){return o[p.id]===!0||(p.addEventListener("dispose",a),o[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const m in p)t.update(p[m],n.ARRAY_BUFFER)}function d(u){const p=[],m=u.index,_=u.attributes.position;let x=0;if(m!==null){const v=m.array;x=m.version;for(let b=0,M=v.length;b<M;b+=3){const A=v[b+0],T=v[b+1],C=v[b+2];p.push(A,T,T,C,C,A)}}else if(_!==void 0){const v=_.array;x=_.version;for(let b=0,M=v.length/3-1;b<M;b+=3){const A=b+0,T=b+1,C=b+2;p.push(A,T,T,C,C,A)}}else return;const g=new(uh(p)?gh:mh)(p,1);g.version=x;const f=s.get(u);f&&t.remove(f),s.set(u,g)}function h(u){const p=s.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&d(u)}else d(u);return s.get(u)}return{get:c,update:l,getWireframeAttribute:h}}function ng(n,t,e){let i;function o(p){i=p}let s,a;function c(p){s=p.type,a=p.bytesPerElement}function l(p,m){n.drawElements(i,m,s,p*a),e.update(m,i,1)}function d(p,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,p*a,_),e.update(m,i,_))}function h(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,_);let g=0;for(let f=0;f<_;f++)g+=m[f];e.update(g,i,1)}function u(p,m,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)d(p[f]/a,m[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,x,0,_);let f=0;for(let v=0;v<_;v++)f+=m[v]*x[v];e.update(f,i,1)}}this.setMode=o,this.setIndex=c,this.render=l,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ig(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(s/3);break;case n.LINES:e.lines+=c*(s/2);break;case n.LINE_STRIP:e.lines+=c*(s-1);break;case n.LINE_LOOP:e.lines+=c*s;break;case n.POINTS:e.points+=c*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:i}}function og(n,t,e){const i=new WeakMap,o=new Be;function s(a,c,l){const d=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(c);if(p===void 0||p.count!==u){let S=function(){R.dispose(),i.delete(c),c.removeEventListener("dispose",S)};var m=S;p!==void 0&&p.texture.dispose();const _=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],v=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let A=c.attributes.position.count*M,T=1;A>t.maxTextureSize&&(T=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*T*4*u),R=new fh(C,A,T,u);R.type=ri,R.needsUpdate=!0;const y=M*4;for(let D=0;D<u;D++){const z=f[D],L=v[D],F=b[D],X=A*T*4*D;for(let W=0;W<z.count;W++){const V=W*y;_===!0&&(o.fromBufferAttribute(z,W),C[X+V+0]=o.x,C[X+V+1]=o.y,C[X+V+2]=o.z,C[X+V+3]=0),x===!0&&(o.fromBufferAttribute(L,W),C[X+V+4]=o.x,C[X+V+5]=o.y,C[X+V+6]=o.z,C[X+V+7]=0),g===!0&&(o.fromBufferAttribute(F,W),C[X+V+8]=o.x,C[X+V+9]=o.y,C[X+V+10]=o.z,C[X+V+11]=F.itemSize===4?o.w:1)}}p={count:u,texture:R,size:new Ct(A,T)},i.set(c,p),c.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let _=0;for(let g=0;g<d.length;g++)_+=d[g];const x=c.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",d)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function sg(n,t,e,i){let o=new WeakMap;function s(l){const d=i.render.frame,h=l.geometry,u=t.get(l,h);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==d&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;o.get(p)!==d&&(p.update(),o.set(p,d))}return u}function a(){o=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:a}}const zh=new an,gd=new bh(1,1),Bh=new fh,kh=new Xf,Hh=new Mh,_d=[],xd=[],vd=new Float32Array(16),Md=new Float32Array(9),yd=new Float32Array(4);function ps(n,t,e){const i=n[0];if(i<=0||i>0)return n;const o=t*e;let s=_d[o];if(s===void 0&&(s=new Float32Array(o),_d[o]=s),t!==0){i.toArray(s,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(s,c)}return s}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function la(n,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;yd.set(i),n.uniformMatrix2fv(this.addr,!1,yd),sn(e,i)}}function hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),sn(e,i)}}function ug(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(on(e,i))return;vd.set(i),n.uniformMatrix4fv(this.addr,!1,vd),sn(e,i)}}function fg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function _g(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function yg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(gd.compareFunction=hh,s=gd):s=zh,e.setTexture2D(t||s,o)}function wg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture3D(t||kh,o)}function Sg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTextureCube(t||Hh,o)}function bg(n,t,e){const i=this.cache,o=e.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),e.setTexture2DArray(t||Bh,o)}function Eg(n){switch(n){case 5126:return rg;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return dg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}function Tg(n,t){n.uniform1fv(this.addr,t)}function Ag(n,t){const e=ps(t,this.size,2);n.uniform2fv(this.addr,e)}function Cg(n,t){const e=ps(t,this.size,3);n.uniform3fv(this.addr,e)}function Rg(n,t){const e=ps(t,this.size,4);n.uniform4fv(this.addr,e)}function Pg(n,t){const e=ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Dg(n,t){const e=ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ig(n,t){const e=ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lg(n,t){n.uniform1iv(this.addr,t)}function Ug(n,t){n.uniform2iv(this.addr,t)}function Ng(n,t){n.uniform3iv(this.addr,t)}function Fg(n,t){n.uniform4iv(this.addr,t)}function Og(n,t){n.uniform1uiv(this.addr,t)}function zg(n,t){n.uniform2uiv(this.addr,t)}function Bg(n,t){n.uniform3uiv(this.addr,t)}function kg(n,t){n.uniform4uiv(this.addr,t)}function Hg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture2D(t[a]||zh,s[a])}function Vg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture3D(t[a]||kh,s[a])}function Gg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTextureCube(t[a]||Hh,s[a])}function Wg(n,t,e){const i=this.cache,o=t.length,s=la(e,o);on(i,s)||(n.uniform1iv(this.addr,s),sn(i,s));for(let a=0;a!==o;++a)e.setTexture2DArray(t[a]||Bh,s[a])}function Xg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Dg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return zg;case 36295:return Bg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}class qg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}}class $g{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}}class Zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const o=this.seq;for(let s=0,a=o.length;s!==a;++s){const c=o[s];c.setValue(t,e[c.id],i)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function wd(n,t){n.seq.push(t),n.map[t.id]=t}function jg(n,t,e){const i=n.name,o=i.length;for(oc.lastIndex=0;;){const s=oc.exec(i),a=oc.lastIndex;let c=s[1];const l=s[2]==="]",d=s[3];if(l&&(c=c|0),d===void 0||d==="["&&a+2===o){wd(e,d===void 0?new qg(c,n,t):new $g(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new Zg(c),wd(e,u)),e=u}}}class Gr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=t.getActiveUniform(e,o),a=t.getUniformLocation(e,s.name);jg(s,a,this)}}setValue(t,e,i,o){const s=this.map[e];s!==void 0&&s.setValue(t,i,o)}setOptional(t,e,i){const o=e[i];o!==void 0&&this.setValue(t,i,o)}static upload(t,e,i,o){for(let s=0,a=e.length;s!==a;++s){const c=e[s],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,o)}}static seqWithValue(t,e){const i=[];for(let o=0,s=t.length;o!==s;++o){const a=t[o];a.id in e&&i.push(a)}return i}}function Sd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Jg=37297;let Kg=0;function Yg(n,t){const e=n.split(`
`),i=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=o;a<s;a++){const c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}const bd=new fe;function Qg(n){Ce._getMatrix(bd,Ce.workingColorSpace,n);const t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Zr:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ed(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Yg(n.getShaderSource(t),c)}else return s}function t_(n,t){const e=Qg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e_(n,t){let e;switch(t){case of:e="Linear";break;case sf:e="Reinhard";break;case rf:e="Cineon";break;case af:e="ACESFilmic";break;case lf:e="AgX";break;case df:e="Neutral";break;case cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new U;function n_(){Ce.getLuminanceCoefficients(Ir);const n=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function o_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(t,o),a=s.name;let c=1;s.type===n.FLOAT_MAT2&&(c=2),s.type===n.FLOAT_MAT3&&(c=3),s.type===n.FLOAT_MAT4&&(c=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function Ps(n){return n!==""}function Td(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ad(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(r_,c_)}const a_=new Map;function c_(n,t){let e=pe[t];if(e===void 0){const i=a_.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(l_,d_)}function d_(n,t,e,i){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Rd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function h_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function p_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case ef:t="ENVMAP_BLENDING_MIX";break;case nf:t="ENVMAP_BLENDING_ADD";break}return t}function m_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function g_(n,t,e,i){const o=n.getContext(),s=e.defines;let a=e.vertexShader,c=e.fragmentShader;const l=h_(e),d=u_(e),h=f_(e),u=p_(e),p=m_(e),m=i_(e),_=o_(s),x=o.createProgram();let g,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ps).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ps).join(`
`),f.length>0&&(f+=`
`)):(g=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),f=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Pi?e_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,t_("linearToOutputTexel",e.outputColorSpace),n_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ps).join(`
`)),a=pl(a),a=Td(a,e),a=Ad(a,e),c=pl(c),c=Td(c,e),c=Ad(c,e),a=Cd(a),c=Cd(c),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===E0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===E0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=v+g+a,M=v+f+c,A=Sd(o,o.VERTEX_SHADER,b),T=Sd(o,o.FRAGMENT_SHADER,M);o.attachShader(x,A),o.attachShader(x,T),e.index0AttributeName!==void 0?o.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function C(D){if(n.debug.checkShaderErrors){const z=o.getProgramInfoLog(x)||"",L=o.getShaderInfoLog(A)||"",F=o.getShaderInfoLog(T)||"",X=z.trim(),W=L.trim(),V=F.trim();let j=!0,rt=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,x,A,T);else{const ut=Ed(o,A,"vertex"),J=Ed(o,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ut+`
`+J)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||V==="")&&(rt=!1);rt&&(D.diagnostics={runnable:j,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:V,prefix:f}})}o.deleteShader(A),o.deleteShader(T),R=new Gr(o,x),y=s_(o,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=o.getProgramParameter(x,Jg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}let __=0;class x_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new v_(t),e.set(t,i)),i}}class v_{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}}function M_(n,t,e,i,o,s,a){const c=new kl,l=new x_,d=new Set,h=[],u=o.logarithmicDepthBuffer,p=o.vertexTextures;let m=o.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return d.add(y),y===0?"uv":`uv${y}`}function g(y,S,D,z,L){const F=z.fog,X=L.geometry,W=y.isMeshStandardMaterial?z.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||W),j=V&&V.mapping===ra?V.image.height:null,rt=_[y.type];y.precision!==null&&(m=o.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,J=ut!==void 0?ut.length:0;let ft=0;X.morphAttributes.position!==void 0&&(ft=1),X.morphAttributes.normal!==void 0&&(ft=2),X.morphAttributes.color!==void 0&&(ft=3);let lt,St,ot,K;if(rt){const te=oi[rt];lt=te.vertexShader,St=te.fragmentShader}else lt=y.vertexShader,St=y.fragmentShader,l.update(y),ot=l.getVertexShaderID(y),K=l.getFragmentShaderID(y);const Q=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,at=L.isBatchedMesh===!0,Rt=!!y.map,Xt=!!y.matcap,N=!!V,B=!!y.aoMap,Y=!!y.lightMap,st=!!y.bumpMap,O=!!y.normalMap,it=!!y.displacementMap,et=!!y.emissiveMap,dt=!!y.metalnessMap,Dt=!!y.roughnessMap,Ft=y.anisotropy>0,I=y.clearcoat>0,E=y.dispersion>0,q=y.iridescence>0,ct=y.sheen>0,bt=y.transmission>0,_t=Ft&&!!y.anisotropyMap,Vt=I&&!!y.clearcoatMap,Nt=I&&!!y.clearcoatNormalMap,qt=I&&!!y.clearcoatRoughnessMap,H=q&&!!y.iridescenceMap,G=q&&!!y.iridescenceThicknessMap,gt=ct&&!!y.sheenColorMap,Pt=ct&&!!y.sheenRoughnessMap,At=!!y.specularMap,It=!!y.specularColorMap,kt=!!y.specularIntensityMap,$=bt&&!!y.transmissionMap,Lt=bt&&!!y.thicknessMap,Ot=!!y.gradientMap,Gt=!!y.alphaMap,vt=y.alphaTest>0,mt=!!y.alphaHash,zt=!!y.extensions;let Wt=Pi;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Wt=n.toneMapping);const $t={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:St,defines:y.defines,customVertexShaderID:ot,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:at,batchingColor:at&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:os,alphaToCoverage:!!y.alphaToCoverage,map:Rt,matcap:Xt,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:j,aoMap:B,lightMap:Y,bumpMap:st,normalMap:O,displacementMap:p&&it,emissiveMap:et,normalMapObjectSpace:O&&y.normalMapType===pf,normalMapTangentSpace:O&&y.normalMapType===dh,metalnessMap:dt,roughnessMap:Dt,anisotropy:Ft,anisotropyMap:_t,clearcoat:I,clearcoatMap:Vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:qt,dispersion:E,iridescence:q,iridescenceMap:H,iridescenceThicknessMap:G,sheen:ct,sheenColorMap:gt,sheenRoughnessMap:Pt,specularMap:At,specularColorMap:It,specularIntensityMap:kt,transmission:bt,transmissionMap:$,thicknessMap:Lt,gradientMap:Ot,opaque:y.transparent===!1&&y.blending===ci&&y.alphaToCoverage===!1,alphaMap:Gt,alphaTest:vt,alphaHash:mt,combine:y.combine,mapUv:Rt&&x(y.map.channel),aoMapUv:B&&x(y.aoMap.channel),lightMapUv:Y&&x(y.lightMap.channel),bumpMapUv:st&&x(y.bumpMap.channel),normalMapUv:O&&x(y.normalMap.channel),displacementMapUv:it&&x(y.displacementMap.channel),emissiveMapUv:et&&x(y.emissiveMap.channel),metalnessMapUv:dt&&x(y.metalnessMap.channel),roughnessMapUv:Dt&&x(y.roughnessMap.channel),anisotropyMapUv:_t&&x(y.anisotropyMap.channel),clearcoatMapUv:Vt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:H&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:G&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(y.sheenRoughnessMap.channel),specularMapUv:At&&x(y.specularMap.channel),specularColorMapUv:It&&x(y.specularColorMap.channel),specularIntensityMapUv:kt&&x(y.specularIntensityMap.channel),transmissionMapUv:$&&x(y.transmissionMap.channel),thicknessMapUv:Lt&&x(y.thicknessMap.channel),alphaMapUv:Gt&&x(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(O||Ft),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(Rt||Gt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ft,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Rt&&y.map.isVideoTexture===!0&&Ce.getTransfer(y.map.colorSpace)===Oe,decodeVideoTextureEmissive:et&&y.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(y.emissiveMap.colorSpace)===Oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=d.has(1),$t.vertexUv2s=d.has(2),$t.vertexUv3s=d.has(3),d.clear(),$t}function f(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(v(S,y),b(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function b(y,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),S.gradientMap&&c.enable(22),y.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reversedDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),y.push(c.mask)}function M(y){const S=_[y.type];let D;if(S){const z=oi[S];D=xh.clone(z.uniforms)}else D=y.uniforms;return D}function A(y,S){let D;for(let z=0,L=h.length;z<L;z++){const F=h[z];if(F.cacheKey===S){D=F,++D.usedTimes;break}}return D===void 0&&(D=new g_(n,S,y,s),h.push(D)),D}function T(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function y_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function o(a,c,l){n.get(a)[c]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:o,dispose:s}}function w_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dd(){const n=[];let t=0;const e=[],i=[],o=[];function s(){t=0,e.length=0,i.length=0,o.length=0}function a(u,p,m,_,x,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function c(u,p,m,_,x,g){const f=a(u,p,m,_,x,g);m.transmission>0?i.push(f):m.transparent===!0?o.push(f):e.push(f)}function l(u,p,m,_,x,g){const f=a(u,p,m,_,x,g);m.transmission>0?i.unshift(f):m.transparent===!0?o.unshift(f):e.unshift(f)}function d(u,p){e.length>1&&e.sort(u||w_),i.length>1&&i.sort(p||Pd),o.length>1&&o.sort(p||Pd)}function h(){for(let u=t,p=n.length;u<p;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:o,init:s,push:c,unshift:l,finish:h,sort:d}}function S_(){let n=new WeakMap;function t(i,o){const s=n.get(i);let a;return s===void 0?(a=new Dd,n.set(i,[a])):o>=s.length?(a=new Dd,s.push(a)):a=s[o],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function b_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function E_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let T_=0;function A_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C_(n){const t=new b_,e=E_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new U);const o=new U,s=new Ne,a=new Ne;function c(d){let h=0,u=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,x=0,g=0,f=0,v=0,b=0,M=0,A=0,T=0,C=0;d.sort(A_);for(let y=0,S=d.length;y<S;y++){const D=d[y],z=D.color,L=D.intensity,F=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*L,u+=z.g*L,p+=z.b*L;else if(D.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(D.sh.coefficients[W],L);C++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,j=e.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,v++}i.directional[m]=W,m++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(L),W.distance=F,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,i.spot[x]=W;const V=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,V.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[x]=V.matrix,D.castShadow){const j=e.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=X,M++}x++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(L),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=W,g++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const V=D.shadow,j=e.get(D);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=W,_++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(L),W.groundColor.copy(D.groundColor).multiplyScalar(L),i.hemi[f]=W,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const R=i.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==A||R.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,R.directionalLength=m,R.pointLength=_,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=A,R.numLightProbes=C,i.version=T_++)}function l(d,h){let u=0,p=0,m=0,_=0,x=0;const g=h.matrixWorldInverse;for(let f=0,v=d.length;f<v;f++){const b=d[f];if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(g),u++}else if(b.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:c,setupView:l,state:i}}function Id(n){const t=new C_(n),e=[],i=[];function o(h){d.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function c(){t.setup(e)}function l(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:a}}function R_(n){let t=new WeakMap;function e(o,s=0){const a=t.get(o);let c;return a===void 0?(c=new Id(n),t.set(o,[c])):s>=a.length?(c=new Id(n),a.push(c)):c=a[s],c}function i(){t=new WeakMap}return{get:e,dispose:i}}const P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function I_(n,t,e){let i=new Vl;const o=new Ct,s=new Ct,a=new Be,c=new jp({depthPacking:ff}),l=new Jp,d={},h=e.maxTextureSize,u={[ui]:pn,[pn]:ui,[Ke]:Ke},p=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:P_,fragmentShader:D_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new $e;_.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Z(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pl;let f=this.type;this.render=function(T,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending($i),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=f!==Si&&this.type===Si,F=f===Si&&this.type!==Si;for(let X=0,W=T.length;X<W;X++){const V=T[X],j=V.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const rt=j.getFrameExtents();if(o.multiply(rt),s.copy(j.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/rt.x),o.x=s.x*rt.x,j.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/rt.y),o.y=s.y*rt.y,j.mapSize.y=s.y)),j.map===null||L===!0||F===!0){const J=this.type!==Si?{minFilter:Nn,magFilter:Nn}:{};j.map!==null&&j.map.dispose(),j.map=new xo(o.x,o.y,J),j.map.texture.name=V.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();const ut=j.getViewportCount();for(let J=0;J<ut;J++){const ft=j.getViewport(J);a.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),z.viewport(a),j.updateMatrices(V,J),i=j.getFrustum(),M(C,R,j.camera,V,this.type)}j.isPointLightShadow!==!0&&this.type===Si&&v(j,R),j.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,D)};function v(T,C){const R=t.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xo(o.x,o.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,R,p,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,R,m,x,null)}function b(T,C,R,y){let S=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?l:c,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=S.uuid,L=C.uuid;let F=d[z];F===void 0&&(F={},d[z]=F);let X=F[L];X===void 0&&(X=S.clone(),F[L]=X,C.addEventListener("dispose",A)),S=X}if(S.visible=C.visible,S.wireframe=C.wireframe,y===Si?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=n.properties.get(S);z.light=R}return S}function M(T,C,R,y,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Si)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const L=t.update(T),F=T.material;if(Array.isArray(F)){const X=L.groups;for(let W=0,V=X.length;W<V;W++){const j=X[W],rt=F[j.materialIndex];if(rt&&rt.visible){const ut=b(T,rt,y,S);T.onBeforeShadow(n,T,C,R,L,ut,j),n.renderBufferDirect(R,null,L,ut,T,j),T.onAfterShadow(n,T,C,R,L,ut,j)}}}else if(F.visible){const X=b(T,F,y,S);T.onBeforeShadow(n,T,C,R,L,X,null),n.renderBufferDirect(R,null,L,X,T,null),T.onAfterShadow(n,T,C,R,L,X,null)}}const z=T.children;for(let L=0,F=z.length;L<F;L++)M(z[L],C,R,y,S)}function A(T){T.target.removeEventListener("dispose",A);for(const R in d){const y=d[R],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const L_={[Ec]:Tc,[Ac]:Pc,[Cc]:Dc,[es]:Rc,[Tc]:Ec,[Pc]:Ac,[Dc]:Cc,[Rc]:es};function U_(n,t){function e(){let $=!1;const Lt=new Be;let Ot=null;const Gt=new Be(0,0,0,0);return{setMask:function(vt){Ot!==vt&&!$&&(n.colorMask(vt,vt,vt,vt),Ot=vt)},setLocked:function(vt){$=vt},setClear:function(vt,mt,zt,Wt,$t){$t===!0&&(vt*=Wt,mt*=Wt,zt*=Wt),Lt.set(vt,mt,zt,Wt),Gt.equals(Lt)===!1&&(n.clearColor(vt,mt,zt,Wt),Gt.copy(Lt))},reset:function(){$=!1,Ot=null,Gt.set(-1,0,0,0)}}}function i(){let $=!1,Lt=!1,Ot=null,Gt=null,vt=null;return{setReversed:function(mt){if(Lt!==mt){const zt=t.get("EXT_clip_control");mt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Lt=mt;const Wt=vt;vt=null,this.setClear(Wt)}},getReversed:function(){return Lt},setTest:function(mt){mt?Q(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(mt){Ot!==mt&&!$&&(n.depthMask(mt),Ot=mt)},setFunc:function(mt){if(Lt&&(mt=L_[mt]),Gt!==mt){switch(mt){case Ec:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case Ac:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Pc:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=mt}},setLocked:function(mt){$=mt},setClear:function(mt){vt!==mt&&(Lt&&(mt=1-mt),n.clearDepth(mt),vt=mt)},reset:function(){$=!1,Ot=null,Gt=null,vt=null,Lt=!1}}}function o(){let $=!1,Lt=null,Ot=null,Gt=null,vt=null,mt=null,zt=null,Wt=null,$t=null;return{setTest:function(te){$||(te?Q(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(te){Lt!==te&&!$&&(n.stencilMask(te),Lt=te)},setFunc:function(te,ge,ve){(Ot!==te||Gt!==ge||vt!==ve)&&(n.stencilFunc(te,ge,ve),Ot=te,Gt=ge,vt=ve)},setOp:function(te,ge,ve){(mt!==te||zt!==ge||Wt!==ve)&&(n.stencilOp(te,ge,ve),mt=te,zt=ge,Wt=ve)},setLocked:function(te){$=te},setClear:function(te){$t!==te&&(n.clearStencil(te),$t=te)},reset:function(){$=!1,Lt=null,Ot=null,Gt=null,vt=null,mt=null,zt=null,Wt=null,$t=null}}}const s=new e,a=new i,c=new o,l=new WeakMap,d=new WeakMap;let h={},u={},p=new WeakMap,m=[],_=null,x=!1,g=null,f=null,v=null,b=null,M=null,A=null,T=null,C=new Yt(0,0,0),R=0,y=!1,S=null,D=null,z=null,L=null,F=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=V>=2);let rt=null,ut={};const J=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),lt=new Be().fromArray(J),St=new Be().fromArray(ft);function ot($,Lt,Ot,Gt){const vt=new Uint8Array(4),mt=n.createTexture();n.bindTexture($,mt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Ot;zt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(Lt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return mt}const K={};K[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),c.setClear(0),Q(n.DEPTH_TEST),a.setFunc(es),st(!1),O(M0),Q(n.CULL_FACE),B($i);function Q($){h[$]!==!0&&(n.enable($),h[$]=!0)}function xt($){h[$]!==!1&&(n.disable($),h[$]=!1)}function nt($,Lt){return u[$]!==Lt?(n.bindFramebuffer($,Lt),u[$]=Lt,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Lt),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function at($,Lt){let Ot=m,Gt=!1;if($){Ot=p.get(Lt),Ot===void 0&&(Ot=[],p.set(Lt,Ot));const vt=$.textures;if(Ot.length!==vt.length||Ot[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,zt=vt.length;mt<zt;mt++)Ot[mt]=n.COLOR_ATTACHMENT0+mt;Ot.length=vt.length,Gt=!0}}else Ot[0]!==n.BACK&&(Ot[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Ot)}function Rt($){return _!==$?(n.useProgram($),_=$,!0):!1}const Xt={[lo]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[Bu]:n.FUNC_REVERSE_SUBTRACT};Xt[ku]=n.MIN,Xt[Hu]=n.MAX;const N={[Vu]:n.ZERO,[Gu]:n.ONE,[Wu]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[Ju]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[bc]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[tf]:n.ONE_MINUS_CONSTANT_ALPHA};function B($,Lt,Ot,Gt,vt,mt,zt,Wt,$t,te){if($===$i){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),$!==Ou){if($!==g||te!==y){if((f!==lo||M!==lo)&&(n.blendEquation(n.FUNC_ADD),f=lo,M=lo),te)switch($){case ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.ONE,n.ONE);break;case y0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case y0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case w0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,b=null,A=null,T=null,C.set(0,0,0),R=0,g=$,y=te}return}vt=vt||Lt,mt=mt||Ot,zt=zt||Gt,(Lt!==f||vt!==M)&&(n.blendEquationSeparate(Xt[Lt],Xt[vt]),f=Lt,M=vt),(Ot!==v||Gt!==b||mt!==A||zt!==T)&&(n.blendFuncSeparate(N[Ot],N[Gt],N[mt],N[zt]),v=Ot,b=Gt,A=mt,T=zt),(Wt.equals(C)===!1||$t!==R)&&(n.blendColor(Wt.r,Wt.g,Wt.b,$t),C.copy(Wt),R=$t),g=$,y=!1}function Y($,Lt){$.side===Ke?xt(n.CULL_FACE):Q(n.CULL_FACE);let Ot=$.side===pn;Lt&&(Ot=!Ot),st(Ot),$.blending===ci&&$.transparent===!1?B($i):B($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const Gt=$.stencilWrite;c.setTest(Gt),Gt&&(c.setMask($.stencilWriteMask),c.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),c.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),et($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st($){S!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),S=$)}function O($){$!==Uu?(Q(n.CULL_FACE),$!==D&&($===M0?n.cullFace(n.BACK):$===Nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),D=$}function it($){$!==z&&(W&&n.lineWidth($),z=$)}function et($,Lt,Ot){$?(Q(n.POLYGON_OFFSET_FILL),(L!==Lt||F!==Ot)&&(n.polygonOffset(Lt,Ot),L=Lt,F=Ot)):xt(n.POLYGON_OFFSET_FILL)}function dt($){$?Q(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Dt($){$===void 0&&($=n.TEXTURE0+X-1),rt!==$&&(n.activeTexture($),rt=$)}function Ft($,Lt,Ot){Ot===void 0&&(rt===null?Ot=n.TEXTURE0+X-1:Ot=rt);let Gt=ut[Ot];Gt===void 0&&(Gt={type:void 0,texture:void 0},ut[Ot]=Gt),(Gt.type!==$||Gt.texture!==Lt)&&(rt!==Ot&&(n.activeTexture(Ot),rt=Ot),n.bindTexture($,Lt||K[$]),Gt.type=$,Gt.texture=Lt)}function I(){const $=ut[rt];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function q(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt($){lt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),lt.copy($))}function Pt($){St.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),St.copy($))}function At($,Lt){let Ot=d.get(Lt);Ot===void 0&&(Ot=new WeakMap,d.set(Lt,Ot));let Gt=Ot.get($);Gt===void 0&&(Gt=n.getUniformBlockIndex(Lt,$.name),Ot.set($,Gt))}function It($,Lt){const Gt=d.get(Lt).get($);l.get(Lt)!==Gt&&(n.uniformBlockBinding(Lt,Gt,$.__bindingPointIndex),l.set(Lt,Gt))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ut={},u={},p=new WeakMap,m=[],_=null,x=!1,g=null,f=null,v=null,b=null,M=null,A=null,T=null,C=new Yt(0,0,0),R=0,y=!1,S=null,D=null,z=null,L=null,F=null,lt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),c.reset()}return{buffers:{color:s,depth:a,stencil:c},enable:Q,disable:xt,bindFramebuffer:nt,drawBuffers:at,useProgram:Rt,setBlending:B,setMaterial:Y,setFlipSided:st,setCullFace:O,setLineWidth:it,setPolygonOffset:et,setScissorTest:dt,activeTexture:Dt,bindTexture:Ft,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:H,texImage3D:G,updateUBOMapping:At,uniformBlockBinding:It,texStorage2D:Nt,texStorage3D:qt,texSubImage2D:ct,texSubImage3D:bt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Vt,scissor:gt,viewport:Pt,reset:kt}}function N_(n,t,e,i,o,s,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ct,h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,E){return m?new OffscreenCanvas(I,E):Ws("canvas")}function x(I,E,q){let ct=1;const bt=Ft(I);if((bt.width>q||bt.height>q)&&(ct=q/Math.max(bt.width,bt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const _t=Math.floor(ct*bt.width),Vt=Math.floor(ct*bt.height);u===void 0&&(u=_(_t,Vt));const Nt=E?_(_t,Vt):u;return Nt.width=_t,Nt.height=Vt,Nt.getContext("2d").drawImage(I,0,0,_t,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+_t+"x"+Vt+")."),Nt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),I;return I}function g(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,E,q,ct,bt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t=E;if(E===n.RED&&(q===n.FLOAT&&(_t=n.R32F),q===n.HALF_FLOAT&&(_t=n.R16F),q===n.UNSIGNED_BYTE&&(_t=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.R8UI),q===n.UNSIGNED_SHORT&&(_t=n.R16UI),q===n.UNSIGNED_INT&&(_t=n.R32UI),q===n.BYTE&&(_t=n.R8I),q===n.SHORT&&(_t=n.R16I),q===n.INT&&(_t=n.R32I)),E===n.RG&&(q===n.FLOAT&&(_t=n.RG32F),q===n.HALF_FLOAT&&(_t=n.RG16F),q===n.UNSIGNED_BYTE&&(_t=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RG8UI),q===n.UNSIGNED_SHORT&&(_t=n.RG16UI),q===n.UNSIGNED_INT&&(_t=n.RG32UI),q===n.BYTE&&(_t=n.RG8I),q===n.SHORT&&(_t=n.RG16I),q===n.INT&&(_t=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),q===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),q===n.UNSIGNED_INT&&(_t=n.RGB32UI),q===n.BYTE&&(_t=n.RGB8I),q===n.SHORT&&(_t=n.RGB16I),q===n.INT&&(_t=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),q===n.UNSIGNED_INT&&(_t=n.RGBA32UI),q===n.BYTE&&(_t=n.RGBA8I),q===n.SHORT&&(_t=n.RGBA16I),q===n.INT&&(_t=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),E===n.RGBA){const Vt=bt?Zr:Ce.getTransfer(ct);q===n.FLOAT&&(_t=n.RGBA32F),q===n.HALF_FLOAT&&(_t=n.RGBA16F),q===n.UNSIGNED_BYTE&&(_t=Vt===Oe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function M(I,E){let q;return I?E===null||E===_o||E===Hs?q=n.DEPTH24_STENCIL8:E===ri?q=n.DEPTH32F_STENCIL8:E===ks&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_o||E===Hs?q=n.DEPTH_COMPONENT24:E===ri?q=n.DEPTH_COMPONENT32F:E===ks&&(q=n.DEPTH_COMPONENT16),q}function A(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nn&&I.minFilter!==si?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){const E=I.target;E.removeEventListener("dispose",T),R(E),E.isVideoTexture&&h.delete(E)}function C(I){const E=I.target;E.removeEventListener("dispose",C),S(E)}function R(I){const E=i.get(I);if(E.__webglInit===void 0)return;const q=I.source,ct=p.get(q);if(ct){const bt=ct[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&y(I),Object.keys(ct).length===0&&p.delete(q)}i.remove(I)}function y(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const q=I.source,ct=p.get(q);delete ct[E.__cacheKey],a.memory.textures--}function S(I){const E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let bt=0;bt<E.__webglFramebuffer[ct].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=I.textures;for(let ct=0,bt=q.length;ct<bt;ct++){const _t=i.get(q[ct]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(q[ct])}i.remove(I)}let D=0;function z(){D=0}function L(){const I=D;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),D+=1,I}function F(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function X(I,E){const q=i.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const ct=I.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,I,E);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function W(I,E){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function V(I,E){const q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function j(I,E){const q=i.get(I);if(I.version>0&&q.__version!==I.version){Q(q,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const rt={[vn]:n.REPEAT,[uo]:n.CLAMP_TO_EDGE,[Uc]:n.MIRRORED_REPEAT},ut={[Nn]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Sa]:n.LINEAR_MIPMAP_NEAREST,[fo]:n.LINEAR_MIPMAP_LINEAR},J={[mf]:n.NEVER,[yf]:n.ALWAYS,[gf]:n.LESS,[hh]:n.LEQUAL,[_f]:n.EQUAL,[Mf]:n.GEQUAL,[xf]:n.GREATER,[vf]:n.NOTEQUAL};function ft(I,E){if(E.type===ri&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===si||E.magFilter===Sa||E.magFilter===or||E.magFilter===fo||E.minFilter===si||E.minFilter===Sa||E.minFilter===or||E.minFilter===fo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,rt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,rt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,rt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ut[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nn||E.minFilter!==or&&E.minFilter!==fo||E.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function lt(I,E){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",T));const ct=E.source;let bt=p.get(ct);bt===void 0&&(bt={},p.set(ct,bt));const _t=F(E);if(_t!==I.__cacheKey){bt[_t]===void 0&&(bt[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),bt[_t].usedTimes++;const Vt=bt[I.__cacheKey];Vt!==void 0&&(bt[I.__cacheKey].usedTimes--,Vt.usedTimes===0&&y(E)),I.__cacheKey=_t,I.__webglTexture=bt[_t].texture}return q}function St(I,E,q){return Math.floor(Math.floor(I/q)/E)}function ot(I,E,q,ct){const _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,ct,E.data);else{_t.sort((G,gt)=>G.start-gt.start);let Vt=0;for(let G=1;G<_t.length;G++){const gt=_t[Vt],Pt=_t[G],At=gt.start+gt.count,It=St(Pt.start,E.width,4),kt=St(gt.start,E.width,4);Pt.start<=At+1&&It===kt&&St(Pt.start+Pt.count-1,E.width,4)===It?gt.count=Math.max(gt.count,Pt.start+Pt.count-gt.start):(++Vt,_t[Vt]=Pt)}_t.length=Vt+1;const Nt=n.getParameter(n.UNPACK_ROW_LENGTH),qt=n.getParameter(n.UNPACK_SKIP_PIXELS),H=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let G=0,gt=_t.length;G<gt;G++){const Pt=_t[G],At=Math.floor(Pt.start/4),It=Math.ceil(Pt.count/4),kt=At%E.width,$=Math.floor(At/E.width),Lt=It,Ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,kt,$,Lt,Ot,q,ct,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H)}}function K(I,E,q){let ct=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=n.TEXTURE_3D);const bt=lt(I,E),_t=E.source;e.bindTexture(ct,I.__webglTexture,n.TEXTURE0+q);const Vt=i.get(_t);if(_t.version!==Vt.__version||bt===!0){e.activeTexture(n.TEXTURE0+q);const Nt=Ce.getPrimaries(Ce.workingColorSpace),qt=E.colorSpace===Ai?null:Ce.getPrimaries(E.colorSpace),H=E.colorSpace===Ai||Nt===qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let G=x(E.image,!1,o.maxTextureSize);G=Dt(E,G);const gt=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type);let At=b(E.internalFormat,gt,Pt,E.colorSpace,E.isVideoTexture);ft(ct,E);let It;const kt=E.mipmaps,$=E.isVideoTexture!==!0,Lt=Vt.__version===void 0||bt===!0,Ot=_t.dataReady,Gt=A(E,G);if(E.isDepthTexture)At=M(E.format===Gs,E.type),Lt&&($?e.texStorage2D(n.TEXTURE_2D,1,At,G.width,G.height):e.texImage2D(n.TEXTURE_2D,0,At,G.width,G.height,0,gt,Pt,null));else if(E.isDataTexture)if(kt.length>0){$&&Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,At,kt[0].width,kt[0].height);for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,Pt,It.data):e.texImage2D(n.TEXTURE_2D,vt,At,It.width,It.height,0,gt,Pt,It.data);E.generateMipmaps=!1}else $?(Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,At,G.width,G.height),Ot&&ot(E,G,gt,Pt)):e.texImage2D(n.TEXTURE_2D,0,At,G.width,G.height,0,gt,Pt,G.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,At,kt[0].width,kt[0].height,G.depth);for(let vt=0,mt=kt.length;vt<mt;vt++)if(It=kt[vt],E.format!==Yn)if(gt!==null)if($){if(Ot)if(E.layerUpdates.size>0){const zt=ld(It.width,It.height,E.format,E.type);for(const Wt of E.layerUpdates){const $t=It.data.subarray(Wt*zt/It.data.BYTES_PER_ELEMENT,(Wt+1)*zt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Wt,It.width,It.height,1,gt,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,G.depth,gt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,At,It.width,It.height,G.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,G.depth,gt,Pt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,At,It.width,It.height,G.depth,0,gt,Pt,It.data)}else{$&&Lt&&e.texStorage2D(n.TEXTURE_2D,Gt,At,kt[0].width,kt[0].height);for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],E.format!==Yn?gt!==null?$?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,At,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,gt,Pt,It.data):e.texImage2D(n.TEXTURE_2D,vt,At,It.width,It.height,0,gt,Pt,It.data)}else if(E.isDataArrayTexture)if($){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,At,G.width,G.height,G.depth),Ot)if(E.layerUpdates.size>0){const vt=ld(G.width,G.height,E.format,E.type);for(const mt of E.layerUpdates){const zt=G.data.subarray(mt*vt/G.data.BYTES_PER_ELEMENT,(mt+1)*vt/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,G.width,G.height,1,gt,Pt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,gt,Pt,G.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,G.width,G.height,G.depth,0,gt,Pt,G.data);else if(E.isData3DTexture)$?(Lt&&e.texStorage3D(n.TEXTURE_3D,Gt,At,G.width,G.height,G.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,gt,Pt,G.data)):e.texImage3D(n.TEXTURE_3D,0,At,G.width,G.height,G.depth,0,gt,Pt,G.data);else if(E.isFramebufferTexture){if(Lt)if($)e.texStorage2D(n.TEXTURE_2D,Gt,At,G.width,G.height);else{let vt=G.width,mt=G.height;for(let zt=0;zt<Gt;zt++)e.texImage2D(n.TEXTURE_2D,zt,At,vt,mt,0,gt,Pt,null),vt>>=1,mt>>=1}}else if(kt.length>0){if($&&Lt){const vt=Ft(kt[0]);e.texStorage2D(n.TEXTURE_2D,Gt,At,vt.width,vt.height)}for(let vt=0,mt=kt.length;vt<mt;vt++)It=kt[vt],$?Ot&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,gt,Pt,It):e.texImage2D(n.TEXTURE_2D,vt,At,gt,Pt,It);E.generateMipmaps=!1}else if($){if(Lt){const vt=Ft(G);e.texStorage2D(n.TEXTURE_2D,Gt,At,vt.width,vt.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,G)}else e.texImage2D(n.TEXTURE_2D,0,At,gt,Pt,G);g(E)&&f(ct),Vt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,q){if(E.image.length!==6)return;const ct=lt(I,E),bt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);const _t=i.get(bt);if(bt.version!==_t.__version||ct===!0){e.activeTexture(n.TEXTURE0+q);const Vt=Ce.getPrimaries(Ce.workingColorSpace),Nt=E.colorSpace===Ai?null:Ce.getPrimaries(E.colorSpace),qt=E.colorSpace===Ai||Vt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);const H=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let mt=0;mt<6;mt++)!H&&!G?gt[mt]=x(E.image[mt],!0,o.maxCubemapSize):gt[mt]=G?E.image[mt].image:E.image[mt],gt[mt]=Dt(E,gt[mt]);const Pt=gt[0],At=s.convert(E.format,E.colorSpace),It=s.convert(E.type),kt=b(E.internalFormat,At,It,E.colorSpace),$=E.isVideoTexture!==!0,Lt=_t.__version===void 0||ct===!0,Ot=bt.dataReady;let Gt=A(E,Pt);ft(n.TEXTURE_CUBE_MAP,E);let vt;if(H){$&&Lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,kt,Pt.width,Pt.height);for(let mt=0;mt<6;mt++){vt=gt[mt].mipmaps;for(let zt=0;zt<vt.length;zt++){const Wt=vt[zt];E.format!==Yn?At!==null?$?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Wt.width,Wt.height,At,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,kt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,0,0,Wt.width,Wt.height,At,It,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt,kt,Wt.width,Wt.height,0,At,It,Wt.data)}}}else{if(vt=E.mipmaps,$&&Lt){vt.length>0&&Gt++;const mt=Ft(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,kt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(G){$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,gt[mt].width,gt[mt].height,At,It,gt[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,kt,gt[mt].width,gt[mt].height,0,At,It,gt[mt].data);for(let zt=0;zt<vt.length;zt++){const $t=vt[zt].image[mt].image;$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,$t.width,$t.height,At,It,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,kt,$t.width,$t.height,0,At,It,$t.data)}}else{$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,At,It,gt[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,kt,At,It,gt[mt]);for(let zt=0;zt<vt.length;zt++){const Wt=vt[zt];$?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,0,0,At,It,Wt.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,zt+1,kt,At,It,Wt.image[mt])}}}g(E)&&f(n.TEXTURE_CUBE_MAP),_t.__version=bt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function xt(I,E,q,ct,bt,_t){const Vt=s.convert(q.format,q.colorSpace),Nt=s.convert(q.type),qt=b(q.internalFormat,Vt,Nt,q.colorSpace),H=i.get(E),G=i.get(q);if(G.__renderTarget=E,!H.__hasExternalTextures){const gt=Math.max(1,E.width>>_t),Pt=Math.max(1,E.height>>_t);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,_t,qt,gt,Pt,E.depth,0,Vt,Nt,null):e.texImage2D(bt,_t,qt,gt,Pt,0,Vt,Nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,bt,G.__webglTexture,0,it(E)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,bt,G.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const ct=E.depthTexture,bt=ct&&ct.isDepthTexture?ct.type:null,_t=M(E.stencilBuffer,bt),Vt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=it(E);et(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,_t,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,_t,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_t,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Vt,n.RENDERBUFFER,I)}else{const ct=E.textures;for(let bt=0;bt<ct.length;bt++){const _t=ct[bt],Vt=s.convert(_t.format,_t.colorSpace),Nt=s.convert(_t.type),qt=b(_t.internalFormat,Vt,Nt,_t.colorSpace),H=it(E);q&&et(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,qt,E.width,E.height):et(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,qt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,qt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=i.get(E.depthTexture);ct.__renderTarget=E,(!ct.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const bt=ct.__webglTexture,_t=it(E);if(E.depthTexture.format===Vs)et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(E.depthTexture.format===Gs)et(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Rt(I){const E=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ct=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){const bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",bt)};ct.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=ct}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ct=I.texture.mipmaps;ct&&ct.length>0?at(E.__webglFramebuffer[0],I):at(E.__webglFramebuffer,I)}else if(q){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=n.createRenderbuffer(),nt(E.__webglDepthbuffer[ct],I,!1);else{const bt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,_t)}}else{const ct=I.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),nt(E.__webglDepthbuffer,I,!1);else{const bt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,_t)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(I,E,q){const ct=i.get(I);E!==void 0&&xt(ct.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Rt(I)}function N(I){const E=I.texture,q=i.get(I),ct=i.get(E);I.addEventListener("dispose",C);const bt=I.textures,_t=I.isWebGLCubeRenderTarget===!0,Vt=bt.length>1;if(Vt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=E.version,a.memory.textures++),_t){q.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[Nt]=[];for(let qt=0;qt<E.mipmaps.length;qt++)q.__webglFramebuffer[Nt][qt]=n.createFramebuffer()}else q.__webglFramebuffer[Nt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)q.__webglFramebuffer[Nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Vt)for(let Nt=0,qt=bt.length;Nt<qt;Nt++){const H=i.get(bt[Nt]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&et(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Nt=0;Nt<bt.length;Nt++){const qt=bt[Nt];q.__webglColorRenderbuffer[Nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Nt]);const H=s.convert(qt.format,qt.colorSpace),G=s.convert(qt.type),gt=b(qt.internalFormat,H,G,qt.colorSpace,I.isXRRenderTarget===!0),Pt=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,gt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),ft(n.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)xt(q.__webglFramebuffer[Nt][qt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,qt);else xt(q.__webglFramebuffer[Nt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);g(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Nt=0,qt=bt.length;Nt<qt;Nt++){const H=bt[Nt],G=i.get(H);let gt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,G.__webglTexture),ft(gt,H),xt(q.__webglFramebuffer,I,H,n.COLOR_ATTACHMENT0+Nt,gt,0),g(H)&&f(gt)}e.unbindTexture()}else{let Nt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Nt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,ct.__webglTexture),ft(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let qt=0;qt<E.mipmaps.length;qt++)xt(q.__webglFramebuffer[qt],I,E,n.COLOR_ATTACHMENT0,Nt,qt);else xt(q.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Nt,0);g(E)&&f(Nt),e.unbindTexture()}I.depthBuffer&&Rt(I)}function B(I){const E=I.textures;for(let q=0,ct=E.length;q<ct;q++){const bt=E[q];if(g(bt)){const _t=v(I),Vt=i.get(bt).__webglTexture;e.bindTexture(_t,Vt),f(_t),e.unbindTexture()}}}const Y=[],st=[];function O(I){if(I.samples>0){if(et(I)===!1){const E=I.textures,q=I.width,ct=I.height;let bt=n.COLOR_BUFFER_BIT;const _t=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=i.get(I),Nt=E.length>1;if(Nt)for(let H=0;H<E.length;H++)e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);const qt=I.texture.mipmaps;qt&&qt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let H=0;H<E.length;H++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),Nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[H]);const G=i.get(E[H]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,q,ct,0,0,q,ct,bt,n.NEAREST),l===!0&&(Y.length=0,st.length=0,Y.push(n.COLOR_ATTACHMENT0+H),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Y.push(_t),st.push(_t),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Nt)for(let H=0;H<E.length;H++){e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[H]);const G=i.get(E[H]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,G,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function it(I){return Math.min(o.maxSamples,I.samples)}function et(I){const E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(I){const E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Dt(I,E){const q=I.colorSpace,ct=I.format,bt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==os&&q!==Ai&&(Ce.getTransfer(q)===Oe?(ct!==Yn||bt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function Ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=j,this.rebindTextures=Xt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=et}function F_(n,t){function e(i,o=Ai){let s;const a=Ce.getTransfer(o);if(i===fi)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ih)return n.BYTE;if(i===oh)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===_o)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Ys)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===ch)return n.RGB;if(i===Yn)return n.RGBA;if(i===Vs)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Ul)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===lh)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===Br||i===kr||i===Hr||i===Vr)if(a===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Fc||i===Oc||i===zc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===Hc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bc||i===kc)return a===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Hc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===$c||i===Zc||i===jc||i===Jc||i===Kc||i===Yc||i===Qc||i===tl||i===el)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Vc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tl)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===el)return a===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===il||i===ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===nl)return a===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sl||i===rl||i===al||i===cl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`;class B_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Eh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Li({vertexShader:O_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k_ extends yo{constructor(t,e){super();const i=this;let o=null,s=1,a=null,c="local-floor",l=1,d=null,h=null,u=null,p=null,m=null,_=null;const x=typeof XRWebGLBinding<"u",g=new B_,f={},v=e.getContextAttributes();let b=null,M=null;const A=[],T=[],C=new Ct;let R=null;const y=new Tn;y.viewport=new Be;const S=new Tn;S.viewport=new Be;const D=[y,S],z=new sm;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=A[K];return Q===void 0&&(Q=new Wa,A[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=A[K];return Q===void 0&&(Q=new Wa,A[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=A[K];return Q===void 0&&(Q=new Wa,A[K]=Q),Q.getHandSpace()};function X(K){const Q=T.indexOf(K.inputSource);if(Q===-1)return;const xt=A[Q];xt!==void 0&&(xt.update(K.inputSource,K.frame,d||a),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){o.removeEventListener("select",X),o.removeEventListener("selectstart",X),o.removeEventListener("selectend",X),o.removeEventListener("squeeze",X),o.removeEventListener("squeezestart",X),o.removeEventListener("squeezeend",X),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",V);for(let K=0;K<A.length;K++){const Q=T[K];Q!==null&&(T[K]=null,A[K].disconnect(Q))}L=null,F=null,g.reset();for(const K in f)delete f[K];t.setRenderTarget(b),m=null,p=null,u=null,o=null,M=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){c=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(K){d=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(o,e)),u},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(b=t.getRenderTarget(),o.addEventListener("select",X),o.addEventListener("selectstart",X),o.addEventListener("selectend",X),o.addEventListener("squeeze",X),o.addEventListener("squeezestart",X),o.addEventListener("squeezeend",X),o.addEventListener("end",W),o.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,nt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Gs:Vs,nt=v.stencil?Hs:_o);const Rt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(Rt),o.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new xo(p.textureWidth,p.textureHeight,{format:Yn,type:fi,depthTexture:new bh(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(o,e,xt),o.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new xo(m.framebufferWidth,m.framebufferHeight,{format:Yn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await o.requestReferenceSpace(c),ot.setContext(o),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(K){for(let Q=0;Q<K.removed.length;Q++){const xt=K.removed[Q],nt=T.indexOf(xt);nt>=0&&(T[nt]=null,A[nt].disconnect(xt))}for(let Q=0;Q<K.added.length;Q++){const xt=K.added[Q];let nt=T.indexOf(xt);if(nt===-1){for(let Rt=0;Rt<A.length;Rt++)if(Rt>=T.length){T.push(xt),nt=Rt;break}else if(T[Rt]===null){T[Rt]=xt,nt=Rt;break}if(nt===-1)break}const at=A[nt];at&&at.connect(xt)}}const j=new U,rt=new U;function ut(K,Q,xt){j.setFromMatrixPosition(Q.matrixWorld),rt.setFromMatrixPosition(xt.matrixWorld);const nt=j.distanceTo(rt),at=Q.projectionMatrix.elements,Rt=xt.projectionMatrix.elements,Xt=at[14]/(at[10]-1),N=at[14]/(at[10]+1),B=(at[9]+1)/at[5],Y=(at[9]-1)/at[5],st=(at[8]-1)/at[0],O=(Rt[8]+1)/Rt[0],it=Xt*st,et=Xt*O,dt=nt/(-st+O),Dt=dt*-st;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),at[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ft=Xt+dt,I=N+dt,E=it-Dt,q=et+(nt-Dt),ct=B*N/I*Ft,bt=Y*N/I*Ft;K.projectionMatrix.makePerspective(E,q,ct,bt,Ft,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let Q=K.near,xt=K.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),z.near=S.near=y.near=Q,z.far=S.far=y.far=xt,(L!==z.near||F!==z.far)&&(o.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,F=z.far),z.layers.mask=K.layers.mask|6,y.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;const nt=K.parent,at=z.cameras;J(z,nt);for(let Rt=0;Rt<at.length;Rt++)J(at[Rt],nt);at.length===2?ut(z,y,S):z.projectionMatrix.copy(y.projectionMatrix),ft(K,z,nt)};function ft(K,Q,xt){xt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ss*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(K){return f[K]};let lt=null;function St(K,Q){if(h=Q.getViewerPose(d||a),_=Q,h!==null){const xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let nt=!1;xt.length!==z.cameras.length&&(z.cameras.length=0,nt=!0);for(let N=0;N<xt.length;N++){const B=xt[N];let Y=null;if(m!==null)Y=m.getViewport(B);else{const O=u.getViewSubImage(p,B);Y=O.viewport,N===0&&(t.setRenderTargetTextures(M,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(M))}let st=D[N];st===void 0&&(st=new Tn,st.layers.enable(N),st.viewport=new Be,D[N]=st),st.matrix.fromArray(B.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(B.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Y.x,Y.y,Y.width,Y.height),N===0&&(z.matrix.copy(st.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),nt===!0&&z.cameras.push(st)}const at=o.enabledFeatures;if(at&&at.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const N=u.getDepthInformation(xt[0]);N&&N.isValid&&N.texture&&g.init(N,o.renderState)}if(at&&at.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<xt.length;N++){const B=xt[N].camera;if(B){let Y=f[B];Y||(Y=new Eh,f[B]=Y);const st=u.getCameraImage(B);Y.sourceTexture=st}}}}for(let xt=0;xt<A.length;xt++){const nt=T[xt],at=A[xt];nt!==null&&at!==void 0&&at.update(nt,Q,d||a)}lt&&lt(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),_=null}const ot=new Oh;ot.setAnimationLoop(St),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}}const ro=new ni,H_=new Ne;function V_(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,_h(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function o(g,f,v,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),u(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f)):f.isMeshStandardMaterial?(s(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(s(g,f),_(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&c(g,f)):f.isPointsMaterial?l(g,f,v,b):f.isSpriteMaterial?d(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=t.get(f),b=v.envMap,M=v.envMapRotation;b&&(g.envMap.value=b,ro.copy(M),ro.x*=-1,ro.y*=-1,ro.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),g.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(ro)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function c(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=b*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function G_(n,t,e,i){let o={},s={},a=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const M=b.program;i.uniformBlockBinding(v,M)}function d(v,b){let M=o[v.id];M===void 0&&(_(v),M=h(v),o[v.id]=M,v.addEventListener("dispose",g));const A=b.program;i.updateUBOMapping(v,A);const T=t.render.frame;s[v.id]!==T&&(p(v),s[v.id]=T)}function h(v){const b=u();v.__bindingPointIndex=b;const M=n.createBuffer(),A=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let v=0;v<c;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const b=o[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,C=M.length;T<C;T++){const R=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,S=R.length;y<S;y++){const D=R[y];if(m(D,T,y,A)===!0){const z=D.__offset,L=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let X=0;X<L.length;X++){const W=L[X],V=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,z+F,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,b,M,A){const T=v.value,C=b+"_"+M;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const R=A[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function _(v){const b=v.uniforms;let M=0;const A=16;for(let C=0,R=b.length;C<R;C++){const y=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,D=y.length;S<D;S++){const z=y[S],L=Array.isArray(z.value)?z.value:[z.value];for(let F=0,X=L.length;F<X;F++){const W=L[F],V=x(W),j=M%A,rt=j%V.boundary,ut=j+rt;M+=rt,ut!==0&&A-ut<V.storage&&(M+=A-ut),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=V.storage}}}const T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function x(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){const b=v.target;b.removeEventListener("dispose",g);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete s[b.id]}function f(){for(const v in o)n.deleteBuffer(o[v]);a=[],o={},s={}}return{bind:l,update:d,dispose:f}}class W_{constructor(t={}){const{canvas:e=zf(),context:i=null,depth:o=!0,stencil:s=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,f=null;const v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let A=!1;this._outputColorSpace=Le;let T=0,C=0,R=null,y=-1,S=null;const D=new Be,z=new Be;let L=null;const F=new Yt(0);let X=0,W=e.width,V=e.height,j=1,rt=null,ut=null;const J=new Be(0,0,W,V),ft=new Be(0,0,W,V);let lt=!1;const St=new Vl;let ot=!1,K=!1;const Q=new Ne,xt=new U,nt=new Be,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Xt(){return R===null?j:1}let N=i;function B(P,tt){return e.getContext(P,tt)}try{const P={alpha:!0,depth:o,stencil:s,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){const tt="webgl2";if(N=B(tt,P),N===null)throw B(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Y,st,O,it,et,dt,Dt,Ft,I,E,q,ct,bt,_t,Vt,Nt,qt,H,G,gt,Pt,At,It,kt;function $(){Y=new tg(N),Y.init(),At=new F_(N,Y),st=new $2(N,Y,t,At),O=new U_(N,Y),st.reversedDepthBuffer&&p&&O.buffers.depth.setReversed(!0),it=new ig(N),et=new y_,dt=new N_(N,Y,O,et,st,At,it),Dt=new j2(M),Ft=new Q2(M),I=new lm(N),It=new X2(N,I),E=new eg(N,I,it,It),q=new sg(N,E,I,it),G=new og(N,st,dt),Nt=new Z2(et),ct=new M_(M,Dt,Ft,Y,st,It,Nt),bt=new V_(M,et),_t=new S_,Vt=new R_(Y),H=new W2(M,Dt,Ft,O,q,m,l),qt=new I_(M,q,st),kt=new G_(N,it,st,O),gt=new q2(N,Y,it),Pt=new ng(N,Y,it),it.programs=ct.programs,M.capabilities=st,M.extensions=Y,M.properties=et,M.renderLists=_t,M.shadowMap=qt,M.state=O,M.info=it}$();const Lt=new k_(M,N);this.xr=Lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=Y.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Y.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(W,V,!1))},this.getSize=function(P){return P.set(W,V)},this.setSize=function(P,tt,yt=!0){if(Lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,V=tt,e.width=Math.floor(P*j),e.height=Math.floor(tt*j),yt===!0&&(e.style.width=P+"px",e.style.height=tt+"px"),this.setViewport(0,0,P,tt)},this.getDrawingBufferSize=function(P){return P.set(W*j,V*j).floor()},this.setDrawingBufferSize=function(P,tt,yt){W=P,V=tt,j=yt,e.width=Math.floor(P*yt),e.height=Math.floor(tt*yt),this.setViewport(0,0,P,tt)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,tt,yt,Mt){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,tt,yt,Mt),O.viewport(D.copy(J).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,tt,yt,Mt){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,tt,yt,Mt),O.scissor(z.copy(ft).multiplyScalar(j).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(P){O.setScissorTest(lt=P)},this.setOpaqueSort=function(P){rt=P},this.setTransparentSort=function(P){ut=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,tt=!0,yt=!0){let Mt=0;if(P){let pt=!1;if(R!==null){const Ht=R.texture.format;pt=Ht===Ol||Ht===Fl||Ht===Nl}if(pt){const Ht=R.texture.type,jt=Ht===fi||Ht===_o||Ht===ks||Ht===Hs||Ht===Il||Ht===Ll,Qt=H.getClearColor(),Kt=H.getClearAlpha(),re=Qt.r,ae=Qt.g,ee=Qt.b;jt?(_[0]=re,_[1]=ae,_[2]=ee,_[3]=Kt,N.clearBufferuiv(N.COLOR,0,_)):(x[0]=re,x[1]=ae,x[2]=ee,x[3]=Kt,N.clearBufferiv(N.COLOR,0,x))}else Mt|=N.COLOR_BUFFER_BIT}tt&&(Mt|=N.DEPTH_BUFFER_BIT),yt&&(Mt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),H.dispose(),_t.dispose(),Vt.dispose(),et.dispose(),Dt.dispose(),Ft.dispose(),q.dispose(),It.dispose(),kt.dispose(),ct.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",ve),Lt.removeEventListener("sessionend",Re),Ye.stop()};function Ot(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const P=it.autoReset,tt=qt.enabled,yt=qt.autoUpdate,Mt=qt.needsUpdate,pt=qt.type;$(),it.autoReset=P,qt.enabled=tt,qt.autoUpdate=yt,qt.needsUpdate=Mt,qt.type=pt}function vt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function mt(P){const tt=P.target;tt.removeEventListener("dispose",mt),zt(tt)}function zt(P){Wt(P),et.remove(P)}function Wt(P){const tt=et.get(P).programs;tt!==void 0&&(tt.forEach(function(yt){ct.releaseProgram(yt)}),P.isShaderMaterial&&ct.releaseShaderCache(P))}this.renderBufferDirect=function(P,tt,yt,Mt,pt,Ht){tt===null&&(tt=at);const jt=pt.isMesh&&pt.matrixWorld.determinant()<0,Qt=Qi(P,tt,yt,Mt,pt);O.setMaterial(Mt,jt);let Kt=yt.index,re=1;if(Mt.wireframe===!0){if(Kt=E.getWireframeAttribute(yt),Kt===void 0)return;re=2}const ae=yt.drawRange,ee=yt.attributes.position;let ye=ae.start*re,Fe=(ae.start+ae.count)*re;Ht!==null&&(ye=Math.max(ye,Ht.start*re),Fe=Math.min(Fe,(Ht.start+Ht.count)*re)),Kt!==null?(ye=Math.max(ye,0),Fe=Math.min(Fe,Kt.count)):ee!=null&&(ye=Math.max(ye,0),Fe=Math.min(Fe,ee.count));const Ze=Fe-ye;if(Ze<0||Ze===1/0)return;It.setup(pt,Mt,Qt,yt,Kt);let He,ke=gt;if(Kt!==null&&(He=I.get(Kt),ke=Pt,ke.setIndex(He)),pt.isMesh)Mt.wireframe===!0?(O.setLineWidth(Mt.wireframeLinewidth*Xt()),ke.setMode(N.LINES)):ke.setMode(N.TRIANGLES);else if(pt.isLine){let ne=Mt.linewidth;ne===void 0&&(ne=1),O.setLineWidth(ne*Xt()),pt.isLineSegments?ke.setMode(N.LINES):pt.isLineLoop?ke.setMode(N.LINE_LOOP):ke.setMode(N.LINE_STRIP)}else pt.isPoints?ke.setMode(N.POINTS):pt.isSprite&&ke.setMode(N.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ke.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{const ne=pt._multiDrawStarts,Ve=pt._multiDrawCounts,Te=pt._multiDrawCount,Cn=Kt?I.get(Kt).bytesPerElement:1,To=et.get(Mt).currentProgram.getUniforms();for(let Rn=0;Rn<Te;Rn++)To.setValue(N,"_gl_DrawID",Rn),ke.render(ne[Rn]/Cn,Ve[Rn])}else if(pt.isInstancedMesh)ke.renderInstances(ye,Ze,pt.count);else if(yt.isInstancedBufferGeometry){const ne=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,Ve=Math.min(yt.instanceCount,ne);ke.renderInstances(ye,Ze,Ve)}else ke.render(ye,Ze)};function $t(P,tt,yt){P.transparent===!0&&P.side===Ke&&P.forceSinglePass===!1?(P.side=pn,P.needsUpdate=!0,Yi(P,tt,yt),P.side=ui,P.needsUpdate=!0,Yi(P,tt,yt),P.side=Ke):Yi(P,tt,yt)}this.compile=function(P,tt,yt=null){yt===null&&(yt=P),f=Vt.get(yt),f.init(tt),b.push(f),yt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(f.pushLight(pt),pt.castShadow&&f.pushShadow(pt))}),P!==yt&&P.traverseVisible(function(pt){pt.isLight&&pt.layers.test(tt.layers)&&(f.pushLight(pt),pt.castShadow&&f.pushShadow(pt))}),f.setupLights();const Mt=new Set;return P.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;const Ht=pt.material;if(Ht)if(Array.isArray(Ht))for(let jt=0;jt<Ht.length;jt++){const Qt=Ht[jt];$t(Qt,yt,pt),Mt.add(Qt)}else $t(Ht,yt,pt),Mt.add(Ht)}),f=b.pop(),Mt},this.compileAsync=function(P,tt,yt=null){const Mt=this.compile(P,tt,yt);return new Promise(pt=>{function Ht(){if(Mt.forEach(function(jt){et.get(jt).currentProgram.isReady()&&Mt.delete(jt)}),Mt.size===0){pt(P);return}setTimeout(Ht,10)}Y.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let te=null;function ge(P){te&&te(P)}function ve(){Ye.stop()}function Re(){Ye.start()}const Ye=new Oh;Ye.setAnimationLoop(ge),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(P){te=P,Lt.setAnimationLoop(P),P===null?Ye.stop():Ye.start()},Lt.addEventListener("sessionstart",ve),Lt.addEventListener("sessionend",Re),this.render=function(P,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(tt),tt=Lt.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,tt,R),f=Vt.get(P,b.length),f.init(tt),b.push(f),Q.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),St.setFromProjectionMatrix(Q,ai,tt.reversedDepth),K=this.localClippingEnabled,ot=Nt.init(this.clippingPlanes,K),g=_t.get(P,v.length),g.init(),v.push(g),Lt.enabled===!0&&Lt.isPresenting===!0){const Ht=M.xr.getDepthSensingMesh();Ht!==null&&mi(Ht,tt,-1/0,M.sortObjects)}mi(P,tt,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(rt,ut),Rt=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Rt&&H.addToRenderList(g,P),this.info.render.frame++,ot===!0&&Nt.beginShadows();const yt=f.state.shadowsArray;qt.render(yt,P,tt),ot===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Mt=g.opaque,pt=g.transmissive;if(f.setupLights(),tt.isArrayCamera){const Ht=tt.cameras;if(pt.length>0)for(let jt=0,Qt=Ht.length;jt<Qt;jt++){const Kt=Ht[jt];gs(Mt,pt,P,Kt)}Rt&&H.render(P);for(let jt=0,Qt=Ht.length;jt<Qt;jt++){const Kt=Ht[jt];Xn(g,P,Kt,Kt.viewport)}}else pt.length>0&&gs(Mt,pt,P,tt),Rt&&H.render(P),Xn(g,P,tt);R!==null&&C===0&&(dt.updateMultisampleRenderTarget(R),dt.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(M,P,tt),It.resetDefaultState(),y=-1,S=null,b.pop(),b.length>0?(f=b[b.length-1],ot===!0&&Nt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function mi(P,tt,yt,Mt){if(P.visible===!1)return;if(P.layers.test(tt.layers)){if(P.isGroup)yt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(tt);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||St.intersectsSprite(P)){Mt&&nt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);const jt=q.update(P),Qt=P.material;Qt.visible&&g.push(P,jt,Qt,yt,nt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||St.intersectsObject(P))){const jt=q.update(P),Qt=P.material;if(Mt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),nt.copy(P.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),nt.copy(jt.boundingSphere.center)),nt.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Qt)){const Kt=jt.groups;for(let re=0,ae=Kt.length;re<ae;re++){const ee=Kt[re],ye=Qt[ee.materialIndex];ye&&ye.visible&&g.push(P,jt,ye,yt,nt.z,ee)}}else Qt.visible&&g.push(P,jt,Qt,yt,nt.z,null)}}const Ht=P.children;for(let jt=0,Qt=Ht.length;jt<Qt;jt++)mi(Ht[jt],tt,yt,Mt)}function Xn(P,tt,yt,Mt){const pt=P.opaque,Ht=P.transmissive,jt=P.transparent;f.setupLightsView(yt),ot===!0&&Nt.setGlobalState(M.clippingPlanes,yt),Mt&&O.viewport(D.copy(Mt)),pt.length>0&&Ki(pt,tt,yt),Ht.length>0&&Ki(Ht,tt,yt),jt.length>0&&Ki(jt,tt,yt),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function gs(P,tt,yt,Mt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Mt.id]===void 0&&(f.state.transmissionRenderTarget[Mt.id]=new xo(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Ys:fi,minFilter:fo,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Ht=f.state.transmissionRenderTarget[Mt.id],jt=Mt.viewport||D;Ht.setSize(jt.z*M.transmissionResolutionScale,jt.w*M.transmissionResolutionScale);const Qt=M.getRenderTarget(),Kt=M.getActiveCubeFace(),re=M.getActiveMipmapLevel();M.setRenderTarget(Ht),M.getClearColor(F),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Rt&&H.render(yt);const ae=M.toneMapping;M.toneMapping=Pi;const ee=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),f.setupLightsView(Mt),ot===!0&&Nt.setGlobalState(M.clippingPlanes,Mt),Ki(P,yt,Mt),dt.updateMultisampleRenderTarget(Ht),dt.updateRenderTargetMipmap(Ht),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Fe=0,Ze=tt.length;Fe<Ze;Fe++){const He=tt[Fe],ke=He.object,ne=He.geometry,Ve=He.material,Te=He.group;if(Ve.side===Ke&&ke.layers.test(Mt.layers)){const Cn=Ve.side;Ve.side=pn,Ve.needsUpdate=!0,_s(ke,yt,Mt,ne,Ve,Te),Ve.side=Cn,Ve.needsUpdate=!0,ye=!0}}ye===!0&&(dt.updateMultisampleRenderTarget(Ht),dt.updateRenderTargetMipmap(Ht))}M.setRenderTarget(Qt,Kt,re),M.setClearColor(F,X),ee!==void 0&&(Mt.viewport=ee),M.toneMapping=ae}function Ki(P,tt,yt){const Mt=tt.isScene===!0?tt.overrideMaterial:null;for(let pt=0,Ht=P.length;pt<Ht;pt++){const jt=P[pt],Qt=jt.object,Kt=jt.geometry,re=jt.group;let ae=jt.material;ae.allowOverride===!0&&Mt!==null&&(ae=Mt),Qt.layers.test(yt.layers)&&_s(Qt,tt,yt,Kt,ae,re)}}function _s(P,tt,yt,Mt,pt,Ht){P.onBeforeRender(M,tt,yt,Mt,pt,Ht),P.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),pt.onBeforeRender(M,tt,yt,Mt,P,Ht),pt.transparent===!0&&pt.side===Ke&&pt.forceSinglePass===!1?(pt.side=pn,pt.needsUpdate=!0,M.renderBufferDirect(yt,tt,Mt,pt,P,Ht),pt.side=ui,pt.needsUpdate=!0,M.renderBufferDirect(yt,tt,Mt,pt,P,Ht),pt.side=Ke):M.renderBufferDirect(yt,tt,Mt,pt,P,Ht),P.onAfterRender(M,tt,yt,Mt,pt,Ht)}function Yi(P,tt,yt){tt.isScene!==!0&&(tt=at);const Mt=et.get(P),pt=f.state.lights,Ht=f.state.shadowsArray,jt=pt.state.version,Qt=ct.getParameters(P,pt.state,Ht,tt,yt),Kt=ct.getProgramCacheKey(Qt);let re=Mt.programs;Mt.environment=P.isMeshStandardMaterial?tt.environment:null,Mt.fog=tt.fog,Mt.envMap=(P.isMeshStandardMaterial?Ft:Dt).get(P.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&P.envMap===null?tt.environmentRotation:P.envMapRotation,re===void 0&&(P.addEventListener("dispose",mt),re=new Map,Mt.programs=re);let ae=re.get(Kt);if(ae!==void 0){if(Mt.currentProgram===ae&&Mt.lightsStateVersion===jt)return dn(P,Qt),ae}else Qt.uniforms=ct.getUniforms(P),P.onBeforeCompile(Qt,M),ae=ct.acquireProgram(Qt,Kt),re.set(Kt,ae),Mt.uniforms=Qt.uniforms;const ee=Mt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ee.clippingPlanes=Nt.uniform),dn(P,Qt),Mt.needsLights=Jt(P),Mt.lightsStateVersion=jt,Mt.needsLights&&(ee.ambientLightColor.value=pt.state.ambient,ee.lightProbe.value=pt.state.probe,ee.directionalLights.value=pt.state.directional,ee.directionalLightShadows.value=pt.state.directionalShadow,ee.spotLights.value=pt.state.spot,ee.spotLightShadows.value=pt.state.spotShadow,ee.rectAreaLights.value=pt.state.rectArea,ee.ltc_1.value=pt.state.rectAreaLTC1,ee.ltc_2.value=pt.state.rectAreaLTC2,ee.pointLights.value=pt.state.point,ee.pointLightShadows.value=pt.state.pointShadow,ee.hemisphereLights.value=pt.state.hemi,ee.directionalShadowMap.value=pt.state.directionalShadowMap,ee.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,ee.spotShadowMap.value=pt.state.spotShadowMap,ee.spotLightMatrix.value=pt.state.spotLightMatrix,ee.spotLightMap.value=pt.state.spotLightMap,ee.pointShadowMap.value=pt.state.pointShadowMap,ee.pointShadowMatrix.value=pt.state.pointShadowMatrix),Mt.currentProgram=ae,Mt.uniformsList=null,ae}function Eo(P){if(P.uniformsList===null){const tt=P.currentProgram.getUniforms();P.uniformsList=Gr.seqWithValue(tt.seq,P.uniforms)}return P.uniformsList}function dn(P,tt){const yt=et.get(P);yt.outputColorSpace=tt.outputColorSpace,yt.batching=tt.batching,yt.batchingColor=tt.batchingColor,yt.instancing=tt.instancing,yt.instancingColor=tt.instancingColor,yt.instancingMorph=tt.instancingMorph,yt.skinning=tt.skinning,yt.morphTargets=tt.morphTargets,yt.morphNormals=tt.morphNormals,yt.morphColors=tt.morphColors,yt.morphTargetsCount=tt.morphTargetsCount,yt.numClippingPlanes=tt.numClippingPlanes,yt.numIntersection=tt.numClipIntersection,yt.vertexAlphas=tt.vertexAlphas,yt.vertexTangents=tt.vertexTangents,yt.toneMapping=tt.toneMapping}function Qi(P,tt,yt,Mt,pt){tt.isScene!==!0&&(tt=at),dt.resetTextureUnits();const Ht=tt.fog,jt=Mt.isMeshStandardMaterial?tt.environment:null,Qt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:os,Kt=(Mt.isMeshStandardMaterial?Ft:Dt).get(Mt.envMap||jt),re=Mt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ae=!!yt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),ee=!!yt.morphAttributes.position,ye=!!yt.morphAttributes.normal,Fe=!!yt.morphAttributes.color;let Ze=Pi;Mt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ze=M.toneMapping);const He=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,ke=He!==void 0?He.length:0,ne=et.get(Mt),Ve=f.state.lights;if(ot===!0&&(K===!0||P!==S)){const gn=P===S&&Mt.id===y;Nt.setState(Mt,P,gn)}let Te=!1;Mt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ve.state.version||ne.outputColorSpace!==Qt||pt.isBatchedMesh&&ne.batching===!1||!pt.isBatchedMesh&&ne.batching===!0||pt.isBatchedMesh&&ne.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&ne.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&ne.instancing===!1||!pt.isInstancedMesh&&ne.instancing===!0||pt.isSkinnedMesh&&ne.skinning===!1||!pt.isSkinnedMesh&&ne.skinning===!0||pt.isInstancedMesh&&ne.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&ne.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&ne.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&ne.instancingMorph===!1&&pt.morphTexture!==null||ne.envMap!==Kt||Mt.fog===!0&&ne.fog!==Ht||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Nt.numPlanes||ne.numIntersection!==Nt.numIntersection)||ne.vertexAlphas!==re||ne.vertexTangents!==ae||ne.morphTargets!==ee||ne.morphNormals!==ye||ne.morphColors!==Fe||ne.toneMapping!==Ze||ne.morphTargetsCount!==ke)&&(Te=!0):(Te=!0,ne.__version=Mt.version);let Cn=ne.currentProgram;Te===!0&&(Cn=Yi(Mt,tt,pt));let To=!1,Rn=!1,xs=!1;const Ge=Cn.getUniforms(),Bn=ne.uniforms;if(O.useProgram(Cn.program)&&(To=!0,Rn=!0,xs=!0),Mt.id!==y&&(y=Mt.id,Rn=!0),To||S!==P){O.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ge.setValue(N,"projectionMatrix",P.projectionMatrix),Ge.setValue(N,"viewMatrix",P.matrixWorldInverse);const bn=Ge.map.cameraPosition;bn!==void 0&&bn.setValue(N,xt.setFromMatrixPosition(P.matrixWorld)),st.logarithmicDepthBuffer&&Ge.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ge.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Rn=!0,xs=!0)}if(pt.isSkinnedMesh){Ge.setOptional(N,pt,"bindMatrix"),Ge.setOptional(N,pt,"bindMatrixInverse");const gn=pt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ge.setValue(N,"boneTexture",gn.boneTexture,dt))}pt.isBatchedMesh&&(Ge.setOptional(N,pt,"batchingTexture"),Ge.setValue(N,"batchingTexture",pt._matricesTexture,dt),Ge.setOptional(N,pt,"batchingIdTexture"),Ge.setValue(N,"batchingIdTexture",pt._indirectTexture,dt),Ge.setOptional(N,pt,"batchingColorTexture"),pt._colorsTexture!==null&&Ge.setValue(N,"batchingColorTexture",pt._colorsTexture,dt));const kn=yt.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&G.update(pt,yt,Cn),(Rn||ne.receiveShadow!==pt.receiveShadow)&&(ne.receiveShadow=pt.receiveShadow,Ge.setValue(N,"receiveShadow",pt.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(Bn.envMap.value=Kt,Bn.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&tt.environment!==null&&(Bn.envMapIntensity.value=tt.environmentIntensity),Rn&&(Ge.setValue(N,"toneMappingExposure",M.toneMappingExposure),ne.needsLights&&Ut(Bn,xs),Ht&&Mt.fog===!0&&bt.refreshFogUniforms(Bn,Ht),bt.refreshMaterialUniforms(Bn,Mt,j,V,f.state.transmissionRenderTarget[P.id]),Gr.upload(N,Eo(ne),Bn,dt)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Gr.upload(N,Eo(ne),Bn,dt),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ge.setValue(N,"center",pt.center),Ge.setValue(N,"modelViewMatrix",pt.modelViewMatrix),Ge.setValue(N,"normalMatrix",pt.normalMatrix),Ge.setValue(N,"modelMatrix",pt.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){const gn=Mt.uniformsGroups;for(let bn=0,wa=gn.length;bn<wa;bn++){const to=gn[bn];kt.update(to,Cn),kt.bind(to,Cn)}}return Cn}function Ut(P,tt){P.ambientLightColor.needsUpdate=tt,P.lightProbe.needsUpdate=tt,P.directionalLights.needsUpdate=tt,P.directionalLightShadows.needsUpdate=tt,P.pointLights.needsUpdate=tt,P.pointLightShadows.needsUpdate=tt,P.spotLights.needsUpdate=tt,P.spotLightShadows.needsUpdate=tt,P.rectAreaLights.needsUpdate=tt,P.hemisphereLights.needsUpdate=tt}function Jt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,tt,yt){const Mt=et.get(P);Mt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Mt.__autoAllocateDepthBuffer===!1&&(Mt.__useRenderToTexture=!1),et.get(P.texture).__webglTexture=tt,et.get(P.depthTexture).__webglTexture=Mt.__autoAllocateDepthBuffer?void 0:yt,Mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,tt){const yt=et.get(P);yt.__webglFramebuffer=tt,yt.__useDefaultFramebuffer=tt===void 0};const se=N.createFramebuffer();this.setRenderTarget=function(P,tt=0,yt=0){R=P,T=tt,C=yt;let Mt=!0,pt=null,Ht=!1,jt=!1;if(P){const Kt=et.get(P);if(Kt.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(N.FRAMEBUFFER,null),Mt=!1;else if(Kt.__webglFramebuffer===void 0)dt.setupRenderTarget(P);else if(Kt.__hasExternalTextures)dt.rebindTextures(P,et.get(P.texture).__webglTexture,et.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ee=P.depthTexture;if(Kt.__boundDepthTexture!==ee){if(ee!==null&&et.has(ee)&&(P.width!==ee.image.width||P.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(P)}}const re=P.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(jt=!0);const ae=et.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ae[tt])?pt=ae[tt][yt]:pt=ae[tt],Ht=!0):P.samples>0&&dt.useMultisampledRTT(P)===!1?pt=et.get(P).__webglMultisampledFramebuffer:Array.isArray(ae)?pt=ae[yt]:pt=ae,D.copy(P.viewport),z.copy(P.scissor),L=P.scissorTest}else D.copy(J).multiplyScalar(j).floor(),z.copy(ft).multiplyScalar(j).floor(),L=lt;if(yt!==0&&(pt=se),O.bindFramebuffer(N.FRAMEBUFFER,pt)&&Mt&&O.drawBuffers(P,pt),O.viewport(D),O.scissor(z),O.setScissorTest(L),Ht){const Kt=et.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Kt.__webglTexture,yt)}else if(jt){const Kt=tt;for(let re=0;re<P.textures.length;re++){const ae=et.get(P.textures[re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+re,ae.__webglTexture,yt,Kt)}}else if(P!==null&&yt!==0){const Kt=et.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kt.__webglTexture,yt)}y=-1},this.readRenderTargetPixels=function(P,tt,yt,Mt,pt,Ht,jt,Qt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Kt=Kt[jt]),Kt){O.bindFramebuffer(N.FRAMEBUFFER,Kt);try{const re=P.textures[Qt],ae=re.format,ee=re.type;if(!st.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=P.width-Mt&&yt>=0&&yt<=P.height-pt&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(tt,yt,Mt,pt,At.convert(ae),At.convert(ee),Ht))}finally{const re=R!==null?et.get(R).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(P,tt,yt,Mt,pt,Ht,jt,Qt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&jt!==void 0&&(Kt=Kt[jt]),Kt)if(tt>=0&&tt<=P.width-Mt&&yt>=0&&yt<=P.height-pt){O.bindFramebuffer(N.FRAMEBUFFER,Kt);const re=P.textures[Qt],ae=re.format,ee=re.type;if(!st.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,Ht.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(tt,yt,Mt,pt,At.convert(ae),At.convert(ee),0);const Fe=R!==null?et.get(R).__webglFramebuffer:null;O.bindFramebuffer(N.FRAMEBUFFER,Fe);const Ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bf(N,Ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ht),N.deleteBuffer(ye),N.deleteSync(Ze),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,tt=null,yt=0){const Mt=Math.pow(2,-yt),pt=Math.floor(P.image.width*Mt),Ht=Math.floor(P.image.height*Mt),jt=tt!==null?tt.x:0,Qt=tt!==null?tt.y:0;dt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,yt,0,0,jt,Qt,pt,Ht),O.unbindTexture()};const be=N.createFramebuffer(),hn=N.createFramebuffer();this.copyTextureToTexture=function(P,tt,yt=null,Mt=null,pt=0,Ht=null){Ht===null&&(pt!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ht=pt,pt=0):Ht=0);let jt,Qt,Kt,re,ae,ee,ye,Fe,Ze;const He=P.isCompressedTexture?P.mipmaps[Ht]:P.image;if(yt!==null)jt=yt.max.x-yt.min.x,Qt=yt.max.y-yt.min.y,Kt=yt.isBox3?yt.max.z-yt.min.z:1,re=yt.min.x,ae=yt.min.y,ee=yt.isBox3?yt.min.z:0;else{const kn=Math.pow(2,-pt);jt=Math.floor(He.width*kn),Qt=Math.floor(He.height*kn),P.isDataArrayTexture?Kt=He.depth:P.isData3DTexture?Kt=Math.floor(He.depth*kn):Kt=1,re=0,ae=0,ee=0}Mt!==null?(ye=Mt.x,Fe=Mt.y,Ze=Mt.z):(ye=0,Fe=0,Ze=0);const ke=At.convert(tt.format),ne=At.convert(tt.type);let Ve;tt.isData3DTexture?(dt.setTexture3D(tt,0),Ve=N.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(dt.setTexture2DArray(tt,0),Ve=N.TEXTURE_2D_ARRAY):(dt.setTexture2D(tt,0),Ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,tt.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,tt.unpackAlignment);const Te=N.getParameter(N.UNPACK_ROW_LENGTH),Cn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),To=N.getParameter(N.UNPACK_SKIP_PIXELS),Rn=N.getParameter(N.UNPACK_SKIP_ROWS),xs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,He.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,He.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,re),N.pixelStorei(N.UNPACK_SKIP_ROWS,ae),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);const Ge=P.isDataArrayTexture||P.isData3DTexture,Bn=tt.isDataArrayTexture||tt.isData3DTexture;if(P.isDepthTexture){const kn=et.get(P),gn=et.get(tt),bn=et.get(kn.__renderTarget),wa=et.get(gn.__renderTarget);O.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let to=0;to<Kt;to++)Ge&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.get(P).__webglTexture,pt,ee+to),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,et.get(tt).__webglTexture,Ht,Ze+to)),N.blitFramebuffer(re,ae,jt,Qt,ye,Fe,jt,Qt,N.DEPTH_BUFFER_BIT,N.NEAREST);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(pt!==0||P.isRenderTargetTexture||et.has(P)){const kn=et.get(P),gn=et.get(tt);O.bindFramebuffer(N.READ_FRAMEBUFFER,be),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,hn);for(let bn=0;bn<Kt;bn++)Ge?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kn.__webglTexture,pt,ee+bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kn.__webglTexture,pt),Bn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gn.__webglTexture,Ht,Ze+bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gn.__webglTexture,Ht),pt!==0?N.blitFramebuffer(re,ae,jt,Qt,ye,Fe,jt,Qt,N.COLOR_BUFFER_BIT,N.NEAREST):Bn?N.copyTexSubImage3D(Ve,Ht,ye,Fe,Ze+bn,re,ae,jt,Qt):N.copyTexSubImage2D(Ve,Ht,ye,Fe,re,ae,jt,Qt);O.bindFramebuffer(N.READ_FRAMEBUFFER,null),O.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Bn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ve,Ht,ye,Fe,Ze,jt,Qt,Kt,ke,ne,He.data):tt.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,Ht,ye,Fe,Ze,jt,Qt,Kt,ke,He.data):N.texSubImage3D(Ve,Ht,ye,Fe,Ze,jt,Qt,Kt,ke,ne,He):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ht,ye,Fe,jt,Qt,ke,ne,He.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ht,ye,Fe,He.width,He.height,ke,He.data):N.texSubImage2D(N.TEXTURE_2D,Ht,ye,Fe,jt,Qt,ke,ne,He);N.pixelStorei(N.UNPACK_ROW_LENGTH,Te),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Cn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,To),N.pixelStorei(N.UNPACK_SKIP_ROWS,Rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xs),Ht===0&&tt.generateMipmaps&&N.generateMipmap(Ve),O.unbindTexture()},this.initRenderTarget=function(P){et.get(P).__webglFramebuffer===void 0&&dt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?dt.setTextureCube(P,0):P.isData3DTexture?dt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?dt.setTexture2DArray(P,0):dt.setTexture2D(P,0),O.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,O.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const Ld={type:"change"},Ql={type:"start"},Vh={type:"end"},Lr=new Qs,Ud=new Vi,X_=Math.cos(70*Gn.DEG2RAD),tn=new U,En=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sc=1e-6;class q_ extends am{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jo.ROTATE,MIDDLE:Jo.DOLLY,RIGHT:Jo.PAN},this.touches={ONE:Xo.ROTATE,TWO:Xo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ii,this._lastTargetPosition=new U,this._quat=new Ii().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cd,this._sphericalDelta=new cd,this._scale=1,this._panOffset=new U,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new U,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=j_.bind(this),this._onContextMenu=nx.bind(this),this._onMouseWheel=Y_.bind(this),this._onKeyDown=Q_.bind(this),this._onTouchStart=tx.bind(this),this._onTouchMove=ex.bind(this),this._onMouseDown=J_.bind(this),this._onMouseMove=K_.bind(this),this._interceptControlDown=ix.bind(this),this._interceptControlUp=ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ld),this.update(),this.state=ze.NONE}update(t=null){const e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=En:i>Math.PI&&(i-=En),o<-Math.PI?o+=En:o>Math.PI&&(o-=En),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const c=tn.length();a=this._clampDistance(c*this._scale);const l=c-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const d=new U(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Lr.origin.copy(this.object.position),Lr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lr.direction))<X_?this.object.lookAt(this.target):(Ud.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lr.intersectPlane(Ud,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>sc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sc||this._lastTargetPosition.distanceToSquared(this.target)>sc?(this.dispatchEvent(Ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;tn.copy(o).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*e*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,s=e-i.top,a=i.width,c=i.height;this._mouse.x=o/a*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function $_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Z_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function j_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vh),this.state=ze.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function J_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ze.DOLLY;break;case Jo.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ze.ROTATE}break;case Jo.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Ql)}function K_(n){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Y_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(n.preventDefault(),this.dispatchEvent(Ql),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Vh))}function Q_(n){this.enabled!==!1&&this._handleKeyDown(n)}function tx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Xo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ze.TOUCH_ROTATE;break;case Xo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Xo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ze.TOUCH_DOLLY_PAN;break;case Xo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Ql)}function ex(n){switch(this._trackPointer(n),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ze.NONE}}function nx(n){this.enabled!==!1&&n.preventDefault()}function ix(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ox(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Nd=new Map;function Gh(n,t,e){const i=`${n}|${t}|${e}`;let o=Nd.get(i);return o||(o=new De(n,t,e),Nd.set(i,o)),o}const sx=new Zl;let t0=4;function rx(n){t0=Math.min(16,n.capabilities.getMaxAnisotropy())}function rc(n,t,e,i=!1){const o=sx.load(`/textures/${n}_${t}.jpg`);return o.wrapS=o.wrapT=vn,o.repeat.set(...e),o.anisotropy=t0,i&&(o.colorSpace=Le),o}function Un(n,t={}){const{repeat:e=[1,1],color:i=16777215,roughness:o=1,metalness:s=0,normalScale:a=.35,useColorMap:c=!0,envMapIntensity:l=1}=t;return new wt({color:i,map:c?rc(n,"color",e,!0):null,normalMap:rc(n,"normal",e),normalScale:new Ct(a,a),roughnessMap:rc(n,"roughness",e),roughness:o,metalness:s,envMapIntensity:l})}const ax=512;let ac=null;const cc=new Map;function Wh(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fd(n,t,e,i){const o=Wh(t),s=[];for(let l=0;l<e;l+=1){const d=i*2**l,h=3+l*2;for(let u=0;u<h;u+=1)s.push({fx:Math.round((o()*2-1)*d),fy:Math.round((o()*2-1)*d),phase:o()*Math.PI*2,amp:1/2**l})}const a=new Float32Array(n*n);let c=0;for(const l of s)c+=l.amp;for(let l=0;l<n;l+=1)for(let d=0;d<n;d+=1){let h=0;for(const u of s)h+=u.amp*Math.sin(2*Math.PI*(u.fx*d+u.fy*l)/n+u.phase);a[l*n+d]=h/c*.5+.5}return a}function cx(){const n=ax,t=Wh(90210),e=Fd(n,1337,3,2),i=Fd(n,4242,4,4),o=new Float32Array(n*n);for(let g=0;g<o.length;g+=1)o[g]=t();const s=document.createElement("canvas"),a=document.createElement("canvas"),c=document.createElement("canvas");s.width=a.width=c.width=n,s.height=a.height=c.height=n;const l=s.getContext("2d"),d=a.getContext("2d"),h=c.getContext("2d"),u=l.createImageData(n,n),p=d.createImageData(n,n),m=h.createImageData(n,n),_=new Float32Array(n*n);for(let g=0;g<_.length;g+=1)_[g]=i[g]*.6+o[g]*.4;for(let g=0;g<n;g+=1)for(let f=0;f<n;f+=1){const v=g*n+f,b=v*4,M=Math.max(0,e[v]-.55)*.5+Math.max(0,.42-e[v])*.35,A=Math.round(255*(1-M*.16-(o[v]-.5)*.05));u.data[b]=A,u.data[b+1]=A,u.data[b+2]=A,u.data[b+3]=255;const T=.82+(i[v]-.5)*.22+(o[v]-.5)*.1,C=Math.round(255*Math.min(1,Math.max(0,T)));m.data[b]=C,m.data[b+1]=C,m.data[b+2]=C,m.data[b+3]=255;const R=_[g*n+(f-1+n)%n],y=_[g*n+(f+1)%n],S=_[(g-1+n)%n*n+f],D=_[(g+1)%n*n+f],z=1.6;let L=(R-y)*z,F=(S-D)*z,X=1;const W=1/Math.hypot(L,F,X);L*=W,F*=W,X*=W,p.data[b]=Math.round((L*.5+.5)*255),p.data[b+1]=Math.round((F*.5+.5)*255),p.data[b+2]=Math.round((X*.5+.5)*255),p.data[b+3]=255}l.putImageData(u,0,0),d.putImageData(p,0,0),h.putImageData(m,0,0);const x=(g,f)=>{const v=new On(g);return v.wrapS=v.wrapT=vn,v.anisotropy=t0,f&&(v.colorSpace=Le),v};return{grunge:x(s,!0),normal:x(a,!1),rough:x(c,!1)}}function lc(n,t){ac||(ac=cx());const e=`${n}:${t[0]}x${t[1]}`;if(cc.has(e))return cc.get(e);const i=ac[n].clone();return i.repeat.set(t[0],t[1]),i.needsUpdate=!0,cc.set(e,i),i}function je(n,t={}){const{grunge:e=0,normalScale:i=0,rough:o=!1,repeat:s=[2,2]}=t;return e>0&&!n.map&&(n.map=lc("grunge",s)),i>0&&!n.normalMap&&(n.normalMap=lc("normal",s),n.normalScale=new Ct(i,i)),o&&!n.roughnessMap&&(n.roughnessMap=lc("rough",s)),n.needsUpdate=!0,n}const As=new U;function Vn(n,t,e,i,o,s){const a=2*Math.PI*o/4,c=Math.max(s-2*o,0),l=Math.PI/4;As.copy(t),As[i]=0,As.normalize();const d=.5*a/(a+c),h=1-As.angleTo(n)/l;return Math.sign(As[e])===1?h*d:c/(a+c)+d+d*(1-h)}class e0 extends De{constructor(t=1,e=1,i=1,o=2,s=.1){const a=o*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:o,radius:s},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const l=new U,d=new U,h=new U(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,_=u.length/6,x=new U,g=.5/a;for(let f=0,v=0;f<u.length;f+=3,v+=2)switch(l.fromArray(u,f),d.copy(l),d.x-=Math.sign(d.x)*g,d.y-=Math.sign(d.y)*g,d.z-=Math.sign(d.z)*g,d.normalize(),u[f+0]=h.x*Math.sign(l.x)+d.x*s,u[f+1]=h.y*Math.sign(l.y)+d.y*s,u[f+2]=h.z*Math.sign(l.z)+d.z*s,p[f+0]=d.x,p[f+1]=d.y,p[f+2]=d.z,Math.floor(f/_)){case 0:x.set(1,0,0),m[v+0]=Vn(x,d,"z","y",s,i),m[v+1]=1-Vn(x,d,"y","z",s,e);break;case 1:x.set(-1,0,0),m[v+0]=1-Vn(x,d,"z","y",s,i),m[v+1]=1-Vn(x,d,"y","z",s,e);break;case 2:x.set(0,1,0),m[v+0]=1-Vn(x,d,"x","z",s,t),m[v+1]=Vn(x,d,"z","x",s,i);break;case 3:x.set(0,-1,0),m[v+0]=1-Vn(x,d,"x","z",s,t),m[v+1]=1-Vn(x,d,"z","x",s,i);break;case 4:x.set(0,0,1),m[v+0]=1-Vn(x,d,"x","y",s,t),m[v+1]=1-Vn(x,d,"y","x",s,e);break;case 5:x.set(0,0,-1),m[v+0]=Vn(x,d,"x","y",s,t),m[v+1]=1-Vn(x,d,"y","x",s,e);break}}static fromJSON(t){return new e0(t.width,t.height,t.depth,t.segments,t.radius)}}const lx=10,dx=lx/1e3,r=n=>n*dx,hx=r(1804),Xh=r(1444),de=r(375),_e=r(705),Je=r(1005),ux=r(-72),fx=r(1852),ml=r(40),Pe=r(402),Ei=r(1444),Od=Pe-ml,jn=r(922),Ae=r(735),Ds=Ae,Wr=r(10),Kn=n=>n<=jn?Ds+(Je-Ds)*(n-Pe)/(jn-Pe):Ds+(Je-Ds)*(Ei-n)/(Ei-jn),qh=r(24),me={1:r(12),2:r(162),3:r(372),4:r(522),5:r(712),7:r(1312),8:r(1792)},we={A:r(12),C:r(402),E:r(592),F:r(922),G:r(1312),H:r(1432)},w=n=>Xh-n;function k(n,t,e,i,o=0,s=0,a=0){const c=new Z(Gh(n,t,e),i);return c.position.set(o,s,a),c.castShadow=!0,c.receiveShadow=!0,c}function Et(n,t,e,i=0,o=0,s=0,a=24){const c=new Z(new le(n,n,t,a),e);return c.position.set(i,o,s),c.castShadow=!0,c.receiveShadow=!0,c}function ht(n,t,e,i,o,s=0,a=0,c=0,l=3){const d=new Z(new e0(n,t,e,l,i),o);return d.position.set(s,a,c),d.castShadow=!0,d.receiveShadow=!0,d}function Ue(n,t,e,i,o,s=12){const a=new U(...n),c=new U(...t),l=c.clone().sub(a),d=new Z(new le(i,e,l.length(),s,1),o);return d.position.copy(a.clone().add(c).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new U(0,1,0),l.normalize()),d.castShadow=!0,d.receiveShadow=!0,d}function en(n,t,e,i,o=e){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),l=k(e,c.length(),o,i);return l.position.copy(s.add(a).multiplyScalar(.5)),l.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),l}function zd(n,t,{x:e,y:i,z:o,mirrorZ:s,stoolZ:a}){const c=new Tt;c.name="FrenchVanity",t.add(c);const l=w(o),d=w(s),h=w(a),u=i+.75,p=C=>(c.add(C),C),m=new wt({color:15656406,roughness:.34,metalness:.04}),_=new wt({color:14207413,roughness:.42}),x=new wt({color:12163682,roughness:.26,metalness:.78}),g=new wt({color:15262166,roughness:.25,metalness:.04}),f=n.glass;for(const C of[-1,1]){const R=e+C*.56;p(ht(.255,.52,.4,.035,m,R,i+.35,l+.012,6)),p(ht(.215,.39,.018,.018,_,R,i+.37,w(o-.198),5)),p(ht(.19,.34,.012,.012,m,R,i+.37,w(o-.209),5)),p(k(.23,.018,.025,x,R,i+.56,w(o-.219))),p(ht(.31,.07,.45,.025,_,R,i+.045,l+.01,5)),p(k(.27,.012,.014,x,R,i+.085,w(o-.22)));for(const y of[-1,1]){const S=l+y*.145;p(Ue([R,i+.02,S],[R-C*.035,i+.42,S+y*.018],.026,.018,m,16)),p(Et(.028,.045,x,R,i+.025,S,16))}}p(ht(.62,.12,.4,.025,_,e,i+.65,l+.012,5));for(let C=0;C<2;C+=1){const R=i+.64-C*.105;p(ht(.56,.087,.025,.018,m,e,R,w(o-.205),5)),p(k(.47,.009,.008,x,e,R+.032,w(o-.22))),p(k(.47,.009,.008,x,e,R-.032,w(o-.22)));for(const y of[-.205,.205]){const S=new Z(new oe(.018,16,12),x);S.position.set(e+y,R,w(o-.235)),p(S)}}p(ht(1.5,.065,.52,.025,g,e,u,l,6)),p(k(1.42,.008,.012,x,e,u-.034,w(o-.244)));const v=(C,R)=>{const y=new Mn;return y.moveTo(-C/2,-R/2),y.lineTo(-C/2,R*.18),y.quadraticCurveTo(-C/2,R/2,0,R/2),y.quadraticCurveTo(C/2,R/2,C/2,R*.18),y.lineTo(C/2,-R/2),y.closePath(),new Zi(y,32)},b=i+1.39;for(const[C,R,y]of[[0,.48,.98],[-.39,.22,.72],[.39,.22,.72]]){const S=new Z(v(R+.045,y+.045),x);S.position.set(e+C,b,d),p(S);const D=new Z(v(R,y),f);D.position.set(e+C,b,d+.008),D.castShadow=!1,p(D)}const M=new Z(new oe(.075,24,16),x);M.scale.set(1.25,.72,.28),M.position.set(e,b+.515,d+.012),p(M);for(const C of[-.57,.57]){p(ht(.055,.22,.045,.02,x,e+C,b+.02,d+.02,5));const R=new Z(new oe(.027,16,12),n.light);R.position.set(e+C,b+.035,d+.052),p(R)}p(ht(.19,.018,.13,.02,x,e-.49,u+.042,w(o-.03),5)),p(ht(.16,.012,.105,.016,m,e-.49,u+.054,w(o-.03),5));const A=new Z(new le(.024,.03,.09,20),f);A.position.set(e-.5,u+.105,w(o-.03)),p(A),p(Et(.015,.025,x,e-.5,u+.16,w(o-.03),16)),p(ht(.11,.075,.09,.018,_,e-.18,u+.047,w(o-.03),5)),p(new Z(new le(.205,.19,.12,48),m)),c.children[c.children.length-1].position.set(e,i+.47,h);const T=new Z(new xe(.192,.012,10,48),x);T.rotation.x=Math.PI/2,T.position.set(e,i+.535,h),p(T),p(new Z(new le(.19,.19,.025,48),_)).position.set(e,i+.535,h);for(const[C,R]of[[-.14,-.12],[.14,-.12],[-.14,.12],[.14,.12]]){const y=e+C,S=w(a+R);p(Ue([y,i+.01,S],[y-C*.12,i+.43,S-R*.12],.022,.014,m,14)),p(Et(.022,.035,x,y,i+.02,S,14))}return c}function px(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=["#9a826b","#a08a72","#927a64","#a58d73","#988069","#9f866c","#947c65","#a18970"];let i=733;const o=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let a=0;a<8;a+=1){const c=a*64;t.fillStyle=e[a],t.fillRect(c,0,64,512);for(let l=0;l<65;l+=1){const d=c+o()*64,h=(o()-.5)*12;t.beginPath(),t.moveTo(d,-10),t.bezierCurveTo(d+h,150,d-h,340,d+h*.3,522),t.strokeStyle=o()>.45?"#5c4938":"#c6b094",t.globalAlpha=.035+o()*.075,t.lineWidth=.4+o()*1.1,t.stroke()}t.globalAlpha=.42,t.fillStyle="#4b3b2e",t.fillRect(c,0,1,512);for(let l=0;l<3;l+=1){const d=(l*197+a*71)%512;t.fillRect(c,d,64,1)}}t.globalAlpha=1;const s=new On(n);return s.colorSpace=Le,s.wrapS=s.wrapT=vn,s.repeat.set(4,4),s.anisotropy=8,s}const $h=[];let Bd=0;const dc=new Ui,kd=new Map;function mx(n){const t=kd.get(n)||0;return kd.set(n,t+1),t===0?n:`${n}（${t+1}）`}function n0(n,t){if(!n||!t)return n;Bd+=1;const e=Object.assign({},t,{category:t.category||"other",name:mx(t.name)});n.updateWorldMatrix(!0,!0),dc.setFromObject(n);const i=dc.getSize(new U),o=dc.getCenter(new U);return n.userData.tag=Object.assign({id:`F${String(Bd).padStart(2,"0")}`},e,{size:{w:i.x,h:i.y,d:i.z},center:{x:o.x,y:o.y,z:o.z},cloneMaterials:()=>{n.traverse(s=>{s.isMesh&&!s.userData._matCloned&&!s.userData.tagbox&&(s.material=s.material.clone(),s.userData._matCloned=!0)})}}),$h.push(n),n}function ie(n,t){return n0(n,{...t,category:t.category||"furniture"})}function di(n,t){return n0(n,{...t,category:t.category||"other"})}function Se(n,t,e){const i=new Tt;return i.name=e.name,n.add(i),t(i),n0(i,{...e,category:e.category||"furniture"})}const gx=new fs({transparent:!0,opacity:0,depthWrite:!1});function Ur(n,t,e,i,o,s,a){const c=new Z(new De(o,s,a),gx);return c.position.set(t,e,i),c.renderOrder=-1,c.userData.tagbox=!0,c.castShadow=!1,c.receiveShadow=!1,n.add(c),n}function _x(){return $h}function xx(n){const t=Un("fine_grained_wood",{repeat:[4,4],color:16777215,normalScale:.22,roughness:.68,useColorMap:!1,envMapIntensity:.85});t.map=px(),t.bumpMap=t.map,t.bumpScale=.004;const e=document.createElement("canvas");e.width=512,e.height=512;const i=e.getContext("2d");i.fillStyle="#f2f0ec",i.fillRect(0,0,512,512);let o=137;const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let f=0;f<38;f+=1){const v=s()*512,b=s()*512,M=(s()-.5)*280,A=(s()-.5)*280,T=.015+s()*.04;i.strokeStyle=s()>.6?"#b8b0a4":s()>.5?"#8c8478":"#cfc8bc",i.globalAlpha=T,i.lineWidth=.8+s()*5,i.beginPath(),i.moveTo(v,b),i.bezierCurveTo(v+M*.3,b+A*.3,v+M*.7,b-A*.2,v+M,b+A),i.stroke()}i.globalAlpha=1;for(let f=0;f<60;f+=1)i.fillStyle="#e8e5e0",i.globalAlpha=.04+s()*.06,i.beginPath(),i.ellipse(s()*512,s()*512,4+s()*18,3+s()*12,s()*3.14,0,6.28),i.fill();i.globalAlpha=1;const a=new On(e);a.colorSpace=Le,a.wrapS=a.wrapT=vn,a.repeat.set(2,2),a.anisotropy=8;const c=new Ee({map:a,color:16118767,roughness:.18,metalness:.02,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1.2,bumpMap:a,bumpScale:.001}),l=Un("concrete_floor_03",{repeat:[4,4],color:14475999,normalScale:.4,roughness:.82}),d=new Ee({color:13222322,roughness:.94,sheen:.55,sheenRoughness:.6,sheenColor:new Yt(16775144)});je(d,{normalScale:.35,rough:!0,repeat:[3,3]});const h=new Ee({color:7306619,roughness:.92,sheen:.6,sheenRoughness:.55,sheenColor:new Yt(14674148)});je(h,{normalScale:.35,rough:!0,repeat:[3,3]});const u=new Ee({color:15657439,roughness:.97,sheen:.45,sheenRoughness:.7,sheenColor:new Yt(16777215)});je(u,{normalScale:.3,rough:!0,repeat:[3,3]});const p=new Ee({color:8416084,roughness:.58,clearcoat:.4,clearcoatRoughness:.5});je(p,{normalScale:.25,rough:!0,repeat:[2,2]});const m=new wt({color:11450296,roughness:.22,metalness:.9});je(m,{rough:!0,repeat:[2,2]});const _=new wt({color:2106920,roughness:.32,metalness:.35});je(_,{normalScale:.15,rough:!0,repeat:[2,2]});const x=new Ee({color:15987437,roughness:.5,clearcoat:.6,clearcoatRoughness:.28});je(x,{normalScale:.12,rough:!0,repeat:[2,2]});const g=new wt({color:3235408,roughness:.85});return je(g,{grunge:1,normalScale:.3,rough:!0,repeat:[2,2]}),{...n,floor:t,marble:c,tile:l,fabric:d,fabricDark:h,linen:u,leather:p,metal:m,black:_,white:x,green:g,light:new wt({color:16774104,emissive:16767386,emissiveIntensity:.42})}}function i0(n,t,e,i,o,s,a,c=null){const l=new De(i-e,r(14),s-o),d=new Z(l,c?[c,c,t,c,c,c]:t);if(d.position.set((e+i)/2,a-r(7),w((o+s)/2)),d.castShadow=!0,d.receiveShadow=!0,n.add(d),c){const h=a-r(14),u=Math.min(-r(45),h-r(14));n.add(k(i-e,h-u,s-o,c,(e+i)/2,(h+u)/2,w((o+s)/2)))}}function o0(n,t,e,i={}){const{stairOpening:o=!1,bathroomDrop:s=!1,serviceRoom:a=!1,foundation:c=!1,northAnteroom:l=!1,northAnteroomFrom:d=r(1100)}=i,h=(u,p,m,_,x,g=e)=>i0(n,u,p,m,_,x,g,c?t.plinth:null);h(t.floor,me[2],me[4],we.A,we.C),h(t.floor,me[3],me[4],we.C,we.E),h(s?t.tile:t.floor,me[1],me[3],we.C,we.E,s?e-r(40):e),h(t.floor,me[1],me[3],we.E,we.F),h(t.floor,me[3],me[4],we.E,we.F),h(t.floor,me[2],me[4],we.F,we.G),h(t.floor,me[4],r(800),we.A,r(442)),h(t.floor,me[4],me[7],r(442),r(922)),h(t.floor,me[7],me[8],r(292),r(922)),h(t.floor,me[4],me[5],r(922),l?d:we.G),l&&h(t.tile,me[4],me[5],d,we.G,e-r(40)),h(s?t.tile:t.floor,me[4],me[5],we.G,we.H,s?e-r(40):e),o?h(t.floor,me[5],r(982),r(1312),we.H):h(t.floor,me[5],r(982),r(922),we.H),h(a?t.tile:t.floor,me[7],me[8],r(922),we.H,a?e-r(5):e)}function hc(n,t,e,i,o=0,s=2.5,a=3){const c=new Tt;c.add(ht(s,.24,.9,.035,n.fabricDark,0,.28,0,4)),c.add(ht(s,.65,.2,.05,n.fabricDark,0,.66,-.38,4)),c.add(ht(.18,.52,.9,.055,n.fabricDark,-s/2+.09,.49,0,4)),c.add(ht(.18,.52,.9,.055,n.fabricDark,s/2-.09,.49,0,4));for(const d of[-s/2+.09,s/2-.09])c.add(ht(.2,.04,.92,.018,n.leather,d,.77,0,3));c.add(ht(s,.05,.23,.02,n.leather,0,1,-.38,3));const l=(s-.42)/a;for(let d=0;d<a;d+=1){const h=-s/2+.21+l*(d+.5);c.add(ht(l-.025,.14,.65,.05,n.fabric,h,.47,.06,4));const u=ht(l-.04,.42,.15,.06,n.fabric,h,.75,-.28,4);u.rotation.x=-.12,c.add(u)}for(const d of[-1,1]){const h=ht(.3,.3,.11,.04,n.leather,d*(s/2-.36),.7,-.14,4);h.rotation.z=d*.18,c.add(h)}for(const d of[-s/2+.16,s/2-.16])for(const h of[-.3,.3])c.add(Ue([d,.01,h],[d,.16,h],.02,.025,n.dark,14));return c.position.set(t,i,w(e)),c.rotation.y=o,c}function vx(n,t,e,i,o=0){const s=new Tt,a=new wt({color:15656406,roughness:.36}),c=new wt({color:14273465,roughness:.78}),l=new wt({color:12163682,roughness:.25,metalness:.78});s.add(ht(.416,.08,.416,.025,a,0,.384,0,5)),s.add(ht(.37,.055,.37,.035,c,0,.447,0,6)),s.add(ht(.34,.47,.075,.035,a,0,.63,-.17,6)),s.add(ht(.29,.37,.025,.025,c,0,.66,-.212,6)),s.add(ht(.38,.045,.08,.025,a,0,.87,-.17,6));const d=new Z(new oe(.045,18,12),l);d.scale.set(1.6,.55,.3),d.position.set(0,.87,-.22),s.add(d);for(const[u,p]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])s.add(Ue([u,.012,p],[u*.86,.37,p*.86],.018,.026,a,16)),s.add(Et(.02,.04,l,u,.02,p,14));const h=[[-.178,.478,-.178],[.178,.478,-.178],[.178,.478,.178],[-.178,.478,.178]].map(u=>new U(...u));return s.add(new Z(new Wn(new Qn(h,!0),48,.004,8,!0),l)),s.position.set(t,i,w(e)),s.rotation.y=o,s}function Qr(n,t={}){const{textureBase:e="#6b4b38",wood:i=14274501,darkWood:o=11049355,raisedWood:s=14669259,doorWood:a=12891816,roughness:c=.46,clearcoat:l=.12}=t,d=document.createElement("canvas");d.width=512,d.height=512;const h=d.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,512);let u=417;const p=()=>(u=u*16807%2147483647,(u-1)/2147483646);for(let x=0;x<520;x+=1){const g=p()*512,f=(p()-.5)*26;h.beginPath(),h.moveTo(g,-16),h.bezierCurveTo(g+f,130,g-f*.6,340,g+f*.25,528),h.strokeStyle=p()>.5?"#2a1c13":"#a9886c",h.globalAlpha=.012+p()*.035,h.lineWidth=.35+p()*1.4,h.stroke()}for(let x=0;x<22;x+=1){const g=p()*512,f=(p()-.5)*60;h.beginPath(),h.moveTo(g,-20),h.bezierCurveTo(g+f,140,g-f*.5,360,g+f*.2,532),h.strokeStyle=x%3===0?"#a9886c":"#33231a",h.globalAlpha=.014+p()*.026,h.lineWidth=1.5+p()*4,h.stroke()}for(let x=0;x<120;x+=1){const g=p()*512,f=p()*512;h.beginPath(),h.moveTo(g,f),h.lineTo(g+(p()-.5)*2,f+3+p()*12),h.strokeStyle="#1d130d",h.globalAlpha=.025+p()*.045,h.lineWidth=.45+p()*.7,h.stroke()}h.globalAlpha=1;const m=new On(d);m.colorSpace=Le,m.wrapS=m.wrapT=vn,m.repeat.set(1.5,1),m.anisotropy=n.wood.map.anisotropy;const _=(x,g,f=!1)=>{const v=new Ee({color:x,map:m,normalMap:n.wood.normalMap,normalScale:new Ct(.14,.14),roughnessMap:n.wood.roughnessMap,roughness:g,metalness:0,envMapIntensity:.9,clearcoat:l,clearcoatRoughness:.52,bumpMap:m,bumpScale:.005});return f&&(v.map=m.clone(),v.map.center.set(.5,.5),v.map.rotation=Math.PI/2,v.map.repeat.set(1,1.5),v.bumpMap=v.map),v};return{wood:_(i,c),darkWood:_(o,c+.06),raisedWood:_(s,c-.04,!0),doorWood:_(a,c+.02,!0)}}function Hd(n,t,e,i,o=0){const s=new Tt,a=n.wood,c=n.darkWood||n.dark,l=n.raisedWood||a,d=.336,h=(v,b,M=a,A=56,T=16)=>{const C=new Qn(v.map(R=>new U(...R)));return new Z(new Wn(C,A,b,T,!1),M)},u=(v=1)=>{const b=.224*v,M=-.203*v,A=.112*v,T=.224*v,C=.098*v,R=new Mn;return R.moveTo(-b,M),R.lineTo(b,M),R.lineTo(b,A),R.quadraticCurveTo(b,T,C,T),R.lineTo(-C,T),R.quadraticCurveTo(-b,T,-b,A),R.closePath(),R},p=new Z(new ei(u(),{depth:.049,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:28}),a);p.rotation.x=-Math.PI/2,p.position.y=d-.0245,p.castShadow=!0,p.receiveShadow=!0,s.add(p);const m=new Z(new ei(u(.92),{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3,curveSegments:28}),l);m.rotation.x=-Math.PI/2,m.position.y=d+.028,s.add(m),s.add(ht(.392,.049,.018,.006,c,0,d-.05,-.175)),s.add(ht(.413,.049,.018,.006,c,0,d-.05,.186));for(const v of[-.2,.2])s.add(ht(.018,.049,.35,.006,c,v,d-.05,0));for(const v of[-1,1]){for(const b of[-1,1])s.add(Ue([v*.21,.02,b*.182],[v*.2,d-.021,b*.165],.024,.02,a,20));s.add(Ue([v*.2,.105,-.168],[v*.2,.105,.168],.008,.008,c,14))}s.add(Ue([-.2,.119,.168],[.2,.119,.168],.011,.011,a,16)),s.add(Ue([-.2,.091,-.168],[.2,.091,-.168],.009,.009,c,14)),s.add(h([[-.175,d-.042,.2],[-.105,d-.091,.2],[0,d-.105,.2],[.105,d-.091,.2],[.175,d-.042,.2]],.01,l,48));const _=[[.231,.56,.175],[.259,.588,.056],[.245,.63,-.119],[.175,.679,-.217],[0,.714,-.252],[-.175,.679,-.217],[-.245,.63,-.119],[-.259,.588,.056],[-.231,.56,.175]];s.add(h(_,.024,a,96));for(const v of[-1,1]){const b=new Z(new oe(.024,24,16),a);b.position.set(v*.231,.56,.175),s.add(b),s.add(h([[v*.189,d+.014,.154],[v*.21,.441,.168],[v*.231,.56,.175]],.018)),s.add(h([[v*.189,d+.014,-.14],[v*.21,.504,-.161],[v*.224,.658,-.175]],.019)),s.add(h([[v*.203,d+.021,.014],[v*.224,.469,.01],[v*.252,.602,-.014]],.013,c))}const x=new Mn;x.moveTo(-.07,0),x.bezierCurveTo(-.091,.084,-.06,.189,-.084,.301),x.quadraticCurveTo(0,.336,.084,.301),x.bezierCurveTo(.06,.189,.091,.084,.07,0),x.closePath();const g=new Z(new ei(x,{depth:.018,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:3,curveSegments:32}),l);g.position.set(0,d+.01,-.172),g.rotation.x=-.11,s.add(g);const f=new Z(new xe(.039,.006,12,40),c);return f.scale.y=1.35,f.position.set(0,.553,-.144),s.add(f),s.position.set(t,i,w(e)),s.rotation.y=o,s}function Mx(n,t,e){const s=new Tt;t.add(s);const a=new wt({color:15656406,roughness:.34}),c=new wt({color:13877933,roughness:.42}),l=new wt({color:12163682,roughness:.24,metalness:.8}),d=new wt({color:15196115,roughness:.25});s.add(Et(.78,.08,d,11.6,e+.765,w(5.9),112));const h=new Z(new xe(.758,.016,14,112),l);h.rotation.x=Math.PI/2,h.position.set(11.6,e+.765,w(5.9)),s.add(h);const u=new Z(new xe(.69,.004,10,128),l);u.rotation.x=Math.PI/2,u.position.set(11.6,e+.807,w(5.9)),s.add(u),s.add(Et(.69,.105,c,11.6,e+.675,w(5.9),96));const p=new Z(new xe(.69,.012,10,96),l);p.rotation.x=Math.PI/2,p.position.set(11.6,e+.625,w(5.9)),s.add(p);const m=new Z(new xe(.704,.008,10,96),a);m.rotation.x=Math.PI/2,m.position.set(11.6,e+.72,w(5.9)),s.add(m);const _=new Z(new An([[.17,.04],[.23,.075],[.22,.12],[.16,.17],[.125,.24],[.14,.31],[.12,.39],[.15,.48],[.19,.56],[.21,.63],[.19,.7],[.17,.73]].map(([f,v])=>new Ct(f,v)),72),a);_.position.set(11.6,e,w(5.9)),_.castShadow=!0,_.receiveShadow=!0,s.add(_);for(const[f,v]of[[.15,.2],[.13,.41],[.19,.69]]){const b=new Z(new xe(f,.006,10,56),l);b.rotation.x=Math.PI/2,b.position.set(11.6,e+v,w(5.9)),s.add(b)}for(let f=0;f<4;f+=1){const v=f*Math.PI/2+Math.PI/4,b=11.6+Math.sin(v)*.31,M=w(5.9+Math.cos(v)*.31);s.add(Ue([11.6+Math.sin(v)*.13,e+.36,w(5.9+Math.cos(v)*.13)],[b,e+.035,M],.065,.038,a,20));const A=new Z(new oe(.075,20,12),l);A.scale.set(1.15,.42,.72),A.position.set(b,e+.055,M),s.add(A)}s.add(Et(.42,.018,n.glass,11.6,e+.845,w(5.9),72));const x=new Z(new xe(.42,.006,8,72),l);x.rotation.x=Math.PI/2,x.position.set(11.6,e+.854,w(5.9)),s.add(x),s.add(Et(.055,.13,n.white,11.6,e+.925,w(5.9),32)),s.add(Et(.035,.03,n.white,11.6,e+1.005,w(5.9),32));for(const[f,v,b]of[[.03,.01,.2],[-.04,-.03,-.25],[.01,-.05,.1]]){const M=new Z(new le(.004,.006,.22,8),n.dark);M.position.set(11.6+f,e+1.12,w(5.9+v)),M.rotation.z=b,s.add(M);const A=new Z(new oe(.018,12,10),n.white);A.position.set(11.6+f+Math.sin(b)*.11,e+1.24,w(5.9+v)),s.add(A)}ie(s,{name:"堂屋 · 八仙圆桌",room:"堂屋",floor:"一层",material:"细木圆桌 / 玻璃转盘",desc:"堂屋中心八仙圆桌，独脚柱石座，转盘上供白瓷瓶。"});const g=["北","东北","东","东南","南","西南","西","西北"];for(let f=0;f<8;f+=1){const v=f*Math.PI/4,b=Math.sin(v),M=Math.cos(v);t.add(ie(vx(n,11.6+b*1.1,5.9+M*1.1,e,-v),{name:`堂屋 · 圆桌餐椅 ${g[f]}（${f+1}号）`,room:"堂屋",floor:"一层",material:"细木椅 / 软包座面",desc:"八仙圆桌围合的第 "+(f+1)+" 把餐椅，面心而放。"}))}for(let f=0;f<8;f+=1){const v=f*Math.PI/4,b=Math.sin(v),M=Math.cos(v),A=new Tt;A.add(Et(.13,.01,n.white,0,.833,0,40)),A.add(Et(.105,.005,n.white,0,.84,0,40)),A.position.set(11.6+b*.52,e,w(5.9+M*.52)),t.add(ie(A,{name:`堂屋 · 圆桌茶盏 ${g[f]}（${f+1}号）`,room:"堂屋",floor:"一层",material:"白瓷 / 叠盏",desc:"八仙圆桌转盘上的第 "+(f+1)+" 只茶盏。"}))}}function yx(n,t,e,i,o){const s=new Tt,a=new wt({color:2435370,roughness:.38,metalness:.72,envMapIntensity:.85}),c=new wt({color:4209205,roughness:.3,metalness:.78,envMapIntensity:1}),l=new wt({color:1119253,roughness:.28,metalness:.82}),d=new Ee({color:10137522,roughness:.1,metalness:.08,transparent:!0,opacity:.2,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.12,side:Ke}),h=[new wt({color:16757575,emissive:16742942,emissiveIntensity:2.6,roughness:1}),new wt({color:16767370,emissive:16757575,emissiveIntensity:3.2,roughness:1}),new wt({color:16742958,emissive:16734738,emissiveIntensity:2.2,roughness:1})],u=new wt({color:16751164,emissive:16731918,emissiveIntensity:1.8,roughness:1}),p=new wt({color:2365973,roughness:.92,emissive:16734738,emissiveIntensity:.3}),m=.62,_=1.36,x=.13,g=.69,f=g-x,v=-m/2-.014;s.add(ht(.7,.13,1.48,.014,a,0,.065,0,3)),s.add(ht(.68,.018,1.46,.005,l,0,.131,0,2)),s.add(k(m,.035,_,a,0,x+.0175,0)),s.add(k(m,.035,_,a,0,g-.0175,0)),s.add(k(.024,f-.04,_,a,m/2-.012,(x+g)/2,0));for(const ut of[-m/2+.018,m/2-.018])for(const J of[-_/2+.018,_/2-.018])s.add(ht(.036,f-.04,.036,.004,a,ut,(x+g)/2,J,2));const b=.425;for(const ut of[-.44,.44])s.add(ht(.035,.43,.035,.005,l,v,b,ut,2));for(const ut of[.2275,.6225])s.add(ht(.035,.035,.92,.005,l,v,ut,0,2));const M=k(.006,.36,.85,d,v+.006,b,0);M.castShadow=!1,M.receiveShadow=!1,s.add(M);for(const ut of[-.405,.405])for(const J of[.245,.605]){const ft=new Z(new oe(.008,10,8),n.brass);ft.position.set(v-.021,J,ut),s.add(ft)}s.add(ht(.008,.006,.78,.002,n.brass,v-.02,.655,0,2)),s.add(ht(.035,.065,.92,.004,a,v,.1775,0,2));const A=Et(.009,.3,l,v-.042,.18,0,12);A.rotation.x=Math.PI/2,s.add(A);for(const ut of[-.11,.11]){const J=Et(.007,.035,l,v-.025,.18,ut,10);J.rotation.z=Math.PI/2,s.add(J)}s.add(Et(.012,.15,l,v-.06,.43,-.41,16));for(const ut of[.37,.49]){const J=Et(.008,.045,l,v-.038,ut,-.41,12);J.rotation.z=Math.PI/2,s.add(J)}for(const ut of[.28,.57])s.add(Et(.014,.07,l,v-.012,ut,.41,16));for(const ut of[-1,1]){const J=ut*(_/2+.004),ft=k(.4,.245,.006,d,-.01,b,J);ft.castShadow=!1,ft.receiveShadow=!1,s.add(ft);for(const lt of[b-.14,b+.14])s.add(ht(.47,.035,.025,.004,l,-.01,lt,J,2));for(const lt of[-.215,.195])s.add(ht(.035,.315,.025,.004,l,lt,b,J,2));s.add(k(m-.05,.075,.024,a,0,.1925,J)),s.add(k(m-.05,.065,.024,a,0,.6225,J))}s.add(k(.012,.39,1.25,p,m/2-.03,.415,0)),s.add(k(.5,.018,1.25,p,-.015,.178,0));for(const[ut,J,ft,lt]of[[-.1,.225,-.04,1.05],[.08,.225,.05,.95],[-.02,.28,0,.78]]){const St=Et(.045,lt,n.wood,ut,J,ft,16);St.rotation.x=Math.PI/2,s.add(St)}for(const[ut,J,ft]of[[-.12,-.5,.035],[-.08,.42,.04],[.02,-.3,.038],[.09,.33,.033],[.11,-.06,.036],[.04,.12,.034]]){const lt=new Z(new oe(ft,12,8),u);lt.scale.y=.5,lt.position.set(ut,.198,J),s.add(lt)}const T=[],C=[[-.12,-.5,.8,.24,2],[-.08,-.28,1,.34,0],[0,-.06,1.05,.4,1],[.08,.16,.95,.36,0],[.12,.42,.85,.3,1],[-.04,.5,.8,.26,2],[.02,.28,.9,.32,0]];for(const[ut,J,ft,lt,St]of C){const K=[new Ct(0,-lt*.5),new Ct(.0465,-lt*.42),new Ct(.075,-lt*.17),new Ct(.06149999999999999,lt*.08),new Ct(.0405,lt*.29),new Ct(.0165,lt*.43),new Ct(0,lt*.5)],Q=new An(K,18),xt=new Tt,nt=new Z(Q,h[St]);nt.castShadow=!1,nt.receiveShadow=!1;const at=new Z(Q,h[St===2?1:2]);at.scale.set(.48,.68,.48),at.position.y=-lt*.025,at.castShadow=!1,at.receiveShadow=!1,xt.add(nt,at),xt.position.set(ut,.22+lt/2,J),xt.scale.z=ft,xt.userData.baseY=.22,xt.userData.fullHeight=lt,s.add(xt),T.push(xt)}const R=[],y=new oe(.005,6,5),S=new fs({color:16761975,transparent:!0,opacity:.8,blending:wc,depthWrite:!1});for(let ut=0;ut<7;ut+=1){const J=new Z(y,S.clone());J.position.set(-.12+ut%4*.075,.26+ut%3*.04,-.38+ut*.12),J.userData.phase=ut*.73,J.userData.baseX=J.position.x,J.castShadow=!1,J.receiveShadow=!1,s.add(J),R.push(J)}const D=new ca(16747325,1.5,3.4,2);D.userData.alwaysOn=!0,D.position.set(-.08,.43,0),s.add(D),s.userData.update=ut=>{T.forEach((ft,lt)=>{const St=ut*(6.5+lt*1.45)+lt*1.9;ft.scale.x=.88+Math.sin(St)*.14,ft.scale.y=.82+Math.sin(St*1.35+1.1)*.2,ft.position.y=ft.userData.baseY+ft.userData.fullHeight*ft.scale.y/2,ft.rotation.z=Math.sin(St*.75)*.07});const J=.82+Math.sin(ut*9.3)*.09+Math.sin(ut*23.7+2)*.05;D.intensity=1.5*J,p.emissiveIntensity=.24+J*.12,u.emissiveIntensity=1.55+Math.sin(ut*5.1)*.24+Math.sin(ut*13.7)*.08,R.forEach(ft=>{const lt=(ut*.42+ft.userData.phase)%1;ft.position.y=.24+lt*.29,ft.position.x=ft.userData.baseX+Math.sin(ut*2.1+ft.userData.phase)*.025,ft.material.opacity=Math.max(0,Math.sin(lt*Math.PI))*.72,ft.scale.setScalar(.55+Math.sin(ut*8+ft.userData.phase)*.22)})},s.add(ht(.867,.04,1.6,.012,c,0,.71,0,3));const z=Et(.012,1.42,l,-.405,.665,0,16);z.rotation.x=Math.PI/2,s.add(z);for(const ut of[-.6,.6]){const J=Et(.01,.09,l,-.365,.665,ut,12);J.rotation.z=Math.PI/2,s.add(J)}for(const ut of[-1,1])s.add(ht(.005,.004,1.42,.001,n.brass,ut*.424,.733,0,2)),s.add(ht(.79,.004,.005,.001,n.brass,0,.733,ut*.785,2));const L=(ut,J)=>{s.add(Et(J,.006,l,-.12,.733,ut,40));for(const ft of[J*.42,J*.7,J*.92]){const lt=new Z(new xe(ft,.003,6,40),c);lt.rotation.x=Math.PI/2,lt.position.set(-.12,.738,ut),s.add(lt)}};L(-.42,.14),L(.1,.115);const F=.22,X=.52,W=de-r(14),V=W-.73;s.add(Et(.057,V,a,F,.73+V/2,X,32)),s.add(Et(.085,.025,l,F,.7425,X,32)),s.add(Et(.082,.02,l,F,W-.01,X,32));const j=new Z(new xe(.066,.004,8,32),n.brass);j.rotation.x=Math.PI/2,j.position.set(.22,.757,.52),s.add(j);const rt=new Z(new xe(.063,.003,8,32),n.brass);rt.rotation.x=Math.PI/2,rt.position.set(.22,W-.045,.52),s.add(rt),s.rotation.y=Math.PI/2,s.position.set(e,o,w(i)),t.add(s)}function wx(n,t,e,i,o){const s=Qr(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:l}=s,d={...n,...Qr(n,{textureBase:"#573c2c",wood:14735052,darkWood:11049870,raisedWood:15327447,doorWood:13287348,roughness:.38,clearcoat:.28})};t.add(ht(.85,.085,2.35,.012,a,e,o+.78,w(i),4)),t.add(ht(.8,.028,2.26,.008,c,e,o+.735,w(i))),t.add(ht(.77,.018,2.25,.006,l,e,o+.831,w(i)));for(const J of[-.405,.405])t.add(ht(.018,.022,2.28,.006,c,e+J,o+.812,w(i))),t.add(ht(.035,.12,2.04,.012,c,e+J*.82,o+.66,w(i))),t.add(ht(.018,.018,1.94,.006,l,e+J*.84,o+.625,w(i)));for(const J of[-1,1])t.add(ht(.68,.12,.035,.012,c,e,o+.66,w(i+J)));for(const J of[-.32,.32]){for(const ft of[-1,1])t.add(Ue([e+J*1.08,o+.03,w(i+ft*1.03)],[e+J*.96,o+.735,w(i+ft*.97)],.036,.028,a,20)),t.add(Ue([e+J,o+.53,w(i+ft*.96)],[e+J,o+.69,w(i+ft*.79)],.017,.017,l,12));t.add(Ue([e+J*1.08,o+.17,w(i-1.02)],[e+J*1.08,o+.17,w(i+1.02)],.018,.018,a,16))}for(const J of[-1,1])t.add(Ue([e-.346,o+.17,w(i+J*1.02)],[e+.346,o+.17,w(i+J*1.02)],.018,.018,a,16));for(const J of[-.63,0,.63])t.add(Hd(d,e+.76,i+J,o,-Math.PI/2));t.add(Hd(d,e-.67,i,o,Math.PI/2));const h=new Ee({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),u=new Ee({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),p=new wt({color:12558440,roughness:.56}),m=new wt({color:2302754,roughness:.46}),_=new wt({color:4862756,roughness:.5}),x=new Ee({color:8068906,roughness:.22,clearcoat:1,clearcoatRoughness:.2}),g=(J,ft,lt=48)=>new Z(new An(J.map(([St,ot])=>new Ct(St,ot)),lt),ft),f=new Tt;f.position.set(e,o+.84,w(i)),t.add(f),f.add(ht(.34,.018,.5,.006,m,0,.009,0,3));for(const[J,ft,lt,St]of[[.02,.5,.16,0],[.02,.5,-.16,0],[.3,.02,0,-.24],[.3,.02,0,.24]])f.add(ht(J,.022,ft,.006,m,lt,.024,St));for(let J=0;J<12;J+=1)f.add(ht(.019,.007,.44,.003,p,.132-J*.024,.028,0,2));const v=new Tt;v.position.set(.03,.032,-.12),f.add(v),v.add(g([[0,0],[.044,0],[.049,.004],[.057,.018],[.062,.042],[.057,.066],[.043,.086],[.034,.094]],h));const b=new Z(new oe(.035,36,14,0,Math.PI*2,0,Math.PI/2),h);b.scale.y=.5,b.position.y=.094,v.add(b);const M=new Z(new xe(.0345,.0012,6,36),u);M.rotation.x=Math.PI/2,M.position.y=.096,v.add(M),v.add(Et(.004,.007,u,0,.106,0,14));const A=new Z(new oe(.0075,18,12),x);A.position.y=.115,v.add(A),v.add(new Z(new Wn(new Qn([new U(0,.03,-.05),new U(0,.04,-.072),new U(0,.058,-.09)]),24,.0085,10,!1),h)),v.add(new Z(new Wn(new Qn([new U(0,.062,.058),new U(0,.135,.05),new U(0,.168,0),new U(0,.135,-.05),new U(0,.062,-.058)]),48,.0024,8,!1),u));const T=new Tt;T.position.set(-.095,.032,-.055),f.add(T),T.add(g([[0,0],[.026,0],[.03,.004],[.036,.02],[.038,.04],[.033,.052],[.031,.056]],h));const C=new Z(new xe(.0315,.0011,6,32),u);C.rotation.x=Math.PI/2,C.position.y=.057,T.add(C),T.add(new Z(new Wn(new Qn([new U(0,.048,-.034),new U(0,.046,-.054),new U(0,.028,-.058),new U(0,.018,-.038)]),24,.005,8,!1),_));const R=[[0,0],[.013,0],[.017,.002],[.022,.007],[.026,.018],[.0275,.028],[.025,.029],[.0235,.019],[.02,.009],[0,.007]];for(const[J,ft]of[[.08,-.08],[.08,.03],[.08,.14],[-.03,-.08],[-.03,.03],[-.03,.14]]){const lt=g(R,h,40);lt.position.set(J,.032,ft),f.add(lt);const St=new Z(new xe(.0268,.0011,6,32),u);St.rotation.x=Math.PI/2,St.position.set(J,.0605,ft),f.add(St)}const y=new Tt;y.position.set(e,o+.84,w(i+.82)),t.add(y);const S=new Ee({color:4542036,roughness:.42,clearcoat:.35,clearcoatRoughness:.4});y.add(ht(.24,.07,.34,.012,S,0,.043,0,3)),y.add(ht(.262,.016,.362,.006,S,0,.084,0,3));for(const[J,ft]of[[-.09,-.13],[-.09,.13],[.09,-.13],[.09,.13]])y.add(ht(.052,.016,.052,.006,S,J,.008,ft,2));const D=new wt({color:5269050,roughness:.96});y.add(ht(.22,.016,.318,.005,D,0,.081,0,3));for(const[J,ft,lt]of[[-.05,-.09,.04],[.05,.08,.034],[-.07,.02,.03]]){const St=new Z(new oe(lt,14,10),D);St.scale.y=.35,St.position.set(J,.088,ft),y.add(St)}const z=new wt({color:4864558,roughness:.92}),L=(J,ft,lt=28)=>new Z(new Wn(new Qn(J.map(St=>new U(...St))),lt,ft,12,!1),z),F=[[0,.095,.015],[-.008,.15,0],[0,.198,.032],[-.008,.252,.004],[0,.303,-.018],[-.004,.358,.01]];y.add(L(F.slice(0,3),.032,40)),y.add(L(F.slice(2,5),.021,36)),y.add(L(F.slice(4),.013,28)),y.add(L([[-.004,.165,0],[-.02,.196,-.075],[-.022,.234,-.118]],.012,28)),y.add(L([[0,.205,.031],[0,.232,.09],[0,.26,.124]],.011,28)),y.add(L([[-.008,.252,.004],[.03,.288,-.052],[.046,.306,-.066]],.0085,24)),y.add(L([[-.008,.252,.004],[-.05,.278,.05],[-.06,.294,.062]],.0085,24)),y.add(L([[0,.303,-.018],[0,.34,.022]],.0072,16));let X=233;const W=()=>(X=X*16807%2147483647,(X-1)/2147483646),V=[new wt({color:15987436,roughness:.92,flatShading:!0}),new wt({color:15198945,roughness:.92,flatShading:!0})],j=new wt({color:8361571,roughness:.9,flatShading:!0}),rt=(J,ft,lt,St,ot,K)=>{for(let Q=0;Q<K;Q+=1){const xt=W()*Math.PI*2,nt=Math.sqrt(W()),at=.021+W()*.017,Rt=new Z(new li(at,1),V[Q%2]);Rt.position.set(J+Math.cos(xt)*St*nt,ft+(W()-.5)*.026,lt+Math.sin(xt)*ot*nt),Rt.scale.set(1,.7,1),Rt.castShadow=!0,y.add(Rt)}};rt(-.022,.246,-.12,.056,.078,10),rt(0,.272,.122,.058,.072,10),rt(0,.362,0,.07,.086,13),rt(.048,.312,-.062,.05,.062,8),rt(-.062,.3,.058,.05,.06,8),rt(-.05,.246,-.018,.046,.052,7);for(const[J,ft,lt]of[[-.032,.246,-.168],[-.014,.276,.17],[-.078,.338,.03],[.028,.332,-.104],[.036,.238,.07],[-.088,.288,-.02]]){const St=new Z(new li(.026,1),j);St.position.set(J,ft,lt),St.scale.y=.62,St.castShadow=!0,y.add(St)}const ut=new wt({color:9145220,roughness:.9,flatShading:!0});for(const[J,ft,lt]of[[-.06,.12,.024],[-.045,-.115,.02]]){const St=new Z(new Wl(lt,0),ut);St.position.set(J,.091,ft),St.rotation.set(J*7,ft*9,J*3),y.add(St)}}function Sx(n,t,e,i,o){const s=Qr(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:l}=s,d=new Tt;d.position.set(e,o,w(i)),t.add(d);const h=.32,u=2,p=.405,m=2;d.add(k(h-.03,.06,u-.03,c,0,.03,0)),d.add(ht(h,.32,u,.008,a,0,.22,0,3)),d.add(ht(h+.03,.025,u+.03,.006,c,0,p-.0125,0,2));for(const z of[-.75,-.25,.25,.75])d.add(ht(.012,.28,.46,.004,l,h/2+.005,.22,z,2)),d.add(Et(.011,.03,n.brass,h/2+.02,.22,z+.17,12));for(const z of[-.986,u/2-.014])d.add(ht(h,m-p,.028,.006,a,0,(p+m)/2,z,3));d.add(k(.016,m-p,u-.056,l,-h/2+.008,(p+m)/2,0)),d.add(ht(h+.05,.045,u+.05,.008,c,0,m+.0225,0,3));const _=[.72,1.06,1.4,1.72];for(const z of _)d.add(ht(h-.02,.022,u-.05,.004,a,0,z,0,2));for(const z of[-.5,0,.5])d.add(ht(h-.03,m-p-.02,.026,.005,a,0,(p+m)/2,z,2));for(const[z,L,F]of[[-.25,p,.72],[.25,1.06,1.4],[-.75,1.4,1.72],[.75,.72,1.06]])d.add(ht(h-.03,F-L,.024,.005,a,0,(L+F)/2,z,2));const x=new Ee({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),g=new Ee({color:9413516,roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.9}),f=new wt({color:4864558,roughness:.62}),v=new wt({color:15196112,roughness:.92}),b=new Ee({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),M=new wt({color:15920352,roughness:.95}),A=(z,L,F,X=.042,W=.13)=>{const V=new Tt;V.position.set(.01,L,z),d.add(V),V.add(Et(X,W,F,0,W/2,0,20)),V.add(Et(X*.98,.012,F,0,W-.004,0,20)),V.add(Et(X*1.04,.014,b,0,W+.011,0,20)),V.add(Et(.008,.012,b,0,W+.024,0,10)),V.add(k(.002,.05,.036,M,X+.001,W*.52,0))},T=(z,L,F=x)=>{const X=new Z(new le(.027,.019,.038,20),F);X.position.set(.01,L+.019,z),d.add(X);const W=new Z(new xe(.0268,.0011,6,24),b);W.rotation.x=Math.PI/2,W.position.set(.01,L+.038,z),d.add(W)},C=(z,L,F=.062)=>{const X=new Tt;X.position.set(.01,L,z),d.add(X);const W=new Z(new oe(F,24,16),x);W.scale.y=.76,W.position.y=F*.76,W.castShadow=!0,X.add(W),X.add(Et(F*.52,.011,x,0,F*1.52-.004,0,20)),X.add(Et(.007,.014,b,0,F*1.52+.006,0,12));const V=Et(.008,.07,x,F*.92,F*.9,0,10);V.rotation.z=-Math.PI/3.2,X.add(V);const j=new Z(new xe(F*.72,.0035,8,24,Math.PI),b);j.position.y=F*1.5,X.add(j)},R=(z,L)=>{const F=new Tt;F.position.set(.01,L,z),d.add(F);const X=new Z(new le(.052,.032,.05,20),x);X.position.y=.025,F.add(X);const W=new Z(new oe(.05,20,10,0,Math.PI*2,0,Math.PI/2),g);W.scale.y=.42,W.position.y=.05,F.add(W),F.add(Et(.009,.018,g,0,.085,0,12))},y=(z,L,F=1)=>{for(let X=0;X<F;X+=1){const W=Et(.055,.024,v,.01,L+.012+X*.026,z,24);d.add(W),d.add(k(.112,.003,.008,new wt({color:9383727,roughness:.8}),.01,L+.024+X*.026,z))}},S=(z,L)=>{d.add(ht(.2,.012,.16,.004,c,.01,L+.006,z,2)),C(z,L+.012,.05),T(z-.062,L+.012),T(z+.062,L+.012)},D=(z,L,F=.1,X=.12)=>{d.add(ht(.13,X,F,.004,l,.005,L+X/2,z,2)),d.add(k(.002,.05,F*.6,M,.071,L+X*.55,z)),d.add(Et(.009,.02,b,.02,L+X+.008,z,12))};A(-.85,p,f),A(-.72,p,x),A(-.6,p,f),y(-.15,p,3),S(.25,p),T(.62,p),T(.72,p),T(.82,p),A(-.72,.7325,x),A(-.58,.7325,f),y(-.2,.7325,2),C(.3,.7325),T(.68,.7325),T(.78,.7325),R(-.75,1.0725),A(.13,1.0725,f),A(.4,1.0725,x),T(.72,1.0725),D(-.9,1.4125),D(-.6,1.4125),C(.3,1.4125,.055),T(.75,1.4125),A(-.3,1.7325,x),A(-.16,1.7325,f),y(.3,1.7325,1),T(.72,1.7325),T(.82,1.7325)}function bx(n,t,e,i){const o=document.createElement("canvas");o.width=512,o.height=512;const s=o.getContext("2d");s.fillStyle="#9a8d7b",s.fillRect(0,0,512,512);let a=733;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<9e3;h+=1)s.fillStyle=c()>.5?"rgba(255, 248, 234, 0.07)":"rgba(62, 54, 42, 0.07)",s.fillRect(c()*512,c()*512,1.3,1.3);for(let h=0;h<512;h+=3)s.fillStyle=h%6===0?"rgba(255, 250, 240, 0.05)":"rgba(58, 50, 40, 0.04)",s.fillRect(h,0,1,512);s.strokeStyle="#776b59",s.lineWidth=34,s.strokeRect(34,34,444,444),s.strokeStyle="#615645",s.lineWidth=3,s.strokeRect(60,60,392,392),s.strokeStyle="rgba(104, 93, 77, 0.7)",s.lineWidth=10,s.strokeRect(80,80,352,352);const l=new On(o);l.colorSpace=Le,l.anisotropy=8;const d=new Z(new De(3.4,.012,3.4),new wt({map:l,roughness:.97}));d.position.set(t,i+.006,w(e)),d.receiveShadow=!0,n.add(d)}function Ex(n,t,e,i){const o=new Tt,s=new Ee({color:7960687,roughness:.55,clearcoat:.18,clearcoatRoughness:.5}),a=new Z(new le(.235,.195,.32,48),s);a.position.y=.16,a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=new Z(new le(.248,.242,.028,48),s);c.position.y=.334,o.add(c);const l=new Z(new le(.222,.214,.02,40),new wt({color:3878436,roughness:.96}));l.position.y=.348,o.add(l);const d=new wt({color:5599295,roughness:.95});for(const[x,g,f]of[[-.1,.05,.05],[.08,-.06,.045],[.02,.1,.038]]){const v=new Z(new oe(f,14,10),d);v.scale.y=.3,v.position.set(x,.356,g),o.add(v)}const h=new wt({color:5193518,roughness:.93}),u=(x,g,f=32)=>new Z(new Wn(new Qn(x.map(v=>new U(...v))),f,g,12,!1),h),p=[[.02,.35,0],[.055,.52,.02],[.01,.7,-.01],[-.055,.88,.01],[-.02,1.06,0],[.045,1.2,.01],[.02,1.32,0]];o.add(u(p.slice(0,4),.048,40)),o.add(u(p.slice(2,6),.032,40)),o.add(u(p.slice(4),.02,32)),o.add(u([[.055,.52,.02],[.15,.58,.03],[.24,.64,.02]],.017,28)),o.add(u([[.01,.7,-.01],[-.13,.76,-.02],[-.22,.82,-.01]],.015,28)),o.add(u([[-.055,.88,.01],[.1,.92,.02],[.21,.96,.01]],.014,28)),o.add(u([[-.02,1.06,0],[-.14,1.1,.01],[-.2,1.14,0]],.012,26)),o.add(u([[.045,1.2,.01],[.14,1.24,0],[.18,1.28,0]],.011,24)),o.add(u([[.02,1.32,0],[-.04,1.38,.01]],.009,20));const m=[new wt({color:3887924,roughness:.93,flatShading:!0}),new wt({color:4809792,roughness:.93,flatShading:!0})],_=(x,g,f,v,b)=>{for(let M=0;M<6;M+=1){const A=new Z(new li(1,1),m[b]),T=M*1.1+x*5;A.position.set(x+Math.cos(T)*v*.52,g+(M%3-1)*v*.17,f+Math.sin(T)*v*.44),A.scale.set(v*.7,v*.34,v*.6),A.castShadow=!0,o.add(A)}};return _(.25,.64,.02,.15,0),_(-.23,.8,-.01,.14,1),_(.08,.85,.06,.1,0),_(.22,.96,.01,.14,0),_(-.19,1.1,.01,.13,1),_(-.02,1.14,-.06,.1,0),_(.19,1.24,0,.12,0),_(.02,1.38,.01,.12,1),_(-.08,1.3,.06,.1,0),_(.03,1.48,-.01,.09,1),o.position.set(t,i,w(e)),o}function Tx(n,t,e,i,o){const d=new Tt,{wood:h,darkWood:u,raisedWood:p,doorWood:m}=Qr(n,{textureBase:"#6a4633",wood:14471108,darkWood:11180684,raisedWood:15129295,doorWood:13482923,roughness:.44,clearcoat:.22}),_=new Ee({color:12952421,metalness:.88,roughness:.24,envMapIntensity:1.5,clearcoat:.18,clearcoatRoughness:.22}),x=new Ee({color:6705207,metalness:.82,roughness:.34,envMapIntensity:1.25}),g=new Ee({color:15261645,roughness:.18,clearcoat:.85,clearcoatRoughness:.12}),f=new wt({color:9979181,roughness:.76}),v=new oe(1,10,6),b=(nt,at=.008,Rt=p)=>{const Xt=new Qn(nt.map(N=>new U(...N)));return new Z(new Wn(Xt,20,at,7,!1),Rt)},M=(nt,at,Rt,Xt,N=p,B=1)=>{const Y=new Z(v,N);return Y.scale.set(.032*B,.014*B,.007*B),Y.position.set(nt,at,Rt),Y.rotation.z=Xt,Y},A=(nt,at,Rt,Xt,N,B,Y)=>{const O=new Mn;O.moveTo(-nt/2+.012,-at/2),O.lineTo(nt/2-.012,-at/2),O.quadraticCurveTo(nt/2,-at/2,nt/2,-at/2+.012),O.lineTo(nt/2,at/2-.012),O.quadraticCurveTo(nt/2,at/2,nt/2-.012,at/2),O.lineTo(-nt/2+.012,at/2),O.quadraticCurveTo(-nt/2,at/2,-nt/2,at/2-.012),O.lineTo(-nt/2,-at/2+.012),O.quadraticCurveTo(-nt/2,-at/2,-nt/2+.012,-at/2);const it=new ei(O,{depth:Rt,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:3}),et=new Z(it,Xt);return et.position.set(N,B,Y),et};for(const nt of[-1,1]){const at=nt*1.15;d.add(k(.7,.82,.58,h,at,.5,0)),d.add(k(.76,.07,.63,u,at,.1,0));for(const st of[-.27,.27])for(const O of[-.23,.23])d.add(k(.075,.14,.075,u,at+st,.07,O));d.add(k(.56,.65,.025,u,at,.5,.302)),d.add(A(.48,.57,.018,m,at,.5,.315));for(const st of[-.21,.21])d.add(k(.022,.52,.02,p,at+st,.5,.346));for(const st of[.25,.75])d.add(k(.44,.022,.02,p,at,st,.346));const Rt=new Mn;Rt.moveTo(-.035,.06),Rt.bezierCurveTo(-.032,.025,-.065,.005,-.058,-.035),Rt.quadraticCurveTo(0,-.075,.058,-.035),Rt.bezierCurveTo(.065,.005,.032,.025,.035,.06),Rt.closePath();const Xt=new Z(new ei(Rt,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),p);Xt.position.set(at,.39,.342),d.add(Xt);for(const st of[-1,0,1]){const O=at+st*.09,it=st===0?.7:.65;d.add(b([[at,.43,.351],[at+st*.025,.53,.351],[at+st*.065,.59,.351],[O,it,.351]],.006)),d.add(M(at+st*.045-.025,.55,.354,.65)),d.add(M(at+st*.065+.025,.59,.354,-.55));for(let et=0;et<5;et+=1){const dt=et*Math.PI*2/5;d.add(M(O+Math.cos(dt)*.026,it+Math.sin(dt)*.026,.354,dt,p,.65))}}const N=at-nt*.19;d.add(k(.045,.07,.012,_,N,.7,.36));const B=new Z(new oe(.017,16,10),_);B.position.set(N,.71,.375),d.add(B);const Y=new Z(new xe(.025,.0045,8,24),_);Y.position.set(N,.68,.382),d.add(Y)}d.add(k(1.6,.75,.025,u,0,.5,-.27)),d.add(k(3.02,.25,.56,h,0,1,0));for(let nt=0;nt<5;nt+=1){const at=(nt-2)*.59;d.add(k(.55,.19,.025,u,at,1,.295)),d.add(A(.49,.135,.018,p,at,1,.315)),d.add(k(.065,.045,.01,_,at,1.015,.35));const Rt=new Z(new oe(.016,16,10),_);Rt.position.set(at,1.015,.366),d.add(Rt);const Xt=new Z(new xe(.024,.004,8,24),_);Xt.position.set(at,.99,.373),d.add(Xt)}d.add(ht(3.18,.075,.68,.01,h,0,1.16,0,3)),d.add(k(3.12,.018,.025,p,0,1.135,.35)),d.add(k(3.06,.025,.58,u,0,1.085,0)),d.add(ht(3.04,.03,.022,.006,p,0,.862,.302));for(const nt of[-1.475,-.885,-.295,.295,.885,1.475]){const at=new Z(new xe(.013,.0035,6,18),p);at.position.set(nt,.862,.316),d.add(at)}for(const nt of[-1,1]){d.add(ht(.018,.22,.016,.005,_,nt*1.5,1,.305,2));const at=ht(.24,.065,.7,.012,h,nt*1.57,1.235,0,3);at.rotation.z=nt*.32,d.add(at),d.add(en([nt*1.42,.89,.3],[nt*1.19,1.09,.3],.045,u));const Rt=new Z(new xe(.026,.005,8,20),u);Rt.position.set(nt*1.42,1.11,.305),Rt.rotation.z=Math.PI/2,Rt.scale.y=1.2,d.add(Rt)}const T=new Tt;T.scale.x=2.15/3.18,T.scale.z=.42/.68,T.position.z=-.34*(1-.42/.68);for(const nt of d.children.splice(0))T.add(nt);d.add(T);const C=.85,y=.05+.43-C/2,S=new Tt;S.position.set(0,0,y),S.scale.set(C,1,C),d.add(S),S.add(k(1,.075,1,h,0,.79,0)),S.add(k(.95,.02,.95,p,0,.752,0)),S.add(k(.9,.05,.9,u,0,.716,0));for(const nt of[-.44,.44])for(const at of[-.44,.44])S.add(k(.05,.7,.05,h,nt,.35,at)),S.add(k(.06,.028,.06,u,nt,.014,at));for(let nt=0;nt<4;nt+=1){const at=new Tt;at.rotation.y=nt*Math.PI/2;const Rt=1/2-.065;at.add(k(.83,.11,.05,h,0,.665,Rt));for(const N of[.612,.718])at.add(k(.78,.02,.02,p,0,N,Rt+.03));at.add(k(.72,.022,.022,p,0,.52,Rt+.03));for(const N of[-.33,.33])at.add(k(.022,.11,.022,p,N,.575,Rt+.03));const Xt=new Z(new xe(.03,.005,8,28),p);Xt.position.set(0,.664,Rt+.032),at.add(Xt);for(const N of[-1,1])at.add(b([[N*.025,.664,Rt+.03],[N*.1,.71,Rt+.03],[N*.2,.665,Rt+.03],[N*.18,.575,Rt+.03],[N*.12,.575,Rt+.03],[N*.11,.625,Rt+.03]],.005)),at.add(b([[N*.2,.65,Rt+.03],[N*.26,.7,Rt+.03],[N*.32,.645,Rt+.03],[N*.27,.58,Rt+.03]],.005)),at.add(M(N*.25,.615,Rt+.038,N*.5,p,.6));S.add(at)}const D=[[.055,0],[.085,.015],[.108,.055],[.103,.09],[.082,.115]].map(([nt,at])=>new Ct(nt,at)),z=new Z(new An(D,40),x);z.position.set(0,1.215,0),d.add(z);for(let nt=0;nt<3;nt+=1){const at=nt*Math.PI*2/3,Rt=new Z(new oe(.02,12,8),x);Rt.position.set(Math.cos(at)*.07,1.218,Math.sin(at)*.07),d.add(Rt)}for(const nt of[-1,1]){const at=new Z(new xe(.034,.007,8,24),x);at.rotation.y=Math.PI/2,at.position.set(nt*.112,1.29,0),d.add(at)}d.add(Et(.085,.018,x,0,1.334,0,32));const L=new Z(new oe(.018,16,10),x);L.position.set(0,1.35,0),d.add(L);const F=new wt({color:12143397,emissive:16734756,emissiveIntensity:.55,roughness:.9});for(const nt of[-.035,0,.035]){d.add(Et(.004,.22,u,nt,1.405,0,8));const at=new Z(new oe(.005,8,6),F);at.position.set(nt,1.516,0),d.add(at)}const X=[[.042,0],[.065,.018],[.076,.1],[.068,.18],[.04,.25],[.029,.3],[.03,.34],[.039,.35]].map(([nt,at])=>new Ct(nt,at)),W=new Z(new An(X,40),g),V=-.7;W.position.set(V,1.2,0),d.add(W);for(const[nt,at,Rt]of[[-.17,.29,.015],[.13,.34,-.02],[.03,.4,.025]])d.add(b([[V,1.51,0],[V+nt*.35,1.62,Rt*.4],[V+nt*.72,1.62+at*.55,Rt*.8],[V+nt,1.51+at,Rt]],.004,u));for(const[nt,at,Rt,Xt]of[[-.8,1.68,.01,.5],[-.86,1.77,.015,-.4],[-.76,1.74,.02,.9],[-.63,1.7,-.015,-.6],[-.58,1.81,-.02,.45],[-.66,1.79,0,-.8],[-.68,1.86,.02,.2],[-.72,1.82,.025,-.5],[-.67,1.91,.025,.8]])d.add(M(nt,at,Rt,Xt,f,.8));const j=document.createElement("canvas");j.width=512,j.height=512;const rt=j.getContext("2d"),ut=rt.createRadialGradient(256,256,60,256,256,256);ut.addColorStop(0,"#f1e9da"),ut.addColorStop(1,"#e2d7c4"),rt.fillStyle=ut,rt.beginPath(),rt.arc(256,256,254,0,Math.PI*2),rt.fill();let J=913;const ft=()=>(J=J*16807%2147483647,(J-1)/2147483646);rt.lineCap="round";const lt=(nt,at,Rt,Xt,N,B)=>{const Y=nt+Math.cos(Rt)*Xt,st=at+Math.sin(Rt)*Xt;if(rt.beginPath(),rt.moveTo(nt,at),rt.quadraticCurveTo((nt+Y)/2+(ft()-.5)*Xt*.35,(at+st)/2+(ft()-.5)*Xt*.35,Y,st),rt.strokeStyle="rgba(92, 72, 54, 0.62)",rt.lineWidth=N,rt.stroke(),B===0){rt.globalAlpha=.5;for(let it=0;it<9;it+=1)rt.beginPath(),rt.ellipse(Y+(ft()-.5)*34,st+(ft()-.5)*30,3+ft()*4,1.6+ft()*2,ft()*Math.PI,0,Math.PI*2),rt.fillStyle=ft()>.55?"#95583a":"#b07f5e",rt.fill();rt.globalAlpha=1;return}const O=2+(ft()>.55?1:0);for(let it=0;it<O;it+=1)lt(Y,st,Rt+(ft()-.5)*1.15,Xt*.7,Math.max(1.4,N*.62),B-1)};lt(244,486,-Math.PI/2+.04,128,13,4),lt(296,486,-Math.PI/2-.22,96,8,3);const St=new On(j);St.colorSpace=Le;const ot=new Z(new Yo(.56,64),new wt({map:St,roughness:.94}));ot.position.set(0,2.12,-.352),d.add(ot);const K=new Z(new xe(.56,.015,10,64),m);K.position.set(0,2.12,-.34),d.add(K);const Q=new em(16775150,12,7,Math.PI/5,.82,2);Q.position.set(-1.8,3.05,2.35),Q.target.position.set(0,.82,.1),Q.castShadow=!0,Q.shadow.mapSize.set(1024,1024),Q.shadow.camera.near=.2,Q.shadow.camera.far=7,Q.shadow.bias=-15e-5,Q.shadow.normalBias=.012,d.add(Q,Q.target);const xt=new ca(16249577,1.05,3.8,2);xt.position.set(-.95,2.1,.95),d.add(xt),d.position.set(e,o,w(i)),t.add(d)}function Ax(n,t,e,i,o){const s=new Tt,a=r(120);s.add(ht(a,r(8),a,r(3),n.wood,0,o+r(74),0,3)),s.add(k(r(112),r(2),r(112),n.green,0,o+r(79),0));for(const[c,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(Ue([c*r(50),o+r(2),l*r(50)],[c*r(50),o+r(70),l*r(50)],r(4),r(3),n.dark,14));for(const[c,l]of[[-1,0],[1,0],[0,-1],[0,1]]){const d=new Tt;d.add(ht(r(36),r(42),r(36),r(3),n.tile,0,o+r(21),0,3)),d.add(ht(r(32),r(4),r(32),r(1.4),n.fabric,0,o+r(44),0,3)),d.position.set(c*r(86),0,l*r(86)),s.add(d)}for(const[c,l,d,h]of[[0,-1,r(120),r(4)],[0,1,r(120),r(4)],[-1,0,r(4),r(112)],[1,0,r(4),r(112)]])s.add(k(d,r(3),h,n.wood,c*r(58),o+r(84),l*r(58)));for(const[c,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(k(r(28),r(4),r(9),n.white,c*r(32),o+r(82),l*r(40)));s.position.set(e,0,w(i)),s.rotation.y=Math.PI/4,t.add(s)}function Cx(n,t,e,i,o){const s=(l,d)=>{const h=new Mn;return h.moveTo(-l+d,-l),h.lineTo(l-d,-l),h.lineTo(l,-l+d),h.lineTo(l,l-d),h.lineTo(l-d,l),h.lineTo(-l+d,l),h.lineTo(-l,l-d),h.lineTo(-l,-l+d),h.closePath(),h},a=(l,d,h,u)=>{const p=new Z(new ei(l,{depth:d,bevelEnabled:!0,bevelSize:.007,bevelThickness:.006,bevelSegments:3,curveSegments:4}),h);p.rotation.x=-Math.PI/2,p.position.set(e,o+u,w(i)),p.castShadow=!0,p.receiveShadow=!0,t.add(p)};a(s(.62,.22),.07,n.wood,.43),a(s(.575,.205),.012,n.linen,.505);const c=o+.525;t.add(k(1.1,.004,.012,n.dark,e,c,w(i))),t.add(k(.012,.004,1.1,n.dark,e,c,w(i)));for(const l of[-1,1]){const d=k(1.42,.004,.01,n.dark,e,c,w(i));d.rotation.y=l*Math.PI/4,t.add(d)}for(const l of[-.44,.44])for(const d of[-.44,.44])t.add(Ue([e+l,o+.01,w(i+d)],[e+l,o+.43,w(i+d)],.026,.022,n.dark,16));for(const l of[-.44,.44])t.add(Ue([e-.44,o+.15,w(i+l)],[e+.44,o+.15,w(i+l)],.014,.014,n.wood,12));for(const l of[-.44,.44])t.add(Ue([e+l,o+.15,w(i-.44)],[e+l,o+.15,w(i+.44)],.014,.014,n.wood,12));t.add(Et(.1,.05,n.white,e+.18,o+.56,w(i-.16),32)),t.add(Et(.055,.06,n.white,e-.2,o+.56,w(i+.14),24))}function Vd(n,t,e,i,o){t.add(ht(.52,.48,.52,.014,n.wood,e,o+.24,w(i),3)),t.add(Et(.14,.03,n.dark,e,o+.5,w(i),32)),t.add(Et(.12,.24,n.linen,e,o+.63,w(i),32)),t.add(Et(.09,.012,n.brass,e,o+.748,w(i),32)),t.add(k(.42,.012,.012,n.dark,e,o+.32,w(i)+.272)),t.add(k(.1,.025,.02,n.brass,e,o+.33,w(i)+.282))}function Rx(n,t,e,i,o=0){const s=new Tt,a=n.wood,c=n.dark;s.add(ht(.36,.05,.36,.012,a,0,.435,0,3)),s.add(ht(.31,.03,.31,.008,c,0,.397,0,2));for(const l of[-.155,.155])s.add(ht(.3,.055,.018,.006,a,0,.383,l,2));for(const l of[-.155,.155])s.add(ht(.018,.055,.3,.006,a,l,.383,0,2));for(const l of[-.145,.145])for(const d of[-.145,.145])s.add(Ue([l,.006,d],[l,.42,d],.014,.021,a,14));for(const l of[-.145,.145])s.add(Ue([l,.14,-.145],[l,.14,.145],.011,.011,c,10));s.add(Ue([-.145,.14,-.145],[.145,.14,-.145],.011,.011,c,10));for(const l of[-.145,.145])s.add(ht(.04,.36,.04,.01,a,l,.62,-.145,2));s.add(ht(.33,.07,.045,.012,a,0,.785,-.145,3));for(const l of[.58,.68])s.add(ht(.26,.045,.032,.008,a,0,l,-.145,2));return s.position.set(t,i,w(e)),s.rotation.y=o,s}function Gi(n,t,e,i){const o=new Tt;return o.add(ht(.48,.42,.44,.014,n.wood,0,.21,0,3)),o.add(ht(.44,.02,.4,.008,n.white,0,.43,0,2)),o.add(k(.4,.012,.012,n.dark,0,.28,.231)),o.add(k(.4,.012,.012,n.dark,0,.12,.231)),o.add(k(.12,.025,.02,n.brass,0,.33,.241)),o.add(k(.12,.025,.02,n.brass,0,.17,.241)),o.add(ht(.5,.035,.46,.012,n.dark,0,.022,0,2)),o.add(Et(.1,.02,n.dark,0,.46,0,32)),o.add(Et(.11,.01,n.brass,0,.475,0,32)),o.add(Et(.08,.22,n.linen,0,.58,0,32)),o.position.set(t,i,w(e)),o}function po(n,t,e,i,o,s=2.1,a=0){const c=new Tt,l=.58,d=new wt({color:15656406,roughness:.36}),h=new wt({color:13944242,roughness:.42}),u=new wt({color:12163682,roughness:.27,metalness:.76});c.add(ht(s,2.3,l,.018,d,0,1.15,0,5)),c.add(ht(s+.08,.075,l+.05,.022,h,0,2.31,0,5)),c.add(ht(s+.12,.035,l+.06,.012,u,0,2.36,0,5)),c.add(ht(s+.04,.085,l+.035,.018,h,0,.045,0,5));const p=Math.max(2,Math.round(s/.55)),m=s/p;for(let _=0;_<p;_+=1){const x=-s/2+m*(_+.5);c.add(ht(m-.035,2.13,.035,.012,h,x,1.16,l/2+.012,4)),c.add(ht(m-.075,1.98,.018,.018,u,x,1.16,l/2+.034,5)),c.add(ht(m-.095,1.95,.018,.014,d,x,1.16,l/2+.046,5)),c.add(ht(m-.17,1.72,.012,.012,h,x,1.16,l/2+.058,5)),c.add(ht(m-.205,1.68,.012,.01,d,x,1.16,l/2+.066,5));const g=x+(_%2===0?m*.34:-m*.34);c.add(ht(.018,.25,.025,.008,u,g,1.16,l/2+.082,4));for(const v of[1.04,1.28]){const b=new Z(new oe(.018,14,10),u);b.position.set(g,v,l/2+.095),c.add(b)}const f=new Z(new oe(.042,18,12),u);f.scale.set(1,1.25,.18),f.position.set(x,1.91,l/2+.072),c.add(f)}c.position.set(e,o,w(i)),c.rotation.y=a,t.add(c)}function Px(n,t,e){const c=new Tt;t.add(c),c.add(k(3,.02,3.9,n.fabricDark,15.5,e+.01,w(5.05))),c.add(k(3-.2,.02,3.9-.2,n.fabric,15.5,e+.02,w(5.05))),c.add(k(3-.42,.02,3.9-.42,n.fabricDark,15.5,e+.03,w(5.05)));for(let f=-8;f<=8;f+=1)for(const v of[-1,1])c.add(k(.045,.006,.1,n.linen,15.5+f*.17,e+.008,w(5.05+v*(3.9/2+.045))));ie(c,{name:"客厅 · 回字纹织毯",room:"客厅",floor:"一层",material:"深色织毯 / 流苏边",desc:"客厅中央回字纹三层织毯，顶面差 10mm。"});const l=.42,d=.62,h=f=>l+d*f;t.add(ie(hc(n,15.1,6.55,e,0,h(2),2),{name:"客厅 · 北沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"北墙两座沙发，朝南。"})),t.add(ie(hc(n,15.1,3.55,e,Math.PI,h(2),2),{name:"客厅 · 南沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"南墙两座沙发，朝北。"})),t.add(ie(hc(n,13.75,5.05,e,Math.PI/2,h(3),3),{name:"客厅 · 西沙发（三座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"西墙三座沙发，朝东。"})),Se(t,f=>Cx(n,f,15.2,5.05,e),{name:"客厅 · 八角茶几",room:"客厅",floor:"一层",material:"细木桌身 / 石材台面",desc:"客厅中央八角茶几，围合三面沙发。"}),Se(t,f=>Vd(n,f,13.65,6.7,e),{name:"客厅 · 西北角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙北侧角几，配沙发扶手。"}),Se(t,f=>Vd(n,f,13.65,3.4,e),{name:"客厅 · 西南角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙南侧角几，配沙发扶手。"});const u=new Tt;t.add(u),u.add(ht(.38,.44,2.6,.012,n.wood,17.76,e+.22,w(5.25),3)),u.add(k(.06,.98,1.7,n.black,17.55,e+1.32,w(5.25))),u.add(k(.08,.06,.5,n.dark,17.6,e+.48,w(5.25))),u.add(ht(.42,.03,2.66,.008,n.white,17.76,e+.455,w(5.25),3));for(const f of[-.65,0,.65])u.add(k(.012,.36,.012,n.dark,17.555,e+.22,w(5.25+f)));for(const f of[-.32,.32])u.add(k(.012,.03,.1,n.brass,17.545,e+.28,w(5.25+f)));ie(u,{name:"客厅 · 电视柜与电视",room:"客厅",floor:"一层",material:"细木柜体 / 石材台面 / 黑晶电视",desc:"贴东墙的 2.6m 电视柜，石台面、三格门与铜拉手，中央 1.7m 大尺寸电视。"});const p=new Tt;p.add(ht(.04,2.6,2.9,.008,n.marble,17.775,e+1.3,w(5.25),3));for(const f of[-1.43,1.43])p.add(k(.07,2.62,.06,n.dark,17.765,e+1.3,w(5.25+f)));p.add(k(.07,.06,2.92,n.dark,17.765,e+2.6,w(5.25))),p.add(k(.07,.06,2.92,n.dark,17.765,e+.03,w(5.25)));for(const f of[-.9,.9])p.add(k(.045,2.48,.012,n.brass,17.755,e+1.3,w(5.25+f)));t.add(ie(p,{name:"客厅 · 电视背景墙",room:"客厅",floor:"一层",material:"石纹大板 / 深色木包边 / 黄铜嵌条",desc:"电视柜后东墙的石纹背景墙，2.9m 宽、2.6m 高，深色木包边与双侧黄铜嵌条。"}));const m=new Tt;m.add(ht(.5,.56,.46,.012,n.wood,0,.28,0,3)),m.add(ht(.54,.03,.5,.008,n.white,0,.575,0,3)),m.add(k(.04,.04,.02,n.brass,-.17,.32,.242)),m.position.set(16.85,e,w(3.55)),m.rotation.y=-Math.PI*3/4,t.add(ie(m,{name:"客厅 · 斜放矮柜",room:"客厅",floor:"一层",material:"细木单门 / 石材顶",desc:"电视柜南侧独立矮柜，斜倚 -135°，单格单门。"}));const _=new Tt,x=17.625,g=3.55;_.add(ht(.34,1.86,.42,.03,n.white,x,e+.93,w(g),4)),_.add(k(.28,.05,.36,n.dark,x,e+.025,w(g)));for(let f=0;f<9;f+=1)_.add(k(.012,.52,.012,n.dark,x-.172,e+.56,w(g-.16+f*.04)));_.add(k(.03,.15,.34,n.dark,x-.163,e+1.62,w(g)));for(let f=0;f<4;f+=1)_.add(k(.012,.012,.3,n.metal,x-.177,e+1.58+f*.03,w(g)));_.add(k(.008,.05,.12,n.black,x-.172,e+1.3,w(g))),_.add(k(.006,.018,.018,n.light,x-.176,e+1.3,w(g))),t.add(ie(_,{name:"客厅 · 立式空调",room:"客厅",floor:"一层",material:"白色柜机外壳 / 深色格栅",desc:"斜放矮柜东侧、贴东墙内表面的立式空调，0.42×0.34m，高 1.86m。"}))}function Xr(n,t,e,i,o=0){const s=new Tt;s.add(ht(1.9,.24,2.2,.03,n.wood,0,.12,0,4)),s.add(ht(1.82,.24,2.08,.05,n.linen,0,.35,.02,4)),s.add(ht(1.86,.12,1.42,.045,n.fabric,0,.5,.35,4)),s.add(ht(1.95,1.05,.12,.035,n.fabricDark,0,.56,-1.06,4));for(const a of[-.62,0,.62])s.add(ht(.56,.7,.045,.018,n.fabric,a,.72,-.985,4));s.add(ht(1.86,.02,.42,.01,n.fabricDark,0,.585,.86,3)),s.add(ht(1.86,.035,.12,.012,n.linen,0,.6,-.33,3));for(const a of[-.48,.48]){const c=ht(.72,.15,.42,.05,n.linen,a,.54,-.66,4);c.rotation.x=-.08,s.add(c),s.add(ht(.42,.1,.26,.03,n.leather,a,.655,-.3,3))}return s.position.set(t,i,w(e)),s.rotation.y=o,s}function Dx(n,t,e){const i=e+.86,o=(lt,St,ot,K)=>{const Q=(lt+St)/2,xt=w((ot+K)/2);t.add(ht(St-lt-.02,.86,K-ot-.02,.012,n.wood,Q,e+.43,xt,3)),t.add(ht(St-lt,.04,K-ot,.008,n.white,Q,i+.02,xt,3))};o(r(1570),r(1720),r(1360),r(1420)),o(r(1720),r(1780),r(1054),r(1360)),o(r(1540),r(1720),r(1054),r(1129)),o(r(1720),r(1780),r(1360),r(1420));const s=new Tt,a=r(1330),c=r(1444),l=r(1364),d=r(1418),h=.42,u=(a+c)/2,p=(l+d)/2,m=new wt({color:9267784,roughness:.92});s.add(k(c-a,.04,d-l,n.dark,u,e+.02,w(p)));for(const lt of[a+.035,c-.035])for(const St of[l+.035,d-.035])s.add(k(.06,h,.06,n.wood,lt,e+h/2,w(St)));for(const lt of[.1,.235,.37])s.add(k(c-a-.04,.075,.03,n.wood,u,e+lt,w(l+.03))),s.add(k(c-a-.04,.075,.03,n.wood,u,e+lt,w(d-.03))),s.add(k(.03,.075,d-l-.1,n.wood,a+.03,e+lt,w(p))),s.add(k(.03,.075,d-l-.1,n.wood,c-.03,e+lt,w(p)));for(const[lt,St,ot]of[[.14,-.11,.94],[.14,.01,.86],[.14,.12,.9],[.25,-.06,.88],[.25,.07,.94],[.33,0,.9]]){const K=Et(.055,ot,m,u+(lt>.3?.02:0),e+lt,w(p+St),12);K.rotation.z=Math.PI/2,s.add(K)}t.add(ie(s,{name:"厨房 · 柴火矮池",room:"厨房",floor:"一层",material:"木框板条 / 劈柴",desc:"圆槽锅台（柴火灶）北段西侧的敞口矮池，高 0.42m，内堆劈柴。"})),o(r(1450),r(1570),r(1240),r(1420));const _=r(1513),x=r(1312);t.add(Et(.36,.03,n.metal,_,i+.03,w(x),56)),t.add(Et(.31,.02,n.dark,_,i+.045,w(x),56)),t.add(Et(.03,.006,n.metal,_,i+.056,w(x),20));const g=new Z(new xe(.14,.018,14,40,Math.PI),n.metal);g.position.set(_,e+1.06,w(r(1352))),g.rotation.y=Math.PI/2,t.add(g),t.add(Et(.02,.2,n.metal,_,e+.97,w(r(1352)),12));const f=new Tt,v=17.5,b=r(1197);f.add(k(.36,.008,.56,n.dark,v,i+.042,w(b)));for(const lt of[-.305,.305])f.add(k(.46,.014,.05,n.metal,v,i+.045,w(b+lt)));for(const lt of[-.205,.205])f.add(k(.05,.014,.66,n.metal,v+lt,i+.045,w(b)));f.add(Et(.026,.006,n.metal,v,i+.048,w(b),20)),f.add(Et(.018,.3,n.metal,17.745,i+.17,w(b),16));const M=Et(.016,.26,n.metal,17.625,i+.305,w(b),16);M.rotation.z=Math.PI/2,f.add(M),f.add(Et(.014,.1,n.metal,17.505,i+.27,w(b),12)),f.add(k(.06,.02,.02,n.metal,17.71,i+.33,w(b+.06))),f.add(Et(.13,.06,n.metal,17.48,i+.07,w(r(1112)),24));const A=new wt({color:4880956,roughness:.85});for(const[lt,St]of[[-.04,.02],[.03,-.03],[.05,.04],[-.02,-.05]])f.add(ht(.07,.05,.06,.02,A,17.48+lt,i+.11,w(r(1112))+St,2));t.add(ie(f,{name:"厨房 · 洗菜水槽",room:"厨房",floor:"一层",material:"不锈钢方槽 / 金属龙头",desc:"东墙窗下柜台上嵌入式洗菜水槽，龙头靠窗，旁置沥水篮。"})),t.add(k(.64,.03,.4,n.black,r(1669),i+.035,w(r(1390))));for(const lt of[r(1654),r(1686)])t.add(Et(.1,.02,n.metal,lt,i+.06,w(r(1390)),24)),t.add(Et(.06,.02,n.dark,lt,i+.075,w(r(1390)),24));for(const lt of[r(1646),r(1662),r(1678),r(1694)])t.add(Et(.014,.025,n.brass,lt,i+.02,w(r(1368)),10));for(const lt of[r(1610),r(1726)])t.add(k(.012,.68,.012,n.dark,lt,e+.45,w(r(1361))));for(const lt of[r(1480),r(1512),r(1544)])t.add(k(.012,.68,.012,n.dark,lt,e+.45,w(r(1241))));const T=new Tt;t.add(T),T.add(k(.7,.12,.46,n.metal,r(1669),e+1.82,w(r(1390)))),T.add(k(.36,.5,.3,n.metal,r(1669),e+2.13,w(r(1390)))),ie(T,{name:"厨房 · 抽油烟机",room:"厨房",floor:"一层",material:"不锈钢",desc:"贴北墙双眼灶上方，烟罩与罩体一体。"});const C=r(1720),R=r(1780),y=new Tt;t.add(y);for(const lt of[r(1174),r(1216)])y.add(k(.02,.5,.34,n.black,C-.005,e+.52,w(lt))),y.add(k(.025,.34,.28,n.metal,C-.012,e+.52,w(lt))),y.add(k(.02,.02,.24,n.brass,C-.03,e+.68,w(lt)));ie(y,{name:"厨房 · 嵌入式双电器",room:"厨房",floor:"一层",material:"不锈钢 / 黑色玻璃",desc:"贴东墙柜腿，上下双电器（微波炉/烤箱）。"});for(const lt of[r(1250),r(1340)])t.add(k(.012,.68,.012,n.dark,C-.006,e+.45,w(lt)));const S=r(934),D=r(1034),z=1.9,L=new Tt;t.add(L),L.add(k(R-C,z,D-S,n.metal,(C+R)/2,e+z/2,w((S+D)/2)));for(const[lt,St]of[[S,r(984)],[r(984),D]])L.add(k(.03,z-.16,St-lt-.015,n.white,C-.008,e+z/2,w((lt+St)/2)));for(const lt of[r(978),r(990)])L.add(k(.02,.9,.02,n.dark,C-.03,e+1.05,w(lt)));ie(L,{name:"厨房 · 双开门冰箱",room:"厨房",floor:"一层",material:"不锈钢 / 白色门板",desc:"东南角双开门冰箱，门朝西。"});const F=new Tt;t.add(F);const X=(lt,St,ot)=>{const K=(lt+St)/2;F.add(ht(St-lt,.72,.34,.012,n.wood,K,e+1.88,w(r(1403)),3)),F.add(ht(St-lt,.025,.36,.008,n.white,K,e+2.255,w(r(1403)),2));for(const xt of ot)F.add(k(.012,.66,.012,n.dark,xt,e+1.88,w(r(1386)))),F.add(k(.1,.016,.014,n.metal,xt+(xt-lt>St-xt?.15:-.15),e+1.72,w(r(1385))));F.add(k(St-lt-.06,.014,.024,n.light,K,e+1.505,w(r(1388))));const Q=new ca(16769720,6,3.2,2);Q.position.set(K,e+1.42,w(r(1390))),F.add(Q)};X(r(1324),r(1570),[r(1406),r(1478)]),X(r(1706),r(1780),[r(1743)]),ie(F,{name:"厨房 · 北墙吊柜",room:"厨房",floor:"一层",material:"白色烤漆门板 / 石材顶",desc:"贴北墙两段吊柜，柜下暖光灯带夜间点亮。"});for(const lt of[r(1590),r(1655),r(1753)])t.add(k(.1,.016,.014,n.metal,lt,e+.72,w(r(1360))-.012));for(const lt of[r(1465),r(1496),r(1528)])t.add(k(.1,.016,.014,n.metal,lt,e+.72,w(r(1240))-.012));t.add(k(.014,.016,.1,n.metal,C-.012,e+.72,w(r(1295))));const W=i+.04,V=15.3;t.add(ht(.5,.3,.34,.02,n.metal,V,W+.15,w(r(1398)),3)),t.add(k(.4,.24,.015,n.glass,V,W+.14,w(r(1381)))),t.add(k(.016,.03,.1,n.metal,V+.1,W+.09,w(r(1380))));const j=r(1669);t.add(Et(.13,.15,n.metal,j,i+.135,w(r(1390)),28)),t.add(Et(.134,.02,n.metal,j,i+.215,w(r(1390)),28)),t.add(Et(.126,.018,n.metal,j,i+.24,w(r(1390)),28)),t.add(Et(.018,.032,n.black,j,i+.265,w(r(1390)),12));for(const lt of[-.13,.13])t.add(Et(.013,.02,n.black,j,i+.2,w(r(1390))+lt,10));const rt=14.74;t.add(ht(.32,.024,.22,.01,n.wood,rt,W+.012,w(r(1398)),2)),t.add(k(.2,.012,.05,n.metal,rt-.02,W+.031,w(r(1394))));const ut=Et(.013,.09,n.black,rt-.15,W+.037,w(r(1394)),10);ut.rotation.z=Math.PI/2,t.add(ut);const J=new wt({color:10119740,roughness:.4,metalness:.1});for(const[lt,St]of[[r(1602),5143098],[r(1622),15787736],[r(1640),10894378]])t.add(Et(.026,.13,n.glass,lt,W+.075,w(r(1398)),14)),t.add(Et(.02,.09,new wt({color:St,roughness:.8}),lt,W+.05,w(r(1398)),12)),t.add(Et(.02,.016,J,lt,W+.15,w(r(1398)),12));const ft=r(1472);t.add(Et(.08,.05,n.white,ft,W+.025,w(r(1262)),24)),t.add(Et(.065,.045,n.white,ft,W+.07,w(r(1262)),24))}function Ix(n,t,e,i=0){const o=new Tt,s=new Tt;s.add(Et(r(19),r(42),n.white,r(200),e+r(21),w(r(548)),40));const a=Et(r(21),r(8),n.white,r(200),e+r(45),w(r(548)),40);a.scale.z=1.2,s.add(a),s.add(ht(r(45),r(38),r(16),r(5),n.white,r(200),e+r(56),w(r(578)),3)),ie(s,{name:"卫生间 · 坐便器",room:"卫生间",floor:"一层",material:"陶瓷 / 白色",desc:"贴北墙，水箱靠墙、座圈朝南。"});const c=new Tt;c.add(ht(r(80),r(12),r(50),r(4),n.white,r(320),e+r(78),w(r(560)),3)),c.add(ht(r(76),r(76),r(46),r(3),n.wood,r(320),e+r(38),w(r(560)),3)),c.add(Et(r(14),r(3),n.white,r(320),e+r(86),w(r(558)),32)),c.add(Et(r(4),r(20),n.metal,r(320),e+r(96),w(r(578)),16)),ie(c,{name:"卫生间 · 木质洗手台",room:"卫生间",floor:"一层",material:"木质柜体 / 白色陶瓷盆",desc:"贴北墙东端，盆与龙头靠墙一侧。"});const l=new Tt;l.add(k(r(70),r(60),r(3),n.glass,r(320),e+r(160),w(r(588)))),l.add(k(r(60),r(3),r(4),n.metal,r(320),e+r(120),w(r(528)))),ie(l,{name:"卫生间 · 镜柜与毛巾杆",room:"卫生间",floor:"一层",material:"玻璃 / 金属",desc:"洗手台上方镜柜与横杆。"});const d=new Tt;d.add(Et(r(6),r(1),n.metal,r(265),e+r(1),w(r(480)),16)),d.add(Et(r(4),r(2),n.brass,r(200),e+r(76),w(r(578)),16)),ie(d,{name:"卫生间 · 地漏与冲水按钮",room:"卫生间",floor:"一层",material:"不锈钢 / 黄铜",desc:"地面中部找坡地漏与水箱冲水按钮。"}),o.add(s,c,l,d),o.position.z=i,t.add(o)}function Lx(n,t,e){const s=new Tt;s.add(ht(.58,.07,.82,.06,n.white,1.986,e+.035,w(4.579),5));const a=Et(.17,.022,n.interior,1.986,e+.076,w(4.579),40);a.scale.set(.78,1,1.65),s.add(a);for(const x of[-1,1]){const g=1.986+x*.215;s.add(ht(.11,.025,.6,.018,n.white,g,e+.083,w(4.579),3));for(let f=-3;f<=3;f+=1)s.add(k(.085,.006,.012,n.metal,g,e+.099,w(4.579+f*.07)))}t.add(ie(s,{name:"二层卫生间 · 蹲便器",room:"二层卫生间",floor:"二层",material:"白色陶瓷 / 金属防滑",desc:"按图使用蹲便器，两侧防滑条。"}));const c=new Tt;c.add(Et(.075,.012,n.metal,1.5,e+.006,w(4.42),24));for(let x=-2;x<=2;x+=1)c.add(k(.1,.005,.008,n.interior,1.5,e+.014,w(4.42+x*.022)));t.add(ie(c,{name:"二层卫生间 · 地面地漏",room:"二层卫生间",floor:"二层",material:"不锈钢篦子",desc:"西南侧地漏，篦子与地面齐平。"}));const l=new Tt,d=.67,h=4.59;l.add(k(.86,.04,.9,n.tile,d,e+.02,w(h))),l.add(Et(.06,.008,n.metal,d,e+.044,w(4.62),20));const u=k(.01,1.9,.9,n.glass,1.1,e+.99,w(h));u.castShadow=!1,u.receiveShadow=!1,l.add(u),l.add(k(.02,1.9,.03,n.metal,1.1,e+.99,w(4.16))),l.add(k(.02,1.9,.03,n.metal,1.1,e+.99,w(5.02))),l.add(k(.02,.03,.9,n.metal,1.1,e+1.93,w(h))),l.add(Et(.016,1.15,n.metal,d,e+1.045,w(4.2),14)),l.add(k(.03,.03,.18,n.metal,d,e+1.64,w(4.28))),l.add(Et(.1,.015,n.metal,d,e+1.645,w(4.36),24)),l.add(Et(.028,.22,n.metal,d,e+1.02,w(4.24),14)),l.add(k(.24,.02,.12,n.metal,d,e+1.1,w(4.19))),t.add(ie(l,{name:"二层卫生间 · 淋浴区",room:"二层卫生间",floor:"二层",material:"瓷砖底盘 / 玻璃隔断 / 金属花洒",desc:"蹲便器西侧南墙淋浴区，配顶喷与手持花洒。"}));const p=3.15,m=4.445,_=new Tt;_.add(ht(.84,.74,.56,.018,n.wood,p,e+.37,w(m),3)),_.add(ht(.9,.06,.62,.025,n.white,p,e+.77,w(m),4)),_.add(Et(.2,.035,n.white,p,e+.815,w(m),40)),_.add(Et(.145,.012,n.interior,p,e+.837,w(m),40)),_.add(Et(.025,.23,n.metal,p,e+.915,w(4.23),20)),_.add(k(.04,.035,.16,n.metal,p,e+1.03,w(4.31))),_.add(k(.82,.72,.025,n.glass,p,e+1.46,w(4.145)));for(const x of[-.08,.08])_.add(k(.025,.18,.025,n.brass,p+x,e+.43,w(4.735)));t.add(ie(_,{name:"二层卫生间 · 盥洗台",room:"二层盥洗区",floor:"二层",material:"木质柜体 / 白色台盆",desc:"贴南墙盥洗台，配镜柜与黄铜拉手。"}))}function Ux(n,t,e){const i=new Tt;i.name="PoolTable_American9ft_Classic",i.position.set(8.5,e,w(6.6)),t.add(i);const o=.805,s=.028575,a=ot=>(ot.castShadow=!0,ot.receiveShadow=!0,i.add(ot),ot),c=Un("fine_grained_wood",{repeat:[2.8,1.2],color:16777215,normalScale:.24,roughness:.38,envMapIntensity:.86}),l=new Ee({color:10187341,map:c.map,normalMap:c.normalMap,roughnessMap:c.roughnessMap,normalScale:new Ct(.24,.24),roughness:.34,metalness:0,clearcoat:.3,clearcoatRoughness:.28,envMapIntensity:.9}),d=new wt({color:2759186,roughness:.44}),h=new Ee({color:4007963,roughness:.36,clearcoat:.18,clearcoatRoughness:.34}),u=new wt({color:11766350,metalness:.72,roughness:.27}),p=new wt({color:1320222,roughness:.88}),m=new wt({color:1512209,roughness:.93,side:Ke}),_=document.createElement("canvas");_.width=512,_.height=512;const x=_.getContext("2d");x.fillStyle="#174d3b",x.fillRect(0,0,512,512);for(let ot=0;ot<5200;ot+=1){const K=ot*137%512,Q=ot*229%512;x.fillStyle=ot%3?"rgba(218,231,211,0.035)":"rgba(0,15,10,0.055)",x.fillRect(K,Q,1,2)}const g=new On(_);g.colorSpace=Le,g.wrapS=g.wrapT=vn,g.anisotropy=8;const f=new wt({map:g,color:16777215,roughness:.98}),v=new Mn;v.moveTo(-1.27,-.49),v.lineTo(-1.27,.49),v.quadraticCurveTo(-1.27,.635,-1.12,.635),v.lineTo(-.17,.635),v.quadraticCurveTo(0,.49,.17,.635),v.lineTo(1.12,.635),v.quadraticCurveTo(1.27,.635,1.27,.49),v.lineTo(1.27,-.49),v.quadraticCurveTo(1.27,-.635,1.12,-.635),v.lineTo(.17,-.635),v.quadraticCurveTo(0,-.49,-.17,-.635),v.lineTo(-1.12,-.635),v.quadraticCurveTo(-1.27,-.635,-1.27,-.49),v.closePath(),a(new Z(new De(2.78,.09,1.51),d)).position.set(0,o-.085,0);const b=new Z(new De(2.67,.052,1.39),new wt({color:3423033,roughness:.9}));b.position.set(0,o-.039,0),a(b);const M=new Zi(v,48);M.rotateX(-Math.PI/2),M.computeVertexNormals();const A=new Z(M,f);A.position.y=o,A.receiveShadow=!0,i.add(A);const T=o+.026,C=[];for(const ot of[-.73,.73])C.push({x:-.665,z:ot,w:.97,d:.18}),C.push({x:.665,z:ot,w:.97,d:.18});for(const ot of[-1.37,1.37])C.push({x:ot,z:0,w:.18,d:1});for(const ot of C){const K=ht(ot.w,.075,ot.d,.025,l,ot.x,T,ot.z,5);a(K);const Q=Math.abs(ot.z)<.001,xt=Q?ht(ot.d-.055,.034,.042,.012,p,0,o+.017,0,4):ht(ot.w-.055,.034,.042,.012,p,ot.x,o+.017,ot.z>0?.642:-.642,4);Q&&(xt.rotation.y=Math.PI/2,xt.position.set(ot.x>0?1.282:-1.282,o+.017,0)),a(xt);const nt=ot.w>.5?3:0;for(let at=0;at<nt;at+=1){const Rt=new Z(new oe(.009,12,8),u);Rt.position.set(ot.x-ot.w*.31+at*ot.w*.31,T+.068,ot.z>0?.744:ot.z<0?-.744:ot.z),Math.abs(ot.z)<.001&&Rt.position.set(ot.x>0?1.384:-1.384,T+.039,-.31+at*.31),Rt.scale.y=.45,a(Rt)}}const R=[{x:-1.235,z:.585,r:.078},{x:0,z:.555,r:.082},{x:1.235,z:.585,r:.078},{x:-1.235,z:-.585,r:.078},{x:0,z:-.555,r:.082},{x:1.235,z:-.585,r:.078}];for(const ot of R){const K=new Z(new Yo(ot.r,32),new fs({color:198149,side:Ke}));K.rotation.x=-Math.PI/2,K.position.set(ot.x,o+.002,ot.z),K.castShadow=!1,i.add(K);const Q=new Z(new le(ot.r*.92,ot.r*.56,.19,28,1,!0),m);Q.position.set(ot.x,o-.095,ot.z),Q.castShadow=!1,i.add(Q);const xt=new Z(new Yo(ot.r*.56,24),m);xt.rotation.x=-Math.PI/2,xt.position.set(ot.x,o-.193,ot.z),xt.castShadow=!1,i.add(xt)}const y=l;for(const ot of[-.68,.68]){a(ht(2.56,.19,.105,.018,y,0,.565,ot,5)),a(ht(1.72,.105,.018,.014,h,0,.565,ot>0?.738:-.738,5)),a(ht(1.62,.009,.008,.004,u,0,.565,ot>0?.75:-.75,3));for(const K of[-.91,.91]){const Q=new Z(new Yo(.045,24),u);Q.position.set(K,.565,ot>0?.75:-.75),Q.rotation.y=ot>0?0:Math.PI,Q.castShadow=!1,a(Q)}}for(const ot of[-1.31,1.31])a(ht(.105,.19,1.25,.018,y,ot,.565,0,5)),a(ht(.018,.105,.78,.014,h,ot>0?1.372:-1.372,.565,0,5));const S=[[0,.018],[.062,.018],[.074,.055],[.066,.105],[.052,.18],[.061,.235],[.083,.29],[.09,.35],[.073,.41],[.066,.48],[.082,.54],[.095,.585],[.095,.62],[0,.62]].map(([ot,K])=>new Ct(ot,K)),D=new An(S,48);D.computeVertexNormals();for(const ot of[-1.08,0,1.08])for(const K of[-.55,.55]){const Q=new Z(new le(.066,.072,.026,32),d);Q.position.set(ot,.013,K),a(Q);const xt=new Z(D,l);xt.position.set(ot,0,K),a(xt);const nt=new Z(new xe(.083,.008,8,32),u);nt.rotation.x=Math.PI/2,nt.position.set(ot,.57,K),a(nt)}const z={1:15779630,2:3234459,3:12860466,4:6834047,5:15039021,6:4028750,7:7617591,8:1513755},L=new Map,F=ot=>{if(L.has(ot))return L.get(ot);const K=z[ot>8?ot-8:ot],Q=ot>8,xt=document.createElement("canvas");xt.width=512,xt.height=256;const nt=xt.getContext("2d");nt.fillStyle=Q?"#f5f2e9":"#"+K.toString(16).padStart(6,"0"),nt.fillRect(0,0,512,256),Q&&(nt.fillStyle="#"+K.toString(16).padStart(6,"0"),nt.fillRect(0,91,512,74));for(const Xt of[128,384])nt.beginPath(),nt.arc(Xt,128,31,0,Math.PI*2),nt.fillStyle="#f8f5ec",nt.fill(),nt.strokeStyle="rgba(25,22,18,.55)",nt.lineWidth=3,nt.stroke(),nt.fillStyle="#171717",nt.font="bold 38px Arial",nt.textAlign="center",nt.textBaseline="middle",nt.fillText(String(ot),Xt,130);const at=new On(xt);at.colorSpace=Le,at.anisotropy=8;const Rt=new Ee({map:at,roughness:.13,clearcoat:1,clearcoatRoughness:.045});return L.set(ot,Rt),Rt},X=new oe(s,32,24),W=(ot,K,Q,xt=F(ot))=>{const nt=new Z(X,xt);nt.position.set(K,o+s,Q),nt.castShadow=!0,nt.receiveShadow=!0,a(nt)},V=[[1],[9,2],[3,8,10],[11,4,12,5],[6,13,7,14,15]],j=s*2.04;let rt=0;V.forEach((ot,K)=>ot.forEach((Q,xt)=>{W(Q,.38+K*j*.866,(xt-K/2)*j),rt+=1}));const ut=new Ee({color:16316143,roughness:.12,clearcoat:1});W(0,-.78,0,ut);const J=new Tt;J.position.set(-1.63,0,0);const ft=new Z(new De(.16,.045,.46),d);ft.position.set(0,.055,0),J.add(ft);const lt=ht(.13,.88,.09,.025,l,0,.48,-.17,4);J.add(lt);for(const ot of[-.12,.12]){const K=new Z(new xe(.035,.008,8,24),u);K.position.set(0,.15,ot),K.rotation.x=Math.PI/2,J.add(K);const Q=new Z(new xe(.025,.006,8,24),d);Q.position.set(0,.94,ot),Q.rotation.x=Math.PI/2,J.add(Q);const xt=new Tt,nt=(st,O,it,et,dt)=>{const Dt=new Z(new le(O,st,it,16),dt);Dt.position.y=et,Dt.castShadow=!0,xt.add(Dt)},at=new wt({color:13674872,roughness:.42}),Rt=new wt({color:2366231,roughness:.34}),Xt=new wt({color:1513497,roughness:.91}),N=new wt({color:15262422,roughness:.3}),B=new wt({color:3234680,roughness:.76});nt(.0055,.0055,.018,1.775,B),nt(.006,.0065,.045,1.744,N),nt(.0065,.0115,.82,1.311,at),nt(.0115,.014,.055,.874,Rt),nt(.014,.015,.4,.646,Xt),nt(.015,.016,.045,.424,Rt);const Y=new Z(new le(.016,.016,.025,20),u);Y.position.y=.389,xt.add(Y),xt.position.set(0,0,ot),J.add(xt)}i.add(J);const St=new Z(new De(.028,.024,.028),new wt({color:3235192,roughness:.78}));St.position.set(-1.22,o+.012,.43),a(St),i.userData.poolTable={type:"American nine-foot eight-ball",playingSurface:{length:2.54,width:1.27,height:o},outerDimensions:{length:2.92,width:1.64},objectBallCount:rt,cueBallCount:1,totalBallCount:rt+1,cueCount:2,pocketCount:R.length,floorContactY:e,feetBottomOffset:0}}let bi=null,gl=null;function Nx(){const n=document.createElement("canvas");n.width=1280,n.height=720;const t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,720);e.addColorStop(0,"#071a36"),e.addColorStop(.55,"#24628a"),e.addColorStop(1,"#f1a66e"),t.fillStyle=e,t.fillRect(0,0,1280,720),t.fillStyle="#183b55",t.beginPath(),t.moveTo(0,470),t.lineTo(180,285),t.lineTo(330,430),t.lineTo(520,230),t.lineTo(760,465),t.lineTo(960,300),t.lineTo(1280,485),t.lineTo(1280,720),t.lineTo(0,720),t.fill(),t.fillStyle="#102b3c",t.beginPath(),t.moveTo(0,560),t.lineTo(260,430),t.lineTo(470,560),t.lineTo(760,390),t.lineTo(1030,570),t.lineTo(1280,445),t.lineTo(1280,720),t.lineTo(0,720),t.fill();const i=t.createRadialGradient(930,245,10,930,245,250);i.addColorStop(0,"rgba(255,224,173,.85)"),i.addColorStop(1,"rgba(255,190,130,0)"),t.fillStyle=i,t.fillRect(650,0,630,600),t.fillStyle="rgba(5,16,30,.42)",t.fillRect(70,500,470,145),t.fillStyle="#f7f2e8",t.font="600 24px Arial, sans-serif",t.fillText("家庭影院  ·  HOME CINEMA",105,550),t.font="500 48px Arial, sans-serif",t.fillText("沉浸式观影体验",105,612),t.font="20px Arial, sans-serif",t.fillStyle="rgba(255,255,255,.82)",t.fillText("4K ULTRA HD  /  DOLBY SURROUND",105,660);const o=new On(n);return o.colorSpace=Le,o.anisotropy=8,o}function Fx(n,t,e){const o=w(7.2);bi=new wt({color:15921644,roughness:.94,metalness:0,emissive:0,emissiveIntensity:0}),gl=Nx(),t.add(k(.13,.14,2.76,n.black,5.34+.08,e+2.5,o));for(const a of[-1.2,1.2])t.add(k(.1,.06,.06,n.dark,5.34+.05,e+2.5,w(7.2+a)));t.add(k(.012,1.52,2.7,n.black,5.34+.062,e+1.67,o));const s=new Z(new yn(2.6,1.42),bi);s.rotation.y=Math.PI/2,s.position.set(5.34+.078,e+1.67,o),s.castShadow=!1,s.receiveShadow=!0,t.add(s),t.add(k(.03,.05,2.72,n.dark,5.34+.064,e+.885,o))}function Ox(n,t,e){const o=_e-r(14),s=w(7.2),a=new wt({color:793126,emissive:1788526,emissiveIntensity:.12,roughness:.15,metalness:.2});t.add(k(.18,.03,.18,n.dark,10.41,o-.015,s)),t.add(Et(.024,.28,n.metal,10.41,o-.17,s,16)),t.add(Et(.045,.05,n.black,10.41,o-.325,s,16));const c=new Tt;c.position.set(10.41,o-.45,s),c.rotation.z=.1,c.add(ht(.38,.13,.29,.02,n.dark,0,0,0,3)),c.add(k(.3,.012,.22,n.black,0,.07,0));for(const p of[-.035,0,.035])c.add(k(.22,.01,.008,n.black,.04,p,.147));const l=Et(.052,.045,n.black,-.195,0,0,24);l.rotation.z=Math.PI/2,c.add(l);const d=Et(.04,.008,a,-.22,0,0,24);d.rotation.z=Math.PI/2,c.add(d),t.add(c);let h=!1;const u=()=>(h=!h,bi&&(bi.map=h?gl:null,bi.emissiveMap=h?gl:null,bi.emissive.setHex(h?16777215:0),bi.emissiveIntensity=h?.72:0,bi.color.setHex(h?16777215:15921644),bi.needsUpdate=!0),a.emissive.setHex(h?9166079:1788526),a.emissiveIntensity=h?2.2:.12,h);c.userData.openingMotion={toggle:u,update:()=>!1}}function zx(n,t,e,i,o,s=0){const a=new Tt;a.add(k(.72,.86,.68,n.white,0,.43,0));const c=Et(.24,.055,n.dark,0,.45,.365,40);c.rotation.x=Math.PI/2,a.add(c);const l=Et(.18,.06,n.glass,0,.45,.4,40);l.rotation.x=Math.PI/2,a.add(l),a.add(k(.48,.1,.03,n.metal,0,.75,.35)),a.position.set(e,o,w(i)),a.rotation.y=s,t.add(a)}const wi=r(724),Bx=r(970),kx=r(970),uc=r(1420),Gd=r(934),Nr=r(18);function ta(n,t,e,i){const a=i/24,c=r(27),l=r(16),d=e>0?kx:Bx,h=(d-wi-Nr)/2,u=wi+h/2,p=wi+h+Nr+h/2,m=r(1052),_=m+9*c,x=_-13*c,g=e+10*a,f=m-Gd;t.add(k(h,l,f,n.floor,u,e-l/2,w(Gd+f/2)));for(let L=0;L<10;L+=1){const F=e+(L+1)*a;t.add(k(h,l,c,n.floor,u,F-l/2,w(m+L*c)))}for(let L=0;L<14;L+=1){const F=e+(10+L+1)*a;t.add(k(h,l,c,n.floor,p,F-l/2,w(_-L*c)))}for(const[L,F,X,W,V]of[[u-h/2+.08,m,_,e+a-l,g-l],[u+h/2-.08,m,_,e+a-l,g-l],[p-h/2+.08,_,x,g-l,e+i-l],[p+h/2-.08,_,x,g-l,e+i-l]])t.add(en([L,W,w(F)],[L,V,w(X)],.09,n.marble));const v=_+c/2,b=uc-v;t.add(k(d-wi,.16,b,n.floor,(wi+d)/2,g-.08,w((v+uc)/2)));const M=g-.16-e;t.add(k(d-wi,M,b,n.interiorWall,(wi+d)/2,e+M/2,w((v+uc)/2)));const A=wi+.04,T=u+h/2-.04,C=p-h/2+.04,R=p+h/2-.04,y=.9,S=(L,F,X)=>{const W=(j,rt,ut,J)=>{const ft=new Z(new le(j,rt,ut,16),n.brass);ft.position.set(L,F+J,w(X)),ft.castShadow=!0,ft.receiveShadow=!0,t.add(ft)};W(.026,.038,.05,.025),W(.038,.018,.55,.325),W(.018,.024,.13,.655),W(.024,.028,.15,.825);const V=new Z(new oe(.042,20,14),n.brass);V.position.set(L,F+.89,w(X)),V.castShadow=!0,t.add(V)};for(const[L,F,X,W,V]of[[A,m,_,e+a+y,g+y],[T,m,_,e+a+y,g+y],[C,_,x,g+a+y,e+i+y],[R,_,x,g+a+y,e+i+y]])t.add(en([L,W,w(F)],[L,V,w(X)],.05,n.wood)),t.add(en([L,W-.22,w(F)],[L,V-.22,w(X)],.035,n.dark)),t.add(en([L,W-.44,w(F)],[L,V-.44,w(X)],.022,n.brass));for(const L of[0,2,5,8])for(const F of[A,T])S(F,e+(L+1)*a,m+L*c);for(const L of[0,4,9,13]){const F=e+(10+L+1)*a;for(const X of[C,R])S(X,F,_-L*c)}const D=e>0?r(944):r(1034),z=wi+h+Nr/2;for(let L=0;L<14;L+=1){const F=_-L*c,X=Math.max(F-c/2,D),W=Math.min(F+c/2,v);if(W-X<=.001)continue;const V=e+(10+L+1)*a-l-e;t.add(k(Nr,V,W-X,n.interiorWall,z,e+V/2,w((X+W)/2)))}}function Hx(n,t){ta(n,t,0,de)}function Vx(n,t){const e=r(847),i=r(944),o=r(1034),s=r(220),a=r(6);for(const d of[i,o])t.add(k(r(18),s,a,n.dark,e,s/2,w(d)));t.add(k(r(18),a,o-i,n.dark,e,s+a/2,w((i+o)/2))),t.add(k(r(18),r(2),o-i,n.brass,e,r(1),w((i+o)/2)));const c=o-i-r(4),l=new Tt;l.add(k(c,s-r(8),r(5),n.wood,c/2,s/2,0)),l.add(k(r(10),r(6),r(6),n.brass,c-r(14),r(105),r(4))),l.position.set(e,0,w(i)),l.rotation.y=.35,t.add(l)}function Gx(n,t){const e=n.interiorWall,i=-r(40);t.add(k(r(114),.02,r(361),n.tile,r(913),.016,w(r(1114.5))));const o=new Tt;for(const m of[r(1215),r(1285)]){o.add(k(r(36),r(120),r(30),n.wood,r(943),r(60),w(m)));for(let _=0;_<3;_+=1)o.add(k(r(34),r(3),r(28),n.wood,r(943),r(26)+_*r(38),w(m)))}t.add(ie(o,{name:"储藏室 · 木质货架",room:"储藏室",floor:"一层",material:"木质货架",desc:"贴东墙两层货架，避让上跑斜板净空。"})),Vx(n,t),t.add(k(me[5]-me[4],r(40),r(12),e,(me[4]+me[5])/2,-r(20),w(r(1100))));const s=new Tt,a=r(538)+.29,c=r(1202);s.add(k(.58,.85,.6,n.white,a,i+.425,w(c))),s.add(k(.54,.02,.56,n.metal,a,i+.86,w(c))),s.add(k(.02,.14,.52,n.dark,a+.29,i+.76,w(c)));const l=Et(.2,.02,n.glass,a+.29,i+.44,w(c),40);l.rotation.z=Math.PI/2,s.add(l);const d=new Z(new xe(.205,.018,10,40),n.metal);d.rotation.y=Math.PI/2,d.position.set(a+.295,i+.44,w(c)),s.add(d),t.add(ie(s,{name:"盥洗区 · 洗衣机",room:"盥洗区",floor:"一层",material:"白色机身 / 玻璃舱门 / 不锈钢面板",desc:"贴西墙北端的滚筒洗衣机，正面朝东，与南侧洗手台成组布置。"}));const h=new Tt,u=r(534)+.31,p=r(1131);h.add(ht(.58,.72,.74,.015,n.wood,u,i+.36,w(p),3)),h.add(ht(.62,.06,.8,.02,n.white,u,i+.75,w(p),4)),h.add(ht(.38,.1,.32,.03,n.white,u+.05,i+.83,w(p),3)),h.add(k(.3,.02,.24,n.interior,u+.05,i+.878,w(p))),h.add(Et(.018,.22,n.metal,u-.19,i+.89,w(p),16)),h.add(k(.16,.03,.03,n.metal,u-.11,i+.995,w(p))),h.add(k(.02,.7,.6,n.glass,r(529),i+1.48,w(p)));for(const m of[-.31,.31])h.add(k(.03,.74,.025,n.metal,r(529),i+1.48,w(p+m)));h.add(k(.03,.025,.62,n.metal,r(529),i+1.13,w(p))),h.add(k(.03,.025,.62,n.metal,r(529),i+1.83,w(p))),t.add(ie(h,{name:"盥洗区 · 洗手台",room:"盥洗区",floor:"一层",material:"木质柜体 / 白色方盆 / 镜面",desc:"贴西墙南段的洗手台，方盆配单孔龙头，上方为金属边框镜面，面东使用。"}));for(const m of[r(1200),r(1240)])t.add(k(r(12),r(150),r(28),n.metal,r(532),i+r(75),w(m)))}function Zh(n,t,e,i=me[3]){const o=r(40),s=e-o/2-.02;t.add(k(r(24),o,we.E-we.C,n.interiorWall,me[1],s,w((we.C+we.E)/2))),t.add(k(r(12),o,we.E-we.C,n.interiorWall,i,s,w((we.C+we.E)/2)));const a=me[1]+r(12),c=i-r(6);for(const l of[we.C,we.E])t.add(k(c-a,o,r(12),n.interiorWall,(a+c)/2,s,w(l)))}function jh(n,t,e,i=r(1242)){const o=r(40),s=e-o/2-.02;for(const l of[me[4],me[5]])t.add(k(r(12),o,we.H-i,n.interiorWall,l,s,w((i+we.H)/2)));const a=me[4]+r(6),c=me[5]-r(6);t.add(k(c-a,o,r(12),n.interiorWall,(a+c)/2,s,w(i))),t.add(k(c-a,o,r(24),n.wall,(a+c)/2,s,w(we.H)))}function Wx(n,t,e){const i=new Tt,o=r(562),s=r(1294);i.add(ht(r(64),r(5),r(48),r(2),n.white,o,e+r(2.5),w(s),3));const a=Et(r(15),r(1.6),n.interior,o+r(3),e+r(4.4),w(s),32);a.scale.z=.62,i.add(a),i.add(Et(r(3.5),r(1),n.metal,o-r(22),e+r(5.3),w(s),16));for(const h of[-r(13),r(13)])i.add(k(r(18),r(2),r(10),n.white,o+r(21),e+r(6),w(s+h)));i.add(Et(r(2),r(80),n.metal,r(529),e+r(100),w(s),12)),i.add(k(r(10),r(10),r(6),n.metal,r(533),e+r(120),w(s))),t.add(ie(i,{name:"北卫生间 · 蹲便器",room:"北卫生间",floor:"一层",material:"白色陶瓷 / 金属冲洗阀",desc:"西墙南段蹲便器，排水口在西端、脚踏板朝东，贴西墙设冲洗阀。"}));const c=new Tt,l=r(573),d=r(1374);c.add(k(r(90),r(2),r(88),n.tile,l,e+r(1),w(d))),c.add(Et(r(6),r(1),n.metal,l+r(12),e+r(2.6),w(d+r(14)),16)),c.add(Et(r(2.6),r(100),n.metal,r(533),e+r(110),w(d),14)),c.add(k(r(30),r(2.6),r(3),n.metal,r(548),e+r(160),w(d))),c.add(Et(r(10),r(1.6),n.metal,r(563),e+r(159),w(d),24)),c.add(k(r(3),r(18),r(3),n.metal,r(533),e+r(95),w(d+r(14)))),c.add(Et(r(4),r(3),n.metal,r(533),e+r(104),w(d+r(16)),16)),c.add(k(r(26),r(2),r(12),n.metal,r(541),e+r(85),w(r(1402)))),t.add(ie(c,{name:"北卫生间 · 淋浴洁具",room:"北卫生间",floor:"一层",material:"瓷砖底盘 / 金属花洒",desc:"西墙北端 0.9×0.88m 淋浴区，与蹲便器同侧且不设隔挡，配顶喷、手持花洒与地漏，地面 1% 找坡。"}))}function Xx(n,t,e){const i="二层北卫生间",o=r(706),s=new Tt,a=r(102);s.add(k(r(178),r(1.2),a,n.tile,r(617),e+r(.6),w(r(1369)))),s.add(k(r(84),r(4),r(6),n.tile,r(582),e+r(2),w(r(1318)))),s.add(k(r(6),r(4),r(44),n.tile,r(624),e+r(2),w(r(1340)))),s.add(k(r(82),r(4),r(6),n.tile,r(665),e+r(2),w(r(1362)))),s.add(Et(r(6),r(.8),n.metal,r(682),e+r(1.4),w(r(1398)),24));for(const u of[-r(2),r(2)])s.add(k(r(9),r(.4),r(.8),n.dark,r(682),e+r(1.9),w(r(1398)+u)));s.add(Et(r(1.3),r(100),n.metal,r(703),e+r(160),w(r(1362)),14)),s.add(k(r(32),r(2),r(2),n.metal,r(690),e+r(212),w(r(1362)))),s.add(Et(r(10),r(1.6),n.metal,r(674),e+r(210),w(r(1362)),24)),s.add(k(r(5),r(10),r(16),n.metal,r(702),e+r(105),w(r(1362)))),s.add(Et(r(1.2),r(70),n.metal,r(703),e+r(140),w(r(1378)),12)),s.add(Et(r(3.6),r(2.4),n.metal,r(694),e+r(112),w(r(1378)),16)),t.add(ie(s,{name:`${i} · 淋浴洁具`,room:i,floor:"二层",material:"瓷砖石基 / 金属花洒",desc:"二层平面图北端淋浴区：东墙立杆配顶喷与手持花洒，东北角地漏，z13.18/z13.62 设 L 形挡水条。"}));const c=new Tt,l=r(1242);c.add(ht(r(17),r(40),r(50),r(2),n.white,o-r(8.5),e+r(55),w(l),3)),c.add(ht(r(50),r(16),r(38),r(10),n.white,r(660),e+r(36),w(l),4)),c.add(ht(r(46),r(3),r(34),r(3),n.white,r(660),e+r(45.5),w(l),4)),c.add(k(r(20),r(32),r(30),n.white,r(672),e+r(16),w(l))),c.add(Et(r(2.5),r(1.2),n.metal,r(697),e+r(75.6),w(l),20)),t.add(ie(c,{name:`${i} · 坐便器`,room:i,floor:"二层",material:"白色陶瓷 / 金属冲水按钮",desc:"二层平面图中部坐便器：水箱贴东墙、便器朝西，避让北侧淋浴挡水条。"}));const d=new Tt,h=r(1129);d.add(ht(r(62),r(70),r(86),r(1.5),n.wood,r(673),e+r(35),w(h),3)),d.add(ht(r(66),r(4),r(90),r(1.2),n.white,r(673),e+r(72),w(h),4)),d.add(ht(r(35),r(9),r(47),r(2),n.white,r(666),e+r(78),w(h),3)),d.add(k(r(30),r(2),r(40),n.interior,r(666),e+r(83),w(h))),d.add(Et(r(1.6),r(20),n.metal,r(699),e+r(87),w(h),14)),d.add(k(r(14),r(2.4),r(2.4),n.metal,r(692),e+r(96),w(h))),d.add(k(r(2),r(72),r(80),n.glass,r(705),e+r(150),w(h)));for(const u of[-r(42),r(42)])d.add(k(r(2.4),r(76),r(2.4),n.metal,r(705),e+r(150),w(h+u)));t.add(ie(d,{name:`${i} · 洗手台`,room:i,floor:"二层",material:"木质柜体 / 陶瓷方盆 / 镜面",desc:"二层平面图南端洗手台：贴东墙，台面 900 长、660 深，方盆配单孔龙头，上方挂镜。"}))}function Jh(n,t,e){const i=[];for(const[o,s]of[[10.7,6.2],[15.2,5.8],[4.4,3],[15.4,11.5]]){n.add(Et(.22,.045,t.light,o,e-.06,w(s),32));const a=new ca(16767144,0,9.5,2);a.position.set(o,e-.24,w(s)),a.userData.maxIntensity=45,n.add(a),i.push(a)}n.userData.lamps=i}function qx(n,t,e){const s=new Tt;s.add(ht(.34,.95,1.2,.012,n.wood,5.45,e+.475,w(3.66),3)),s.add(ht(.38,.04,1.26,.008,n.white,5.45,e+.97,w(3.66),3));for(const d of[-.4,0,.4])s.add(k(.012,.78,.012,n.dark,5.45+.17,e+.49,w(3.66+d)));for(const d of[-.2,.2])s.add(k(.02,.025,.1,n.brass,5.45+.18,e+.56,w(3.66+d)));s.add(Et(.07,.18,n.white,5.45,e+1.08,w(3.66+.42),16)),t.add(ie(s,{name:"门厅 · 鞋柜",room:"门厅",floor:"一层",material:"木质柜体 / 白色台面 / 黄铜拉手",desc:"门厅西墙鞋柜，柜门朝东，三格门配黄铜拉手，台面点缀花器。"}));const a=6.02,c=3.66,l=new Tt;l.add(ht(.34,.09,.46,.035,n.fabric,a,e+.44,w(c),4));for(const[d,h]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]])l.add(Ue([a+d,e+.005,w(c+h)],[a+d,e+.4,w(c+h)],.014,.019,n.dark,12));l.add(ht(.36,.015,.48,.006,n.leather,a,e+.5,w(c),2)),t.add(ie(l,{name:"门厅 · 软包换鞋凳",room:"门厅",floor:"一层",material:"软包凳面 / 细木腿",desc:"鞋柜前东侧的软包换鞋凳，凳面皮革滚边。"}))}function $x(n,t){const e=-r(45)+.4;t.add(k(13-9.94,.4,14.32-9.28,n.plinth,(9.94+13)/2,e-.22,w((9.28+14.32)/2)));const i=E=>(E.castShadow=!0,E.receiveShadow=!0,t.add(E),E),o=new wt({color:3813156,roughness:1}),s=new wt({color:3099218,roughness:.12,metalness:.35}),a=new wt({color:7304303,roughness:.85}),c=new wt({color:2763816,roughness:.95,side:pn}),l=new wt({color:4156218,roughness:.95,flatShading:!0}),d=new wt({color:5603138,roughness:.95,flatShading:!0}),h=new wt({color:3102003,roughness:.95,flatShading:!0}),u=new Tt,p=E=>(E.castShadow=!0,E.receiveShadow=!0,u.add(E),E);u.add(k(.5,.05,2.36,o,12.74,e+.397,w(11.9)));const m=[14256539,15920610,15123279];for(const[E,q]of[11.05,11.9,12.75].entries()){for(const[ct,bt,_t,Vt,Nt]of[[0,0,.66,.24,l],[-.1,-.14,.56,.18,d],[.08,.16,.58,.17,h],[.02,-.02,.82,.16,d]])p(new Z(new li(Vt,1),Nt)).position.set(12.78+ct,e+_t,w(q+bt));for(const[ct,[bt,_t,Vt]]of[[-.12,.1,.86],[.12,-.06,.92],[0,.22,.8],[.06,-.2,.84],[-.06,-.02,.98]].entries()){u.add(Et(.005,Vt-.42,h,12.78+bt,e+(Vt+.42)/2,w(q+_t),6));const Nt=new wt({color:m[(E+ct)%3],roughness:.7});p(new Z(new li(.035,1),Nt)).position.set(12.78+bt,e+Vt,w(q+_t))}}u.position.y=-.4,t.add(ie(u,{name:"天井 · 石砌花池",room:"天井",floor:"室外",material:"培土 / 灌木花枝",desc:"贴天井东侧的地栽绿化带，长 2.4m、宽 0.5m，无池壁边框，三丛灌木与点缀花枝。"}));const _=new wt({color:9146505,roughness:.9}),x=new wt({color:4935754,roughness:.95}),g=9.34,f=14.32,v=9.94,b=10.94,M=12.1;i(k(13-b,.03,f-g,_,(b+13)/2,e-.017,w((g+f)/2))),i(k(b-v,.03,M-g,_,(v+b)/2,e-.017,w((g+M)/2)));for(let E=g+.59;E<f-.04;E+=.59){const q=E>M?b:v;i(k(13-q,.004,.012,x,(q+13)/2,e+.001,w(E)))}for(let E=v+.76;E<13-.05;E+=.76)i(k(.012,.004,M-g,x,E,e+.001,w((g+M)/2))),E>b&&i(k(.012,.004,f-M,x,E,e+.001,w((M+f)/2)));const A=-r(45),T=9.82,C=13.12;for(const[E,q,ct]of[[14.32,14.62,0],[14.62,14.92,-.225]])i(k(C-T,ct-.03-A,q-E,n.plinth,(T+C)/2,(ct-.03+A)/2,w((E+q)/2))),i(k(C-T,.03,q-E,_,(T+C)/2,ct-.03/2,w((E+q)/2)));const R=new wt({color:3813156,roughness:1});i(k(b-v-.04,.05,f-M-.04,R,(v+b)/2,e-.005,w((M+f)/2)));const y=new wt({color:5012029,roughness:.9}),S=new wt({color:3038003,roughness:.85,side:Ke}),D=10.44,z=13.15;for(const[E,q,ct,bt,_t]of[[.02,.02,1.12,.33,.18],[-.2,.16,.94,.3,.34],[.22,-.14,.88,.28,.36],[-.12,-.22,.76,.27,.42],[.16,.26,.72,.26,.44],[-.24,-.06,.58,.24,.5],[.1,-.04,.5,.23,.52]]){const Vt=D+E,Nt=z+q;i(Ue([D,e+.02,w(z)],[Vt,e+ct,w(Nt)],.02,.013,y,8));const qt=i(new Z(new oe(1,14,10),S));qt.position.set(Vt,e+ct,w(Nt)),qt.scale.set(bt,.022,bt*.88),qt.rotation.set(_t,E*2.2,q*1.6)}const L=10.4,F=w(11.5),X=w(10.6),W=w(9.9);i(new Z(new le(.56,.6,.12,8),n.plinth)).position.set(L,e+.06,F);const j=[[.36,0],[.44,0],[.46,.05],[.46,.42],[.44,.48],[.38,.5],[.33,.48],[.33,.08]].map(([E,q])=>new Ct(E,q));i(new Z(new An(j,48),n.plinth)).position.set(L,e+.12,F),i(new Z(new le(.328,.328,.4,32,1,!0),c)).position.set(L,e+.36,F),t.add(Et(.326,.01,s,L,e+.3,F,32));const J=new wt({color:3815990,roughness:.55,metalness:.4});t.add(k(.32,.06,.28,J,L,e+.5,F)),t.add(k(.16,.44,.18,J,L,e+.75,F)),t.add(Et(.022,.14,J,L,e+1.04,F,12));const ft=i(new Z(new De(.38,.03,.03),J));ft.position.set(L+.19,e+1.04,F),t.add(ft),t.add(Et(.025,.06,J,L+.38,e+1.04,F,10));const lt=new wt({color:11051666,roughness:.4,metalness:.6}),St=i(new Z(new le(.025,.025,.9,16),lt));St.rotation.x=Math.PI/2,St.position.set(L,e+.6,w(11.05)),t.add(St);const ot=new wt({color:10132122,roughness:.6,metalness:.35});t.add(k(.44,.05,.34,n.plinth,L,e+.025,X)),t.add(k(.4,.28,.3,ot,L,e+.19,X)),t.add(k(.18,.16,.2,ot,L,e+.41,X-.05)),t.add(k(.1,.08,.06,ot,L-.18,e+.34,X+.12));const K=i(new Z(new le(.025,.025,.72,16),lt));K.rotation.x=Math.PI/2,K.position.set(L,e+.6,w(10.36)),t.add(K);const Q=new wt({color:15262940,roughness:.55,metalness:.15});t.add(k(.9,.06,.9,n.plinth,L,e+.03,W)),t.add(Et(.4,2,Q,L,e+1.06,W,32));const xt=[[0,0],[.08,.24],[.18,.36],[.3,.4],[.4,.4],[.4,0]].map(([E,q])=>new Ct(E,q)),nt=i(new Z(new An(xt,32),Q));nt.position.set(L,e+2.06,W),t.add(nt);const at=i(nt.clone());at.rotation.z=Math.PI,at.position.set(L,e+.06,W),t.add(at),t.add(Et(.02,.06,J,L,e+2.54,W,10)),t.add(Et(.04,.015,J,L+.41,e+1.5,W,12)),t.add(k(.08,.3,.6,ot,L-.28,e+.21,W)),t.add(k(.08,.3,.6,ot,L+.28,e+.21,W));const Rt=i(new Z(new le(.02,.02,2.2,14),lt));Rt.rotation.z=Math.PI/2,Rt.position.set(L-1,e+.6,W+.1),t.add(Rt);const Xt=9.98,N=12.38,B=9.36,Y=9.86,st=(Xt+N)/2,O=w((B+Y)/2),it=e+.82;t.add(k(N-Xt-.16,.08,Y-B-.16,a,st,e+.04,O)),t.add(k(N-Xt-.04,.68,Y-B-.04,n.plinth,st,e+.42,O));for(const E of[10.58,11.18,11.78])t.add(k(.008,.56,.006,a,E,e+.44,w(Y-.018)));const et=(E,q,ct,bt)=>t.add(k(q-E,.05,bt-ct,n.white,(E+q)/2,it-.025,w((ct+bt)/2)));et(Xt,10.29,B,Y),et(10.81,N,B,Y),et(10.29,10.81,B,9.44),et(10.29,10.81,9.8,Y);const dt=10.55,Dt=9.62;for(const E of[-1,1])t.add(k(.58,.012,.03,n.metal,dt,it+.002,w(Dt+E*.195))),t.add(k(.03,.012,.42,n.metal,dt+E*.275,it+.002,w(Dt))),t.add(k(.52,.18,.012,n.metal,dt,it-.09,w(Dt+E*.174))),t.add(k(.012,.18,.36,n.metal,dt+E*.254,it-.09,w(Dt)));t.add(k(.52,.012,.36,n.metal,dt,it-.18,w(Dt))),t.add(Et(.035,.006,n.dark,dt,it-.172,w(Dt),16)),t.add(Et(.032,.03,n.metal,dt,it+.015,w(9.4),16)),i(new Z(new Wn(new Qn([new U(dt,it+.02,w(9.4)),new U(dt,it+.24,w(9.4)),new U(dt,it+.32,w(9.48)),new U(dt,it+.3,w(9.58)),new U(dt,it+.22,w(9.6))]),24,.014,10),n.metal)),t.add(k(.05,.015,.02,n.metal,dt+.05,it+.06,w(9.4))),t.add(ht(.42,.025,.3,.01,n.wood,11.6,it+.013,w(9.7),2)),t.add(k(.16,.008,.035,n.metal,11.56,it+.03,w(9.7))),t.add(k(.07,.02,.025,n.dark,11.43,it+.032,w(9.7)));const Ft=[[.04,0],[.12,.015],[.165,.1],[.17,.105],[.16,.11],[.115,.03],[.04,.012]].map(([E,q])=>new Ct(E,q));for(const E of[0,.05])i(new Z(new An(Ft,32),n.white)).position.set(12.12,it+E,w(9.68));for(const[E,q]of[[-.05,-.03],[.05,.02],[0,-.06]])i(new Z(new li(.05,1),d)).position.set(12.12+E,it+.14,w(9.68+q));const I=Et(.012,.42,n.metal,11.75,e+.6,w(Y+.03),12);I.rotation.z=Math.PI/2,t.add(I);for(const E of[-1,1])t.add(k(.02,.03,.05,n.metal,11.75+E*.2,e+.6,w(Y+.005)));t.add(ht(.24,.32,.02,.008,n.linen,11.75,e+.45,w(Y+.045),2))}function Zx(n,t,e){const s=w(4.73),a=new wt({color:726562,emissive:2056076,emissiveIntensity:.5,roughness:.24,metalness:.1});t.add(k(.36,.04,.28,n.black,12.57,e+.02,s)),t.add(ht(.42,.92,.38,.012,n.dark,12.57,e+.5,s,3)),t.add(k(.44,.02,.4,n.black,12.57,e+.97,s)),t.add(k(.34,.014,.012,n.brass,12.57,e+.88,w(4.54+.008))),t.add(k(.05,.016,.012,n.light,12.57+.12,e+.8,w(4.54+.008)));const c=new Tt;c.position.set(12.57,e+.97,s-.03),c.rotation.x=.3,c.add(k(.36,.26,.02,n.black,0,.15,0)),c.add(k(.32,.22,.008,a,0,.15,-.013)),t.add(c),t.add(k(.3,.015,.1,n.dark,12.57,e+.74,w(4.54+.41)));for(const l of[-.07,.07]){const d=Et(.017,.18,n.black,12.57+l,e+.756,w(4.95),12);d.rotation.z=Math.PI/2,t.add(d);const h=Et(.021,.025,n.brass,12.57+l+.09,e+.756,w(4.54+.41),12);h.rotation.z=Math.PI/2,t.add(h)}}function jx(n,t,e){const i=_e-r(14),o=i-e,s=document.createElement("canvas");s.width=1024,s.height=1024;const a=s.getContext("2d"),c=a.createImageData(1024,1024);for(let Ut=0;Ut<1024;Ut+=1)for(let Jt=0;Jt<1024;Jt+=1){const se=Jt+8*Math.sin(Ut*.011)+3*Math.sin(Ut*.037+Jt*.006),be=Math.sin(se*.16)*4.2+Math.sin(se*.51)*2.1+Math.sin(se*1.43)*.8,hn=Math.sin(Jt*12.9898+Ut*78.233)*43758.5453%1,P=be+hn*2.4,tt=(Ut*1024+Jt)*4;c.data[tt]=181+P,c.data[tt+1]=142+P*.82,c.data[tt+2]=104+P*.62,c.data[tt+3]=255}a.putImageData(c,0,0);let l=911;const d=()=>(l=l*16807%2147483647,(l-1)/2147483646);for(let Ut=0;Ut<250;Ut+=1){const Jt=d()*1024,se=(d()-.5)*22;a.beginPath(),a.moveTo(Jt,-12),a.bezierCurveTo(Jt+se,280,Jt-se,730,Jt+se*.3,1036),a.strokeStyle=d()>.42?"#806044":"#e0c39d",a.globalAlpha=.035+d()*.055,a.lineWidth=.45+d()*1.1,a.stroke()}for(let Ut=0;Ut<5;Ut+=1){const Jt=d()*1024,se=d()*1024;for(let be=12;be<76;be+=8)a.beginPath(),a.ellipse(Jt,se,be*.3,be,.03,0,Math.PI*2),a.strokeStyle="#76543a",a.globalAlpha=.045,a.lineWidth=1.2,a.stroke()}a.globalAlpha=1;const h=new On(s);h.colorSpace=Le,h.wrapS=h.wrapT=vn,h.anisotropy=8;const u=(Ut,Jt,se=0)=>{const be=h.clone();return be.repeat.set(Ut,Jt),be.center.set(.5,.5),be.rotation=se,new Ee({map:be,bumpMap:be,bumpScale:.0014,color:16777215,roughness:.62,clearcoat:.1,clearcoatRoughness:.55,specularIntensity:.35,envMapIntensity:.65})},p=u(1.1,1.1),m=u(3.5/.9,1,Math.PI/2),_=u(1.4/.9,o/.9),x=u(1,1),g=u(1,1);g.color.setHex(10127479);const f=document.createElement("canvas");f.width=256,f.height=256;const v=f.getContext("2d");v.fillStyle="#f3f0e9",v.fillRect(0,0,256,256);for(let Ut=0;Ut<256;Ut+=3)v.strokeStyle=Ut%6===0?"rgba(105,91,73,.13)":"rgba(255,255,255,.28)",v.beginPath(),v.moveTo(Ut+.5,0),v.lineTo(Ut+.5,256),v.stroke(),v.beginPath(),v.moveTo(0,Ut+.5),v.lineTo(256,Ut+.5),v.stroke();const b=new On(f);b.colorSpace=Le,b.wrapS=b.wrapT=vn,b.repeat.set(5,5),b.anisotropy=8;const M=Ut=>new Ee({color:Ut,map:b,bumpMap:b,bumpScale:8e-4,roughness:.93,sheen:.62,sheenRoughness:.68,sheenColor:new Yt(16775146),envMapIntensity:.65}),A=M(13352103),T=M(14537149),C=M(12168085),R=M(13221288),y=new Tt;t.add(y);const S=.43,D=new Tt,z=1.4,L=.34,F=o-.02;D.add(ht(z,.06,L-.055,.012,g,0,.03,-.012,3)),D.add(ht(z,S-.045,L,.012,_,0,.045+(S-.045)/2,0,3)),D.add(k(z,F-S,.03,_,0,S+(F-S)/2,-L/2+.015));for(const Ut of[-1,1])D.add(k(.05,F-S,L,_,Ut*(z/2-.025),S+(F-S)/2,0));D.add(k(z,.05,L,_,0,F-.025,0)),D.add(k(.55,F-S-.05,.024,_,-.4,S+(F-S)/2,L/2-.008));const X=Et(.014,.03,n.brass,-.2,1.05,L/2+.012,14);X.rotation.x=Math.PI/2,D.add(X),D.add(k(.04,F-S,L-.04,_,-.125,S+(F-S)/2,0));const W=4,V=(F-S-.1)/W;for(let Ut=0;Ut<=W;Ut+=1){const Jt=S+.05+Ut*V;D.add(k(.775,.035,L-.05,_,.2875,Jt,.01)),Ut>0&&D.add(k(.72,.012,.018,n.light,.2875,Jt-.026,.1))}const j=[5859166,10848866,14142388,7295296,9476237].map(Ut=>new wt({color:Ut,roughness:.9}));for(let Ut=0;Ut<W;Ut+=1){const Jt=S+.05+Ut*V+.0175;for(let se=0;se<6;se+=1){const be=.22+(se*5+Ut*2)%4*.024,hn=k(.05+se%2*.014,be,.2,j[(se+Ut)%5],-.05+se*.068,Jt+be/2,.02);se===5&&(hn.rotation.z=-.14),D.add(hn)}}D.position.set(17.75,e,w(3.68)),D.rotation.y=-Math.PI/2,y.add(D);const rt=new Tt,ut=3.3,J=.34;rt.add(ht(ut,.06,J-.055,.012,g,0,.03,-.012,3)),rt.add(ht(ut,S-.045,J,.012,_,0,.045+(S-.045)/2,0,3)),rt.add(k(ut,F-S,.03,_,0,S+(F-S)/2,-J/2+.015));for(const Ut of[-1,1])rt.add(k(.05,F-S,J,_,Ut*(ut/2-.025),S+(F-S)/2,0));rt.add(k(ut,.05,J,_,0,F-.025,0));const ft=4,lt=(F-S-.1)/ft;for(let Ut=0;Ut<=ft;Ut+=1){const Jt=S+.05+Ut*lt;rt.add(k(ut-.14,.035,J-.05,_,0,Jt,.01)),Ut>0&&rt.add(k(ut-.2,.012,.018,n.light,0,Jt-.026,.1))}for(let Ut=0;Ut<ft;Ut+=1){const Jt=S+.05+Ut*lt+.0175;for(let se=0;se<14;se+=1){const be=.22+(se*5+Ut*2)%4*.024,hn=k(.05+se%2*.014,be,.2,j[(se+Ut)%5],-1.35+se*.2,Jt+be/2,.02);se===13&&(hn.rotation.z=-.14),rt.add(hn)}}rt.position.set(17.75,e,w(6.03)),rt.rotation.y=-Math.PI/2,y.add(rt);const St=new wt({color:9209984,roughness:.9}),ot=new Tt,K=.85,Q=.55,xt=1.02;ot.add(ht(K+.06,.08,Q+.04,.02,St,0,.04,0,3)),ot.add(ht(K,xt,Q,.02,n.dark,0,.08+xt/2,0,4)),ot.add(ht(K+.03,.04,Q+.03,.008,n.dark,0,.08+xt+.02,0,3)),ot.add(k(K-.1,.006,.012,n.brass,0,.08+xt-.05,-Q/2-.004));const nt=new Z(new le(.2,.2,.02,32),new wt({color:2236445,roughness:.6,metalness:.35}));nt.rotation.x=Math.PI/2,nt.position.set(0,.08+xt*.45,Q/2+.005),ot.add(nt);const at=Et(.011,.16,n.brass,0,.08+xt*.45,Q/2+.025,10);at.rotation.x=Math.PI/2,ot.add(at),ot.add(Et(.05,.015,n.brass,K/4,.08+xt+.05,0,16)),ot.add(k(.005,.005,.05,n.brass,K/4,.08+xt+.045,.025)),ot.position.set(17.645,e,w(8.405)),ot.rotation.y=-Math.PI/2,y.add(ot);const Rt=16.68,Xt=3.75,N=1.8;y.add(ht(N-.14,.06,1.14,.012,g,Rt,e+.03,w(Xt-.025),3)),y.add(ht(N,S-.045,1.38,.018,m,Rt,e+.045+(S-.045)/2,w(Xt),4)),y.add(ht(N-.08,.16,1.26,.06,T,Rt,e+S+.08,w(Xt),5));for(const Ut of[-.58,.58])y.add(k(.009,.31,.009,g,Rt+Ut,e+.245,w(3.754)));const B=Et(.12,.56,T,16.7,e+S+.28,w(3.75),32);B.rotation.z=Math.PI/2,y.add(B);const Y=new Tt,st=.42,O=.42,it=.95;Y.add(ht(st+.02,.05,O+.02,.01,n.dark,0,.025,0,3)),Y.add(ht(st,it-.05,O,.02,n.white,0,.05+(it-.05)/2,0,4)),Y.add(k(st-.1,.18,.012,n.dark,0,it-.22,O/2+.004)),Y.add(k(st-.1,.02,.012,n.brass,0,it-.12,O/2+.004)),Y.add(Et(.05,.16,n.glass,0,it-.22,O/2+.03,20)),Y.add(k(st-.06,.06,.05,n.dark,0,it-.4,O/2+.018)),Y.position.set(13.81,e,w(3.25)),y.add(Y);const et=15.3,dt=5.99,Dt=.45,Ft=1.65,I=.32,E=new Mn;E.moveTo(-Dt,-Ft),E.lineTo(Dt,-Ft),E.lineTo(Dt,Ft),E.lineTo(-Dt+I,Ft),E.absarc(-Dt+I,Ft-I,I,Math.PI/2,Math.PI,!1),E.lineTo(-Dt,-Ft),E.closePath();const q=new Z(new ei(E,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:3,curveSegments:32}),p);q.rotation.x=-Math.PI/2,q.position.set(et,e+.745,w(dt)),q.castShadow=!0,q.receiveShadow=!0,y.add(q),y.add(ht(.78,.745,.13,.032,p,et,e+.3725,w(7.575),5)),y.add(ht(.78,.745,.18,.026,m,et,e+.3725,w(4.43),5)),y.add(ht(.66,.055,.12,.012,g,et,e+.0275,w(7.575),3));const ct=e+.843,bt=[[.045,0],[.095,.02],[.115,.11],[.095,.2],[.05,.26],[.055,.3]].map(([Ut,Jt])=>new Ct(Ut,Jt)),_t=new Z(new An(bt,36),n.white);_t.position.set(et,ct,w(4.85)),_t.castShadow=!0,y.add(_t);const Vt=new wt({color:9072466,roughness:.9});for(let Ut=0;Ut<7;Ut+=1){const Jt=Ut*Math.PI*2/7,se=[et+Math.cos(Jt)*.19,ct+.62+Ut%3*.09,w(4.85)+Math.sin(Jt)*.15];y.add(Ue([et,ct+.28,w(4.85)],se,.004,.002,Vt,8));const be=new Z(new li(.045,1),n.linen);be.scale.y=.8,be.position.set(...se),y.add(be)}const Nt=(Ut,Jt,se,be,hn,P=0)=>{const tt=new Tt;tt.add(ht(Ut,se,Jt,.006,be,0,0,0,2)),tt.add(k(Ut-.016,se-.01,Jt-.012,n.white,.01,0,0)),tt.position.set(et,ct+se/2,w(hn)),tt.rotation.y=P,y.add(tt)};Nt(.32,.44,.03,n.leather,5.2,.06),Nt(.29,.4,.026,n.linen,5.24,-.05);const qt=new Ee({color:12571352,roughness:.05,transparent:!0,opacity:.55});y.add(Et(.036,.115,n.glass,et+.06,ct+.0575,w(5.9),24)),y.add(Et(.031,.07,qt,et+.06,ct+.045,w(5.9),24)),y.add(ht(.05,.018,.16,.008,n.black,et-.05,ct+.009,w(6.5),2)),Nt(.3,.42,.025,n.fabricDark,7,.1);const H=new Tt,G=2.9;H.add(ht(G-.12,.1,.78,.02,x,0,.05,0,3)),H.add(ht(G,.24,.88,.055,A,0,.22,0,5)),H.add(ht(G,.46,.17,.055,A,0,.56,-.355,5));for(let Ut=0;Ut<3;Ut+=1){const Jt=(Ut-1)*.88;H.add(ht(.85,.17,.7,.065,T,Jt,.425,.05,5));const se=ht(.83,.4,.16,.065,T,Jt,.68,-.235,5);se.rotation.x=-.1,H.add(se)}for(const Ut of[-1,1])H.add(ht(.15,.36,.86,.055,A,Ut*(G/2-.075),.5,0,5));H.position.set(14.41,e,w(6.3)),H.rotation.y=-Math.PI/2,t.add(H);const gt=new Tt,Pt=.52,At=2.2,It=.38;gt.add(ht(Pt,.05,At,.018,x,0,It,0,3)),gt.add(ht(Pt-.09,.022,At-.1,.01,g,0,.14,0,3));for(const Ut of[-1,1])for(const Jt of[-1,1])gt.add(Ue([Ut*(Pt/2-.055),0,Jt*(At/2-.085)],[Ut*(Pt/2-.045),It-.02,Jt*(At/2-.075)],.015,.02,x,12));gt.add(k(.26,.012,.34,n.black,-.03,It+.031,.16)),gt.add(k(.22,.02,.3,n.linen,-.03,It+.047,.16)),gt.position.set(13.47,e,w(6.3)),t.add(gt),t.add(k(2.9,.014,4.2,C,16.1,e+.007,w(5.86))),t.add(k(2.7,.014,4,R,16.1,e+.018,w(5.86)));const kt=new Tt;kt.add(ht(.56,.05,.54,.015,x,0,.42,0,3)),kt.add(ht(.52,.1,.5,.045,T,0,.49,.01,5));const $=ht(.5,.42,.09,.045,T,0,.74,-.225,5);$.rotation.x=-.13,kt.add($);for(const Ut of[-1,1])kt.add(Ue([Ut*.27,.005,.26],[Ut*.23,.44,.22],.017,.024,x,14)),kt.add(Ue([Ut*.27,.005,-.26],[Ut*.21,.9,-.27],.017,.022,x,14)),kt.add(Ue([Ut*.225,.66,-.24],[Ut*.25,.62,.2],.018,.018,x,14)),kt.add(Ue([Ut*.25,.44,.22],[Ut*.25,.62,.2],.014,.014,x,12));kt.add(ht(.5,.05,.05,.015,x,0,.93,-.285,3)),kt.position.set(16.2,e,w(5.3)),kt.rotation.y=-Math.PI/2+.15,t.add(kt);const Lt=new Tt,Ot=new wt({color:14275527,roughness:.82}),Gt=[[.135,0],[.17,.025],[.195,.32],[.185,.39],[.17,.4]].map(([Ut,Jt])=>new Ct(Ut,Jt)),vt=new Z(new An(Gt,48),Ot);vt.castShadow=!0,vt.receiveShadow=!0,Lt.add(vt),Lt.add(Et(.155,.018,n.dark,0,.372,0,32));const mt=new yn(.13,.48,4,12),zt=mt.attributes.position;for(let Ut=0;Ut<zt.count;Ut+=1){const Jt=(zt.getY(Ut)+.24)/.48;zt.setX(Ut,zt.getX(Ut)*Math.pow(Math.sin(Math.PI*Jt),.65)),zt.setY(Ut,Jt*.48),zt.setZ(Ut,Math.sin(Jt*Math.PI)*.065-Jt*Jt*.075)}mt.computeVertexNormals();const Wt=[2707254,3629639].map(Ut=>new wt({color:Ut,roughness:.78,side:Ke})),$t=new wt({color:6713426,roughness:.9});for(const[Ut,Jt,se,be]of[[0,0,1.28,.04],[-.065,.045,1.02,-.09],[.06,-.045,.82,.1]]){const hn=Ut+be,P=.37+se;Lt.add(Ue([Ut,.36,Jt],[hn,P,Jt],.014,.007,$t,12));for(let tt=0;tt<7;tt+=1){const yt=tt*2.399+Ut*11,Mt=new Z(mt,Wt[tt%2]);Mt.position.set(hn+Math.cos(yt)*.055,P-.1-tt%3*.12,Jt+Math.sin(yt)*.055),Mt.rotation.set(.42+tt%2*.32,yt,(tt%2?-1:1)*(.48+tt%3*.13)),Mt.scale.setScalar(.82+tt%3*.1),Mt.castShadow=!0,Lt.add(Mt)}}Lt.position.set(12.55,e,w(4.15)),t.add(Lt);const te=Lt.clone(!0);te.position.set(15.1,e,w(3.4)),te.rotation.y=.9,t.add(te);const ge=new Tt,ve=.34,Re=.34,Ye=1.72;ge.add(ht(ve,Ye,Re,.03,n.white,0,Ye/2,0,5)),ge.add(k(ve-.05,.06,Re-.05,n.dark,0,Ye-.045,0)),ge.add(k(ve-.16,.1,.012,n.light,0,Ye-.28,Re/2-.002)),ge.add(ht(ve+.01,.03,Re+.01,.008,n.white,0,.015,0,3)),ge.position.set(16.25,e,w(8.81)),t.add(ge);const mi=(Ut,Jt,se)=>{t.add(k(Ut,Jt,.022,x,17.2,se,w(3.06))),t.add(k(Ut-.05,Jt-.05,.012,n.linen,17.2,se,w(3.06)-.012))};mi(.26,.32,e+1.6),mi(.22,.26,e+1.98),t.add(k(4,.1,.16,x,15.6,i-.11,w(3.38))),t.add(k(3.9,.018,.03,n.light,15.6,i-.05,w(3.24))),t.add(k(.16,.1,4.1,x,17.62,i-.11,w(6.65))),t.add(k(.03,.018,4,n.light,17.76,i-.05,w(6.65)));for(const[Ut,Jt]of[[16.1,4.9],[17.15,4.9],[16.1,7.2],[17.15,7.2]])t.add(k(.11,.014,.11,n.white,Ut,i-.007,w(Jt))),t.add(k(.065,.016,.065,n.light,Ut,i-.01,w(Jt)));const Xn=new Ee({color:16447214,roughness:.95,transparent:!0,opacity:.34,side:Ke,depthWrite:!1,sheen:.4,sheenColor:new Yt(16777215)}),gs=(Ut,Jt,se,be,hn)=>{const P=new yn(Ut,Jt,72,1),tt=P.attributes.position;for(let Mt=0;Mt<tt.count;Mt+=1)tt.setZ(Mt,Math.sin((tt.getX(Mt)/Ut+.5)*Math.PI*2*be)*hn);P.computeVertexNormals();const yt=new Z(P,se);return yt.castShadow=!1,yt.receiveShadow=!1,yt},Ki=i-.04-(e+.63),_s=gs(3.5,Ki,Xn,10,.035);_s.position.set(15.75,e+.63+Ki/2,w(3.13)),t.add(_s);const Yi=i-.04-(e+.02),Eo=gs(4.1,Yi,Xn,11,.035);Eo.rotation.y=Math.PI/2,Eo.position.set(17.85,e+.02+Yi/2,w(6.65)),t.add(Eo);const dn=new Tt;dn.name="SecondFloor_Lounge_CeilingFan",dn.add(Et(.025,.34,n.dark,0,.24,0,24));const Qi=new Tt;Qi.add(Et(.12,.12,x,0,0,0,40)),Qi.add(Et(.1,.045,n.light,0,-.08,0,40));for(let Ut=0;Ut<3;Ut+=1){const Jt=new Tt;Jt.rotation.y=Ut*Math.PI*2/3+.18,Jt.position.y=.012;const se=ht(.98,.024,.19,.045,x,.55,0,0,5);se.rotation.x=.065,se.userData.noShadow=!0,Jt.add(se);const be=ht(.74,.006,.012,.003,n.light,.49,.015,0,3);be.rotation.x=.065,be.userData.noShadow=!0,Jt.add(be),Qi.add(Jt)}dn.add(Qi),dn.userData.interactiveFan=!0,dn.userData.rotor=Qi,dn.userData.spinEnabled=!1,dn.userData.spinSpeed=2.2,dn.userData.toggleSpin=()=>(dn.userData.spinEnabled=!dn.userData.spinEnabled,dn.userData.spinEnabled),dn.position.set(15.2,_e-.43,w(5.8)),t.add(dn)}function Jx(n,t,e){zx(n,t,17.45,9.65,e,-Math.PI/2);const i=new Tt;i.add(k(.6,.55,.5,n.white,0,.275,0)),i.add(k(.5,.02,.4,n.metal,0,.56,0)),i.position.set(17.3,e,w(10.4)),i.rotation.y=-.35,t.add(i);const o=e+2.15,s=_e-r(14);t.add(k(2.6,.04,.04,n.metal,15.6,o,w(12.9)));for(const a of[14.4,16.8]){const c=s-o;t.add(k(.035,c,.035,n.metal,a,o+c/2,w(12.9)))}}function Kx(n){const t=new Tt;t.name="InteriorFloor1",o0(t,n,0,{bathroomDrop:!0,serviceRoom:!0,foundation:!0,northAnteroom:!0}),Zh(n,t,0),jh(n,t,0),Mx(n,t,0),Se(t,e=>(wx(n,e,6.84,6.09,0),Ur(e,6.84,.79,w(6.09),.95,.9,2.45)),{name:"堂屋 · 条案",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 圆材腿",desc:"西侧条案，案上设茶席。"}),Se(t,e=>(Sx(n,e,5.44,6.09,0),Ur(e,5.44,1,w(6.09),.36,2.1,2.05)),{name:"堂屋 · 茶叶茶具陈列架",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 青瓷茶具",desc:"西墙博古架，下柜收纳茶叶，上部错落格子陈列茶壶、盖碗、茶杯与茶饼。"}),Se(t,e=>(bx(e,9.17,7.15,0),Ur(e,9.17,.04,w(7.15),3.1,.12,4)),{name:"堂屋 · 手工织毯",room:"堂屋",floor:"一层",material:"织毯 / 羊毛混纺",desc:"堂屋中央地毯，带传统回字纹边框。"}),Se(t,e=>(Tx(n,e,9.17,8.8,0),Ur(e,9.17,.8,w(8.8),2.15,1.7,.5)),{name:"堂屋 · 神案",room:"堂屋",floor:"一层",material:"深红胡桃 / 铜拉手",desc:"北墙正中供桌，五抽屉配两侧雕花柜。"}),t.add(ie(Ex(n,11,8.35,0),{name:"堂屋 · 松树盆景",room:"堂屋",floor:"一层",material:"松柏 / 石盆",desc:"神案前东侧的松柏盆景，与条案相呼应。"})),Se(t,e=>Ax(n,e,r(660),r(220),0),{name:"堂屋 · 麻将桌",room:"堂屋",floor:"一层",material:"细木桌面 / 塑料牌",desc:"45° 摆位方桌，四周配四把矮凳与牌墙。"}),Px(n,t,0),Se(t,e=>yx(n,e,16.98,8.0765,0),{name:"客厅 · 燃木壁炉",room:"客厅",floor:"一层",material:"钢制炉体 / 石砌炉床",desc:"1.6m 长边东西向摆放，北距客厅北墙 0.65m，炉口朝南面向沙发，火苗循环动画。"});for(const[e,i,o,s]of[[16.55,8.85,0,"北一"],[17.4,8.85,0,"北二"],[16.55,7.3,Math.PI,"南一"],[17.4,7.3,Math.PI,"南二"]])t.add(ie(Rx(n,e,i,0,o),{name:`客厅 · 木方凳（${s}）`,room:"客厅",floor:"一层",material:"实木方座 / 木靠背",desc:"炉边方凳，带靠背，面向壁炉围坐。"}));return t.add(ie(Xr(n,2.85,1.85,0,Math.PI/2),{name:"西南卧室 · 双人床",room:"西南卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,1.9,2.95,0),{name:"西南卧室 · 床头柜 A",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),t.add(ie(Gi(n,1.9,.75,0),{name:"西南卧室 · 床头柜 B",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),Se(t,e=>po(n,e,2.8,3.7,0,2.1,0),{name:"西南卧室 · 通高衣柜",room:"西南卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿北墙布置，深 0.58m 通高收纳。"}),t.add(ie(Xr(n,1.65,7.85,0,0),{name:"西中卧室 · 双人床",room:"西中卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠北墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,.4,8.85,0),{name:"西中卧室 · 床头柜 A",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,2.85,8.85,0),{name:"西中卧室 · 床头柜 B",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),Se(t,e=>po(n,e,3.42,8.15,0,1.6,-Math.PI/2),{name:"西中卧室 · 沿墙衣柜",room:"西中卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿东墙布置，避让房门洞。"}),t.add(ie(Xr(n,2.8,11.45,0,Math.PI/2),{name:"西北卧室 · 双人床",room:"西北卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,1.9,12.55,0),{name:"西北卧室 · 床头柜 A",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,1.9,10.35,0),{name:"西北卧室 · 床头柜 B",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),Se(t,e=>po(n,e,2.8,9.6,0,2.1,Math.PI),{name:"西北卧室 · 通高衣柜",room:"西北卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿南墙布置，深 0.58m 通高收纳。"}),Se(t,e=>Dx(n,e,-r(5)),{name:"一层 · 整体厨房",room:"厨房",floor:"一层",material:"白色烤漆柜门 / 不锈钢台面",desc:"L 型操作台，含水槽、灶台、油烟机、冰箱与微波炉。"}),Se(t,e=>Ix(n,e,-r(40)),{name:"一层 · 主卫洁具",room:"卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),Se(t,e=>Wx(n,e,-r(40)),{name:"一层 · 北卫洁具",room:"北卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),Se(t,e=>Gx(n,e),{name:"一层 · 储藏与盥洗",room:"储藏 / 盥洗",floor:"一层",material:"木质货架 / 洗衣机 / 陶瓷盆",desc:"梯下储藏室货架、储间门，盥洗区洗衣机与洗手台。"}),Se(t,e=>Hx(n,e),{name:"一层 · 双跑楼梯",room:"楼梯间",floor:"一层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"西下东上的双跑楼梯，下跑 10 级、上跑 14 级，踏面与室内木地板同色。"}),Se(t,e=>qx(n,e,0),{name:"门厅 · 鞋柜与换鞋凳",room:"门厅",floor:"一层",material:"木质柜体 / 软包凳面",desc:"入口鞋柜配软包换鞋凳，台面点缀花器。"}),Se(t,e=>$x(n,e),{name:"天井 · 庭院景",room:"露天天井",floor:"一层",material:"石砌花池 / 压水井 / 水泵 / 无塔供水器 / 不锈钢水槽",desc:"石砌绿化带、压水井-水泵-1吨无塔供水器给排水组、贴墙厨房粗洗平台。"}),Jh(t,n,de),t}function Yx(n){const t=new Tt;t.name="InteriorFloor2",o0(t,n,de,{stairOpening:!0,bathroomDrop:!0,serviceRoom:!0,northAnteroom:!0,northAnteroomFrom:r(1084)}),i0(t,n.floor,me[5],r(982),we.F,r(930),de),Zh(n,t,de,r(366)),jh(n,t,de,r(1084)),Se(t,o=>Ux(n,o,de),{name:"二层 · 台球桌",room:"二层起居室",floor:"二层",material:"木质柜体 / 绒面台呢",desc:"起居室中央台球桌，配球架与球杆。"}),Se(t,o=>Zx(n,o,de),{name:"家庭厅 · 点歌机",room:"家庭厅",floor:"二层",material:"深色柜体 / 钢化触控屏 / 无线麦克风",desc:"推拉门东侧墙垛前的落地点歌台，斜屏朝北面向家庭厅，前方托板放两支无线麦。"}),Se(t,o=>Fx(n,o,de),{name:"家庭厅 · 投影幕布",room:"家庭厅",floor:"二层",material:"白塑幕面 / 深色电动幕盒",desc:"台球桌以西的西墙内表面，120 英寸 16:9 画框幕，幕面朝东正对台球桌。"}),Se(t,o=>Ox(n,o),{name:"家庭厅 · 投影机",room:"家庭厅",floor:"二层",material:"深色机身 / 玻璃镜头 / 金属吊架",desc:"幕布以东 5m 的天花板吊装投影机，镜头朝西略下仰对准幕面中心。"}),Se(t,o=>jx(n,o,de),{name:"二层 · 一体化木作",room:"二层起居室",floor:"二层",material:"浅橡木一体成型",desc:"东墙高柜 → 南窗卧榻 → 西端直角书桌的 U 型一体木作。"}),Se(t,o=>Jx(n,o,de-r(5)),{name:"二层 · 洗衣区",room:"二层起居室",floor:"二层",material:"不锈钢洗衣机 / 石材洗衣盆",desc:"洗衣机、洗衣盆与吊杆晾衣区。"});const e=[{label:"二层西南卧室",bedZ:2,nsA:3.18,nsB:.82},{label:"二层西北卧室",bedZ:11.1,nsA:12.28,nsB:9.92}];for(const o of e)t.add(ie(Xr(n,2.85,o.bedZ,de,Math.PI/2),{name:`${o.label} · 双人床`,room:o.label,floor:"二层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(ie(Gi(n,2,o.nsA,de),{name:`${o.label} · 床头柜 A`,room:o.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(ie(Gi(n,2,o.nsB,de),{name:`${o.label} · 床头柜 B`,room:o.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"}));Se(t,o=>po(n,o,7.51,2.25,de,3.9,-Math.PI/2),{name:"衣帽间10㎡ · 东墙通长衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿东墙通长布置，柜门朝西，深 0.58m 通高收纳。"}),Se(t,o=>po(n,o,5.63,1.35,de,2.2,Math.PI/2),{name:"衣帽间10㎡ · 西墙衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿西墙内表面布置，北端齐门洞南沿、南端抵南墙内表面，柜门朝东，深 0.58m。"}),Se(t,o=>{zd(n,o,{x:6.28,y:de,z:4.06,mirrorZ:4.288,stoolZ:3.44})},{name:"衣帽间10㎡ · 北墙梳妆台",room:"衣帽间10㎡",floor:"二层",material:"胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳",desc:"1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。"}),Se(t,o=>po(n,o,2.1,6.33,de,3.6,Math.PI),{name:"衣帽间 · 南墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿南墙通长布置，深 0.58m 通高收纳。"}),Se(t,o=>po(n,o,1.3,8.81,de,2,0),{name:"衣帽间 · 北墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿北墙西段布置，深 0.58m 通高收纳。"}),Se(t,o=>{zd(n,o,{x:3.05,y:de,z:8.86,mirrorZ:9.088,stoolZ:8.24})},{name:"衣帽间 · 北墙梳妆台",room:"衣帽间",floor:"二层",material:"胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳",desc:"1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。"}),Se(t,o=>Lx(n,o,de-r(40)),{name:"二层 · 主卫洁具",room:"二层卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"蹲便器与洗手台。"}),Se(t,o=>Xx(n,o,de-r(40)),{name:"二层 · 北卫洁具",room:"二层北卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"东墙淋浴区、坐便器与洗手台。"}),Se(t,o=>ta(n,o,de,_e-de),{name:"二层 · 双跑楼梯",room:"楼梯间",floor:"二层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"上跑 14 级通往阁楼，下跑 10 级回至一层，踏面与室内木地板同色。"});const i=Se(t,o=>ta(n,o,0,de),{name:"二层剖切 · 一层上行楼梯",room:"楼梯间",floor:"一层至二层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"二层剖切专用显示：从一层地面向上通至二层，共 10 级下跑、14 级上跑，含北端休息平台与扶手。"});return i.userData.showOnlyInFloor2=!0,Jh(t,n,_e),t}function Qx(n){const t=new Tt;t.name="InteriorAttic",o0(t,n,_e,{stairOpening:!0}),i0(t,n.floor,me[5],r(982),we.F,r(930),_e);const e=(B,Y,st,O)=>ie(B,{name:Y,room:"阁楼",floor:"阁楼",material:st,desc:O}),i=new Tt;i.name="AtticStairWellDisplay",ta(n,i,de,_e-de),t.add(e(i,"阁楼 · 楼梯井 · 双跑楼梯","木踏步 / 石材斜梁 / 黄铜栏杆","从阁楼楼板开口向下可见的二层至阁楼双跑楼梯；西跑下行、北端平台折返、东跑上行，共 24 级。")),i.userData.hideWhenRoofVisible=!0;const o=(B,Y,st,O)=>{const it=new U(Y[0]-B[0],Y[1]-B[1],Y[2]-B[2]);it.length(),it.normalize();const et=new Ii().setFromUnitVectors(new U(0,1,0),it),dt=new U(1,0,0).applyQuaternion(et),Dt=new U(0,0,1).applyQuaternion(et),E=st/2*(Math.abs(dt.y)+Math.abs(Dt.y))+.025,q=[B[0],B[1]-E,B[2]],ct=[Y[0],Y[1]-E,Y[2]];return en(q,ct,st,O)},s=r(1310),a=Ae+r(66.5)+(Je-(Ae+r(66.5)))*r(2)/r(390);t.add(e(o([r(522),Je,w(r(922))],[r(522),a,w(s)],r(12),n.wood),"阁楼 · 木梁 · 轴线④斜梁（x5.22）","木梁 120×120","南北向斜梁：南端 z9.22 顶标高 9.850 → 北端 z13.10 顶标高约 8.024；在 G 线西段墙南侧留 20mm 净缝。")),t.add(e(o([r(162),r(735),w(r(402))],[r(162),Je,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线②斜梁（x1.62）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(792),r(735),w(r(402))],[r(792),Je,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 斜梁 x7.92","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(1312),r(735),w(r(402))],[r(1312),Je,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线⑦斜梁（x13.12）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(k(r(36),r(190),r(36),n.wood,r(477),_e+r(95),w(r(327))),"阁楼 · 柱 · 中柱①（x4.77，z3.27）","木方柱 360×360","方柱：中心 x4.77 / z3.27，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(k(r(36),r(190),r(36),n.wood,r(477),_e+r(95),w(r(717))),"阁楼 · 柱 · 中柱②（x4.77，z7.17）","木方柱 360×360","方柱：中心 x4.77 / z7.17，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(o([r(477),r(895),w(r(717))],[r(477),Je,w(r(922))],r(12),n.wood),"阁楼 · 木梁 · 中柱斜梁（x4.77）","木梁 120×120","南北向斜梁：z7.17 顶标高 8.950（落柱顶）→ z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(o([r(477),r(895),w(r(327))],[r(477),r(895),w(r(717))],r(12),n.wood),"阁楼 · 木梁 · 中柱水平连梁（x4.77）","木梁 120×120","水平连梁：连接 z3.27 与 z7.17 柱顶，顶标高 8.950。")),t.add(e(o([r(477),r(895),w(r(717))],[r(792),r(735),w(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁①","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x7.92，z4.02）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(717))],[r(162),r(735),w(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁②","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x1.62，z4.02）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(327))],[r(792),r(735),w(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁③","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x7.92，z0.12）顶标高 7.350。")),t.add(e(o([r(477),r(895),w(r(327))],[r(162),r(735),w(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁④","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x1.62，z0.12）顶标高 7.350。"));const c=r(60),l=r(8),d=r(12);let h=0;for(let B=Pe+c/2;B<jn;B+=c){const Y=r(792),st=r(1301),it=Kn(B)+l/2-d;h+=1;const et=en([Y,it,w(B)],[st,it,w(B)],l,n.wood);t.add(e(et,`阁楼 · 檩条 · 主南坡（第${h}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`主南坡东西向檩条第 ${h} 根：架于斜梁x7.92至轴线⑦墙西侧面内收 10mm 的 x13.01 之间，planZ=${B.toFixed(2)}，截面 80×80mm，南北间距 550mm，层次瓦面>檩条>斜梁。`))}const u=B=>Ae+(r(895)-Ae)*(B-Pe)/(r(717)-Pe);let p=0;for(let B=Pe+c/2;B<r(717);B+=c){const Y=r(1194)-B,st=r(792),it=u(B)+l/2-d;p+=1;const et=en([Y,it,w(B)],[st,it,w(B)],l,n.wood);t.add(e(et,`阁楼 · 檩条 · 四坡北坡（第${p}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`四坡北坡东西向檩条第 ${p} 根：西端落对角斜梁①（x=${Y.toFixed(2)}），东端落斜梁x7.92，planZ=${B.toFixed(2)}，截面 80×80mm，沿 z 间距 550mm。`))}const m=B=>Ae+(r(895)-Ae)*(B-r(12))/(r(327)-r(12));let _=0;for(let B=r(12)+c/2;B<r(327);B+=c){const Y=r(162)+(r(477)-r(162))*(B-r(12))/(r(327)-r(12)),st=r(792)-(r(792)-r(477))*(B-r(12))/(r(327)-r(12)),it=m(B)+l/2-d;_+=1;const et=en([Y,it,w(B)],[st,it,w(B)],l,n.wood);t.add(e(et,`阁楼 · 檩条 · 四坡南坡（第${_}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`四坡南坡东西向檩条第 ${_} 根：架于对角斜梁④与对角斜梁③之间三角区，planZ=${B.toFixed(2)}，截面 80×80mm。`))}const x=r(8),g=r(60);let f=0;for(let B=r(477)+g;B<r(792);B+=g){const st=r(895)-r(160)*(B-r(477))/r(315)+r(6)+x/2-d,O=r(804)-B,it=r(1194)-B;f+=1;const et=en([B,st,w(O)],[B,st,w(it)],x,n.wood);t.add(e(et,`阁楼 · 檩条 · 对角梁①~③南北向（第${f}根，x${B.toFixed(2)}）`,"檩条 80×80 方木",`对角梁①~③之间南北向檩条第 ${f} 根：planX=${B.toFixed(2)}，南端落对角斜梁③（planZ=${O.toFixed(2)}），北端落对角斜梁①（planZ=${it.toFixed(2)}），截面 80×80mm，沿 x 间距 550mm。`))}const v=B=>r(895)+(Je-r(895))*(B-r(717))/(jn-r(717));let b=0;for(let B=r(717)+c/2;B<jn;B+=c){const st=v(B)+l/2-d;b+=1;const O=en([r(477),st,w(B)],[r(792),st,w(B)],l,n.wood);t.add(e(O,`阁楼 · 檩条 · 中柱~x7.92 过渡段（第${b}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`中柱斜梁x4.77~斜梁x7.92 间过渡段东西向檩条第 ${b} 根：planZ=${B.toFixed(2)}，x=4.77~7.92 等宽，截面 80×80mm，间距 550mm。`))}let M=0;for(let B=r(402)+c/2;B<r(922);B+=c){const Y=Ae+(Je-Ae)*(B-r(402))/(r(922)-r(402));M+=1;const st=en([r(12),Y+l/2-d,w(B)],[r(162),Y+l/2-d,w(B)],l,n.wood);t.add(e(st,`阁楼 · 檩条 · 西山墙~轴线②南坡（第${M}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`西山墙x0.12~轴线②斜梁x1.62 南坡东西向檩条第 ${M} 根：planZ=${B.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}const A=Je,T=Ae+r(66.5),C=r(922),R=r(1312),y=B=>A-(A-T)*(B-C)/(R-C);let S=0;for(let B=r(922)+c/2;B<r(1312);B+=c){const Y=y(B);S+=1;const st=en([r(162),Y+l/2-d,w(B)],[r(522),Y+l/2-d,w(B)],l,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线②~④北坡（第${S}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线②山墙x1.62~轴线④斜梁x5.22 北坡东西向檩条第 ${S} 根：planZ=${B.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}let D=0;for(let B=r(922)+c/2;B<r(1312);B+=c){const Y=y(B);D+=1;const st=en([r(522),Y+l/2-d,w(B)],[r(712),Y+l/2-d,w(B)],l,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线④~③北坡（第${D}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线④斜梁x5.22~轴线③隔墙x7.12 北坡东西向檩条第 ${D} 根：planZ=${B.toFixed(2)}，西端落斜梁顶，东端落隔墙顶，截面 80×80mm，间距 550mm。`))}let z=0;for(let B=r(922)+c/2;B<r(1442);B+=c){const Y=Je-(Je-Ae)*(B-r(922))/r(520);z+=1;const st=en([r(723),Y+l/2-d,w(B)],[r(971),Y+l/2-d,w(B)],l,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线③~⑥北坡（第${z}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线③~⑥隔墙净跨x7.22~x9.72北坡檩条第 ${z} 根：planZ=${B.toFixed(2)}，两端与墙面各留 10mm 净缝，截面 80×80mm，间距 550mm，不穿墙。`))}let L=0;for(let B=r(922)+c/2;B<r(1442);B+=c){const Y=Je-(Je-Ae)*(B-r(922))/r(520);L+=1;const st=en([r(1323),Y+l/2-d,w(B)],[r(1781),Y+l/2-d,w(B)],l,n.wood);t.add(e(st,`阁楼 · 檩条 · 轴线⑦~东山墙北坡（第${L}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`轴线⑦~东山墙北坡东西向檩条第 ${L} 根：净跨 x13.23~17.81，与两端墙面各留 10mm 净缝，截面 80×80mm，间距 550mm。`))}const F=[{z:r(1090),name:"阁楼 · 设备箱 · 设备箱①（z10.90）"},{z:r(660),name:"阁楼 · 设备箱 · 设备箱②（z6.60）"}];for(const B of F){const Y=new Tt;Y.name=B.name,Y.add(k(r(60),r(60),r(60),n.metal,r(432),_e+r(30),w(B.z))),Y.add(k(r(66),r(4),r(66),n.dark,r(432),_e+r(62),w(B.z))),t.add(e(Y,B.name,"金属设备箱",`阁楼设备箱：中心 x4.32 / z${B.z===r(1090)?"10.90":"6.60"}，含 600×600 金属箱体与顶板。`))}const X=r(60),W=r(8),V=r(1323),j=r(1781);let rt=0;for(let B=Pe+X/2;B<jn;B+=X){const Y=Kn(B)+W/2-d;rt+=1;const st=en([V,Y,w(B)],[j,Y,w(B)],W,n.wood);t.add(e(st,`阁楼 · 檩条 · 南坡东段（第${rt}根，z${B.toFixed(2)}）`,"檩条 80×80 方木",`南坡东段东西向檩条第 ${rt} 根：净跨轴线⑦墙东侧 x13.23 至东山墙西侧 x17.81，距墙面各留 10mm，底面紧贴斜梁顶，中心 z=${B.toFixed(2)}m，截面 80×80mm，南北间距 550mm。`))}const ut=r(38),J=r(8),ft=r(1.7),lt=V,St=j,ot=Math.floor((St-lt)/ut),K=r(1);let Q=0;for(let B=1;B<=ot;B+=1){const Y=lt+B*ut,st=St-J/2-K,O=B===ot?Math.min(Y,st):Y,it=Pe,et=Kn(it)+W+ft/2,dt=jn,Dt=Kn(dt)+W+ft/2;Q+=1;const Ft=en([O,et,w(it)],[O,Dt,w(dt)],J,n.wood,ft);t.add(e(Ft,`阁楼 · 顺水条 · 南坡东段（第${Q}根，x=${O.toFixed(2)}）`,"顺水条 80×17mm",`南坡东段南北向顺水条第 ${Q} 根：x=${O.toFixed(2)}m，z=4.02~9.22，截面 80×17mm，间距 380mm，钉于檩条顶面。`))}const xt=r(37),nt=r(3),at=r(2),Rt=lt,Xt=St-r(6);let N=0;for(let B=Pe+xt/2;B<jn;B+=xt){const Y=Kn(B)+W+ft+at/2;N+=1;const st=en([Rt,Y,w(B)],[Xt,Y,w(B)],nt,n.wood,at);st.userData.hideWhenRoofVisible=!0,t.add(e(st,`阁楼 · 挂瓦条 · 南坡东段（第${N}根，z=${B.toFixed(2)}）`,"挂瓦条 30×20mm",`南坡东段东西向挂瓦条第 ${N} 根：z=${B.toFixed(2)}m，x13.22~17.76，截面 30×20mm，东端内收避免穿出封檐，南北间距 370mm，钉于顺水条顶面。`))}return t}function tv(n){const t=xx(n),e=Kx(t),i=Yx(t),o=Qx(t);return{floor1:e,floor2:i,attic:o,lighting:{material:t.light,lamps:[...e.userData.lamps||[],...i.userData.lamps||[]]}}}const ev=[{id:"E1",dir:"x",at:r(12),from:r(162),to:r(800),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)},{code:"C1227",from:r(597),to:r(717),sill:r(45),head:r(315),room:"堂屋"}]},{id:"E2",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"C1527",from:r(572),to:r(722),sill:r(45),head:r(315)},{code:"FDM1833",from:r(827),to:r(1007),sill:0,head:r(330),kind:"insulated"},{code:"C1527",from:r(1107),to:r(1257),sill:r(45),head:r(315)}]},{id:"E3",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3027",from:r(1402),to:r(1702),sill:r(45),head:r(315)}]},{id:"E4",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0921",from:r(447),to:r(537),sill:r(105),head:r(315)},{code:"C2127",from:r(652),to:r(862),sill:r(45),head:r(315)}]},{id:"E5a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"E5b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"E6",dir:"z",at:r(1792),from:r(292),to:r(1444),t:r(24),openings:[{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]},{id:"E7a",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0921",from:r(572),to:r(662),sill:r(105),head:r(315)},{code:"C1518",from:r(772),to:r(922),sill:r(265),head:r(373),kind:"opening",room:"楼梯间"}]},{id:"E7b",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"E8",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)}]},{id:"E9",dir:"z",at:r(800),from:r(0),to:r(280),t:r(24),openings:[],exteriorSide:"positiveX"},{id:"E9b",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"E10a",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1515",from:r(994),to:r(1144),sill:r(90),head:r(240)}]},{id:"E10b",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"M0922",from:r(954),to:r(1044),sill:0,head:r(220),kind:"securitydoor"},{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]}],nv=[{id:"I1",dir:"z",at:r(372),from:r(402),to:r(922),t:r(24),openings:[{code:"M0822",from:r(424),to:r(504),sill:0,head:r(220)},{code:"M0922",from:r(614),to:r(704),sill:0,head:r(220)}]},{id:"I2",dir:"x",at:r(402),from:r(12),to:r(372),t:r(12),openings:[]},{id:"I3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I4",dir:"x",at:r(922),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I5",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(12),openings:[{code:"洞口",from:r(790),to:r(910),sill:0,head:r(220),kind:"opening"}]},{id:"I7a",dir:"x",at:r(922),from:r(522),to:r(982),t:r(12),openings:[{code:"洞口",from:r(534),to:r(654),sill:0,head:r(220)}]},{id:"I7b",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(12),openings:[{code:"C1821",from:r(1057),to:r(1237),sill:r(105),head:r(315)}]},{id:"I7c",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(12),openings:[{code:"M1822",from:r(1372),to:r(1552),sill:0,head:r(220),kind:"glassdoor"}]},{id:"I8a",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[{code:"洞口",from:r(928),to:r(1046),sill:0,head:r(220),kind:"opening"}]},{id:"I8c",dir:"x",at:r(1242),from:r(522),to:r(712),t:r(12),openings:[{code:"M0822",from:r(615),to:r(695),sill:0,head:r(220)}]}],iv=[{id:"F2-S",dir:"x",at:r(12),from:r(162),to:r(792),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)},{code:"C1218",from:r(597),to:r(717),sill:r(30),head:r(270)}]},{id:"F2-W1",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0918",from:r(447),to:r(537),sill:r(90),head:r(270)},{code:"C2124",from:r(652),to:r(862),sill:r(30),head:r(270)}]},{id:"F2-W2a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"F2-W2b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"F2-N1",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)}]},{id:"F2-N2",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0918",from:r(572),to:r(662),sill:r(90),head:r(270)},{code:"C1518",from:r(772),to:r(922),sill:-r(110),head:r(130),room:"楼梯间"}]},{id:"F2-N3",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"F2-E",dir:"z",at:r(1792),from:r(292),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-SE",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3024",from:r(1402),to:r(1702),sill:r(30),head:r(270)}]},{id:"F2-SW",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"F2-T",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"M3027",from:r(902),to:r(1202),sill:0,head:r(270),kind:"slider"}]},{id:"F2-TW",dir:"z",at:r(792),from:r(0),to:r(442),t:r(24),openings:[],exteriorSide:"positiveX"},{id:"F2-CW",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[]},{id:"F2-CE",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-C",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(24),openings:[{code:"C1818",from:r(1057),to:r(1237),sill:r(90),head:r(270)}]},{id:"F2-BS",dir:"x",at:r(922),from:r(522),to:r(712),t:r(24),openings:[]},{id:"F2-LN",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(24),openings:[{code:"M0922",from:r(1312),to:r(1402),sill:0,head:r(220)}]}],ov=[{id:"J4",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(24),openings:[{code:"洞口",from:r(247),to:r(367),sill:0,head:r(220),kind:"opening"},{code:"M0922",from:r(430),to:r(556),sill:0,head:r(220),kind:"opening"},{code:"洞口",from:r(960),to:r(1040),sill:0,head:r(220),kind:"opening"}]},{id:"J1",dir:"x",at:r(402),from:r(12),to:r(384),t:r(24),openings:[]},{id:"J1b",dir:"z",at:r(264),from:r(414),to:r(580),t:r(12),openings:[{code:"M0822",from:r(496),to:r(576),sill:0,head:r(220)}]},{id:"J2b",dir:"z",at:r(372),from:r(414),to:r(454),t:r(24),openings:[]},{id:"J2c",dir:"x",at:r(442),from:r(384),to:r(510),t:r(24),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220),kind:"door"}]},{id:"J3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(24),openings:[{code:"M0922",from:r(412),to:r(502),sill:0,head:r(220)}]},{id:"J5",dir:"x",at:r(922),from:r(12),to:r(522),t:r(24),openings:[{code:"洞口",from:r(380),to:r(500),sill:0,head:r(220),kind:"opening"}]},{id:"J6",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[]},{id:"J8",dir:"x",at:r(922),from:r(712),to:r(982),t:r(12),openings:[{code:"洞口",from:r(716),to:r(978),sill:0,head:r(220),kind:"opening"}]}],sv={E1:"门厅",E2:"堂屋",E3:"客厅",E4:"西南卫生间",E5a:"卧室",E5b:"卧室",E6:"厨房",E7a:"北卫生间",E7b:"厨房",E8:"卧室",E9:"门厅",E9b:"门廊",E10a:"天井",E10b:"厨房",I1:"卫生间",I2:"卫生间",I3:"卧室",I4:"西北卧室",I5:"堂屋",I7a:"堂屋",I7b:"堂屋",I7c:"堂屋",I8a:"楼梯间",I8c:"北卫生间","F2-S":"西南卧室","F2-W1":"西卫生间","F2-W2a":"卧室","F2-W2b":"卧室","F2-N1":"西北卧室","F2-N2":"北卫生间","F2-N3":"洗衣区","F2-E":"洗衣区","F2-SE":"客厅","F2-SW":"客厅","F2-T":"家庭厅","F2-TW":"衣帽间","F2-CW":"天井","F2-CE":"洗衣区","F2-C":"家庭厅","F2-BS":"北卫生间","F2-LN":"客厅",J4:"家庭厅",J1:"西卫生间",J1b:"西卫生间",J2b:"西卫生间",J2c:"盥洗区",J3:"衣帽间",J5:"衣帽间",J6:"北卫生间",J8:"家庭厅"};function Bt(n,t,e,i,o=0,s=0,a=0){const c=new Z(Gh(n,t,e),i);return c.position.set(o,s,a),c.castShadow=!0,c.receiveShadow=!0,c}function In(n,t,e,i,o=e){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),l=Bt(e,c.length(),o,i);return l.position.copy(s.add(a).multiplyScalar(.5)),l.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),l}function fc(n,t,e,i,o=16){const s=new U(...n),a=new U(...t),c=a.clone().sub(s),l=new Z(new le(e,e,c.length(),o),i);return l.position.copy(s.clone().add(a).multiplyScalar(.5)),l.quaternion.setFromUnitVectors(new U(0,1,0),c.clone().normalize()),l.castShadow=!0,l.receiveShadow=!0,l}function rv(n){const t=new Tt,e=n.kind==="mountain",i=e?.365:.352,o=e?.052:.022,s=i-o-.004,a=e?.283:.307,c=-.525,l=.525,d=[-.055,.355,0],h=[-.205,.735,0],u=[.265,.685,0],p=[.235,.485,0],m=new Ee({color:n.frameColor,metalness:.24,roughness:.29,clearcoat:.78,clearcoatRoughness:.18}),_=new Ee({color:n.accentColor,metalness:.18,roughness:.34,clearcoat:.45}),x=new wt({color:1513756,roughness:.62}),g=new wt({color:1053204,roughness:.93}),f=new wt({color:e?13158854:1382685,roughness:.32,metalness:.72}),v=new wt({color:11449784,roughness:.31,metalness:.86}),b=new wt({color:3818055,roughness:.4,metalness:.78}),M=new Ee({color:1513755,roughness:.58,clearcoat:.12}),A=new wt({color:1579548,roughness:.9}),T=new wt({color:8752014,roughness:.34,metalness:.88}),C=new wt({color:2435372,roughness:.78}),R=V=>(V.castShadow=!0,V.receiveShadow=!0,t.add(V),V),y=(V,j,rt,ut,J=12)=>R(fc(V,j,rt,ut,J)),S=(V,j,rt,ut=24)=>{const J=new Qn(V.map(ft=>new U(...ft)));return R(new Z(new Wn(J,ut,j,8,!1),rt))},D=(V,j,rt,ut,J,ft)=>{const lt=new Z(new le(ut,ut,J,24),ft);return lt.rotation.x=Math.PI/2,lt.position.set(V,j,rt),R(lt)},z=(V,j)=>{const rt=new Tt;rt.position.set(V,i,0),t.add(rt);const ut=new Z(new xe(s,o,e?18:14,88),g);if(ut.castShadow=!0,ut.receiveShadow=!0,rt.add(ut),e){for(let St=0;St<32;St+=1){const ot=St/32*Math.PI*2,K=new Z(new De(.034,.014,.068),g);K.position.set(Math.cos(ot)*(s+o),Math.sin(ot)*(s+o),0),K.rotation.z=ot-Math.PI/2,K.castShadow=!0,rt.add(K)}for(const St of[-1,1])for(let ot=0;ot<18;ot+=1){const K=ot/18*Math.PI*2,Q=new Z(new De(.027,.012,.018),g);Q.position.set(Math.cos(K)*(s+o*.65),Math.sin(K)*(s+o*.65),St*.037),Q.rotation.z=K-Math.PI/2,rt.add(Q)}}for(const St of[-1,1]){const ot=new Z(new xe(a,.0055,9,88),f);ot.position.z=St*(e?.047:.026),rt.add(ot);const K=new Z(new xe(a+.009,.002,6,88),b);K.position.z=St*(e?.047:.026),rt.add(K);const Q=e?18:16;for(let xt=0;xt<Q;xt+=1){const nt=xt/Q*Math.PI*2,at=nt+(xt%2===0?.2:-.2),Rt=[Math.cos(at)*.018,Math.sin(at)*.018,St*.018],Xt=[Math.cos(nt)*(a-.006),Math.sin(nt)*(a-.006),St*(e?.047:.026)],N=fc(Rt,Xt,.00135,v,6);N.castShadow=!1,rt.add(N)}}const J=new Z(new le(.018,.018,e?.145:.13,24),b);if(J.rotation.x=Math.PI/2,rt.add(J),e)for(const St of[-1,1]){const ot=new Z(new xe(.116,.0038,8,56),v);ot.position.z=St*.068,rt.add(ot);for(let K=0;K<10;K+=1){const Q=K*Math.PI*2/10,xt=new Z(new oe(.0035,8,6),b);xt.position.set(Math.cos(Q)*.093,Math.sin(Q)*.093,St*.069),rt.add(xt)}}const ft=j?2.15:.75,lt=fc([Math.cos(ft)*(a-.01),Math.sin(ft)*(a-.01),.03],[Math.cos(ft)*(a+.018),Math.sin(ft)*(a+.018),.03],.0025,b,8);rt.add(lt)};z(c,!0),z(l,!1);const L=e?.018:.014;y(d,h,L,m,16),y(h,u,L*.9,m,16),y(p,d,L*1.12,m,16),y(p,u,e?.024:.021,_,16);for(const V of[-1,1])y([d[0],d[1],V*.034],[c,i,V*.028],L*.72,m,12),y([h[0],h[1],V*.034],[c,i,V*.028],L*.62,m,12);if(e){for(const V of[-1,1])y([p[0],p[1],V*.042],[l,i+.035,V*.052],.022,_,14),y([p[0]+.012,p[1]+.055,V*.042],[l-.02,i+.17,V*.052],.01,v,12),y([d[0],d[1],V*.04],[c,i,V*.03],.012,_,12);y([l-.065,i+.18,-.055],[l-.065,i+.18,.055],.026,m,12);for(const V of[-1,1]){const j=new Z(new le(.021,.022,.055,16),x);j.position.set(l-.01,i+.115,V*.052),R(j)}}else for(const V of[-1,1])y([p[0],p[1],V*.034],[l,i,V*.03],.012,_,14);D(h[0],h[1],0,.022,.05,x),y(h,[-.23,.805,0],.012,e?v:_,12);const F=new Z(new oe(1,24,16),M);if(F.scale.set(e?.17:.155,.026,e?.075:.056),F.position.set(-.24,.825,0),R(F),e){y([.285,.7,-.285],[.285,.7,.285],.012,x,16);for(const V of[-1,1]){const j=new Z(new le(.019,.019,.11,16),A);j.rotation.x=Math.PI/2,j.position.set(.285,.7,V*.235),R(j),y([.285,.7,V*.18],[.305,.645,V*.18],.006,v,8),y([.285,.7,V*.13],[.34,.67,V*.13],.006,C,8)}}else y(u,[.39,.705,0],.013,x,12),S([[.39,.705,-.205],[.435,.69,-.225],[.45,.625,-.23],[.43,.555,-.22],[.36,.52,-.205],[.31,.55,-.195]],.011,x,28),S([[.39,.705,.205],[.435,.69,.225],[.45,.625,.23],[.43,.555,.22],[.36,.52,.205],[.31,.55,.195]],.011,x,28),y([.39,.705,-.205],[.39,.705,.205],.01,x,12);D(d[0],d[1],0,.022,.15,b);const X=new Z(new xe(e?.088:.092,.0045,8,48),T);X.position.set(d[0],d[1],.067),R(X);const W=new Z(new xe(.046,.0035,8,40),T);W.position.set(c,i,.073),R(W),y([d[0],d[1]+.09,.074],[c,i+.046,.074],.003,T,8),y([c,i-.046,.074],[d[0],d[1]-.09,.074],.003,T,8);for(const V of[-1,1]){const j=V>0?0:Math.PI,rt=d[0]+Math.cos(j)*.14,ut=d[1]+Math.sin(j)*.14;y([d[0],d[1],V*.08],[rt,ut,V*.105],.009,v,10);const J=new Z(new De(.078,.014,.034),x);J.position.set(rt,ut,V*.12),R(J)}if(S([[c-.025,i-.02,.085],[c-.05,i-.1,.09],[c+.01,i-.125,.09]],.008,x,16),e)for(const V of[c+.03,l-.02]){const j=new Z(new De(.055,.07,.035),x);j.position.set(V,i+.11,.075),R(j)}else for(const V of[c+.015,l-.015])y([V-.045,i+.305,-.045],[V,i+.335,0],.0055,x,8),y([V+.045,i+.305,.045],[V,i+.335,0],.0055,x,8);return S([[.42,.69,.02],[.22,.58,.025],[.05,.46,.024],[-.08,.38,.025]],.0025,C,18),S([[.42,.69,-.02],[.2,.58,-.025],[0,.48,-.025],[-.18,.52,-.025]],.0025,C,18),e?(y([-.13,.405,.023],[.1,.48,.023],.0045,_,12),y([-.17,.68,.023],[.17,.655,.023],.0045,_,12)):(y([p[0],p[1],0],[u[0],u[1],0],.024,x,16),y([-.19,.72,.024],[-.08,.55,.024],.004,x,10)),y([-.1,.34,.08],[-.19,.012,.15],.006,x,10),y([-.19,.012,.15],[-.14,.012,.15],.007,x,8),t}function av(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=128,i=5;let o=20261117;const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let c=0;c<4;c+=1)for(let l=0;l<4;l+=1){const d=52+s()*10+(c+l)%2*3;t.fillStyle=`hsl(${200+s()*12}, ${4+s()*3}%, ${d}%)`,t.fillRect(c*e,l*e,e,e);for(let h=0;h<42;h+=1)t.fillStyle=s()>.5?"rgba(255,255,255,0.05)":"rgba(20,26,30,0.06)",t.fillRect(c*e+s()*e,l*e+s()*e,1+s()*2,1+s()*2)}t.strokeStyle="rgba(38,44,48,0.85)",t.lineWidth=i;for(let c=0;c<=4;c+=1)t.beginPath(),t.moveTo(c*e,0),t.lineTo(c*e,512),t.stroke(),t.beginPath(),t.moveTo(0,c*e),t.lineTo(512,c*e),t.stroke();const a=new On(n);return a.colorSpace=Le,a.wrapS=a.wrapT=vn,a.anisotropy=8,a}function cv(){const n=Un("grey_plaster_02",{repeat:[4,2],color:13223096,useColorMap:!1,normalScale:.38,roughness:.94});n.transparent=!1,n.opacity=1,n.alphaTest=0,n.blending=ci,n.depthTest=!0,n.depthWrite=!0,n.colorWrite=!0,n.side=ui,n.needsUpdate=!0,je(n,{grunge:1,repeat:[3,2]});const t=Un("grey_plaster_02",{repeat:[2,2],color:15921641,useColorMap:!1,normalScale:.3,roughness:.82});je(t,{grunge:1,repeat:[2,2]});const e=Un("fine_grained_wood",{color:14990733,normalScale:.42,roughness:.62}),i=Un("grey_plaster_02",{repeat:[3,2],color:12107452,useColorMap:!1,normalScale:.34,roughness:.96});i.transparent=!1,i.opacity=1,i.alphaTest=0,i.blending=ci,i.depthTest=!0,i.depthWrite=!0,i.colorWrite=!0,i.side=ui,i.needsUpdate=!0,je(i,{grunge:1,repeat:[3,2]});const o=new wt({color:8887204,roughness:.88});je(o,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const s=new Ee({color:1845552,roughness:.34,metalness:.42,clearcoat:.25});je(s,{normalScale:.12,rough:!0,repeat:[2,2]});const a=Un("concrete_floor_02",{repeat:[4,1],color:3950670,useColorMap:!1,normalScale:.5,roughness:.88});je(a,{grunge:1,repeat:[4,1]});const c=Un("concrete_floor_02",{repeat:[4,1],color:10133666,useColorMap:!1,normalScale:.45,roughness:.92});je(c,{grunge:1,repeat:[4,1]});const l=(()=>{const v=av();v.repeat.set(27.3,6);const b=new wt({map:v,roughness:.93,metalness:.02});return je(b,{normalScale:.3,rough:!0,repeat:[27.3,6]}),b})(),d=new wt({color:3752522,roughness:.95});je(d,{grunge:1,normalScale:.3,rough:!0,repeat:[3,3]});const h=Un("grey_roof_01",{repeat:[2.7,1.65],color:9215398,normalScale:.72,roughness:.94,metalness:.008});Object.assign(h,{transparent:!1,opacity:1,alphaTest:0,depthTest:!0,depthWrite:!0,colorWrite:!0,blending:ci,side:Ke}),h.needsUpdate=!0;const u=new wt({color:3425099,roughness:.88,metalness:.035});je(u,{grunge:1,normalScale:.3,rough:!0,repeat:[3,2]});const p=new wt({color:3160897,roughness:.97,metalness:.008});je(p,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const m=new wt({color:1515814,roughness:.94});je(m,{normalScale:.25,rough:!0,repeat:[3,3]});const _=new wt({color:14210249,roughness:1,side:Ke});je(_,{normalScale:.2,rough:!0,repeat:[2,2]});const x=new Ee({color:8889523,roughness:.03,metalness:.05,transparent:!0,opacity:.62,transmission:.48,thickness:.035,ior:1.5,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),g=new Ee({color:11652053,roughness:.025,transparent:!0,opacity:.28,transmission:.68,thickness:.025,ior:1.5,envMapIntensity:2.2,clearcoat:1,side:Ke,depthWrite:!1}),f=new wt({color:12163688,roughness:.26,metalness:.78});return je(f,{rough:!0,repeat:[2,2]}),{wall:n,trim:t,wood:e,interiorWall:i,siding:o,dark:s,plinth:a,gutterConcrete:c,yardPaver:l,accentStrip:d,roof:h,roofEdge:u,roofFlat:p,interior:m,curtain:_,glass:x,railingGlass:g,brass:f}}function Wd(n,t,e){const i=new yn(n,t,20,1),o=i.attributes.position;for(let s=0;s<o.count;s+=1)o.setZ(s,Math.sin(o.getX(s)/n*Math.PI*12)*.025);return i.computeVertexNormals(),new Z(i,e)}function Ji(n,t){const e=(c,l)=>l==="rotationY"?c.rotation.y:l==="rotationX"?c.rotation.x:c.position.x,i=(c,l,d)=>{l==="rotationY"?c.rotation.y=d:l==="rotationX"?c.rotation.x=d:c.position.x=d},o=t.map(({node:c,axis:l="rotationY",openValue:d})=>({node:c,axis:l,closedValue:e(c,l),openValue:d,target:0,value:0})),s=(c,l)=>{const d=o[c];d&&(d.target=l?1:0)},a={states:o,togglePart(c){const l=o[c];l&&s(c,l.target<.5)},toggle(){const c=o.some(l=>l.target<.5);o.forEach((l,d)=>s(d,c))},setOpen(c){o.forEach((l,d)=>s(d,c))},getState(){return o.map(c=>c.target>=.5)},restoreState(c){Array.isArray(c)&&o.forEach((l,d)=>{typeof c[d]=="boolean"&&(l.target=c[d]?1:0,l.value=l.target,i(l.node,l.axis,l.closedValue+(l.openValue-l.closedValue)*l.value))})},update(c){let l=!1;const d=1-Math.exp(-Math.max(0,c)*10);for(const h of o)h.value+=(h.target-h.value)*d,Math.abs(h.target-h.value)<.002&&(h.value=h.target),i(h.node,h.axis,h.closedValue+(h.openValue-h.closedValue)*h.value),h.value!==h.target&&(l=!0);return l}};return o.forEach((c,l)=>{c.node.userData.openLeafMotion={toggle:()=>a.togglePart(l),setOpen:d=>s(l,d)}}),n.userData.openingMotion=a,a}function _l(n,{width:t,height:e,code:i="",curtains:o=!1,columns:s=2,rows:a=1,transom:c=!0,bottomTransom:l=!1,largeCenter:d=!1,noGlass:h=!1}){const u=new Tt,p=.065,m=.115,_=n.dark,x=[],g=d?[-t/2+p,-t/2+t*.24,-t/2+t*.76,t/2-p]:Array.from({length:s+1},(M,A)=>-t/2+p+(t-p*2)*A/s),f=[-e/2+p,e/2-p];if(d)f.splice(1,0,-e/2+e*.23,-e/2+e*.77);else{for(let M=1;M<a;M+=1)f.splice(f.length-1,0,-e/2+(e-p*2)*M/a);if(c){const M=e/2-Math.min(.6,e*.28);M>f[0]+.12&&M<f[f.length-1]-.12&&f.push(M)}if(l){const M=-e/2+Math.min(.55,e*.22);M>f[0]+.12&&M<f[f.length-1]-.12&&f.push(M)}f.sort((M,A)=>M-A)}u.add(Bt(t,p,m,_,0,e/2-p/2,.06)),u.add(Bt(t,p,m,_,0,-e/2+p/2,.06)),u.add(Bt(p,e,m,_,-t/2+p/2,0,.06)),u.add(Bt(p,e,m,_,t/2-p/2,0,.06));for(let M=1;M<g.length-1;M+=1)u.add(Bt(.042,e-p*2,m,_,g[M],0,.065));for(let M=1;M<f.length-1;M+=1)u.add(Bt(t-p*2,.042,m,_,0,f[M],.065));let v=0,b=1/0;for(let M=0;M<f.length-1;M+=1){const A=(f[M]+f[M+1])/2;Math.abs(A)<b&&(b=Math.abs(A),v=M)}for(let M=0;M<f.length-1;M+=1)for(let A=0;A<g.length-1;A+=1){const T=g[A],C=g[A+1],R=f[M],y=f[M+1],S=C-T,D=y-R,z=(T+C)/2,L=(R+y)/2;if(!h&&M===v&&(d?A!==1:!0)){const X=["C2127","C3027","C2124","C3024","C1818","C1821"].includes(i),W=A===0?T:C,V=A===0?1:-1,j=new Tt,rt=new Tt;if(X){const lt=A===0?1:-1,St=z;j.position.set(0,L,d?-.018:A===0?.073:.037),rt.position.x=St,j.add(rt),x.push({node:rt,axis:"positionX",openValue:St+lt*S})}else j.position.set(W,L,.055),rt.position.x=V*S/2,j.add(rt),x.push({node:j,axis:"rotationY",openValue:V*1.02});const ut=new Z(new yn(Math.max(.04,S-.065),Math.max(.04,D-.065)),n.glass);ut.position.z=.022,ut.castShadow=!1,rt.add(ut);const J=.032;rt.add(Bt(S-.018,J,.07,_,0,D/2-J/2,.035)),rt.add(Bt(S-.018,J,.07,_,0,-D/2+J/2,.035)),rt.add(Bt(J,D-.018,.07,_,-S/2+J/2,0,.035)),rt.add(Bt(J,D-.018,.07,_,S/2-J/2,0,.035));const ft=new Z(new le(.008,.008,.045,12),n.brass);ft.rotation.x=Math.PI/2,ft.position.set(-V*(S/2-.045),0,.075),rt.add(ft),u.add(j)}else if(!h){const X=new Z(new yn(Math.max(.04,S-.055),Math.max(.04,D-.055)),n.glass);X.position.set(z,L,.025),X.castShadow=!1,u.add(X)}}if(u.add(Bt(t+.16,.065,.24,_,0,-e/2-.055,.07)),o){const M=t*.22,A=Wd(M,e-.15,n.curtain);A.position.set(-t/2+M/2+.06,0,-.035),u.add(A);const T=Wd(M,e-.15,n.curtain);T.position.set(t/2-M/2-.06,0,-.035),u.add(T)}return x.length&&Ji(u,x),u}function Kh(n,t,e){const i=new Tt;i.add(Bt(t,e,.045,n.dark,0,0,0));const o=Math.max(5,Math.round(e/.13)),s=[];for(let a=0;a<o;a+=1){const c=-e/2+(a+.5)*e/o,l=new Tt;l.position.set(0,c,.055),l.add(Bt(t-.1,.035,.075,n.roofEdge,0,0,0)),i.add(l),s.push({node:l,axis:"rotationX",openValue:-.48})}return Ji(i,s),i}function ea(n,{hingeX:t,centerOffset:e,width:i,height:o,depth:s=.075,openAngle:a=1.12,material:c,materials:l,glass:d=!1,panelStyle:h="plain"}){const u=new Tt;u.position.set(t,0,.045);const p=new Tt;p.position.x=e,u.add(p);const m=i,_=o;if(h!=="raised"&&p.add(Bt(m,_,s,c,0,0,0)),h==="raised"){const f=new wt({color:15656406,roughness:.34}),v=new wt({color:14075828,roughness:.42}),b=new wt({color:12163682,roughness:.26,metalness:.78});p.add(Bt(m,_,s,f,0,0,0));for(const[M,A,T]of[[_*.22,m*.68,_*.34],[-_*.27,m*.68,_*.42]]){p.add(Bt(A,T,.018,v,0,M,s/2+.012)),p.add(Bt(A-.055,T-.055,.012,f,0,M,s/2+.024));for(const C of[-1,1])p.add(Bt(A-.06,.009,.008,b,0,M+C*(T/2-.025),s/2+.033))}p.add(Bt(m-.08,.018,.012,b,0,-_*.49+.04,s/2+.025))}if(d){const f=new Z(new yn(Math.max(.05,m-.16),_*.56),l.glass);f.position.set(0,_*.13,s/2+.014),f.castShadow=!1,p.add(f),p.add(Bt(m-.12,.035,.025,l.wood,0,_*.13,s/2+.03))}const x=e>0?1:-1,g=new Z(new le(.009,.009,.18,12),l.brass);return g.rotation.x=Math.PI/2,g.position.set(x*(m/2-.065),-.025,s/2+.035),p.add(g),n.add(u),{node:u,axis:"rotationY",openValue:Math.sign(a)*Math.abs(a)}}function lv(n,t,e){const i=new Tt,o=.065;i.add(Bt(t+.12,o,.15,n.dark,0,e/2-o/2,-.02)),i.add(Bt(o,e,.15,n.dark,-t/2+o/2,0,-.02)),i.add(Bt(o,e,.15,n.dark,t/2-o/2,0,-.02));const s=(t-o*2-.025)/2,a=e-.12,c=[ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:a,material:new wt({color:15656406,roughness:.34}),materials:n,glass:!0,panelStyle:"raised",openAngle:-1.12}),ea(i,{hingeX:t/2-o,centerOffset:-s/2,width:s,height:a,material:new wt({color:15656406,roughness:.34}),materials:n,glass:!0,panelStyle:"raised",openAngle:1.12})];return Ji(i,c),i}function Yh(n,t,e){const i=new Tt,o=.055,s=t-o*2-.018;i.add(Bt(t+.04,o,.115,n.dark,0,e/2-o/2,-.015)),i.add(Bt(o,e,.115,n.dark,-t/2+o/2,0,-.015)),i.add(Bt(o,e,.115,n.dark,t/2-o/2,0,-.015));const a=ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:e-.06,material:new wt({color:15656406,roughness:.34}),materials:n,panelStyle:"raised",openAngle:-1.1});return Ji(i,[a]),i}function dv(n,t,e){const i=new Tt,o=.06,s=t/2;i.add(Bt(t,o,.1,n.dark,0,e/2-o/2,.04)),i.add(Bt(t,o,.1,n.dark,0,-e/2+o/2,.04)),i.add(Bt(o,e,.1,n.dark,-t/2+o/2,0,.04)),i.add(Bt(o,e,.1,n.dark,t/2-o/2,0,.04));const a=[];for(const c of[-1,1]){const l=new Tt,d=c*s/2;l.position.set(d,0,.045);const h=new Z(new yn(s-o*2,e-o*2),n.glass);h.position.z=.025,h.castShadow=!1,l.add(h),l.add(Bt(s,o,.07,n.dark,0,e/2-o/2,.04)),l.add(Bt(s,o,.07,n.dark,0,-e/2+o/2,.04)),l.add(Bt(o,e,.07,n.dark,-s/2+o/2,0,.04)),l.add(Bt(o,e,.07,n.dark,s/2-o/2,0,.04)),i.add(l),a.push({node:l,axis:"positionX",openValue:-c*s/2})}return Ji(i,a),i}function Qh(n,t,e){const i=new Tt,o=.06,s=t-o*2-.02;i.add(Bt(t+.04,o,.12,n.dark,0,e/2-o/2,.03)),i.add(Bt(t+.04,o,.12,n.dark,0,-e/2+o/2,.03)),i.add(Bt(o,e,.12,n.dark,-t/2+o/2,0,.03)),i.add(Bt(o,e,.12,n.dark,t/2-o/2,0,.03));const a=ea(i,{hingeX:-t/2+o,centerOffset:s/2,width:s,height:e-o*2,depth:.06,material:n.dark,materials:n,glass:!0,openAngle:-1.1});return Ji(i,[a]),i}function tu(n,t,e){const i=new Tt,o=.06,s=t-o*2-.012,a=e-o-.02;i.add(Bt(t,o,.16,n.dark,0,e/2-o/2,-.06)),i.add(Bt(o,e,.16,n.dark,-t/2+o/2,0,-.06)),i.add(Bt(o,e,.16,n.dark,t/2-o/2,0,-.06)),i.add(Bt(t,.02,.16,n.metal,0,-e/2+.01,-.06));const c=new Tt,l=-t/2+o;c.position.set(l,-o/2+.005,-.025);const d=new Tt;d.position.x=s/2,c.add(d),d.add(Bt(s,a,.07,n.dark,0,0,0));for(const u of[-.22,.22])d.add(Bt(s-.18,.025,.075,n.metal,0,u*e,0));const h=new Z(new le(.009,.009,.18,12),n.metal);return h.rotation.x=Math.PI/2,h.position.set(s/2-.1,-.05,.055),d.add(h),i.add(c),Ji(i,[{node:c,axis:"rotationY",openValue:-1.12}]),i}function hv(n,t,e){const i=new Tt,o=.075;i.add(Bt(t,o,.17,n.dark,0,e/2-o/2,-.06)),i.add(Bt(o,e,.17,n.dark,-t/2+o/2,0,-.06)),i.add(Bt(o,e,.17,n.dark,t/2-o/2,0,-.06)),i.add(Bt(t-o*2,.025,.2,n.metal,0,-e/2+.0125,-.05));const s=(t-o*2-.012)/2,a=e-o-.02,c=[];for(const l of[-1,1]){const d=l<0?-t/2+o:t/2-o,h=l<0?s/2:-s/2,u=new Tt;u.position.set(d,-o/2+.005,-.035);const p=new Tt;p.position.x=h,u.add(p),p.add(Bt(s,a,.09,n.dark,0,0,0));for(const _ of[-.22,.22])p.add(Bt(s-.14,.03,.095,n.metal,0,_*a/2,.012));p.add(Bt(s-.06,.18,.095,n.metal,0,-a/2+.1,.012));const m=new Z(new le(.009,.009,.22,12),n.metal);m.rotation.x=Math.PI/2,m.position.set(-l*(s/2-.085),-.05,.06),p.add(m),i.add(u),c.push({node:u,axis:"rotationY",openValue:l<0?-1.1:1.1})}return Ji(i,c),i}const uv={entry:{type:"入户门",material:"钢制门樘 / 木饰门扇 / 玻璃"},insulated:{type:"保温防盗门",material:"钢制门樘 / 保温门扇"},securitydoor:{type:"防盗门",material:"钢制门樘 / 保温门扇"},door:{type:"门",material:"木饰面门扇"},glassdoor:{type:"玻璃门",material:"金属框 / 落地玻璃"},slider:{type:"推拉门",material:"金属框 / 玻璃推拉扇"},vent:{type:"百叶窗",material:"深色金属百叶"},frame:{type:"窗框",material:"深色金属窗框（无玻璃）"}};function da(n){return n===0?"一层":Math.abs(n-de)<.01?"二层":Math.abs(n-_e)<.01?"阁楼":"建筑"}function eu(n,t,e,i){const o=uv[t.kind]||{type:"窗",material:"深色金属窗框 / 中空玻璃"},s=t.code&&t.code!=="洞口"?t.code:"",a=t.room||e.room,c=`${o.type}:${s}`,l=(i.get(c)||0)+1;i.set(c,l);const d=Math.round(t.width*1e3),h=Math.round(t.height*1e3),u=Math.round((t.bottom||0)*1e3),p=`${e.floor} · ${a} · ${o.type}${s?` ${s}`:""}${l>1?`（${l}）`:""}`;di(n,{category:"opening",name:p,room:a,floor:e.floor,material:o.material,desc:`${s?`图纸编号 ${s}，`:""}洞口净宽 ${d}mm × 净高 ${h}mm，窗台/门槛高 ${u}mm。${n.userData.openingMotion?" 点击活动扇可开合；固定玻璃/门框可切换整樘开合。":""}`})}function nu(n,t){const{length:e,baseY:i,height:o,thickness:s=.24,openings:a=[],material:c=n.wall,meta:l=null}=t,d=new Map,h=l||{floor:da(i),room:"屋面山墙"},u=new Tt,p=[...a].sort((f,v)=>f.u-v.u),m=[];let _=-e/2;for(const f of p){const v=f.u-f.width/2,b=f.u+f.width/2,M=f.bottom||0,A=M+f.height;if(!(Number.isFinite(v)&&Number.isFinite(b)&&Number.isFinite(M)&&Number.isFinite(A)&&Number.isFinite(f.height)&&f.width>0&&f.height>0&&A<=o+1e-6&&v>=-e/2-1e-6&&b<=e/2+1e-6&&v>=_-1e-6)){console.warn("[house] Invalid or overlapping wall opening skipped:",{wall:h.wallId||h.room,opening:f});continue}m.push(f),_=b}const x=l?.wallId==="E3"||l?.wallId==="F2-SE";if(x){const f=new Mn;f.moveTo(-e/2,0),f.lineTo(e/2,0),f.lineTo(e/2,o),f.lineTo(-e/2,o),f.closePath();for(const M of m){const A=M.u-M.width/2,T=M.u+M.width/2,C=M.bottom||0,R=C+M.height,y=new qs;y.moveTo(A,C),y.lineTo(T,C),y.lineTo(T,R),y.lineTo(A,R),y.closePath(),f.holes.push(y)}const v=new ei(f,{depth:s,bevelEnabled:!1,curveSegments:12});v.translate(0,0,-s/2),v.computeVertexNormals();const b=new Z(v,c);b.castShadow=!0,b.receiveShadow=!0,u.add(b)}let g=-e/2;for(const f of m){const v=f.u-f.width/2,b=f.u+f.width/2;!x&&v>g&&u.add(Bt(v-g,o,s,c,(g+v)/2,o/2,0));const M=f.bottom||0,A=M+f.height;!x&&M>0&&u.add(Bt(f.width,M,s,c,f.u,M/2,0)),!x&&A<o&&u.add(Bt(f.width,o-A,s,c,f.u,A+(o-A)/2,0));let T;if(f.kind==="opening"?T=null:f.kind==="vent"?T=Kh(n,f.width,f.height):f.kind==="entry"?T=lv(n,f.width,f.height):f.kind==="insulated"?T=hv(n,f.width,f.height):f.kind==="slider"?T=dv(n,f.width,f.height):f.kind==="door"?T=Yh(n,f.width,f.height):f.kind==="glassdoor"?T=Qh(n,f.width,f.height):f.kind==="securitydoor"?T=tu(n,f.width,f.height):f.kind==="frame"?T=_l(n,{...f,noGlass:!0}):T=_l(n,f),T){const C=Math.min(.0125,s/2-.1075);T.position.set(f.u,M+f.height/2,C),u.add(T),eu(T,f,h,d)}g=b}!x&&g<e/2&&u.add(Bt(e/2-g,o,s,c,(g+e/2)/2,o/2,0)),u.userData.facadeInfo={length:e,height:o,thickness:s,openings:m};for(const f of u.children)f.isMesh&&f.material===c&&(f.userData.facade=u);return u.position.y=i,u}function Hi(n,t,e,i,o,s,a,c=[],l=!1,d,h=qh,u=null){const p=i-e,m=(e+i)/2,_=c.map(v=>({...v,u:(l?i-v.x:v.x-e)-p/2})),x=nu(n,{length:p,baseY:s,height:a,openings:_,material:d,thickness:h,meta:u});x.position.set(m,s,w(o)),x.rotation.y=l?Math.PI:0,t.add(x);const g=u?.floor||da(s),f=u?.orient||(o>r(1e3)?"北墙":"南墙");return di(x,{category:"wall",name:u?.tagName||g+" · 墙 · "+f+"（x"+e.toFixed(2)+"~"+i.toFixed(2)+" / z"+o.toFixed(2)+"）",room:u?.room||"墙体",floor:g,material:u?.exterior?"外墙涂料 / 石材":"内墙涂料 / 混凝土",desc:u?(u.floor||"")+(u.orient||"")+"："+(u.room||"")+"（"+(u.wallId||"")+"），长 "+p.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。":g+f+"墙体，长 "+p.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。"}),x}function fv(n,t,e,i,o,s,a,c=[],l=!0,d,h=qh,u=null){const p=o-i,m=(i+o)/2,_=c.map(v=>({...v,u:l?v.z-i-p/2:p/2-(v.z-i)})),x=nu(n,{length:p,baseY:s,height:a,openings:_,material:d,thickness:h,meta:u});x.position.set(e,s,w(m)),x.rotation.y=l?Math.PI/2:-Math.PI/2,t.add(x);const g=u?.floor||da(s),f=u?.orient||(e>r(900)?"东墙":"西墙");return di(x,{category:"wall",name:u?.tagName||g+" · 墙 · "+f+"（x"+e.toFixed(2)+" / z"+i.toFixed(2)+"~"+o.toFixed(2)+"）",room:u?.room||"墙体",floor:g,material:u?.exterior?"外墙涂料 / 石材":"内墙涂料 / 混凝土",desc:u?(u.floor||"")+(u.orient||"")+"："+(u.room||"")+"（"+(u.wallId||"")+"），长 "+p.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。":g+f+"墙体，长 "+p.toFixed(2)+"m × 高 "+a.toFixed(2)+"m × 厚 "+h.toFixed(3)+"m。"}),x}function pv(){const n=new Zl,t=(e,i=!1)=>{const o=n.load(`/textures/cladding/28506_${e}.jpg`);return o.wrapS=o.wrapT=vn,o.repeat.set(1/.285,1/.075),o.anisotropy=8,i&&(o.colorSpace=Le),o};return new wt({map:t("color",!0),normalMap:t("normal"),normalScale:new Ct(.42,.42),roughnessMap:t("roughness"),roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}function mv(n,t,e){const{length:i,thickness:o}=n.userData.facadeInfo,s=t-e,a=(t+e)/2,c=new yn(i,s),l=c.attributes.position,d=c.attributes.uv;for(let u=0;u<d.count;u+=1)d.setXY(u,l.getX(u),l.getY(u));c.translate(0,a,0);const h=new Z(c,pv());h.position.z=o/2+.012,h.castShadow=!1,h.receiveShadow=!0,h.name="StoneBand_28506",n.add(h)}function gv(n){if(n.startsWith("洞口")||n.startsWith("柜口"))return"opening";if(n==="M3027")return"slider";if(n.startsWith("FDM"))return"entry";if(n.startsWith("M"))return"door"}function _v(n){const t=n.to-n.from,e=(n.from+n.to)/2;return{u:e,x:e,z:e,code:n.code,width:t,bottom:n.sill,height:n.head-n.sill,kind:n.kind||gv(n.code),room:n.room,columns:t>r(170)?2:1,largeCenter:t>=r(290),curtains:t>=r(140),bottomTransom:n.sill>=r(90)}}function xv(n,t,e,i,o,s,a=!1){const c=e.openings.map(_v),l=e.dir==="x",d=r(922);let h="";l?h=e.at>d?"北墙":"南墙":h=e.at>r(900)?"东墙":"西墙";const u=da(i),p=sv[e.id]||"屋面山墙",m=a?`室外${u} · ${h} · ${p}`:`${u} · ${p}（${e.id}）`,_={floor:u,room:p,wallId:e.id,orient:h,tagName:m,exterior:a},x=Math.min(e.from,e.to),g=Math.max(e.from,e.to);let f;if(e.dir==="x")f=Hi(t,n,x,g,e.at,i,o,c,e.at>r(1e3),s,e.t,_);else{const v=e.exteriorSide==="positiveX"?!0:e.exteriorSide==="negativeX"?!1:e.at>r(1500);f=fv(t,n,e.at,x,g,i,o,c,v,s,e.t,_)}a&&e.id==="E6"&&mv(f,de,de-.2)}function Fr(n,t,e,i,o,s){for(const a of e)xv(n,t,a,i,o,s?t.wall:t.interiorWall,s)}function We(n,t){const e=new $e,i=n.flatMap(([a,c,l])=>[a,c,w(l)]);e.setAttribute("position",new he(i,3)),e.setIndex(n.length===3?[0,1,2]:[0,1,2,0,2,3]);const o=n.flatMap(([a,,c])=>[a/19.2,c/6]);e.setAttribute("uv",new he(o,2)),e.computeVertexNormals();const s=new Z(e,t);return s.castShadow=!0,s.receiveShadow=!0,s}function vv(n,t){const o=t.trim,s=(T,C,R,y,S,D=o)=>{const z=C-T,L=y-R,F=(T+C)/2,X=w((R+y)/2);n.add(Bt(z,Math.max(S- -.45-.02,.02),L,t.plinth,F,(S-.02+-.45)/2,X)),n.add(Bt(z,.02,L,D,F,S-.02/2,X))};s(r(800),r(1300),r(100),r(442),0),s(r(1300),r(1804),r(100),r(292),0),s(r(162),r(1804),r(-260),r(10),-.43,t.yardPaver),s(r(827),r(1007),r(-260),r(10),-.415,t.accentStrip),s(r(162),r(1804),r(-266),r(-256),-.405,t.accentStrip);const a=2,c=r(90)/a;for(let T=1;T<=a;T+=1){const C=r(100)-c*(T-1),R=-.15*T;for(const[y,S]of[[r(800),r(1140)],[r(1290),r(1804)]])s(y,S,C-c,C,R,t.yardPaver)}const l=Math.hypot(r(90),.45),d=Math.atan2(.45,r(90)),h=Bt(r(150),r(2),l,t.yardPaver,0,0,0);h.rotation.x=d,h.position.set(r(1215),-.235,w(r(55))),n.add(h);const u=new wt({color:3747882,roughness:1}),p=new wt({color:2901282,roughness:.96}),m=new wt({color:3363114,roughness:.9}),_=new wt({color:9085012,roughness:.92}),x=new wt({color:6260087,roughness:.85}),g=new wt({color:4930091,roughness:.95}),f=new wt({color:5205303,roughness:.9}),v=new qe;let b=917;const M=()=>(b=b*16807%2147483647,(b-1)/2147483646),A=(T,C,R,y,S,D,z,L=-.45,F=.45,X="前坪花池",W=!0)=>{const V=new Tt,j=Math.min(r(25),(C-T)/5,(y-R)/5),rt=w((R+y)/2);W&&(V.add(Bt(C-T,F,j,o,(T+C)/2,L+F/2,w(R+j/2))),V.add(Bt(C-T,F,j,o,(T+C)/2,L+F/2,w(y-j/2))),V.add(Bt(j,F,y-R-2*j,o,T+j/2,L+F/2,rt)),V.add(Bt(j,F,y-R-2*j,o,C-j/2,L+F/2,rt)));const ut=W?j:.02;V.add(Bt(C-T-2*ut,.06,y-R-2*ut,u,(T+C)/2,L+F-.03,rt));const J=(dt,Dt)=>n.add(di(V,{name:`前坪 · ${X}`,room:"前坪",floor:"室外",material:dt,desc:Dt}));if(X==="大门东侧花池"){const dt=L+F,Dt=(T+C)/2,Ft=w((R+y)/2),I=new wt({color:5718319,roughness:.96}),E=new wt({color:6836282,roughness:.95}),q=new Z(new le(.034,.055,.43,12),I);q.position.set(Dt,dt+.215,Ft),q.castShadow=!0,V.add(q);const ct=[[[0,.19,0],[-.25,.52,.08]],[[0,.22,0],[.22,.55,.14]],[[0,.24,0],[.04,.66,-.23]],[[0,.26,0],[-.14,.62,-.18]]];for(const[Gt,vt]of ct){const mt=new U(Dt+Gt[0],dt+Gt[1],Ft+Gt[2]),zt=new U(Dt+vt[0],dt+vt[1],Ft+vt[2]),Wt=zt.clone().sub(mt),$t=new Z(new le(.012,.022,Wt.length(),8),E);$t.position.copy(mt.add(zt).multiplyScalar(.5)),$t.quaternion.setFromUnitVectors(new U(0,1,0),Wt.normalize()),$t.castShadow=!0,V.add($t)}const bt=new li(1,4),_t=bt.attributes.position,Vt=[],Nt=new Yt(2640433),qt=new Yt(4811582),H=new Yt(7440459);for(let Gt=0;Gt<_t.count;Gt+=1){const vt=_t.getX(Gt),mt=_t.getY(Gt),zt=_t.getZ(Gt),Wt=Math.sin(vt*13+mt*17+zt*9)*.035+Math.sin(mt*24-vt*8+zt*15)*.018,$t=1+Wt,te=.385+mt*.35*$t,ge=.96-Math.max(0,-mt)*.1;_t.setXYZ(Gt,vt*.385*$t*ge,te,zt*.385*$t*ge);const ve=Gn.clamp((mt+.55)*.72+Wt*2.2,0,1),Re=Nt.clone().lerp(qt,ve).lerp(H,Math.max(0,mt)*.18);Vt.push(Re.r,Re.g,Re.b)}bt.setAttribute("color",new he(Vt,3)),bt.computeVertexNormals();const G=new Z(bt,new wt({color:16777215,vertexColors:!0,roughness:.94,metalness:0}));G.position.set(Dt,dt+.015,Ft),G.castShadow=!0,G.receiveShadow=!0,V.add(G);const gt=new Mn;gt.moveTo(0,-.5),gt.quadraticCurveTo(-.34,-.02,0,.5),gt.quadraticCurveTo(.34,-.02,0,-.5);const Pt=new Zi(gt,8),At=new wt({color:16777215,roughness:.88,side:Ke}),It=560,kt=new yi(Pt,At,It),$=[2706738,3497273,4352833,5601353,6849098,7901266],Lt=new Yt,Ot=new qe;for(let Gt=0;Gt<It;Gt+=1){const vt=M()*2-1,mt=M()*Math.PI*2,zt=Math.sqrt(Math.max(0,1-vt*vt)),Wt=Math.cos(mt)*zt,$t=Math.sin(mt)*zt,ge=1+(Math.sin(Wt*13+vt*17+$t*9)*.035+Math.sin(vt*24-Wt*8+$t*15)*.018),ve=.96-Math.max(0,-vt)*.1,Re=new U(Wt,vt,$t).normalize();Ot.position.set(Dt+Wt*.385*ge*ve,dt+.385+vt*.35*ge,Ft+$t*.385*ge*ve),Ot.quaternion.setFromUnitVectors(new U(0,0,1),Re),Ot.rotateZ(M()*Math.PI*2);const Ye=.72+M()*.58;Ot.scale.set(.048*Ye,.135*Ye,1),Ot.updateMatrix(),kt.setMatrixAt(Gt,Ot.matrix),Lt.setHex($[Math.floor(M()*$.length)]),kt.setColorAt(Gt,Lt)}kt.instanceMatrix.needsUpdate=!0,kt.instanceColor&&(kt.instanceColor.needsUpdate=!0),kt.castShadow=!0,kt.receiveShadow=!0,V.add(kt),J("单株常绿阔叶灌木 / 自然连冠 / 培土","大门东侧种植一株常绿阔叶灌木：单主干分枝、自然不规则连冠、细叶片层叠；花池位置和 800×800mm 尺寸保持不变。");return}if(S===1&&D===0&&z===0){const dt=(T+C)/2,Dt=w((R+y)/2),Ft=L+F,I=Math.min(1,(C-T)/1,(y-R)/1),E=new Z(new le(.04*I,.06*I,.36*I,12),g);E.position.set(dt,Ft+.16*I,Dt),E.castShadow=!0,V.add(E);for(const[q,ct,bt,_t]of[[0,.62,0,.42],[-.24,.52,.1,.27],[.22,.55,-.12,.29],[.04,.86,.03,.24]]){const Vt=new Z(new oe(_t*I,18,13),m);Vt.position.set(dt+q*I,Ft+ct*I,Dt+bt*I),Vt.scale.y=.82,Vt.castShadow=!0,Vt.receiveShadow=!0,V.add(Vt)}J("单株常绿灌木 / 培土",`地栽花池，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((y-R)*1e3).toFixed(0)}mm，中央栽一株常绿灌木。`);return}if(S===0&&D===0&&z===0){const dt=(T+C)/2,Dt=w((R+y)/2),Ft=L+F,I=1.7,E=new Z(new le(.055,.09,I,12),g);E.position.set(dt,Ft+I/2,Dt),E.castShadow=!0,V.add(E);for(const[vt,mt]of[[[0,Ft+1.35,0],[.55,Ft+2.25,.3]],[[0,Ft+1.45,0],[-.6,Ft+2.3,-.22]],[[0,Ft+1.55,0],[.18,Ft+2.55,-.5]],[[0,Ft+1.5,0],[-.25,Ft+2.5,.45]]]){const zt=new U(dt+vt[0],vt[1],Dt+vt[2]),Wt=new U(dt+mt[0],mt[1],Dt+mt[2]),$t=Wt.clone().sub(zt),te=new Z(new le(.022,.04,$t.length(),8),g);te.position.copy(zt.clone().add(Wt).multiplyScalar(.5)),te.quaternion.setFromUnitVectors(new U(0,1,0),$t.clone().normalize()),te.castShadow=!0,V.add(te)}for(const[vt,mt,zt,Wt]of[[.55,2.35,.3,.3],[-.6,2.4,-.22,.28],[.18,2.65,-.5,.26],[-.25,2.6,.45,.27],[.05,2.85,.05,.3],[.75,2.55,-.15,.22],[-.8,2.6,.1,.22],[.35,2.72,.45,.2],[-.3,2.8,-.4,.2],[.62,2.35,-.55,.19],[-.62,2.3,.55,.19],[.1,2.45,.6,.18]]){const $t=new Z(new oe(Wt,14,10),f);$t.position.set(dt+vt,Ft+mt,Dt+zt),$t.scale.set(1,.66,1),$t.castShadow=!0,V.add($t)}const q=[14241615,15249978,14716848,9072580,15921123,14842172],ct=72,bt=6,_t=new yi((()=>{const vt=new le(.006,.008,1,5);return vt.translate(0,.5,0),vt})(),new wt({color:5073716,roughness:.92}),ct),Vt=new yi(new oe(1,8,6),new wt({color:5535290,roughness:.9}),ct*2),Nt=new yi(new oe(1,10,8),new wt({color:16777215,roughness:.62}),ct*bt),qt=new yi(new oe(1,10,8),new wt({color:15321423,roughness:.8}),ct),H=T+.2,G=C-.2,gt=R+.2,Pt=y-.2,At=new Yt;let It=0,kt=0;for(;It<ct&&kt<ct*20;){kt+=1;const vt=H+M()*(G-H),mt=gt+M()*(Pt-gt);if(Math.hypot(vt-dt,mt-(R+y)/2)<.2)continue;const zt=w(mt),Wt=.24+M()*.22,$t=.045+M()*.02;v.position.set(vt,Ft,zt),v.rotation.set(0,0,0),v.scale.set(1,Wt,1),v.updateMatrix(),_t.setMatrixAt(It,v.matrix);for(let ve=0;ve<2;ve+=1){const Re=M()*Math.PI*2,Ye=.3+M()*.35;v.rotation.order="YXZ",v.rotation.set(-.55-M()*.3,Re,0),v.position.set(vt+Math.sin(Re)*.015,Ft+Wt*Ye,zt+Math.cos(Re)*.015),v.scale.set($t*.42,$t*.12,$t*.95),v.updateMatrix(),Vt.setMatrixAt(It*2+ve,v.matrix)}const te=Ft+Wt,ge=M()*Math.PI*2;for(let ve=0;ve<bt;ve+=1){const Re=ge+ve*Math.PI*2/bt;v.rotation.order="YXZ",v.rotation.set(-.42,Re,0),v.position.set(vt+Math.sin(Re)*$t*.62,te,zt+Math.cos(Re)*$t*.62),v.scale.set($t*.58,$t*.15,$t*1.02),v.updateMatrix(),Nt.setMatrixAt(It*bt+ve,v.matrix),At.setHex(q[It%q.length]),Nt.setColorAt(It*bt+ve,At)}v.rotation.set(0,M()*Math.PI,0),v.position.set(vt,te+$t*.14,zt),v.scale.set($t*.3,$t*.22,$t*.3),v.updateMatrix(),qt.setMatrixAt(It,v.matrix),It+=1}v.rotation.order="XYZ";for(const vt of[_t,Vt,Nt,qt])vt.count=It*(vt===Vt?2:vt===Nt?bt:1),vt.castShadow=!0,V.add(vt);V.add(Bt(C-T-.36,.02,y-R-.36,new wt({color:4613679,roughness:.95}),(T+C)/2,Ft+.01,w((R+y)/2)));const $=420,Lt=new Ns(.016,.21,4);Lt.translate(0,.105,0);const Ot=new yi(Lt,new wt({color:16777215,roughness:.95}),$),Gt=[5141043,6061882,4352556,6654271];for(let vt=0;vt<$;vt+=1){const mt=T+.18+M()*(C-T-.36),zt=R+.18+M()*(y-R-.36),Wt=M()*Math.PI*2,$t=.12+M()*.35;v.position.set(mt,Ft,w(zt)),v.rotation.set(Math.sin(Wt)*$t,Wt,Math.cos(Wt)*$t);const te=.7+M()*.75;v.scale.set(te,te,te),v.updateMatrix(),Ot.setMatrixAt(vt,v.matrix),At.setHex(Gt[vt%Gt.length]),Ot.setColorAt(vt,At)}Ot.castShadow=!0,V.add(Ot),J("3m 稀叶小乔木 / 各色花丛 / 绿草地被 / 培土",`花池内栽一株 3m 高稀叶小乔木，树下点缀红、黄、粉、紫、白、橙各色花丛，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((y-R)*1e3).toFixed(0)}mm。`);return}const ft=W?Math.min(.16,(C-T)/10,(y-R)/10):.03,lt=T+ut+ft,St=C-ut-ft,ot=R+ut+ft,K=y-ut-ft,Q=Math.min(.3,(y-R)*.3),xt=Math.min(.3,(K-ot)*.32);V.add(Bt(St-lt,Q,xt,p,(lt+St)/2,L+F+Q/2,w(ot))),V.add(Bt(St-lt,Q,xt,p,(lt+St)/2,L+F+Q/2,w(K))),V.add(Bt(xt,Q,K-ot,p,lt,L+F+Q/2,(w(ot)+w(K))/2)),V.add(Bt(xt,Q,K-ot,p,St,L+F+Q/2,(w(ot)+w(K))/2));const nt=Math.min(1,(C-T)/2.4,y-R),at=Math.min(.5,(St-lt)*.3),Rt=Math.min(.5,(K-ot)*.3),Xt=[];for(let dt=0;dt<S+D+z;dt+=1)Xt.push([lt+at+M()*Math.max(0,St-lt-2*at),ot+Rt+M()*Math.max(0,K-ot-2*Rt)]);const N=new yi(new oe(1,18,13),m,S);for(let dt=0;dt<S;dt+=1){const Dt=(.3+.08*(dt%3))*nt;v.position.set(Xt[dt][0],L+F+Dt*.72,w(Xt[dt][1])),v.rotation.set(0,M()*Math.PI,0),v.scale.set(Dt,Dt*.82,Dt),v.updateMatrix(),N.setMatrixAt(dt,v.matrix)}N.castShadow=!0,V.add(N);const B=new Ns(.02,.62,4);B.translate(0,.31,0);const Y=new yi(B,_,D*9);let st=0;for(let dt=0;dt<D;dt+=1){const[Dt,Ft]=Xt[S+dt];for(let I=0;I<9;I+=1){const E=.16+M()*.3,q=I*Math.PI*2/9+M()*.5;v.position.set(Dt+Math.sin(q)*.03,L+F+.05*nt,w(Ft+Math.cos(q)*.03)),v.rotation.set(Math.sin(q)*E,q,Math.cos(q)*E);const ct=(.75+M()*.5)*nt;v.scale.set(ct,ct,ct),v.updateMatrix(),Y.setMatrixAt(st,v.matrix),st+=1}}Y.castShadow=!0,V.add(Y);const O=new Ns(.055,.58,5);O.translate(0,.29,0),O.scale(1,1,.45);const it=new yi(O,x,z*13);let et=0;for(let dt=0;dt<z;dt+=1){const[Dt,Ft]=Xt[S+D+dt];for(let I=0;I<13;I+=1){const E=.5+M()*.45,q=I*Math.PI*2/13+M()*.4;v.position.set(Dt,L+F+.04*nt,w(Ft)),v.rotation.set(Math.sin(q)*E,q,Math.cos(q)*E);const ct=(.8+M()*.4)*nt;v.scale.set(ct,ct,ct),v.updateMatrix(),it.setMatrixAt(et,v.matrix),et+=1}}it.castShadow=!0,V.add(it),J(W?"白色池壁 / 培土 / 绿篱与观赏草":"培土 / 绿篱与观赏草（无边框）",W?`前坪绿框花池，长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((y-R)*1e3).toFixed(0)}mm，池壁高 ${(F*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`:`前坪地栽花池（无池壁边框），长 ${((C-T)*1e3).toFixed(0)}mm × 宽 ${((y-R)*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`)};A(r(1035),r(1115),r(160),r(240),1,0,0,0,.1,"大门东侧花池",!1),A(r(1470),r(1770),r(130),r(215),3,3,1,0,.1,"客厅前花池",!1),A(r(650),r(960),r(-140),r(10),0,0,0,-.43,.28,"低前坪西花池"),A(r(1444),r(1804),r(-90),r(10),4,4,1,-.43,.1,"低前坪东花池",!1);for(const T of[{x:r(1160),kind:"road",frameColor:15790315,accentColor:1513757,label:"公路车（白黑）"},{x:r(1250),kind:"mountain",frameColor:13184565,accentColor:15921385,label:"山地车（红白）"}]){const C=rv(T);C.position.set(T.x,0,w(r(290))),C.rotation.y=Math.PI/2,n.add(di(C,{name:`堂屋 · ${T.label}`,room:"前坪高坪",floor:"室外",material:T.kind==="road"?"白色车架 / 黑色弯把 / 700C 公路细胎":"红色车架 / 白色避震前叉 / 山地宽齿胎 / 前后碟刹",desc:T.kind==="road"?"白黑配色公路自行车，弯把、轻量车架、细胎轮组与夹器制动。":"红白配色山地自行车，平把、避震前叉、宽齿胎与前后碟刹。"}))}n.add(Bt(r(24),1.5,r(178),t.wall,r(1792),.75,w(r(191)))),n.add(Bt(r(24)+.03,.03,r(178)+.03,t.trim,r(1792),1.515,w(r(191)))),n.add(Bt(r(24)+.08,.07,r(178)+.08,t.trim,r(1792),1.565,w(r(191))))}function Mv(n,t){const e=new Tt;e.name="二层南阳台";const i=(p,m,_,x,g=0)=>{const f=x-r(10),v=w(_),b=m-p,M=Math.max(2,Math.round(b/r(180)));for(let A=0;A<=M;A+=1)e.add(Bt(.045,.95+g,.055,t.dark,p+b*A/M,f+.5+g/2,v));for(let A=0;A<M;A+=1){const T=Bt(b/M-.06,.8+g,.022,t.railingGlass,p+(A+.5)*b/M,f+.49+g/2,v);T.castShadow=!1,e.add(T)}e.add(Bt(b+.1,.052,.065,t.dark,(p+m)/2,f+.98+g,v))},o=(p,m,_,x,g=0)=>{const f=x-r(10),v=p,b=_-m,M=Math.max(2,Math.round(b/r(180)));for(let A=0;A<=M;A+=1)e.add(Bt(.055,.95+g,.045,t.dark,v,f+.5+g/2,w(m+b*A/M)));for(let A=0;A<M;A+=1){const T=Bt(.022,.8+g,b/M-.06,t.railingGlass,v,f+.49+g/2,w(m+(A+.5)*b/M));T.castShadow=!1,e.add(T)}e.add(Bt(.065,.052,b+.1,t.dark,v,f+.98+g,w((m+_)/2)))};i(r(792),r(1804),r(172),de,.1),o(r(1804),r(172),r(292),de,.1);const s=Un("concrete_floor_03",{repeat:[4,4],color:14475999,normalScale:.4,roughness:.82});e.add(Bt(r(512),r(14),r(270),s,r(1056),de-r(17),w(r(307)))),e.add(Bt(r(492),r(14),r(120),s,r(1558),de-r(17),w(r(232))));const c=de-r(10)-r(14),l=de,d=c-r(30),h=l-d,u=(l+d)/2;e.add(Bt(r(1012),h,r(12),s,r(1298),u,w(r(172)))),e.add(Bt(r(12),h,r(120),s,r(1804),u,w(r(232)))),n.add(di(e,{name:"二层 · 南阳台",room:"南阳台",floor:"二层",material:"石材地面 / 钢化玻璃栏板 / 深色金属立柱",desc:"二层南阳台完成面 3.650：西段 x7.92~13.12、z1.72~4.42；东段随客厅外延至 x18.04、z1.72~2.92，南缘与西段齐平。石材地面按 3.650 铺设，沿 z1.72 通长布置约 1.05m 高玻璃栏板，东缘收至客厅南墙。"}))}const iu={x1:r(138),x2:r(792),ridgeX:r(465),south:r(-12),north:r(378),ridgeZ1:r(315),ridgeZ2:r(705),ridgeY1:r(855),ridgeY2:r(879.8)};function yv(n,t){const e=t.roof.clone();Object.assign(e,{transparent:!1,opacity:1,alphaTest:0,depthTest:!0,depthWrite:!0,colorWrite:!0,blending:ci,side:Ke}),e.needsUpdate=!0;const i=ux,o=fx,s=jn,a=Je,c=Ds,l=r(1041),d=r(1229),h=r(992),u=iu,p=r(477),m=r(327),_=r(717),x=r(895),g=Kn(_);n.add(We([[i,c,Pe],[r(162),c,Pe],[r(162),a,s],[i,a,s]],e)),n.add(We([[r(792),c,Pe],[o,c,Pe],[o,a,s],[r(792),a,s]],e)),n.add(We([[r(162),g,_],[p,x,_],[p,a,s]],e)),n.add(We([[r(162),g,_],[p,a,s],[r(162),a,s]],e)),n.add(We([[p,x,_],[r(792),g,_],[r(792),a,s]],e)),n.add(We([[p,x,_],[r(792),a,s],[p,a,s]],e)),n.add(We([[r(162),c,r(12)],[r(792),c,r(12)],[p,x,m]],e)),n.add(We([[r(162),c,r(12)],[r(162),c,Pe],[p,x,_],[p,x,m]],e)),n.add(We([[r(792),c,r(12)],[p,x,m],[p,x,_],[r(792),c,Pe]],e)),n.add(We([[r(162),c,Pe],[r(792),c,Pe],[p,x,_]],e)),n.add(We([[r(162),c,Pe],[p,x,_],[r(162),g,_]],e)),n.add(We([[r(792),c,Pe],[r(792),g,_],[p,x,_]],e));const f=Kn(h);n.add(We([[r(78),f,h],[o,f,h],[o,a,s],[r(78),a,s]],e)),n.add(We([[r(522),c,Ei],[l,c,Ei],[l,f,h],[r(522),f,h]],e)),n.add(We([[d,c,Ei],[o,c,Ei],[o,f,h],[d,f,h]],e));const v=Ae+r(66.5),b=r(1312),M=r(982),A=O=>s+(r(932)-s)*(O-i)/(r(522)-i),T=O=>O<r(438)?r(1312):r(1322),C=(O,it)=>a+(v-a)*(it-A(O))/(T(O)-A(O));n.add(We([[i,a,s],[r(78),a,A(r(78))],[r(78),C(r(78),M),M],[i,C(i,M),M]],e)),n.add(We([[r(78),a,A(r(78))],[r(438),a,A(r(438))],[r(438),v,b],[r(78),v,b]],e)),n.add(We([[r(438),a,A(r(438))],[r(522),a,r(932)],[r(522),v,r(1322)],[r(438),v,r(1322)]],e)),n.add(We([[r(438),Ae+r(66.5),r(1322)],[r(522),Ae+r(66.5),r(1322)],[r(522),r(735),r(1432)],[r(438),r(735),r(1432)]],e)),n.add(We([[u.x1,c,u.south],[u.x2,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e)),n.add(We([[u.x1,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.x1,c,u.north]],e)),n.add(We([[u.x2,c,u.south],[u.x2,c,u.north],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e));const R=(O,it,et,dt,Dt=n,Ft=!0,I=0)=>{const E=t.gutterConcrete,q=Math.sign(dt-et),ct=et-q*r(5),bt=dt+q*r(6);Dt.add(Bt(it-O,r(8),Math.abs(dt-et),E,(O+it)/2,_e-r(4)+I,w((et+dt)/2)));const _t=_e;Dt.add(Bt(it-O,Ae-_t,r(10),E,(O+it)/2,(Ae+_t)/2+I,w(ct)));const Vt=[ct];Ft&&(Dt.add(Bt(it-O,Ae-_e,r(12),E,(O+it)/2,(Ae+_e)/2+I,w(bt))),Vt.push(bt));for(const Nt of Vt)Dt.add(Bt(it-O,r(4),r(14),E,(O+it)/2,Ae+r(2)+I,w(Nt)))},y=(O,it,et,dt,Dt=n)=>{const Ft=t.gutterConcrete,I=Math.sign(it-O),E=O-I*r(5),q=it+I*r(6);Dt.add(Bt(Math.abs(it-O),r(8),dt-et,Ft,(O+it)/2,_e-r(4),w((et+dt)/2))),Dt.add(Bt(r(10),Ae-_e,dt-et,Ft,E,(Ae+_e)/2,w((et+dt)/2))),Dt.add(Bt(r(12),Ae-_e,dt-et,Ft,q,(Ae+_e)/2,w((et+dt)/2)));for(const ct of[E,q])Dt.add(Bt(r(14),r(4),dt-et,Ft,ct,Ae+r(2),w((et+dt)/2)))},S=[{name:"阁楼 · 天沟 · 南主天沟西段",desc:"主屋面南檐天沟西段（x−0.72~1.62），轴线②~⑥ 之间无天沟。",fn:O=>R(i,r(162),Od,Pe,O)},{name:"阁楼 · 天沟 · 南主天沟东段西截",desc:"主屋面南檐天沟东段 x7.92~13.12，北挡水墙南移 0.40m 回至 C 线 z4.02；轴线②~⑥ 之间无天沟。",fn:O=>R(r(792),r(1312),Od,r(396),O)},{name:"阁楼 · 天沟 · 南主天沟东段东截",desc:"主屋面南檐天沟东段 x13.12~18.52，南挡水墙自檐口南移 0.70m 至 z2.87，北挡水墙 z4.02。",fn:O=>R(r(1312),o,r(292),r(396),O)},{name:"阁楼 · 天沟 · 北天沟西段（抬升南移段）",desc:"北檐天沟 x0.78~4.38，整段抬升 0.665m（挡水墙顶 8.015），z13.12~13.52（已整体北移 0.12m）。",fn:O=>R(r(78),r(438),r(1352),r(1312),O,!0,r(66.5))},{name:"阁楼 · 天沟 · 北天沟西段（原段位）",desc:"北檐天沟 x4.38~10.41 原位段，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:O=>R(r(438),l,r(1484),r(1444),O)},{name:"阁楼 · 天沟 · 北天沟东段",desc:"主屋面北檐东段天沟 x12.29~18.52，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:O=>R(d,o,r(1484),r(1444),O)},{name:"阁楼 · 天沟 · 披屋南天沟",desc:"前部披屋南檐天沟（x1.38~7.92，z≈−0.20），接檐口出挑。",fn:O=>R(u.x1,u.x2,u.south-ml,u.south,O)},{name:"阁楼 · 天沟 · 披屋西天沟",desc:"披屋西侧南北向天沟，东挡水墙位于 x1.62（原 x1.44，整体东移 180mm），收披屋西坡落水。",fn:O=>y(r(116),r(156),u.south,u.north,O)},{name:"阁楼 · 天沟 · 披屋东天沟",desc:"披屋东侧南北向天沟（x≈8.01，z−0.12~3.78），收披屋东坡落水。",fn:O=>y(u.x2+ml,u.x2,u.south,u.north,O)}];for(const O of S){const it=new Tt;it.name=O.name,O.fn(it),n.add(di(it,{name:O.name,room:"阁楼屋面",floor:"阁楼",material:"现浇混凝土天沟 / 挡水墙压顶",desc:O.desc}))}const D=new wt({color:10134184,roughness:.36,metalness:.72}),z=new Ee({color:1452864,roughness:.14,metalness:.42,clearcoat:.85,clearcoatRoughness:.08}),L=Gn.degToRad(30),F=r(120),X=r(90),W=r(340),V=r(734.5),j=O=>V+(O-W)*Math.tan(L);for(let O=0;O<4;O+=1){const it=r(1387)+O*r(130),et=new Tt,dt=new Tt;dt.add(Bt(F,r(3),X,D,0,0,0)),dt.add(Bt(F-r(6),r(1.5),X-r(6),z,0,r(2.2),0)),dt.rotation.x=L,et.add(dt);for(const Dt of[r(306),r(374)])et.add(In([0,_e-V,W-Dt],[0,j(Dt)-r(1.5)-V,W-Dt],r(8),t.dark));et.position.set(it,V,w(W)),n.add(di(et,{name:`阁楼 · 光伏板 · 南主天沟东段东截（${O+1}）`,room:"阁楼屋面",floor:"阁楼",material:"单晶硅光伏组件 / 铝合金边框 / 深色钢支架",desc:`南主天沟东段东截沟内并列光伏板（第 ${O+1} 块，x${it.toFixed(2)}）：4 块沿沟长并列，板面与阁楼楼板成 30°、正面朝南（南低北高），支架落于沟底 7.050，板面占 z3.01~3.79。`}))}for(const O of[l,d])n.add(We([[O,c,h],[O,c,Ei],[O,f,h]],t.wall));const rt=Je,ut=Ae,J=Pe+r(6),ft=r(396)+r(6),lt=r(1444)-r(6),St=(O,it,et,dt)=>di(O,{name:it,room:"阁楼屋面",floor:"阁楼",material:et,desc:dt});n.add(St(In([i,ut,w(J)],[i,rt,w(s)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡西博风板（x−0.72）","深色木博风板","南坡西端博风板：低端落南主天沟西段内墙顶 7.350（z4.08），高端屋脊 9.850。")),n.add(St(In([o,ut,w(ft)],[o,rt,w(s)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡东博风板（x18.52）","深色木博风板","南坡东端博风板：低端落南主天沟东段内墙顶 7.350（z4.02），高端屋脊 9.850。")),n.add(St(In([i,rt,w(s)],[i,C(i,M),w(M)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡西博风板（x−0.72，截断段）","深色木博风板","北坡西端博风板：低端随屋面截断线落 z9.82（标高 9.568），高端屋脊 9.850。")),n.add(St(In([o,rt,w(s)],[o,ut,w(lt)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡东博风板（x18.52）","深色木博风板","北坡东端博风板：低端落北天沟东段内墙顶 7.350（z14.38），高端屋脊 9.850。"));const ot=[{ax:u.x1,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋西南博风板",desc:"披屋西南博风板：檐口（x1.38，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x2,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋东南博风板",desc:"披屋东南博风板：檐口（x7.92，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x1,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋西北博风板",desc:"披屋西北博风板：檐口（x1.38，z3.78）→ 屋脊端（x4.65，z7.05）。"},{ax:u.x2,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋东北博风板",desc:"披屋东北博风板：檐口（x7.92，z3.78）→ 屋脊端（x4.65，z7.05）。"}];for(const O of ot)n.add(St(In([O.ax,c,w(O.az)],[O.bx,O.by,w(O.bz)],r(16),t.dark,r(12)),O.name,"深色木博风板",O.desc));n.add(St(In([i,a+r(5),w(s)],[o,a+r(5),w(s)],r(16),t.roofEdge),"阁楼 · 屋脊 · 主屋脊","金属屋脊压顶","主屋顶屋脊梁：x−0.72~18.52，z9.22，标高约 10.000。")),n.add(St(In([u.ridgeX,u.ridgeY1+r(1.5),w(u.ridgeZ1)],[u.ridgeX,u.ridgeY2+r(1.5),w(u.ridgeZ2)],r(10),t.roofEdge,r(6)),"阁楼 · 屋脊 · 披屋屋脊","金属屋脊压顶 100×60mm","披屋屋脊压顶：沿屋面脊线设置，中心高出屋面15mm，截面100×60mm；与四坡水平屋脊留10mm横向净距。")),n.add(St(In([p,x+r(1.5),w(m)],[p,x+r(1.5),w(_)],r(12),t.roofEdge,r(6)),"阁楼 · 屋脊 · 四坡屋脊（水平段）","金属屋脊压顶 120×60mm","四坡水平屋脊压顶：x4.77，z3.27~7.17；中心高出屋面15mm，截面120×60mm；与披屋屋脊相邻但不重叠。")),n.add(St(In([p,x+r(1.5),w(_)],[p,a+r(1.5),w(s)],r(12),t.roofEdge,r(6)),"阁楼 · 屋脊 · 四坡屋脊（斜段）","金属屋脊压顶 120×60mm","四坡斜屋脊压顶：x4.77，z7.17~9.22；与水平段采用同一120×60mm截面，连续接至主屋脊。"));const K=[{ax:p,az:_,ay:x,bx:r(792),bz:Pe,by:c,name:"阁楼 · 屋脊 · 四坡东南斜脊"},{ax:p,az:_,ay:x,bx:r(162),bz:Pe,by:c,name:"阁楼 · 屋脊 · 四坡西南斜脊"},{ax:p,az:m,ay:x,bx:r(792),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡东北斜脊"},{ax:p,az:m,ay:x,bx:r(162),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡西北斜脊"}];for(const O of K)n.add(St(In([O.ax,O.ay+r(8),w(O.az)],[O.bx,O.by+r(8),w(O.bz)],r(14),t.roofEdge,r(10)),O.name,"金属屋脊压顶",`四坡斜脊压顶（${O.name}）：盖住对角斜梁穿透。`));const Q=(O,it,et,dt)=>n.add(In([O,dt,w(et)],[it,dt,w(et)],r(2.2),t.roofEdge,r(3.5))),xt=(O,it,et,dt,Dt)=>n.add(In([O,it,w(Dt)],[et,dt,w(Dt)],r(2.2),t.roofEdge,r(3.5))),nt=O=>c+(x-c)*(O-Pe)/(_-Pe),at=O=>{const it=(O-Pe)/(_-Pe);return[r(162)+(p-r(162))*it,r(792)-(r(792)-p)*it]},Rt=O=>c+(x-c)*(O-r(12))/(m-r(12)),Xt=O=>{const it=(O-r(12))/(m-r(12));return[r(162)+(p-r(162))*it,r(792)-(r(792)-p)*it]},N=O=>x+(a-x)*(O-_)/(s-_),B=O=>a+(Ae+r(66.5)-a)*(O-s)/(r(1312)-s),Y=O=>a+(Ae+r(66.5)-a)*(O-s)/(r(1322)-s),st=O=>Ae+r(66.5)+(r(735)-(Ae+r(66.5)))*(O-r(1322))/(r(1432)-r(1322));for(let O=1;O<27;O+=1){const it=O/27,et=s+(Pe-s)*it,dt=Kn(et)+r(3.5);if(Q(i,r(162),et,dt),Q(r(792),o,et,dt),et<_){const[Dt,Ft]=at(et);Q(Dt,Ft,et,nt(et)+r(3.5))}else if(et>_){const Dt=Kn(et)+r(3.5),Ft=N(et)+r(3.5);xt(r(162),Dt,p,Ft,et),xt(p,Ft,r(792),Dt,et)}}for(let O=1;O<9;O+=1){const it=r(12)+(m-r(12))*O/9,[et,dt]=Xt(it);Q(et,dt,it,Rt(it)+r(3.5))}for(let O=1;O<27;O+=1){const it=O/27,et=s+(Ei-s)*it,dt=Kn(et)+r(3.5);if(et<=r(1322)){const Ft=et>M?r(78):i,I=B(et)+(Y(et)-B(et))*(Ft-i)/(r(522)-i);xt(Ft,I+r(3.5),r(522),Y(et)+r(3.5),et)}else et<=r(1432)&&Q(r(438),r(522),et,st(et)+r(3.5));const Dt=r(522);et<h?Q(Dt,o,et,dt):(Q(Dt,l,et,dt),Q(d,o,et,dt))}}function wv(n,t){const e=r(2),i=new Map,o=_=>Kn(Math.max(Pe,Math.min(Ei,_))),s=(_,x,g,f,v=[],b=!0)=>{const M=[x,g];for(let y=x+r(20);y<g;y+=r(20))M.push(y);for(const y of[jn,iu.ridgeZ1])y>x&&y<g&&M.push(y);M.sort((y,S)=>y-S);const A=new Mn;A.moveTo(0,0),A.lineTo(g-x,0);for(let y=M.length-1;y>=0;y-=1){const S=M[y];A.lineTo(S-x,Math.max(r(4),f(S)-_e-e))}A.closePath();const T=y=>{const S=y.bottom||0,D=y.z-y.width/2,z=y.z+y.width/2,L=Math.min(f(D),f(z))-_e-e;return Math.min(y.height,L-S)},C=v.filter(y=>{const S=y.z-y.width/2,D=y.z+y.width/2,z=y.bottom||0,L=T(y),F=Number.isFinite(S)&&Number.isFinite(D)&&Number.isFinite(z)&&Number.isFinite(y.height)&&y.width>0&&y.height>0&&S>=x-1e-6&&D<=g+1e-6&&L>=r(10);return F||console.warn("[house] Skip attic opening outside wall/roof profile:",y),F});for(const y of C){const S=y.z-y.width/2-x,D=y.z+y.width/2-x,z=y.bottom||0,L=z+T(y),F=new qs;F.moveTo(S,z),F.lineTo(S,L),F.lineTo(D,L),F.lineTo(D,z),F.closePath(),A.holes.push(F)}const R=new Z(new ei(A,{depth:r(20),bevelEnabled:!1}),t.wall);R.rotation.y=Math.PI/2,R.position.set(_-r(10),_e,w(x)),R.castShadow=!0,R.receiveShadow=!0,n.add(R),di(R,{category:"wall",name:"阁楼 · 墙 · x"+_.toFixed(2)+" · z"+x.toFixed(2)+"~"+g.toFixed(2),room:"阁楼墙体",floor:"阁楼",material:"现浇混凝土墙",desc:"阁楼斜顶墙体，x="+_.toFixed(2)+"m，z="+x.toFixed(2)+"~"+g.toFixed(2)+"m，按屋面坡度收头。"});for(const y of C){const S=T(y);let D;if(y.kind==="opening")continue;y.kind==="vent"?D=Kh(t,y.width,S):y.kind==="door"?D=Yh(t,y.width,S):y.kind==="glassdoor"?D=Qh(t,y.width,S):y.kind==="securitydoor"?D=tu(t,y.width,S):D=_l(t,{...y,height:S});const z=Math.min(.0125,r(20)/2-.1075);D.position.set(_+(b?z:-z),_e+(y.bottom||0)+S/2,w(y.z)),D.rotation.y=b?Math.PI/2:-Math.PI/2,n.add(D),eu(D,{...y,width:y.width,height:S,code:y.code},{floor:"阁楼",room:"阁楼山墙"},i)}};Hi(t,n,r(162),r(522),r(1312),_e,r(32),[],!0,t.wall,r(20));const a=(_,x,g,f)=>v=>x+(f-x)*(v-_)/(g-_),c=_=>_+Wr+e-r(1),l=r(922),d=c(Je),h=r(1442),u=c(r(735));s(r(12),r(402),r(922),a(r(402),c(r(735)),r(922),c(Je)),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"西山墙",code:"BY1"}],!1),s(r(162),r(922),r(1312),a(r(922),c(Je),r(1312),c(Ae+r(66.5))),[{z:r(1057),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"轴线②山墙",code:"BY2"}],!1),s(r(1792),r(402),r(922),a(r(402),c(r(735)),r(922),c(Je)),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙南坡",code:"BY3"}],!0),s(r(1792),l,h,a(l,d,h,u),[{z:r(1060),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙北坡",code:"BY4"}],!0),s(r(712),l,h,a(l,d,h,u)),s(r(982),l,h,a(l,d,h,u)),s(r(1312),l,h,a(l,d,h,u)),s(r(522),r(1312),r(1432),a(r(1312),c(Ae+r(66.5)),r(1432),c(r(735))));const p=o(r(922))+Wr-_e-r(16);Hi(t,n,r(12),r(162),r(922),_e,p,[],!0,t.wall,r(20)),Hi(t,n,r(162),r(522),r(922),_e,p,[{x:r(462),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20)),Hi(t,n,r(522),r(982),r(922),_e,p,[{x:r(767),width:r(90),height:r(220),bottom:0,kind:"door"}],!0,t.wall,r(20)),Hi(t,n,r(982),r(1312),r(922),_e,p,[{x:r(1147),width:r(180),height:r(120),bottom:r(75),kind:"vent",room:"F线屋脊墙",code:"BY5"}],!0,t.wall,r(20)),Hi(t,n,r(1312),r(1792),r(922),_e,p,[{x:r(1552),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20));const m=(o(r(442))+Wr-_e-r(1))*.5;Hi(t,n,r(792),r(1312),r(442),_e,m,[],!1,t.wall,r(20))}function Sv(n,t){const i=(o,s,a,c)=>n.add(Bt(s-o,.45,c-a,t.plinth,(o+s)/2,-.225,w((a+c)/2)));i(1.02,1.62,0,4.02),i(-.48,.12,4.02,9.22),i(1.02,1.62,9.22,13.12),i(1.62,5.22,13.12,13.72),i(4.62,5.22,13.12,14.32),i(5.22,9.82,14.32,14.92),i(13.12,18.04,14.32,14.92),i(18.04,18.64,2.92,14.44)}function bv(){const n=new Tt;n.name="PDFVilla",n.position.set(-hx/2,0,-Xh/2);const t=cv(),e=new Tt,i=new Tt,o=new Tt,s=new Tt;e.name="ExteriorFloor1",i.name="ExteriorFloor2",o.name="IntegratedRoof",s.name="AtticShell";const a=r(2);Fr(e,t,ev,0,de-a,!0),Fr(e,t,nv,0,de-a,!1),vv(e,t),Sv(e,t),Fr(i,t,iv,de,_e-de-a,!0),Fr(i,t,ov,de,_e-de-a,!1),Mv(i,t),yv(o,t),wv(s,t);const c=new Tt;c.name="Gutters";for(const u of[...o.children])u.userData.tag&&String(u.userData.tag.name).includes("天沟")&&(o.remove(u),c.add(u));o.position.y+=Wr;const l=tv(t);n.add(e,i,s,o,c,l.floor1,l.floor2,l.attic);const{lighting:d,...h}=l;return n.userData.layers={exterior1:e,exterior2:i,atticShell:s,roof:o,gutters:c,...h},n.userData.lighting=d,n.traverse(u=>{u.isMesh&&(u.castShadow=!u.userData.tagbox&&!u.userData.noShadow&&!u.material.transparent,u.receiveShadow=!0)}),n}function Ev(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),s={},a={},c=n[0].morphTargetsRelative,l=new $e;let d=0;for(let h=0;h<n.length;++h){const u=n[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!o.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,m,h),d+=m}}if(e){let h=0;const u=[];for(let p=0;p<n.length;++p){const m=n[p].index;for(let _=0;_<m.count;++_)u.push(m.getX(_)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Xd(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){const m=[];for(let x=0;x<a[h].length;++x)m.push(a[h][x][p]);const _=Xd(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Xd(n){let t,e,i,o=-1,s=0;for(let d=0;d<n.length;++d){const h=n[d];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),c=new Fn(a,e,i);let l=0;for(let d=0;d<n.length;++d){const h=n[d];if(h.isInterleavedBufferAttribute){const u=l/e;for(let p=0,m=h.count;p<m;p++)for(let _=0;_<e;_++){const x=h.getComponent(p,_);c.setComponent(p+u,_,x)}}else a.set(h.array,l);l+=h.count*e}return o!==void 0&&(c.gpuType=o),c}const ou=["28501","28521","28504","28524","28505","28525","28506","28526","28507","28527"],Tv=.285,Av=.075,co={"finish-ivory-brick":{label:"米白小砖 145×45",width:.145,height:.045,kind:"brick"},"finish-sand-rib":{label:"暖米横纹板",width:.6,height:.18,kind:"sand"},"finish-charcoal-stone":{label:"炭灰粗纹石材",width:.3,height:.9,kind:"stone"},"finish-blue-rib":{label:"蓝灰细纹板",width:.6,height:.12,kind:"blue"}},Cv=[...ou,...Object.keys(co)];function Rv(n){const t=document.createElement("canvas");t.width=512;const e={brick:.145/.045,sand:.6/.18,stone:.3/.9,blue:.6/.12}[n];t.height=Math.round(t.width/e);const i=t.getContext("2d");let o={brick:14501,sand:22031,stone:33017,blue:44021}[n];const s=()=>(o=o*16807%2147483647,(o-1)/2147483646);i.scale(1,t.height/256);const a={brick:"#e9e6dc",sand:"#bca17d",stone:"#343638",blue:"#687985"}[n];if(i.fillStyle=a,i.fillRect(0,0,512,256),n==="brick"){for(let l=0;l<256;l+=256)i.fillStyle="#c9c7bf",i.fillRect(0,l,512,8),i.fillStyle="#f5f2e9",i.fillRect(5,l+5,502,246),i.fillStyle="#e6e3d9",i.fillRect(5,l+5,502,3);i.strokeStyle="rgba(130,128,119,.42)",i.lineWidth=5,i.strokeRect(2.5,2.5,507,251);for(let l=0;l<9e3;l++){const d=s()>.5?255:105;i.fillStyle=`rgba(${d},${d},${d},${.025+s()*.07})`,i.fillRect(s()*512,s()*256,1+s()*3,1+s()*2)}}else if(n==="sand"||n==="blue"){const l=n==="sand"?22:9;for(let d=0;d<256;d+=l)i.fillStyle=n==="sand"?"rgba(71,55,37,.25)":"rgba(24,37,46,.32)",i.fillRect(0,d,512,n==="sand"?3:1.5),i.fillStyle=n==="sand"?"rgba(255,238,208,.28)":"rgba(220,232,238,.22)",i.fillRect(0,d+(n==="sand"?3:1.5),512,n==="sand"?2:1.5);for(let d=0;d<11e3;d++){const h=.018+s()*.055;i.fillStyle=s()>.5?`rgba(255,255,255,${h})`:`rgba(20,25,28,${h})`,i.fillRect(s()*512,s()*256,1+s()*8,1)}}else{for(let l=0;l<18e3;l++){const d=.025+s()*.16;i.fillStyle=s()>.53?`rgba(205,205,198,${d})`:`rgba(0,0,0,${d})`;const h=s()*512,u=s()*256;i.beginPath(),i.ellipse(h,u,1+s()*5,1+s()*3,s()*Math.PI,0,Math.PI*2),i.fill()}for(let l=0;l<34;l++){i.strokeStyle=`rgba(180,180,174,${.025+s()*.08})`,i.lineWidth=1+s()*2;const d=s()*256;i.beginPath(),i.moveTo(0,d),i.lineTo(512,d+(s()-.5)*20),i.stroke()}}const c=new On(t);return c.colorSpace=Le,c.wrapS=c.wrapT=vn,c.anisotropy=16,c}const Go=[{id:"full",factor:1,label:"整面墙",help:"点击外墙即整面铺贴所选型号；同型号同模式再点一次取消。"},{id:"half",factor:.5,label:"半高墙",help:"点击外墙自底部铺贴 1/2 墙高；同型号同模式再点一次取消。"},{id:"quarter",factor:.25,label:"¼高墙",help:"点击外墙自底部铺贴 1/4 墙高；同型号同模式再点一次取消。"},{id:"drag",factor:0,label:"局部框选",help:"在外墙按住左键拖拽框选更换区域；门窗会自动避让。"}];function Pv({renderer:n,camera:t,controls:e,layers:i,setView:o,showToast:s,requestRender:a=()=>{}}){const c=n.domElement,l=new Kl,d=new Ct,h=new Zl,u=new Map,p=new Map,m=new Map,_=new Map,x=[],g=document.querySelector("#cladding-toggle"),f=document.querySelector("#cladding-controls"),v=document.querySelector("#cladding-models"),b=document.querySelector("#cladding-modes"),M=document.querySelector("#cladding-help"),A=document.querySelector("#cladding-history"),T=document.querySelector("#cladding-version-count");let C=!1,R=ou[0],y="full",S=null,D=null,z=null,L=null,F={currentId:null,versions:[]};function X(H,G,gt=!1){const Pt=h.load(`/textures/cladding/${H}_${G}.jpg`);return Pt.wrapS=Pt.wrapT=vn,Pt.repeat.set(1/Tv,1/Av),Pt.anisotropy=Math.min(16,n.capabilities.getMaxAnisotropy()),gt&&(Pt.colorSpace=Le),Pt}function W(H){if(!u.has(H)){const G=co[H];if(G){const gt=Rv(G.kind);gt.repeat.set(1/G.width,1/G.height);const Pt=gt.clone();Pt.colorSpace=Ai,u.set(H,new wt({map:gt,roughness:G.kind==="stone"?.96:.88,metalness:.015,bumpMap:Pt,bumpScale:G.kind==="brick"?.012:.018,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}else u.set(H,new wt({map:X(H,"color",!0),normalMap:X(H,"normal"),normalScale:new Ct(.42,.42),roughnessMap:X(H,"roughness"),roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}return u.get(H)}function V(H){if(H.userData.claddingKey)return H.userData.claddingKey;H.updateWorldMatrix(!0,!1);const G=H.getWorldPosition(new U),gt=new ni().setFromQuaternion(H.getWorldQuaternion(new Ii)),{length:Pt,height:At}=H.userData.facadeInfo,It=[G.x,G.y,G.z,gt.y,Pt,At].map(kt=>Math.round(kt*1e3)).join(":");return H.userData.claddingKey=It,It}for(const H of[i.exterior1,i.exterior2])H.traverse(G=>{G.userData.facadeInfo&&p.set(V(G),G)});function j(H){return H.userData.tag?.name||"外墙"}function rt(H,G=!1){const{x1:gt,x2:Pt,y1:At,y2:It,facade:kt}=H,$=new Mn;if($.moveTo(gt,At),$.lineTo(Pt,At),$.lineTo(Pt,It),$.lineTo(gt,It),$.closePath(),G)for(const Lt of kt.userData.facadeInfo.openings){const Ot=Lt.u-Lt.width/2,Gt=Lt.u+Lt.width/2,vt=Lt.bottom||0,mt=vt+Lt.height,zt=Math.max(gt,Ot),Wt=Math.min(Pt,Gt),$t=Math.max(At,vt),te=Math.min(It,mt);if(Wt-zt>.005&&te-$t>.005){const ge=new qs;ge.moveTo(zt,$t),ge.lineTo(zt,te),ge.lineTo(Wt,te),ge.lineTo(Wt,$t),ge.closePath(),$.holes.push(ge)}}return $}function ut(H,G){const{length:gt,height:Pt}=H.userData.facadeInfo,At=Go.find(It=>It.id===G)?.factor??1;return{facade:H,x1:-gt/2,x2:gt/2,y1:0,y2:Pt*At}}function J(H,G,gt){const Pt=new Zi(rt(H,!0)),At=new Z(Pt,W(G));return At.position.z=gt,At.castShadow=!1,At.receiveShadow=!0,At.userData.facade=H.facade,At.userData.isCladding=!0,At.userData.model=G,At.name=`Cladding_${G}`,H.facade.add(At),At}function ft(H,G,gt){const{length:Pt,thickness:At,openings:It}=H.userData.facadeInfo,kt=.012,$=[],Lt=(mt,zt,Wt,$t,te,ge,ve)=>{const Re=new yn(mt,zt),Ye=Re.attributes.position,mi=Re.attributes.uv;for(let Xn=0;Xn<mi.count;Xn+=1)mi.setXY(Xn,Ye.getX(Xn),Ye.getY(Xn));Re.rotateX(ge),Re.rotateY(ve),Re.translate(Wt,$t,te),$.push(Re)};Lt(At,G,Pt/2+kt,G/2,0,0,Math.PI/2),Lt(At,G,-Pt/2-kt,G/2,0,0,-Math.PI/2);let Ot=-Pt/2;const Gt=It.filter(mt=>(mt.bottom||0)<G-.001&&(mt.bottom||0)+mt.height>G+.001).sort((mt,zt)=>mt.u-zt.u);for(const mt of Gt){const zt=mt.u-mt.width/2,Wt=mt.u+mt.width/2;zt>Ot&&Lt(zt-Ot,At,(Ot+zt)/2,G+kt,0,-Math.PI/2,0),Ot=Wt}Ot<Pt/2&&Lt(Pt/2-Ot,At,(Ot+Pt/2)/2,G+kt,0,-Math.PI/2,0);for(const mt of It){const zt=mt.u-mt.width/2,Wt=mt.u+mt.width/2,$t=mt.bottom||0,te=$t+mt.height,ge=Math.max(0,$t),ve=Math.min(G,te);if(ve-ge<=.005)continue;const Re=(ge+ve)/2;Lt(At,ve-ge,zt+kt,Re,0,0,Math.PI/2),Lt(At,ve-ge,Wt-kt,Re,0,0,-Math.PI/2),te<=G+.001&&Lt(mt.width,At,mt.u,te-kt,0,Math.PI/2,0),$t>0&&Lt(mt.width,At,mt.u,$t+kt,0,-Math.PI/2,0)}const vt=new Z(Ev($),W(gt));for(const mt of $)mt.dispose();return vt.castShadow=!1,vt.receiveShadow=!0,vt.userData.facade=H,vt.userData.isCladding=!0,vt.name=`CladdingSides_${gt}`,H.add(vt),vt}function lt(H){return H.userData.facadeInfo.thickness/2+.012}function St(H,G){return H.userData.facadeInfo.thickness/2+.016+G*15e-5}function ot(H){H.parent?.remove(H),H.geometry.dispose()}function K(H){const G=_.get(H);G&&(ot(G.front),ot(G.sides),_.delete(H));const gt=m.get(H),Pt=p.get(H);if(!gt||!Pt)return;const At=ut(Pt,gt.mode),It=J(At,gt.model,lt(Pt)),kt=ft(Pt,At.y2,gt.model);_.set(H,{front:It,sides:kt})}function Q(){for(const H of _.values())ot(H.front),ot(H.sides);_.clear(),m.clear();for(const H of x)ot(H.mesh);x.length=0}function xt(){D&&(D.parent?.remove(D),D.geometry.dispose(),D.material.dispose(),D=null)}function nt(H){if(xt(),!H)return;const G=new Zi(rt(H)),gt=new fs({color:5625533,transparent:!0,opacity:.36,side:Ke,depthTest:!1,depthWrite:!1});D=new Z(G,gt),D.position.z=H.facade.userData.facadeInfo.thickness/2+.045,D.renderOrder=20,H.facade.add(D),a()}const at=H=>Math.round(H*1e4)/1e4;function Rt(){return{walls:Object.fromEntries([...m].map(([H,G])=>[H,{model:G.model,mode:G.mode}])),patches:x.map(({data:H})=>({facade:H.facade,model:H.model,x1:at(H.x1),x2:at(H.x2),y1:at(H.y1),y2:at(H.y2)}))}}function Xt(H){const G={full:0,half:0,quarter:0};for(const At of Object.values(H.walls))G[At.mode]+=1;const gt=[];G.full&&gt.push(`整面×${G.full}`),G.half&&gt.push(`半高×${G.half}`),G.quarter&&gt.push("¼高×"+G.quarter),H.patches.length&&gt.push(`局部×${H.patches.length}`);const Pt=[...new Set([...Object.values(H.walls).map(At=>At.model),...H.patches.map(At=>At.model)])];return Pt.length&&gt.push(Pt.join("/")),gt.join(" · ")||"空白"}function N(H){Q();for(const[G,gt]of Object.entries(H.walls||{}))!p.get(G)||!Go.some(At=>At.id===gt.mode&&At.id!=="drag")||(m.set(G,{model:gt.model,mode:gt.mode}),K(G));for(const G of H.patches||[]){const gt=p.get(G.facade);if(!gt)continue;const Pt={facade:G.facade,model:G.model,x1:G.x1,x2:G.x2,y1:G.y1,y2:G.y2},At=J({facade:gt,...Pt},G.model,St(gt,x.length));x.push({mesh:At,data:Pt})}a()}let B=Promise.resolve();function Y(H,G){const gt=()=>fetch(`/api/cladding${H}`,G).then(Pt=>{if(!Pt.ok)throw new Error(`HTTP ${Pt.status}`);return Pt.json()});return B=B.catch(()=>{}).then(gt),B}function st(){if(T.textContent=String(F.versions.length),A.textContent="",!F.versions.length){const H=document.createElement("p");H.className="control-help",H.textContent="暂无历史版本，修改后自动保存。",A.appendChild(H);return}for(const H of[...F.versions].reverse()){const G=document.createElement("div");G.className=`cladding-version${H.id===F.currentId?" current":""}`;const gt=document.createElement("div");gt.className="cv-info";const Pt=document.createElement("span");Pt.className="cv-title";const At=new Date(H.createdAt),It=$=>String($).padStart(2,"0");Pt.textContent=`#${H.id} · ${It(At.getMonth()+1)}-${It(At.getDate())} ${It(At.getHours())}:${It(At.getMinutes())}`;const kt=document.createElement("span");if(kt.className="cv-label",kt.textContent=H.label||Xt(H.state),gt.append(Pt,kt),G.appendChild(gt),H.id===F.currentId){const $=document.createElement("span");$.className="cv-current",$.textContent="当前",G.appendChild($)}else G.title="点击切换到该版本";G.addEventListener("click",()=>it(H.id)),A.appendChild(G)}}function O(){const H=Rt();Y("/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({state:H,label:Xt(H)})}).then(G=>{F=G,st()}).catch(()=>s("服务器保存失败，效果仅保留在本页"))}function it(H){const G=F.versions.find(gt=>gt.id===H);!G||H===F.currentId||(N(G.state),F.currentId=H,st(),s(`已切换到版本 #${H}`),Y("/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:H})}).then(gt=>{F=gt,st()}).catch(()=>s("服务器记录切换失败，本地已应用该版本")))}Y("/state").then(H=>{F=H;const G=H.versions.find(gt=>gt.id===H.currentId);G&&N(G.state),st()}).catch(()=>st());function et(H){for(let G=H;G;G=G.parent)if(!G.visible)return!1;return!0}function dt(H){const G=c.getBoundingClientRect();return d.set((H.clientX-G.left)/G.width*2-1,-((H.clientY-G.top)/G.height)*2+1),l.setFromCamera(d,t),l.intersectObjects([i.exterior1,i.exterior2],!0).find(Pt=>Pt.object.userData.facade&&et(Pt.object))}function Dt(H){if(!S||!H||H.object.userData.facade!==S.facade)return;const G=S.facade.worldToLocal(H.point.clone()),{length:gt,height:Pt}=S.facade.userData.facadeInfo,At=Gn.clamp(G.x,-gt/2,gt/2),It=Gn.clamp(G.y,0,Pt);S.x1=Math.min(S.startX,At),S.x2=Math.max(S.startX,At),S.y1=Math.min(S.startY,It),S.y2=Math.max(S.startY,It),nt(S)}function Ft(H){const G=V(H),gt=m.get(G),Pt=Go.find(At=>At.id===y)?.label||"";gt&&gt.model===R&&gt.mode===y?(m.delete(G),K(G),s(`已取消 ${j(H)} 的装修`)):(m.set(G,{model:R,mode:y}),K(G),s(`${j(H)} · ${Pt} · ${R}`)),xt(),z=null,O(),a()}function I(H){const{facade:G,x1:gt,x2:Pt,y1:At,y2:It}=H;if(Pt-gt<.035||It-At<.035)return;const kt={facade:V(G),model:R,x1:gt,x2:Pt,y1:At,y2:It},$=J(H,R,St(G,x.length));x.push({mesh:$,data:kt}),s(`已应用 ${co[R]?.label||R} 外墙饰面`),O(),a()}function E(H){if(!C||H.button!==0)return;if(y!=="drag"){L={x:H.clientX,y:H.clientY,moved:!1};return}const G=dt(H);if(!G)return;const gt=G.object.userData.facade,Pt=gt.worldToLocal(G.point.clone()),{length:At,height:It}=gt.userData.facadeInfo,kt=Gn.clamp(Pt.x,-At/2,At/2),$=Gn.clamp(Pt.y,0,It);S={facade:gt,startX:kt,startY:$,x1:kt,x2:kt,y1:$,y2:$,pointerId:H.pointerId},e.enabled=!1,c.setPointerCapture(H.pointerId),nt(S),H.preventDefault(),H.stopImmediatePropagation()}function q(H){if(!C)return;if(y==="drag"){if(!S)return;Dt(dt(H)),H.preventDefault(),H.stopImmediatePropagation();return}if(L){Math.hypot(H.clientX-L.x,H.clientY-L.y)>6&&(L.moved=!0,xt());return}const G=dt(H),gt=G?V(G.object.userData.facade):null;gt!==z&&(z=gt,nt(G?ut(G.object.userData.facade,y):null))}function ct(H,G){S&&(G&&(Dt(dt(H)),I(S)),xt(),c.hasPointerCapture(S.pointerId)&&c.releasePointerCapture(S.pointerId),S=null,e.enabled=!0,H.preventDefault(),H.stopImmediatePropagation())}function bt(H){if(C){if(y==="drag"){ct(H,!0);return}if(L&&!L.moved&&H.button===0){const G=dt(H);G&&Ft(G.object.userData.facade)}L=null}}function _t(H){if(y==="drag"){ct(H,!1);return}L=null,xt()}function Vt(){Q(),O(),a(),s("已清除全部外墙装修")}function Nt(H){y=H,S&&ct({preventDefault(){},stopImmediatePropagation(){}},!1),L=null,z=null,xt(),b.querySelectorAll(".cladding-mode").forEach(G=>{G.classList.toggle("active",G.dataset.mode===H)}),M.textContent=Go.find(G=>G.id===H)?.help||"",a()}function qt(H){C=typeof H=="boolean"?H:!C,C&&o("hero"),xt(),S=null,L=null,z=null,e.enabled=!0,f.hidden=!C,document.querySelector("#environment-controls").hidden=C,document.querySelector("#display-controls").hidden=C,g.classList.toggle("active",C),g.querySelector("span").textContent=C?"完成外墙装修":"外墙装修",c.style.cursor=C?y==="drag"?"crosshair":"pointer":"grab",C&&s(M.textContent)}for(const H of Go){const G=document.createElement("button");G.className=`cladding-mode${H.id===y?" active":""}`,G.dataset.mode=H.id,G.textContent=H.label,G.addEventListener("click",()=>{Nt(H.id),c.style.cursor=C?H.id==="drag"?"crosshair":"pointer":"grab"}),b.appendChild(G)}M.textContent=Go[0].help;for(const H of Cv){const G=document.createElement("button");G.className=`cladding-model${H===R?" active":""}`,G.dataset.model=H,co[H]?G.innerHTML=`<span class="cladding-swatch swatch-${co[H].kind}" aria-hidden="true"></span><span>${co[H].label}</span>`:G.innerHTML=`<img src="/textures/cladding/${H}_color.jpg" alt="丹霞石 ${H}"><span>${H}</span>`,G.addEventListener("click",()=>{R=H,v.querySelectorAll(".cladding-model").forEach(Pt=>Pt.classList.toggle("active",Pt.dataset.model===H));const gt=co[H]?.label||H;s(`已选择 ${gt}，${y==="drag"?"请在外墙框选区域":"点击外墙应用"}`)}),v.appendChild(G)}return g.addEventListener("click",()=>qt()),document.querySelector("#clear-cladding").addEventListener("click",Vt),c.addEventListener("pointerdown",E,{capture:!0}),c.addEventListener("pointermove",q,{capture:!0}),c.addEventListener("pointerup",bt,{capture:!0}),c.addEventListener("pointercancel",_t,{capture:!0}),c.addEventListener("pointerleave",()=>{z=null,xt()}),window.addEventListener("keydown",H=>{H.key==="Escape"&&C&&qt(!1)}),{toggle:qt,clearPatches:Vt,isActive:()=>C}}class ha extends Z{constructor(){const t=ha.SkyShader,e=new Li({name:t.name,uniforms:xh.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:pn,depthWrite:!1});super(new De(1,1,1),e),this.isSky=!0}}ha.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},up:{value:new U(0,1,0)}},vertexShader:`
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

		}`};const Dv=n=>Math.min(1,Math.max(0,n)),pc=(n,t,e)=>{const i=Dv((e-n)/(t-n));return i*i*(3-2*i)};function Iv(n){const t=(n%24+24)%24,e=Math.floor(t),i=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Lv(){const t=new Float32Array(2700);let e=20261116;const i=()=>(e=e*16807%2147483647,(e-1)/2147483646);for(let c=0;c<900;c+=1){const l=i()*Math.PI*2,d=Math.acos(i()*.96),h=118+i()*10;t[c*3]=Math.sin(d)*Math.cos(l)*h,t[c*3+1]=Math.cos(d)*h+2,t[c*3+2]=Math.sin(d)*Math.sin(l)*h}const o=new $e;o.setAttribute("position",new Fn(t,3));const s=new Sh({color:14674431,size:.42,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),a=new gp(o,s);return a.visible=!1,a.frustumCulled=!1,a}function Uv({scene:n,renderer:t,sun:e,hemisphere:i,fill:o,lighting:s,onUpdate:a}){const c={hours:10.5,auto:!1,secondsPerDay:120,dayFactor:1,elevation:1,lampLevel:0,sunScale:1},l=new U(0,1.6,0),d=new U,h=new ha;h.scale.setScalar(180),h.material.uniforms.sunPosition.value.set(0,1,0),n.add(h);const u=new Yt(660260),p=Lv();n.add(p);const m=new Jl(9417446,0);m.position.set(-18,26,-12),n.add(m);const _=new fl(t),x=new yh;let g=null,f=-100;const v=new Yt,b=new Yt,M=new Yt(14479103),A=new Yt(16761492),T=new Yt(2570588),C=new Yt(6778971),R=new Yt(1449256),y=new Yt(16755553),S=new Yt(16774111),D=new Yt(13228242),z=new Yt(14199171),L=new Yt(1252398),F=new Yt(12901608),X=new Yt(10466520);function W(){x.add(h);const j=_.fromScene(x,.02,1,400);n.add(h),g&&g.dispose(),g=j,n.environment=j.texture,f=c.hours}function V(j){const rt=(c.hours-6)/24*Math.PI*2,ut=Math.sin(rt),J=Math.cos(rt);d.set(J*.9,ut,.45).normalize(),c.elevation=ut;const ft=pc(-.06,.22,ut);c.dayFactor=ft;const lt=1-pc(.04,.52,Math.max(ut,0));c.warm=lt;const St=1-ft;e.position.copy(d).multiplyScalar(46).add(l),e.target.position.copy(l),e.target.updateMatrixWorld(),e.intensity=ft*3.2*c.sunScale,e.color.copy(v.copy(y).lerp(S,pc(.02,.55,ut))),m.intensity=St*.5,m.position.copy(d).multiplyScalar(-38),m.position.y=Math.max(18,-d.y*38);const ot=h.material.uniforms;ot.sunPosition.value.copy(d),ot.turbidity.value=4.5,ot.rayleigh.value=1.5+lt*1.2,ot.mieCoefficient.value=.004+lt*.035,ot.mieDirectionalG.value=.8+lt*.16,h.visible=ft>.015,n.background=h.visible?null:u,p.visible=St>.05,p.material.opacity=St*.85,ft>.02&&Math.abs(c.hours-f)>.25&&W(),n.environmentIntensity=.1+ft*.7,i.color.copy(v.copy(T).lerp(M,ft).lerp(A,lt*ft*.55)),i.groundColor.copy(b.copy(R).lerp(C,ft)),i.intensity=.22+ft*.78,o.intensity=.12+ft*.4,o.color.copy(v.copy(F).lerp(X,St)),n.fog&&n.fog.color.copy(v.copy(L).lerp(D,ft).lerp(z,lt*ft*.65)),t.toneMappingExposure=.82+ft*.22;const K=ut<.14?1:0;if(c.lampLevel+=(K-c.lampLevel)*(1-Math.exp(-j*1.6)),s){s.material.emissiveIntensity=.12+c.lampLevel*2.6;for(const Q of s.lamps)Q.intensity=c.lampLevel*Q.userData.maxIntensity}a&&a(c)}return{state:c,update(j){c.auto&&(c.hours=(c.hours+j*24/c.secondsPerDay)%24),V(j)},setTime(j){c.hours=(j%24+24)%24,V(0)},setAuto(j){c.auto=j},setSpeed(j){c.secondsPerDay=j}}}const Nv=document.querySelector("#scene"),wn=new yh;wn.fog=new Hl(13360608,90,225);const mn=new Tn(32,window.innerWidth/window.innerHeight,.25,160);mn.position.set(23,10.5,27);const Ie=new W_({antialias:!0,preserveDrawingBuffer:!1});Ie.setSize(window.innerWidth,window.innerHeight);const su=(navigator.maxTouchPoints||0)>0||window.innerWidth<760,ru=su||(navigator.hardwareConcurrency||8)<=4||navigator.deviceMemory&&navigator.deviceMemory<=4,Fv=su?1.25:ru?1.5:2,au=()=>Math.min(window.devicePixelRatio||1,Fv);Ie.setPixelRatio(au());Ie.shadowMap.enabled=!0;Ie.shadowMap.autoUpdate=!0;Ie.shadowMap.type=Pl;Ie.toneMapping=Pi;Ie.outputColorSpace=Le;Nv.appendChild(Ie.domElement);rx(Ie);const Me=new q_(mn,Ie.domElement);Me.target.set(0,3.4,.8);Me.enableDamping=!0;Me.dampingFactor=.065;Me.minDistance=11;Me.maxDistance=48;Me.minPolarAngle=.2;Me.maxPolarAngle=Math.PI/2-.025;let xl=!0;function cn(){xl=!0}Me.addEventListener("change",cn);for(const n of["pointerdown","pointermove","wheel","touchstart","touchmove"])Ie.domElement.addEventListener(n,cn,{passive:!0});window.addEventListener("keydown",cn);Nh.onLoad=cn;const na=document.querySelector(".ui-layer");if(na)for(const n of["input","change","click"])na.addEventListener(n,cn);Me.autoRotateSpeed=.65;Me.update();const vl=new Qp(14479103,7828581,.95);wn.add(vl);const Sn=new Jl(16773859,3.2);Sn.position.set(-11,17,16);Sn.castShadow=!0;const qd=ru?1024:2048;Sn.shadow.mapSize.set(qd,qd);Sn.shadow.camera.left=-18;Sn.shadow.camera.right=18;Sn.shadow.camera.top=18;Sn.shadow.camera.bottom=-18;Sn.shadow.camera.near=1;Sn.shadow.camera.far=110;Sn.shadow.bias=-18e-5;Sn.shadow.normalBias=.018;Sn.shadow.radius=3;Sn.shadow.camera.updateProjectionMatrix();wn.add(Sn);const s0=new Jl(13359327,.32);s0.position.set(14,9,-12);wn.add(s0);const cu=new om(16774370,.25);wn.add(cu);const Ov=Un("grass_path_2",{repeat:[32,32],color:8690534,normalScale:.68,roughness:1}),ua=new Z(new yn(150,150),Ov);ua.rotation.x=-Math.PI/2;ua.position.y=-.46;ua.receiveShadow=!0;wn.add(ua);const zv=Un("concrete_floor_03",{repeat:[4,4],color:13157304,normalScale:.22,roughness:.92}),r0=new Z(new De(30,.09,7.78),zv);r0.position.set(0,-.45,1.33);r0.receiveShadow=!0;wn.add(r0);const ln=bv();wn.add(ln);const Bv=new Set(ln.userData.lighting.lamps);ln.traverse(n=>{(n.isPointLight||n.isSpotLight)&&!Bv.has(n)&&!n.userData.alwaysOn&&(n.userData.maxIntensity=n.intensity,ln.userData.lighting.lamps.push(n))});const Ml=[],lu=[],a0=[];ln.traverse(n=>{n.userData.update&&Ml.push(n.userData.update),n.userData.openingMotion&&lu.push(n.userData.openingMotion),n.userData.interactiveFan&&n.userData.rotor&&a0.push(n)});const c0=_x(),mc=new Kl,gc=new Ct;let kv=null;const go=document.querySelector("#furniture-panel"),Hv=document.querySelector("#fp-name"),Vv=document.querySelector("#fp-id"),Gv=document.querySelector("#fp-room"),Wv=document.querySelector("#fp-floor"),Xv=document.querySelector("#fp-dims"),qv=document.querySelector("#fp-material"),$v=document.querySelector("#fp-desc"),Qo=document.querySelector("#detail-view-toggle");Qo?.addEventListener("click",()=>{const n=Qo.getAttribute("aria-checked")!=="true";Qo.setAttribute("aria-checked",String(n)),n||cs(),fa()});Qo?.setAttribute("aria-checked","true");function $d(n){let t=n;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function du(n){!go||Qo?.getAttribute("aria-checked")!=="true"||(Hv.textContent=n.name,Vv.textContent=n.id,Gv.textContent=n.room||"—",Wv.textContent=n.floor||"—",Xv.textContent=`${(n.size.w*1e3).toFixed(0)} × ${(n.size.d*1e3).toFixed(0)} × ${(n.size.h*1e3).toFixed(0)} mm`,qv.textContent=n.material||"—",$v.textContent=n.desc||"—",go.classList.add("open"),go.setAttribute("aria-hidden","false"))}function cs(){go&&(go.classList.remove("open"),go.setAttribute("aria-hidden","true"))}function Zv(n){let t=n;for(;t;){if(t.userData&&t.userData.tag)return t;t=t.parent}return null}function jv(n){let t=n;for(;t&&t!==ln;){if(t.userData?.openLeafMotion)return t.userData.openLeafMotion;if(t.userData?.openingMotion)return t.userData.openingMotion;t=t.parent}return null}const ls=document.querySelector("#component-tree-panel"),l0=document.querySelector("#component-tree-toggle"),Jv=document.querySelector("#component-tree-close"),Or=document.querySelector("#component-tree-list"),hu=document.querySelector("#component-tree-filter"),Kv=document.querySelector("#component-tree-count"),uu=[{id:"furniture",label:"家具与设备"},{id:"opening",label:"门窗"},{id:"wall",label:"墙体"}],ia=c0.filter(n=>n.userData?.tag&&uu.some(t=>t.id===n.userData.tag.category)).map(n=>({piece:n,tag:n.userData.tag})).sort((n,t)=>{const e={一层:1,二层:2,阁楼:3,室外:4};return(e[n.tag.floor]||9)-(e[t.tag.floor]||9)||n.tag.name.localeCompare(t.tag.name,"zh-CN")}),fu="/api/cladding/scene-state";let pu=!1,Zd=Promise.resolve();function mu(n){const t=[n.category,n.floor,n.room,n.name].join("|");let e=2166136261;for(let i=0;i<t.length;i+=1)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return"c"+(e>>>0).toString(16).padStart(8,"0")}function Yv(){const n={};for(const{piece:i,tag:o}of ia){if(!o?.id)continue;const s={name:o.name,category:o.category,visible:i.visible},a=i.userData?.openingMotion;a?.getState&&(s.open=a.getState()),n[mu(o)]=s}const t=document.querySelector("#text-ui-toggle"),e=document.querySelector("#detail-view-toggle");return{components:n,settings:{textUiVisible:t?.getAttribute("aria-checked")==="true",detailViewEnabled:e?.getAttribute("aria-checked")!=="false"}}}function fa(){if(!pu)return;const n=Yv();Zd=Zd.catch(()=>{}).then(()=>fetch(fu+"/save",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",cache:"no-store",body:JSON.stringify(n)})).then(async t=>{if(!t.ok)throw new Error("HTTP "+t.status);if(!(await t.json())?.ok)throw new Error("服务端未确认保存")}).catch(t=>console.error("[scene-state] 保存交互状态失败：",t))}async function Qv(){try{const n=await fetch(fu+"/state",{cache:"no-store"});if(!n.ok)throw new Error("HTTP "+n.status);const t=await n.json(),e=t?.components||{},i=t?.settings||{};typeof i.textUiVisible=="boolean"&&(document.querySelector("#text-ui-toggle")?.setAttribute("aria-checked",String(i.textUiVisible)),na?.classList.toggle("text-ui-hidden",!i.textUiVisible)),typeof i.detailViewEnabled=="boolean"&&(Qo?.setAttribute("aria-checked",String(i.detailViewEnabled)),i.detailViewEnabled||cs());for(const{piece:o,tag:s}of ia){const a=e[mu(s)];a&&(typeof a.visible=="boolean"&&(o.visible=a.visible),Array.isArray(a.open)&&o.userData?.openingMotion?.restoreState&&o.userData.openingMotion.restoreState(a.open))}}catch(n){console.error("[scene-state] 读取交互状态失败：",n)}finally{pu=!0,pa(),cn()}}Qv();const _c=new Map,tM=n=>n?'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7" stroke="currentColor" stroke-width="1.6"/></svg>':'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A9.6 9.6 0 0 1 12 6c6.2 0 9.5 6 9.5 6a15.8 15.8 0 0 1-3.1 3.6M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.3 6 9.5 6c1.3 0 2.4-.3 3.4-.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';function gu(n){let t=n;for(;t&&t!==ln;){if(t.userData?.tag&&!t.visible)return!1;t=t.parent}return!0}function jd(n,t,e,i){const o=gu(e);n.innerHTML=tM(o),n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",(o?"隐藏 ":"显示 ")+i.name),n.title=o?"隐藏该组件":"显示该组件",t.classList.toggle("is-hidden",!o)}function pa(){if(!Or)return;const n=(hu?.value||"").trim().toLocaleLowerCase();Or.replaceChildren(),_c.clear(),Kv.textContent=ia.length+" 项";let t=0;for(const e of uu){const i=ia.filter(({tag:d})=>d.category!==e.id?!1:n?[d.name,d.floor,d.room,d.material,d.desc].filter(Boolean).join(" ").toLocaleLowerCase().includes(n):!0);if(n&&i.length===0)continue;const o=document.createElement("section");o.className="component-tree-group expanded";const s=document.createElement("button");s.type="button",s.className="component-tree-group-toggle",s.innerHTML='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m5 3 5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';const a=document.createElement("span");a.textContent=e.label;const c=document.createElement("span");c.className="component-tree-group-count",c.textContent=i.length+" 项",s.append(a,c);const l=document.createElement("div");l.className="component-tree-items",s.addEventListener("click",()=>o.classList.toggle("expanded")),o.append(s,l);for(const d of i){const{piece:h,tag:u}=d;t+=1;const p=document.createElement("div");p.className="component-tree-item";const m=document.createElement("button");m.type="button",m.className="component-tree-eye",jd(m,p,h,u),m.addEventListener("click",x=>{if(x.stopPropagation(),!gu(h)){let f=h.parent;for(;f&&f!==ln;)f.userData?.tag&&(f.visible=!0),f=f.parent;h.visible=!0}else h.visible=!1;Ie.shadowMap.needsUpdate=!0;for(const f of _c.values())jd(f.eye,f.row,f.piece,f.tag);fa(),h.visible,cn()});const _=document.createElement("button");_.type="button",_.className="component-tree-name",_.textContent=u.name,_.title=[u.floor,u.room].filter(Boolean).join(" · "),_.addEventListener("click",()=>{ls.classList.remove("open"),ls.setAttribute("aria-hidden","true"),l0.setAttribute("aria-expanded","false"),du(u)}),p.append(m,_),l.append(p),_c.set(h,{eye:m,row:p,piece:h,tag:u})}Or.append(o)}if(t===0){const e=document.createElement("div");e.className="component-tree-empty",e.textContent="没有匹配的组件",Or.append(e)}}function d0(n){ls.classList.toggle("open",n),ls.setAttribute("aria-hidden",String(!n)),l0.setAttribute("aria-expanded",String(n)),n&&pa()}pa();l0?.addEventListener("click",()=>{d0(!ls.classList.contains("open"))});Jv?.addEventListener("click",()=>d0(!1));hu?.addEventListener("input",pa);window.addEventListener("keydown",n=>{n.key==="Escape"&&ls?.classList.contains("open")&&d0(!1)});let _u=0,xu=0,yl=!1;Ie.domElement.addEventListener("pointerdown",n=>{_u=n.clientX,xu=n.clientY,yl=!0});Ie.domElement.addEventListener("pointerup",n=>{if(!yl||(yl=!1,Math.hypot(n.clientX-_u,n.clientY-xu)>6)||zn||us?.isActive())return;gc.x=n.clientX/window.innerWidth*2-1,gc.y=-(n.clientY/window.innerHeight)*2+1,mc.setFromCamera(gc,mn);for(const c of a0)if($d(c)&&mc.intersectObject(c,!0).length){c.userData.toggleSpin?.(),cn();return}const e=c0.filter($d),i=mc.intersectObjects(e,!0);if(!i.length){cs();return}const o=i[0],s=Zv(o.object);if(!s){cs();return}const a=jv(o.object);a?.toggle&&(a.toggle(),fa(),cn()),du(s.userData.tag)});document.querySelector("#fp-close")?.addEventListener("click",cs);window.addEventListener("keydown",n=>{n.key==="Escape"&&go?.classList.contains("open")&&cs()});const Js=document.querySelector("#roam-toggle"),vu=document.querySelector("#roam-hint"),Mu=document.querySelector("#roam-pad"),Ln=new Set,Xi=new Kl,Jd=new U,Cs=new U;let zn=!1,Wi=0,Ks=.16,Ti=null,Is=null,zs=null,Ri=null,qr=null,qi=null,Bs=!1,wl=[],oa=[];const ts=new Map,$o=2,ce=new Tt;ce.name="RoamingCharacter";const ds=new wt({color:12947312,roughness:.72}),h0=new wt({color:2695967,roughness:.94}),Zo=new wt({color:3165520,roughness:.8}),ma=new wt({color:15261905,roughness:.88}),zr=new wt({color:3423042,roughness:.9}),yu=new wt({color:2499361,roughness:.48}),eM=new wt({color:1513239,roughness:.85}),ga=new wt({color:11836018,metalness:.32,roughness:.48}),nM=[[.145,.73],[.17,.79],[.18,.9],[.205,1.02],[.235,1.17],[.265,1.3],[.235,1.38],[.15,1.435],[0,1.435]].map(([n,t])=>new Ct(n,t)),_a=new Z(new An(nM,36),Zo);_a.castShadow=!0;_a.receiveShadow=!0;ce.add(_a);const u0=new Z(new oe(1,24,18),ma);u0.position.set(0,1.265,.105);u0.scale.set(.112,.145,.045);ce.add(u0);const f0=new Z(new xe(.158,.012,8,36),ga);f0.rotation.x=Math.PI/2;f0.position.y=.79;ce.add(f0);const wu=new Z(new De(.018,.31,.012),ga);wu.position.set(0,1.135,.219);ce.add(wu);for(const n of[-1,1]){const t=new Mn;t.moveTo(n*.025,1.405),t.lineTo(n*.145,1.34),t.lineTo(n*.08,1.17),t.lineTo(n*.012,1.29),t.closePath();const e=new Z(new Zi(t),ma);e.position.z=.222,ce.add(e);const i=new Z(new De(.085,.075,.012),Zo);i.position.set(n*.145,1.07,.205),ce.add(i);const o=new Z(new De(.09,.009,.014),ga);o.position.set(n*.145,1.111,.211),ce.add(o)}const Su=new Z(new De(.32,.045,.24),yu);Su.position.set(0,.82,0);ce.add(Su);const bu=new Z(new De(.055,.04,.012),ga);bu.position.set(0,.82,.126);ce.add(bu);const p0=new Z(new le(.066,.078,.16,20),ds);p0.position.y=1.475;p0.castShadow=!0;ce.add(p0);const xa=new Z(new oe(1,32,24),ds);xa.position.set(0,1.675,.012);xa.scale.set(.145,.205,.137);xa.castShadow=!0;ce.add(xa);const m0=new Z(new oe(1,32,20,0,Math.PI*2,0,Math.PI*.62),h0);m0.position.set(0,1.718,.006);m0.scale.set(.151,.207,.142);ce.add(m0);const g0=new Z(new oe(1,20,16),h0);g0.position.set(0,1.605,-.085);g0.scale.set(.143,.19,.09);ce.add(g0);for(const n of[-1,1]){const t=new Z(new oe(.038,16,12),ds);t.position.set(n*.143,1.67,.005),t.scale.set(.62,1,.72),ce.add(t);const e=new Z(new oe(.013,12,10),new wt({color:2170139,roughness:.35}));e.position.set(n*.052,1.69,.139),ce.add(e);const i=new Z(new De(.052,.009,.012),h0);i.position.set(n*.052,1.724,.138),ce.add(i)}const _0=new Z(new oe(.026,16,12),ds);_0.position.set(0,1.646,.15);_0.scale.set(.72,1.05,.82);ce.add(_0);const Eu=new Z(new De(.045,.006,.008),new wt({color:7752514,roughness:.8}));Eu.position.set(0,1.592,.143);ce.add(Eu);const Sl=[],bl=[];for(const n of[-1,1]){const t=new Tt;t.position.set(n*.242,1.315,0);const e=new Z(new oe(1,18,14),Zo);e.scale.set(.092,.108,.092),e.position.set(n*.012,-.018,0),t.add(e);const i=new Z(new le(.068,.082,.31,18),Zo);i.position.y=-.17,i.castShadow=!0,t.add(i);const o=new Z(new oe(.067,16,12),Zo);o.position.y=-.325,t.add(o);const s=new Tt;s.position.y=-.325,t.add(s);const a=new Z(new le(.051,.066,.285,18),Zo);a.position.y=-.145,a.castShadow=!0,s.add(a);const c=new Z(new xe(.052,.008,8,20),ma);c.rotation.x=Math.PI/2,c.position.y=-.278,s.add(c);const l=new Z(new oe(1,16,12),ds);l.position.set(0,-.335,.018),l.scale.set(.055,.074,.045),l.castShadow=!0,s.add(l);for(let d=0;d<4;d+=1){const h=new Z(new Gl(.011,.045,3,6),ds);h.position.set((d-1.5)*.022,-.398,.039),h.rotation.z=(d-1.5)*-.06,s.add(h)}ce.add(t),Sl.push(t),bl.push(s)}const El=[],Tl=[];for(const n of[-1,1]){const t=new Tt;t.position.set(n*.105,.74,0);const e=new Z(new le(.092,.102,.36,20),zr);e.position.y=-.18,e.castShadow=!0,t.add(e);const i=new Z(new oe(.078,18,14),zr);i.position.y=-.36,t.add(i);const o=new Tt;o.position.y=-.36,t.add(o);const s=new Z(new le(.062,.078,.34,20),zr);s.position.y=-.17,s.castShadow=!0,o.add(s);const a=new Z(new oe(.052,14,10),zr);a.position.y=-.335,o.add(a);const c=new Tt;c.position.set(0,-.33,.055),o.add(c);const l=new Z(new De(.15,.028,.25),eM);l.position.set(0,-.035,.015),c.add(l);const d=new Z(new oe(1,20,14),yu);d.position.set(0,.012,.035),d.scale.set(.078,.062,.145),d.castShadow=!0,c.add(d);const h=new Z(new De(.065,.018,.075),ma);h.position.set(0,.052,.005),c.add(h),ce.add(t),El.push(t),Tl.push(o)}ce.visible=!1;wn.add(ce);function iM(n){let t=n;for(;t&&t!==ln;){if(!t.visible)return!1;t=t.parent}return!0}function oM(n,t){const e=t?Math.sin(n*8.5)*.52:0;El[0].rotation.x=e,El[1].rotation.x=-e,Tl[0].rotation.x=t?Math.max(0,-e)*.72:0,Tl[1].rotation.x=t?Math.max(0,e)*.72:0,Sl[0].rotation.x=-e*.62,Sl[1].rotation.x=e*.62,bl[0].rotation.x=t?.12+Math.max(0,e)*.22:.04,bl[1].rotation.x=t?.12+Math.max(0,-e)*.22:.04,_a.rotation.z=t?Math.sin(n*4.2)*.012:0,ce.position.y=.015+(t?Math.abs(Math.sin(n*8.5))*.018:0)}const hs={x:0,y:0},Kd=document.querySelector("#roam-pad-base"),sa=document.querySelector("#roam-pad-knob");let er=null,jo=null;function Tu(n,t){if(!jo)return;const e=n-jo.x,i=t-jo.y,o=jo.radius,s=Math.hypot(e,i),a=s>o?o/s:1,c=e*a,l=i*a;hs.x=Gn.clamp(c/o,-1,1),hs.y=Gn.clamp(l/o,-1,1),sa&&(sa.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${l}px))`)}function va(){er=null,jo=null,hs.x=0,hs.y=0,sa&&(sa.style.transform="translate(-50%, -50%)")}Kd?.addEventListener("pointerdown",n=>{if(!zn)return;n.preventDefault(),n.stopPropagation();const t=Kd.getBoundingClientRect();er=n.pointerId,jo={x:t.left+t.width/2,y:t.top+t.height/2,radius:t.width*.34},Tu(n.clientX,n.clientY)});window.addEventListener("pointermove",n=>{er===n.pointerId&&(n.preventDefault(),Tu(n.clientX,n.clientY))});window.addEventListener("pointerup",n=>{er===n.pointerId&&va()});window.addEventListener("pointercancel",n=>{er===n.pointerId&&va()});function sM(){wl=[],oa=[],ts.clear(),ln.updateMatrixWorld(!0);const n=new Ui,t=(e,i)=>{let o=ts.get(e);o||(o=[],ts.set(e,o)),o.push(i)};ln.traverse(e=>{if(!e.isMesh||!iM(e)||e.userData.tagbox||e.material?.transparent&&e.material.opacity===0||(wl.push(e),e.userData?.facade&&oa.push(e),n.setFromObject(e),n.isEmpty()))return;const i=Math.floor(n.min.x/$o),o=Math.floor(n.max.x/$o),s=Math.floor(n.min.z/$o),a=Math.floor(n.max.z/$o);if((o-i+1)*(a-s+1)>12){t("global",e);return}for(let c=i;c<=o;c+=1)for(let l=s;l<=a;l+=1)t(c+":"+l,e)})}function rM(n,t){const e=Math.floor(n/$o),i=Math.floor(t/$o),o=new Set(ts.get("global")||[]);for(let s=-1;s<=1;s+=1)for(let a=-1;a<=1;a+=1){const c=ts.get(e+s+":"+(i+a));if(c)for(const l of c)o.add(l)}return[...o]}function Yd(n,t){if(n.lengthSq()<1e-8)return!1;Jd.copy(n).normalize(),Xi.set(new U(ce.position.x,.88,ce.position.z),Jd),Xi.near=0,Xi.far=t+.24;const e=rM(ce.position.x,ce.position.z);return!Xi.intersectObjects(e,!1).some(o=>o.distance>.035&&o.distance<t+.24)}function aM(n,t){if(!zn)return!1;const e=new U(-Math.sin(Wi),0,-Math.cos(Wi)),i=new U(Math.cos(Wi),0,-Math.sin(Wi)),o=new U;(Ln.has("w")||Ln.has("arrowup"))&&o.add(e),(Ln.has("s")||Ln.has("arrowdown"))&&o.sub(e),(Ln.has("d")||Ln.has("arrowright"))&&o.add(i),(Ln.has("a")||Ln.has("arrowleft"))&&o.sub(i),o.addScaledVector(e,-hs.y),o.addScaledVector(i,hs.x);const s=o.lengthSq()>.025;if(s){o.normalize();const m=Math.min(2.65*n,.105),_=new U(o.x,0,0),x=new U(0,0,o.z);Math.abs(_.x)>1e-4&&Yd(_,m)&&(ce.position.x+=_.x*m),Math.abs(x.z)>1e-4&&Yd(x,m)&&(ce.position.z+=x.z*m),ce.position.x=Gn.clamp(ce.position.x,-10.2,10.2),ce.position.z=Gn.clamp(ce.position.z,-7.8,8.1);let f=Math.atan2(o.x,o.z)-ce.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),ce.rotation.y+=f*(1-Math.exp(-n*11))}if(Ri&&qi){const m=Math.hypot(ce.position.x-qi.x,ce.position.z-qi.z),_=Ri.getState?.()||[];m<1.55&&_.some(x=>!x)?(Ri.setOpen?.(!0),Bs=!0):m>2.65&&Bs&&(Ri.setOpen?.(!1),Bs=!1)}oM(t,s);const a=window.innerWidth<680?3:3.55,c=Math.cos(Ks)*a;Cs.set(ce.position.x,ce.position.y+1.08,ce.position.z);const d=new U(Math.sin(Wi)*c,1.12+Math.sin(Ks)*a,Math.cos(Wi)*c).clone().normalize();let h=a;Xi.set(Cs,d),Xi.near=.12,Xi.far=a;const u=Xi.intersectObjects(oa,!1).find(m=>m.object.visible);u&&(h=Math.max(.72,u.distance-.22));const p=Cs.clone().addScaledVector(d,h);return mn.position.lerp(p,1-Math.exp(-n*9)),Me.target.copy(Cs),mn.lookAt(Cs),cn(),!0}function cM(){if(zn)return;us?.isActive()&&us.toggle(!1),ii=null,Me.autoRotate=!1,nr(!1),Is={position:mn.position.clone(),target:Me.target.clone(),enabled:Me.enabled},zs=new Map,ln.traverse(t=>zs.set(t,t.visible)),nn.exterior1.visible=!0,nn.floor1.visible=!0,nn.exterior2.visible=!1,nn.floor2.visible=!1,nn.atticShell.visible=!1,nn.attic.visible=!1,nn.roof.visible=!1,nn.gutters.visible=!1,Ie.shadowMap.needsUpdate=!0;const n=c0.find(t=>t.userData?.tag?.name?.includes("FDM1833"));Ri=n?.userData?.openingMotion||null,qr=Ri?.getState?.()||null,ln.updateMatrixWorld(!0),qi=n?n.getWorldPosition(new U):null,Bs=!1,qi?ce.position.set(qi.x,.015,qi.z+1.8):ce.position.set(.15,.015,3.72),ce.rotation.y=Math.PI,ce.visible=!0,Wi=0,Ks=.12,Ln.clear(),va(),sM(),Me.enabled=!1,zn=!0,Ie.domElement.style.touchAction="none",document.body.classList.add("roaming-active"),Js?.classList.add("active"),Js?.setAttribute("aria-pressed","true"),vu.hidden=!1,Mu.hidden=window.innerWidth>=760,document.querySelectorAll(".view-button").forEach(t=>{t.disabled=!0}),cn()}function x0(){if(zn){if(zn=!1,Ln.clear(),va(),ce.visible=!1,zs)for(const[n,t]of zs)n.visible=t;Ri?.restoreState&&qr&&Ri.restoreState(qr),Ie.shadowMap.needsUpdate=!0,wl=[],oa=[],ts.clear(),qi=null,Bs=!1,Is?(mn.position.copy(Is.position),Me.target.copy(Is.target),Me.enabled=Is.enabled,Me.update()):Me.enabled=!0,Ie.domElement.style.touchAction="",document.body.classList.remove("roaming-active"),Js?.classList.remove("active"),Js?.setAttribute("aria-pressed","false"),vu.hidden=!0,Mu.hidden=!0,document.querySelectorAll(".view-button").forEach(n=>{n.disabled=!1}),zs=null,Ri=null,qr=null,cn()}}Js?.addEventListener("click",()=>zn?x0():cM());window.addEventListener("keydown",n=>{if(!zn||n.target instanceof HTMLInputElement)return;const t=n.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)&&(n.preventDefault(),Ln.add(t)),t==="escape"&&x0()});window.addEventListener("keyup",n=>Ln.delete(n.key.toLowerCase()));window.addEventListener("blur",()=>Ln.clear());Ie.domElement.addEventListener("pointerdown",n=>{!zn||n.button!==0||n.pointerType==="touch"&&n.clientX<window.innerWidth*.43||(Ti={x:n.clientX,y:n.clientY,pointerId:n.pointerId})});window.addEventListener("pointermove",n=>{if(!zn||!Ti||n.pointerId!==Ti.pointerId)return;const t=n.clientX-Ti.x,e=n.clientY-Ti.y;Ti.x=n.clientX,Ti.y=n.clientY,Wi-=t*.0042,Ks=Gn.clamp(Ks+e*.003,-.08,.62),cn()});window.addEventListener("pointerup",()=>{Ti=null});window.addEventListener("pointercancel",()=>{Ti=null});document.querySelector("#roam-exit")?.addEventListener("click",x0);let Qd=0;const ti=Uv({scene:wn,renderer:Ie,sun:Sn,hemisphere:vl,fill:s0,lighting:ln.userData.lighting,onUpdate:n=>{Math.abs(n.lampLevel-Qd)>.002&&(Qd=n.lampLevel,cn()),cu.intensity=(hi==="interior"?.45:.28)+n.lampLevel*.25;const t=hi==="interior"?.55:1;wn.environmentIntensity=(.12+n.dayFactor*.78)*t,vl.intensity=(.18+n.dayFactor*.72)*(hi==="interior"?.72:1),document.querySelector("#time-value").value=Iv(n.hours);const e=document.querySelector("#daytime");document.activeElement!==e&&(e.value=n.hours.toFixed(2))}});window.__debug={scene:wn,camera:mn,controls:Me,renderer:Ie,house:ln,daynight:ti};const ms=new rm(42,42,6585718,9544862);ms.position.y=-.395;ms.material.transparent=!0;ms.material.opacity=.25;ms.visible=!1;wn.add(ms);const lM={hero:{position:[23,10.5,27],target:[0,3.4,.8]},floor1:{position:[8,27,11],target:[0,.2,0]},floor2:{position:[8,30,11],target:[0,3.75,0]},attic:{position:[10,22,12],target:[0,7.2,0]},interior1:{position:[-.3,1.65,.4],target:[6.2,1.35,.3]},interior2:{position:[1.5,5.4,.8],target:[6.2,5.15,2.2]},roof:{position:[0,33,.01],target:[0,0,0]},plan1:{position:[0,46,2.4],target:[0,0,0]},plan2:{position:[0,46,2.4],target:[0,3.75,0]}},nn=ln.userData.layers;let ii=null,hi="hero",Au=1,us;function nr(n){Me.autoRotate=n,document.querySelector("#rotate-toggle").setAttribute("aria-checked",String(n))}const dM={hero:{src:"/drawings/page-7.png",caption:"立面图"},floor1:{src:"/drawings/page-2.png",caption:"一层平面图"},floor2:{src:"/drawings/page-3.jpg",caption:"二层平面图"},attic:{src:"/drawings/page-4.jpg",caption:"阁楼平面图"},interior:{src:"/drawings/page-9.png",caption:"1-1 剖面图"},roof:{src:"/drawings/page-6.jpg",caption:"屋顶平面图"}},Cu=document.querySelector("#drawing-image"),Ru=document.querySelector("#drawing-caption");function hM(n){const t=dM[n];t&&(Cu.src=t.src,Ru.textContent=t.caption)}const Ma=document.querySelector("#drawing-modal"),Pu=document.querySelector("#drawing-modal-image"),uM=document.querySelector("#drawing-modal-caption");function fM(){Pu.src=Cu.src,uM.textContent=Ru.textContent,Ma.hidden=!1}function Du(){Ma.hidden=!0,Pu.removeAttribute("src")}document.querySelector(".drawing-viewport").addEventListener("click",fM);Ma.addEventListener("click",n=>{n.target.closest("[data-close-drawing]")&&Du()});window.addEventListener("keydown",n=>{n.key==="Escape"&&!Ma.hidden&&Du()});function pM(n){const t=n==="hero"||n==="roof"||n==="interior";nn.exterior1.visible=t||n==="floor1"||n==="plan1",nn.floor1.visible=t||n==="floor1"||n==="plan1",nn.exterior2.visible=t||n==="floor2"||n==="plan2",nn.floor2.visible=t||n==="floor2"||n==="plan2",nn.floor2.traverse(e=>{e.userData.showOnlyInFloor2&&(e.visible=n==="floor2")}),nn.atticShell.visible=t||n==="attic",nn.attic.visible=t||n==="attic",nn.attic.traverse(e=>{e.userData.hideWhenRoofVisible&&(e.visible=!t)}),nn.roof.visible=t,nn.gutters.visible=t||n==="attic",Ie.shadowMap.needsUpdate=!0,document.querySelector("#interior-controls").hidden=n!=="interior",Me.minDistance=n==="interior"?.7:8,Me.maxDistance=n==="interior"?11:65,Me.minPolarAngle=n==="interior"?.2:.001,Me.maxPolarAngle=n==="interior"?Math.PI*.72:Math.PI/2-.025}function ji(n,t=!1){us?.isActive()&&n!=="hero"&&us.toggle(!1),hi=n;const e=n==="interior"?`interior${Au}`:n,i=lM[e];if(!i)return;nr(!1),pM(n),hM(n),cn(),document.querySelectorAll(".view-button").forEach(a=>{a.classList.toggle("active",a.dataset.view===n)});const o=new U(...i.position),s=new U(...i.target);if(window.innerWidth<680&&n!=="interior"&&n!=="roof"&&o.sub(s).multiplyScalar(1.2).add(s),t){mn.position.copy(o),Me.target.copy(s),Me.update();return}ii={start:performance.now(),duration:950,fromPosition:mn.position.clone(),fromTarget:Me.target.clone(),destination:o,target:s},Me.enabled=!1}function mM(n){Au=n,document.querySelectorAll("[data-interior-floor]").forEach(t=>{t.classList.toggle("active",Number(t.dataset.interiorFloor)===n)}),hi==="interior"&&ji("interior")}document.querySelectorAll("[data-interior-floor]").forEach(n=>{n.addEventListener("click",()=>mM(Number(n.dataset.interiorFloor)))});document.querySelectorAll(".view-button").forEach(n=>{n.addEventListener("click",()=>ji(n.dataset.view))});document.querySelector("#reset-view").addEventListener("click",()=>ji(hi));Me.addEventListener("start",()=>{Me.autoRotate&&nr(!1)});document.querySelector("#rotate-toggle").addEventListener("click",n=>{nr(n.currentTarget.getAttribute("aria-checked")!=="true")});document.querySelector("#wire-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),ln.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.material.wireframe=t)})});document.querySelector("#grid-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),ms.visible=t});function ir(n){const t=(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))*100;n.style.background=`linear-gradient(to right, #607d75 ${t}%, #d5dad7 ${t}%)`}const Al=document.querySelector("#sunlight");function Iu(){const n=Number(Al.value);ti.state.sunScale=n/2.7,document.querySelector("#sun-value").value=`${Math.round(n/2.7*100)}%`,ir(Al)}Al.addEventListener("input",Iu);Iu();const $r=document.querySelector("#daytime"),mo=document.querySelector("#dayspeed"),Cl=document.querySelector("#daynight-toggle");function ya(n){ti.setAuto(n),Cl.setAttribute("aria-checked",String(n))}ya(!1);$r.addEventListener("input",()=>{ya(!1),ti.setTime(Number($r.value)),ir($r)});mo.addEventListener("input",()=>{ti.setSpeed(Number(mo.value)),document.querySelector("#speed-value").value=`${mo.value}s / 天`,ir(mo)});Cl.addEventListener("click",()=>{ya(Cl.getAttribute("aria-checked")!=="true")});ir($r);ir(mo);document.querySelector("#panel-toggle").addEventListener("click",()=>{document.querySelector("#control-panel").classList.toggle("collapsed")});const xc=document.querySelector("#text-ui-toggle");xc.addEventListener("click",()=>{const n=xc.getAttribute("aria-checked")!=="true";xc.setAttribute("aria-checked",String(n)),na.classList.toggle("text-ui-hidden",!n),fa()});window.innerWidth<680&&(document.querySelector("#control-panel").classList.add("collapsed"),ji("hero",!0));let th;function v0(n){const t=document.querySelector("#toast");t.textContent=n,t.classList.add("show"),clearTimeout(th),th=setTimeout(()=>t.classList.remove("show"),2200)}us=Pv({renderer:Ie,camera:mn,controls:Me,layers:nn,setView:ji,showToast:v0,requestRender:cn});document.querySelector("#capture-button").addEventListener("click",()=>{Ie.render(wn,mn);const n=document.createElement("a");n.download=`modern-villa-${new Date().toISOString().slice(0,10)}.png`,n.href=Ie.domElement.toDataURL("image/png"),n.click(),v0("场景图片已保存")});document.querySelector("#fullscreen-button").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{v0("当前浏览器不支持全屏模式")}});window.addEventListener("keydown",n=>{if(n.target instanceof HTMLInputElement)return;const t={1:"hero",2:"floor1",3:"floor2",4:"attic",5:"interior",6:"roof"};t[n.key]&&ji(t[n.key]),n.key.toLowerCase()==="r"&&ji(hi),n.key.toLowerCase()==="a"&&nr(!Me.autoRotate),n.key.toLowerCase()==="g"&&document.querySelector("#grid-toggle").click()});window.addEventListener("resize",()=>{mn.aspect=window.innerWidth/window.innerHeight,mn.updateProjectionMatrix(),Ie.setSize(window.innerWidth,window.innerHeight),Ie.setPixelRatio(au()),cn()});function gM(n){return n<.5?4*n**3:1-(-2*n+2)**3/2}let vc=0,Mc=0;const _M=1e3/60;let yc=-1;function Lu(n){requestAnimationFrame(Lu);const t=Math.min(vc?(n-vc)/1e3:0,.05);vc=n;let e=!1;if(ii){e=!0;const l=Math.min((n-ii.start)/ii.duration,1),d=gM(l);mn.position.lerpVectors(ii.fromPosition,ii.destination,d),Me.target.lerpVectors(ii.fromTarget,ii.target,d),l===1&&(ii=null,Me.enabled=!0)}zn?aM(t,n/1e3):Me.update(),ti.update(t);let i=!1,o=!1;for(const l of a0)l.userData.spinEnabled&&l.userData.rotor&&(l.userData.rotor.rotation.y+=t*(l.userData.spinSpeed||2.4),o=!0);for(const l of lu)l.update(t)&&(i=!0);const s=Ml.length>0&&(hi==="hero"||hi==="floor1"||hi==="interior");if(s)for(const l of Ml)l(n/1e3);i&&(Ie.shadowMap.needsUpdate=!0);const a=zn||o||ti.state.auto||Me.autoRotate||e||s||i,c=n-Mc>=_M-.5;if((a||xl)&&(!Mc||c)){xl=!1,Mc=n;const l=ti.state.auto?.025:0,d=ti.state.hours;d!==yc&&Math.abs(d-yc)>=l&&(yc=d,Ie.shadowMap.needsUpdate=!0),Ie.render(wn,mn)}}const Mo=new URLSearchParams(window.location.search);Mo.has("clean")&&(document.querySelector(".ui-layer").hidden=!0);ji(Mo.get("view")||"hero",!0);Mo.has("time")&&ti.setTime(Number(Mo.get("time")));Mo.has("speed")&&(mo.value=Mo.get("speed"),mo.dispatchEvent(new Event("input")));Mo.get("auto")==="0"&&ya(!1);ti.update(0);setTimeout(()=>document.querySelector("#loading-screen").classList.add("loaded"),350);requestAnimationFrame(Lu);
