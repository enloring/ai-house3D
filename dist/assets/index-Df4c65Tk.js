(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Jc="180",Hs={ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,Ll=1,zh=2,Yc=1,Bh=2,_i=3,Hi=0,hn=1,sn=2,en=0,Vs=1,Ka=2,Ul=3,Nl=4,l0=5,Zn=100,kh=101,Hh=102,Vh=103,Gh=104,_o=200,Wh=201,Xh=202,qh=203,Ja=204,Ya=205,Qa=206,Zh=207,tc=208,$h=209,jh=210,Kh=211,Jh=212,Yh=213,Qh=214,ec=0,nc=1,ic=2,Xs=3,sc=4,oc=5,rc=6,ac=7,d0=0,tu=1,eu=2,ki=0,h0=1,u0=2,f0=3,Qc=4,p0=5,m0=6,g0=7,_0=300,qs=301,Zs=302,cc=303,lc=304,Gr=306,un=1e3,ss=1001,dc=1002,on=1003,nu=1004,zo=1005,kn=1006,ta=1007,os=1008,Jn=1009,v0=1010,x0=1011,To=1012,tl=1013,ds=1014,ni=1015,Dn=1016,el=1017,nl=1018,$s=1020,M0=35902,S0=35899,y0=1021,w0=1022,Hn=1023,Ao=1026,js=1027,il=1028,sl=1029,b0=1030,ol=1031,rl=1033,yr=33776,wr=33777,br=33778,Er=33779,hc=35840,uc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,vc=37808,xc=37809,Mc=37810,Sc=37811,yc=37812,wc=37813,bc=37814,Ec=37815,Tc=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,Dc=37821,Ic=36492,Lc=36494,Uc=36495,Nc=36283,Fc=36284,Oc=36285,zc=36286,iu=3200,E0=3201,al=0,su=1,Bi="",Be="srgb",Ks="srgb-linear",Rr="linear",Ee="srgb",Ms=7680,Fl=519,ou=512,ru=513,au=514,T0=515,cu=516,lu=517,du=518,hu=519,Ol=35044,zl="300 es",ii=2e3,Pr=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const So=Math.PI/180,Js=180/Math.PI;function gs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function cl(n,t){return(n%t+t)%t}function uu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function fu(n,t,e){return n!==t?(e-n)/(t-n):0}function yo(n,t,e){return(1-e)*n+e*t}function pu(n,t,e,i){return yo(n,t,1-Math.exp(-e*i))}function mu(n,t=1){return t-Math.abs(cl(n,t*2)-t)}function gu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _u(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function vu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xu(n,t){return n+Math.random()*(t-n)}function Mu(n){return n*(.5-Math.random())}function Su(n){n!==void 0&&(Bl=n);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yu(n){return n*So}function wu(n){return n*Js}function bu(n){return(n&n-1)===0&&n!==0}function Eu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Au(n,t,e,i,s){const o=Math.cos,a=Math.sin,c=o(e/2),d=a(e/2),l=o((t+i)/2),h=a((t+i)/2),u=o((t-i)/2),f=a((t-i)/2),p=o((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(c*h,d*u,d*f,c*l);break;case"YZY":n.set(d*f,c*h,d*u,c*l);break;case"ZXZ":n.set(d*u,d*f,c*h,c*l);break;case"XZX":n.set(c*h,d*g,d*p,c*l);break;case"YXY":n.set(d*p,c*h,d*g,c*l);break;case"ZYZ":n.set(d*g,d*p,c*h,c*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Bs={DEG2RAD:So,RAD2DEG:Js,generateUUID:gs,clamp:ce,euclideanModulo:cl,mapLinear:uu,inverseLerp:fu,lerp:yo,damp:pu,pingpong:mu,smoothstep:gu,smootherstep:_u,randInt:vu,randFloat:xu,randFloatSpread:Mu,seededRandom:Su,degToRad:yu,radToDeg:wu,isPowerOfTwo:bu,ceilPowerOfTwo:Eu,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:Au,normalize:pn,denormalize:Os};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,a,c){let d=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=o[a+0],p=o[a+1],g=o[a+2],v=o[a+3];if(c===0){t[e+0]=d,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(c===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||d!==f||l!==p||h!==g){let _=1-c;const m=d*f+l*p+h*g+u*v,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const P=Math.sqrt(w),T=Math.atan2(P,m*x);_=Math.sin(_*T)/P,c=Math.sin(c*T)/P}const y=c*x;if(d=d*_+f*y,l=l*_+p*y,h=h*_+g*y,u=u*_+v*y,_===1-c){const P=1/Math.sqrt(d*d+l*l+h*h+u*u);d*=P,l*=P,h*=P,u*=P}}t[e]=d,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,o,a){const c=i[s],d=i[s+1],l=i[s+2],h=i[s+3],u=o[a],f=o[a+1],p=o[a+2],g=o[a+3];return t[e]=c*g+h*u+d*p-l*f,t[e+1]=d*g+h*f+l*u-c*p,t[e+2]=l*g+h*p+c*f-d*u,t[e+3]=h*g-c*u-d*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,a=t._order,c=Math.cos,d=Math.sin,l=c(i/2),h=c(s/2),u=c(o/2),f=d(i/2),p=d(s/2),g=d(o/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],a=e[1],c=e[5],d=e[9],l=e[2],h=e[6],u=e[10],f=i+c+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-d)*p,this._y=(o-l)*p,this._z=(a-s)*p}else if(i>c&&i>u){const p=2*Math.sqrt(1+i-c-u);this._w=(h-d)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(o+l)/p}else if(c>u){const p=2*Math.sqrt(1+c-i-u);this._w=(o-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(d+h)/p}else{const p=2*Math.sqrt(1+u-i-c);this._w=(a-s)/p,this._x=(o+l)/p,this._y=(d+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,a=t._w,c=e._x,d=e._y,l=e._z,h=e._w;return this._x=i*h+a*c+s*l-o*d,this._y=s*h+a*d+o*c-i*l,this._z=o*h+a*l+i*d-s*c,this._w=a*h-i*c-s*d-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,a=this._w;let c=a*t._w+i*t._x+s*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;const d=1-c*c;if(d<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(d),h=Math.atan2(l,c),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,a=t.y,c=t.z,d=t.w,l=2*(a*s-c*i),h=2*(c*e-o*s),u=2*(o*i-a*e);return this.x=e+d*l+a*u-c*h,this.y=i+d*h+c*l-o*u,this.z=s+d*u+o*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,a=e.x,c=e.y,d=e.z;return this.x=s*d-o*c,this.y=o*a-i*d,this.z=i*c-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new F,kl=new Vi;class le{constructor(t,e,i,s,o,a,c,d,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,d,l)}set(t,e,i,s,o,a,c,d,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=o,h[5]=d,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[3],d=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=s[0],_=s[3],m=s[6],x=s[1],w=s[4],y=s[7],P=s[2],T=s[5],A=s[8];return o[0]=a*v+c*x+d*P,o[3]=a*_+c*w+d*T,o[6]=a*m+c*y+d*A,o[1]=l*v+h*x+u*P,o[4]=l*_+h*w+u*T,o[7]=l*m+h*y+u*A,o[2]=f*v+p*x+g*P,o[5]=f*_+p*w+g*T,o[8]=f*m+p*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8];return e*a*h-e*c*l-i*o*h+i*c*d+s*o*l-s*a*d}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8],u=h*a-c*l,f=c*d-h*o,p=l*o-a*d,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*i)*v,t[2]=(c*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*d)*v,t[5]=(s*o-c*e)*v,t[6]=p*v,t[7]=(i*d-l*e)*v,t[8]=(a*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,a,c){const d=Math.cos(o),l=Math.sin(o);return this.set(i*d,i*l,-i*(d*a+l*c)+a+t,-s*l,s*d,-s*(-l*a+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new le;function A0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cu(){const n=Co("canvas");return n.style.display="block",n}const Hl={};function Ro(n){n in Hl||(Hl[n]=!0,console.warn(n))}function Ru(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Vl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){const n={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ee&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ks]:{primaries:t,whitePoint:i,transfer:Rr,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}const _e=Pu();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class Du{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=Co("canvas")),Ss.width=t.width,Ss.height=t.height;const s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=wi(o[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wi(e[i]/255)*255):e[i]=wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Iu=0;class ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?o.push(ia(s[a].image)):o.push(ia(s[a]))}else o=ia(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Du.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lu=0;const sa=new F;class rn extends ms{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,i=ss,s=ss,o=kn,a=os,c=Hn,d=Jn,l=rn.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=gs(),this.name="",this.source=new ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=d,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case un:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case un:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=_0;rn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,i=0,s=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const d=t.elements,l=d[0],h=d[4],u=d[8],f=d[1],p=d[5],g=d[9],v=d[2],_=d[6],m=d[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+_)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,y=(p+1)/2,P=(m+1)/2,T=(h+f)/4,A=(u+v)/4,I=(g+_)/4;return w>y&&w>P?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=T/i,o=A/i):y>P?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=T/s,o=I/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=A/o,s=I/o),this.set(i,s,o,e),this}let x=Math.sqrt((_-g)*(_-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(_-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uu extends ms{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new rn(s);this.textures=[];const a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ll(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends Uu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class C0 extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(o,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}const s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ao),ko.subVectors(this.max,ao),ys.subVectors(t.a,ao),ws.subVectors(t.b,ao),bs.subVectors(t.c,ao),Ri.subVectors(ws,ys),Pi.subVectors(bs,ws),Ki.subVectors(ys,bs);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return!oa(e,ys,ws,bs,ko)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,ys,ws,bs,ko))?!1:(Ho.crossVectors(Ri,Pi),e=[Ho.x,Ho.y,Ho.z],oa(e,ys,ws,bs,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const hi=[new F,new F,new F,new F,new F,new F,new F,new F],Gn=new F,Bo=new Wi,ys=new F,ws=new F,bs=new F,Ri=new F,Pi=new F,Ki=new F,ao=new F,ko=new F,Ho=new F,Ji=new F;function oa(n,t,e,i,s){for(let o=0,a=n.length-3;o<=a;o+=3){Ji.fromArray(n,o);const c=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),d=t.dot(Ji),l=e.dot(Ji),h=i.dot(Ji);if(Math.max(-Math.max(d,l,h),Math.min(d,l,h))>c)return!1}return!0}const Fu=new Wi,co=new F,ra=new F;class _s{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Fu.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);const e=co.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(ra)),this.expandByPoint(co.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ui=new F,aa=new F,Vo=new F,Di=new F,ca=new F,Go=new F,la=new F;class Uo{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){aa.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(aa);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),c=Di.dot(this.direction),d=-Di.dot(Vo),l=Di.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*d-c,f=a*c-d,g=o*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*c)+f*(a*u+f+2*d)+l}else f=o,u=Math.max(0,-(a*f+c)),p=-u*u+f*(f+2*d)+l;else f=-o,u=Math.max(0,-(a*f+c)),p=-u*u+f*(f+2*d)+l;else f<=-g?(u=Math.max(0,-(-a*o+c)),f=u>0?-o:Math.min(Math.max(-o,-d),o),p=-u*u+f*(f+2*d)+l):f<=g?(u=0,f=Math.min(Math.max(-o,-d),o),p=f*(f+2*d)+l):(u=Math.max(0,-(a*o+c)),f=u>0?o:Math.min(Math.max(-o,-d),o),p=-u*u+f*(f+2*d)+l);else f=a>0?-o:o,u=Math.max(0,-(a*f+c)),p=-u*u+f*(f+2*d)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(aa).addScaledVector(Vo,f),p}intersectSphere(t,e){ui.subVectors(t.center,this.origin);const i=ui.dot(this.direction),s=ui.dot(ui)-i*i,o=t.radius*t.radius;if(s>o)return null;const a=Math.sqrt(o-s),c=i-a,d=i+a;return d<0?null:c<0?this.at(d,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,a,c,d;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(c=(t.min.z-f.z)*u,d=(t.max.z-f.z)*u):(c=(t.max.z-f.z)*u,d=(t.min.z-f.z)*u),i>d||c>s)||((c>i||i!==i)&&(i=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,i,s,o){ca.subVectors(e,t),Go.subVectors(i,t),la.crossVectors(ca,Go);let a=this.direction.dot(la),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Di.subVectors(this.origin,t);const d=c*this.direction.dot(Go.crossVectors(Di,Go));if(d<0)return null;const l=c*this.direction.dot(ca.cross(Di));if(l<0||d+l>a)return null;const h=-c*Di.dot(la);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,i,s,o,a,c,d,l,h,u,f,p,g,v,_){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,a,c,d,l,h,u,f,p,g,v,_)}set(t,e,i,s,o,a,c,d,l,h,u,f,p,g,v,_){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=a,m[9]=c,m[13]=d,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),o=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),d=Math.cos(s),l=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=a*h,p=a*u,g=c*h,v=c*u;e[0]=d*h,e[4]=-d*u,e[8]=l,e[1]=p+g*l,e[5]=f-v*l,e[9]=-c*d,e[2]=v-f*l,e[6]=g+p*l,e[10]=a*d}else if(t.order==="YXZ"){const f=d*h,p=d*u,g=l*h,v=l*u;e[0]=f+v*c,e[4]=g*c-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-c,e[2]=p*c-g,e[6]=v+f*c,e[10]=a*d}else if(t.order==="ZXY"){const f=d*h,p=d*u,g=l*h,v=l*u;e[0]=f-v*c,e[4]=-a*u,e[8]=g+p*c,e[1]=p+g*c,e[5]=a*h,e[9]=v-f*c,e[2]=-a*l,e[6]=c,e[10]=a*d}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=c*h,v=c*u;e[0]=d*h,e[4]=g*l-p,e[8]=f*l+v,e[1]=d*u,e[5]=v*l+f,e[9]=p*l-g,e[2]=-l,e[6]=c*d,e[10]=a*d}else if(t.order==="YZX"){const f=a*d,p=a*l,g=c*d,v=c*l;e[0]=d*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-c*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*d,p=a*l,g=c*d,v=c*l;e[0]=d*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=c*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,zu)}lookAt(t,e,i){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ii.crossVectors(i,An),Ii.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ii.crossVectors(i,An)),Ii.normalize(),Wo.crossVectors(An,Ii),s[0]=Ii.x,s[4]=Wo.x,s[8]=An.x,s[1]=Ii.y,s[5]=Wo.y,s[9]=An.y,s[2]=Ii.z,s[6]=Wo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,a=i[0],c=i[4],d=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],_=i[10],m=i[14],x=i[3],w=i[7],y=i[11],P=i[15],T=s[0],A=s[4],I=s[8],E=s[12],S=s[1],D=s[5],O=s[9],U=s[13],z=s[2],H=s[6],V=s[10],j=s[14],Z=s[3],tt=s[7],Mt=s[11],lt=s[15];return o[0]=a*T+c*S+d*z+l*Z,o[4]=a*A+c*D+d*H+l*tt,o[8]=a*I+c*O+d*V+l*Mt,o[12]=a*E+c*U+d*j+l*lt,o[1]=h*T+u*S+f*z+p*Z,o[5]=h*A+u*D+f*H+p*tt,o[9]=h*I+u*O+f*V+p*Mt,o[13]=h*E+u*U+f*j+p*lt,o[2]=g*T+v*S+_*z+m*Z,o[6]=g*A+v*D+_*H+m*tt,o[10]=g*I+v*O+_*V+m*Mt,o[14]=g*E+v*U+_*j+m*lt,o[3]=x*T+w*S+y*z+P*Z,o[7]=x*A+w*D+y*H+P*tt,o[11]=x*I+w*O+y*V+P*Mt,o[15]=x*E+w*U+y*j+P*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],d=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],_=t[11],m=t[15];return g*(+o*d*u-s*l*u-o*c*f+i*l*f+s*c*p-i*d*p)+v*(+e*d*p-e*l*f+o*a*f-s*a*p+s*l*h-o*d*h)+_*(+e*l*u-e*c*p-o*a*u+i*a*p+o*c*h-i*l*h)+m*(-s*c*h-e*d*u+e*c*f+s*a*u-i*a*f+i*d*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],d=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],_=t[14],m=t[15],x=u*_*l-v*f*l+v*d*p-c*_*p-u*d*m+c*f*m,w=g*f*l-h*_*l-g*d*p+a*_*p+h*d*m-a*f*m,y=h*v*l-g*u*l+g*c*p-a*v*p-h*c*m+a*u*m,P=g*u*d-h*v*d-g*c*f+a*v*f+h*c*_-a*u*_,T=e*x+i*w+s*y+o*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(v*f*o-u*_*o-v*s*p+i*_*p+u*s*m-i*f*m)*A,t[2]=(c*_*o-v*d*o+v*s*l-i*_*l-c*s*m+i*d*m)*A,t[3]=(u*d*o-c*f*o-u*s*l+i*f*l+c*s*p-i*d*p)*A,t[4]=w*A,t[5]=(h*_*o-g*f*o+g*s*p-e*_*p-h*s*m+e*f*m)*A,t[6]=(g*d*o-a*_*o-g*s*l+e*_*l+a*s*m-e*d*m)*A,t[7]=(a*f*o-h*d*o+h*s*l-e*f*l-a*s*p+e*d*p)*A,t[8]=y*A,t[9]=(g*u*o-h*v*o-g*i*p+e*v*p+h*i*m-e*u*m)*A,t[10]=(a*v*o-g*c*o+g*i*l-e*v*l-a*i*m+e*c*m)*A,t[11]=(h*c*o-a*u*o-h*i*l+e*u*l+a*i*p-e*c*p)*A,t[12]=P*A,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*_+e*u*_)*A,t[14]=(g*c*s-a*v*s-g*i*d+e*v*d+a*i*_-e*c*_)*A,t[15]=(a*u*s-h*c*s+h*i*d-e*u*d-a*i*f+e*c*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,a=t.x,c=t.y,d=t.z,l=o*a,h=o*c;return this.set(l*a+i,l*c-s*d,l*d+s*c,0,l*c+s*d,h*c+i,h*d-s*a,0,l*d-s*c,h*d+s*a,o*d*d+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,a=e._y,c=e._z,d=e._w,l=o+o,h=a+a,u=c+c,f=o*l,p=o*h,g=o*u,v=a*h,_=a*u,m=c*u,x=d*l,w=d*h,y=d*u,P=i.x,T=i.y,A=i.z;return s[0]=(1-(v+m))*P,s[1]=(p+y)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(f+m))*T,s[6]=(_+x)*T,s[7]=0,s[8]=(g+w)*A,s[9]=(_-x)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Es.set(s[0],s[1],s[2]).length();const a=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const l=1/o,h=1/a,u=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,o,a,c=ii,d=!1){const l=this.elements,h=2*o/(e-t),u=2*o/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s);let g,v;if(d)g=o/(a-o),v=a*o/(a-o);else if(c===ii)g=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(c===Pr)g=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,a,c=ii,d=!1){const l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,v;if(d)g=1/(a-o),v=a/(a-o);else if(c===ii)g=-2/(a-o),v=-(a+o)/(a-o);else if(c===Pr)g=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Es=new F,Wn=new ve,Ou=new F(0,0,0),zu=new F(1,1,1),Ii=new F,Wo=new F,An=new F,Wl=new ve,Xl=new Vi;class Yn{constructor(t=0,e=0,i=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],a=s[4],c=s[8],d=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bu=0;const ql=new F,Ts=new Vi,fi=new ve,Xo=new F,lo=new F,ku=new F,Hu=new Vi,Zl=new F(1,0,0),$l=new F(0,1,0),jl=new F(0,0,1),Kl={type:"added"},Vu={type:"removed"},As={type:"childadded",child:null},da={type:"childremoved",child:null};class je extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new F,e=new Yn,i=new Vi,s=new F(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new le}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xo.copy(t):Xo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(lo,Xo,this.up):fi.lookAt(Xo,lo,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(fi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let l=0,h=d.length;l<h;l++){const u=d[l];o(t.shapes,u)}else o(t.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,l=this.material.length;d<l;d++)c.push(o(t.materials,this.material[d]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];s.animations.push(o(t.animations,d))}}if(e){const c=a(t.geometries),d=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);c.length>0&&(i.geometries=c),d.length>0&&(i.materials=d),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(c){const d=[];for(const l in c){const h=c[l];delete h.metadata,d.push(h)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}je.DEFAULT_UP=new F(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new F,pi=new F,ha=new F,mi=new F,Cs=new F,Rs=new F,Jl=new F,ua=new F,fa=new F,pa=new F,ma=new De,ga=new De,_a=new De;class $n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Xn.subVectors(s,e),pi.subVectors(i,e),ha.subVectors(t,e);const a=Xn.dot(Xn),c=Xn.dot(pi),d=Xn.dot(ha),l=pi.dot(pi),h=pi.dot(ha),u=a*l-c*c;if(u===0)return o.set(0,0,0),null;const f=1/u,p=(l*d-c*h)*f,g=(a*h-c*d)*f;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,s,o,a,c,d){return this.getBarycoord(t,e,i,s,mi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,mi.x),d.addScaledVector(a,mi.y),d.addScaledVector(c,mi.z),d)}static getInterpolatedAttribute(t,e,i,s,o,a){return ma.setScalar(0),ga.setScalar(0),_a.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,i),_a.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ma,o.x),a.addScaledVector(ga,o.y),a.addScaledVector(_a,o.z),a}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),pi.subVectors(t,e),Xn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Xn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return $n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let a,c;Cs.subVectors(s,i),Rs.subVectors(o,i),ua.subVectors(t,i);const d=Cs.dot(ua),l=Rs.dot(ua);if(d<=0&&l<=0)return e.copy(i);fa.subVectors(t,s);const h=Cs.dot(fa),u=Rs.dot(fa);if(h>=0&&u<=h)return e.copy(s);const f=d*u-h*l;if(f<=0&&d>=0&&h<=0)return a=d/(d-h),e.copy(i).addScaledVector(Cs,a);pa.subVectors(t,o);const p=Cs.dot(pa),g=Rs.dot(pa);if(g>=0&&p<=g)return e.copy(o);const v=p*l-d*g;if(v<=0&&l>=0&&g<=0)return c=l/(l-g),e.copy(i).addScaledVector(Rs,c);const _=h*g-p*u;if(_<=0&&u-h>=0&&p-g>=0)return Jl.subVectors(o,s),c=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Jl,c);const m=1/(_+v+f);return a=v*m,c=f*m,e.copy(i).addScaledVector(Cs,a).addScaledVector(Rs,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const R0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},qo={h:0,s:0,l:0};function va(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=cl(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=va(a,o,t+1/3),this.g=va(a,o,t),this.b=va(a,o,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=R0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return _e.workingToColorSpace(dn.copy(this),t),Math.round(ce(dn.r*255,0,255))*65536+Math.round(ce(dn.g*255,0,255))*256+Math.round(ce(dn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(dn.copy(this),e);const i=dn.r,s=dn.g,o=dn.b,a=Math.max(i,s,o),c=Math.min(i,s,o);let d,l;const h=(c+a)/2;if(c===a)d=0,l=0;else{const u=a-c;switch(l=h<=.5?u/(a+c):u/(2-a-c),a){case i:d=(s-o)/u+(s<o?6:0);break;case s:d=(o-i)/u+2;break;case o:d=(i-s)/u+4;break}d/=6}return t.h=d,t.s=l,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Be){_e.workingToColorSpace(dn.copy(this),t);const e=dn.r,i=dn.g,s=dn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(qo);const i=yo(Li.h,qo.h,e),s=yo(Li.s,qo.s,e),o=yo(Li.l,qo.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new jt;jt.NAMES=R0;let Gu=0;class Xi extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Vs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Ya,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Ya&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const a=[];for(const c in o){const d=o[c];delete d.metadata,a.push(d)}return a}if(e){const o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class eo extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=d0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ke=new F,Zo=new yt;let Wu=0;class In{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array),s=pn(s,this.array),o=pn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ol&&(t.usage=this.usage),t}}class P0 extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class D0 extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class de extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Xu=0;const Fn=new ve,xa=new je,Ps=new F,Cn=new Wi,ho=new Wi,tn=new F;class Xe extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A0(t)?D0:P0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new le().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const c=e[o];ho.setFromBufferAttribute(c),this.morphTargetsRelative?(tn.addVectors(Cn.min,ho.min),Cn.expandByPoint(tn),tn.addVectors(Cn.max,ho.max),Cn.expandByPoint(tn)):(Cn.expandByPoint(ho.min),Cn.expandByPoint(ho.max))}Cn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)tn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let o=0,a=e.length;o<a;o++){const c=e[o],d=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)tn.fromBufferAttribute(c,l),d&&(Ps.fromBufferAttribute(t,l),tn.add(Ps)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),c=[],d=[];for(let I=0;I<i.count;I++)c[I]=new F,d[I]=new F;const l=new F,h=new F,u=new F,f=new yt,p=new yt,g=new yt,v=new F,_=new F;function m(I,E,S){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),f.fromBufferAttribute(o,I),p.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),_.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),c[I].add(v),c[E].add(v),c[S].add(v),d[I].add(_),d[E].add(_),d[S].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,E=x.length;I<E;++I){const S=x[I],D=S.start,O=S.count;for(let U=D,z=D+O;U<z;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const w=new F,y=new F,P=new F,T=new F;function A(I){P.fromBufferAttribute(s,I),T.copy(P);const E=c[I];w.copy(E),w.sub(P.multiplyScalar(P.dot(E))).normalize(),y.crossVectors(T,E);const D=y.dot(d[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,D)}for(let I=0,E=x.length;I<E;++I){const S=x[I],D=S.start,O=S.count;for(let U=D,z=D+O;U<z;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new F,o=new F,a=new F,c=new F,d=new F,l=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),a.fromBufferAttribute(e,_),h.subVectors(a,o),u.subVectors(s,o),h.cross(u),c.fromBufferAttribute(i,g),d.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.add(h),d.add(h),l.add(h),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(v,d.x,d.y,d.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,o),u.subVectors(s,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(c,d){const l=c.array,h=c.itemSize,u=c.normalized,f=new l.constructor(d.length*h);let p=0,g=0;for(let v=0,_=d.length;v<_;v++){c.isInterleavedBufferAttribute?p=d[v]*c.data.stride+c.offset:p=d[v]*h;for(let m=0;m<h;m++)f[g++]=l[p++]}return new In(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,i=this.index.array,s=this.attributes;for(const c in s){const d=s[c],l=t(d,i);e.setAttribute(c,l)}const o=this.morphAttributes;for(const c in o){const d=[],l=o[c];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);d.push(p)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let c=0,d=a.length;c<d;c++){const l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const l in d)d[l]!==void 0&&(t[l]=d[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const d in i){const l=i[d];t.data.attributes[d]=l.toJSON(t.data)}const s={};let o=!1;for(const d in this.morphAttributes){const l=this.morphAttributes[d],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[d]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new ve,Yi=new Uo,$o=new _s,Ql=new F,jo=new F,Ko=new F,Jo=new F,Ma=new F,Yo=new F,td=new F,Qo=new F;class _t extends je{constructor(t=new Xe,e=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const c=this.morphTargetInfluences;if(o&&c){Yo.set(0,0,0);for(let d=0,l=o.length;d<l;d++){const h=c[d],u=o[d];h!==0&&(Ma.fromBufferAttribute(u,t),a?Yo.addScaledVector(Ma,h):Yo.addScaledVector(Ma.sub(e),h))}e.add(Yo)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(o),Yi.copy(t.ray).recast(t.near),!($o.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere($o,Ql)===null||Yi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Yl.copy(o).invert(),Yi.copy(t.ray).applyMatrix4(Yl),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s;const o=this.geometry,a=this.material,c=o.index,d=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const _=f[g],m=a[_.materialIndex],x=Math.max(_.start,p.start),w=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let y=x,P=w;y<P;y+=3){const T=c.getX(y),A=c.getX(y+1),I=c.getX(y+2);s=tr(this,m,t,i,l,h,u,T,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let _=g,m=v;_<m;_+=3){const x=c.getX(_),w=c.getX(_+1),y=c.getX(_+2);s=tr(this,a,t,i,l,h,u,x,w,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const _=f[g],m=a[_.materialIndex],x=Math.max(_.start,p.start),w=Math.min(d.count,Math.min(_.start+_.count,p.start+p.count));for(let y=x,P=w;y<P;y+=3){const T=y,A=y+1,I=y+2;s=tr(this,m,t,i,l,h,u,T,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(d.count,p.start+p.count);for(let _=g,m=v;_<m;_+=3){const x=_,w=_+1,y=_+2;s=tr(this,a,t,i,l,h,u,x,w,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function qu(n,t,e,i,s,o,a,c){let d;if(t.side===hn?d=i.intersectTriangle(a,o,s,!0,c):d=i.intersectTriangle(s,o,a,t.side===Hi,c),d===null)return null;Qo.copy(c),Qo.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Qo);return l<e.near||l>e.far?null:{distance:l,point:Qo.clone(),object:n}}function tr(n,t,e,i,s,o,a,c,d,l){n.getVertexPosition(c,jo),n.getVertexPosition(d,Ko),n.getVertexPosition(l,Jo);const h=qu(n,t,e,i,jo,Ko,Jo,td);if(h){const u=new F;$n.getBarycoord(td,jo,Ko,Jo,u),s&&(h.uv=$n.getInterpolatedAttribute(s,c,d,l,u,new yt)),o&&(h.uv1=$n.getInterpolatedAttribute(o,c,d,l,u,new yt)),a&&(h.normal=$n.getInterpolatedAttribute(a,c,d,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:c,b:d,c:l,normal:new F,materialIndex:0};$n.getNormal(jo,Ko,Jo,f.normal),h.face=f,h.barycoord=u}return h}class _n extends Xe{constructor(t=1,e=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};const c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const d=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,o,0),g("z","y","x",1,-1,i,e,-t,a,o,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(d),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,_,m,x,w,y,P,T,A,I,E){const S=y/A,D=P/I,O=y/2,U=P/2,z=T/2,H=A+1,V=I+1;let j=0,Z=0;const tt=new F;for(let Mt=0;Mt<V;Mt++){const lt=Mt*D-U;for(let St=0;St<H;St++){const ft=St*S-O;tt[v]=ft*x,tt[_]=lt*w,tt[m]=z,l.push(tt.x,tt.y,tt.z),tt[v]=0,tt[_]=0,tt[m]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(St/A),u.push(1-Mt/I),j+=1}}for(let Mt=0;Mt<I;Mt++)for(let lt=0;lt<A;lt++){const St=f+lt+H*Mt,ft=f+lt+H*(Mt+1),Ct=f+(lt+1)+H*(Mt+1),Ft=f+(lt+1)+H*Mt;d.push(St,ft,Ft),d.push(ft,Ct,Ft),Z+=6}c.addGroup(p,Z,E),p+=Z,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){const t={};for(let e=0;e<n.length;e++){const i=Ys(n[e]);for(const s in i)t[s]=i[s]}return t}function Zu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function I0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const Bn={clone:Ys,merge:mn};var $u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class L0 extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new F,ed=new yt,nd=new yt;class yn extends L0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,i,s,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(So*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const d=a.fullWidth,l=a.fullHeight;o+=a.offsetX*s/d,e-=a.offsetY*i/l,s*=a.width/d,i*=a.height/l}const c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ds=-90,Is=1;class Ku extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Ds,Is,t,e);s.layers=this.layers,this.add(s);const o=new yn(Ds,Is,t,e);o.layers=this.layers,this.add(o);const a=new yn(Ds,Is,t,e);a.layers=this.layers,this.add(a);const c=new yn(Ds,Is,t,e);c.layers=this.layers,this.add(c);const d=new yn(Ds,Is,t,e);d.layers=this.layers,this.add(d);const l=new yn(Ds,Is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,a,c,d]=e;for(const l of e)this.remove(l);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,c,d,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,c),t.setRenderTarget(i,3,s),t.render(e,d),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class U0 extends rn{constructor(t=[],e=qs,i,s,o,a,c,d,l,h){super(t,e,i,s,o,a,c,d,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ju extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new U0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),o=new $e({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:en});o.uniforms.tEquirect.value=e;const a=new _t(s,o),c=e.minFilter;return e.minFilter===os&&(e.minFilter=kn),new Ku(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(o)}}class Ut extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yu={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,a=null;const c=this._targetRay,d=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const _=e.getJointPose(v,i),m=this._getHandJoint(l,v);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Wr{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new Wr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class N0 extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class hl extends rn{constructor(t=null,e=1,i=1,s,o,a,c,d,l=on,h=on,u,f){super(null,a,c,d,l,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class id extends In{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new ve,sd=new ve,er=[],od=new Wi,Qu=new ve,uo=new _t,fo=new _s;class Ni extends _t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new id(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),od.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(od)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),fo.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),t.ray.intersectsSphere(fo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ls),sd.multiplyMatrices(i,Ls),uo.matrixWorld=sd,uo.raycast(t,er);for(let a=0,c=er.length;a<c;a++){const d=er[a];d.instanceId=o,d.object=this,e.push(d)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new id(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(s*this.count),s,this.count,il,ni));const o=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const c=this.geometry.morphTargetsRelative?1:1-a,d=s*t;o[d]=c,o.set(i,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ya=new F,tf=new F,ef=new le;class Oi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ya.subVectors(i,e).cross(tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ef.getNormalMatrix(t),s=this.coplanarPoint(ya).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new _s,nf=new yt(.5,.5),nr=new F;class ul{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,o=new Oi,a=new Oi){this.planes=[t,e,i,s,o,a]}set(t,e,i,s,o,a){const c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){const s=this.planes,o=t.elements,a=o[0],c=o[1],d=o[2],l=o[3],h=o[4],u=o[5],f=o[6],p=o[7],g=o[8],v=o[9],_=o[10],m=o[11],x=o[12],w=o[13],y=o[14],P=o[15];if(s[0].setComponents(l-a,p-h,m-g,P-x).normalize(),s[1].setComponents(l+a,p+h,m+g,P+x).normalize(),s[2].setComponents(l+c,p+u,m+v,P+w).normalize(),s[3].setComponents(l-c,p-u,m-v,P-w).normalize(),i)s[4].setComponents(d,f,_,y).normalize(),s[5].setComponents(l-d,p-f,m-_,P-y).normalize();else if(s[4].setComponents(l-d,p-f,m-_,P-y).normalize(),e===ii)s[5].setComponents(l+d,p+f,m+_,P+y).normalize();else if(e===Pr)s[5].setComponents(d,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=nf.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class F0 extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dr=new F,Ir=new F,rd=new ve,po=new Uo,ir=new _s,wa=new F,ad=new F;class sf extends je{constructor(t=new Xe,e=new F0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Dr.fromBufferAttribute(e,s-1),Ir.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Dr.distanceTo(Ir);t.setAttribute("lineDistance",new de(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(s),ir.radius+=o,t.ray.intersectsSphere(ir)===!1)return;rd.copy(s).invert(),po.copy(t.ray).applyMatrix4(rd);const c=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,_=g-1;v<_;v+=l){const m=h.getX(v),x=h.getX(v+1),w=sr(this,t,po,d,m,x,v);w&&e.push(w)}if(this.isLineLoop){const v=h.getX(g-1),_=h.getX(p),m=sr(this,t,po,d,v,_,g-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,_=g-1;v<_;v+=l){const m=sr(this,t,po,d,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=sr(this,t,po,d,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function sr(n,t,e,i,s,o,a){const c=n.geometry.attributes.position;if(Dr.fromBufferAttribute(c,s),Ir.fromBufferAttribute(c,o),e.distanceSqToSegment(Dr,Ir,wa,ad)>i)return;wa.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(wa);if(!(l<t.near||l>t.far))return{distance:l,point:ad.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const cd=new F,ld=new F;class of extends sf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)cd.fromBufferAttribute(e,s),ld.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cd.distanceTo(ld);t.setAttribute("lineDistance",new de(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class O0 extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dd=new ve,Bc=new Uo,or=new _s,rr=new F;class rf extends je{constructor(t=new Xe,e=new O0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(s),or.radius+=o,t.ray.intersectsSphere(or)===!1)return;dd.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(dd);const c=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const _=l.getX(g);rr.fromBufferAttribute(u,_),hd(rr,_,d,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,v=p;g<v;g++)rr.fromBufferAttribute(u,g),hd(rr,g,d,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}}function hd(n,t,e,i,s,o,a){const c=Bc.distanceSqToPoint(n);if(c<e){const d=new F;Bc.closestPointToPoint(n,d),d.applyMatrix4(i);const l=s.ray.origin.distanceTo(d);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(c),point:d,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ai extends rn{constructor(t,e,i,s,o,a,c,d,l){super(t,e,i,s,o,a,c,d,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fl extends rn{constructor(t,e,i=ds,s,o,a,c=on,d=on,l,h=Ao,u=1){if(h!==Ao&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,o,a,c,d,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class z0 extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class pl extends Xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],a=[],c=[],d=[],l=new F,h=new yt;a.push(0,0,0),c.push(0,0,1),d.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,d.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ae extends Xe{constructor(t=1,e=1,i=1,s=32,o=1,a=!1,c=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:d};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],p=[];let g=0;const v=[],_=i/2;let m=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function x(){const y=new F,P=new F;let T=0;const A=(e-t)/i;for(let I=0;I<=o;I++){const E=[],S=I/o,D=S*(e-t)+t;for(let O=0;O<=s;O++){const U=O/s,z=U*d+c,H=Math.sin(z),V=Math.cos(z);P.x=D*H,P.y=-S*i+_,P.z=D*V,u.push(P.x,P.y,P.z),y.set(H,A,V).normalize(),f.push(y.x,y.y,y.z),p.push(U,1-S),E.push(g++)}v.push(E)}for(let I=0;I<s;I++)for(let E=0;E<o;E++){const S=v[E][I],D=v[E+1][I],O=v[E+1][I+1],U=v[E][I+1];(t>0||E!==0)&&(h.push(S,D,U),T+=3),(e>0||E!==o-1)&&(h.push(D,O,U),T+=3)}l.addGroup(m,T,0),m+=T}function w(y){const P=g,T=new yt,A=new F;let I=0;const E=y===!0?t:e,S=y===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,_*S,0),f.push(0,S,0),p.push(.5,.5),g++;const D=g;for(let O=0;O<=s;O++){const z=O/s*d+c,H=Math.cos(z),V=Math.sin(z);A.x=E*V,A.y=_*S,A.z=E*H,u.push(A.x,A.y,A.z),f.push(0,S,0),T.x=H*.5+.5,T.y=V*.5*S+.5,p.push(T.x,T.y),g++}for(let O=0;O<s;O++){const U=P+O,z=D+O;y===!0?h.push(z,z+1,U):h.push(z+1,z,U),I+=3}l.addGroup(m,I,y===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ws extends Ae{constructor(t=1,e=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(0,t,e,i,s,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new Ws(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends Xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],a=[];c(s),l(i),h(),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(o.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(x){const w=new F,y=new F,P=new F;for(let T=0;T<e.length;T+=3)p(e[T+0],w),p(e[T+1],y),p(e[T+2],P),d(w,y,P,x)}function d(x,w,y,P){const T=P+1,A=[];for(let I=0;I<=T;I++){A[I]=[];const E=x.clone().lerp(y,I/T),S=w.clone().lerp(y,I/T),D=T-I;for(let O=0;O<=D;O++)O===0&&I===T?A[I][O]=E:A[I][O]=E.clone().lerp(S,O/D)}for(let I=0;I<T;I++)for(let E=0;E<2*(T-I)-1;E++){const S=Math.floor(E/2);E%2===0?(f(A[I][S+1]),f(A[I+1][S]),f(A[I][S])):(f(A[I][S+1]),f(A[I+1][S+1]),f(A[I+1][S]))}}function l(x){const w=new F;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(x),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function h(){const x=new F;for(let w=0;w<o.length;w+=3){x.x=o[w+0],x.y=o[w+1],x.z=o[w+2];const y=_(x)/2/Math.PI+.5,P=m(x)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const w=a[x+0],y=a[x+2],P=a[x+4],T=Math.max(w,y,P),A=Math.min(w,y,P);T>.9&&A<.1&&(w<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){o.push(x.x,x.y,x.z)}function p(x,w){const y=x*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){const x=new F,w=new F,y=new F,P=new F,T=new yt,A=new yt,I=new yt;for(let E=0,S=0;E<o.length;E+=9,S+=6){x.set(o[E+0],o[E+1],o[E+2]),w.set(o[E+3],o[E+4],o[E+5]),y.set(o[E+6],o[E+7],o[E+8]),T.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),P.copy(x).add(w).add(y).divideScalar(3);const D=_(P);v(T,S+0,x,D),v(A,S+2,w,D),v(I,S+4,y,D)}}function v(x,w,y,P){P<0&&x.x===1&&(a[w]=x.x-1),y.x===0&&y.z===0&&(a[w]=P/2/Math.PI+.5)}function _(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.vertices,t.indices,t.radius,t.details)}}class ml extends Xr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ml(t.radius,t.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let c=0,d=o-1,l;for(;c<=d;)if(s=Math.floor(c+(d-c)/2),l=i[s]-a,l<0)c=s+1;else if(l>0)d=s-1;else{d=s;break}if(s=d,i[s]===a)return s/(o-1);const h=i[s],f=i[s+1]-h,p=(a-h)/f;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const a=this.getPoint(s),c=this.getPoint(o),d=e||(a.isVector2?new yt:new F);return d.copy(c).sub(a).normalize(),d}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new F,s=[],o=[],a=[],c=new F,d=new ve;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new F)}o[0]=new F,a[0]=new F;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],c),a[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(s[p-1],s[p]),c.length()>Number.EPSILON){c.normalize();const g=Math.acos(ce(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(d.makeRotationAxis(c,g))}a[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(ce(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(d.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends ai{constructor(t=0,e=0,i=1,s=1,o=0,a=Math.PI*2,c=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=d}getPoint(t,e=new yt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);const c=this.aStartAngle+t*o;let d=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=d-this.aX,p=l-this.aY;d=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(d,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class af extends gl{constructor(t,e,i,s,o,a){super(t,e,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let n=0,t=0,e=0,i=0;function s(o,a,c,d){n=o,t=c,e=-3*o+3*a-2*c-d,i=2*o-2*a+c+d}return{initCatmullRom:function(o,a,c,d,l){s(a,c,l*(c-o),l*(d-a))},initNonuniformCatmullRom:function(o,a,c,d,l,h,u){let f=(a-o)/l-(c-o)/(l+h)+(c-a)/h,p=(c-a)/h-(d-a)/(h+u)+(d-c)/u;f*=h,p*=h,s(a,c,f,p)},calc:function(o){const a=o*o,c=a*o;return n+t*o+e*a+i*c}}}const ar=new F,ba=new _l,Ea=new _l,Ta=new _l;class Si extends ai{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t;let c=Math.floor(a),d=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:d===0&&c===o-1&&(c=o-2,d=1);let l,h;this.closed||c>0?l=s[(c-1)%o]:(ar.subVectors(s[0],s[1]).add(s[0]),l=ar);const u=s[c%o],f=s[(c+1)%o];if(this.closed||c+2<o?h=s[(c+2)%o]:(ar.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),_<1e-4&&(_=v),ba.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,_),Ea.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,_),Ta.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,_)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ea.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ta.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(ba.calc(d),Ea.calc(d),Ta.calc(d)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ud(n,t,e,i,s){const o=(i-t)*.5,a=(s-e)*.5,c=n*n,d=n*c;return(2*e-2*i+o+a)*d+(-3*e+3*i-2*o-a)*c+o*n+e}function cf(n,t){const e=1-n;return e*e*t}function lf(n,t){return 2*(1-n)*n*t}function df(n,t){return n*n*t}function wo(n,t,e,i){return cf(n,t)+lf(n,e)+df(n,i)}function hf(n,t){const e=1-n;return e*e*e*t}function uf(n,t){const e=1-n;return 3*e*e*n*t}function ff(n,t){return 3*(1-n)*n*n*t}function pf(n,t){return n*n*n*t}function bo(n,t,e,i,s){return hf(n,t)+uf(n,e)+ff(n,i)+pf(n,s)}class B0 extends ai{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(bo(t,s.x,o.x,a.x,c.x),bo(t,s.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mf extends ai{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(bo(t,s.x,o.x,a.x,c.x),bo(t,s.y,o.y,a.y,c.y),bo(t,s.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class k0 extends ai{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends ai{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H0 extends ai{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(wo(t,s.x,o.x,a.x),wo(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class V0 extends ai{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,a=this.v2;return i.set(wo(t,s.x,o.x,a.x),wo(t,s.y,o.y,a.y),wo(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G0 extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,s=this.points,o=(s.length-1)*t,a=Math.floor(o),c=o-a,d=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(ud(c,d.x,l.x,h.x,u.x),ud(c,d.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var Lr=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:Si,CubicBezierCurve:B0,CubicBezierCurve3:mf,EllipseCurve:gl,LineCurve:k0,LineCurve3:gf,QuadraticBezierCurve:H0,QuadraticBezierCurve3:V0,SplineCurve:G0});class _f extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const a=s[o]-i,c=this.curves[o],d=c.getLength(),l=d===0?0:1-a/d;return c.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const a=o[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,d=a.getPoints(c);for(let l=0;l<d.length;l++){const h=d[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Lr[s.type]().fromJSON(s))}return this}}class Ur extends _f{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new k0(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new H0(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,a){const c=new B0(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new G0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,a){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(t+c,e+d,i,s,o,a),this}absarc(t,e,i,s,o,a){return this.absellipse(t,e,i,i,s,o,a),this}ellipse(t,e,i,s,o,a,c,d){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,a,c,d),this}absellipse(t,e,i,s,o,a,c,d){const l=new gl(t,e,i,s,o,a,c,d);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ri extends Ur{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ur().fromJSON(s))}return this}}function vf(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=W0(n,0,s,e,!0);const a=[];if(!o||o.next===o.prev)return a;let c,d,l;if(i&&(o=wf(n,t,o,e)),n.length>80*e){c=1/0,d=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const p=n[f],g=n[f+1];p<c&&(c=p),g<d&&(d=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-c,u-d),l=l!==0?32767/l:0}return Po(o,a,e,c,d,l,0),a}function W0(n,t,e,i,s){let o;if(s===Uf(n,t,e,i)>0)for(let a=t;a<e;a+=i)o=fd(a/i|0,n[a],n[a+1],o);else for(let a=e-i;a>=t;a-=i)o=fd(a/i|0,n[a],n[a+1],o);return o&&Qs(o,o.next)&&(Io(o),o=o.next),o}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||We(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Po(n,t,e,i,s,o,a){if(!n)return;!a&&o&&Cf(n,i,s,o);let c=n;for(;n.prev!==n.next;){const d=n.prev,l=n.next;if(o?Mf(n,i,s,o):xf(n)){t.push(d.i,n.i,l.i),Io(n),n=l.next,c=l.next;continue}if(n=l,n===c){a?a===1?(n=Sf(hs(n),t),Po(n,t,e,i,s,o,2)):a===2&&yf(n,t,e,i,s,o):Po(hs(n),t,e,i,s,o,1);break}}}function xf(n){const t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;const s=t.x,o=e.x,a=i.x,c=t.y,d=e.y,l=i.y,h=Math.min(s,o,a),u=Math.min(c,d,l),f=Math.max(s,o,a),p=Math.max(c,d,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&vo(s,c,o,d,a,l,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mf(n,t,e,i){const s=n.prev,o=n,a=n.next;if(We(s,o,a)>=0)return!1;const c=s.x,d=o.x,l=a.x,h=s.y,u=o.y,f=a.y,p=Math.min(c,d,l),g=Math.min(h,u,f),v=Math.max(c,d,l),_=Math.max(h,u,f),m=kc(p,g,t,e,i),x=kc(v,_,t,e,i);let w=n.prevZ,y=n.nextZ;for(;w&&w.z>=m&&y&&y.z<=x;){if(w.x>=p&&w.x<=v&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&vo(c,h,d,u,l,f,w.x,w.y)&&We(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=_&&y!==s&&y!==a&&vo(c,h,d,u,l,f,y.x,y.y)&&We(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=v&&w.y>=g&&w.y<=_&&w!==s&&w!==a&&vo(c,h,d,u,l,f,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=_&&y!==s&&y!==a&&vo(c,h,d,u,l,f,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sf(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Qs(i,s)&&q0(i,e,e.next,s)&&Do(i,s)&&Do(s,i)&&(t.push(i.i,e.i,s.i),Io(e),Io(e.next),e=n=s),e=e.next}while(e!==n);return hs(e)}function yf(n,t,e,i,s,o){let a=n;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&Df(a,c)){let d=Z0(a,c);a=hs(a,a.next),d=hs(d,d.next),Po(a,t,e,i,s,o,0),Po(d,t,e,i,s,o,0);return}c=c.next}a=a.next}while(a!==n)}function wf(n,t,e,i){const s=[];for(let o=0,a=t.length;o<a;o++){const c=t[o]*i,d=o<a-1?t[o+1]*i:n.length,l=W0(n,c,d,i,!1);l===l.next&&(l.steiner=!0),s.push(Pf(l))}s.sort(bf);for(let o=0;o<s.length;o++)e=Ef(s[o],e);return e}function bf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ef(n,t){const e=Tf(n,t);if(!e)return t;const i=Z0(e,n);return hs(i,i.next),hs(e,e.next)}function Tf(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,a;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>o&&(o=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const c=a,d=a.x,l=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=d&&i!==e.x&&X0(s<l?i:o,s,d,l,s<l?o:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Do(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Af(a,e)))&&(a=e,h=u)}e=e.next}while(e!==c);return a}function Af(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function Cf(n,t,e,i){let s=n;do s.z===0&&(s.z=kc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Rf(s)}function Rf(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let l=0;l<e&&(c++,a=a.nextZ,!!a);l++);let d=e;for(;c>0||d>0&&a;)c!==0&&(d===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,d--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=a}o.nextZ=null,e*=2}while(t>1);return n}function kc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function X0(n,t,e,i,s,o,a,c){return(s-a)*(t-c)>=(n-a)*(o-c)&&(n-a)*(i-c)>=(e-a)*(t-c)&&(e-a)*(o-c)>=(s-a)*(i-c)}function vo(n,t,e,i,s,o,a,c){return!(n===a&&t===c)&&X0(n,t,e,i,s,o,a,c)}function Df(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!If(n,t)&&(Do(n,t)&&Do(t,n)&&Lf(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||Qs(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function q0(n,t,e,i){const s=lr(We(n,t,e)),o=lr(We(n,t,i)),a=lr(We(e,i,n)),c=lr(We(e,i,t));return!!(s!==o&&a!==c||s===0&&cr(n,e,t)||o===0&&cr(n,i,t)||a===0&&cr(e,n,i)||c===0&&cr(e,t,i))}function cr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lr(n){return n>0?1:n<0?-1:0}function If(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&q0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Do(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function Lf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Z0(n,t){const e=Hc(n.i,n.x,n.y),i=Hc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function fd(n,t,e,i){const s=Hc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(n,t,e,i){let s=0;for(let o=t,a=e-i;o<e;o+=i)s+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return s}class Nf{static triangulate(t,e,i=2){return vf(t,e,i)}}class yi{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return yi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];pd(t),md(i,t);let a=t.length;e.forEach(pd);for(let d=0;d<e.length;d++)s.push(a),a+=e[d].length,md(i,e[d]);const c=Nf.triangulate(i,s);for(let d=0;d<c.length;d+=3)o.push(c.slice(d,d+3));return o}}function pd(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class oi extends Xe{constructor(t=new ri([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let c=0,d=t.length;c<d;c++){const l=t[c];a(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(o,2)),this.computeVertexNormals();function a(c){const d=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Ff;let w,y=!1,P,T,A,I;m&&(w=m.getSpacedPoints(h),y=!0,f=!1,P=m.computeFrenetFrames(h,!1),T=new F,A=new F,I=new F),f||(_=0,p=0,g=0,v=0);const E=c.extractPoints(l);let S=E.shape;const D=E.holes;if(!yi.isClockWise(S)){S=S.reverse();for(let mt=0,st=D.length;mt<st;mt++){const ot=D[mt];yi.isClockWise(ot)&&(D[mt]=ot.reverse())}}function U(mt){const ot=10000000000000001e-36;let k=mt[0];for(let Y=1;Y<=mt.length;Y++){const L=Y%mt.length,$=mt[L],pt=$.x-k.x,Rt=$.y-k.y,R=pt*pt+Rt*Rt,b=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(k.x),Math.abs(k.y)),X=ot*b*b;if(R<=X){mt.splice(L,1),Y--;continue}k=$}}U(S),D.forEach(U);const z=D.length,H=S;for(let mt=0;mt<z;mt++){const st=D[mt];S=S.concat(st)}function V(mt,st,ot){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(st,ot)}const j=S.length;function Z(mt,st,ot){let k,Y,L;const $=mt.x-st.x,pt=mt.y-st.y,Rt=ot.x-mt.x,R=ot.y-mt.y,b=$*$+pt*pt,X=$*R-pt*Rt;if(Math.abs(X)>Number.EPSILON){const K=Math.sqrt(b),vt=Math.sqrt(Rt*Rt+R*R),ct=st.x-pt/K,kt=st.y+$/K,Lt=ot.x-R/vt,Gt=ot.y+Rt/vt,G=((Lt-ct)*R-(Gt-kt)*Rt)/($*R-pt*Rt);k=ct+$*G-mt.x,Y=kt+pt*G-mt.y;const W=k*k+Y*Y;if(W<=2)return new yt(k,Y);L=Math.sqrt(W/2)}else{let K=!1;$>Number.EPSILON?Rt>Number.EPSILON&&(K=!0):$<-Number.EPSILON?Rt<-Number.EPSILON&&(K=!0):Math.sign(pt)===Math.sign(R)&&(K=!0),K?(k=-pt,Y=$,L=Math.sqrt(b)):(k=$,Y=pt,L=Math.sqrt(b/2))}return new yt(k/L,Y/L)}const tt=[];for(let mt=0,st=H.length,ot=st-1,k=mt+1;mt<st;mt++,ot++,k++)ot===st&&(ot=0),k===st&&(k=0),tt[mt]=Z(H[mt],H[ot],H[k]);const Mt=[];let lt,St=tt.concat();for(let mt=0,st=z;mt<st;mt++){const ot=D[mt];lt=[];for(let k=0,Y=ot.length,L=Y-1,$=k+1;k<Y;k++,L++,$++)L===Y&&(L=0),$===Y&&($=0),lt[k]=Z(ot[k],ot[L],ot[$]);Mt.push(lt),St=St.concat(lt)}let ft;if(_===0)ft=yi.triangulateShape(H,D);else{const mt=[],st=[];for(let ot=0;ot<_;ot++){const k=ot/_,Y=p*Math.cos(k*Math.PI/2),L=g*Math.sin(k*Math.PI/2)+v;for(let $=0,pt=H.length;$<pt;$++){const Rt=V(H[$],tt[$],L);rt(Rt.x,Rt.y,-Y),k===0&&mt.push(Rt)}for(let $=0,pt=z;$<pt;$++){const Rt=D[$];lt=Mt[$];const R=[];for(let b=0,X=Rt.length;b<X;b++){const K=V(Rt[b],lt[b],L);rt(K.x,K.y,-Y),k===0&&R.push(K)}k===0&&st.push(R)}}ft=yi.triangulateShape(mt,st)}const Ct=ft.length,Ft=g+v;for(let mt=0;mt<j;mt++){const st=f?V(S[mt],St[mt],Ft):S[mt];y?(A.copy(P.normals[0]).multiplyScalar(st.x),T.copy(P.binormals[0]).multiplyScalar(st.y),I.copy(w[0]).add(A).add(T),rt(I.x,I.y,I.z)):rt(st.x,st.y,0)}for(let mt=1;mt<=h;mt++)for(let st=0;st<j;st++){const ot=f?V(S[st],St[st],Ft):S[st];y?(A.copy(P.normals[mt]).multiplyScalar(ot.x),T.copy(P.binormals[mt]).multiplyScalar(ot.y),I.copy(w[mt]).add(A).add(T),rt(I.x,I.y,I.z)):rt(ot.x,ot.y,u/h*mt)}for(let mt=_-1;mt>=0;mt--){const st=mt/_,ot=p*Math.cos(st*Math.PI/2),k=g*Math.sin(st*Math.PI/2)+v;for(let Y=0,L=H.length;Y<L;Y++){const $=V(H[Y],tt[Y],k);rt($.x,$.y,u+ot)}for(let Y=0,L=D.length;Y<L;Y++){const $=D[Y];lt=Mt[Y];for(let pt=0,Rt=$.length;pt<Rt;pt++){const R=V($[pt],lt[pt],k);y?rt(R.x,R.y+w[h-1].y,w[h-1].x+ot):rt(R.x,R.y,u+ot)}}}nt(),it();function nt(){const mt=s.length/3;if(f){let st=0,ot=j*st;for(let k=0;k<Ct;k++){const Y=ft[k];Q(Y[2]+ot,Y[1]+ot,Y[0]+ot)}st=h+_*2,ot=j*st;for(let k=0;k<Ct;k++){const Y=ft[k];Q(Y[0]+ot,Y[1]+ot,Y[2]+ot)}}else{for(let st=0;st<Ct;st++){const ot=ft[st];Q(ot[2],ot[1],ot[0])}for(let st=0;st<Ct;st++){const ot=ft[st];Q(ot[0]+j*h,ot[1]+j*h,ot[2]+j*h)}}i.addGroup(mt,s.length/3-mt,0)}function it(){const mt=s.length/3;let st=0;At(H,st),st+=H.length;for(let ot=0,k=D.length;ot<k;ot++){const Y=D[ot];At(Y,st),st+=Y.length}i.addGroup(mt,s.length/3-mt,1)}function At(mt,st){let ot=mt.length;for(;--ot>=0;){const k=ot;let Y=ot-1;Y<0&&(Y=mt.length-1);for(let L=0,$=h+_*2;L<$;L++){const pt=j*L,Rt=j*(L+1),R=st+k+pt,b=st+Y+pt,X=st+Y+Rt,K=st+k+Rt;Dt(R,b,X,K)}}}function rt(mt,st,ot){d.push(mt),d.push(st),d.push(ot)}function Q(mt,st,ot){Wt(mt),Wt(st),Wt(ot);const k=s.length/3,Y=x.generateTopUV(i,s,k-3,k-2,k-1);N(Y[0]),N(Y[1]),N(Y[2])}function Dt(mt,st,ot,k){Wt(mt),Wt(st),Wt(k),Wt(st),Wt(ot),Wt(k);const Y=s.length/3,L=x.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);N(L[0]),N(L[1]),N(L[3]),N(L[1]),N(L[2]),N(L[3])}function Wt(mt){s.push(d[mt*3+0]),s.push(d[mt*3+1]),s.push(d[mt*3+2])}function N(mt){o.push(mt.x),o.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Of(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,a=t.shapes.length;o<a;o++){const c=e[t.shapes[o]];i.push(c)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lr[s.type]().fromJSON(s)),new oi(i,t.options)}}const Ff={generateTopUV:function(n,t,e,i,s){const o=t[e*3],a=t[e*3+1],c=t[i*3],d=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new yt(o,a),new yt(c,d),new yt(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const a=t[e*3],c=t[e*3+1],d=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[o*3],_=t[o*3+1],m=t[o*3+2];return Math.abs(c-h)<Math.abs(a-l)?[new yt(a,1-d),new yt(l,1-u),new yt(f,1-g),new yt(v,1-m)]:[new yt(c,1-d),new yt(h,1-u),new yt(p,1-g),new yt(_,1-m)]}};function Of(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bi extends Xr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bi(t.radius,t.detail)}}class Kn extends Xe{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const o=[],a=[],c=[],d=[],l=[],h=1/e,u=new F,f=new yt,p=new F,g=new F,v=new F;let _=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:_=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-_,p.z=m*0,v.copy(p),p.normalize(),d.push(p.x,p.y,p.z);break;case t.length-1:d.push(v.x,v.y,v.z);break;default:_=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-_,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),d.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=e;x++){const w=i+x*h*s,y=Math.sin(w),P=Math.cos(w);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*P,a.push(u.x,u.y,u.z),f.x=x/e,f.y=T/(t.length-1),c.push(f.x,f.y);const A=d[3*T+0]*y,I=d[3*T+1],E=d[3*T+0]*P;l.push(A,I,E)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const y=w+x*t.length,P=y,T=y+t.length,A=y+t.length+1,I=y+1;o.push(P,T,I),o.push(A,I,T)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(c,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kn(t.points,t.segments,t.phiStart,t.phiLength)}}class Ln extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,a=e/2,c=Math.floor(i),d=Math.floor(s),l=c+1,h=d+1,u=t/c,f=e/d,p=[],g=[],v=[],_=[];for(let m=0;m<h;m++){const x=m*f-a;for(let w=0;w<l;w++){const y=w*u-o;g.push(y,-x,0),v.push(0,0,1),_.push(w/c),_.push(1-m/d)}}for(let m=0;m<d;m++)for(let x=0;x<c;x++){const w=x+l*m,y=x+l*(m+1),P=x+1+l*(m+1),T=x+1+l*m;p.push(w,y,T),p.push(y,P,T)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nr extends Xe{constructor(t=new ri([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],a=[];let c=0,d=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(c,d,h),c+=d,d=0;this.setIndex(i),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(a,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let p=f.shape;const g=f.holes;yi.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,m=g.length;_<m;_++){const x=g[_];yi.isClockWise(x)===!0&&(g[_]=x.reverse())}const v=yi.triangulateShape(p,g);for(let _=0,m=g.length;_<m;_++){const x=g[_];p=p.concat(x)}for(let _=0,m=p.length;_<m;_++){const x=p[_];s.push(x.x,x.y,0),o.push(0,0,1),a.push(x.x,x.y)}for(let _=0,m=v.length;_<m;_++){const x=v[_],w=x[0]+u,y=x[1]+u,P=x[2]+u;i.push(w,y,P),d+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return zf(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}return new Nr(i,t.curveSegments)}}function zf(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ue extends Xe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const d=Math.min(a+c,Math.PI);let l=0;const h=[],u=new F,f=new F,p=[],g=[],v=[],_=[];for(let m=0;m<=i;m++){const x=[],w=m/i;let y=0;m===0&&a===0?y=.5/e:m===i&&d===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*o)*Math.sin(a+w*c),u.y=t*Math.cos(a+w*c),u.z=t*Math.sin(s+T*o)*Math.sin(a+w*c),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),_.push(T+y,1-w),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const w=h[m][x+1],y=h[m][x],P=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&p.push(w,y,T),(m!==i-1||d<Math.PI)&&p.push(y,P,T)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ke extends Xe{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const a=[],c=[],d=[],l=[],h=new F,u=new F,f=new F;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const v=g/s*o,_=p/i*Math.PI*2;u.x=(t+e*Math.cos(_))*Math.cos(v),u.y=(t+e*Math.cos(_))*Math.sin(v),u.z=e*Math.sin(_),c.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),d.push(f.x,f.y,f.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,_=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(v,_,x),a.push(_,m,x)}this.setIndex(a),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class si extends Xe{constructor(t=new V0(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const a=t.computeFrenetFrames(e,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const c=new F,d=new F,l=new yt;let h=new F;const u=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function v(){for(let w=0;w<e;w++)_(w);_(o===!1?e:0),x(),m()}function _(w){h=t.getPointAt(w/e,h);const y=a.normals[w],P=a.binormals[w];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,I=Math.sin(A),E=-Math.cos(A);d.x=E*y.x+I*P.x,d.y=E*y.y+I*P.y,d.z=E*y.z+I*P.z,d.normalize(),f.push(d.x,d.y,d.z),c.x=h.x+i*d.x,c.y=h.y+i*d.y,c.z=h.z+i*d.z,u.push(c.x,c.y,c.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){const P=(s+1)*(w-1)+(y-1),T=(s+1)*w+(y-1),A=(s+1)*w+y,I=(s+1)*(w-1)+y;g.push(P,T,I),g.push(T,A,I)}}function x(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)l.x=w/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new si(new Lr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bf extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ot extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ne extends Ot{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class kf extends Xi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class $0 extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hf extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Aa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Vf{constructor(t,e,i){const s=this;let o=!1,a=0,c=0,d;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){c++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,c),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return d?d(h):h},this.setURLModifier=function(h){return d=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const j0=new Vf;class vl{constructor(t){this.manager=t!==void 0?t:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}vl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Us=new WeakMap;class Gf extends vl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=Aa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0);else{let u=Us.get(a);u===void 0&&(u=[],Us.set(a,u)),u.push({onLoad:e,onError:s})}return a}const c=Co("img");function d(){h(),e&&e(this);const u=Us.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onLoad&&p.onLoad(this)}Us.delete(this),o.manager.itemEnd(t)}function l(u){h(),s&&s(u),Aa.remove(`image:${t}`);const f=Us.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(u)}Us.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){c.removeEventListener("load",d,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",d,!1),c.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}}class K0 extends vl{constructor(t){super(t)}load(t,e,i,s){const o=new rn,a=new Gf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class No extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wf extends No{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ca=new ve,gd=new F,_d=new F;class xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xf extends xl{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class qf extends No{constructor(t,e,i=0,s=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.distance=i,this.angle=s,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new Xf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vd=new ve,mo=new F,Ra=new F;class Zf extends xl{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(mo),Ra.copy(i.position),Ra.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ra),i.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,i.coordinateSystem,i.reversedDepth)}}class qr extends No{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ml extends L0{constructor(t=-1,e=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,a=i+t,c=s+e,d=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,c-=h*this.view.offsetY,d=c-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $f extends xl{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sl extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new $f}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jf extends No{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Kf extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Jf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const xd=new ve;class J0{constructor(t,e,i=0,s=1/0){this.ray=new Uo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,i=[]){return Vc(t,this,i,e),i.sort(Md),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Vc(t[s],this,i,e);return i.sort(Md),i}}function Md(n,t){return n.distance-t.distance}function Vc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let a=0,c=o.length;a<c;a++)Vc(o[a],t,e,!0)}}class Sd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Yf extends of{constructor(t=10,e=10,i=4473924,s=8947848){i=new jt(i),s=new jt(s);const o=e/2,a=t/e,c=t/2,d=[],l=[];for(let f=0,p=0,g=-c;f<=e;f++,g+=a){d.push(-c,0,g,c,0,g),d.push(g,0,-c,g,0,c);const v=f===o?i:s;v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3}const h=new Xe;h.setAttribute("position",new de(d,3)),h.setAttribute("color",new de(l,3));const u=new F0({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Qf extends ms{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function yd(n,t,e,i){const s=tp(i);switch(e){case y0:return n*t;case il:return n*t/s.components*s.byteLength;case sl:return n*t/s.components*s.byteLength;case b0:return n*t*2/s.components*s.byteLength;case ol:return n*t*2/s.components*s.byteLength;case w0:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case rl:return n*t*4/s.components*s.byteLength;case yr:case wr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case br:case Er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case hc:case fc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Lc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(n){switch(n){case Jn:case v0:return{byteLength:1,components:1};case To:case x0:case Dn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case ds:case tl:case ni:return{byteLength:4,components:1};case M0:case S0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);function Y0(){let n=null,t=!1,e=null,i=null;function s(o,a){e(o,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function ep(n){const t=new WeakMap;function e(c,d){const l=c.array,h=c.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(d,f),n.bufferData(d,l,h),c.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,d,l){const h=d.array,u=d.updateRanges;if(n.bindBuffer(l,c),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=t.get(c);d&&(n.deleteBuffer(d.buffer),t.delete(c))}function a(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const l=t.get(c);if(l===void 0)t.set(c,e(c,d));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,d),l.version=c.version}}return{get:s,remove:o,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,tm=`struct PhysicalMaterial {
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:op,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:cp,aomap_pars_fragment:lp,batching_pars_vertex:dp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:yp,color_pars_vertex:wp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:Fp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:zp,fog_vertex:Bp,fog_pars_vertex:kp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Zp,lights_toon_fragment:jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Qp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:cm,map_pars_fragment:lm,map_particle_fragment:dm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:_m,morphtarget_vertex:vm,normal_fragment_begin:xm,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:ym,normal_vertex:wm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Pm,premultiplied_alpha_fragment:Dm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:zm,shadowmap_vertex:Bm,shadowmask_pars_fragment:km,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Zm,tonemapping_pars_fragment:$m,transmission_fragment:jm,transmission_pars_fragment:Km,uv_pars_fragment:Jm,uv_pars_vertex:Ym,uv_vertex:Qm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:og,cube_frag:rg,depth_vert:ag,depth_frag:cg,distanceRGBA_vert:lg,distanceRGBA_frag:dg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:fg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:xg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:yg,meshphong_vert:wg,meshphong_frag:bg,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Cg,points_vert:Rg,points_frag:Pg,shadow_vert:Dg,shadow_frag:Ig,sprite_vert:Lg,sprite_frag:Ug},Xt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ei={basic:{uniforms:mn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:mn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:mn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:mn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:mn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:mn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:mn([Xt.points,Xt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:mn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:mn([Xt.common,Xt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:mn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:mn([Xt.sprite,Xt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:mn([Xt.common,Xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:mn([Xt.lights,Xt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ei.physical={uniforms:mn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const dr={r:0,b:0,g:0},ts=new Yn,Ng=new ve;function Fg(n,t,e,i,s,o,a){const c=new jt(0);let d=o===!0?0:1,l,h,u=null,f=0,p=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1;const P=g(w);P===null?m(c,d):P&&P.isColor&&(m(P,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,y){const P=g(y);P&&(P.isCubeTexture||P.mapping===Gr)?(h===void 0&&(h=new _t(new _n(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ys(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(y.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ts)),h.material.toneMapped=_e.getTransfer(P.colorSpace)!==Ee,(u!==P||f!==P.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new _t(new Ln(2,2),new $e({name:"BackgroundMaterial",uniforms:Ys(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(P.colorSpace)!==Ee,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=P,f=P.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,y){w.getRGB(dr,I0(n)),i.buffers.color.setClear(dr.r,dr.g,dr.b,y,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return c},setClearColor:function(w,y=1){c.set(w),d=y,m(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,m(c,d)},render:v,addToRenderList:_,dispose:x}}function Og(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,a=!1;function c(S,D,O,U,z){let H=!1;const V=u(U,O,D);o!==V&&(o=V,l(o.object)),H=p(S,U,O,z),H&&g(S,U,O,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(S,D,O,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function d(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,O){const U=O.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let H=z[D.id];H===void 0&&(H={},z[D.id]=H);let V=H[U];return V===void 0&&(V=f(d()),H[U]=V),V}function f(S){const D=[],O=[],U=[];for(let z=0;z<e;z++)D[z]=0,O[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:U,object:S,attributes:{},index:null}}function p(S,D,O,U){const z=o.attributes,H=D.attributes;let V=0;const j=O.getAttributes();for(const Z in j)if(j[Z].location>=0){const Mt=z[Z];let lt=H[Z];if(lt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),Mt===void 0||Mt.attribute!==lt||lt&&Mt.data!==lt.data)return!0;V++}return o.attributesNum!==V||o.index!==U}function g(S,D,O,U){const z={},H=D.attributes;let V=0;const j=O.getAttributes();for(const Z in j)if(j[Z].location>=0){let Mt=H[Z];Mt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));const lt={};lt.attribute=Mt,Mt&&Mt.data&&(lt.data=Mt.data),z[Z]=lt,V++}o.attributes=z,o.attributesNum=V,o.index=U}function v(){const S=o.newAttributes;for(let D=0,O=S.length;D<O;D++)S[D]=0}function _(S){m(S,0)}function m(S,D){const O=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;O[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),z[S]!==D&&(n.vertexAttribDivisor(S,D),z[S]=D)}function x(){const S=o.newAttributes,D=o.enabledAttributes;for(let O=0,U=D.length;O<U;O++)D[O]!==S[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function w(S,D,O,U,z,H,V){V===!0?n.vertexAttribIPointer(S,D,O,z,H):n.vertexAttribPointer(S,D,O,U,z,H)}function y(S,D,O,U){v();const z=U.attributes,H=O.getAttributes(),V=D.defaultAttributeValues;for(const j in H){const Z=H[j];if(Z.location>=0){let tt=z[j];if(tt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){const Mt=tt.normalized,lt=tt.itemSize,St=t.get(tt);if(St===void 0)continue;const ft=St.buffer,Ct=St.type,Ft=St.bytesPerElement,nt=Ct===n.INT||Ct===n.UNSIGNED_INT||tt.gpuType===tl;if(tt.isInterleavedBufferAttribute){const it=tt.data,At=it.stride,rt=tt.offset;if(it.isInstancedInterleavedBuffer){for(let Q=0;Q<Z.locationSize;Q++)m(Z.location+Q,it.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Q=0;Q<Z.locationSize;Q++)_(Z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Q=0;Q<Z.locationSize;Q++)w(Z.location+Q,lt/Z.locationSize,Ct,Mt,At*Ft,(rt+lt/Z.locationSize*Q)*Ft,nt)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<Z.locationSize;it++)m(Z.location+it,tt.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<Z.locationSize;it++)_(Z.location+it);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let it=0;it<Z.locationSize;it++)w(Z.location+it,lt/Z.locationSize,Ct,Mt,lt*Ft,lt/Z.locationSize*it*Ft,nt)}}else if(V!==void 0){const Mt=V[j];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(Z.location,Mt);break;case 3:n.vertexAttrib3fv(Z.location,Mt);break;case 4:n.vertexAttrib4fv(Z.location,Mt);break;default:n.vertexAttrib1fv(Z.location,Mt)}}}}x()}function P(){I();for(const S in i){const D=i[S];for(const O in D){const U=D[O];for(const z in U)h(U[z].object),delete U[z];delete D[O]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const D=i[S.id];for(const O in D){const U=D[O];for(const z in U)h(U[z].object),delete U[z];delete D[O]}delete i[S.id]}function A(S){for(const D in i){const O=i[D];if(O[S.id]===void 0)continue;const U=O[S.id];for(const z in U)h(U[z].object),delete U[z];delete O[S.id]}}function I(){E(),a=!0,o!==s&&(o=s,l(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:_,disableUnusedAttributes:x}}function zg(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function c(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function d(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Bg(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Hn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(A){const I=A===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ni&&!I)}function d(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=d(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:P,maxSamples:T}}function kg(n){const t=this;let e=null,i=0,s=!1,o=!1;const a=new Oi,c=new le,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,_=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||o&&!_)o?h(null):l();else{const x=o?0:i,w=x*4;let y=m.clippingState||null;d.value=y,y=h(g,f,w,p);for(let P=0;P!==w;++P)y[P]=e[P];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){d.value!==e&&(d.value=e,d.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let _=null;if(v!==0){if(_=d.value,g!==!0||_===null){const m=p+v*4,x=f.matrixWorldInverse;c.getNormalMatrix(x),(_===null||_.length<m)&&(_=new Float32Array(m));for(let w=0,y=p;w!==v;++w,y+=4)a.copy(u[w]).applyMatrix4(x,c),a.normal.toArray(_,y),_[y+3]=a.constant}d.value=_,d.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}function Hg(n){let t=new WeakMap;function e(a,c){return c===cc?a.mapping=qs:c===lc&&(a.mapping=Zs),a}function i(a){if(a&&a.isTexture){const c=a.mapping;if(c===cc||c===lc)if(t.has(a)){const d=t.get(a).texture;return e(d,a.mapping)}else{const d=a.image;if(d&&d.height>0){const l=new Ju(d.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const c=a.target;c.removeEventListener("dispose",s);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const ks=4,wd=[.125,.215,.35,.446,.526,.582],is=20,Pa=new Ml,bd=new jt;let Da=null,Ia=0,La=0,Ua=!1;const ns=(1+Math.sqrt(5))/2,Ns=1/ns,Ed=[new F(-ns,Ns,0),new F(ns,Ns,0),new F(-Ns,0,ns),new F(Ns,0,ns),new F(0,ns,-Ns),new F(0,ns,Ns),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Vg=new F;class Gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:a=256,position:c=Vg}=o;Da=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,i,s,d,c),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,Ia,La),this._renderer.xr.enabled=Ua,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Dn,format:Hn,colorSpace:Ks,depthBuffer:!1},s=Td(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(o)),this._blurMaterial=Wg(o,t,e)}return s}_compileMaterial(t){const e=new _t(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,i,s,o){const d=new yn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(bd),u.toneMapping=ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new eo({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new _t(new _n,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(bd),m=!0);for(let w=0;w<6;w++){const y=w%3;y===0?(d.up.set(0,l[w],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x+h[w],o.y,o.z)):y===1?(d.up.set(0,0,l[w]),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y+h[w],o.z)):(d.up.set(0,l[w],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y,o.z+h[w]));const P=this._cubeSize;hr(s,y*P,w>2?P:0,P,P),u.setRenderTarget(s),m&&u.render(_,d),u.render(t,d)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===qs||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new _t(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;const d=this._cubeSize;hr(e,0,0,3*d,2*d),i.setRenderTarget(e),i.render(a,Pa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=Ed[(s-o-1)%Ed.length];this._blur(t,o-1,o,a,c)}e.autoClear=i}_blur(t,e,i,s,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,a,c){const d=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new _t(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*is-1),v=o/g,_=isFinite(o)?1+Math.floor(h*v):is;_>is&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${is}`);const m=[];let x=0;for(let A=0;A<is;++A){const I=A/v,E=Math.exp(-I*I/2);m.push(E),A===0?x+=E:A<_&&(x+=2*E)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;f.envMap.value=t.texture,f.samples.value=_,f.weights.value=m,f.latitudinal.value=a==="latitudinal",c&&(f.poleAxis.value=c);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-i;const y=this._sizeLods[s],P=3*y*(s>w-ks?s-w+ks:0),T=4*(this._cubeSize-y);hr(e,P,T,3*y,2*y),d.setRenderTarget(e),d.render(u,Pa)}}function Gg(n){const t=[],e=[],i=[];let s=n;const o=n-ks+1+wd.length;for(let a=0;a<o;a++){const c=Math.pow(2,s);e.push(c);let d=1/c;a>n-ks?d=wd[a-n+ks-1]:a===0&&(d=0),i.push(d);const l=1/(c-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,_=2,m=1,x=new Float32Array(v*g*p),w=new Float32Array(_*g*p),y=new Float32Array(m*g*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,I=T>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(E,v*g*T),w.set(f,_*g*T);const S=[T,T,T,T,T,T];y.set(S,m*g*T)}const P=new Xe;P.setAttribute("position",new In(x,v)),P.setAttribute("uv",new In(w,_)),P.setAttribute("faceIndex",new In(y,m)),t.push(P),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Td(n,t,e){const i=new gn(n,t,e);return i.texture.mapping=Gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Wg(n,t,e){const i=new Float32Array(is),s=new F(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Ad(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function Cd(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function Xg(n){let t=new WeakMap,e=null;function i(c){if(c&&c.isTexture){const d=c.mapping,l=d===cc||d===lc,h=d===qs||d===Zs;if(l||h){let u=t.get(c);const f=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return e===null&&(e=new Gc(n)),u=l?e.fromEquirectangular(c,u):e.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{const p=c.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Gc(n)),u=l?e.fromEquirectangular(c):e.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function s(c){let d=0;const l=6;for(let h=0;h<l;h++)c[h]!==void 0&&d++;return d===l}function o(c){const d=c.target;d.removeEventListener("dispose",o);const l=t.get(d);l!==void 0&&(t.delete(d),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function qg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zg(n,t,e,i){const s={},o=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function d(u){const f=u.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let w=0,y=x.length;w<y;w+=3){const P=x[w+0],T=x[w+1],A=x[w+2];f.push(P,T,T,A,A,P)}}else if(g!==void 0){const x=g.array;v=g.version;for(let w=0,y=x.length/3-1;w<y;w+=3){const P=w+0,T=w+1,A=w+2;f.push(P,T,T,A,A,P)}}else return;const _=new(A0(f)?D0:P0)(f,1);_.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,_)}function h(u){const f=o.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return o.get(u)}return{get:c,update:d,getWireframeAttribute:h}}function $g(n,t,e){let i;function s(f){i=f}let o,a;function c(f){o=f.type,a=f.bytesPerElement}function d(f,p){n.drawElements(i,p,o,f*a),e.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let _=0;for(let m=0;m<g;m++)_+=p[m];e.update(_,i,1)}function u(f,p,g,v){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<f.length;m++)l(f[m]/a,p[m],v[m]);else{_.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x]*v[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Kg(n,t,e){const i=new WeakMap,s=new De;function o(a,c,d){const l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(c);if(f===void 0||f.count!==u){let S=function(){I.dispose(),i.delete(c),c.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],x=c.morphAttributes.normal||[],w=c.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let P=c.attributes.position.count*y,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*T*4*u),I=new C0(A,P,T,u);I.type=ni,I.needsUpdate=!0;const E=y*4;for(let D=0;D<u;D++){const O=m[D],U=x[D],z=w[D],H=P*T*4*D;for(let V=0;V<O.count;V++){const j=V*E;g===!0&&(s.fromBufferAttribute(O,V),A[H+j+0]=s.x,A[H+j+1]=s.y,A[H+j+2]=s.z,A[H+j+3]=0),v===!0&&(s.fromBufferAttribute(U,V),A[H+j+4]=s.x,A[H+j+5]=s.y,A[H+j+6]=s.z,A[H+j+7]=0),_===!0&&(s.fromBufferAttribute(z,V),A[H+j+8]=s.x,A[H+j+9]=s.y,A[H+j+10]=s.z,A[H+j+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new yt(P,T)},i.set(c,f),c.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<l.length;_++)g+=l[_];const v=c.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",l)}d.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function Jg(n,t,e,i){let s=new WeakMap;function o(d){const l=i.render.frame,h=d.geometry,u=t.get(d,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),s.get(d)!==l&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),s.set(d,l))),d.isSkinnedMesh){const f=d.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function c(d){const l=d.target;l.removeEventListener("dispose",c),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}const Q0=new rn,Rd=new fl(1,1),th=new C0,eh=new Nu,nh=new U0,Pd=[],Dd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Ud=new Float32Array(4);function no(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Pd[s];if(o===void 0&&(o=new Float32Array(s),Pd[s]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(o,c)}return o}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zr(n,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function e1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function n1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),Qe(e,i)}}function i1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),Qe(e,i)}}function s1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ye(e,i))return;Id.set(i),n.uniformMatrix4fv(this.addr,!1,Id),Qe(e,i)}}function o1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function r1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function a1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function c1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function l1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function d1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function h1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function u1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function f1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Rd.compareFunction=T0,o=Rd):o=Q0,e.setTexture2D(t||o,s)}function p1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||eh,s)}function m1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||nh,s)}function g1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||th,s)}function _1(n){switch(n){case 5126:return Yg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return o1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return d1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function v1(n,t){n.uniform1fv(this.addr,t)}function x1(n,t){const e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function M1(n,t){const e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function S1(n,t){const e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function y1(n,t){const e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function w1(n,t){const e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b1(n,t){const e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E1(n,t){n.uniform1iv(this.addr,t)}function T1(n,t){n.uniform2iv(this.addr,t)}function A1(n,t){n.uniform3iv(this.addr,t)}function C1(n,t){n.uniform4iv(this.addr,t)}function R1(n,t){n.uniform1uiv(this.addr,t)}function P1(n,t){n.uniform2uiv(this.addr,t)}function D1(n,t){n.uniform3uiv(this.addr,t)}function I1(n,t){n.uniform4uiv(this.addr,t)}function L1(n,t,e){const i=this.cache,s=t.length,o=Zr(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Q0,o[a])}function U1(n,t,e){const i=this.cache,s=t.length,o=Zr(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eh,o[a])}function N1(n,t,e){const i=this.cache,s=t.length,o=Zr(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nh,o[a])}function F1(n,t,e){const i=this.cache,s=t.length,o=Zr(e,s);Ye(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||th,o[a])}function O1(n){switch(n){case 5126:return v1;case 35664:return x1;case 35665:return M1;case 35666:return S1;case 35674:return y1;case 35675:return w1;case 35676:return b1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return D1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}class z1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_1(e.type)}}class B1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}}class k1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const c=s[o];c.setValue(t,e[c.id],i)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Nd(n,t){n.seq.push(t),n.map[t.id]=t}function H1(n,t,e){const i=n.name,s=i.length;for(Na.lastIndex=0;;){const o=Na.exec(i),a=Na.lastIndex;let c=o[1];const d=o[2]==="]",l=o[3];if(d&&(c=c|0),l===void 0||l==="["&&a+2===s){Nd(e,l===void 0?new z1(c,n,t):new B1(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new k1(c),Nd(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),a=t.getUniformLocation(e,o.name);H1(o,a,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,a=e.length;o!==a;++o){const c=e[o],d=i[c.id];d.needsUpdate!==!1&&c.setValue(t,d.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Fd(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const V1=37297;let G1=0;function W1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=s;a<o;a++){const c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}const Od=new le;function X1(n){_e._getMatrix(Od,_e.workingColorSpace,n);const t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case Rr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zd(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const c=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+W1(n.getShaderSource(t),c)}else return o}function q1(n,t){const e=X1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z1(n,t){let e;switch(t){case h0:e="Linear";break;case u0:e="Reinhard";break;case f0:e="Cineon";break;case Qc:e="ACESFilmic";break;case m0:e="AgX";break;case g0:e="Neutral";break;case p0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new F;function $1(){_e.getLuminanceCoefficients(ur);const n=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function K1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),a=o.name;let c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[a]={type:o.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function xo(n){return n!==""}function Bd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(Y1,t2)}const Q1=new Map;function t2(n,t){let e=he[t];if(e===void 0){const i=Q1.get(t);if(i!==void 0)e=he[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const e2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(e2,n2)}function n2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Vd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function i2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function s2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case Zs:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function r2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case d0:t="ENVMAP_BLENDING_MULTIPLY";break;case tu:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function a2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function c2(n,t,e,i){const s=n.getContext(),o=e.defines;let a=e.vertexShader,c=e.fragmentShader;const d=i2(e),l=s2(e),h=o2(e),u=r2(e),f=a2(e),p=j1(e),g=K1(o),v=s.createProgram();let _,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(_=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?he.tonemapping_pars_fragment:"",e.toneMapping!==ki?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),$1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=Wc(a),a=Bd(a,e),a=kd(a,e),c=Wc(c),c=Bd(c,e),c=kd(c,e),a=Hd(a),c=Hd(c),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=x+_+a,y=x+m+c,P=Fd(s,s.VERTEX_SHADER,w),T=Fd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(D){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(P)||"",z=s.getShaderInfoLog(T)||"",H=O.trim(),V=U.trim(),j=z.trim();let Z=!0,tt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,T);else{const Mt=zd(s,P,"vertex"),lt=zd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+Mt+`
`+lt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||j==="")&&(tt=!1);tt&&(D.diagnostics={runnable:Z,programLog:H,vertexShader:{log:V,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(P),s.deleteShader(T),I=new Tr(s,v),E=J1(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,V1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}let l2=0;class d2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new h2(t),e.set(t,i)),i}}class h2{constructor(t){this.id=l2++,this.code=t,this.usedTimes=0}}function u2(n,t,e,i,s,o,a){const c=new dl,d=new d2,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function _(E,S,D,O,U){const z=O.fog,H=U.geometry,V=E.isMeshStandardMaterial?O.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||V),Z=j&&j.mapping===Gr?j.image.height:null,tt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,lt=Mt!==void 0?Mt.length:0;let St=0;H.morphAttributes.position!==void 0&&(St=1),H.morphAttributes.normal!==void 0&&(St=2),H.morphAttributes.color!==void 0&&(St=3);let ft,Ct,Ft,nt;if(tt){const te=ei[tt];ft=te.vertexShader,Ct=te.fragmentShader}else ft=E.vertexShader,Ct=E.fragmentShader,d.update(E),Ft=d.getVertexShaderID(E),nt=d.getFragmentShaderID(E);const it=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),rt=U.isInstancedMesh===!0,Q=U.isBatchedMesh===!0,Dt=!!E.map,Wt=!!E.matcap,N=!!j,mt=!!E.aoMap,st=!!E.lightMap,ot=!!E.bumpMap,k=!!E.normalMap,Y=!!E.displacementMap,L=!!E.emissiveMap,$=!!E.metalnessMap,pt=!!E.roughnessMap,Rt=E.anisotropy>0,R=E.clearcoat>0,b=E.dispersion>0,X=E.iridescence>0,K=E.sheen>0,vt=E.transmission>0,ct=Rt&&!!E.anisotropyMap,kt=R&&!!E.clearcoatMap,Lt=R&&!!E.clearcoatNormalMap,Gt=R&&!!E.clearcoatRoughnessMap,G=X&&!!E.iridescenceMap,W=X&&!!E.iridescenceThicknessMap,at=K&&!!E.sheenColorMap,Pt=K&&!!E.sheenRoughnessMap,wt=!!E.specularMap,Et=!!E.specularColorMap,Vt=!!E.specularIntensityMap,q=vt&&!!E.transmissionMap,Tt=vt&&!!E.thicknessMap,Nt=!!E.gradientMap,qt=!!E.alphaMap,xt=E.alphaTest>0,dt=!!E.alphaHash,Bt=!!E.extensions;let $t=ki;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&($t=n.toneMapping);const Yt={shaderID:tt,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:Ct,defines:E.defines,customVertexShaderID:Ft,customFragmentShaderID:nt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Q,batchingColor:Q&&U._colorsTexture!==null,instancing:rt,instancingColor:rt&&U.instanceColor!==null,instancingMorph:rt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ks,alphaToCoverage:!!E.alphaToCoverage,map:Dt,matcap:Wt,envMap:N,envMapMode:N&&j.mapping,envMapCubeUVHeight:Z,aoMap:mt,lightMap:st,bumpMap:ot,normalMap:k,displacementMap:f&&Y,emissiveMap:L,normalMapObjectSpace:k&&E.normalMapType===su,normalMapTangentSpace:k&&E.normalMapType===al,metalnessMap:$,roughnessMap:pt,anisotropy:Rt,anisotropyMap:ct,clearcoat:R,clearcoatMap:kt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Gt,dispersion:b,iridescence:X,iridescenceMap:G,iridescenceThicknessMap:W,sheen:K,sheenColorMap:at,sheenRoughnessMap:Pt,specularMap:wt,specularColorMap:Et,specularIntensityMap:Vt,transmission:vt,transmissionMap:q,thicknessMap:Tt,gradientMap:Nt,opaque:E.transparent===!1&&E.blending===Vs&&E.alphaToCoverage===!1,alphaMap:qt,alphaTest:xt,alphaHash:dt,combine:E.combine,mapUv:Dt&&v(E.map.channel),aoMapUv:mt&&v(E.aoMap.channel),lightMapUv:st&&v(E.lightMap.channel),bumpMapUv:ot&&v(E.bumpMap.channel),normalMapUv:k&&v(E.normalMap.channel),displacementMapUv:Y&&v(E.displacementMap.channel),emissiveMapUv:L&&v(E.emissiveMap.channel),metalnessMapUv:$&&v(E.metalnessMap.channel),roughnessMapUv:pt&&v(E.roughnessMap.channel),anisotropyMapUv:ct&&v(E.anisotropyMap.channel),clearcoatMapUv:kt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:W&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:at&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(E.sheenRoughnessMap.channel),specularMapUv:wt&&v(E.specularMap.channel),specularColorMapUv:Et&&v(E.specularColorMap.channel),specularIntensityMapUv:Vt&&v(E.specularIntensityMap.channel),transmissionMapUv:q&&v(E.transmissionMap.channel),thicknessMapUv:Tt&&v(E.thicknessMap.channel),alphaMapUv:qt&&v(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(k||Rt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Dt||qt),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:St,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:Dt&&E.map.isVideoTexture===!0&&_e.getTransfer(E.map.colorSpace)===Ee,decodeVideoTextureEmissive:L&&E.emissiveMap.isVideoTexture===!0&&_e.getTransfer(E.emissiveMap.colorSpace)===Ee,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===sn,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Bt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&E.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function m(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(x(S,E),w(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function x(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function w(E,S){c.disableAll(),S.supportsVertexTextures&&c.enable(0),S.instancing&&c.enable(1),S.instancingColor&&c.enable(2),S.instancingMorph&&c.enable(3),S.matcap&&c.enable(4),S.envMap&&c.enable(5),S.normalMapObjectSpace&&c.enable(6),S.normalMapTangentSpace&&c.enable(7),S.clearcoat&&c.enable(8),S.iridescence&&c.enable(9),S.alphaTest&&c.enable(10),S.vertexColors&&c.enable(11),S.vertexAlphas&&c.enable(12),S.vertexUv1s&&c.enable(13),S.vertexUv2s&&c.enable(14),S.vertexUv3s&&c.enable(15),S.vertexTangents&&c.enable(16),S.anisotropy&&c.enable(17),S.alphaHash&&c.enable(18),S.batching&&c.enable(19),S.dispersion&&c.enable(20),S.batchingColor&&c.enable(21),S.gradientMap&&c.enable(22),E.push(c.mask),c.disableAll(),S.fog&&c.enable(0),S.useFog&&c.enable(1),S.flatShading&&c.enable(2),S.logarithmicDepthBuffer&&c.enable(3),S.reversedDepthBuffer&&c.enable(4),S.skinning&&c.enable(5),S.morphTargets&&c.enable(6),S.morphNormals&&c.enable(7),S.morphColors&&c.enable(8),S.premultipliedAlpha&&c.enable(9),S.shadowMapEnabled&&c.enable(10),S.doubleSided&&c.enable(11),S.flipSided&&c.enable(12),S.useDepthPacking&&c.enable(13),S.dithering&&c.enable(14),S.transmission&&c.enable(15),S.sheen&&c.enable(16),S.opaque&&c.enable(17),S.pointsUvs&&c.enable(18),S.decodeVideoTexture&&c.enable(19),S.decodeVideoTextureEmissive&&c.enable(20),S.alphaToCoverage&&c.enable(21),E.push(c.mask)}function y(E){const S=g[E.type];let D;if(S){const O=ei[S];D=Bn.clone(O.uniforms)}else D=E.uniforms;return D}function P(E,S){let D;for(let O=0,U=h.length;O<U;O++){const z=h[O];if(z.cacheKey===S){D=z,++D.usedTimes;break}}return D===void 0&&(D=new c2(n,S,E,o),h.push(D)),D}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){d.remove(E)}function I(){d.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:y,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function f2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,d){n.get(a)[c]=d}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function p2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,v,_){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:_},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=_),t++,m}function c(u,f,p,g,v,_){const m=a(u,f,p,g,v,_);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function d(u,f,p,g,v,_){const m=a(u,f,p,g,v,_);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||p2),i.length>1&&i.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:c,unshift:d,finish:h,sort:l}}function m2(){let n=new WeakMap;function t(i,s){const o=n.get(i);let a;return o===void 0?(a=new Wd,n.set(i,[a])):s>=o.length?(a=new Wd,o.push(a)):a=o[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function g2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new jt};break;case"SpotLight":e={position:new F,direction:new F,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function _2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let v2=0;function x2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function M2(n){const t=new g2,e=_2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);const s=new F,o=new ve,a=new ve;function c(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,v=0,_=0,m=0,x=0,w=0,y=0,P=0,T=0,A=0;l.sort(x2);for(let E=0,S=l.length;E<S;E++){const D=l[E],O=D.color,U=D.intensity,z=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*U,u+=O.g*U,f+=O.b*U;else if(D.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],U);A++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,Z=e.get(D);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=D.shadow.matrix,x++}i.directional[p]=V,p++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(O).multiplyScalar(U),V.distance=z,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;const j=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,j.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[v]=j.matrix,D.castShadow){const Z=e.get(D);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=H,y++}v++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(O).multiplyScalar(U),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=V,_++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const j=D.shadow,Z=e.get(D);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=V,g++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(U),V.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[m]=V,m++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==_||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==P||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=_,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=_,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=P,I.numLightProbes=A,i.version=v2++)}function d(l,h){let u=0,f=0,p=0,g=0,v=0;const _=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const w=l[m];if(w.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),u++}else if(w.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(_),p++}else if(w.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(_),a.identity(),o.copy(w.matrixWorld),o.premultiply(_),a.extractRotation(o),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(_),f++}else if(w.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(_),v++}}}return{setup:c,setupView:d,state:i}}function Xd(n){const t=new M2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function a(h){i.push(h)}function c(){t.setup(e)}function d(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:a}}function S2(n){let t=new WeakMap;function e(s,o=0){const a=t.get(s);let c;return a===void 0?(c=new Xd(n),t.set(s,[c])):o>=a.length?(c=new Xd(n),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}const y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w2=`uniform sampler2D shadow_pass;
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
}`;function b2(n,t,e){let i=new ul;const s=new yt,o=new yt,a=new De,c=new $0({depthPacking:E0}),d=new Hf,l={},h=e.maxTextureSize,u={[Hi]:hn,[hn]:Hi,[sn]:sn},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:y2,fragmentShader:w2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xe;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new _t(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let m=this.type;this.render=function(T,A,I){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(en),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=m!==_i&&this.type===_i,z=m===_i&&this.type!==_i;for(let H=0,V=T.length;H<V;H++){const j=T[H],Z=j.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const tt=Z.getFrameExtents();if(s.multiply(tt),o.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/tt.x),s.x=o.x*tt.x,Z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/tt.y),s.y=o.y*tt.y,Z.mapSize.y=o.y)),Z.map===null||U===!0||z===!0){const lt=this.type!==_i?{minFilter:on,magFilter:on}:{};Z.map!==null&&Z.map.dispose(),Z.map=new gn(s.x,s.y,lt),Z.map.texture.name=j.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();const Mt=Z.getViewportCount();for(let lt=0;lt<Mt;lt++){const St=Z.getViewport(lt);a.set(o.x*St.x,o.y*St.y,o.x*St.z,o.y*St.w),O.viewport(a),Z.updateMatrices(j,lt),i=Z.getFrustum(),y(A,I,Z.camera,j,this.type)}Z.isPointLightShadow!==!0&&this.type===_i&&x(Z,I),Z.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(E,S,D)};function x(T,A){const I=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new gn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,I,p,v,null)}function w(T,A,I,E){let S=null;const D=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=I.isPointLight===!0?d:c,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const O=S.uuid,U=A.uuid;let z=l[O];z===void 0&&(z={},l[O]=z);let H=z[U];H===void 0&&(H=S.clone(),z[U]=H,A.addEventListener("dispose",P)),S=H}if(S.visible=A.visible,S.wireframe=A.wireframe,E===_i?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=n.properties.get(S);O.light=I}return S}function y(T,A,I,E,S){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===_i)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const U=t.update(T),z=T.material;if(Array.isArray(z)){const H=U.groups;for(let V=0,j=H.length;V<j;V++){const Z=H[V],tt=z[Z.materialIndex];if(tt&&tt.visible){const Mt=w(T,tt,E,S);T.onBeforeShadow(n,T,A,I,U,Mt,Z),n.renderBufferDirect(I,null,U,Mt,T,Z),T.onAfterShadow(n,T,A,I,U,Mt,Z)}}}else if(z.visible){const H=w(T,z,E,S);T.onBeforeShadow(n,T,A,I,U,H,null),n.renderBufferDirect(I,null,U,H,T,null),T.onAfterShadow(n,T,A,I,U,H,null)}}const O=T.children;for(let U=0,z=O.length;U<z;U++)y(O[U],A,I,E,S)}function P(T){T.target.removeEventListener("dispose",P);for(const I in l){const E=l[I],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const E2={[ec]:nc,[ic]:rc,[sc]:ac,[Xs]:oc,[nc]:ec,[rc]:ic,[ac]:sc,[oc]:Xs};function T2(n,t){function e(){let q=!1;const Tt=new De;let Nt=null;const qt=new De(0,0,0,0);return{setMask:function(xt){Nt!==xt&&!q&&(n.colorMask(xt,xt,xt,xt),Nt=xt)},setLocked:function(xt){q=xt},setClear:function(xt,dt,Bt,$t,Yt){Yt===!0&&(xt*=$t,dt*=$t,Bt*=$t),Tt.set(xt,dt,Bt,$t),qt.equals(Tt)===!1&&(n.clearColor(xt,dt,Bt,$t),qt.copy(Tt))},reset:function(){q=!1,Nt=null,qt.set(-1,0,0,0)}}}function i(){let q=!1,Tt=!1,Nt=null,qt=null,xt=null;return{setReversed:function(dt){if(Tt!==dt){const Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Tt=dt;const $t=xt;xt=null,this.setClear($t)}},getReversed:function(){return Tt},setTest:function(dt){dt?it(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(dt){Nt!==dt&&!q&&(n.depthMask(dt),Nt=dt)},setFunc:function(dt){if(Tt&&(dt=E2[dt]),qt!==dt){switch(dt){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=dt}},setLocked:function(dt){q=dt},setClear:function(dt){xt!==dt&&(Tt&&(dt=1-dt),n.clearDepth(dt),xt=dt)},reset:function(){q=!1,Nt=null,qt=null,xt=null,Tt=!1}}}function s(){let q=!1,Tt=null,Nt=null,qt=null,xt=null,dt=null,Bt=null,$t=null,Yt=null;return{setTest:function(te){q||(te?it(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(te){Tt!==te&&!q&&(n.stencilMask(te),Tt=te)},setFunc:function(te,xe,Me){(Nt!==te||qt!==xe||xt!==Me)&&(n.stencilFunc(te,xe,Me),Nt=te,qt=xe,xt=Me)},setOp:function(te,xe,Me){(dt!==te||Bt!==xe||$t!==Me)&&(n.stencilOp(te,xe,Me),dt=te,Bt=xe,$t=Me)},setLocked:function(te){q=te},setClear:function(te){Yt!==te&&(n.clearStencil(te),Yt=te)},reset:function(){q=!1,Tt=null,Nt=null,qt=null,xt=null,dt=null,Bt=null,$t=null,Yt=null}}}const o=new e,a=new i,c=new s,d=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,_=null,m=null,x=null,w=null,y=null,P=null,T=null,A=new jt(0,0,0),I=0,E=!1,S=null,D=null,O=null,U=null,z=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=j>=2);let tt=null,Mt={};const lt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),ft=new De().fromArray(lt),Ct=new De().fromArray(St);function Ft(q,Tt,Nt,qt){const xt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(q,dt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<Nt;Bt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(Tt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return dt}const nt={};nt[n.TEXTURE_2D]=Ft(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),it(n.DEPTH_TEST),a.setFunc(Xs),ot(!1),k(Ll),it(n.CULL_FACE),mt(en);function it(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function At(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function rt(q,Tt){return u[q]!==Tt?(n.bindFramebuffer(q,Tt),u[q]=Tt,q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Q(q,Tt){let Nt=p,qt=!1;if(q){Nt=f.get(Tt),Nt===void 0&&(Nt=[],f.set(Tt,Nt));const xt=q.textures;if(Nt.length!==xt.length||Nt[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Bt=xt.length;dt<Bt;dt++)Nt[dt]=n.COLOR_ATTACHMENT0+dt;Nt.length=xt.length,qt=!0}}else Nt[0]!==n.BACK&&(Nt[0]=n.BACK,qt=!0);qt&&n.drawBuffers(Nt)}function Dt(q){return g!==q?(n.useProgram(q),g=q,!0):!1}const Wt={[Zn]:n.FUNC_ADD,[kh]:n.FUNC_SUBTRACT,[Hh]:n.FUNC_REVERSE_SUBTRACT};Wt[Vh]=n.MIN,Wt[Gh]=n.MAX;const N={[_o]:n.ZERO,[Wh]:n.ONE,[Xh]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[jh]:n.SRC_ALPHA_SATURATE,[tc]:n.DST_COLOR,[Qa]:n.DST_ALPHA,[qh]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Zh]:n.ONE_MINUS_DST_ALPHA,[Kh]:n.CONSTANT_COLOR,[Jh]:n.ONE_MINUS_CONSTANT_COLOR,[Yh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function mt(q,Tt,Nt,qt,xt,dt,Bt,$t,Yt,te){if(q===en){v===!0&&(At(n.BLEND),v=!1);return}if(v===!1&&(it(n.BLEND),v=!0),q!==l0){if(q!==_||te!==E){if((m!==Zn||y!==Zn)&&(n.blendEquation(n.FUNC_ADD),m=Zn,y=Zn),te)switch(q){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ka:n.blendFunc(n.ONE,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}x=null,w=null,P=null,T=null,A.set(0,0,0),I=0,_=q,E=te}return}xt=xt||Tt,dt=dt||Nt,Bt=Bt||qt,(Tt!==m||xt!==y)&&(n.blendEquationSeparate(Wt[Tt],Wt[xt]),m=Tt,y=xt),(Nt!==x||qt!==w||dt!==P||Bt!==T)&&(n.blendFuncSeparate(N[Nt],N[qt],N[dt],N[Bt]),x=Nt,w=qt,P=dt,T=Bt),($t.equals(A)===!1||Yt!==I)&&(n.blendColor($t.r,$t.g,$t.b,Yt),A.copy($t),I=Yt),_=q,E=!1}function st(q,Tt){q.side===sn?At(n.CULL_FACE):it(n.CULL_FACE);let Nt=q.side===hn;Tt&&(Nt=!Nt),ot(Nt),q.blending===Vs&&q.transparent===!1?mt(en):mt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),o.setMask(q.colorWrite);const qt=q.stencilWrite;c.setTest(qt),qt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),L(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(q){S!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),S=q)}function k(q){q!==Oh?(it(n.CULL_FACE),q!==D&&(q===Ll?n.cullFace(n.BACK):q===zh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),D=q}function Y(q){q!==O&&(V&&n.lineWidth(q),O=q)}function L(q,Tt,Nt){q?(it(n.POLYGON_OFFSET_FILL),(U!==Tt||z!==Nt)&&(n.polygonOffset(Tt,Nt),U=Tt,z=Nt)):At(n.POLYGON_OFFSET_FILL)}function $(q){q?it(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function pt(q){q===void 0&&(q=n.TEXTURE0+H-1),tt!==q&&(n.activeTexture(q),tt=q)}function Rt(q,Tt,Nt){Nt===void 0&&(tt===null?Nt=n.TEXTURE0+H-1:Nt=tt);let qt=Mt[Nt];qt===void 0&&(qt={type:void 0,texture:void 0},Mt[Nt]=qt),(qt.type!==q||qt.texture!==Tt)&&(tt!==Nt&&(n.activeTexture(Nt),tt=Nt),n.bindTexture(q,Tt||nt[q]),qt.type=q,qt.texture=Tt)}function R(){const q=Mt[tt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function K(){try{n.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{n.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{n.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Gt(){try{n.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function G(){try{n.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function W(){try{n.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(q){ft.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),ft.copy(q))}function Pt(q){Ct.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),Ct.copy(q))}function wt(q,Tt){let Nt=l.get(Tt);Nt===void 0&&(Nt=new WeakMap,l.set(Tt,Nt));let qt=Nt.get(q);qt===void 0&&(qt=n.getUniformBlockIndex(Tt,q.name),Nt.set(q,qt))}function Et(q,Tt){const qt=l.get(Tt).get(q);d.get(Tt)!==qt&&(n.uniformBlockBinding(Tt,qt,q.__bindingPointIndex),d.set(Tt,qt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,Mt={},u={},f=new WeakMap,p=[],g=null,v=!1,_=null,m=null,x=null,w=null,y=null,P=null,T=null,A=new jt(0,0,0),I=0,E=!1,S=null,D=null,O=null,U=null,z=null,ft.set(0,0,n.canvas.width,n.canvas.height),Ct.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:it,disable:At,bindFramebuffer:rt,drawBuffers:Q,useProgram:Dt,setBlending:mt,setMaterial:st,setFlipSided:ot,setCullFace:k,setLineWidth:Y,setPolygonOffset:L,setScissorTest:$,activeTexture:pt,bindTexture:Rt,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:X,texImage2D:G,texImage3D:W,updateUBOMapping:wt,uniformBlockBinding:Et,texStorage2D:Lt,texStorage3D:Gt,texSubImage2D:K,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:kt,scissor:at,viewport:Pt,reset:Vt}}function A2(n,t,e,i,s,o,a){const c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Co("canvas")}function v(R,b,X){let K=1;const vt=Rt(R);if((vt.width>X||vt.height>X)&&(K=X/Math.max(vt.width,vt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(K*vt.width),kt=Math.floor(K*vt.height);u===void 0&&(u=g(ct,kt));const Lt=b?g(ct,kt):u;return Lt.width=ct,Lt.height=kt,Lt.getContext("2d").drawImage(R,0,0,ct,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+kt+")."),Lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),R;return R}function _(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,X,K,vt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct=b;if(b===n.RED&&(X===n.FLOAT&&(ct=n.R32F),X===n.HALF_FLOAT&&(ct=n.R16F),X===n.UNSIGNED_BYTE&&(ct=n.R8)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.R8UI),X===n.UNSIGNED_SHORT&&(ct=n.R16UI),X===n.UNSIGNED_INT&&(ct=n.R32UI),X===n.BYTE&&(ct=n.R8I),X===n.SHORT&&(ct=n.R16I),X===n.INT&&(ct=n.R32I)),b===n.RG&&(X===n.FLOAT&&(ct=n.RG32F),X===n.HALF_FLOAT&&(ct=n.RG16F),X===n.UNSIGNED_BYTE&&(ct=n.RG8)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RG8UI),X===n.UNSIGNED_SHORT&&(ct=n.RG16UI),X===n.UNSIGNED_INT&&(ct=n.RG32UI),X===n.BYTE&&(ct=n.RG8I),X===n.SHORT&&(ct=n.RG16I),X===n.INT&&(ct=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),X===n.UNSIGNED_INT&&(ct=n.RGB32UI),X===n.BYTE&&(ct=n.RGB8I),X===n.SHORT&&(ct=n.RGB16I),X===n.INT&&(ct=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),X===n.UNSIGNED_INT&&(ct=n.RGBA32UI),X===n.BYTE&&(ct=n.RGBA8I),X===n.SHORT&&(ct=n.RGBA16I),X===n.INT&&(ct=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),b===n.RGBA){const kt=vt?Rr:_e.getTransfer(K);X===n.FLOAT&&(ct=n.RGBA32F),X===n.HALF_FLOAT&&(ct=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ct=kt===Ee?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(R,b){let X;return R?b===null||b===ds||b===$s?X=n.DEPTH24_STENCIL8:b===ni?X=n.DEPTH32F_STENCIL8:b===To&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ds||b===$s?X=n.DEPTH_COMPONENT24:b===ni?X=n.DEPTH_COMPONENT32F:b===To&&(X=n.DEPTH_COMPONENT16),X}function P(R,b){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){const b=R.target;b.removeEventListener("dispose",T),I(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),S(b)}function I(R){const b=i.get(R);if(b.__webglInit===void 0)return;const X=R.source,K=f.get(X);if(K){const vt=K[b.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&E(R),Object.keys(K).length===0&&f.delete(X)}i.remove(R)}function E(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const X=R.source,K=f.get(X);delete K[b.__cacheKey],a.memory.textures--}function S(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let vt=0;vt<b.__webglFramebuffer[K].length;vt++)n.deleteFramebuffer(b.__webglFramebuffer[K][vt]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=R.textures;for(let K=0,vt=X.length;K<vt;K++){const ct=i.get(X[K]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(X[K])}i.remove(R)}let D=0;function O(){D=0}function U(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function z(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function H(R,b){const X=i.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function V(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){nt(X,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function j(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){nt(X,R,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function Z(R,b){const X=i.get(R);if(R.version>0&&X.__version!==R.version){it(X,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}const tt={[un]:n.REPEAT,[ss]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},Mt={[on]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[ta]:n.LINEAR_MIPMAP_NEAREST,[os]:n.LINEAR_MIPMAP_LINEAR},lt={[ou]:n.NEVER,[hu]:n.ALWAYS,[ru]:n.LESS,[T0]:n.LEQUAL,[au]:n.EQUAL,[du]:n.GEQUAL,[cu]:n.GREATER,[lu]:n.NOTEQUAL};function St(R,b){if(b.type===ni&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===kn||b.magFilter===ta||b.magFilter===zo||b.magFilter===os||b.minFilter===kn||b.minFilter===ta||b.minFilter===zo||b.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,tt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,tt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,tt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Mt[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==zo&&b.minFilter!==os||b.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ft(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let vt=f.get(K);vt===void 0&&(vt={},f.set(K,vt));const ct=z(b);if(ct!==R.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),vt[ct].usedTimes++;const kt=vt[R.__cacheKey];kt!==void 0&&(vt[R.__cacheKey].usedTimes--,kt.usedTimes===0&&E(b)),R.__cacheKey=ct,R.__webglTexture=vt[ct].texture}return X}function Ct(R,b,X){return Math.floor(Math.floor(R/X)/b)}function Ft(R,b,X,K){const ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,K,b.data);else{ct.sort((W,at)=>W.start-at.start);let kt=0;for(let W=1;W<ct.length;W++){const at=ct[kt],Pt=ct[W],wt=at.start+at.count,Et=Ct(Pt.start,b.width,4),Vt=Ct(at.start,b.width,4);Pt.start<=wt+1&&Et===Vt&&Ct(Pt.start+Pt.count-1,b.width,4)===Et?at.count=Math.max(at.count,Pt.start+Pt.count-at.start):(++kt,ct[kt]=Pt)}ct.length=kt+1;const Lt=n.getParameter(n.UNPACK_ROW_LENGTH),Gt=n.getParameter(n.UNPACK_SKIP_PIXELS),G=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let W=0,at=ct.length;W<at;W++){const Pt=ct[W],wt=Math.floor(Pt.start/4),Et=Math.ceil(Pt.count/4),Vt=wt%b.width,q=Math.floor(wt/b.width),Tt=Et,Nt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,q),e.texSubImage2D(n.TEXTURE_2D,0,Vt,q,Tt,Nt,X,K,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function nt(R,b,X){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);const vt=ft(R,b),ct=b.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+X);const kt=i.get(ct);if(ct.version!==kt.__version||vt===!0){e.activeTexture(n.TEXTURE0+X);const Lt=_e.getPrimaries(_e.workingColorSpace),Gt=b.colorSpace===Bi?null:_e.getPrimaries(b.colorSpace),G=b.colorSpace===Bi||Lt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let W=v(b.image,!1,s.maxTextureSize);W=pt(b,W);const at=o.convert(b.format,b.colorSpace),Pt=o.convert(b.type);let wt=w(b.internalFormat,at,Pt,b.colorSpace,b.isVideoTexture);St(K,b);let Et;const Vt=b.mipmaps,q=b.isVideoTexture!==!0,Tt=kt.__version===void 0||vt===!0,Nt=ct.dataReady,qt=P(b,W);if(b.isDepthTexture)wt=y(b.format===js,b.type),Tt&&(q?e.texStorage2D(n.TEXTURE_2D,1,wt,W.width,W.height):e.texImage2D(n.TEXTURE_2D,0,wt,W.width,W.height,0,at,Pt,null));else if(b.isDataTexture)if(Vt.length>0){q&&Tt&&e.texStorage2D(n.TEXTURE_2D,qt,wt,Vt[0].width,Vt[0].height);for(let xt=0,dt=Vt.length;xt<dt;xt++)Et=Vt[xt],q?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,at,Pt,Et.data):e.texImage2D(n.TEXTURE_2D,xt,wt,Et.width,Et.height,0,at,Pt,Et.data);b.generateMipmaps=!1}else q?(Tt&&e.texStorage2D(n.TEXTURE_2D,qt,wt,W.width,W.height),Nt&&Ft(b,W,at,Pt)):e.texImage2D(n.TEXTURE_2D,0,wt,W.width,W.height,0,at,Pt,W.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,wt,Vt[0].width,Vt[0].height,W.depth);for(let xt=0,dt=Vt.length;xt<dt;xt++)if(Et=Vt[xt],b.format!==Hn)if(at!==null)if(q){if(Nt)if(b.layerUpdates.size>0){const Bt=yd(Et.width,Et.height,b.format,b.type);for(const $t of b.layerUpdates){const Yt=Et.data.subarray($t*Bt/Et.data.BYTES_PER_ELEMENT,($t+1)*Bt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,$t,Et.width,Et.height,1,at,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,W.depth,at,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,wt,Et.width,Et.height,W.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,W.depth,at,Pt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,wt,Et.width,Et.height,W.depth,0,at,Pt,Et.data)}else{q&&Tt&&e.texStorage2D(n.TEXTURE_2D,qt,wt,Vt[0].width,Vt[0].height);for(let xt=0,dt=Vt.length;xt<dt;xt++)Et=Vt[xt],b.format!==Hn?at!==null?q?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,at,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Et.width,Et.height,at,Pt,Et.data):e.texImage2D(n.TEXTURE_2D,xt,wt,Et.width,Et.height,0,at,Pt,Et.data)}else if(b.isDataArrayTexture)if(q){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,wt,W.width,W.height,W.depth),Nt)if(b.layerUpdates.size>0){const xt=yd(W.width,W.height,b.format,b.type);for(const dt of b.layerUpdates){const Bt=W.data.subarray(dt*xt/W.data.BYTES_PER_ELEMENT,(dt+1)*xt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,W.width,W.height,1,at,Pt,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,at,Pt,W.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,W.width,W.height,W.depth,0,at,Pt,W.data);else if(b.isData3DTexture)q?(Tt&&e.texStorage3D(n.TEXTURE_3D,qt,wt,W.width,W.height,W.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,at,Pt,W.data)):e.texImage3D(n.TEXTURE_3D,0,wt,W.width,W.height,W.depth,0,at,Pt,W.data);else if(b.isFramebufferTexture){if(Tt)if(q)e.texStorage2D(n.TEXTURE_2D,qt,wt,W.width,W.height);else{let xt=W.width,dt=W.height;for(let Bt=0;Bt<qt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,wt,xt,dt,0,at,Pt,null),xt>>=1,dt>>=1}}else if(Vt.length>0){if(q&&Tt){const xt=Rt(Vt[0]);e.texStorage2D(n.TEXTURE_2D,qt,wt,xt.width,xt.height)}for(let xt=0,dt=Vt.length;xt<dt;xt++)Et=Vt[xt],q?Nt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,at,Pt,Et):e.texImage2D(n.TEXTURE_2D,xt,wt,at,Pt,Et);b.generateMipmaps=!1}else if(q){if(Tt){const xt=Rt(W);e.texStorage2D(n.TEXTURE_2D,qt,wt,xt.width,xt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,Pt,W)}else e.texImage2D(n.TEXTURE_2D,0,wt,at,Pt,W);_(b)&&m(K),kt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function it(R,b,X){if(b.image.length!==6)return;const K=ft(R,b),vt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);const ct=i.get(vt);if(vt.version!==ct.__version||K===!0){e.activeTexture(n.TEXTURE0+X);const kt=_e.getPrimaries(_e.workingColorSpace),Lt=b.colorSpace===Bi?null:_e.getPrimaries(b.colorSpace),Gt=b.colorSpace===Bi||kt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const G=b.isCompressedTexture||b.image[0].isCompressedTexture,W=b.image[0]&&b.image[0].isDataTexture,at=[];for(let dt=0;dt<6;dt++)!G&&!W?at[dt]=v(b.image[dt],!0,s.maxCubemapSize):at[dt]=W?b.image[dt].image:b.image[dt],at[dt]=pt(b,at[dt]);const Pt=at[0],wt=o.convert(b.format,b.colorSpace),Et=o.convert(b.type),Vt=w(b.internalFormat,wt,Et,b.colorSpace),q=b.isVideoTexture!==!0,Tt=ct.__version===void 0||K===!0,Nt=vt.dataReady;let qt=P(b,Pt);St(n.TEXTURE_CUBE_MAP,b);let xt;if(G){q&&Tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Vt,Pt.width,Pt.height);for(let dt=0;dt<6;dt++){xt=at[dt].mipmaps;for(let Bt=0;Bt<xt.length;Bt++){const $t=xt[Bt];b.format!==Hn?wt!==null?q?Nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,$t.width,$t.height,wt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,Vt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,$t.width,$t.height,wt,Et,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,Vt,$t.width,$t.height,0,wt,Et,$t.data)}}}else{if(xt=b.mipmaps,q&&Tt){xt.length>0&&qt++;const dt=Rt(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Vt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(W){q?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,at[dt].width,at[dt].height,wt,Et,at[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,at[dt].width,at[dt].height,0,wt,Et,at[dt].data);for(let Bt=0;Bt<xt.length;Bt++){const Yt=xt[Bt].image[dt].image;q?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,Yt.width,Yt.height,wt,Et,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,Vt,Yt.width,Yt.height,0,wt,Et,Yt.data)}}else{q?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,wt,Et,at[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,wt,Et,at[dt]);for(let Bt=0;Bt<xt.length;Bt++){const $t=xt[Bt];q?Nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,wt,Et,$t.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,Vt,wt,Et,$t.image[dt])}}}_(b)&&m(n.TEXTURE_CUBE_MAP),ct.__version=vt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function At(R,b,X,K,vt,ct){const kt=o.convert(X.format,X.colorSpace),Lt=o.convert(X.type),Gt=w(X.internalFormat,kt,Lt,X.colorSpace),G=i.get(b),W=i.get(X);if(W.__renderTarget=b,!G.__hasExternalTextures){const at=Math.max(1,b.width>>ct),Pt=Math.max(1,b.height>>ct);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,ct,Gt,at,Pt,b.depth,0,kt,Lt,null):e.texImage2D(vt,ct,Gt,at,Pt,0,kt,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),L(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,vt,W.__webglTexture,0,Y(b)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,vt,W.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(R,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const K=b.depthTexture,vt=K&&K.isDepthTexture?K.type:null,ct=y(b.stencilBuffer,vt),kt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=Y(b);L(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,ct,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,ct,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ct,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,R)}else{const K=b.textures;for(let vt=0;vt<K.length;vt++){const ct=K[vt],kt=o.convert(ct.format,ct.colorSpace),Lt=o.convert(ct.type),Gt=w(ct.internalFormat,kt,Lt,ct.colorSpace),G=Y(b);X&&L(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,Gt,b.width,b.height):L(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,Gt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const vt=K.__webglTexture,ct=Y(b);if(b.depthTexture.format===Ao)L(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,vt,0);else if(b.depthTexture.format===js)L(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Dt(R){const b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const vt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",vt)};K.addEventListener("dispose",vt),b.__depthDisposeCallback=vt}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const K=R.texture.mipmaps;K&&K.length>0?Q(b.__webglFramebuffer[0],R):Q(b.__webglFramebuffer,R)}else if(X){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),rt(b.__webglDepthbuffer[K],R,!1);else{const vt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,ct)}}else{const K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),rt(b.__webglDepthbuffer,R,!1);else{const vt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(R,b,X){const K=i.get(R);b!==void 0&&At(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Dt(R)}function N(R){const b=R.texture,X=i.get(R),K=i.get(b);R.addEventListener("dispose",A);const vt=R.textures,ct=R.isWebGLCubeRenderTarget===!0,kt=vt.length>1;if(kt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,a.memory.textures++),ct){X.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[Lt]=[];for(let Gt=0;Gt<b.mipmaps.length;Gt++)X.__webglFramebuffer[Lt][Gt]=n.createFramebuffer()}else X.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)X.__webglFramebuffer[Lt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(kt)for(let Lt=0,Gt=vt.length;Lt<Gt;Lt++){const G=i.get(vt[Lt]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&L(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Lt=0;Lt<vt.length;Lt++){const Gt=vt[Lt];X.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Lt]);const G=o.convert(Gt.format,Gt.colorSpace),W=o.convert(Gt.type),at=w(Gt.internalFormat,G,W,Gt.colorSpace,R.isXRRenderTarget===!0),Pt=Y(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,at,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,X.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),St(n.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)At(X.__webglFramebuffer[Lt][Gt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Gt);else At(X.__webglFramebuffer[Lt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);_(b)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,Gt=vt.length;Lt<Gt;Lt++){const G=vt[Lt],W=i.get(G);let at=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,W.__webglTexture),St(at,G),At(X.__webglFramebuffer,R,G,n.COLOR_ATTACHMENT0+Lt,at,0),_(G)&&m(at)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,K.__webglTexture),St(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)At(X.__webglFramebuffer[Gt],R,b,n.COLOR_ATTACHMENT0,Lt,Gt);else At(X.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,Lt,0);_(b)&&m(Lt),e.unbindTexture()}R.depthBuffer&&Dt(R)}function mt(R){const b=R.textures;for(let X=0,K=b.length;X<K;X++){const vt=b[X];if(_(vt)){const ct=x(R),kt=i.get(vt).__webglTexture;e.bindTexture(ct,kt),m(ct),e.unbindTexture()}}}const st=[],ot=[];function k(R){if(R.samples>0){if(L(R)===!1){const b=R.textures,X=R.width,K=R.height;let vt=n.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(R),Lt=b.length>1;if(Lt)for(let G=0;G<b.length;G++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Gt=R.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let G=0;G<b.length;G++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[G]);const W=i.get(b[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,X,K,0,0,X,K,vt,n.NEAREST),d===!0&&(st.length=0,ot.length=0,st.push(n.COLOR_ATTACHMENT0+G),R.depthBuffer&&R.resolveDepthBuffer===!1&&(st.push(ct),ot.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let G=0;G<b.length;G++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,kt.__webglColorRenderbuffer[G]);const W=i.get(b[G]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,W,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&d){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Y(R){return Math.min(s.maxSamples,R.samples)}function L(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function pt(R,b){const X=R.colorSpace,K=R.format,vt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Ks&&X!==Bi&&(_e.getTransfer(X)===Ee?(K!==Hn||vt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=Wt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=L}function C2(n,t){function e(i,s=Bi){let o;const a=_e.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===M0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===S0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===v0)return n.BYTE;if(i===x0)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===y0)return n.ALPHA;if(i===w0)return n.RGB;if(i===Hn)return n.RGBA;if(i===Ao)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===sl)return n.RED_INTEGER;if(i===b0)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===yr||i===wr||i===br||i===Er)if(a===Ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Er)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===fc||i===pc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===_c)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===mc||i===gc)return a===Ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===_c)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===xc||i===Mc||i===Sc||i===yc||i===wc||i===bc||i===Ec||i===Tc||i===Ac||i===Cc||i===Rc||i===Pc||i===Dc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===vc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ec)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return a===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Lc||i===Uc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ic)return a===Ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Fc||i===Oc||i===zc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Nc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`;class D2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new z0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new $e({vertexShader:R2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _t(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I2 extends ms{constructor(t,e){super();const i=this;let s=null,o=1,a=null,c="local-floor",d=1,l=null,h=null,u=null,f=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",_=new D2,m={},x=e.getContextAttributes();let w=null,y=null;const P=[],T=[],A=new yt;let I=null;const E=new yn;E.viewport=new De;const S=new yn;S.viewport=new De;const D=[E,S],O=new Kf;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let it=P[nt];return it===void 0&&(it=new Sa,P[nt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(nt){let it=P[nt];return it===void 0&&(it=new Sa,P[nt]=it),it.getGripSpace()},this.getHand=function(nt){let it=P[nt];return it===void 0&&(it=new Sa,P[nt]=it),it.getHandSpace()};function H(nt){const it=T.indexOf(nt.inputSource);if(it===-1)return;const At=P[it];At!==void 0&&(At.update(nt.inputSource,nt.frame,l||a),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let nt=0;nt<P.length;nt++){const it=T[nt];it!==null&&(T[nt]=null,P[nt].disconnect(it))}U=null,z=null,_.reset();for(const nt in m)delete m[nt];t.setRenderTarget(w),p=null,f=null,u=null,s=null,y=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){c=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,rt=null,Q=null;x.depth&&(Q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=x.stencil?js:Ao,rt=x.stencil?$s:ds);const Dt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new gn(f.textureWidth,f.textureHeight,{format:Hn,type:Jn,depthTexture:new fl(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new gn(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(d),l=null,a=await s.requestReferenceSpace(c),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(nt){for(let it=0;it<nt.removed.length;it++){const At=nt.removed[it],rt=T.indexOf(At);rt>=0&&(T[rt]=null,P[rt].disconnect(At))}for(let it=0;it<nt.added.length;it++){const At=nt.added[it];let rt=T.indexOf(At);if(rt===-1){for(let Dt=0;Dt<P.length;Dt++)if(Dt>=T.length){T.push(At),rt=Dt;break}else if(T[Dt]===null){T[Dt]=At,rt=Dt;break}if(rt===-1)break}const Q=P[rt];Q&&Q.connect(At)}}const Z=new F,tt=new F;function Mt(nt,it,At){Z.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(At.matrixWorld);const rt=Z.distanceTo(tt),Q=it.projectionMatrix.elements,Dt=At.projectionMatrix.elements,Wt=Q[14]/(Q[10]-1),N=Q[14]/(Q[10]+1),mt=(Q[9]+1)/Q[5],st=(Q[9]-1)/Q[5],ot=(Q[8]-1)/Q[0],k=(Dt[8]+1)/Dt[0],Y=Wt*ot,L=Wt*k,$=rt/(-ot+k),pt=$*-ot;if(it.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(pt),nt.translateZ($),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Q[10]===-1)nt.projectionMatrix.copy(it.projectionMatrix),nt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Rt=Wt+$,R=N+$,b=Y-pt,X=L+(rt-pt),K=mt*N/R*Rt,vt=st*N/R*Rt;nt.projectionMatrix.makePerspective(b,X,K,vt,Rt,R),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function lt(nt,it){it===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(it.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let it=nt.near,At=nt.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(At=_.depthFar)),O.near=S.near=E.near=it,O.far=S.far=E.far=At,(U!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,z=O.far),O.layers.mask=nt.layers.mask|6,E.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const rt=nt.parent,Q=O.cameras;lt(O,rt);for(let Dt=0;Dt<Q.length;Dt++)lt(Q[Dt],rt);Q.length===2?Mt(O,E,S):O.projectionMatrix.copy(E.projectionMatrix),St(nt,O,rt)};function St(nt,it,At){At===null?nt.matrix.copy(it.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(it.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(it.projectionMatrix),nt.projectionMatrixInverse.copy(it.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Js*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return d},this.setFoveation=function(nt){d=nt,f!==null&&(f.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(nt){return m[nt]};let ft=null;function Ct(nt,it){if(h=it.getViewerPose(l||a),g=it,h!==null){const At=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let rt=!1;At.length!==O.cameras.length&&(O.cameras.length=0,rt=!0);for(let N=0;N<At.length;N++){const mt=At[N];let st=null;if(p!==null)st=p.getViewport(mt);else{const k=u.getViewSubImage(f,mt);st=k.viewport,N===0&&(t.setRenderTargetTextures(y,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(y))}let ot=D[N];ot===void 0&&(ot=new yn,ot.layers.enable(N),ot.viewport=new De,D[N]=ot),ot.matrix.fromArray(mt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(mt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(st.x,st.y,st.width,st.height),N===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),rt===!0&&O.cameras.push(ot)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const N=u.getDepthInformation(At[0]);N&&N.isValid&&N.texture&&_.init(N,s.renderState)}if(Q&&Q.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let N=0;N<At.length;N++){const mt=At[N].camera;if(mt){let st=m[mt];st||(st=new z0,m[mt]=st);const ot=u.getCameraImage(mt);st.sourceTexture=ot}}}}for(let At=0;At<P.length;At++){const rt=T[At],Q=P[At];rt!==null&&Q!==void 0&&Q.update(rt,it,l||a)}ft&&ft(nt,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const Ft=new Y0;Ft.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){ft=nt},this.dispose=function(){}}}const es=new Yn,L2=new ve;function U2(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,I0(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,x,w,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(_,m):m.isMeshToonMaterial?(o(_,m),u(_,m)):m.isMeshPhongMaterial?(o(_,m),h(_,m)):m.isMeshStandardMaterial?(o(_,m),f(_,m),m.isMeshPhysicalMaterial&&p(_,m,y)):m.isMeshMatcapMaterial?(o(_,m),g(_,m)):m.isMeshDepthMaterial?o(_,m):m.isMeshDistanceMaterial?(o(_,m),v(_,m)):m.isMeshNormalMaterial?o(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&c(_,m)):m.isPointsMaterial?d(_,m,x,w):m.isSpriteMaterial?l(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===hn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===hn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const x=t.get(m),w=x.envMap,y=x.envMapRotation;w&&(_.envMap.value=w,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),_.envMapRotation.value.setFromMatrix4(L2.makeRotationFromEuler(es)),_.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function c(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function d(_,m,x,w){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*x,_.scale.value=w*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function l(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function p(_,m,x){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,m){m.matcap&&(_.matcap.value=m.matcap)}function v(_,m){const x=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N2(n,t,e,i){let s={},o={},a=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(x,w){const y=w.program;i.uniformBlockBinding(x,y)}function l(x,w){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",_));const P=w.program;i.updateUBOMapping(x,P);const T=t.render.frame;o[x.id]!==T&&(f(x),o[x.id]=T)}function h(x){const w=u();x.__bindingPointIndex=w;const y=n.createBuffer(),P=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function u(){for(let x=0;x<c;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const w=s[x.id],y=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,A=y.length;T<A;T++){const I=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,S=I.length;E<S;E++){const D=I[E];if(p(D,T,E,P)===!0){const O=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let H=0;H<U.length;H++){const V=U[H],j=v(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,O+z,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,w,y,P){const T=x.value,A=w+"_"+y;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{const I=P[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return P[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){const w=x.uniforms;let y=0;const P=16;for(let A=0,I=w.length;A<I;A++){const E=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,D=E.length;S<D;S++){const O=E[S],U=Array.isArray(O.value)?O.value:[O.value];for(let z=0,H=U.length;z<H;z++){const V=U[z],j=v(V),Z=y%P,tt=Z%j.boundary,Mt=Z+tt;y+=tt,Mt!==0&&P-Mt<j.storage&&(y+=P-Mt),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=j.storage}}}const T=y%P;return T>0&&(y+=P-T),x.__size=y,x.__cache={},this}function v(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function _(x){const w=x.target;w.removeEventListener("dispose",_);const y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},o={}}return{bind:d,update:l,dispose:m}}class F2{constructor(t={}){const{canvas:e=Cu(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let _=null,m=null;const x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let P=!1;this._outputColorSpace=Be;let T=0,A=0,I=null,E=-1,S=null;const D=new De,O=new De;let U=null;const z=new jt(0);let H=0,V=e.width,j=e.height,Z=1,tt=null,Mt=null;const lt=new De(0,0,V,j),St=new De(0,0,V,j);let ft=!1;const Ct=new ul;let Ft=!1,nt=!1;const it=new ve,At=new F,rt=new De,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Wt(){return I===null?Z:1}let N=i;function mt(C,J){return e.getContext(C,J)}try{const C={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jc}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){const J="webgl2";if(N=mt(J,C),N===null)throw mt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let st,ot,k,Y,L,$,pt,Rt,R,b,X,K,vt,ct,kt,Lt,Gt,G,W,at,Pt,wt,Et,Vt;function q(){st=new qg(N),st.init(),wt=new C2(N,st),ot=new Bg(N,st,t,wt),k=new T2(N,st),ot.reversedDepthBuffer&&f&&k.buffers.depth.setReversed(!0),Y=new jg(N),L=new f2,$=new A2(N,st,k,L,ot,wt,Y),pt=new Hg(y),Rt=new Xg(y),R=new ep(N),Et=new Og(N,R),b=new Zg(N,R,Y,Et),X=new Jg(N,b,R,Y),W=new Kg(N,ot,$),Lt=new kg(L),K=new u2(y,pt,Rt,st,ot,Et,Lt),vt=new U2(y,L),ct=new m2,kt=new S2(st),G=new Fg(y,pt,Rt,k,X,p,d),Gt=new b2(y,X,ot),Vt=new N2(N,Y,ot,k),at=new zg(N,st,Y),Pt=new $g(N,st,Y),Y.programs=K.programs,y.capabilities=ot,y.extensions=st,y.properties=L,y.renderLists=ct,y.shadowMap=Gt,y.state=k,y.info=Y}q();const Tt=new I2(y,N);this.xr=Tt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=st.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=st.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(V,j,!1))},this.getSize=function(C){return C.set(V,j)},this.setSize=function(C,J,ht=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,j=J,e.width=Math.floor(C*Z),e.height=Math.floor(J*Z),ht===!0&&(e.style.width=C+"px",e.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(V*Z,j*Z).floor()},this.setDrawingBufferSize=function(C,J,ht){V=C,j=J,Z=ht,e.width=Math.floor(C*ht),e.height=Math.floor(J*ht),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,J,ht,gt){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,J,ht,gt),k.viewport(D.copy(lt).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(St)},this.setScissor=function(C,J,ht,gt){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,J,ht,gt),k.scissor(O.copy(St).multiplyScalar(Z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){k.setScissorTest(ft=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,ht=!0){let gt=0;if(C){let et=!1;if(I!==null){const Ht=I.texture.format;et=Ht===rl||Ht===ol||Ht===sl}if(et){const Ht=I.texture.type,Zt=Ht===Jn||Ht===ds||Ht===To||Ht===$s||Ht===el||Ht===nl,Qt=G.getClearColor(),Jt=G.getClearAlpha(),se=Qt.r,re=Qt.g,ee=Qt.b;Zt?(g[0]=se,g[1]=re,g[2]=ee,g[3]=Jt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=se,v[1]=re,v[2]=ee,v[3]=Jt,N.clearBufferiv(N.COLOR,0,v))}else gt|=N.COLOR_BUFFER_BIT}J&&(gt|=N.DEPTH_BUFFER_BIT),ht&&(gt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),G.dispose(),ct.dispose(),kt.dispose(),L.dispose(),pt.dispose(),Rt.dispose(),X.dispose(),Et.dispose(),Vt.dispose(),K.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Me),Tt.removeEventListener("sessionend",Oe),nn.stop()};function Nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const C=Y.autoReset,J=Gt.enabled,ht=Gt.autoUpdate,gt=Gt.needsUpdate,et=Gt.type;q(),Y.autoReset=C,Gt.enabled=J,Gt.autoUpdate=ht,Gt.needsUpdate=gt,Gt.type=et}function xt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){const J=C.target;J.removeEventListener("dispose",dt),Bt(J)}function Bt(C){$t(C),L.remove(C)}function $t(C){const J=L.get(C).programs;J!==void 0&&(J.forEach(function(ht){K.releaseProgram(ht)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,ht,gt,et,Ht){J===null&&(J=Q);const Zt=et.isMesh&&et.matrixWorld.determinant()<0,Qt=It(C,J,ht,gt,et);k.setMaterial(gt,Zt);let Jt=ht.index,se=1;if(gt.wireframe===!0){if(Jt=b.getWireframeAttribute(ht),Jt===void 0)return;se=2}const re=ht.drawRange,ee=ht.attributes.position;let fe=re.start*se,Re=(re.start+re.count)*se;Ht!==null&&(fe=Math.max(fe,Ht.start*se),Re=Math.min(Re,(Ht.start+Ht.count)*se)),Jt!==null?(fe=Math.max(fe,0),Re=Math.min(Re,Jt.count)):ee!=null&&(fe=Math.max(fe,0),Re=Math.min(Re,ee.count));const qe=Re-fe;if(qe<0||qe===1/0)return;Et.setup(et,gt,Qt,ht,Jt);let ze,Ie=at;if(Jt!==null&&(ze=R.get(Jt),Ie=Pt,Ie.setIndex(ze)),et.isMesh)gt.wireframe===!0?(k.setLineWidth(gt.wireframeLinewidth*Wt()),Ie.setMode(N.LINES)):Ie.setMode(N.TRIANGLES);else if(et.isLine){let ne=gt.linewidth;ne===void 0&&(ne=1),k.setLineWidth(ne*Wt()),et.isLineSegments?Ie.setMode(N.LINES):et.isLineLoop?Ie.setMode(N.LINE_LOOP):Ie.setMode(N.LINE_STRIP)}else et.isPoints?Ie.setMode(N.POINTS):et.isSprite&&Ie.setMode(N.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Ie.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const ne=et._multiDrawStarts,He=et._multiDrawCounts,Se=et._multiDrawCount,En=Jt?R.get(Jt).bytesPerElement:1,xs=L.get(gt).currentProgram.getUniforms();for(let Tn=0;Tn<Se;Tn++)xs.setValue(N,"_gl_DrawID",Tn),Ie.render(ne[Tn]/En,He[Tn])}else if(et.isInstancedMesh)Ie.renderInstances(fe,qe,et.count);else if(ht.isInstancedBufferGeometry){const ne=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,He=Math.min(ht.instanceCount,ne);Ie.renderInstances(fe,qe,He)}else Ie.render(fe,qe)};function Yt(C,J,ht){C.transparent===!0&&C.side===sn&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,$i(C,J,ht),C.side=Hi,C.needsUpdate=!0,$i(C,J,ht),C.side=sn):$i(C,J,ht)}this.compile=function(C,J,ht=null){ht===null&&(ht=C),m=kt.get(ht),m.init(J),w.push(m),ht.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),C!==ht&&C.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights();const gt=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Ht=et.material;if(Ht)if(Array.isArray(Ht))for(let Zt=0;Zt<Ht.length;Zt++){const Qt=Ht[Zt];Yt(Qt,ht,et),gt.add(Qt)}else Yt(Ht,ht,et),gt.add(Ht)}),m=w.pop(),gt},this.compileAsync=function(C,J,ht=null){const gt=this.compile(C,J,ht);return new Promise(et=>{function Ht(){if(gt.forEach(function(Zt){L.get(Zt).currentProgram.isReady()&&gt.delete(Zt)}),gt.size===0){et(C);return}setTimeout(Ht,10)}st.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let te=null;function xe(C){te&&te(C)}function Me(){nn.stop()}function Oe(){nn.start()}const nn=new Y0;nn.setAnimationLoop(xe),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(C){te=C,Tt.setAnimationLoop(C),C===null?nn.stop():nn.start()},Tt.addEventListener("sessionstart",Me),Tt.addEventListener("sessionend",Oe),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(J),J=Tt.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,J,I),m=kt.get(C,w.length),m.init(J),w.push(m),it.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Ct.setFromProjectionMatrix(it,ii,J.reversedDepth),nt=this.localClippingEnabled,Ft=Lt.init(this.clippingPlanes,nt),_=ct.get(C,x.length),_.init(),x.push(_),Tt.enabled===!0&&Tt.isPresenting===!0){const Ht=y.xr.getDepthSensingMesh();Ht!==null&&li(Ht,J,-1/0,y.sortObjects)}li(C,J,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(tt,Mt),Dt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Dt&&G.addToRenderList(_,C),this.info.render.frame++,Ft===!0&&Lt.beginShadows();const ht=m.state.shadowsArray;Gt.render(ht,C,J),Ft===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=_.opaque,et=_.transmissive;if(m.setupLights(),J.isArrayCamera){const Ht=J.cameras;if(et.length>0)for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const Jt=Ht[Zt];so(gt,et,C,Jt)}Dt&&G.render(C);for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++){const Jt=Ht[Zt];Vn(_,C,Jt,Jt.viewport)}}else et.length>0&&so(gt,et,C,J),Dt&&G.render(C),Vn(_,C,J);I!==null&&A===0&&($.updateMultisampleRenderTarget(I),$.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(y,C,J),Et.resetDefaultState(),E=-1,S=null,w.pop(),w.length>0?(m=w[w.length-1],Ft===!0&&Lt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function li(C,J,ht,gt){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ct.intersectsSprite(C)){gt&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);const Zt=X.update(C),Qt=C.material;Qt.visible&&_.push(C,Zt,Qt,ht,rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ct.intersectsObject(C))){const Zt=X.update(C),Qt=C.material;if(gt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),rt.copy(Zt.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Qt)){const Jt=Zt.groups;for(let se=0,re=Jt.length;se<re;se++){const ee=Jt[se],fe=Qt[ee.materialIndex];fe&&fe.visible&&_.push(C,Zt,fe,ht,rt.z,ee)}}else Qt.visible&&_.push(C,Zt,Qt,ht,rt.z,null)}}const Ht=C.children;for(let Zt=0,Qt=Ht.length;Zt<Qt;Zt++)li(Ht[Zt],J,ht,gt)}function Vn(C,J,ht,gt){const et=C.opaque,Ht=C.transmissive,Zt=C.transparent;m.setupLightsView(ht),Ft===!0&&Lt.setGlobalState(y.clippingPlanes,ht),gt&&k.viewport(D.copy(gt)),et.length>0&&Zi(et,J,ht),Ht.length>0&&Zi(Ht,J,ht),Zt.length>0&&Zi(Zt,J,ht),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function so(C,J,ht,gt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[gt.id]===void 0&&(m.state.transmissionRenderTarget[gt.id]=new gn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Dn:Jn,minFilter:os,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const Ht=m.state.transmissionRenderTarget[gt.id],Zt=gt.viewport||D;Ht.setSize(Zt.z*y.transmissionResolutionScale,Zt.w*y.transmissionResolutionScale);const Qt=y.getRenderTarget(),Jt=y.getActiveCubeFace(),se=y.getActiveMipmapLevel();y.setRenderTarget(Ht),y.getClearColor(z),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),Dt&&G.render(ht);const re=y.toneMapping;y.toneMapping=ki;const ee=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),m.setupLightsView(gt),Ft===!0&&Lt.setGlobalState(y.clippingPlanes,gt),Zi(C,ht,gt),$.updateMultisampleRenderTarget(Ht),$.updateRenderTargetMipmap(Ht),st.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Re=0,qe=J.length;Re<qe;Re++){const ze=J[Re],Ie=ze.object,ne=ze.geometry,He=ze.material,Se=ze.group;if(He.side===sn&&Ie.layers.test(gt.layers)){const En=He.side;He.side=hn,He.needsUpdate=!0,oo(Ie,ht,gt,ne,He,Se),He.side=En,He.needsUpdate=!0,fe=!0}}fe===!0&&($.updateMultisampleRenderTarget(Ht),$.updateRenderTargetMipmap(Ht))}y.setRenderTarget(Qt,Jt,se),y.setClearColor(z,H),ee!==void 0&&(gt.viewport=ee),y.toneMapping=re}function Zi(C,J,ht){const gt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,Ht=C.length;et<Ht;et++){const Zt=C[et],Qt=Zt.object,Jt=Zt.geometry,se=Zt.group;let re=Zt.material;re.allowOverride===!0&&gt!==null&&(re=gt),Qt.layers.test(ht.layers)&&oo(Qt,J,ht,Jt,re,se)}}function oo(C,J,ht,gt,et,Ht){C.onBeforeRender(y,J,ht,gt,et,Ht),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(y,J,ht,gt,C,Ht),et.transparent===!0&&et.side===sn&&et.forceSinglePass===!1?(et.side=hn,et.needsUpdate=!0,y.renderBufferDirect(ht,J,gt,et,C,Ht),et.side=Hi,et.needsUpdate=!0,y.renderBufferDirect(ht,J,gt,et,C,Ht),et.side=sn):y.renderBufferDirect(ht,J,gt,et,C,Ht),C.onAfterRender(y,J,ht,gt,et,Ht)}function $i(C,J,ht){J.isScene!==!0&&(J=Q);const gt=L.get(C),et=m.state.lights,Ht=m.state.shadowsArray,Zt=et.state.version,Qt=K.getParameters(C,et.state,Ht,J,ht),Jt=K.getProgramCacheKey(Qt);let se=gt.programs;gt.environment=C.isMeshStandardMaterial?J.environment:null,gt.fog=J.fog,gt.envMap=(C.isMeshStandardMaterial?Rt:pt).get(C.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,se===void 0&&(C.addEventListener("dispose",dt),se=new Map,gt.programs=se);let re=se.get(Jt);if(re!==void 0){if(gt.currentProgram===re&&gt.lightsStateVersion===Zt)return di(C,Qt),re}else Qt.uniforms=K.getUniforms(C),C.onBeforeCompile(Qt,y),re=K.acquireProgram(Qt,Jt),se.set(Jt,re),gt.uniforms=Qt.uniforms;const ee=gt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=Lt.uniform),di(C,Qt),gt.needsLights=ie(C),gt.lightsStateVersion=Zt,gt.needsLights&&(ee.ambientLightColor.value=et.state.ambient,ee.lightProbe.value=et.state.probe,ee.directionalLights.value=et.state.directional,ee.directionalLightShadows.value=et.state.directionalShadow,ee.spotLights.value=et.state.spot,ee.spotLightShadows.value=et.state.spotShadow,ee.rectAreaLights.value=et.state.rectArea,ee.ltc_1.value=et.state.rectAreaLTC1,ee.ltc_2.value=et.state.rectAreaLTC2,ee.pointLights.value=et.state.point,ee.pointLightShadows.value=et.state.pointShadow,ee.hemisphereLights.value=et.state.hemi,ee.directionalShadowMap.value=et.state.directionalShadowMap,ee.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ee.spotShadowMap.value=et.state.spotShadowMap,ee.spotLightMatrix.value=et.state.spotLightMatrix,ee.spotLightMap.value=et.state.spotLightMap,ee.pointShadowMap.value=et.state.pointShadowMap,ee.pointShadowMatrix.value=et.state.pointShadowMatrix),gt.currentProgram=re,gt.uniformsList=null,re}function vs(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function di(C,J){const ht=L.get(C);ht.outputColorSpace=J.outputColorSpace,ht.batching=J.batching,ht.batchingColor=J.batchingColor,ht.instancing=J.instancing,ht.instancingColor=J.instancingColor,ht.instancingMorph=J.instancingMorph,ht.skinning=J.skinning,ht.morphTargets=J.morphTargets,ht.morphNormals=J.morphNormals,ht.morphColors=J.morphColors,ht.morphTargetsCount=J.morphTargetsCount,ht.numClippingPlanes=J.numClippingPlanes,ht.numIntersection=J.numClipIntersection,ht.vertexAlphas=J.vertexAlphas,ht.vertexTangents=J.vertexTangents,ht.toneMapping=J.toneMapping}function It(C,J,ht,gt,et){J.isScene!==!0&&(J=Q),$.resetTextureUnits();const Ht=J.fog,Zt=gt.isMeshStandardMaterial?J.environment:null,Qt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ks,Jt=(gt.isMeshStandardMaterial?Rt:pt).get(gt.envMap||Zt),se=gt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,re=!!ht.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),ee=!!ht.morphAttributes.position,fe=!!ht.morphAttributes.normal,Re=!!ht.morphAttributes.color;let qe=ki;gt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(qe=y.toneMapping);const ze=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Ie=ze!==void 0?ze.length:0,ne=L.get(gt),He=m.state.lights;if(Ft===!0&&(nt===!0||C!==S)){const fn=C===S&&gt.id===E;Lt.setState(gt,C,fn)}let Se=!1;gt.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==He.state.version||ne.outputColorSpace!==Qt||et.isBatchedMesh&&ne.batching===!1||!et.isBatchedMesh&&ne.batching===!0||et.isBatchedMesh&&ne.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ne.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ne.instancing===!1||!et.isInstancedMesh&&ne.instancing===!0||et.isSkinnedMesh&&ne.skinning===!1||!et.isSkinnedMesh&&ne.skinning===!0||et.isInstancedMesh&&ne.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ne.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ne.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ne.instancingMorph===!1&&et.morphTexture!==null||ne.envMap!==Jt||gt.fog===!0&&ne.fog!==Ht||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Lt.numPlanes||ne.numIntersection!==Lt.numIntersection)||ne.vertexAlphas!==se||ne.vertexTangents!==re||ne.morphTargets!==ee||ne.morphNormals!==fe||ne.morphColors!==Re||ne.toneMapping!==qe||ne.morphTargetsCount!==Ie)&&(Se=!0):(Se=!0,ne.__version=gt.version);let En=ne.currentProgram;Se===!0&&(En=$i(gt,J,et));let xs=!1,Tn=!1,ro=!1;const Ve=En.getUniforms(),Un=ne.uniforms;if(k.useProgram(En.program)&&(xs=!0,Tn=!0,ro=!0),gt.id!==E&&(E=gt.id,Tn=!0),xs||S!==C){k.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(N,"projectionMatrix",C.projectionMatrix),Ve.setValue(N,"viewMatrix",C.matrixWorldInverse);const Mn=Ve.map.cameraPosition;Mn!==void 0&&Mn.setValue(N,At.setFromMatrixPosition(C.matrixWorld)),ot.logarithmicDepthBuffer&&Ve.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Ve.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Tn=!0,ro=!0)}if(et.isSkinnedMesh){Ve.setOptional(N,et,"bindMatrix"),Ve.setOptional(N,et,"bindMatrixInverse");const fn=et.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ve.setValue(N,"boneTexture",fn.boneTexture,$))}et.isBatchedMesh&&(Ve.setOptional(N,et,"batchingTexture"),Ve.setValue(N,"batchingTexture",et._matricesTexture,$),Ve.setOptional(N,et,"batchingIdTexture"),Ve.setValue(N,"batchingIdTexture",et._indirectTexture,$),Ve.setOptional(N,et,"batchingColorTexture"),et._colorsTexture!==null&&Ve.setValue(N,"batchingColorTexture",et._colorsTexture,$));const Nn=ht.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&W.update(et,ht,En),(Tn||ne.receiveShadow!==et.receiveShadow)&&(ne.receiveShadow=et.receiveShadow,Ve.setValue(N,"receiveShadow",et.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Un.envMap.value=Jt,Un.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&J.environment!==null&&(Un.envMapIntensity.value=J.environmentIntensity),Tn&&(Ve.setValue(N,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&Kt(Un,ro),Ht&&gt.fog===!0&&vt.refreshFogUniforms(Un,Ht),vt.refreshMaterialUniforms(Un,gt,Z,j,m.state.transmissionRenderTarget[C.id]),Tr.upload(N,vs(ne),Un,$)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Tr.upload(N,vs(ne),Un,$),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Ve.setValue(N,"center",et.center),Ve.setValue(N,"modelViewMatrix",et.modelViewMatrix),Ve.setValue(N,"normalMatrix",et.normalMatrix),Ve.setValue(N,"modelMatrix",et.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const fn=gt.uniformsGroups;for(let Mn=0,Qr=fn.length;Mn<Qr;Mn++){const ji=fn[Mn];Vt.update(ji,En),Vt.bind(ji,En)}}return En}function Kt(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function ie(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,J,ht){const gt=L.get(C);gt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),L.get(C.texture).__webglTexture=J,L.get(C.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:ht,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const ht=L.get(C);ht.__webglFramebuffer=J,ht.__useDefaultFramebuffer=J===void 0};const we=N.createFramebuffer();this.setRenderTarget=function(C,J=0,ht=0){I=C,T=J,A=ht;let gt=!0,et=null,Ht=!1,Zt=!1;if(C){const Jt=L.get(C);if(Jt.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(N.FRAMEBUFFER,null),gt=!1;else if(Jt.__webglFramebuffer===void 0)$.setupRenderTarget(C);else if(Jt.__hasExternalTextures)$.rebindTextures(C,L.get(C.texture).__webglTexture,L.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ee=C.depthTexture;if(Jt.__boundDepthTexture!==ee){if(ee!==null&&L.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(C)}}const se=C.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Zt=!0);const re=L.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[J])?et=re[J][ht]:et=re[J],Ht=!0):C.samples>0&&$.useMultisampledRTT(C)===!1?et=L.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?et=re[ht]:et=re,D.copy(C.viewport),O.copy(C.scissor),U=C.scissorTest}else D.copy(lt).multiplyScalar(Z).floor(),O.copy(St).multiplyScalar(Z).floor(),U=ft;if(ht!==0&&(et=we),k.bindFramebuffer(N.FRAMEBUFFER,et)&&gt&&k.drawBuffers(C,et),k.viewport(D),k.scissor(O),k.setScissorTest(U),Ht){const Jt=L.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,Jt.__webglTexture,ht)}else if(Zt){const Jt=J;for(let se=0;se<C.textures.length;se++){const re=L.get(C.textures[se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+se,re.__webglTexture,ht,Jt)}}else if(C!==null&&ht!==0){const Jt=L.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,ht)}E=-1},this.readRenderTargetPixels=function(C,J,ht,gt,et,Ht,Zt,Qt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=L.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(Jt=Jt[Zt]),Jt){k.bindFramebuffer(N.FRAMEBUFFER,Jt);try{const se=C.textures[Qt],re=se.format,ee=se.type;if(!ot.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-gt&&ht>=0&&ht<=C.height-et&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(J,ht,gt,et,wt.convert(re),wt.convert(ee),Ht))}finally{const se=I!==null?L.get(I).__webglFramebuffer:null;k.bindFramebuffer(N.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(C,J,ht,gt,et,Ht,Zt,Qt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=L.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Zt!==void 0&&(Jt=Jt[Zt]),Jt)if(J>=0&&J<=C.width-gt&&ht>=0&&ht<=C.height-et){k.bindFramebuffer(N.FRAMEBUFFER,Jt);const se=C.textures[Qt],re=se.format,ee=se.type;if(!ot.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.bufferData(N.PIXEL_PACK_BUFFER,Ht.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Qt),N.readPixels(J,ht,gt,et,wt.convert(re),wt.convert(ee),0);const Re=I!==null?L.get(I).__webglFramebuffer:null;k.bindFramebuffer(N.FRAMEBUFFER,Re);const qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ru(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ht),N.deleteBuffer(fe),N.deleteSync(qe),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,ht=0){const gt=Math.pow(2,-ht),et=Math.floor(C.image.width*gt),Ht=Math.floor(C.image.height*gt),Zt=J!==null?J.x:0,Qt=J!==null?J.y:0;$.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ht,0,0,Zt,Qt,et,Ht),k.unbindTexture()};const cn=N.createFramebuffer(),xn=N.createFramebuffer();this.copyTextureToTexture=function(C,J,ht=null,gt=null,et=0,Ht=null){Ht===null&&(et!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ht=et,et=0):Ht=0);let Zt,Qt,Jt,se,re,ee,fe,Re,qe;const ze=C.isCompressedTexture?C.mipmaps[Ht]:C.image;if(ht!==null)Zt=ht.max.x-ht.min.x,Qt=ht.max.y-ht.min.y,Jt=ht.isBox3?ht.max.z-ht.min.z:1,se=ht.min.x,re=ht.min.y,ee=ht.isBox3?ht.min.z:0;else{const Nn=Math.pow(2,-et);Zt=Math.floor(ze.width*Nn),Qt=Math.floor(ze.height*Nn),C.isDataArrayTexture?Jt=ze.depth:C.isData3DTexture?Jt=Math.floor(ze.depth*Nn):Jt=1,se=0,re=0,ee=0}gt!==null?(fe=gt.x,Re=gt.y,qe=gt.z):(fe=0,Re=0,qe=0);const Ie=wt.convert(J.format),ne=wt.convert(J.type);let He;J.isData3DTexture?($.setTexture3D(J,0),He=N.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($.setTexture2DArray(J,0),He=N.TEXTURE_2D_ARRAY):($.setTexture2D(J,0),He=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);const Se=N.getParameter(N.UNPACK_ROW_LENGTH),En=N.getParameter(N.UNPACK_IMAGE_HEIGHT),xs=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),ro=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ze.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ze.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,se),N.pixelStorei(N.UNPACK_SKIP_ROWS,re),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);const Ve=C.isDataArrayTexture||C.isData3DTexture,Un=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const Nn=L.get(C),fn=L.get(J),Mn=L.get(Nn.__renderTarget),Qr=L.get(fn.__renderTarget);k.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),k.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let ji=0;ji<Jt;ji++)Ve&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,L.get(C).__webglTexture,et,ee+ji),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,L.get(J).__webglTexture,Ht,qe+ji)),N.blitFramebuffer(se,re,Zt,Qt,fe,Re,Zt,Qt,N.DEPTH_BUFFER_BIT,N.NEAREST);k.bindFramebuffer(N.READ_FRAMEBUFFER,null),k.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||L.has(C)){const Nn=L.get(C),fn=L.get(J);k.bindFramebuffer(N.READ_FRAMEBUFFER,cn),k.bindFramebuffer(N.DRAW_FRAMEBUFFER,xn);for(let Mn=0;Mn<Jt;Mn++)Ve?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nn.__webglTexture,et,ee+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nn.__webglTexture,et),Un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,Ht,qe+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,Ht),et!==0?N.blitFramebuffer(se,re,Zt,Qt,fe,Re,Zt,Qt,N.COLOR_BUFFER_BIT,N.NEAREST):Un?N.copyTexSubImage3D(He,Ht,fe,Re,qe+Mn,se,re,Zt,Qt):N.copyTexSubImage2D(He,Ht,fe,Re,se,re,Zt,Qt);k.bindFramebuffer(N.READ_FRAMEBUFFER,null),k.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Un?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(He,Ht,fe,Re,qe,Zt,Qt,Jt,Ie,ne,ze.data):J.isCompressedArrayTexture?N.compressedTexSubImage3D(He,Ht,fe,Re,qe,Zt,Qt,Jt,Ie,ze.data):N.texSubImage3D(He,Ht,fe,Re,qe,Zt,Qt,Jt,Ie,ne,ze):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ht,fe,Re,Zt,Qt,Ie,ne,ze.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ht,fe,Re,ze.width,ze.height,Ie,ze.data):N.texSubImage2D(N.TEXTURE_2D,Ht,fe,Re,Zt,Qt,Ie,ne,ze);N.pixelStorei(N.UNPACK_ROW_LENGTH,Se),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,En),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xs),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ro),Ht===0&&J.generateMipmaps&&N.generateMipmap(He),k.unbindTexture()},this.initRenderTarget=function(C){L.get(C).__webglFramebuffer===void 0&&$.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$.setTextureCube(C,0):C.isData3DTexture?$.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$.setTexture2DArray(C,0):$.setTexture2D(C,0),k.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,k.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const qd={type:"change"},wl={type:"start"},ih={type:"end"},fr=new Uo,Zd=new Oi,O2=Math.cos(70*Bs.DEG2RAD),Je=new F,Sn=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fa=1e-6;class z2 extends Qf{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Vi,this._lastTargetPosition=new F,this._quat=new Vi().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sd,this._sphericalDelta=new Sd,this._scale=1,this._panOffset=new F,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new F,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k2.bind(this),this._onPointerDown=B2.bind(this),this._onPointerUp=H2.bind(this),this._onContextMenu=$2.bind(this),this._onMouseWheel=W2.bind(this),this._onKeyDown=X2.bind(this),this._onTouchStart=q2.bind(this),this._onTouchMove=Z2.bind(this),this._onMouseDown=V2.bind(this),this._onMouseMove=G2.bind(this),this._interceptControlDown=j2.bind(this),this._interceptControlUp=K2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qd),this.update(),this.state=Pe.NONE}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const c=Je.length();a=this._clampDistance(c*this._scale);const d=c-a;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),o=!!d}else if(this.object.isOrthographicCamera){const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=d!==this.object.zoom;const l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(c),this.object.updateMatrixWorld(),a=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fr.origin.copy(this.object.position),fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fr.direction))<O2?this.object.lookAt(this.target):(Zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),fr.intersectPlane(Zd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Fa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fa||this._lastTargetPosition.distanceToSquared(this.target)>Fa?(this.dispatchEvent(qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let o=Je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,a=i.width,c=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,c=(t.pageY+e.y)*.5;this._updateZoomParameters(a,c)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function B2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function k2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function H2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ih),this.state=Pe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function V2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Pe.DOLLY;break;case Hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}break;case Hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(wl)}function G2(n){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function W2(n){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(n.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ih))}function X2(n){this.enabled!==!1&&this._handleKeyDown(n)}function q2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case zs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Pe.TOUCH_ROTATE;break;case zs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Pe.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(wl)}function Z2(n){switch(this._trackPointer(n),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Pe.NONE}}function $2(n){this.enabled!==!1&&n.preventDefault()}function j2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const cs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const J2=new Ml(-1,1,1,-1,0,1);class Y2 extends Xe{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Q2=new Y2;class Fo{constructor(t){this._mesh=new _t(Q2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class bl extends qi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bn.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $d extends qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,c;this.inverse?(a=0,c=1):(a=1,c=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(c),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class t_ extends qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class e_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bl(cs),this.copyPass.material.blending=en,this.clock=new Jf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const c=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),d.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}$d!==void 0&&(a instanceof $d?i=!0:a instanceof t_&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class n_ extends qi{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new jt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const pr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new yt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ve},cameraProjectionMatrixInverse:{value:new ve},cameraWorldMatrix:{value:new ve},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},mr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Oa={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function i_(n=5){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=s_(t),i=e.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){const c=e[a],d=2*Math.PI*c/i,l=new F(Math.cos(d),Math.sin(d),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const o=new hl(s,t,t);return o.wrapS=un,o.wrapT=un,o.needsUpdate=!0,o}function s_(n){const t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0);let s=Math.floor(t/2),o=t-1;for(let a=1;a<=e;){if(s===-1&&o===t?(o=t-2,s=0):(o===t&&(o=0),s<0&&(s=t-1)),i[s*t+o]!==0){o-=2,s++;continue}else i[s*t+o]=a++;o++,s--}return i}const gr={defines:{SAMPLES:16,SAMPLE_VECTORS:sh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new yt},cameraProjectionMatrixInverse:{value:new ve},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function sh(n,t,e){const i=o_(n,t,e);let s="vec3[SAMPLES](";for(let o=0;o<n;o++){const a=i[o];s+=`vec3(${a.x}, ${a.y}, ${a.z})${o<n-1?",":")"}`}return s}function o_(n,t,e){const i=[];for(let s=0;s<n;s++){const o=2*Math.PI*t*s/n,a=Math.pow(s/(n-1),e);i.push(new F(Math.cos(o),Math.sin(o),a))}return i}class r_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,o;const a=.5*(Math.sqrt(3)-1),c=(t+e)*a,d=Math.floor(t+c),l=Math.floor(e+c),h=(3-Math.sqrt(3))/6,u=(d+l)*h,f=d-u,p=l-u,g=t-f,v=e-p;let _,m;g>v?(_=1,m=0):(_=0,m=1);const x=g-_+h,w=v-m+h,y=g-1+2*h,P=v-1+2*h,T=d&255,A=l&255,I=this.perm[T+this.perm[A]]%12,E=this.perm[T+_+this.perm[A+m]]%12,S=this.perm[T+1+this.perm[A+1]]%12;let D=.5-g*g-v*v;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[I],g,v));let O=.5-x*x-w*w;O<0?s=0:(O*=O,s=O*O*this._dot(this.grad3[E],x,w));let U=.5-y*y-P*P;return U<0?o=0:(U*=U,o=U*U*this._dot(this.grad3[S],y,P)),70*(i+s+o)}noise3d(t,e,i){let s,o,a,c;const l=(t+e+i)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),f=Math.floor(i+l),p=1/6,g=(h+u+f)*p,v=h-g,_=u-g,m=f-g,x=t-v,w=e-_,y=i-m;let P,T,A,I,E,S;x>=w?w>=y?(P=1,T=0,A=0,I=1,E=1,S=0):x>=y?(P=1,T=0,A=0,I=1,E=0,S=1):(P=0,T=0,A=1,I=1,E=0,S=1):w<y?(P=0,T=0,A=1,I=0,E=1,S=1):x<y?(P=0,T=1,A=0,I=0,E=1,S=1):(P=0,T=1,A=0,I=1,E=1,S=0);const D=x-P+p,O=w-T+p,U=y-A+p,z=x-I+2*p,H=w-E+2*p,V=y-S+2*p,j=x-1+3*p,Z=w-1+3*p,tt=y-1+3*p,Mt=h&255,lt=u&255,St=f&255,ft=this.perm[Mt+this.perm[lt+this.perm[St]]]%12,Ct=this.perm[Mt+P+this.perm[lt+T+this.perm[St+A]]]%12,Ft=this.perm[Mt+I+this.perm[lt+E+this.perm[St+S]]]%12,nt=this.perm[Mt+1+this.perm[lt+1+this.perm[St+1]]]%12;let it=.6-x*x-w*w-y*y;it<0?s=0:(it*=it,s=it*it*this._dot3(this.grad3[ft],x,w,y));let At=.6-D*D-O*O-U*U;At<0?o=0:(At*=At,o=At*At*this._dot3(this.grad3[Ct],D,O,U));let rt=.6-z*z-H*H-V*V;rt<0?a=0:(rt*=rt,a=rt*rt*this._dot3(this.grad3[Ft],z,H,V));let Q=.6-j*j-Z*Z-tt*tt;return Q<0?c=0:(Q*=Q,c=Q*Q*this._dot3(this.grad3[nt],j,Z,tt)),32*(s+o+a+c)}noise4d(t,e,i,s){const o=this.grad4,a=this.simplex,c=this.perm,d=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,u,f,p,g;const v=(t+e+i+s)*d,_=Math.floor(t+v),m=Math.floor(e+v),x=Math.floor(i+v),w=Math.floor(s+v),y=(_+m+x+w)*l,P=_-y,T=m-y,A=x-y,I=w-y,E=t-P,S=e-T,D=i-A,O=s-I,U=E>S?32:0,z=E>D?16:0,H=S>D?8:0,V=E>O?4:0,j=S>O?2:0,Z=D>O?1:0,tt=U+z+H+V+j+Z,Mt=a[tt][0]>=3?1:0,lt=a[tt][1]>=3?1:0,St=a[tt][2]>=3?1:0,ft=a[tt][3]>=3?1:0,Ct=a[tt][0]>=2?1:0,Ft=a[tt][1]>=2?1:0,nt=a[tt][2]>=2?1:0,it=a[tt][3]>=2?1:0,At=a[tt][0]>=1?1:0,rt=a[tt][1]>=1?1:0,Q=a[tt][2]>=1?1:0,Dt=a[tt][3]>=1?1:0,Wt=E-Mt+l,N=S-lt+l,mt=D-St+l,st=O-ft+l,ot=E-Ct+2*l,k=S-Ft+2*l,Y=D-nt+2*l,L=O-it+2*l,$=E-At+3*l,pt=S-rt+3*l,Rt=D-Q+3*l,R=O-Dt+3*l,b=E-1+4*l,X=S-1+4*l,K=D-1+4*l,vt=O-1+4*l,ct=_&255,kt=m&255,Lt=x&255,Gt=w&255,G=c[ct+c[kt+c[Lt+c[Gt]]]]%32,W=c[ct+Mt+c[kt+lt+c[Lt+St+c[Gt+ft]]]]%32,at=c[ct+Ct+c[kt+Ft+c[Lt+nt+c[Gt+it]]]]%32,Pt=c[ct+At+c[kt+rt+c[Lt+Q+c[Gt+Dt]]]]%32,wt=c[ct+1+c[kt+1+c[Lt+1+c[Gt+1]]]]%32;let Et=.6-E*E-S*S-D*D-O*O;Et<0?h=0:(Et*=Et,h=Et*Et*this._dot4(o[G],E,S,D,O));let Vt=.6-Wt*Wt-N*N-mt*mt-st*st;Vt<0?u=0:(Vt*=Vt,u=Vt*Vt*this._dot4(o[W],Wt,N,mt,st));let q=.6-ot*ot-k*k-Y*Y-L*L;q<0?f=0:(q*=q,f=q*q*this._dot4(o[at],ot,k,Y,L));let Tt=.6-$*$-pt*pt-Rt*Rt-R*R;Tt<0?p=0:(Tt*=Tt,p=Tt*Tt*this._dot4(o[Pt],$,pt,Rt,R));let Nt=.6-b*b-X*X-K*K-vt*vt;return Nt<0?g=0:(Nt*=Nt,g=Nt*Nt*this._dot4(o[wt],b,X,K,vt)),27*(h+u+f+p+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,o){return t[0]*e+t[1]*i+t[2]*s+t[3]*o}}class ti extends qi{constructor(t,e,i=512,s=512,o,a,c){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=i_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new gn(this.width,this.height,{type:Dn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new $e({defines:Object.assign({},pr.defines),uniforms:Bn.clone(pr.uniforms),vertexShader:pr.vertexShader,fragmentShader:pr.fragmentShader,blending:en,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new kf,this.normalMaterial.blending=en,this.pdMaterial=new $e({defines:Object.assign({},gr.defines),uniforms:Bn.clone(gr.uniforms),vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new $e({defines:Object.assign({},mr.defines),uniforms:Bn.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,blending:en}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new $e({uniforms:Bn.clone(cs.uniforms),vertexShader:cs.vertexShader,fragmentShader:cs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:tc,blendDst:_o,blendEquation:Zn,blendSrcAlpha:Qa,blendDstAlpha:_o,blendEquationAlpha:Zn}),this.blendMaterial=new $e({uniforms:Bn.clone(Oa.uniforms),vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:l0,blendSrc:tc,blendDst:_o,blendEquation:Zn,blendSrcAlpha:Qa,blendDstAlpha:_o,blendEquationAlpha:Zn}),this._fsQuad=new Fo(null),this._originalClearColor=new jt,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),c!==void 0&&this.updatePdMaterial(c)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new fl,this.depthTexture.format=js,this.depthTexture.type=$s,this.normalRenderTarget=new gn(this.width,this.height,{minFilter:on,magFilter:on,type:Dn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=sh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ti.OUTPUT.Off:break;case ti.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ti.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ti.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ti.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case ti.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ti.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=en,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,o){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),c=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=c,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,i,s,o){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),c=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,o=e.clearAlpha||o,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=c,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new r_,i=t*t*4,s=new Uint8Array(i);for(let a=0;a<t;a++)for(let c=0;c<t;c++){const d=a,l=c;s[(a*t+c)*4]=(e.noise(d,l)*.5+.5)*255,s[(a*t+c)*4+1]=(e.noise(d+t,l)*.5+.5)*255,s[(a*t+c)*4+2]=(e.noise(d,l+t)*.5+.5)*255,s[(a*t+c)*4+3]=(e.noise(d+t,l+t)*.5+.5)*255}const o=new hl(s,t,t,Hn,Jn);return o.wrapS=un,o.wrapT=un,o.needsUpdate=!0,o}}ti.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const a_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class to extends qi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(o,a,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new gn(o,a,{type:Dn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new gn(o,a,{type:Dn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),a=Math.round(a/2)}const c=a_;this.highPassUniforms=Bn.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(d[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bn.clone(cs.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:cs.vertexShader,fragmentShader:cs.fragmentShader,blending:Ka,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new eo,this._fsQuad=new Fo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new yt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let c=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this._fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[d].uniforms.direction.value=to.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[d]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=to.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[d]),t.clear(),this._fsQuad.render(t),c=this.renderTargetsVertical[d];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}to.BlurDirectionX=new yt(1,0);to.BlurDirectionY=new yt(0,1);const _r={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class c_ extends qi{constructor(t,e,i){super(),this.scene=t,this.camera=e;const s=i.focus!==void 0?i.focus:1,o=i.aperture!==void 0?i.aperture:.025,a=i.maxblur!==void 0?i.maxblur:1;this._renderTargetDepth=new gn(1,1,{minFilter:on,magFilter:on,type:Dn}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new $0,this._materialDepth.depthPacking=E0,this._materialDepth.blending=en;const c=Bn.clone(_r.uniforms);c.tDepth.value=this._renderTargetDepth.texture,c.focus.value=s,c.aspect.value=e.aspect,c.aperture.value=o,c.maxblur.value=a,c.nearClip.value=e.near,c.farClip.value=e.far,this.materialBokeh=new $e({defines:Object.assign({},_r.defines),uniforms:c,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader}),this.uniforms=c,this._fsQuad=new Fo(this.materialBokeh),this._oldClearColor=new jt}render(t,e,i){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);const s=t.getClearAlpha(),o=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(s),t.autoClear=o}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}}const vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class l_ extends qi{constructor(){super(),this.uniforms=Bn.clone(vr.uniforms),this.material=new Bf({name:vr.name,uniforms:this.uniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader}),this._fsQuad=new Fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_e.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===h0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===u0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===g0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===p0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const d_=new K0;let El=4;function h_(n){El=Math.min(16,n.capabilities.getMaxAnisotropy())}function za(n,t,e,i=!1){const s=d_.load(`/textures/${n}_${t}.jpg`);return s.wrapS=s.wrapT=un,s.repeat.set(...e),s.anisotropy=El,i&&(s.colorSpace=Be),s}function qn(n,t={}){const{repeat:e=[1,1],color:i=16777215,roughness:s=1,metalness:o=0,normalScale:a=.35,useColorMap:c=!0,envMapIntensity:d=1}=t;return new Ot({color:i,map:c?za(n,"color",e,!0):null,normalMap:za(n,"normal",e),normalScale:new yt(a,a),roughnessMap:za(n,"roughness",e),roughness:s,metalness:o,envMapIntensity:d})}const u_=512;let Ba=null;const ka=new Map;function oh(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jd(n,t,e,i){const s=oh(t),o=[];for(let d=0;d<e;d+=1){const l=i*2**d,h=3+d*2;for(let u=0;u<h;u+=1)o.push({fx:Math.round((s()*2-1)*l),fy:Math.round((s()*2-1)*l),phase:s()*Math.PI*2,amp:1/2**d})}const a=new Float32Array(n*n);let c=0;for(const d of o)c+=d.amp;for(let d=0;d<n;d+=1)for(let l=0;l<n;l+=1){let h=0;for(const u of o)h+=u.amp*Math.sin(2*Math.PI*(u.fx*l+u.fy*d)/n+u.phase);a[d*n+l]=h/c*.5+.5}return a}function f_(){const n=u_,t=oh(90210),e=jd(n,1337,3,2),i=jd(n,4242,4,4),s=new Float32Array(n*n);for(let _=0;_<s.length;_+=1)s[_]=t();const o=document.createElement("canvas"),a=document.createElement("canvas"),c=document.createElement("canvas");o.width=a.width=c.width=n,o.height=a.height=c.height=n;const d=o.getContext("2d"),l=a.getContext("2d"),h=c.getContext("2d"),u=d.createImageData(n,n),f=l.createImageData(n,n),p=h.createImageData(n,n),g=new Float32Array(n*n);for(let _=0;_<g.length;_+=1)g[_]=i[_]*.6+s[_]*.4;for(let _=0;_<n;_+=1)for(let m=0;m<n;m+=1){const x=_*n+m,w=x*4,y=Math.max(0,e[x]-.55)*.5+Math.max(0,.42-e[x])*.35,P=Math.round(255*(1-y*.16-(s[x]-.5)*.05));u.data[w]=P,u.data[w+1]=P,u.data[w+2]=P,u.data[w+3]=255;const T=.82+(i[x]-.5)*.22+(s[x]-.5)*.1,A=Math.round(255*Math.min(1,Math.max(0,T)));p.data[w]=A,p.data[w+1]=A,p.data[w+2]=A,p.data[w+3]=255;const I=g[_*n+(m-1+n)%n],E=g[_*n+(m+1)%n],S=g[(_-1+n)%n*n+m],D=g[(_+1)%n*n+m],O=1.6;let U=(I-E)*O,z=(S-D)*O,H=1;const V=1/Math.hypot(U,z,H);U*=V,z*=V,H*=V,f.data[w]=Math.round((U*.5+.5)*255),f.data[w+1]=Math.round((z*.5+.5)*255),f.data[w+2]=Math.round((H*.5+.5)*255),f.data[w+3]=255}d.putImageData(u,0,0),l.putImageData(f,0,0),h.putImageData(p,0,0);const v=(_,m)=>{const x=new Ai(_);return x.wrapS=x.wrapT=un,x.anisotropy=El,m&&(x.colorSpace=Be),x};return{grunge:v(o,!0),normal:v(a,!1),rough:v(c,!1)}}function Ha(n,t){Ba||(Ba=f_());const e=`${n}:${t[0]}x${t[1]}`;if(ka.has(e))return ka.get(e);const i=Ba[n].clone();return i.repeat.set(t[0],t[1]),i.needsUpdate=!0,ka.set(e,i),i}function Ze(n,t={}){const{grunge:e=0,normalScale:i=0,rough:s=!1,repeat:o=[2,2]}=t;return e>0&&!n.map&&(n.map=Ha("grunge",o)),i>0&&!n.normalMap&&(n.normalMap=Ha("normal",o),n.normalScale=new yt(i,i)),s&&!n.roughnessMap&&(n.roughnessMap=Ha("rough",o)),n.needsUpdate=!0,n}const go=new F;function On(n,t,e,i,s,o){const a=2*Math.PI*s/4,c=Math.max(o-2*s,0),d=Math.PI/4;go.copy(t),go[i]=0,go.normalize();const l=.5*a/(a+c),h=1-go.angleTo(n)/d;return Math.sign(go[e])===1?h*l:c/(a+c)+l+l*(1-h)}class Tl extends _n{constructor(t=1,e=1,i=1,s=2,o=.1){const a=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},a===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const d=new F,l=new F,h=new F(t,e,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,v=new F,_=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(d.fromArray(u,m),l.copy(d),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[m+0]=h.x*Math.sign(d.x)+l.x*o,u[m+1]=h.y*Math.sign(d.y)+l.y*o,u[m+2]=h.z*Math.sign(d.z)+l.z*o,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),p[x+0]=On(v,l,"z","y",o,i),p[x+1]=1-On(v,l,"y","z",o,e);break;case 1:v.set(-1,0,0),p[x+0]=1-On(v,l,"z","y",o,i),p[x+1]=1-On(v,l,"y","z",o,e);break;case 2:v.set(0,1,0),p[x+0]=1-On(v,l,"x","z",o,t),p[x+1]=On(v,l,"z","x",o,i);break;case 3:v.set(0,-1,0),p[x+0]=1-On(v,l,"x","z",o,t),p[x+1]=1-On(v,l,"z","x",o,i);break;case 4:v.set(0,0,1),p[x+0]=1-On(v,l,"x","y",o,t),p[x+1]=1-On(v,l,"y","x",o,e);break;case 5:v.set(0,0,-1),p[x+0]=On(v,l,"x","y",o,t),p[x+1]=1-On(v,l,"y","x",o,e);break}}static fromJSON(t){return new Tl(t.width,t.height,t.depth,t.segments,t.radius)}}const p_=10,m_=p_/1e3,r=n=>n*m_,g_=r(1804),rh=r(1444),pe=r(375),ue=r(705),Fr=r(985),__=r(-72),v_=r(1852),Or=r(40),ye=r(402),Mi=r(1444),Kd=ye-Or,x_=Mi+Or,Pn=r(922),Te=r(735),Mo=Te,M_=r(10),zn=n=>n<=Pn?Mo+(Fr-Mo)*(n-ye)/(Pn-ye):Mo+(Fr-Mo)*(Mi-n)/(Mi-Pn),ah=r(24),ae={1:r(12),2:r(162),3:r(372),4:r(522),5:r(712),7:r(1312),8:r(1792)},me={A:r(12),C:r(402),E:r(592),F:r(922),G:r(1312),H:r(1432)},M=n=>rh-n;function B(n,t,e,i,s=0,o=0,a=0){const c=new _t(new _n(n,t,e),i);return c.position.set(s,o,a),c.castShadow=!0,c.receiveShadow=!0,c}function bt(n,t,e,i=0,s=0,o=0,a=24){const c=new _t(new Ae(n,n,t,a),e);return c.position.set(i,s,o),c.castShadow=!0,c.receiveShadow=!0,c}function ut(n,t,e,i,s,o=0,a=0,c=0,d=3){const l=new _t(new Tl(n,t,e,d,i),s);return l.position.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,l}function Le(n,t,e,i,s,o=12){const a=new F(...n),c=new F(...t),d=c.clone().sub(a),l=new _t(new Ae(i,e,d.length(),o,1),s);return l.position.copy(a.clone().add(c).multiplyScalar(.5)),l.quaternion.setFromUnitVectors(new F(0,1,0),d.normalize()),l.castShadow=!0,l.receiveShadow=!0,l}function be(n,t,e,i,s=e){const o=new F(...n),a=new F(...t),c=a.clone().sub(o),d=B(e,c.length(),s,i);return d.position.copy(o.add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),d}function S_(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=["#9a826b","#a08a72","#927a64","#a58d73","#988069","#9f866c","#947c65","#a18970"];let i=733;const s=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let a=0;a<8;a+=1){const c=a*64;t.fillStyle=e[a],t.fillRect(c,0,64,512);for(let d=0;d<65;d+=1){const l=c+s()*64,h=(s()-.5)*12;t.beginPath(),t.moveTo(l,-10),t.bezierCurveTo(l+h,150,l-h,340,l+h*.3,522),t.strokeStyle=s()>.45?"#5c4938":"#c6b094",t.globalAlpha=.035+s()*.075,t.lineWidth=.4+s()*1.1,t.stroke()}t.globalAlpha=.42,t.fillStyle="#4b3b2e",t.fillRect(c,0,1,512);for(let d=0;d<3;d+=1){const l=(d*197+a*71)%512;t.fillRect(c,l,64,1)}}t.globalAlpha=1;const o=new Ai(n);return o.colorSpace=Be,o.wrapS=o.wrapT=un,o.repeat.set(4,4),o.anisotropy=8,o}const ch=[];let Jd=0;const Va=new Wi,Yd=new Map;function y_(n){const t=Yd.get(n)||0;return Yd.set(n,t+1),t===0?n:`${n}（${t+1}）`}function Al(n,t){if(!n||!t)return n;Jd+=1;const e=Object.assign({},t,{name:y_(t.name)});n.updateWorldMatrix(!0,!0),Va.setFromObject(n);const i=Va.getSize(new F),s=Va.getCenter(new F);return n.userData.tag=Object.assign({id:`F${String(Jd).padStart(2,"0")}`},e,{size:{w:i.x,h:i.y,d:i.z},center:{x:s.x,y:s.y,z:s.z},cloneMaterials:()=>{n.traverse(o=>{o.isMesh&&!o.userData._matCloned&&!o.userData.tagbox&&(o.material=o.material.clone(),o.userData._matCloned=!0)})}}),ch.push(n),n}function oe(n,t){return Al(n,t)}function Ei(n,t){return Al(n,t)}function ge(n,t,e){const i=new Ut;return i.name=e.name,n.add(i),t(i),Al(i,e)}const w_=new eo({transparent:!0,opacity:0,depthWrite:!1});function xr(n,t,e,i,s,o,a){const c=new _t(new _n(s,o,a),w_);return c.position.set(t,e,i),c.renderOrder=-1,c.userData.tagbox=!0,c.castShadow=!1,c.receiveShadow=!1,n.add(c),n}function b_(){return ch}function E_(n){const t=qn("fine_grained_wood",{repeat:[4,4],color:16777215,normalScale:.22,roughness:.68,useColorMap:!1,envMapIntensity:.85});t.map=S_(),t.bumpMap=t.map,t.bumpScale=.004;const e=document.createElement("canvas");e.width=512,e.height=512;const i=e.getContext("2d");i.fillStyle="#f2f0ec",i.fillRect(0,0,512,512);let s=137;const o=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let m=0;m<38;m+=1){const x=o()*512,w=o()*512,y=(o()-.5)*280,P=(o()-.5)*280,T=.015+o()*.04;i.strokeStyle=o()>.6?"#b8b0a4":o()>.5?"#8c8478":"#cfc8bc",i.globalAlpha=T,i.lineWidth=.8+o()*5,i.beginPath(),i.moveTo(x,w),i.bezierCurveTo(x+y*.3,w+P*.3,x+y*.7,w-P*.2,x+y,w+P),i.stroke()}i.globalAlpha=1;for(let m=0;m<60;m+=1)i.fillStyle="#e8e5e0",i.globalAlpha=.04+o()*.06,i.beginPath(),i.ellipse(o()*512,o()*512,4+o()*18,3+o()*12,o()*3.14,0,6.28),i.fill();i.globalAlpha=1;const a=new Ai(e);a.colorSpace=Be,a.wrapS=a.wrapT=un,a.repeat.set(2,2),a.anisotropy=8;const c=new Ne({map:a,color:16118767,roughness:.18,metalness:.02,clearcoat:.55,clearcoatRoughness:.2,envMapIntensity:1.2,bumpMap:a,bumpScale:.001}),d=qn("concrete_floor_03",{repeat:[4,4],color:14475999,normalScale:.4,roughness:.82}),l=new Ne({color:13222322,roughness:.94,sheen:.55,sheenRoughness:.6,sheenColor:new jt(16775144)});Ze(l,{normalScale:.35,rough:!0,repeat:[3,3]});const h=new Ne({color:7306619,roughness:.92,sheen:.6,sheenRoughness:.55,sheenColor:new jt(14674148)});Ze(h,{normalScale:.35,rough:!0,repeat:[3,3]});const u=new Ne({color:15657439,roughness:.97,sheen:.45,sheenRoughness:.7,sheenColor:new jt(16777215)});Ze(u,{normalScale:.3,rough:!0,repeat:[3,3]});const f=new Ne({color:8416084,roughness:.58,clearcoat:.4,clearcoatRoughness:.5});Ze(f,{normalScale:.25,rough:!0,repeat:[2,2]});const p=new Ot({color:11450296,roughness:.22,metalness:.9});Ze(p,{rough:!0,repeat:[2,2]});const g=new Ot({color:2106920,roughness:.32,metalness:.35});Ze(g,{normalScale:.15,rough:!0,repeat:[2,2]});const v=new Ne({color:15987437,roughness:.5,clearcoat:.6,clearcoatRoughness:.28});Ze(v,{normalScale:.12,rough:!0,repeat:[2,2]});const _=new Ot({color:3235408,roughness:.85});return Ze(_,{grunge:1,normalScale:.3,rough:!0,repeat:[2,2]}),{...n,floor:t,marble:c,tile:d,fabric:l,fabricDark:h,linen:u,leather:f,metal:p,black:g,white:v,green:_,light:new Ot({color:16774104,emissive:16767386,emissiveIntensity:.42})}}function zr(n,t,e,i,s,o,a,c=null){const d=new _n(i-e,r(14),o-s),l=new _t(d,c?[c,c,t,c,c,c]:t);if(l.position.set((e+i)/2,a-r(7),M((s+o)/2)),l.castShadow=!0,l.receiveShadow=!0,n.add(l),c){const h=a-r(14),u=Math.min(-r(45),h-r(14));n.add(B(i-e,h-u,o-s,c,(e+i)/2,(h+u)/2,M((s+o)/2)))}}function Cl(n,t,e,i={}){const{stairOpening:s=!1,bathroomDrop:o=!1,serviceRoom:a=!1,foundation:c=!1,northAnteroom:d=!1,southBalcony:l=!1}=i,h=(u,f,p,g,v,_=e)=>zr(n,u,f,p,g,v,_,c?t.plinth:null);h(t.floor,ae[2],ae[4],me.A,me.C),h(t.floor,ae[3],ae[4],me.C,me.E),h(o?t.tile:t.floor,ae[1],ae[3],me.C,me.E,o?e-r(40):e),h(t.floor,ae[1],ae[3],me.E,me.F),h(t.floor,ae[3],ae[4],me.E,me.F),h(t.floor,ae[2],ae[4],me.F,me.G),h(t.floor,ae[4],r(800),me.A,r(442)),h(t.floor,ae[4],ae[7],r(442),r(922)),l&&h(t.tile,ae[7],r(1804),r(172),r(292),e-r(10)),h(t.floor,ae[7],ae[8],r(292),r(922)),h(t.floor,ae[4],ae[5],r(922),d?r(1100):me.G),d&&h(t.tile,ae[4],ae[5],r(1100),me.G,e-r(40)),h(o?t.tile:t.floor,ae[4],ae[5],me.G,me.H,o?e-r(40):e),s?h(t.floor,ae[5],r(982),r(1312),me.H):h(t.floor,ae[5],r(982),r(922),me.H),h(a?t.tile:t.floor,ae[7],ae[8],r(922),me.H,a?e-r(5):e)}function Ga(n,t,e,i,s=0,o=2.5,a=3){const c=new Ut;c.add(ut(o,.24,.9,.035,n.fabricDark,0,.28,0,4)),c.add(ut(o,.65,.2,.05,n.fabricDark,0,.66,-.38,4)),c.add(ut(.18,.52,.9,.055,n.fabricDark,-o/2+.09,.49,0,4)),c.add(ut(.18,.52,.9,.055,n.fabricDark,o/2-.09,.49,0,4));for(const l of[-o/2+.09,o/2-.09])c.add(ut(.2,.04,.92,.018,n.leather,l,.77,0,3));c.add(ut(o,.05,.23,.02,n.leather,0,1,-.38,3));const d=(o-.42)/a;for(let l=0;l<a;l+=1){const h=-o/2+.21+d*(l+.5);c.add(ut(d-.025,.14,.65,.05,n.fabric,h,.47,.06,4));const u=ut(d-.04,.42,.15,.06,n.fabric,h,.75,-.28,4);u.rotation.x=-.12,c.add(u)}for(const l of[-1,1]){const h=ut(.3,.3,.11,.04,n.leather,l*(o/2-.36),.7,-.14,4);h.rotation.z=l*.18,c.add(h)}for(const l of[-o/2+.16,o/2-.16])for(const h of[-.3,.3])c.add(Le([l,.01,h],[l,.16,h],.02,.025,n.dark,14));return c.position.set(t,i,M(e)),c.rotation.y=s,c}function T_(n,t,e,i,s=0){const o=new Ut;o.add(ut(.416,.08,.416,.01,n.wood,0,.384,0,3)),o.add(ut(.368,.04,.368,.013,n.fabric,0,.442,0,4));for(const a of[-.168,.168])o.add(ut(.02,.048,.352,.006,n.wood,a,.32,0,2));for(const a of[-.168,.168])o.add(ut(.04,.496,.04,.012,n.wood,a,.632,-.184,3));o.add(ut(.336,.048,.048,.014,n.wood,0,.848,-.184,3)),o.add(ut(.336,.272,.04,.013,n.fabric,0,.672,-.148,4)),o.add(ut(.416,.464,.056,.011,n.wood,0,.624,-.188,3));for(const a of[-.168,.168]){for(const c of[-.16,.16])o.add(Le([a,.004,c],[a,.344,c],.015,.021,n.wood,14));o.add(Le([a,.104,-.16],[a,.104,.16],.01,.01,n.wood,12))}return o.position.set(t,i,M(e)),o.rotation.y=s,o}function Br(n,t={}){const{textureBase:e="#6b4b38",wood:i=14274501,darkWood:s=11049355,raisedWood:o=14669259,doorWood:a=12891816,roughness:c=.46,clearcoat:d=.12}=t,l=document.createElement("canvas");l.width=512,l.height=512;const h=l.getContext("2d");h.fillStyle=e,h.fillRect(0,0,512,512);let u=417;const f=()=>(u=u*16807%2147483647,(u-1)/2147483646);for(let v=0;v<520;v+=1){const _=f()*512,m=(f()-.5)*26;h.beginPath(),h.moveTo(_,-16),h.bezierCurveTo(_+m,130,_-m*.6,340,_+m*.25,528),h.strokeStyle=f()>.5?"#2a1c13":"#a9886c",h.globalAlpha=.012+f()*.035,h.lineWidth=.35+f()*1.4,h.stroke()}for(let v=0;v<22;v+=1){const _=f()*512,m=(f()-.5)*60;h.beginPath(),h.moveTo(_,-20),h.bezierCurveTo(_+m,140,_-m*.5,360,_+m*.2,532),h.strokeStyle=v%3===0?"#a9886c":"#33231a",h.globalAlpha=.014+f()*.026,h.lineWidth=1.5+f()*4,h.stroke()}for(let v=0;v<120;v+=1){const _=f()*512,m=f()*512;h.beginPath(),h.moveTo(_,m),h.lineTo(_+(f()-.5)*2,m+3+f()*12),h.strokeStyle="#1d130d",h.globalAlpha=.025+f()*.045,h.lineWidth=.45+f()*.7,h.stroke()}h.globalAlpha=1;const p=new Ai(l);p.colorSpace=Be,p.wrapS=p.wrapT=un,p.repeat.set(1.5,1),p.anisotropy=n.wood.map.anisotropy;const g=(v,_,m=!1)=>{const x=new Ne({color:v,map:p,normalMap:n.wood.normalMap,normalScale:new yt(.14,.14),roughnessMap:n.wood.roughnessMap,roughness:_,metalness:0,envMapIntensity:.9,clearcoat:d,clearcoatRoughness:.52,bumpMap:p,bumpScale:.005});return m&&(x.map=p.clone(),x.map.center.set(.5,.5),x.map.rotation=Math.PI/2,x.map.repeat.set(1,1.5),x.bumpMap=x.map),x};return{wood:g(i,c),darkWood:g(s,c+.06),raisedWood:g(o,c-.04,!0),doorWood:g(a,c+.02,!0)}}function Qd(n,t,e,i,s=0){const o=new Ut,a=n.wood,c=n.darkWood||n.dark,d=n.raisedWood||a,l=.336,h=(x,w,y=a,P=56,T=16)=>{const A=new Si(x.map(I=>new F(...I)));return new _t(new si(A,P,w,T,!1),y)},u=(x=1)=>{const w=.224*x,y=-.203*x,P=.112*x,T=.224*x,A=.098*x,I=new ri;return I.moveTo(-w,y),I.lineTo(w,y),I.lineTo(w,P),I.quadraticCurveTo(w,T,A,T),I.lineTo(-A,T),I.quadraticCurveTo(-w,T,-w,P),I.closePath(),I},f=new _t(new oi(u(),{depth:.049,bevelEnabled:!0,bevelSize:.0035,bevelThickness:.0035,bevelSegments:3,curveSegments:28}),a);f.rotation.x=-Math.PI/2,f.position.y=l-.0245,f.castShadow=!0,f.receiveShadow=!0,o.add(f);const p=new _t(new oi(u(.92),{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3,curveSegments:28}),d);p.rotation.x=-Math.PI/2,p.position.y=l+.028,o.add(p),o.add(ut(.392,.049,.018,.006,c,0,l-.05,-.175)),o.add(ut(.413,.049,.018,.006,c,0,l-.05,.186));for(const x of[-.2,.2])o.add(ut(.018,.049,.35,.006,c,x,l-.05,0));for(const x of[-1,1]){for(const w of[-1,1])o.add(Le([x*.21,.02,w*.182],[x*.2,l-.021,w*.165],.024,.02,a,20));o.add(Le([x*.2,.105,-.168],[x*.2,.105,.168],.008,.008,c,14))}o.add(Le([-.2,.119,.168],[.2,.119,.168],.011,.011,a,16)),o.add(Le([-.2,.091,-.168],[.2,.091,-.168],.009,.009,c,14)),o.add(h([[-.175,l-.042,.2],[-.105,l-.091,.2],[0,l-.105,.2],[.105,l-.091,.2],[.175,l-.042,.2]],.01,d,48));const g=[[.231,.56,.175],[.259,.588,.056],[.245,.63,-.119],[.175,.679,-.217],[0,.714,-.252],[-.175,.679,-.217],[-.245,.63,-.119],[-.259,.588,.056],[-.231,.56,.175]];o.add(h(g,.024,a,96));for(const x of[-1,1]){const w=new _t(new Ue(.024,24,16),a);w.position.set(x*.231,.56,.175),o.add(w),o.add(h([[x*.189,l+.014,.154],[x*.21,.441,.168],[x*.231,.56,.175]],.018)),o.add(h([[x*.189,l+.014,-.14],[x*.21,.504,-.161],[x*.224,.658,-.175]],.019)),o.add(h([[x*.203,l+.021,.014],[x*.224,.469,.01],[x*.252,.602,-.014]],.013,c))}const v=new ri;v.moveTo(-.07,0),v.bezierCurveTo(-.091,.084,-.06,.189,-.084,.301),v.quadraticCurveTo(0,.336,.084,.301),v.bezierCurveTo(.06,.189,.091,.084,.07,0),v.closePath();const _=new _t(new oi(v,{depth:.018,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:3,curveSegments:32}),d);_.position.set(0,l+.01,-.172),_.rotation.x=-.11,o.add(_);const m=new _t(new ke(.039,.006,12,40),c);return m.scale.y=1.35,m.position.set(0,.553,-.144),o.add(m),o.position.set(t,i,M(e)),o.rotation.y=s,o}function A_(n,t,e){const o=new Ut;t.add(o),o.add(bt(.78,.08,n.wood,11.6,e+.765,M(5.9),96));const a=new _t(new ke(.761,.018,14,96),n.wood);a.rotation.x=Math.PI/2,a.position.set(11.6,e+.765,M(5.9)),o.add(a),o.add(bt(.712,.07,n.dark,11.6,e+.69,M(5.9),96));const c=new _t(new ke(.714,.008,8,96),n.wood);c.rotation.x=Math.PI/2,c.position.set(11.6,e+.655,M(5.9)),o.add(c);const d=new _t(new Kn([[.2,.04],[.245,.075],[.235,.1],[.17,.14],[.145,.19],[.152,.27],[.12,.32],[.115,.42],[.132,.49],[.165,.55],[.195,.63],[.205,.69],[.195,.73]].map(([u,f])=>new yt(u,f)),64),n.dark);d.position.set(11.6,e,M(5.9)),d.castShadow=!0,d.receiveShadow=!0,o.add(d),o.add(bt(.5,.05,n.dark,11.6,e+.028,M(5.9),64)),o.add(bt(.52,.035,n.wood,11.6,e+.075,M(5.9),8)),o.add(bt(.42,.018,n.glass,11.6,e+.845,M(5.9),72));const l=new _t(new ke(.42,.006,8,72),n.brass);l.rotation.x=Math.PI/2,l.position.set(11.6,e+.854,M(5.9)),o.add(l),o.add(bt(.055,.13,n.white,11.6,e+.925,M(5.9),32)),o.add(bt(.035,.03,n.white,11.6,e+1.005,M(5.9),32));for(const[u,f,p]of[[.03,.01,.2],[-.04,-.03,-.25],[.01,-.05,.1]]){const g=new _t(new Ae(.004,.006,.22,8),n.dark);g.position.set(11.6+u,e+1.12,M(5.9+f)),g.rotation.z=p,o.add(g);const v=new _t(new Ue(.018,12,10),n.white);v.position.set(11.6+u+Math.sin(p)*.11,e+1.24,M(5.9+f)),o.add(v)}oe(o,{name:"堂屋 · 八仙圆桌",room:"堂屋",floor:"一层",material:"细木圆桌 / 玻璃转盘",desc:"堂屋中心八仙圆桌，独脚柱石座，转盘上供白瓷瓶。"});const h=["北","东北","东","东南","南","西南","西","西北"];for(let u=0;u<8;u+=1){const f=u*Math.PI/4,p=Math.sin(f),g=Math.cos(f);t.add(oe(T_(n,11.6+p*1.1,5.9+g*1.1,e,-f),{name:`堂屋 · 圆桌餐椅 ${h[u]}（${u+1}号）`,room:"堂屋",floor:"一层",material:"细木椅 / 软包座面",desc:"八仙圆桌围合的第 "+(u+1)+" 把餐椅，面心而放。"}))}for(let u=0;u<8;u+=1){const f=u*Math.PI/4,p=Math.sin(f),g=Math.cos(f),v=new Ut;v.add(bt(.13,.01,n.white,0,.833,0,40)),v.add(bt(.105,.005,n.white,0,.84,0,40)),v.position.set(11.6+p*.52,e,M(5.9+g*.52)),t.add(oe(v,{name:`堂屋 · 圆桌茶盏 ${h[u]}（${u+1}号）`,room:"堂屋",floor:"一层",material:"白瓷 / 叠盏",desc:"八仙圆桌转盘上的第 "+(u+1)+" 只茶盏。"}))}}function C_(n,t,e,i,s){const o=new Ut,a=new Ot({color:2435370,roughness:.38,metalness:.72,envMapIntensity:.85}),c=new Ot({color:4209205,roughness:.3,metalness:.78,envMapIntensity:1}),d=new Ot({color:1119253,roughness:.28,metalness:.82}),l=new Ne({color:10137522,roughness:.1,metalness:.08,transparent:!0,opacity:.2,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.12,side:sn}),h=[new Ot({color:16757575,emissive:16742942,emissiveIntensity:2.6,roughness:1}),new Ot({color:16767370,emissive:16757575,emissiveIntensity:3.2,roughness:1}),new Ot({color:16742958,emissive:16734738,emissiveIntensity:2.2,roughness:1})],u=new Ot({color:16751164,emissive:16731918,emissiveIntensity:1.8,roughness:1}),f=new Ot({color:2365973,roughness:.92,emissive:16734738,emissiveIntensity:.3}),p=.62,g=1.36,v=.13,_=.69,m=_-v,x=-p/2-.014;o.add(ut(.7,.13,1.48,.014,a,0,.065,0,3)),o.add(ut(.68,.018,1.46,.005,d,0,.131,0,2)),o.add(B(p,.035,g,a,0,v+.0175,0)),o.add(B(p,.035,g,a,0,_-.0175,0)),o.add(B(.024,m-.04,g,a,p/2-.012,(v+_)/2,0));for(const H of[-p/2+.018,p/2-.018])for(const V of[-g/2+.018,g/2-.018])o.add(ut(.036,m-.04,.036,.004,a,H,(v+_)/2,V,2));const w=.425;for(const H of[-.44,.44])o.add(ut(.035,.43,.035,.005,d,x,w,H,2));for(const H of[.2275,.6225])o.add(ut(.035,.035,.92,.005,d,x,H,0,2));const y=B(.006,.36,.85,l,x+.006,w,0);y.castShadow=!1,y.receiveShadow=!1,o.add(y),o.add(ut(.035,.065,.92,.004,a,x,.1775,0,2));const P=bt(.009,.3,d,x-.042,.18,0,12);P.rotation.x=Math.PI/2,o.add(P);for(const H of[-.11,.11]){const V=bt(.007,.035,d,x-.025,.18,H,10);V.rotation.z=Math.PI/2,o.add(V)}o.add(bt(.012,.15,d,x-.06,.43,-.41,16));for(const H of[.37,.49]){const V=bt(.008,.045,d,x-.038,H,-.41,12);V.rotation.z=Math.PI/2,o.add(V)}for(const H of[.28,.57])o.add(bt(.014,.07,d,x-.012,H,.41,16));for(const H of[-1,1]){const V=H*(g/2+.004),j=B(.4,.245,.006,l,-.01,w,V);j.castShadow=!1,j.receiveShadow=!1,o.add(j);for(const Z of[w-.14,w+.14])o.add(ut(.47,.035,.025,.004,d,-.01,Z,V,2));for(const Z of[-.215,.195])o.add(ut(.035,.315,.025,.004,d,Z,w,V,2));o.add(B(p-.05,.075,.024,a,0,.1925,V)),o.add(B(p-.05,.065,.024,a,0,.6225,V))}o.add(B(.012,.39,1.25,f,p/2-.03,.415,0)),o.add(B(.5,.018,1.25,f,-.015,.178,0));for(const[H,V,j,Z]of[[-.1,.225,-.04,1.05],[.08,.225,.05,.95],[-.02,.28,0,.78]]){const tt=bt(.045,Z,n.wood,H,V,j,16);tt.rotation.x=Math.PI/2,o.add(tt)}const T=[];for(const[H,V,j]of[[-.12,-.5,.035],[-.08,.42,.04],[.02,-.3,.038],[.09,.33,.033],[.11,-.06,.036],[.04,.12,.034]]){const Z=new _t(new Ue(j,12,8),u);Z.scale.y=.5,Z.position.set(H,.198,V),o.add(Z),T.push(Z)}const A=[];for(const[H,V,j,Z,tt]of[[-.12,-.5,.8,.24,2],[-.08,-.28,1,.34,0],[0,-.06,1.05,.4,1],[.08,.16,.95,.36,0],[.12,.42,.85,.3,1],[-.04,.5,.8,.26,2],[.02,.28,.9,.32,0]]){const Mt=new _t(new Ws(.075,Z,14),h[tt]);Mt.position.set(H,.22+Z/2,V),Mt.scale.z=j,Mt.userData.baseY=.22,Mt.userData.fullHeight=Z,o.add(Mt),A.push(Mt)}const I=new qr(16747325,1.5,3.4,2);I.userData.alwaysOn=!0,I.position.set(-.08,.43,0),o.add(I),o.userData.update=H=>{A.forEach((j,Z)=>{const tt=H*(6.5+Z*1.45)+Z*1.9;j.scale.x=.88+Math.sin(tt)*.14,j.scale.y=.82+Math.sin(tt*1.35+1.1)*.2,j.position.y=j.userData.baseY+j.userData.fullHeight*j.scale.y/2,j.rotation.z=Math.sin(tt*.75)*.07});const V=.82+Math.sin(H*9.3)*.09+Math.sin(H*23.7+2)*.05;I.intensity=1.5*V,f.emissiveIntensity=.24+V*.12,T.forEach((j,Z)=>{u.emissiveIntensity=1.6+Math.sin(H*5.1+Z)*.3})},o.add(ut(.867,.04,1.6,.012,c,0,.71,0,3));const E=bt(.012,1.42,d,-.405,.665,0,16);E.rotation.x=Math.PI/2,o.add(E);for(const H of[-.6,.6]){const V=bt(.01,.09,d,-.365,.665,H,12);V.rotation.z=Math.PI/2,o.add(V)}const S=(H,V)=>{o.add(bt(V,.006,d,-.12,.733,H,40));for(const j of[V*.42,V*.7,V*.92]){const Z=new _t(new ke(j,.003,6,40),c);Z.rotation.x=Math.PI/2,Z.position.set(-.12,.738,H),o.add(Z)}};S(-.42,.14),S(.1,.115);const D=.22,O=.52,U=pe-r(14),z=U-.73;o.add(bt(.057,z,a,D,.73+z/2,O,32)),o.add(bt(.085,.025,d,D,.7425,O,32)),o.add(bt(.082,.02,d,D,U-.01,O,32)),o.rotation.y=Math.PI/2,o.position.set(e,s,M(i)),t.add(o)}function R_(n,t,e,i,s){const o=Br(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:d}=o,l={...n,...Br(n,{textureBase:"#573c2c",wood:14735052,darkWood:11049870,raisedWood:15327447,doorWood:13287348,roughness:.38,clearcoat:.28})};t.add(ut(.85,.085,2.35,.012,a,e,s+.78,M(i),4)),t.add(ut(.8,.028,2.26,.008,c,e,s+.735,M(i))),t.add(ut(.77,.018,2.25,.006,d,e,s+.831,M(i)));for(const lt of[-.405,.405])t.add(ut(.018,.022,2.28,.006,c,e+lt,s+.812,M(i))),t.add(ut(.035,.12,2.04,.012,c,e+lt*.82,s+.66,M(i))),t.add(ut(.018,.018,1.94,.006,d,e+lt*.84,s+.625,M(i)));for(const lt of[-1,1])t.add(ut(.68,.12,.035,.012,c,e,s+.66,M(i+lt)));for(const lt of[-.32,.32]){for(const St of[-1,1])t.add(Le([e+lt*1.08,s+.03,M(i+St*1.03)],[e+lt*.96,s+.735,M(i+St*.97)],.036,.028,a,20)),t.add(Le([e+lt,s+.53,M(i+St*.96)],[e+lt,s+.69,M(i+St*.79)],.017,.017,d,12));t.add(Le([e+lt*1.08,s+.17,M(i-1.02)],[e+lt*1.08,s+.17,M(i+1.02)],.018,.018,a,16))}for(const lt of[-1,1])t.add(Le([e-.346,s+.17,M(i+lt*1.02)],[e+.346,s+.17,M(i+lt*1.02)],.018,.018,a,16));for(const lt of[-.63,0,.63])t.add(Qd(l,e+.76,i+lt,s,-Math.PI/2));t.add(Qd(l,e-.67,i,s,Math.PI/2));const h=new Ne({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),u=new Ne({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),f=new Ot({color:12558440,roughness:.56}),p=new Ot({color:2302754,roughness:.46}),g=new Ot({color:4862756,roughness:.5}),v=new Ne({color:8068906,roughness:.22,clearcoat:1,clearcoatRoughness:.2}),_=(lt,St,ft=48)=>new _t(new Kn(lt.map(([Ct,Ft])=>new yt(Ct,Ft)),ft),St),m=new Ut;m.position.set(e,s+.84,M(i)),t.add(m),m.add(ut(.34,.018,.5,.006,p,0,.009,0,3));for(const[lt,St,ft,Ct]of[[.02,.5,.16,0],[.02,.5,-.16,0],[.3,.02,0,-.24],[.3,.02,0,.24]])m.add(ut(lt,.022,St,.006,p,ft,.024,Ct));for(let lt=0;lt<12;lt+=1)m.add(ut(.019,.007,.44,.003,f,.132-lt*.024,.028,0,2));const x=new Ut;x.position.set(.03,.032,-.12),m.add(x),x.add(_([[0,0],[.044,0],[.049,.004],[.057,.018],[.062,.042],[.057,.066],[.043,.086],[.034,.094]],h));const w=new _t(new Ue(.035,36,14,0,Math.PI*2,0,Math.PI/2),h);w.scale.y=.5,w.position.y=.094,x.add(w);const y=new _t(new ke(.0345,.0012,6,36),u);y.rotation.x=Math.PI/2,y.position.y=.096,x.add(y),x.add(bt(.004,.007,u,0,.106,0,14));const P=new _t(new Ue(.0075,18,12),v);P.position.y=.115,x.add(P),x.add(new _t(new si(new Si([new F(0,.03,-.05),new F(0,.04,-.072),new F(0,.058,-.09)]),24,.0085,10,!1),h)),x.add(new _t(new si(new Si([new F(0,.062,.058),new F(0,.135,.05),new F(0,.168,0),new F(0,.135,-.05),new F(0,.062,-.058)]),48,.0024,8,!1),u));const T=new Ut;T.position.set(-.095,.032,-.055),m.add(T),T.add(_([[0,0],[.026,0],[.03,.004],[.036,.02],[.038,.04],[.033,.052],[.031,.056]],h));const A=new _t(new ke(.0315,.0011,6,32),u);A.rotation.x=Math.PI/2,A.position.y=.057,T.add(A),T.add(new _t(new si(new Si([new F(0,.048,-.034),new F(0,.046,-.054),new F(0,.028,-.058),new F(0,.018,-.038)]),24,.005,8,!1),g));const I=[[0,0],[.013,0],[.017,.002],[.022,.007],[.026,.018],[.0275,.028],[.025,.029],[.0235,.019],[.02,.009],[0,.007]];for(const[lt,St]of[[.08,-.08],[.08,.03],[.08,.14],[-.03,-.08],[-.03,.03],[-.03,.14]]){const ft=_(I,h,40);ft.position.set(lt,.032,St),m.add(ft);const Ct=new _t(new ke(.0268,.0011,6,32),u);Ct.rotation.x=Math.PI/2,Ct.position.set(lt,.0605,St),m.add(Ct)}const E=new Ut;E.position.set(e,s+.84,M(i+.82)),t.add(E);const S=new Ne({color:4542036,roughness:.42,clearcoat:.35,clearcoatRoughness:.4});E.add(ut(.24,.07,.34,.012,S,0,.043,0,3)),E.add(ut(.262,.016,.362,.006,S,0,.084,0,3));for(const[lt,St]of[[-.09,-.13],[-.09,.13],[.09,-.13],[.09,.13]])E.add(ut(.052,.016,.052,.006,S,lt,.008,St,2));const D=new Ot({color:5269050,roughness:.96});E.add(ut(.22,.016,.318,.005,D,0,.081,0,3));for(const[lt,St,ft]of[[-.05,-.09,.04],[.05,.08,.034],[-.07,.02,.03]]){const Ct=new _t(new Ue(ft,14,10),D);Ct.scale.y=.35,Ct.position.set(lt,.088,St),E.add(Ct)}const O=new Ot({color:4864558,roughness:.92}),U=(lt,St,ft=28)=>new _t(new si(new Si(lt.map(Ct=>new F(...Ct))),ft,St,12,!1),O),z=[[0,.095,.015],[-.008,.15,0],[0,.198,.032],[-.008,.252,.004],[0,.303,-.018],[-.004,.358,.01]];E.add(U(z.slice(0,3),.032,40)),E.add(U(z.slice(2,5),.021,36)),E.add(U(z.slice(4),.013,28)),E.add(U([[-.004,.165,0],[-.02,.196,-.075],[-.022,.234,-.118]],.012,28)),E.add(U([[0,.205,.031],[0,.232,.09],[0,.26,.124]],.011,28)),E.add(U([[-.008,.252,.004],[.03,.288,-.052],[.046,.306,-.066]],.0085,24)),E.add(U([[-.008,.252,.004],[-.05,.278,.05],[-.06,.294,.062]],.0085,24)),E.add(U([[0,.303,-.018],[0,.34,.022]],.0072,16));let H=233;const V=()=>(H=H*16807%2147483647,(H-1)/2147483646),j=[new Ot({color:15987436,roughness:.92,flatShading:!0}),new Ot({color:15198945,roughness:.92,flatShading:!0})],Z=new Ot({color:8361571,roughness:.9,flatShading:!0}),tt=(lt,St,ft,Ct,Ft,nt)=>{for(let it=0;it<nt;it+=1){const At=V()*Math.PI*2,rt=Math.sqrt(V()),Q=.021+V()*.017,Dt=new _t(new bi(Q,1),j[it%2]);Dt.position.set(lt+Math.cos(At)*Ct*rt,St+(V()-.5)*.026,ft+Math.sin(At)*Ft*rt),Dt.scale.set(1,.7,1),Dt.castShadow=!0,E.add(Dt)}};tt(-.022,.246,-.12,.056,.078,10),tt(0,.272,.122,.058,.072,10),tt(0,.362,0,.07,.086,13),tt(.048,.312,-.062,.05,.062,8),tt(-.062,.3,.058,.05,.06,8),tt(-.05,.246,-.018,.046,.052,7);for(const[lt,St,ft]of[[-.032,.246,-.168],[-.014,.276,.17],[-.078,.338,.03],[.028,.332,-.104],[.036,.238,.07],[-.088,.288,-.02]]){const Ct=new _t(new bi(.026,1),Z);Ct.position.set(lt,St,ft),Ct.scale.y=.62,Ct.castShadow=!0,E.add(Ct)}const Mt=new Ot({color:9145220,roughness:.9,flatShading:!0});for(const[lt,St,ft]of[[-.06,.12,.024],[-.045,-.115,.02]]){const Ct=new _t(new ml(ft,0),Mt);Ct.position.set(lt,.091,St),Ct.rotation.set(lt*7,St*9,lt*3),E.add(Ct)}}function P_(n,t,e,i,s){const o=Br(n,{textureBase:"#8a6c51",wood:15392722,darkWood:12759456,raisedWood:15853531,doorWood:14207159,roughness:.55,clearcoat:.06}),{wood:a,darkWood:c,raisedWood:d}=o,l=new Ut;l.position.set(e,s,M(i)),t.add(l);const h=.32,u=2,f=.405,p=2;l.add(B(h-.03,.06,u-.03,c,0,.03,0)),l.add(ut(h,.32,u,.008,a,0,.22,0,3)),l.add(ut(h+.03,.025,u+.03,.006,c,0,f-.0125,0,2));for(const O of[-.75,-.25,.25,.75])l.add(ut(.012,.28,.46,.004,d,h/2+.005,.22,O,2)),l.add(bt(.011,.03,n.brass,h/2+.02,.22,O+.17,12));for(const O of[-.986,u/2-.014])l.add(ut(h,p-f,.028,.006,a,0,(f+p)/2,O,3));l.add(B(.016,p-f,u-.056,d,-h/2+.008,(f+p)/2,0)),l.add(ut(h+.05,.045,u+.05,.008,c,0,p+.0225,0,3));const g=[.72,1.06,1.4,1.72];for(const O of g)l.add(ut(h-.02,.022,u-.05,.004,a,0,O,0,2));for(const O of[-.5,0,.5])l.add(ut(h-.03,p-f-.02,.026,.005,a,0,(f+p)/2,O,2));for(const[O,U,z]of[[-.25,f,.72],[.25,1.06,1.4],[-.75,1.4,1.72],[.75,.72,1.06]])l.add(ut(h-.03,z-U,.024,.005,a,0,(U+z)/2,O,2));const v=new Ne({color:12175025,roughness:.17,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9}),_=new Ne({color:9413516,roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:.9}),m=new Ot({color:4864558,roughness:.62}),x=new Ot({color:15196112,roughness:.92}),w=new Ne({color:13215850,metalness:.92,roughness:.22,envMapIntensity:1.4}),y=new Ot({color:15920352,roughness:.95}),P=(O,U,z,H=.042,V=.13)=>{const j=new Ut;j.position.set(.01,U,O),l.add(j),j.add(bt(H,V,z,0,V/2,0,20)),j.add(bt(H*.98,.012,z,0,V-.004,0,20)),j.add(bt(H*1.04,.014,w,0,V+.011,0,20)),j.add(bt(.008,.012,w,0,V+.024,0,10)),j.add(B(.002,.05,.036,y,H+.001,V*.52,0))},T=(O,U,z=v)=>{const H=new _t(new Ae(.027,.019,.038,20),z);H.position.set(.01,U+.019,O),l.add(H);const V=new _t(new ke(.0268,.0011,6,24),w);V.rotation.x=Math.PI/2,V.position.set(.01,U+.038,O),l.add(V)},A=(O,U,z=.062)=>{const H=new Ut;H.position.set(.01,U,O),l.add(H);const V=new _t(new Ue(z,24,16),v);V.scale.y=.76,V.position.y=z*.76,V.castShadow=!0,H.add(V),H.add(bt(z*.52,.011,v,0,z*1.52-.004,0,20)),H.add(bt(.007,.014,w,0,z*1.52+.006,0,12));const j=bt(.008,.07,v,z*.92,z*.9,0,10);j.rotation.z=-Math.PI/3.2,H.add(j);const Z=new _t(new ke(z*.72,.0035,8,24,Math.PI),w);Z.position.y=z*1.5,H.add(Z)},I=(O,U)=>{const z=new Ut;z.position.set(.01,U,O),l.add(z);const H=new _t(new Ae(.052,.032,.05,20),v);H.position.y=.025,z.add(H);const V=new _t(new Ue(.05,20,10,0,Math.PI*2,0,Math.PI/2),_);V.scale.y=.42,V.position.y=.05,z.add(V),z.add(bt(.009,.018,_,0,.085,0,12))},E=(O,U,z=1)=>{for(let H=0;H<z;H+=1){const V=bt(.055,.024,x,.01,U+.012+H*.026,O,24);l.add(V),l.add(B(.112,.003,.008,new Ot({color:9383727,roughness:.8}),.01,U+.024+H*.026,O))}},S=(O,U)=>{l.add(ut(.2,.012,.16,.004,c,.01,U+.006,O,2)),A(O,U+.012,.05),T(O-.062,U+.012),T(O+.062,U+.012)},D=(O,U,z=.1,H=.12)=>{l.add(ut(.13,H,z,.004,d,.005,U+H/2,O,2)),l.add(B(.002,.05,z*.6,y,.071,U+H*.55,O)),l.add(bt(.009,.02,w,.02,U+H+.008,O,12))};P(-.85,f,m),P(-.72,f,v),P(-.6,f,m),E(-.15,f,3),S(.25,f),T(.62,f),T(.72,f),T(.82,f),P(-.72,.7325,v),P(-.58,.7325,m),E(-.2,.7325,2),A(.3,.7325),T(.68,.7325),T(.78,.7325),I(-.75,1.0725),P(.13,1.0725,m),P(.4,1.0725,v),T(.72,1.0725),D(-.9,1.4125),D(-.6,1.4125),A(.3,1.4125,.055),T(.75,1.4125),P(-.3,1.7325,v),P(-.16,1.7325,m),E(.3,1.7325,1),T(.72,1.7325),T(.82,1.7325)}function D_(n,t,e,i){const s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d");o.fillStyle="#9a8d7b",o.fillRect(0,0,512,512);let a=733;const c=()=>(a=a*16807%2147483647,(a-1)/2147483646);for(let h=0;h<9e3;h+=1)o.fillStyle=c()>.5?"rgba(255, 248, 234, 0.07)":"rgba(62, 54, 42, 0.07)",o.fillRect(c()*512,c()*512,1.3,1.3);for(let h=0;h<512;h+=3)o.fillStyle=h%6===0?"rgba(255, 250, 240, 0.05)":"rgba(58, 50, 40, 0.04)",o.fillRect(h,0,1,512);o.strokeStyle="#776b59",o.lineWidth=34,o.strokeRect(34,34,444,444),o.strokeStyle="#615645",o.lineWidth=3,o.strokeRect(60,60,392,392),o.strokeStyle="rgba(104, 93, 77, 0.7)",o.lineWidth=10,o.strokeRect(80,80,352,352);const d=new Ai(s);d.colorSpace=Be,d.anisotropy=8;const l=new _t(new _n(3.4,.012,3.4),new Ot({map:d,roughness:.97}));l.position.set(t,i+.006,M(e)),l.receiveShadow=!0,n.add(l)}function I_(n,t,e,i){const s=new Ut,o=new Ne({color:7960687,roughness:.55,clearcoat:.18,clearcoatRoughness:.5}),a=new _t(new Ae(.235,.195,.32,48),o);a.position.y=.16,a.castShadow=!0,a.receiveShadow=!0,s.add(a);const c=new _t(new Ae(.248,.242,.028,48),o);c.position.y=.334,s.add(c);const d=new _t(new Ae(.222,.214,.02,40),new Ot({color:3878436,roughness:.96}));d.position.y=.348,s.add(d);const l=new Ot({color:5599295,roughness:.95});for(const[v,_,m]of[[-.1,.05,.05],[.08,-.06,.045],[.02,.1,.038]]){const x=new _t(new Ue(m,14,10),l);x.scale.y=.3,x.position.set(v,.356,_),s.add(x)}const h=new Ot({color:5193518,roughness:.93}),u=(v,_,m=32)=>new _t(new si(new Si(v.map(x=>new F(...x))),m,_,12,!1),h),f=[[.02,.35,0],[.055,.52,.02],[.01,.7,-.01],[-.055,.88,.01],[-.02,1.06,0],[.045,1.2,.01],[.02,1.32,0]];s.add(u(f.slice(0,4),.048,40)),s.add(u(f.slice(2,6),.032,40)),s.add(u(f.slice(4),.02,32)),s.add(u([[.055,.52,.02],[.15,.58,.03],[.24,.64,.02]],.017,28)),s.add(u([[.01,.7,-.01],[-.13,.76,-.02],[-.22,.82,-.01]],.015,28)),s.add(u([[-.055,.88,.01],[.1,.92,.02],[.21,.96,.01]],.014,28)),s.add(u([[-.02,1.06,0],[-.14,1.1,.01],[-.2,1.14,0]],.012,26)),s.add(u([[.045,1.2,.01],[.14,1.24,0],[.18,1.28,0]],.011,24)),s.add(u([[.02,1.32,0],[-.04,1.38,.01]],.009,20));const p=[new Ot({color:3887924,roughness:.93,flatShading:!0}),new Ot({color:4809792,roughness:.93,flatShading:!0})],g=(v,_,m,x,w)=>{for(let y=0;y<6;y+=1){const P=new _t(new bi(1,1),p[w]),T=y*1.1+v*5;P.position.set(v+Math.cos(T)*x*.52,_+(y%3-1)*x*.17,m+Math.sin(T)*x*.44),P.scale.set(x*.7,x*.34,x*.6),P.castShadow=!0,s.add(P)}};return g(.25,.64,.02,.15,0),g(-.23,.8,-.01,.14,1),g(.08,.85,.06,.1,0),g(.22,.96,.01,.14,0),g(-.19,1.1,.01,.13,1),g(-.02,1.14,-.06,.1,0),g(.19,1.24,0,.12,0),g(.02,1.38,.01,.12,1),g(-.08,1.3,.06,.1,0),g(.03,1.48,-.01,.09,1),s.position.set(t,i,M(e)),s}function L_(n,t,e,i,s){const l=new Ut,{wood:h,darkWood:u,raisedWood:f,doorWood:p}=Br(n,{textureBase:"#6a4633",wood:14471108,darkWood:11180684,raisedWood:15129295,doorWood:13482923,roughness:.44,clearcoat:.22}),g=new Ne({color:12952421,metalness:.88,roughness:.24,envMapIntensity:1.5,clearcoat:.18,clearcoatRoughness:.22}),v=new Ne({color:6705207,metalness:.82,roughness:.34,envMapIntensity:1.25}),_=new Ne({color:15261645,roughness:.18,clearcoat:.85,clearcoatRoughness:.12}),m=new Ot({color:9979181,roughness:.76}),x=new Ue(1,10,6),w=(rt,Q=.008,Dt=f)=>{const Wt=new Si(rt.map(N=>new F(...N)));return new _t(new si(Wt,20,Q,7,!1),Dt)},y=(rt,Q,Dt,Wt,N=f,mt=1)=>{const st=new _t(x,N);return st.scale.set(.032*mt,.014*mt,.007*mt),st.position.set(rt,Q,Dt),st.rotation.z=Wt,st},P=(rt,Q,Dt,Wt,N,mt,st)=>{const k=new ri;k.moveTo(-rt/2+.012,-Q/2),k.lineTo(rt/2-.012,-Q/2),k.quadraticCurveTo(rt/2,-Q/2,rt/2,-Q/2+.012),k.lineTo(rt/2,Q/2-.012),k.quadraticCurveTo(rt/2,Q/2,rt/2-.012,Q/2),k.lineTo(-rt/2+.012,Q/2),k.quadraticCurveTo(-rt/2,Q/2,-rt/2,Q/2-.012),k.lineTo(-rt/2,-Q/2+.012),k.quadraticCurveTo(-rt/2,-Q/2,-rt/2+.012,-Q/2);const Y=new oi(k,{depth:Dt,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.006,bevelThickness:.005,curveSegments:3}),L=new _t(Y,Wt);return L.position.set(N,mt,st),L};for(const rt of[-1,1]){const Q=rt*1.15;l.add(B(.7,.82,.58,h,Q,.5,0)),l.add(B(.76,.07,.63,u,Q,.1,0));for(const ot of[-.27,.27])for(const k of[-.23,.23])l.add(B(.075,.14,.075,u,Q+ot,.07,k));l.add(B(.56,.65,.025,u,Q,.5,.302)),l.add(P(.48,.57,.018,p,Q,.5,.315));for(const ot of[-.21,.21])l.add(B(.022,.52,.02,f,Q+ot,.5,.346));for(const ot of[.25,.75])l.add(B(.44,.022,.02,f,Q,ot,.346));const Dt=new ri;Dt.moveTo(-.035,.06),Dt.bezierCurveTo(-.032,.025,-.065,.005,-.058,-.035),Dt.quadraticCurveTo(0,-.075,.058,-.035),Dt.bezierCurveTo(.065,.005,.032,.025,.035,.06),Dt.closePath();const Wt=new _t(new oi(Dt,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),f);Wt.position.set(Q,.39,.342),l.add(Wt);for(const ot of[-1,0,1]){const k=Q+ot*.09,Y=ot===0?.7:.65;l.add(w([[Q,.43,.351],[Q+ot*.025,.53,.351],[Q+ot*.065,.59,.351],[k,Y,.351]],.006)),l.add(y(Q+ot*.045-.025,.55,.354,.65)),l.add(y(Q+ot*.065+.025,.59,.354,-.55));for(let L=0;L<5;L+=1){const $=L*Math.PI*2/5;l.add(y(k+Math.cos($)*.026,Y+Math.sin($)*.026,.354,$,f,.65))}}const N=Q-rt*.19;l.add(B(.045,.07,.012,g,N,.7,.36));const mt=new _t(new Ue(.017,16,10),g);mt.position.set(N,.71,.375),l.add(mt);const st=new _t(new ke(.025,.0045,8,24),g);st.position.set(N,.68,.382),l.add(st)}l.add(B(1.6,.75,.025,u,0,.5,-.27)),l.add(B(3.02,.25,.56,h,0,1,0));for(let rt=0;rt<5;rt+=1){const Q=(rt-2)*.59;l.add(B(.55,.19,.025,u,Q,1,.295)),l.add(P(.49,.135,.018,f,Q,1,.315)),l.add(B(.065,.045,.01,g,Q,1.015,.35));const Dt=new _t(new Ue(.016,16,10),g);Dt.position.set(Q,1.015,.366),l.add(Dt);const Wt=new _t(new ke(.024,.004,8,24),g);Wt.position.set(Q,.99,.373),l.add(Wt)}l.add(ut(3.18,.075,.68,.01,h,0,1.16,0,3)),l.add(B(3.12,.018,.025,f,0,1.135,.35)),l.add(B(3.06,.025,.58,u,0,1.085,0)),l.add(ut(3.04,.03,.022,.006,f,0,.862,.302));for(const rt of[-1.475,-.885,-.295,.295,.885,1.475]){const Q=new _t(new ke(.013,.0035,6,18),f);Q.position.set(rt,.862,.316),l.add(Q)}for(const rt of[-1,1]){l.add(ut(.018,.22,.016,.005,g,rt*1.5,1,.305,2));const Q=ut(.24,.065,.7,.012,h,rt*1.57,1.235,0,3);Q.rotation.z=rt*.32,l.add(Q),l.add(be([rt*1.42,.89,.3],[rt*1.19,1.09,.3],.045,u));const Dt=new _t(new ke(.026,.005,8,20),u);Dt.position.set(rt*1.42,1.11,.305),Dt.rotation.z=Math.PI/2,Dt.scale.y=1.2,l.add(Dt)}const T=new Ut;T.scale.x=2.15/3.18,T.scale.z=.42/.68,T.position.z=-.34*(1-.42/.68);for(const rt of l.children.splice(0))T.add(rt);l.add(T);const A=.85,E=.05+.43-A/2,S=new Ut;S.position.set(0,0,E),S.scale.set(A,1,A),l.add(S),S.add(B(1,.075,1,h,0,.79,0)),S.add(B(.95,.02,.95,f,0,.752,0)),S.add(B(.9,.05,.9,u,0,.716,0));for(const rt of[-.44,.44])for(const Q of[-.44,.44])S.add(B(.05,.7,.05,h,rt,.35,Q)),S.add(B(.06,.028,.06,u,rt,.014,Q));for(let rt=0;rt<4;rt+=1){const Q=new Ut;Q.rotation.y=rt*Math.PI/2;const Dt=1/2-.065;Q.add(B(.83,.11,.05,h,0,.665,Dt));for(const N of[.612,.718])Q.add(B(.78,.02,.02,f,0,N,Dt+.03));Q.add(B(.72,.022,.022,f,0,.52,Dt+.03));for(const N of[-.33,.33])Q.add(B(.022,.11,.022,f,N,.575,Dt+.03));const Wt=new _t(new ke(.03,.005,8,28),f);Wt.position.set(0,.664,Dt+.032),Q.add(Wt);for(const N of[-1,1])Q.add(w([[N*.025,.664,Dt+.03],[N*.1,.71,Dt+.03],[N*.2,.665,Dt+.03],[N*.18,.575,Dt+.03],[N*.12,.575,Dt+.03],[N*.11,.625,Dt+.03]],.005)),Q.add(w([[N*.2,.65,Dt+.03],[N*.26,.7,Dt+.03],[N*.32,.645,Dt+.03],[N*.27,.58,Dt+.03]],.005)),Q.add(y(N*.25,.615,Dt+.038,N*.5,f,.6));S.add(Q)}const D=[[.055,0],[.085,.015],[.108,.055],[.103,.09],[.082,.115]].map(([rt,Q])=>new yt(rt,Q)),O=new _t(new Kn(D,40),v);O.position.set(0,1.215,0),l.add(O);for(let rt=0;rt<3;rt+=1){const Q=rt*Math.PI*2/3,Dt=new _t(new Ue(.02,12,8),v);Dt.position.set(Math.cos(Q)*.07,1.218,Math.sin(Q)*.07),l.add(Dt)}for(const rt of[-1,1]){const Q=new _t(new ke(.034,.007,8,24),v);Q.rotation.y=Math.PI/2,Q.position.set(rt*.112,1.29,0),l.add(Q)}l.add(bt(.085,.018,v,0,1.334,0,32));const U=new _t(new Ue(.018,16,10),v);U.position.set(0,1.35,0),l.add(U);const z=new Ot({color:12143397,emissive:16734756,emissiveIntensity:.55,roughness:.9});for(const rt of[-.035,0,.035]){l.add(bt(.004,.22,u,rt,1.405,0,8));const Q=new _t(new Ue(.005,8,6),z);Q.position.set(rt,1.516,0),l.add(Q)}const H=[[.042,0],[.065,.018],[.076,.1],[.068,.18],[.04,.25],[.029,.3],[.03,.34],[.039,.35]].map(([rt,Q])=>new yt(rt,Q)),V=new _t(new Kn(H,40),_),j=-.7;V.position.set(j,1.2,0),l.add(V);for(const[rt,Q,Dt]of[[-.17,.29,.015],[.13,.34,-.02],[.03,.4,.025]])l.add(w([[j,1.51,0],[j+rt*.35,1.62,Dt*.4],[j+rt*.72,1.62+Q*.55,Dt*.8],[j+rt,1.51+Q,Dt]],.004,u));for(const[rt,Q,Dt,Wt]of[[-.8,1.68,.01,.5],[-.86,1.77,.015,-.4],[-.76,1.74,.02,.9],[-.63,1.7,-.015,-.6],[-.58,1.81,-.02,.45],[-.66,1.79,0,-.8],[-.68,1.86,.02,.2],[-.72,1.82,.025,-.5],[-.67,1.91,.025,.8]])l.add(y(rt,Q,Dt,Wt,m,.8));const Z=document.createElement("canvas");Z.width=512,Z.height=512;const tt=Z.getContext("2d"),Mt=tt.createRadialGradient(256,256,60,256,256,256);Mt.addColorStop(0,"#f1e9da"),Mt.addColorStop(1,"#e2d7c4"),tt.fillStyle=Mt,tt.beginPath(),tt.arc(256,256,254,0,Math.PI*2),tt.fill();let lt=913;const St=()=>(lt=lt*16807%2147483647,(lt-1)/2147483646);tt.lineCap="round";const ft=(rt,Q,Dt,Wt,N,mt)=>{const st=rt+Math.cos(Dt)*Wt,ot=Q+Math.sin(Dt)*Wt;if(tt.beginPath(),tt.moveTo(rt,Q),tt.quadraticCurveTo((rt+st)/2+(St()-.5)*Wt*.35,(Q+ot)/2+(St()-.5)*Wt*.35,st,ot),tt.strokeStyle="rgba(92, 72, 54, 0.62)",tt.lineWidth=N,tt.stroke(),mt===0){tt.globalAlpha=.5;for(let Y=0;Y<9;Y+=1)tt.beginPath(),tt.ellipse(st+(St()-.5)*34,ot+(St()-.5)*30,3+St()*4,1.6+St()*2,St()*Math.PI,0,Math.PI*2),tt.fillStyle=St()>.55?"#95583a":"#b07f5e",tt.fill();tt.globalAlpha=1;return}const k=2+(St()>.55?1:0);for(let Y=0;Y<k;Y+=1)ft(st,ot,Dt+(St()-.5)*1.15,Wt*.7,Math.max(1.4,N*.62),mt-1)};ft(244,486,-Math.PI/2+.04,128,13,4),ft(296,486,-Math.PI/2-.22,96,8,3);const Ct=new Ai(Z);Ct.colorSpace=Be;const Ft=new _t(new pl(.56,64),new Ot({map:Ct,roughness:.94}));Ft.position.set(0,2.12,-.352),l.add(Ft);const nt=new _t(new ke(.56,.015,10,64),p);nt.position.set(0,2.12,-.34),l.add(nt);const it=new qf(16775150,12,7,Math.PI/5,.82,2);it.position.set(-1.8,3.05,2.35),it.target.position.set(0,.82,.1),it.castShadow=!0,it.shadow.mapSize.set(1024,1024),it.shadow.camera.near=.2,it.shadow.camera.far=7,it.shadow.bias=-15e-5,it.shadow.normalBias=.012,l.add(it,it.target);const At=new qr(16249577,1.05,3.8,2);At.position.set(-.95,2.1,.95),l.add(At),l.position.set(e,s,M(i)),t.add(l)}function U_(n,t,e,i,s){const o=new Ut,a=r(120);o.add(ut(a,r(8),a,r(3),n.wood,0,s+r(74),0,3)),o.add(B(r(112),r(2),r(112),n.green,0,s+r(79),0));for(const[c,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])o.add(Le([c*r(50),s+r(2),d*r(50)],[c*r(50),s+r(70),d*r(50)],r(4),r(3),n.dark,14));for(const[c,d]of[[-1,0],[1,0],[0,-1],[0,1]]){const l=new Ut;l.add(ut(r(36),r(42),r(36),r(3),n.tile,0,s+r(21),0,3)),l.add(ut(r(32),r(4),r(32),r(1.4),n.fabric,0,s+r(44),0,3)),l.position.set(c*r(86),0,d*r(86)),o.add(l)}for(const[c,d,l,h]of[[0,-1,r(120),r(4)],[0,1,r(120),r(4)],[-1,0,r(4),r(112)],[1,0,r(4),r(112)]])o.add(B(l,r(3),h,n.wood,c*r(58),s+r(84),d*r(58)));for(const[c,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])o.add(B(r(28),r(4),r(9),n.white,c*r(32),s+r(82),d*r(40)));o.position.set(e,0,M(i)),o.rotation.y=Math.PI/4,t.add(o)}function N_(n,t,e,i,s){const o=(d,l)=>{const h=new ri;return h.moveTo(-d+l,-d),h.lineTo(d-l,-d),h.lineTo(d,-d+l),h.lineTo(d,d-l),h.lineTo(d-l,d),h.lineTo(-d+l,d),h.lineTo(-d,d-l),h.lineTo(-d,-d+l),h.closePath(),h},a=(d,l,h,u)=>{const f=new _t(new oi(d,{depth:l,bevelEnabled:!0,bevelSize:.007,bevelThickness:.006,bevelSegments:3,curveSegments:4}),h);f.rotation.x=-Math.PI/2,f.position.set(e,s+u,M(i)),f.castShadow=!0,f.receiveShadow=!0,t.add(f)};a(o(.62,.22),.07,n.wood,.43),a(o(.575,.205),.012,n.linen,.505);const c=s+.525;t.add(B(1.1,.004,.012,n.dark,e,c,M(i))),t.add(B(.012,.004,1.1,n.dark,e,c,M(i)));for(const d of[-1,1]){const l=B(1.42,.004,.01,n.dark,e,c,M(i));l.rotation.y=d*Math.PI/4,t.add(l)}for(const d of[-.44,.44])for(const l of[-.44,.44])t.add(Le([e+d,s+.01,M(i+l)],[e+d,s+.43,M(i+l)],.026,.022,n.dark,16));for(const d of[-.44,.44])t.add(Le([e-.44,s+.15,M(i+d)],[e+.44,s+.15,M(i+d)],.014,.014,n.wood,12));for(const d of[-.44,.44])t.add(Le([e+d,s+.15,M(i-.44)],[e+d,s+.15,M(i+.44)],.014,.014,n.wood,12));t.add(bt(.1,.05,n.white,e+.18,s+.56,M(i-.16),32)),t.add(bt(.055,.06,n.white,e-.2,s+.56,M(i+.14),24))}function t0(n,t,e,i,s){t.add(ut(.52,.48,.52,.014,n.wood,e,s+.24,M(i),3)),t.add(bt(.14,.03,n.dark,e,s+.5,M(i),32)),t.add(bt(.12,.24,n.linen,e,s+.63,M(i),32)),t.add(bt(.09,.012,n.brass,e,s+.748,M(i),32)),t.add(B(.42,.012,.012,n.dark,e,s+.32,M(i)+.272)),t.add(B(.1,.025,.02,n.brass,e,s+.33,M(i)+.282))}function F_(n,t,e,i,s=0){const o=new Ut,a=n.wood,c=n.dark;o.add(ut(.36,.05,.36,.012,a,0,.435,0,3)),o.add(ut(.31,.03,.31,.008,c,0,.397,0,2));for(const d of[-.155,.155])o.add(ut(.3,.055,.018,.006,a,0,.383,d,2));for(const d of[-.155,.155])o.add(ut(.018,.055,.3,.006,a,d,.383,0,2));for(const d of[-.145,.145])for(const l of[-.145,.145])o.add(Le([d,.006,l],[d,.42,l],.014,.021,a,14));for(const d of[-.145,.145])o.add(Le([d,.14,-.145],[d,.14,.145],.011,.011,c,10));o.add(Le([-.145,.14,-.145],[.145,.14,-.145],.011,.011,c,10));for(const d of[-.145,.145])o.add(ut(.04,.36,.04,.01,a,d,.62,-.145,2));o.add(ut(.33,.07,.045,.012,a,0,.785,-.145,3));for(const d of[.58,.68])o.add(ut(.26,.045,.032,.008,a,0,d,-.145,2));return o.position.set(t,i,M(e)),o.rotation.y=s,o}function zi(n,t,e,i){const s=new Ut;return s.add(ut(.48,.42,.44,.014,n.wood,0,.21,0,3)),s.add(ut(.44,.02,.4,.008,n.white,0,.43,0,2)),s.add(B(.4,.012,.012,n.dark,0,.28,.231)),s.add(B(.4,.012,.012,n.dark,0,.12,.231)),s.add(B(.12,.025,.02,n.brass,0,.33,.241)),s.add(B(.12,.025,.02,n.brass,0,.17,.241)),s.add(ut(.5,.035,.46,.012,n.dark,0,.022,0,2)),s.add(bt(.1,.02,n.dark,0,.46,0,32)),s.add(bt(.11,.01,n.brass,0,.475,0,32)),s.add(bt(.08,.22,n.linen,0,.58,0,32)),s.position.set(t,i,M(e)),s}function rs(n,t,e,i,s,o=2.1,a=0){const c=new Ut,d=.58;c.add(ut(o,2.3,d,.012,n.wood,0,1.15,0,3)),c.add(ut(o+.06,.06,d+.04,.016,n.wood,0,2.33,0,3)),c.add(ut(o+.02,.07,d+.02,.012,n.dark,0,.035,0,2)),c.add(B(o-.04,.012,.012,n.dark,0,1.5,d/2+.009));const l=Math.max(2,Math.round(o/.55));for(let h=1;h<l;h+=1)c.add(B(.02,2.12,.012,n.dark,-o/2+o/l*h,1.15,d/2+.008));for(let h=0;h<l;h+=1)c.add(ut(.022,.24,.014,.005,n.brass,-o/2+o/l*(h+.5),1.15,d/2+.02,2));c.position.set(e,s,M(i)),c.rotation.y=a,t.add(c)}function O_(n,t,e){const c=new Ut;t.add(c),c.add(B(3,.02,3.9,n.fabricDark,15.5,e+.01,M(5.05))),c.add(B(3-.2,.02,3.9-.2,n.fabric,15.5,e+.02,M(5.05))),c.add(B(3-.42,.02,3.9-.42,n.fabricDark,15.5,e+.03,M(5.05)));for(let m=-8;m<=8;m+=1)for(const x of[-1,1])c.add(B(.045,.006,.1,n.linen,15.5+m*.17,e+.008,M(5.05+x*(3.9/2+.045))));oe(c,{name:"客厅 · 回字纹织毯",room:"客厅",floor:"一层",material:"深色织毯 / 流苏边",desc:"客厅中央回字纹三层织毯，顶面差 10mm。"});const d=.42,l=.62,h=m=>d+l*m;t.add(oe(Ga(n,15.1,6.55,e,0,h(2),2),{name:"客厅 · 北沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"北墙两座沙发，朝南。"})),t.add(oe(Ga(n,15.1,3.55,e,Math.PI,h(2),2),{name:"客厅 · 南沙发（两座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"南墙两座沙发，朝北。"})),t.add(oe(Ga(n,13.75,5.05,e,Math.PI/2,h(3),3),{name:"客厅 · 西沙发（三座）",room:"客厅",floor:"一层",material:"亚麻布面 / 皮革抱枕",desc:"西墙三座沙发，朝东。"})),ge(t,m=>N_(n,m,15.2,5.05,e),{name:"客厅 · 八角茶几",room:"客厅",floor:"一层",material:"细木桌身 / 石材台面",desc:"客厅中央八角茶几，围合三面沙发。"}),ge(t,m=>t0(n,m,13.65,6.7,e),{name:"客厅 · 西北角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙北侧角几，配沙发扶手。"}),ge(t,m=>t0(n,m,13.65,3.4,e),{name:"客厅 · 西南角几",room:"客厅",floor:"一层",material:"细木角几 / 圆材腿",desc:"西墙南侧角几，配沙发扶手。"});const u=new Ut;t.add(u),u.add(ut(.38,.44,2.6,.012,n.wood,17.76,e+.22,M(5.25),3)),u.add(B(.06,.98,1.7,n.black,17.55,e+1.32,M(5.25))),u.add(B(.08,.06,.5,n.dark,17.6,e+.48,M(5.25))),u.add(ut(.42,.03,2.66,.008,n.white,17.76,e+.455,M(5.25),3));for(const m of[-.65,0,.65])u.add(B(.012,.36,.012,n.dark,17.555,e+.22,M(5.25+m)));for(const m of[-.32,.32])u.add(B(.012,.03,.1,n.brass,17.545,e+.28,M(5.25+m)));oe(u,{name:"客厅 · 电视柜与电视",room:"客厅",floor:"一层",material:"细木柜体 / 石材台面 / 黑晶电视",desc:"贴东墙的 2.6m 电视柜，石台面、三格门与铜拉手，中央 1.7m 大尺寸电视。"});const f=new Ut;f.add(ut(.04,2.6,2.9,.008,n.marble,17.775,e+1.3,M(5.25),3));for(const m of[-1.43,1.43])f.add(B(.07,2.62,.06,n.dark,17.765,e+1.3,M(5.25+m)));f.add(B(.07,.06,2.92,n.dark,17.765,e+2.6,M(5.25))),f.add(B(.07,.06,2.92,n.dark,17.765,e+.03,M(5.25)));for(const m of[-.9,.9])f.add(B(.045,2.48,.012,n.brass,17.755,e+1.3,M(5.25+m)));t.add(oe(f,{name:"客厅 · 电视背景墙",room:"客厅",floor:"一层",material:"石纹大板 / 深色木包边 / 黄铜嵌条",desc:"电视柜后东墙的石纹背景墙，2.9m 宽、2.6m 高，深色木包边与双侧黄铜嵌条。"}));const p=new Ut;p.add(ut(.5,.56,.46,.012,n.wood,0,.28,0,3)),p.add(ut(.54,.03,.5,.008,n.white,0,.575,0,3)),p.add(B(.04,.04,.02,n.brass,-.17,.32,.242)),p.position.set(16.85,e,M(3.55)),p.rotation.y=-Math.PI*3/4,t.add(oe(p,{name:"客厅 · 斜放矮柜",room:"客厅",floor:"一层",material:"细木单门 / 石材顶",desc:"电视柜南侧独立矮柜，斜倚 -135°，单格单门。"}));const g=new Ut,v=17.625,_=3.55;g.add(ut(.34,1.86,.42,.03,n.white,v,e+.93,M(_),4)),g.add(B(.28,.05,.36,n.dark,v,e+.025,M(_)));for(let m=0;m<9;m+=1)g.add(B(.012,.52,.012,n.dark,v-.172,e+.56,M(_-.16+m*.04)));g.add(B(.03,.15,.34,n.dark,v-.163,e+1.62,M(_)));for(let m=0;m<4;m+=1)g.add(B(.012,.012,.3,n.metal,v-.177,e+1.58+m*.03,M(_)));g.add(B(.008,.05,.12,n.black,v-.172,e+1.3,M(_))),g.add(B(.006,.018,.018,n.light,v-.176,e+1.3,M(_))),t.add(oe(g,{name:"客厅 · 立式空调",room:"客厅",floor:"一层",material:"白色柜机外壳 / 深色格栅",desc:"斜放矮柜东侧、贴东墙内表面的立式空调，0.42×0.34m，高 1.86m。"}))}function Ar(n,t,e,i,s=0){const o=new Ut;o.add(ut(1.9,.24,2.2,.03,n.wood,0,.12,0,4)),o.add(ut(1.82,.24,2.08,.05,n.linen,0,.35,.02,4)),o.add(ut(1.86,.12,1.42,.045,n.fabric,0,.5,.35,4)),o.add(ut(1.95,1.05,.12,.035,n.fabricDark,0,.56,-1.06,4));for(const a of[-.62,0,.62])o.add(ut(.56,.7,.045,.018,n.fabric,a,.72,-.985,4));o.add(ut(1.86,.02,.42,.01,n.fabricDark,0,.585,.86,3)),o.add(ut(1.86,.035,.12,.012,n.linen,0,.6,-.33,3));for(const a of[-.48,.48]){const c=ut(.72,.15,.42,.05,n.linen,a,.54,-.66,4);c.rotation.x=-.08,o.add(c),o.add(ut(.42,.1,.26,.03,n.leather,a,.655,-.3,3))}return o.position.set(t,i,M(e)),o.rotation.y=s,o}function z_(n,t,e){const i=e+.86,s=(ft,Ct,Ft,nt)=>{const it=(ft+Ct)/2,At=M((Ft+nt)/2);t.add(ut(Ct-ft-.02,.86,nt-Ft-.02,.012,n.wood,it,e+.43,At,3)),t.add(ut(Ct-ft,.04,nt-Ft,.008,n.white,it,i+.02,At,3))};s(r(1570),r(1720),r(1360),r(1420)),s(r(1720),r(1780),r(1054),r(1360)),s(r(1540),r(1720),r(1054),r(1129)),s(r(1720),r(1780),r(1360),r(1420));const o=new Ut,a=r(1330),c=r(1444),d=r(1364),l=r(1418),h=.42,u=(a+c)/2,f=(d+l)/2,p=new Ot({color:9267784,roughness:.92});o.add(B(c-a,.04,l-d,n.dark,u,e+.02,M(f)));for(const ft of[a+.035,c-.035])for(const Ct of[d+.035,l-.035])o.add(B(.06,h,.06,n.wood,ft,e+h/2,M(Ct)));for(const ft of[.1,.235,.37])o.add(B(c-a-.04,.075,.03,n.wood,u,e+ft,M(d+.03))),o.add(B(c-a-.04,.075,.03,n.wood,u,e+ft,M(l-.03))),o.add(B(.03,.075,l-d-.1,n.wood,a+.03,e+ft,M(f))),o.add(B(.03,.075,l-d-.1,n.wood,c-.03,e+ft,M(f)));for(const[ft,Ct,Ft]of[[.14,-.11,.94],[.14,.01,.86],[.14,.12,.9],[.25,-.06,.88],[.25,.07,.94],[.33,0,.9]]){const nt=bt(.055,Ft,p,u+(ft>.3?.02:0),e+ft,M(f+Ct),12);nt.rotation.z=Math.PI/2,o.add(nt)}t.add(oe(o,{name:"厨房 · 柴火矮池",room:"厨房",floor:"一层",material:"木框板条 / 劈柴",desc:"圆槽锅台（柴火灶）北段西侧的敞口矮池，高 0.42m，内堆劈柴。"})),s(r(1450),r(1570),r(1240),r(1420));const g=r(1513),v=r(1312);t.add(bt(.36,.03,n.metal,g,i+.03,M(v),56)),t.add(bt(.31,.02,n.dark,g,i+.045,M(v),56)),t.add(bt(.03,.006,n.metal,g,i+.056,M(v),20));const _=new _t(new ke(.14,.018,14,40,Math.PI),n.metal);_.position.set(g,e+1.06,M(r(1352))),_.rotation.y=Math.PI/2,t.add(_),t.add(bt(.02,.2,n.metal,g,e+.97,M(r(1352)),12));const m=new Ut,x=17.5,w=r(1197);m.add(B(.36,.008,.56,n.dark,x,i+.042,M(w)));for(const ft of[-.305,.305])m.add(B(.46,.014,.05,n.metal,x,i+.045,M(w+ft)));for(const ft of[-.205,.205])m.add(B(.05,.014,.66,n.metal,x+ft,i+.045,M(w)));m.add(bt(.026,.006,n.metal,x,i+.048,M(w),20)),m.add(bt(.018,.3,n.metal,17.745,i+.17,M(w),16));const y=bt(.016,.26,n.metal,17.625,i+.305,M(w),16);y.rotation.z=Math.PI/2,m.add(y),m.add(bt(.014,.1,n.metal,17.505,i+.27,M(w),12)),m.add(B(.06,.02,.02,n.metal,17.71,i+.33,M(w+.06))),m.add(bt(.13,.06,n.metal,17.48,i+.07,M(r(1112)),24));const P=new Ot({color:4880956,roughness:.85});for(const[ft,Ct]of[[-.04,.02],[.03,-.03],[.05,.04],[-.02,-.05]])m.add(ut(.07,.05,.06,.02,P,17.48+ft,i+.11,M(r(1112))+Ct,2));t.add(oe(m,{name:"厨房 · 洗菜水槽",room:"厨房",floor:"一层",material:"不锈钢方槽 / 金属龙头",desc:"东墙窗下柜台上嵌入式洗菜水槽，龙头靠窗，旁置沥水篮。"})),t.add(B(.64,.03,.4,n.black,r(1669),i+.035,M(r(1390))));for(const ft of[r(1654),r(1686)])t.add(bt(.1,.02,n.metal,ft,i+.06,M(r(1390)),24)),t.add(bt(.06,.02,n.dark,ft,i+.075,M(r(1390)),24));for(const ft of[r(1646),r(1662),r(1678),r(1694)])t.add(bt(.014,.025,n.brass,ft,i+.02,M(r(1368)),10));for(const ft of[r(1610),r(1726)])t.add(B(.012,.68,.012,n.dark,ft,e+.45,M(r(1361))));for(const ft of[r(1480),r(1512),r(1544)])t.add(B(.012,.68,.012,n.dark,ft,e+.45,M(r(1241))));const T=new Ut;t.add(T),T.add(B(.7,.12,.46,n.metal,r(1669),e+1.82,M(r(1390)))),T.add(B(.36,.5,.3,n.metal,r(1669),e+2.13,M(r(1390)))),oe(T,{name:"厨房 · 抽油烟机",room:"厨房",floor:"一层",material:"不锈钢",desc:"贴北墙双眼灶上方，烟罩与罩体一体。"});const A=r(1720),I=r(1780),E=new Ut;t.add(E);for(const ft of[r(1174),r(1216)])E.add(B(.02,.5,.34,n.black,A-.005,e+.52,M(ft))),E.add(B(.025,.34,.28,n.metal,A-.012,e+.52,M(ft))),E.add(B(.02,.02,.24,n.brass,A-.03,e+.68,M(ft)));oe(E,{name:"厨房 · 嵌入式双电器",room:"厨房",floor:"一层",material:"不锈钢 / 黑色玻璃",desc:"贴东墙柜腿，上下双电器（微波炉/烤箱）。"});for(const ft of[r(1250),r(1340)])t.add(B(.012,.68,.012,n.dark,A-.006,e+.45,M(ft)));const S=r(934),D=r(1034),O=1.9,U=new Ut;t.add(U),U.add(B(I-A,O,D-S,n.metal,(A+I)/2,e+O/2,M((S+D)/2)));for(const[ft,Ct]of[[S,r(984)],[r(984),D]])U.add(B(.03,O-.16,Ct-ft-.015,n.white,A-.008,e+O/2,M((ft+Ct)/2)));for(const ft of[r(978),r(990)])U.add(B(.02,.9,.02,n.dark,A-.03,e+1.05,M(ft)));oe(U,{name:"厨房 · 双开门冰箱",room:"厨房",floor:"一层",material:"不锈钢 / 白色门板",desc:"东南角双开门冰箱，门朝西。"});const z=new Ut;t.add(z);const H=(ft,Ct,Ft)=>{const nt=(ft+Ct)/2;z.add(ut(Ct-ft,.72,.34,.012,n.wood,nt,e+1.88,M(r(1403)),3)),z.add(ut(Ct-ft,.025,.36,.008,n.white,nt,e+2.255,M(r(1403)),2));for(const At of Ft)z.add(B(.012,.66,.012,n.dark,At,e+1.88,M(r(1386)))),z.add(B(.1,.016,.014,n.metal,At+(At-ft>Ct-At?.15:-.15),e+1.72,M(r(1385))));z.add(B(Ct-ft-.06,.014,.024,n.light,nt,e+1.505,M(r(1388))));const it=new qr(16769720,6,3.2,2);it.position.set(nt,e+1.42,M(r(1390))),z.add(it)};H(r(1324),r(1570),[r(1406),r(1478)]),H(r(1706),r(1780),[r(1743)]),oe(z,{name:"厨房 · 北墙吊柜",room:"厨房",floor:"一层",material:"白色烤漆门板 / 石材顶",desc:"贴北墙两段吊柜，柜下暖光灯带夜间点亮。"});for(const ft of[r(1590),r(1655),r(1753)])t.add(B(.1,.016,.014,n.metal,ft,e+.72,M(r(1360))-.012));for(const ft of[r(1465),r(1496),r(1528)])t.add(B(.1,.016,.014,n.metal,ft,e+.72,M(r(1240))-.012));t.add(B(.014,.016,.1,n.metal,A-.012,e+.72,M(r(1295))));const V=i+.04,j=15.3;t.add(ut(.5,.3,.34,.02,n.metal,j,V+.15,M(r(1398)),3)),t.add(B(.4,.24,.015,n.glass,j,V+.14,M(r(1381)))),t.add(B(.016,.03,.1,n.metal,j+.1,V+.09,M(r(1380))));const Z=r(1669);t.add(bt(.13,.15,n.metal,Z,i+.135,M(r(1390)),28)),t.add(bt(.134,.02,n.metal,Z,i+.215,M(r(1390)),28)),t.add(bt(.126,.018,n.metal,Z,i+.24,M(r(1390)),28)),t.add(bt(.018,.032,n.black,Z,i+.265,M(r(1390)),12));for(const ft of[-.13,.13])t.add(bt(.013,.02,n.black,Z,i+.2,M(r(1390))+ft,10));const tt=14.74;t.add(ut(.32,.024,.22,.01,n.wood,tt,V+.012,M(r(1398)),2)),t.add(B(.2,.012,.05,n.metal,tt-.02,V+.031,M(r(1394))));const Mt=bt(.013,.09,n.black,tt-.15,V+.037,M(r(1394)),10);Mt.rotation.z=Math.PI/2,t.add(Mt);const lt=new Ot({color:10119740,roughness:.4,metalness:.1});for(const[ft,Ct]of[[r(1602),5143098],[r(1622),15787736],[r(1640),10894378]])t.add(bt(.026,.13,n.glass,ft,V+.075,M(r(1398)),14)),t.add(bt(.02,.09,new Ot({color:Ct,roughness:.8}),ft,V+.05,M(r(1398)),12)),t.add(bt(.02,.016,lt,ft,V+.15,M(r(1398)),12));const St=r(1472);t.add(bt(.08,.05,n.white,St,V+.025,M(r(1262)),24)),t.add(bt(.065,.045,n.white,St,V+.07,M(r(1262)),24))}function B_(n,t,e,i=0){const s=new Ut,o=new Ut;o.add(bt(r(19),r(42),n.white,r(200),e+r(21),M(r(548)),40));const a=bt(r(21),r(8),n.white,r(200),e+r(45),M(r(548)),40);a.scale.z=1.2,o.add(a),o.add(ut(r(45),r(38),r(16),r(5),n.white,r(200),e+r(56),M(r(578)),3)),oe(o,{name:"卫生间 · 坐便器",room:"卫生间",floor:"一层",material:"陶瓷 / 白色",desc:"贴北墙，水箱靠墙、座圈朝南。"});const c=new Ut;c.add(ut(r(80),r(12),r(50),r(4),n.white,r(320),e+r(78),M(r(560)),3)),c.add(ut(r(76),r(76),r(46),r(3),n.wood,r(320),e+r(38),M(r(560)),3)),c.add(bt(r(14),r(3),n.white,r(320),e+r(86),M(r(558)),32)),c.add(bt(r(4),r(20),n.metal,r(320),e+r(96),M(r(578)),16)),oe(c,{name:"卫生间 · 木质洗手台",room:"卫生间",floor:"一层",material:"木质柜体 / 白色陶瓷盆",desc:"贴北墙东端，盆与龙头靠墙一侧。"});const d=new Ut;d.add(B(r(70),r(60),r(3),n.glass,r(320),e+r(160),M(r(588)))),d.add(B(r(60),r(3),r(4),n.metal,r(320),e+r(120),M(r(528)))),oe(d,{name:"卫生间 · 镜柜与毛巾杆",room:"卫生间",floor:"一层",material:"玻璃 / 金属",desc:"洗手台上方镜柜与横杆。"});const l=new Ut;l.add(bt(r(6),r(1),n.metal,r(265),e+r(1),M(r(480)),16)),l.add(bt(r(4),r(2),n.brass,r(200),e+r(76),M(r(578)),16)),oe(l,{name:"卫生间 · 地漏与冲水按钮",room:"卫生间",floor:"一层",material:"不锈钢 / 黄铜",desc:"地面中部找坡地漏与水箱冲水按钮。"}),s.add(o,c,d,l),s.position.z=i,t.add(s)}function k_(n,t,e){const o=new Ut;o.add(ut(.58,.07,.82,.06,n.white,1.986,e+.035,M(4.579),5));const a=bt(.17,.022,n.interior,1.986,e+.076,M(4.579),40);a.scale.set(.78,1,1.65),o.add(a);for(const v of[-1,1]){const _=1.986+v*.215;o.add(ut(.11,.025,.6,.018,n.white,_,e+.083,M(4.579),3));for(let m=-3;m<=3;m+=1)o.add(B(.085,.006,.012,n.metal,_,e+.099,M(4.579+m*.07)))}t.add(oe(o,{name:"二层卫生间 · 蹲便器",room:"二层卫生间",floor:"二层",material:"白色陶瓷 / 金属防滑",desc:"按图使用蹲便器，两侧防滑条。"}));const c=new Ut;c.add(bt(.075,.012,n.metal,1.5,e+.006,M(4.42),24));for(let v=-2;v<=2;v+=1)c.add(B(.1,.005,.008,n.interior,1.5,e+.014,M(4.42+v*.022)));t.add(oe(c,{name:"二层卫生间 · 地面地漏",room:"二层卫生间",floor:"二层",material:"不锈钢篦子",desc:"西南侧地漏，篦子与地面齐平。"}));const d=new Ut,l=.67,h=4.59;d.add(B(.86,.04,.9,n.tile,l,e+.02,M(h))),d.add(bt(.06,.008,n.metal,l,e+.044,M(4.62),20));const u=B(.01,1.9,.9,n.glass,1.1,e+.99,M(h));u.castShadow=!1,u.receiveShadow=!1,d.add(u),d.add(B(.02,1.9,.03,n.metal,1.1,e+.99,M(4.16))),d.add(B(.02,1.9,.03,n.metal,1.1,e+.99,M(5.02))),d.add(B(.02,.03,.9,n.metal,1.1,e+1.93,M(h))),d.add(bt(.016,1.15,n.metal,l,e+1.045,M(4.2),14)),d.add(B(.03,.03,.18,n.metal,l,e+1.64,M(4.28))),d.add(bt(.1,.015,n.metal,l,e+1.645,M(4.36),24)),d.add(bt(.028,.22,n.metal,l,e+1.02,M(4.24),14)),d.add(B(.24,.02,.12,n.metal,l,e+1.1,M(4.19))),t.add(oe(d,{name:"二层卫生间 · 淋浴区",room:"二层卫生间",floor:"二层",material:"瓷砖底盘 / 玻璃隔断 / 金属花洒",desc:"蹲便器西侧南墙淋浴区，配顶喷与手持花洒。"}));const f=3.15,p=4.445,g=new Ut;g.add(ut(.84,.74,.56,.018,n.wood,f,e+.37,M(p),3)),g.add(ut(.9,.06,.62,.025,n.white,f,e+.77,M(p),4)),g.add(bt(.2,.035,n.white,f,e+.815,M(p),40)),g.add(bt(.145,.012,n.interior,f,e+.837,M(p),40)),g.add(bt(.025,.23,n.metal,f,e+.915,M(4.23),20)),g.add(B(.04,.035,.16,n.metal,f,e+1.03,M(4.31))),g.add(B(.82,.72,.025,n.glass,f,e+1.46,M(4.145)));for(const v of[-.08,.08])g.add(B(.025,.18,.025,n.brass,f+v,e+.43,M(4.735)));t.add(oe(g,{name:"二层卫生间 · 盥洗台",room:"二层盥洗区",floor:"二层",material:"木质柜体 / 白色台盆",desc:"贴南墙盥洗台，配镜柜与黄铜拉手。"}))}function H_(n,t,e){t.add(B(2.65,.18,1.45,n.wood,8.5,e+.77,M(6.6))),t.add(B(2.4,.055,1.2,n.green,8.5,e+.885,M(6.6)));for(const f of[-1.05,1.05])for(const p of[-.48,.48])t.add(B(.13,.72,.13,n.wood,8.5+f,e+.36,M(6.6+p)));for(const f of[-1.16,0,1.16])for(const p of[-.61,.61])t.add(bt(.055,.02,n.black,8.5+f,e+.92,M(6.6+p),20));const o=e+.9125,a=.029,c=[null,15913804,3497883,10960181,5978492,13923372,4095311,8010555,2236962,15913804,3497883,10960181,5978492,13923372,4095311,16118506],d=(f,p,g)=>{const v=new _t(new Ue(a,20,14),new Ot({color:f,roughness:.22}));v.position.set(p,o+a,M(g)),v.castShadow=!0,t.add(v)},l=f=>new Ot({color:f,roughness:.25}),h=[1,2,3,4,5];for(let f=1;f<=15;f+=1){let p=f-1,g=0;for(;p>=h[g];)p-=h[g],g+=1;const v=8.5+.5+g*a*1.73,_=6.6+(p-(h[g]-1)/2)*a*2.05;if(f>=9){const m=new _t(new Ue(a,20,14),l(c[f]));m.position.set(v,o+a,M(_)),m.castShadow=!0,t.add(m);const x=new _t(new Ae(a*1.001,a*1.001,a*.62,20,1,!1),new Ot({color:16118506,roughness:.25}));x.position.copy(m.position),t.add(x)}else d(c[f],v,_)}d(16118506,8.5-.55,6.6);const u=B(1.65,.018,.018,n.wood,8.5-.95,o+.012,M(6.6-.32));u.rotation.y=.22,t.add(u)}function V_(n,t,e){const s=M(7.2),o=new Ot({color:15921644,roughness:.94,metalness:0});t.add(B(.13,.14,2.76,n.black,5.34+.08,e+2.5,s));for(const a of[-1.2,1.2])t.add(B(.1,.06,.06,n.dark,5.34+.05,e+2.5,M(7.2+a)));t.add(B(.012,1.52,2.7,n.black,5.34+.062,e+1.67,s)),t.add(B(.004,1.42,2.6,o,5.34+.074,e+1.67,s)),t.add(B(.03,.05,2.72,n.dark,5.34+.064,e+.885,s))}function G_(n,t,e){const s=ue-r(14),o=M(7.2),a=new Ot({color:793126,emissive:1788526,emissiveIntensity:.35,roughness:.15,metalness:.2});t.add(B(.18,.03,.18,n.dark,10.41,s-.015,o)),t.add(bt(.024,.28,n.metal,10.41,s-.17,o,16)),t.add(bt(.045,.05,n.black,10.41,s-.325,o,16));const c=new Ut;c.position.set(10.41,s-.45,o),c.rotation.z=.1,c.add(ut(.38,.13,.29,.02,n.dark,0,0,0,3)),c.add(B(.3,.012,.22,n.black,0,.07,0));for(const h of[-.035,0,.035])c.add(B(.22,.01,.008,n.black,.04,h,.147));const d=bt(.052,.045,n.black,-.195,0,0,24);d.rotation.z=Math.PI/2,c.add(d);const l=bt(.04,.008,a,-.22,0,0,24);l.rotation.z=Math.PI/2,c.add(l),t.add(c)}function W_(n,t,e,i,s,o=0){const a=new Ut;a.add(B(.72,.86,.68,n.white,0,.43,0));const c=bt(.24,.055,n.dark,0,.45,.365,40);c.rotation.x=Math.PI/2,a.add(c);const d=bt(.18,.06,n.glass,0,.45,.4,40);d.rotation.x=Math.PI/2,a.add(d),a.add(B(.48,.1,.03,n.metal,0,.75,.35)),a.position.set(e,s,M(i)),a.rotation.y=o,t.add(a)}const gi=r(724),X_=r(970),q_=r(970),Wa=r(1420),e0=r(934),Mr=r(18);function lh(n,t,e,i){const a=i/24,c=r(27),d=r(16),l=e>0?q_:X_,h=(l-gi-Mr)/2,u=gi+h/2,f=gi+h+Mr+h/2,p=r(1052),g=p+9*c,v=g-13*c,_=e+10*a,m=p-e0;t.add(B(h,d,m,n.floor,u,e-d/2,M(e0+m/2)));for(let U=0;U<10;U+=1){const z=e+(U+1)*a;t.add(B(h,d,c,n.floor,u,z-d/2,M(p+U*c)))}for(let U=0;U<14;U+=1){const z=e+(10+U+1)*a;t.add(B(h,d,c,n.floor,f,z-d/2,M(g-U*c)))}for(const[U,z,H,V,j]of[[u-h/2+.08,p,g,e+a-d,_-d],[u+h/2-.08,p,g,e+a-d,_-d],[f-h/2+.08,g,v,_-d,e+i-d],[f+h/2-.08,g,v,_-d,e+i-d]])t.add(be([U,V,M(z)],[U,j,M(H)],.09,n.marble));const x=g+c/2,w=Wa-x;t.add(B(l-gi,.16,w,n.floor,(gi+l)/2,_-.08,M((x+Wa)/2)));const y=_-.16-e;t.add(B(l-gi,y,w,n.interiorWall,(gi+l)/2,e+y/2,M((x+Wa)/2)));const P=gi+.04,T=u+h/2-.04,A=f-h/2+.04,I=f+h/2-.04,E=.9,S=(U,z,H)=>{const V=(Z,tt,Mt,lt)=>{const St=new _t(new Ae(Z,tt,Mt,16),n.brass);St.position.set(U,z+lt,M(H)),St.castShadow=!0,St.receiveShadow=!0,t.add(St)};V(.026,.038,.05,.025),V(.038,.018,.55,.325),V(.018,.024,.13,.655),V(.024,.028,.15,.825);const j=new _t(new Ue(.042,20,14),n.brass);j.position.set(U,z+.89,M(H)),j.castShadow=!0,t.add(j)};for(const[U,z,H,V,j]of[[P,p,g,e+a+E,_+E],[T,p,g,e+a+E,_+E],[A,g,v,_+a+E,e+i+E],[I,g,v,_+a+E,e+i+E]])t.add(be([U,V,M(z)],[U,j,M(H)],.05,n.wood)),t.add(be([U,V-.22,M(z)],[U,j-.22,M(H)],.035,n.dark)),t.add(be([U,V-.44,M(z)],[U,j-.44,M(H)],.022,n.brass));for(const U of[0,2,5,8])for(const z of[P,T])S(z,e+(U+1)*a,p+U*c);for(const U of[0,4,9,13]){const z=e+(10+U+1)*a;for(const H of[A,I])S(H,z,g-U*c)}const D=e>0?r(944):r(1034),O=gi+h+Mr/2;for(let U=0;U<14;U+=1){const z=g-U*c,H=Math.max(z-c/2,D),V=Math.min(z+c/2,x);if(V-H<=.001)continue;const j=e+(10+U+1)*a-d-e;t.add(B(Mr,j,V-H,n.interiorWall,O,e+j/2,M((H+V)/2)))}}function Z_(n,t){lh(n,t,0,pe)}function $_(n,t){const e=r(847),i=r(944),s=r(1034),o=r(220),a=r(6);for(const l of[i,s])t.add(B(r(18),o,a,n.dark,e,o/2,M(l)));t.add(B(r(18),a,s-i,n.dark,e,o+a/2,M((i+s)/2))),t.add(B(r(18),r(2),s-i,n.brass,e,r(1),M((i+s)/2)));const c=s-i-r(4),d=new Ut;d.add(B(c,o-r(8),r(5),n.wood,c/2,o/2,0)),d.add(B(r(10),r(6),r(6),n.brass,c-r(14),r(105),r(4))),d.position.set(e,0,M(i)),d.rotation.y=.35,t.add(d)}function j_(n,t){const e=n.interiorWall,i=-r(40);t.add(B(r(114),.02,r(361),n.tile,r(913),.016,M(r(1114.5))));const s=new Ut;for(const p of[r(1215),r(1285)]){s.add(B(r(36),r(120),r(30),n.wood,r(943),r(60),M(p)));for(let g=0;g<3;g+=1)s.add(B(r(34),r(3),r(28),n.wood,r(943),r(26)+g*r(38),M(p)))}t.add(oe(s,{name:"储藏室 · 木质货架",room:"储藏室",floor:"一层",material:"木质货架",desc:"贴东墙两层货架，避让上跑斜板净空。"})),$_(n,t),t.add(B(ae[5]-ae[4],r(40),r(12),e,(ae[4]+ae[5])/2,-r(20),M(r(1100))));const o=new Ut,a=r(538)+.29,c=r(1202);o.add(B(.58,.85,.6,n.white,a,i+.425,M(c))),o.add(B(.54,.02,.56,n.metal,a,i+.86,M(c))),o.add(B(.02,.14,.52,n.dark,a+.29,i+.76,M(c)));const d=bt(.2,.02,n.glass,a+.29,i+.44,M(c),40);d.rotation.z=Math.PI/2,o.add(d);const l=new _t(new ke(.205,.018,10,40),n.metal);l.rotation.y=Math.PI/2,l.position.set(a+.295,i+.44,M(c)),o.add(l),t.add(oe(o,{name:"盥洗区 · 洗衣机",room:"盥洗区",floor:"一层",material:"白色机身 / 玻璃舱门 / 不锈钢面板",desc:"贴西墙北端的滚筒洗衣机，正面朝东，与南侧洗手台成组布置。"}));const h=new Ut,u=r(534)+.31,f=r(1131);h.add(ut(.58,.72,.74,.015,n.wood,u,i+.36,M(f),3)),h.add(ut(.62,.06,.8,.02,n.white,u,i+.75,M(f),4)),h.add(ut(.38,.1,.32,.03,n.white,u+.05,i+.83,M(f),3)),h.add(B(.3,.02,.24,n.interior,u+.05,i+.878,M(f))),h.add(bt(.018,.22,n.metal,u-.19,i+.89,M(f),16)),h.add(B(.16,.03,.03,n.metal,u-.11,i+.995,M(f))),h.add(B(.02,.7,.6,n.glass,r(529),i+1.48,M(f)));for(const p of[-.31,.31])h.add(B(.03,.74,.025,n.metal,r(529),i+1.48,M(f+p)));h.add(B(.03,.025,.62,n.metal,r(529),i+1.13,M(f))),h.add(B(.03,.025,.62,n.metal,r(529),i+1.83,M(f))),t.add(oe(h,{name:"盥洗区 · 洗手台",room:"盥洗区",floor:"一层",material:"木质柜体 / 白色方盆 / 镜面",desc:"贴西墙南段的洗手台，方盆配单孔龙头，上方为金属边框镜面，面东使用。"}));for(const p of[r(1200),r(1240)])t.add(B(r(12),r(150),r(28),n.metal,r(532),i+r(75),M(p)))}function dh(n,t,e,i=ae[3]){const s=r(40),o=e-s/2-.02;t.add(B(r(24),s,me.E-me.C,n.interiorWall,ae[1],o,M((me.C+me.E)/2))),t.add(B(r(12),s,me.E-me.C,n.interiorWall,i,o,M((me.C+me.E)/2)));const a=ae[1]+r(12),c=i-r(6);for(const d of[me.C,me.E])t.add(B(c-a,s,r(12),n.interiorWall,(a+c)/2,o,M(d)))}function hh(n,t,e){const i=r(40),s=e-i/2-.02,o=r(1242);for(const d of[ae[4],ae[5]])t.add(B(r(12),i,me.H-o,n.interiorWall,d,s,M((o+me.H)/2)));const a=ae[4]+r(6),c=ae[5]-r(6);t.add(B(c-a,i,r(12),n.interiorWall,(a+c)/2,s,M(o))),t.add(B(c-a,i,r(24),n.wall,(a+c)/2,s,M(me.H)))}function uh(n,t,e){const i=new Ut,s=r(562),o=r(1294);i.add(ut(r(64),r(5),r(48),r(2),n.white,s,e+r(2.5),M(o),3));const a=bt(r(15),r(1.6),n.interior,s+r(3),e+r(4.4),M(o),32);a.scale.z=.62,i.add(a),i.add(bt(r(3.5),r(1),n.metal,s-r(22),e+r(5.3),M(o),16));for(const h of[-r(13),r(13)])i.add(B(r(18),r(2),r(10),n.white,s+r(21),e+r(6),M(o+h)));i.add(bt(r(2),r(80),n.metal,r(529),e+r(100),M(o),12)),i.add(B(r(10),r(10),r(6),n.metal,r(533),e+r(120),M(o))),t.add(oe(i,{name:"北卫生间 · 蹲便器",room:"北卫生间",floor:"一层",material:"白色陶瓷 / 金属冲洗阀",desc:"西墙南段蹲便器，排水口在西端、脚踏板朝东，贴西墙设冲洗阀。"}));const c=new Ut,d=r(573),l=r(1374);c.add(B(r(90),r(2),r(88),n.tile,d,e+r(1),M(l))),c.add(bt(r(6),r(1),n.metal,d+r(12),e+r(2.6),M(l+r(14)),16)),c.add(bt(r(2.6),r(100),n.metal,r(533),e+r(110),M(l),14)),c.add(B(r(30),r(2.6),r(3),n.metal,r(548),e+r(160),M(l))),c.add(bt(r(10),r(1.6),n.metal,r(563),e+r(159),M(l),24)),c.add(B(r(3),r(18),r(3),n.metal,r(533),e+r(95),M(l+r(14)))),c.add(bt(r(4),r(3),n.metal,r(533),e+r(104),M(l+r(16)),16)),c.add(B(r(26),r(2),r(12),n.metal,r(541),e+r(85),M(r(1402)))),t.add(oe(c,{name:"北卫生间 · 淋浴洁具",room:"北卫生间",floor:"一层",material:"瓷砖底盘 / 金属花洒",desc:"西墙北端 0.9×0.88m 淋浴区，与蹲便器同侧且不设隔挡，配顶喷、手持花洒与地漏，地面 1% 找坡。"}))}function fh(n,t,e){const i=[];for(const[s,o]of[[10.7,6.2],[15.2,5.8],[4.4,3],[15.4,11.5]]){n.add(bt(.22,.045,t.light,s,e-.06,M(o),32));const a=new qr(16767144,0,9.5,2);a.position.set(s,e-.24,M(o)),a.userData.maxIntensity=45,n.add(a),i.push(a)}n.userData.lamps=i}function K_(n,t,e){const o=new Ut;o.add(ut(.34,.95,1.2,.012,n.wood,5.45,e+.475,M(3.66),3)),o.add(ut(.38,.04,1.26,.008,n.white,5.45,e+.97,M(3.66),3));for(const l of[-.4,0,.4])o.add(B(.012,.78,.012,n.dark,5.45+.17,e+.49,M(3.66+l)));for(const l of[-.2,.2])o.add(B(.02,.025,.1,n.brass,5.45+.18,e+.56,M(3.66+l)));o.add(bt(.07,.18,n.white,5.45,e+1.08,M(3.66+.42),16)),t.add(oe(o,{name:"门厅 · 鞋柜",room:"门厅",floor:"一层",material:"木质柜体 / 白色台面 / 黄铜拉手",desc:"门厅西墙鞋柜，柜门朝东，三格门配黄铜拉手，台面点缀花器。"}));const a=6.02,c=3.66,d=new Ut;d.add(ut(.34,.09,.46,.035,n.fabric,a,e+.44,M(c),4));for(const[l,h]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]])d.add(Le([a+l,e+.005,M(c+h)],[a+l,e+.4,M(c+h)],.014,.019,n.dark,12));d.add(ut(.36,.015,.48,.006,n.leather,a,e+.5,M(c),2)),t.add(oe(d,{name:"门厅 · 软包换鞋凳",room:"门厅",floor:"一层",material:"软包凳面 / 细木腿",desc:"鞋柜前东侧的软包换鞋凳，凳面皮革滚边。"}))}function J_(n,t){const e=-r(45)+.4;t.add(B(13-9.94,.4,14.32-9.28,n.plinth,(9.94+13)/2,e-.22,M((9.28+14.32)/2)));const i=b=>(b.castShadow=!0,b.receiveShadow=!0,t.add(b),b),s=new Ot({color:3813156,roughness:1}),o=new Ot({color:3099218,roughness:.12,metalness:.35}),a=new Ot({color:7304303,roughness:.85}),c=new Ot({color:2763816,roughness:.95,side:hn}),d=new Ot({color:4156218,roughness:.95,flatShading:!0}),l=new Ot({color:5603138,roughness:.95,flatShading:!0}),h=new Ot({color:3102003,roughness:.95,flatShading:!0}),u=new Ut,f=b=>(b.castShadow=!0,b.receiveShadow=!0,u.add(b),b);u.add(B(.5,.05,2.36,s,12.74,e+.397,M(11.9)));const p=[14256539,15920610,15123279];for(const[b,X]of[11.05,11.9,12.75].entries()){for(const[K,vt,ct,kt,Lt]of[[0,0,.66,.24,d],[-.1,-.14,.56,.18,l],[.08,.16,.58,.17,h],[.02,-.02,.82,.16,l]])f(new _t(new bi(kt,1),Lt)).position.set(12.78+K,e+ct,M(X+vt));for(const[K,[vt,ct,kt]]of[[-.12,.1,.86],[.12,-.06,.92],[0,.22,.8],[.06,-.2,.84],[-.06,-.02,.98]].entries()){u.add(bt(.005,kt-.42,h,12.78+vt,e+(kt+.42)/2,M(X+ct),6));const Lt=new Ot({color:p[(b+K)%3],roughness:.7});f(new _t(new bi(.035,1),Lt)).position.set(12.78+vt,e+kt,M(X+ct))}}u.position.y=-.4,t.add(oe(u,{name:"天井 · 石砌花池",room:"天井",floor:"室外",material:"培土 / 灌木花枝",desc:"贴天井东侧的地栽绿化带，长 2.4m、宽 0.5m，无池壁边框，三丛灌木与点缀花枝。"}));const g=new Ot({color:9146505,roughness:.9}),v=new Ot({color:4935754,roughness:.95}),_=9.34,m=14.32,x=9.94,w=10.94,y=12.1;i(B(13-w,.03,m-_,g,(w+13)/2,e-.017,M((_+m)/2))),i(B(w-x,.03,y-_,g,(x+w)/2,e-.017,M((_+y)/2)));for(let b=_+.59;b<m-.04;b+=.59){const X=b>y?w:x;i(B(13-X,.004,.012,v,(X+13)/2,e+.001,M(b)))}for(let b=x+.76;b<13-.05;b+=.76)i(B(.012,.004,y-_,v,b,e+.001,M((_+y)/2))),b>w&&i(B(.012,.004,m-y,v,b,e+.001,M((y+m)/2)));const P=-r(45),T=9.82,A=13.12;for(const[b,X,K]of[[14.32,14.62,0],[14.62,14.92,-.225]])i(B(A-T,K-.03-P,X-b,n.plinth,(T+A)/2,(K-.03+P)/2,M((b+X)/2))),i(B(A-T,.03,X-b,g,(T+A)/2,K-.03/2,M((b+X)/2)));const I=new Ot({color:3813156,roughness:1});i(B(w-x-.04,.05,m-y-.04,I,(x+w)/2,e-.005,M((y+m)/2)));const E=new Ot({color:5012029,roughness:.9}),S=new Ot({color:3038003,roughness:.85,side:sn}),D=10.44,O=13.15;for(const[b,X,K,vt,ct]of[[.02,.02,1.12,.33,.18],[-.2,.16,.94,.3,.34],[.22,-.14,.88,.28,.36],[-.12,-.22,.76,.27,.42],[.16,.26,.72,.26,.44],[-.24,-.06,.58,.24,.5],[.1,-.04,.5,.23,.52]]){const kt=D+b,Lt=O+X;i(Le([D,e+.02,M(O)],[kt,e+K,M(Lt)],.02,.013,E,8));const Gt=i(new _t(new Ue(1,14,10),S));Gt.position.set(kt,e+K,M(Lt)),Gt.scale.set(vt,.022,vt*.88),Gt.rotation.set(ct,b*2.2,X*1.6)}const U=10.4,z=M(11.5),H=M(10.6),V=M(9.9);i(new _t(new Ae(.56,.6,.12,8),n.plinth)).position.set(U,e+.06,z);const Z=[[.36,0],[.44,0],[.46,.05],[.46,.42],[.44,.48],[.38,.5],[.33,.48],[.33,.08]].map(([b,X])=>new yt(b,X));i(new _t(new Kn(Z,48),n.plinth)).position.set(U,e+.12,z),i(new _t(new Ae(.328,.328,.4,32,1,!0),c)).position.set(U,e+.36,z),t.add(bt(.326,.01,o,U,e+.3,z,32));const lt=new Ot({color:3815990,roughness:.55,metalness:.4});t.add(B(.32,.06,.28,lt,U,e+.5,z)),t.add(B(.16,.44,.18,lt,U,e+.75,z)),t.add(bt(.022,.14,lt,U,e+1.04,z,12));const St=i(new _t(new _n(.38,.03,.03),lt));St.position.set(U+.19,e+1.04,z),t.add(St),t.add(bt(.025,.06,lt,U+.38,e+1.04,z,10));const ft=new Ot({color:11051666,roughness:.4,metalness:.6}),Ct=i(new _t(new Ae(.025,.025,.9,16),ft));Ct.rotation.x=Math.PI/2,Ct.position.set(U,e+.6,M(11.05)),t.add(Ct);const Ft=new Ot({color:10132122,roughness:.6,metalness:.35});t.add(B(.44,.05,.34,n.plinth,U,e+.025,H)),t.add(B(.4,.28,.3,Ft,U,e+.19,H)),t.add(B(.18,.16,.2,Ft,U,e+.41,H-.05)),t.add(B(.1,.08,.06,Ft,U-.18,e+.34,H+.12));const nt=i(new _t(new Ae(.025,.025,.72,16),ft));nt.rotation.x=Math.PI/2,nt.position.set(U,e+.6,M(10.36)),t.add(nt);const it=new Ot({color:15262940,roughness:.55,metalness:.15});t.add(B(.9,.06,.9,n.plinth,U,e+.03,V)),t.add(bt(.4,2,it,U,e+1.06,V,32));const At=[[0,0],[.08,.24],[.18,.36],[.3,.4],[.4,.4],[.4,0]].map(([b,X])=>new yt(b,X)),rt=i(new _t(new Kn(At,32),it));rt.position.set(U,e+2.06,V),t.add(rt);const Q=i(rt.clone());Q.rotation.z=Math.PI,Q.position.set(U,e+.06,V),t.add(Q),t.add(bt(.02,.06,lt,U,e+2.54,V,10)),t.add(bt(.04,.015,lt,U+.41,e+1.5,V,12)),t.add(B(.08,.3,.6,Ft,U-.28,e+.21,V)),t.add(B(.08,.3,.6,Ft,U+.28,e+.21,V));const Dt=i(new _t(new Ae(.02,.02,2.2,14),ft));Dt.rotation.z=Math.PI/2,Dt.position.set(U-1,e+.6,V+.1),t.add(Dt);const Wt=9.98,N=12.38,mt=9.36,st=9.86,ot=(Wt+N)/2,k=M((mt+st)/2),Y=e+.82;t.add(B(N-Wt-.16,.08,st-mt-.16,a,ot,e+.04,k)),t.add(B(N-Wt-.04,.68,st-mt-.04,n.plinth,ot,e+.42,k));for(const b of[10.58,11.18,11.78])t.add(B(.008,.56,.006,a,b,e+.44,M(st-.018)));const L=(b,X,K,vt)=>t.add(B(X-b,.05,vt-K,n.white,(b+X)/2,Y-.025,M((K+vt)/2)));L(Wt,10.29,mt,st),L(10.81,N,mt,st),L(10.29,10.81,mt,9.44),L(10.29,10.81,9.8,st);const $=10.55,pt=9.62;for(const b of[-1,1])t.add(B(.58,.012,.03,n.metal,$,Y+.002,M(pt+b*.195))),t.add(B(.03,.012,.42,n.metal,$+b*.275,Y+.002,M(pt))),t.add(B(.52,.18,.012,n.metal,$,Y-.09,M(pt+b*.174))),t.add(B(.012,.18,.36,n.metal,$+b*.254,Y-.09,M(pt)));t.add(B(.52,.012,.36,n.metal,$,Y-.18,M(pt))),t.add(bt(.035,.006,n.dark,$,Y-.172,M(pt),16)),t.add(bt(.032,.03,n.metal,$,Y+.015,M(9.4),16)),i(new _t(new si(new Si([new F($,Y+.02,M(9.4)),new F($,Y+.24,M(9.4)),new F($,Y+.32,M(9.48)),new F($,Y+.3,M(9.58)),new F($,Y+.22,M(9.6))]),24,.014,10),n.metal)),t.add(B(.05,.015,.02,n.metal,$+.05,Y+.06,M(9.4))),t.add(ut(.42,.025,.3,.01,n.wood,11.6,Y+.013,M(9.7),2)),t.add(B(.16,.008,.035,n.metal,11.56,Y+.03,M(9.7))),t.add(B(.07,.02,.025,n.dark,11.43,Y+.032,M(9.7)));const Rt=[[.04,0],[.12,.015],[.165,.1],[.17,.105],[.16,.11],[.115,.03],[.04,.012]].map(([b,X])=>new yt(b,X));for(const b of[0,.05])i(new _t(new Kn(Rt,32),n.white)).position.set(12.12,Y+b,M(9.68));for(const[b,X]of[[-.05,-.03],[.05,.02],[0,-.06]])i(new _t(new bi(.05,1),l)).position.set(12.12+b,Y+.14,M(9.68+X));const R=bt(.012,.42,n.metal,11.75,e+.6,M(st+.03),12);R.rotation.z=Math.PI/2,t.add(R);for(const b of[-1,1])t.add(B(.02,.03,.05,n.metal,11.75+b*.2,e+.6,M(st+.005)));t.add(ut(.24,.32,.02,.008,n.linen,11.75,e+.45,M(st+.045),2))}function Y_(n,t,e){const o=M(4.73),a=new Ot({color:726562,emissive:2056076,emissiveIntensity:.5,roughness:.24,metalness:.1});t.add(B(.36,.04,.28,n.black,12.57,e+.02,o)),t.add(ut(.42,.92,.38,.012,n.dark,12.57,e+.5,o,3)),t.add(B(.44,.02,.4,n.black,12.57,e+.97,o)),t.add(B(.34,.014,.012,n.brass,12.57,e+.88,M(4.54+.008))),t.add(B(.05,.016,.012,n.light,12.57+.12,e+.8,M(4.54+.008)));const c=new Ut;c.position.set(12.57,e+.97,o-.03),c.rotation.x=.3,c.add(B(.36,.26,.02,n.black,0,.15,0)),c.add(B(.32,.22,.008,a,0,.15,-.013)),t.add(c),t.add(B(.3,.015,.1,n.dark,12.57,e+.74,M(4.54+.41)));for(const d of[-.07,.07]){const l=bt(.017,.18,n.black,12.57+d,e+.756,M(4.95),12);l.rotation.z=Math.PI/2,t.add(l);const h=bt(.021,.025,n.brass,12.57+d+.09,e+.756,M(4.54+.41),12);h.rotation.z=Math.PI/2,t.add(h)}}function Q_(n,t,e){const i=ue-r(14),s=i-e,o=document.createElement("canvas");o.width=1024,o.height=1024;const a=o.getContext("2d"),c=a.createImageData(1024,1024);for(let It=0;It<1024;It+=1)for(let Kt=0;Kt<1024;Kt+=1){const ie=Kt+8*Math.sin(It*.011)+3*Math.sin(It*.037+Kt*.006),we=Math.sin(ie*.16)*4.2+Math.sin(ie*.51)*2.1+Math.sin(ie*1.43)*.8,cn=Math.sin(Kt*12.9898+It*78.233)*43758.5453%1,xn=we+cn*2.4,C=(It*1024+Kt)*4;c.data[C]=181+xn,c.data[C+1]=142+xn*.82,c.data[C+2]=104+xn*.62,c.data[C+3]=255}a.putImageData(c,0,0);let d=911;const l=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let It=0;It<250;It+=1){const Kt=l()*1024,ie=(l()-.5)*22;a.beginPath(),a.moveTo(Kt,-12),a.bezierCurveTo(Kt+ie,280,Kt-ie,730,Kt+ie*.3,1036),a.strokeStyle=l()>.42?"#806044":"#e0c39d",a.globalAlpha=.035+l()*.055,a.lineWidth=.45+l()*1.1,a.stroke()}for(let It=0;It<5;It+=1){const Kt=l()*1024,ie=l()*1024;for(let we=12;we<76;we+=8)a.beginPath(),a.ellipse(Kt,ie,we*.3,we,.03,0,Math.PI*2),a.strokeStyle="#76543a",a.globalAlpha=.045,a.lineWidth=1.2,a.stroke()}a.globalAlpha=1;const h=new Ai(o);h.colorSpace=Be,h.wrapS=h.wrapT=un,h.anisotropy=8;const u=(It,Kt,ie=0)=>{const we=h.clone();return we.repeat.set(It,Kt),we.center.set(.5,.5),we.rotation=ie,new Ne({map:we,bumpMap:we,bumpScale:.0014,color:16777215,roughness:.62,clearcoat:.1,clearcoatRoughness:.55,specularIntensity:.35,envMapIntensity:.65})},f=u(1.1,1.1),p=u(3.5/.9,1,Math.PI/2),g=u(1.4/.9,s/.9),v=u(1,1),_=u(1,1);_.color.setHex(10127479);const m=document.createElement("canvas");m.width=256,m.height=256;const x=m.getContext("2d");x.fillStyle="#f3f0e9",x.fillRect(0,0,256,256);for(let It=0;It<256;It+=3)x.strokeStyle=It%6===0?"rgba(105,91,73,.13)":"rgba(255,255,255,.28)",x.beginPath(),x.moveTo(It+.5,0),x.lineTo(It+.5,256),x.stroke(),x.beginPath(),x.moveTo(0,It+.5),x.lineTo(256,It+.5),x.stroke();const w=new Ai(m);w.colorSpace=Be,w.wrapS=w.wrapT=un,w.repeat.set(5,5),w.anisotropy=8;const y=It=>new Ne({color:It,map:w,bumpMap:w,bumpScale:8e-4,roughness:.93,sheen:.62,sheenRoughness:.68,sheenColor:new jt(16775146),envMapIntensity:.65}),P=y(13352103),T=y(14537149),A=y(12168085),I=y(13221288),E=new Ut;t.add(E);const S=.43,D=new Ut,O=1.4,U=.34,z=s-.02;D.add(ut(O,.06,U-.055,.012,_,0,.03,-.012,3)),D.add(ut(O,S-.045,U,.012,g,0,.045+(S-.045)/2,0,3)),D.add(B(O,z-S,.03,g,0,S+(z-S)/2,-U/2+.015));for(const It of[-1,1])D.add(B(.05,z-S,U,g,It*(O/2-.025),S+(z-S)/2,0));D.add(B(O,.05,U,g,0,z-.025,0)),D.add(B(.55,z-S-.05,.024,g,-.4,S+(z-S)/2,U/2-.008));const H=bt(.014,.03,n.brass,-.2,1.05,U/2+.012,14);H.rotation.x=Math.PI/2,D.add(H),D.add(B(.04,z-S,U-.04,g,-.125,S+(z-S)/2,0));const V=4,j=(z-S-.1)/V;for(let It=0;It<=V;It+=1){const Kt=S+.05+It*j;D.add(B(.775,.035,U-.05,g,.2875,Kt,.01)),It>0&&D.add(B(.72,.012,.018,n.light,.2875,Kt-.026,.1))}const Z=[5859166,10848866,14142388,7295296,9476237].map(It=>new Ot({color:It,roughness:.9}));for(let It=0;It<V;It+=1){const Kt=S+.05+It*j+.0175;for(let ie=0;ie<6;ie+=1){const we=.22+(ie*5+It*2)%4*.024,cn=B(.05+ie%2*.014,we,.2,Z[(ie+It)%5],-.05+ie*.068,Kt+we/2,.02);ie===5&&(cn.rotation.z=-.14),D.add(cn)}}D.position.set(17.75,e,M(3.68)),D.rotation.y=-Math.PI/2,E.add(D);const tt=new Ut,Mt=3.3,lt=.34;tt.add(ut(Mt,.06,lt-.055,.012,_,0,.03,-.012,3)),tt.add(ut(Mt,S-.045,lt,.012,g,0,.045+(S-.045)/2,0,3)),tt.add(B(Mt,z-S,.03,g,0,S+(z-S)/2,-lt/2+.015));for(const It of[-1,1])tt.add(B(.05,z-S,lt,g,It*(Mt/2-.025),S+(z-S)/2,0));tt.add(B(Mt,.05,lt,g,0,z-.025,0));const St=4,ft=(z-S-.1)/St;for(let It=0;It<=St;It+=1){const Kt=S+.05+It*ft;tt.add(B(Mt-.14,.035,lt-.05,g,0,Kt,.01)),It>0&&tt.add(B(Mt-.2,.012,.018,n.light,0,Kt-.026,.1))}for(let It=0;It<St;It+=1){const Kt=S+.05+It*ft+.0175;for(let ie=0;ie<14;ie+=1){const we=.22+(ie*5+It*2)%4*.024,cn=B(.05+ie%2*.014,we,.2,Z[(ie+It)%5],-1.35+ie*.2,Kt+we/2,.02);ie===13&&(cn.rotation.z=-.14),tt.add(cn)}}tt.position.set(17.75,e,M(6.03)),tt.rotation.y=-Math.PI/2,E.add(tt);const Ct=new Ot({color:9209984,roughness:.9}),Ft=new Ut,nt=.85,it=.55,At=1.02;Ft.add(ut(nt+.06,.08,it+.04,.02,Ct,0,.04,0,3)),Ft.add(ut(nt,At,it,.02,n.dark,0,.08+At/2,0,4)),Ft.add(ut(nt+.03,.04,it+.03,.008,n.dark,0,.08+At+.02,0,3)),Ft.add(B(nt-.1,.006,.012,n.brass,0,.08+At-.05,-it/2-.004));const rt=new _t(new Ae(.2,.2,.02,32),new Ot({color:2236445,roughness:.6,metalness:.35}));rt.rotation.x=Math.PI/2,rt.position.set(0,.08+At*.45,it/2+.005),Ft.add(rt);const Q=bt(.011,.16,n.brass,0,.08+At*.45,it/2+.025,10);Q.rotation.x=Math.PI/2,Ft.add(Q),Ft.add(bt(.05,.015,n.brass,nt/4,.08+At+.05,0,16)),Ft.add(B(.005,.005,.05,n.brass,nt/4,.08+At+.045,.025)),Ft.position.set(17.645,e,M(8.405)),Ft.rotation.y=-Math.PI/2,E.add(Ft);const Dt=16.68,Wt=3.75,N=1.8;E.add(ut(N-.14,.06,1.14,.012,_,Dt,e+.03,M(Wt-.025),3)),E.add(ut(N,S-.045,1.38,.018,p,Dt,e+.045+(S-.045)/2,M(Wt),4)),E.add(ut(N-.08,.16,1.26,.06,T,Dt,e+S+.08,M(Wt),5));for(const It of[-.58,.58])E.add(B(.009,.31,.009,_,Dt+It,e+.245,M(3.754)));const mt=bt(.12,.56,T,16.7,e+S+.28,M(3.75),32);mt.rotation.z=Math.PI/2,E.add(mt);const st=new Ut,ot=.42,k=.42,Y=.95;st.add(ut(ot+.02,.05,k+.02,.01,n.dark,0,.025,0,3)),st.add(ut(ot,Y-.05,k,.02,n.white,0,.05+(Y-.05)/2,0,4)),st.add(B(ot-.1,.18,.012,n.dark,0,Y-.22,k/2+.004)),st.add(B(ot-.1,.02,.012,n.brass,0,Y-.12,k/2+.004)),st.add(bt(.05,.16,n.glass,0,Y-.22,k/2+.03,20)),st.add(B(ot-.06,.06,.05,n.dark,0,Y-.4,k/2+.018)),st.position.set(13.81,e,M(3.25)),E.add(st);const L=15.3,$=5.99,pt=.45,Rt=1.65,R=.32,b=new ri;b.moveTo(-pt,-Rt),b.lineTo(pt,-Rt),b.lineTo(pt,Rt),b.lineTo(-pt+R,Rt),b.absarc(-pt+R,Rt-R,R,Math.PI/2,Math.PI,!1),b.lineTo(-pt,-Rt),b.closePath();const X=new _t(new oi(b,{depth:.09,bevelEnabled:!0,bevelSize:.008,bevelThickness:.006,bevelSegments:3,curveSegments:32}),f);X.rotation.x=-Math.PI/2,X.position.set(L,e+.745,M($)),X.castShadow=!0,X.receiveShadow=!0,E.add(X),E.add(ut(.78,.745,.13,.032,f,L,e+.3725,M(7.575),5)),E.add(ut(.78,.745,.18,.026,p,L,e+.3725,M(4.43),5)),E.add(ut(.66,.055,.12,.012,_,L,e+.0275,M(7.575),3));const K=e+.843,vt=[[.045,0],[.095,.02],[.115,.11],[.095,.2],[.05,.26],[.055,.3]].map(([It,Kt])=>new yt(It,Kt)),ct=new _t(new Kn(vt,36),n.white);ct.position.set(L,K,M(4.85)),ct.castShadow=!0,E.add(ct);const kt=new Ot({color:9072466,roughness:.9});for(let It=0;It<7;It+=1){const Kt=It*Math.PI*2/7,ie=[L+Math.cos(Kt)*.19,K+.62+It%3*.09,M(4.85)+Math.sin(Kt)*.15];E.add(Le([L,K+.28,M(4.85)],ie,.004,.002,kt,8));const we=new _t(new bi(.045,1),n.linen);we.scale.y=.8,we.position.set(...ie),E.add(we)}const Lt=(It,Kt,ie,we,cn,xn=0)=>{const C=new Ut;C.add(ut(It,ie,Kt,.006,we,0,0,0,2)),C.add(B(It-.016,ie-.01,Kt-.012,n.white,.01,0,0)),C.position.set(L,K+ie/2,M(cn)),C.rotation.y=xn,E.add(C)};Lt(.32,.44,.03,n.leather,5.2,.06),Lt(.29,.4,.026,n.linen,5.24,-.05);const Gt=new Ne({color:12571352,roughness:.05,transparent:!0,opacity:.55});E.add(bt(.036,.115,n.glass,L+.06,K+.0575,M(5.9),24)),E.add(bt(.031,.07,Gt,L+.06,K+.045,M(5.9),24)),E.add(ut(.05,.018,.16,.008,n.black,L-.05,K+.009,M(6.5),2)),Lt(.3,.42,.025,n.fabricDark,7,.1);const G=new Ut,W=2.9;G.add(ut(W-.12,.1,.78,.02,v,0,.05,0,3)),G.add(ut(W,.24,.88,.055,P,0,.22,0,5)),G.add(ut(W,.46,.17,.055,P,0,.56,-.355,5));for(let It=0;It<3;It+=1){const Kt=(It-1)*.88;G.add(ut(.85,.17,.7,.065,T,Kt,.425,.05,5));const ie=ut(.83,.4,.16,.065,T,Kt,.68,-.235,5);ie.rotation.x=-.1,G.add(ie)}for(const It of[-1,1])G.add(ut(.15,.36,.86,.055,P,It*(W/2-.075),.5,0,5));G.position.set(14.41,e,M(6.3)),G.rotation.y=-Math.PI/2,t.add(G);const at=new Ut,Pt=.52,wt=2.2,Et=.38;at.add(ut(Pt,.05,wt,.018,v,0,Et,0,3)),at.add(ut(Pt-.09,.022,wt-.1,.01,_,0,.14,0,3));for(const It of[-1,1])for(const Kt of[-1,1])at.add(Le([It*(Pt/2-.055),0,Kt*(wt/2-.085)],[It*(Pt/2-.045),Et-.02,Kt*(wt/2-.075)],.015,.02,v,12));at.add(B(.26,.012,.34,n.black,-.03,Et+.031,.16)),at.add(B(.22,.02,.3,n.linen,-.03,Et+.047,.16)),at.position.set(13.47,e,M(6.3)),t.add(at),t.add(B(2.9,.014,4.2,A,16.1,e+.007,M(5.86))),t.add(B(2.7,.014,4,I,16.1,e+.018,M(5.86)));const Vt=new Ut;Vt.add(ut(.56,.05,.54,.015,v,0,.42,0,3)),Vt.add(ut(.52,.1,.5,.045,T,0,.49,.01,5));const q=ut(.5,.42,.09,.045,T,0,.74,-.225,5);q.rotation.x=-.13,Vt.add(q);for(const It of[-1,1])Vt.add(Le([It*.27,.005,.26],[It*.23,.44,.22],.017,.024,v,14)),Vt.add(Le([It*.27,.005,-.26],[It*.21,.9,-.27],.017,.022,v,14)),Vt.add(Le([It*.225,.66,-.24],[It*.25,.62,.2],.018,.018,v,14)),Vt.add(Le([It*.25,.44,.22],[It*.25,.62,.2],.014,.014,v,12));Vt.add(ut(.5,.05,.05,.015,v,0,.93,-.285,3)),Vt.position.set(16.2,e,M(5.3)),Vt.rotation.y=-Math.PI/2+.15,t.add(Vt);const Tt=new Ut,Nt=new Ot({color:14275527,roughness:.82}),qt=[[.135,0],[.17,.025],[.195,.32],[.185,.39],[.17,.4]].map(([It,Kt])=>new yt(It,Kt)),xt=new _t(new Kn(qt,48),Nt);xt.castShadow=!0,xt.receiveShadow=!0,Tt.add(xt),Tt.add(bt(.155,.018,n.dark,0,.372,0,32));const dt=new Ln(.13,.48,4,12),Bt=dt.attributes.position;for(let It=0;It<Bt.count;It+=1){const Kt=(Bt.getY(It)+.24)/.48;Bt.setX(It,Bt.getX(It)*Math.pow(Math.sin(Math.PI*Kt),.65)),Bt.setY(It,Kt*.48),Bt.setZ(It,Math.sin(Kt*Math.PI)*.065-Kt*Kt*.075)}dt.computeVertexNormals();const $t=[2707254,3629639].map(It=>new Ot({color:It,roughness:.78,side:sn})),Yt=new Ot({color:6713426,roughness:.9});for(const[It,Kt,ie,we]of[[0,0,1.28,.04],[-.065,.045,1.02,-.09],[.06,-.045,.82,.1]]){const cn=It+we,xn=.37+ie;Tt.add(Le([It,.36,Kt],[cn,xn,Kt],.014,.007,Yt,12));for(let C=0;C<7;C+=1){const J=C*2.399+It*11,ht=new _t(dt,$t[C%2]);ht.position.set(cn+Math.cos(J)*.055,xn-.1-C%3*.12,Kt+Math.sin(J)*.055),ht.rotation.set(.42+C%2*.32,J,(C%2?-1:1)*(.48+C%3*.13)),ht.scale.setScalar(.82+C%3*.1),ht.castShadow=!0,Tt.add(ht)}}Tt.position.set(12.55,e,M(4.15)),t.add(Tt);const te=Tt.clone(!0);te.position.set(15.1,e,M(3.4)),te.rotation.y=.9,t.add(te);const xe=new Ut,Me=.34,Oe=.34,nn=1.72;xe.add(ut(Me,nn,Oe,.03,n.white,0,nn/2,0,5)),xe.add(B(Me-.05,.06,Oe-.05,n.dark,0,nn-.045,0)),xe.add(B(Me-.16,.1,.012,n.light,0,nn-.28,Oe/2-.002)),xe.add(ut(Me+.01,.03,Oe+.01,.008,n.white,0,.015,0,3)),xe.position.set(16.25,e,M(8.81)),t.add(xe);const li=(It,Kt,ie)=>{t.add(B(It,Kt,.022,v,17.2,ie,M(3.06))),t.add(B(It-.05,Kt-.05,.012,n.linen,17.2,ie,M(3.06)-.012))};li(.26,.32,e+1.6),li(.22,.26,e+1.98),t.add(B(4,.1,.16,v,15.6,i-.11,M(3.38))),t.add(B(3.9,.018,.03,n.light,15.6,i-.05,M(3.24))),t.add(B(.16,.1,4.1,v,17.62,i-.11,M(6.65))),t.add(B(.03,.018,4,n.light,17.76,i-.05,M(6.65)));for(const[It,Kt]of[[16.1,4.9],[17.15,4.9],[16.1,7.2],[17.15,7.2]])t.add(B(.11,.014,.11,n.white,It,i-.007,M(Kt))),t.add(B(.065,.016,.065,n.light,It,i-.01,M(Kt)));const Vn=new Ne({color:16447214,roughness:.95,transparent:!0,opacity:.34,side:sn,depthWrite:!1,sheen:.4,sheenColor:new jt(16777215)}),so=(It,Kt,ie,we,cn)=>{const xn=new Ln(It,Kt,72,1),C=xn.attributes.position;for(let ht=0;ht<C.count;ht+=1)C.setZ(ht,Math.sin((C.getX(ht)/It+.5)*Math.PI*2*we)*cn);xn.computeVertexNormals();const J=new _t(xn,ie);return J.castShadow=!1,J.receiveShadow=!1,J},Zi=i-.04-(e+.63),oo=so(3.5,Zi,Vn,10,.035);oo.position.set(15.75,e+.63+Zi/2,M(3.13)),t.add(oo);const $i=i-.04-(e+.02),vs=so(4.1,$i,Vn,11,.035);vs.rotation.y=Math.PI/2,vs.position.set(17.85,e+.02+$i/2,M(6.65)),t.add(vs);const di=new Ut;di.add(bt(.025,.34,n.dark,0,.24,0,20)),di.add(bt(.12,.12,v,0,0,0,32)),di.add(bt(.1,.045,n.light,0,-.08,0,32));for(let It=0;It<3;It+=1){const Kt=new Ut;Kt.rotation.y=It*Math.PI*2/3+.18;const ie=ut(.92,.025,.17,.04,v,.53,.015,0,3);ie.rotation.x=.1,Kt.add(ie),di.add(Kt)}di.position.set(15.2,ue-.43,M(5.8)),t.add(di)}function tv(n,t,e){W_(n,t,17.45,9.65,e,-Math.PI/2);const i=new Ut;i.add(B(.6,.55,.5,n.white,0,.275,0)),i.add(B(.5,.02,.4,n.metal,0,.56,0)),i.position.set(17.3,e,M(10.4)),i.rotation.y=-.35,t.add(i);const s=e+2.15,o=ue-r(14);t.add(B(2.6,.04,.04,n.metal,15.6,s,M(12.9)));for(const a of[14.4,16.8]){const c=o-s;t.add(B(.035,c,.035,n.metal,a,s+c/2,M(12.9)))}}function ev(n){const t=new Ut;t.name="InteriorFloor1",Cl(t,n,0,{bathroomDrop:!0,serviceRoom:!0,foundation:!0,northAnteroom:!0}),dh(n,t,0),hh(n,t,0),A_(n,t,0),ge(t,e=>(R_(n,e,6.84,6.09,0),xr(e,6.84,.79,M(6.09),.95,.9,2.45)),{name:"堂屋 · 条案",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 圆材腿",desc:"西侧条案，案上设茶席。"}),ge(t,e=>(P_(n,e,5.44,6.09,0),xr(e,5.44,1,M(6.09),.36,2.1,2.05)),{name:"堂屋 · 茶叶茶具陈列架",room:"堂屋",floor:"一层",material:"浅胡桃细木 / 青瓷茶具",desc:"西墙博古架，下柜收纳茶叶，上部错落格子陈列茶壶、盖碗、茶杯与茶饼。"}),ge(t,e=>(D_(e,9.17,7.15,0),xr(e,9.17,.04,M(7.15),3.1,.12,4)),{name:"堂屋 · 手工织毯",room:"堂屋",floor:"一层",material:"织毯 / 羊毛混纺",desc:"堂屋中央地毯，带传统回字纹边框。"}),ge(t,e=>(L_(n,e,9.17,8.8,0),xr(e,9.17,.8,M(8.8),2.15,1.7,.5)),{name:"堂屋 · 神案",room:"堂屋",floor:"一层",material:"深红胡桃 / 铜拉手",desc:"北墙正中供桌，五抽屉配两侧雕花柜。"}),t.add(oe(I_(n,11,8.35,0),{name:"堂屋 · 松树盆景",room:"堂屋",floor:"一层",material:"松柏 / 石盆",desc:"神案前东侧的松柏盆景，与条案相呼应。"})),ge(t,e=>U_(n,e,r(660),r(220),0),{name:"堂屋 · 麻将桌",room:"堂屋",floor:"一层",material:"细木桌面 / 塑料牌",desc:"45° 摆位方桌，四周配四把矮凳与牌墙。"}),O_(n,t,0),ge(t,e=>C_(n,e,16.98,8.0765,0),{name:"客厅 · 燃木壁炉",room:"客厅",floor:"一层",material:"钢制炉体 / 石砌炉床",desc:"1.6m 长边东西向摆放，北距客厅北墙 0.65m，炉口朝南面向沙发，火苗循环动画。"});for(const[e,i,s,o]of[[16.55,8.85,0,"北一"],[17.4,8.85,0,"北二"],[16.55,7.3,Math.PI,"南一"],[17.4,7.3,Math.PI,"南二"]])t.add(oe(F_(n,e,i,0,s),{name:`客厅 · 木方凳（${o}）`,room:"客厅",floor:"一层",material:"实木方座 / 木靠背",desc:"炉边方凳，带靠背，面向壁炉围坐。"}));return t.add(oe(Ar(n,2.85,1.85,0,Math.PI/2),{name:"西南卧室 · 双人床",room:"西南卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(oe(zi(n,1.9,2.95,0),{name:"西南卧室 · 床头柜 A",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),t.add(oe(zi(n,1.9,.75,0),{name:"西南卧室 · 床头柜 B",room:"西南卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜，台面带铜圈台灯底座。"})),ge(t,e=>rs(n,e,2.8,3.7,0,2.1,0),{name:"西南卧室 · 通高衣柜",room:"西南卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿北墙布置，深 0.58m 通高收纳。"}),t.add(oe(Ar(n,1.65,7.85,0,0),{name:"西中卧室 · 双人床",room:"西中卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠北墙，双床头柜夹床两侧。"})),t.add(oe(zi(n,.4,8.85,0),{name:"西中卧室 · 床头柜 A",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(oe(zi(n,2.85,8.85,0),{name:"西中卧室 · 床头柜 B",room:"西中卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),ge(t,e=>rs(n,e,3.42,8.15,0,1.6,-Math.PI/2),{name:"西中卧室 · 沿墙衣柜",room:"西中卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿东墙布置，避让房门洞。"}),t.add(oe(Ar(n,2.8,11.45,0,Math.PI/2),{name:"西北卧室 · 双人床",room:"西北卧室",floor:"一层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(oe(zi(n,1.9,12.55,0),{name:"西北卧室 · 床头柜 A",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(oe(zi(n,1.9,10.35,0),{name:"西北卧室 · 床头柜 B",room:"西北卧室",floor:"一层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),ge(t,e=>rs(n,e,2.8,9.6,0,2.1,Math.PI),{name:"西北卧室 · 通高衣柜",room:"西北卧室",floor:"一层",material:"实木门板 / 黄铜拉手",desc:"沿南墙布置，深 0.58m 通高收纳。"}),ge(t,e=>z_(n,e,-r(5)),{name:"一层 · 整体厨房",room:"厨房",floor:"一层",material:"白色烤漆柜门 / 不锈钢台面",desc:"L 型操作台，含水槽、灶台、油烟机、冰箱与微波炉。"}),ge(t,e=>B_(n,e,-r(40)),{name:"一层 · 主卫洁具",room:"卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),ge(t,e=>uh(n,e,-r(40)),{name:"一层 · 北卫洁具",room:"北卫生间",floor:"一层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),ge(t,e=>j_(n,e),{name:"一层 · 储藏与盥洗",room:"储藏 / 盥洗",floor:"一层",material:"木质货架 / 洗衣机 / 陶瓷盆",desc:"梯下储藏室货架、储间门，盥洗区洗衣机与洗手台。"}),ge(t,e=>Z_(n,e),{name:"一层 · 双跑楼梯",room:"楼梯间",floor:"一层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"西下东上的双跑楼梯，下跑 10 级、上跑 14 级，踏面与室内木地板同色。"}),ge(t,e=>K_(n,e,0),{name:"门厅 · 鞋柜与换鞋凳",room:"门厅",floor:"一层",material:"木质柜体 / 软包凳面",desc:"入口鞋柜配软包换鞋凳，台面点缀花器。"}),ge(t,e=>J_(n,e),{name:"天井 · 庭院景",room:"露天天井",floor:"一层",material:"石砌花池 / 压水井 / 水泵 / 无塔供水器 / 不锈钢水槽",desc:"石砌绿化带、压水井-水泵-1吨无塔供水器给排水组、贴墙厨房粗洗平台。"}),fh(t,n,pe),t}function nv(n){const t=new Ut;t.name="InteriorFloor2",Cl(t,n,pe,{stairOpening:!0,bathroomDrop:!0,serviceRoom:!0,southBalcony:!0}),zr(t,n.floor,ae[5],r(982),me.F,r(931),pe),dh(n,t,pe,r(366)),hh(n,t,pe),zr(t,n.tile,r(800),r(1312),r(172),r(442),pe-r(10)),ge(t,i=>H_(n,i,pe),{name:"二层 · 台球桌",room:"二层起居室",floor:"二层",material:"木质柜体 / 绒面台呢",desc:"起居室中央台球桌，配球架与球杆。"}),ge(t,i=>Y_(n,i,pe),{name:"家庭厅 · 点歌机",room:"家庭厅",floor:"二层",material:"深色柜体 / 钢化触控屏 / 无线麦克风",desc:"推拉门东侧墙垛前的落地点歌台，斜屏朝北面向家庭厅，前方托板放两支无线麦。"}),ge(t,i=>V_(n,i,pe),{name:"家庭厅 · 投影幕布",room:"家庭厅",floor:"二层",material:"白塑幕面 / 深色电动幕盒",desc:"台球桌以西的西墙内表面，120 英寸 16:9 画框幕，幕面朝东正对台球桌。"}),ge(t,i=>G_(n,i),{name:"家庭厅 · 投影机",room:"家庭厅",floor:"二层",material:"深色机身 / 玻璃镜头 / 金属吊架",desc:"幕布以东 5m 的天花板吊装投影机，镜头朝西略下仰对准幕面中心。"}),ge(t,i=>Q_(n,i,pe),{name:"二层 · 一体化木作",room:"二层起居室",floor:"二层",material:"浅橡木一体成型",desc:"东墙高柜 → 南窗卧榻 → 西端直角书桌的 U 型一体木作。"}),ge(t,i=>tv(n,i,pe-r(5)),{name:"二层 · 洗衣区",room:"二层起居室",floor:"二层",material:"不锈钢洗衣机 / 石材洗衣盆",desc:"洗衣机、洗衣盆与吊杆晾衣区。"});const e=[{label:"二层西南卧室",bedZ:2,nsA:3.18,nsB:.82},{label:"二层西北卧室",bedZ:11.1,nsA:12.28,nsB:9.92}];for(const i of e)t.add(oe(Ar(n,2.85,i.bedZ,pe,Math.PI/2),{name:`${i.label} · 双人床`,room:i.label,floor:"二层",material:"实木床架 / 亚麻软包",desc:"床头靠西墙，双床头柜夹床两侧。"})),t.add(oe(zi(n,2,i.nsA,pe),{name:`${i.label} · 床头柜 A`,room:i.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"})),t.add(oe(zi(n,2,i.nsB,pe),{name:`${i.label} · 床头柜 B`,room:i.label,floor:"二层",material:"实木 / 黄铜拉手",desc:"双抽屉床头柜。"}));return ge(t,i=>rs(n,i,7.51,2.25,pe,3.9,-Math.PI/2),{name:"衣帽间10㎡ · 东墙通长衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿东墙通长布置，柜门朝西，深 0.58m 通高收纳。"}),ge(t,i=>rs(n,i,5.63,1.35,pe,2.2,Math.PI/2),{name:"衣帽间10㎡ · 西墙衣柜",room:"衣帽间10㎡",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿西墙内表面布置，北端齐门洞南沿、南端抵南墙内表面，柜门朝东，深 0.58m。"}),ge(t,i=>{const s=pe,o=6.28,a=4.06;i.add(ut(1.5,.04,.5,.008,n.wood,o,s+.75,M(a),2));for(const d of[-.73,.73])i.add(B(.04,.73,.46,n.wood,o+d,s+.365,M(a+.01)));i.add(B(.46,.66,.44,n.wood,o,s+.36,M(a+.02)));for(let d=0;d<3;d+=1){const l=s+.14+d*.2;i.add(B(.42,.18,.012,n.dark,o,l,M(a-.205))),i.add(B(.12,.014,.02,n.brass,o,l-.045,M(a-.215)))}const c=B(.92,.92,.008,n.glass,o,s+1.34,M(4.288));c.castShadow=!1,i.add(c);for(const d of[.87,1.81])i.add(B(.99,.03,.02,n.brass,o,s+d,M(4.27)));for(const d of[-.47,.47])i.add(B(.03,.97,.02,n.brass,o+d,s+1.34,M(4.27)));i.add(ut(.42,.07,.36,.03,n.linen,o,s+.45,M(3.44),3));for(const[d,l]of[[-.17,-.13],[.17,-.13],[-.17,.13],[.17,.13]])i.add(B(.035,.42,.035,n.wood,o+d,s+.21,M(3.44+l)))},{name:"衣帽间10㎡ · 北墙梳妆台",room:"衣帽间10㎡",floor:"二层",material:"浅木台面 / 黄铜边框镜 / 软包凳",desc:"贴北墙 1.5m 梳妆台，三抽柜、镜面与梳妆凳。"}),ge(t,i=>rs(n,i,2.1,6.33,pe,3.6,Math.PI),{name:"衣帽间 · 南墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿南墙通长布置，深 0.58m 通高收纳。"}),ge(t,i=>rs(n,i,1.3,8.81,pe,2,0),{name:"衣帽间 · 北墙通长衣柜",room:"衣帽间",floor:"二层",material:"实木门板 / 黄铜拉手",desc:"沿北墙西段布置，深 0.58m 通高收纳。"}),ge(t,i=>{const s=pe,o=3.05,a=8.86;i.add(ut(1.5,.04,.5,.008,n.wood,o,s+.75,M(a),2));for(const d of[-.73,.73])i.add(B(.04,.73,.46,n.wood,o+d,s+.365,M(a+.01)));i.add(B(.46,.66,.44,n.wood,o,s+.36,M(a+.02)));for(let d=0;d<3;d+=1){const l=s+.14+d*.2;i.add(B(.42,.18,.012,n.dark,o,l,M(a-.205))),i.add(B(.12,.014,.02,n.brass,o,l-.045,M(a-.215)))}const c=B(.92,.92,.008,n.glass,o,s+1.34,M(9.088));c.castShadow=!1,i.add(c);for(const d of[.87,1.81])i.add(B(.99,.03,.02,n.brass,o,s+d,M(9.07)));for(const d of[-.47,.47])i.add(B(.03,.97,.02,n.brass,o+d,s+1.34,M(9.07)));i.add(ut(.42,.07,.36,.03,n.linen,o,s+.45,M(8.24),3));for(const[d,l]of[[-.17,-.13],[.17,-.13],[-.17,.13],[.17,.13]])i.add(B(.035,.42,.035,n.wood,o+d,s+.21,M(8.24+l)))},{name:"衣帽间 · 北墙梳妆台",room:"衣帽间",floor:"二层",material:"浅木台面 / 黄铜边框镜 / 软包凳",desc:"贴北墙 1.5m 梳妆台，三抽柜、镜面与梳妆凳。"}),ge(t,i=>k_(n,i,pe-r(40)),{name:"二层 · 主卫洁具",room:"二层卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"蹲便器与洗手台。"}),ge(t,i=>uh(n,i,pe-r(40)),{name:"二层 · 北卫洁具",room:"二层北卫生间",floor:"二层",material:"陶瓷洁具 / 不锈钢龙头",desc:"立柱盆、坐便器与淋浴区。"}),ge(t,i=>lh(n,i,pe,ue-pe),{name:"二层 · 双跑楼梯",room:"楼梯间",floor:"二层",material:"木地板踏步 / 石材斜梁 / 黄铜栏杆",desc:"上跑 14 级通往阁楼，下跑 10 级回至一层，踏面与室内木地板同色。"}),fh(t,n,ue),t}function iv(n){const t=new Ut;t.name="InteriorAttic",Cl(t,n,ue,{stairOpening:!0}),zr(t,n.floor,ae[5],r(982),me.F,r(931),ue);const e=(L,$,pt,Rt)=>oe(L,{name:$,room:"阁楼",floor:"阁楼",material:pt,desc:Rt});t.add(e(be([r(522),r(985),M(r(922))],[r(522),Te+r(66.5),M(r(1312))],r(12),n.wood),"阁楼 · 木梁 · 轴线④斜梁（x5.22）","木梁 120×120","南北向斜梁（已修正）：z9.22 顶标高 9.850（落 F 线屋脊）→ z13.12 顶标高 8.015（接轴线④隔墙北段）。")),t.add(e(be([r(162),r(735),M(r(402))],[r(162),r(985),M(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线②斜梁（x1.62）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(be([r(792),r(735),M(r(402))],[r(792),r(985),M(r(922))],r(12),n.wood),"阁楼 · 木梁 · 斜梁 x7.92","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(be([r(1312),r(735),M(r(402))],[r(1312),r(985),M(r(922))],r(12),n.wood),"阁楼 · 木梁 · 轴线⑦斜梁（x13.12）","木梁 120×120","南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(B(r(36),r(190),r(36),n.wood,r(477),ue+r(95),M(r(327))),"阁楼 · 柱 · 中柱①（x4.77，z3.27）","木方柱 360×360","方柱：中心 x4.77 / z3.27，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(B(r(36),r(190),r(36),n.wood,r(477),ue+r(95),M(r(717))),"阁楼 · 柱 · 中柱②（x4.77，z7.17）","木方柱 360×360","方柱：中心 x4.77 / z7.17，底标高 7.050，顶标高 8.950，柱高 1.90m。")),t.add(e(be([r(477),r(895),M(r(717))],[r(477),r(985),M(r(922))],r(12),n.wood),"阁楼 · 木梁 · 中柱斜梁（x4.77）","木梁 120×120","南北向斜梁：z7.17 顶标高 8.950（落柱顶）→ z9.22 顶标高 9.850（落屋脊高度）。")),t.add(e(be([r(477),r(895),M(r(327))],[r(477),r(895),M(r(717))],r(12),n.wood),"阁楼 · 木梁 · 中柱水平连梁（x4.77）","木梁 120×120","水平连梁：连接 z3.27 与 z7.17 柱顶，顶标高 8.950。")),t.add(e(be([r(477),r(895),M(r(717))],[r(792),r(735),M(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁①","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x7.92，z4.02）顶标高 7.350。")),t.add(e(be([r(477),r(895),M(r(717))],[r(162),r(735),M(r(402))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁②","木梁 120×120","对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x1.62，z4.02）顶标高 7.350。")),t.add(e(be([r(477),r(895),M(r(327))],[r(792),r(735),M(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁③","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x7.92，z0.12）顶标高 7.350。")),t.add(e(be([r(477),r(895),M(r(327))],[r(162),r(735),M(r(12))],r(12),n.wood),"阁楼 · 木梁 · 对角斜梁④","木梁 120×120","对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x1.62，z0.12）顶标高 7.350。"));const i=r(60),s=r(8);let o=0;for(let L=ye+i/2;L<Pn;L+=i){const $=r(792),pt=r(1312),R=zn(L)+s/2;o+=1;const b=be([$,R,M(L)],[pt,R,M(L)],s,n.wood);t.add(e(b,`阁楼 · 檩条 · 主南坡（第${o}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`主南坡东西向檩条第 ${o} 根：架于斜梁x7.92与轴线⑦斜梁x13.12之间，planZ=${L.toFixed(2)}，截面 80×80mm，南北间距 550mm，层次瓦面>檩条>斜梁。`))}const a=L=>Te+(r(895)-Te)*(L-ye)/(r(717)-ye);let c=0;for(let L=ye+i/2;L<r(717);L+=i){const $=r(1194)-L,pt=r(792),R=a(L)+s/2;c+=1;const b=be([$,R,M(L)],[pt,R,M(L)],s,n.wood);t.add(e(b,`阁楼 · 檩条 · 四坡北坡（第${c}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`四坡北坡东西向檩条第 ${c} 根：西端落对角斜梁①（x=${$.toFixed(2)}），东端落斜梁x7.92，planZ=${L.toFixed(2)}，截面 80×80mm，沿 z 间距 550mm。`))}const d=L=>Te+(r(895)-Te)*(L-r(12))/(r(327)-r(12));let l=0;for(let L=r(12)+i/2;L<r(327);L+=i){const $=r(162)+(r(477)-r(162))*(L-r(12))/(r(327)-r(12)),pt=r(792)-(r(792)-r(477))*(L-r(12))/(r(327)-r(12)),R=d(L)+s/2;l+=1;const b=be([$,R,M(L)],[pt,R,M(L)],s,n.wood);t.add(e(b,`阁楼 · 檩条 · 四坡南坡（第${l}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`四坡南坡东西向檩条第 ${l} 根：架于对角斜梁④与对角斜梁③之间三角区，planZ=${L.toFixed(2)}，截面 80×80mm。`))}const h=r(8),u=r(60);let f=0;for(let L=r(477)+u;L<r(792);L+=u){const pt=r(895)-r(160)*(L-r(477))/r(315)+r(6)+h/2,Rt=r(804)-L,R=r(1194)-L;f+=1;const b=be([L,pt,M(Rt)],[L,pt,M(R)],h,n.wood);t.add(e(b,`阁楼 · 檩条 · 对角梁①~③南北向（第${f}根，x${L.toFixed(2)}）`,"檩条 80×80 方木",`对角梁①~③之间南北向檩条第 ${f} 根：planX=${L.toFixed(2)}，南端落对角斜梁③（planZ=${Rt.toFixed(2)}），北端落对角斜梁①（planZ=${R.toFixed(2)}），截面 80×80mm，沿 x 间距 550mm。`))}const p=L=>r(895)+(Fr-r(895))*(L-r(717))/(Pn-r(717));let g=0;for(let L=r(717)+i/2;L<Pn;L+=i){const pt=p(L)+s/2;g+=1;const Rt=be([r(477),pt,M(L)],[r(792),pt,M(L)],s,n.wood);t.add(e(Rt,`阁楼 · 檩条 · 中柱~x7.92 过渡段（第${g}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`中柱斜梁x4.77~斜梁x7.92 间过渡段东西向檩条第 ${g} 根：planZ=${L.toFixed(2)}，x=4.77~7.92 等宽，截面 80×80mm，间距 550mm。`))}let v=0;for(let L=r(402)+i/2;L<r(922);L+=i){const $=Te+(r(985)-Te)*(L-r(402))/(r(922)-r(402));v+=1;const pt=be([r(12),$+s/2,M(L)],[r(162),$+s/2,M(L)],s,n.wood);t.add(e(pt,`阁楼 · 檩条 · 西山墙~轴线②南坡（第${v}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`西山墙x0.12~轴线②斜梁x1.62 南坡东西向檩条第 ${v} 根：planZ=${L.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}const _=r(985),m=Te+r(66.5),x=r(922),w=r(1312),y=L=>_-(_-m)*(L-x)/(w-x);let P=0;for(let L=r(922)+i/2;L<r(1312);L+=i){const $=y(L);P+=1;const pt=be([r(162),$+s/2,M(L)],[r(522),$+s/2,M(L)],s,n.wood);t.add(e(pt,`阁楼 · 檩条 · 轴线②~④北坡（第${P}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`轴线②山墙x1.62~轴线④斜梁x5.22 北坡东西向檩条第 ${P} 根：planZ=${L.toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`))}const T=L=>r(987)-r(250)*(L-r(922))/r(520);let A=0;for(let L=r(922)+i/2;L<r(1312);L+=i){const $=y(L),pt=T(L);A+=1;const Rt=be([r(522),$+s/2,M(L)],[r(712),pt+s/2,M(L)],s,n.wood);t.add(e(Rt,`阁楼 · 檩条 · 轴线④~③北坡（第${A}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`轴线④斜梁x5.22~轴线③隔墙x7.12 北坡东西向檩条第 ${A} 根：planZ=${L.toFixed(2)}，西端落斜梁顶，东端落隔墙顶，截面 80×80mm，间距 550mm。`))}let I=0;for(let L=r(922)+i/2;L<r(1442);L+=i){const $=r(985)-r(250)*(L-r(922))/r(520);I+=1;const pt=be([r(712),$+s/2,M(L)],[r(1024),$+s/2,M(L)],s,n.wood);t.add(e(pt,`阁楼 · 檩条 · 轴线③~⑥北坡（第${I}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`轴线③隔墙x7.12~x10.24 北坡东西向檩条第 ${I} 根：planZ=${L.toFixed(2)}，两端落隔墙顶，截面 80×80mm，间距 550mm，东端加长至 x10.24。`))}let E=0;for(let L=r(922)+i/2;L<r(1442);L+=i){const $=r(985)-r(250)*(L-r(922))/r(520);E+=1;const pt=be([r(1287),$+s/2,M(L)],[r(1817),$+s/2,M(L)],s,n.wood);t.add(e(pt,`阁楼 · 檩条 · 轴线⑦~东山墙北坡（第${E}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`轴线⑦~东山墙北坡东西向檩条第 ${E} 根：西端加长至 x12.87，东端缩短至 x18.17，截面 80×80mm，间距 550mm。`))}const S=[{z:r(1090),name:"阁楼 · 设备箱 · 设备箱①（z10.90）"},{z:r(660),name:"阁楼 · 设备箱 · 设备箱②（z6.60）"}];for(const L of S){const $=new Ut;$.name=L.name,$.add(B(r(60),r(60),r(60),n.metal,r(432),ue+r(30),M(L.z))),$.add(B(r(66),r(4),r(66),n.dark,r(432),ue+r(62),M(L.z))),t.add(e($,L.name,"金属设备箱",`阁楼设备箱：中心 x4.32 / z${L.z===r(1090)?"10.90":"6.60"}，含 600×600 金属箱体与顶板。`))}const D=r(60),O=r(8),U=r(1312),z=r(1817);let H=0;for(let L=ye+D/2;L<Pn;L+=D){const $=zn(L)+O/2;H+=1;const pt=be([U,$,M(L)],[z,$,M(L)],O,n.wood);t.add(e(pt,`阁楼 · 檩条 · 南坡东段（第${H}根，z${L.toFixed(2)}）`,"檩条 80×80 方木",`南坡东段东西向檩条第 ${H} 根：架于轴线⑦斜梁（x13.12）与东山墙以西 x18.17 之间，底面紧贴斜梁顶，中心 z=${L.toFixed(2)}m，截面 80×80mm，南北间距 550mm。`))}const V=r(38),j=r(8),Z=r(1.7),tt=U,Mt=z,lt=Math.floor((Mt-tt)/V);let St=0;for(let L=1;L<=lt;L+=1){const $=tt+L*V,pt=ye,Rt=zn(pt)+O+Z/2,R=Pn,b=zn(R)+O+Z/2;St+=1;const X=be([$,Rt,M(pt)],[$,b,M(R)],j,n.wood,Z);t.add(e(X,`阁楼 · 顺水条 · 南坡东段（第${St}根，x=${$.toFixed(2)}）`,"顺水条 80×17mm",`南坡东段南北向顺水条第 ${St} 根：x=${$.toFixed(2)}m，z=4.02~9.22，截面 80×17mm，间距 380mm，钉于檩条顶面。`))}const ft=r(37),Ct=r(3),Ft=r(2),nt=tt,it=Mt+r(11);let At=0;for(let L=ye+ft/2;L<Pn;L+=ft){const $=zn(L)+O+Z+Ft/2;At+=1;const pt=be([nt,$,M(L)],[it,$,M(L)],Ct,n.wood,Ft);t.add(e(pt,`阁楼 · 挂瓦条 · 南坡东段（第${At}根，z=${L.toFixed(2)}）`,"挂瓦条 30×20mm",`南坡东段东西向挂瓦条第 ${At} 根：z=${L.toFixed(2)}m，x13.12~18.28，截面 30×20mm，南北间距 370mm，钉于顺水条顶面。`))}const rt=r(30),Q=r(40),Dt=r(1),Wt=r(34),N=r(26),mt=nt,st=it,ot=L=>zn(L)+O+Z+Ft,k=new Ut;k.name="阁楼 · 瓦片 · 南坡东段";const Y={rows:0,cols:0};for(let L=ye+Wt/2;L<Pn;L+=Wt){Y.rows+=1;const $=L-Q/2,pt=L+Q/2,Rt=ot($),R=ot(pt);for(let b=mt+N/2;b<st;b+=N){Y.cols+=1;const X=be([b,Rt,M($)],[b,R,M(pt)],rt,n.wood,Dt);k.add(X)}}return t.add(e(k,"阁楼 · 瓦片 · 南坡东段","青瓦 300×400×10mm",`南坡东段屋面瓦片：${Y.rows} 行 × ${Math.max(1,Math.floor((st-mt)/N))} 列，单片 300×400mm（沿坡度），厚 10mm，南北搭接 60mm，东西搭接 40mm，钉于挂瓦条顶面。`)),t}function sv(n){const t=E_(n),e=ev(t),i=nv(t),s=iv(t);return{floor1:e,floor2:i,attic:s,lighting:{material:t.light,lamps:[...e.userData.lamps||[],...i.userData.lamps||[]]}}}const ov=[{id:"E1",dir:"x",at:r(12),from:r(162),to:r(800),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)},{code:"C1227",from:r(597),to:r(717),sill:r(45),head:r(315),room:"堂屋"}]},{id:"E2",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"C1527",from:r(572),to:r(722),sill:r(45),head:r(315)},{code:"FDM1833",from:r(827),to:r(1007),sill:0,head:r(330),kind:"insulated"},{code:"C1527",from:r(1107),to:r(1257),sill:r(45),head:r(315)}]},{id:"E3",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3027",from:r(1402),to:r(1702),sill:r(45),head:r(315)}]},{id:"E4",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0921",from:r(447),to:r(537),sill:r(105),head:r(315)},{code:"C2127",from:r(652),to:r(862),sill:r(45),head:r(315)}]},{id:"E5a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"E5b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"E6",dir:"z",at:r(1792),from:r(292),to:r(1444),t:r(24),openings:[{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]},{id:"E7a",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0921",from:r(572),to:r(662),sill:r(105),head:r(315)},{code:"C1518",from:r(772),to:r(922),sill:r(265),head:r(375),kind:"opening",room:"楼梯间"}]},{id:"E7b",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"E8",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2127",from:r(237),to:r(447),sill:r(45),head:r(315)}]},{id:"E9",dir:"z",at:r(800),from:r(0),to:r(280),t:r(24),openings:[]},{id:"E9b",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"E10a",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1515",from:r(994),to:r(1144),sill:r(90),head:r(240)}]},{id:"E10b",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"M0922",from:r(954),to:r(1044),sill:0,head:r(220),kind:"securitydoor"},{code:"C1821",from:r(1107),to:r(1287),sill:r(105),head:r(315)}]}],rv=[{id:"I1",dir:"z",at:r(372),from:r(402),to:r(922),t:r(24),openings:[{code:"M0822",from:r(424),to:r(504),sill:0,head:r(220)},{code:"M0922",from:r(614),to:r(704),sill:0,head:r(220)}]},{id:"I2",dir:"x",at:r(402),from:r(12),to:r(372),t:r(12),openings:[]},{id:"I3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I4",dir:"x",at:r(922),from:r(12),to:r(522),t:r(12),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220)}]},{id:"I5",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(12),openings:[{code:"洞口",from:r(790),to:r(910),sill:0,head:r(220),kind:"opening"}]},{id:"I7a",dir:"x",at:r(922),from:r(522),to:r(982),t:r(12),openings:[{code:"洞口",from:r(534),to:r(654),sill:0,head:r(220)}]},{id:"I7b",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(12),openings:[{code:"C1821",from:r(1057),to:r(1237),sill:r(105),head:r(315)}]},{id:"I7c",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(12),openings:[{code:"M1822",from:r(1372),to:r(1552),sill:0,head:r(220),kind:"glassdoor"}]},{id:"I8a",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[{code:"洞口",from:r(928),to:r(1046),sill:0,head:r(220),kind:"opening"}]},{id:"I8c",dir:"x",at:r(1242),from:r(522),to:r(712),t:r(12),openings:[{code:"M0822",from:r(615),to:r(695),sill:0,head:r(220)}]}],av=[{id:"F2-S",dir:"x",at:r(12),from:r(162),to:r(792),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)},{code:"C1218",from:r(597),to:r(717),sill:r(30),head:r(270)}]},{id:"F2-W1",dir:"z",at:r(12),from:r(402),to:r(922),t:r(24),openings:[{code:"C0918",from:r(447),to:r(537),sill:r(90),head:r(270)},{code:"C2124",from:r(652),to:r(862),sill:r(30),head:r(270)}]},{id:"F2-W2a",dir:"z",at:r(162),from:r(0),to:r(402),t:r(24),openings:[]},{id:"F2-W2b",dir:"z",at:r(162),from:r(922),to:r(1312),t:r(24),openings:[]},{id:"F2-N1",dir:"x",at:r(1312),from:r(162),to:r(522),t:r(24),openings:[{code:"C2124",from:r(237),to:r(447),sill:r(30),head:r(270)}]},{id:"F2-N2",dir:"x",at:r(1432),from:r(522),to:r(982),t:r(24),openings:[{code:"C0918",from:r(572),to:r(662),sill:r(90),head:r(270)},{code:"C1518",from:r(772),to:r(922),sill:-r(110),head:r(130),room:"楼梯间"}]},{id:"F2-N3",dir:"x",at:r(1432),from:r(1312),to:r(1804),t:r(24),openings:[]},{id:"F2-E",dir:"z",at:r(1792),from:r(292),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-SE",dir:"x",at:r(292),from:r(1312),to:r(1804),t:r(24),openings:[{code:"C3024",from:r(1402),to:r(1702),sill:r(30),head:r(270)}]},{id:"F2-SW",dir:"z",at:r(1312),from:r(292),to:r(442),t:r(24),openings:[]},{id:"F2-T",dir:"x",at:r(442),from:r(522),to:r(1312),t:r(24),openings:[{code:"M3027",from:r(902),to:r(1202),sill:0,head:r(270),kind:"slider"}]},{id:"F2-TW",dir:"z",at:r(792),from:r(0),to:r(442),t:r(24),openings:[]},{id:"F2-CW",dir:"z",at:r(982),from:r(922),to:r(1432),t:r(24),openings:[]},{id:"F2-CE",dir:"z",at:r(1312),from:r(922),to:r(1432),t:r(24),openings:[{code:"C1818",from:r(1107),to:r(1287),sill:r(90),head:r(270)}]},{id:"F2-C",dir:"x",at:r(922),from:r(982),to:r(1312),t:r(24),openings:[{code:"C1818",from:r(1057),to:r(1237),sill:r(90),head:r(270)}]},{id:"F2-BS",dir:"x",at:r(922),from:r(522),to:r(712),t:r(24),openings:[]},{id:"F2-LN",dir:"x",at:r(922),from:r(1312),to:r(1804),t:r(24),openings:[{code:"M0922",from:r(1312),to:r(1402),sill:0,head:r(220)}]}],cv=[{id:"J4",dir:"z",at:r(522),from:r(0),to:r(1444),t:r(24),openings:[{code:"洞口",from:r(247),to:r(367),sill:0,head:r(220),kind:"opening"},{code:"M0922",from:r(430),to:r(556),sill:0,head:r(220),kind:"opening"},{code:"洞口",from:r(960),to:r(1040),sill:0,head:r(220),kind:"opening"}]},{id:"J1",dir:"x",at:r(402),from:r(12),to:r(384),t:r(24),openings:[]},{id:"J1b",dir:"z",at:r(264),from:r(414),to:r(580),t:r(12),openings:[{code:"M0822",from:r(496),to:r(576),sill:0,head:r(220)}]},{id:"J2b",dir:"z",at:r(372),from:r(414),to:r(454),t:r(24),openings:[]},{id:"J2c",dir:"x",at:r(442),from:r(384),to:r(510),t:r(24),openings:[{code:"M0922",from:r(410),to:r(500),sill:0,head:r(220),kind:"door"}]},{id:"J3",dir:"x",at:r(592),from:r(12),to:r(522),t:r(24),openings:[{code:"M0922",from:r(412),to:r(502),sill:0,head:r(220)}]},{id:"J5",dir:"x",at:r(922),from:r(12),to:r(522),t:r(24),openings:[{code:"洞口",from:r(380),to:r(500),sill:0,head:r(220),kind:"opening"}]},{id:"J6",dir:"z",at:r(712),from:r(922),to:r(1432),t:r(12),openings:[]},{id:"J8",dir:"x",at:r(922),from:r(712),to:r(982),t:r(12),openings:[{code:"洞口",from:r(716),to:r(978),sill:0,head:r(220),kind:"opening"}]}],lv={E1:"门厅",E2:"堂屋",E3:"客厅",E4:"西南卫生间",E5a:"卧室",E5b:"卧室",E6:"厨房",E7a:"北卫生间",E7b:"厨房",E8:"卧室",E9:"门厅",E9b:"门廊",E10a:"天井",E10b:"厨房",I1:"卫生间",I2:"卫生间",I3:"卧室",I4:"西北卧室",I5:"堂屋",I7a:"堂屋",I7b:"堂屋",I7c:"堂屋",I8a:"楼梯间",I8c:"北卫生间","F2-S":"西南卧室","F2-W1":"西卫生间","F2-W2a":"卧室","F2-W2b":"卧室","F2-N1":"西北卧室","F2-N2":"北卫生间","F2-N3":"洗衣区","F2-E":"洗衣区","F2-SE":"客厅","F2-SW":"客厅","F2-T":"家庭厅","F2-TW":"衣帽间","F2-CW":"天井","F2-CE":"洗衣区","F2-C":"家庭厅","F2-BS":"北卫生间","F2-LN":"客厅",J4:"家庭厅",J1:"西卫生间",J1b:"西卫生间",J2b:"西卫生间",J2c:"盥洗区",J3:"衣帽间",J5:"衣帽间",J6:"北卫生间",J8:"家庭厅"};function zt(n,t,e,i,s=0,o=0,a=0){const c=new _t(new _n(n,t,e),i);return c.position.set(s,o,a),c.castShadow=!0,c.receiveShadow=!0,c}function Rn(n,t,e,i,s=e){const o=new F(...n),a=new F(...t),c=a.clone().sub(o),d=zt(e,c.length(),s,i);return d.position.copy(o.add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),d}function Qn(n,t,e,i,s=16){const o=new F(...n),a=new F(...t),c=a.clone().sub(o),d=new _t(new Ae(e,e,c.length(),s),i);return d.position.copy(o.clone().add(a).multiplyScalar(.5)),d.quaternion.setFromUnitVectors(new F(0,1,0),c.clone().normalize()),d.castShadow=!0,d.receiveShadow=!0,d}function dv(n,t=12597547){const e=new Ut,i=.335,s=n.dark,o=n.metal,a=new Ot({color:t,roughness:.35,metalness:.55}),c=new Ot({color:1710618,roughness:.6}),d=x=>{const w=new Ut;w.add(new _t(new ke(i,.032,14,28),s)),w.add(new _t(new ke(i-.035,.01,10,28),o));for(let y=0;y<7;y+=1){const P=new _t(new Ae(.004,.004,i*2-.06,6),o);P.rotation.z=y/7*Math.PI,P.castShadow=!0,w.add(P)}return w.add(new _t(new Ae(.028,.028,.09,12),o)),w.position.set(x,i,0),w};e.add(d(-.52),d(.55));const l=[-.04,.26,0],h=[-.02,.7,0],u=[.36,.6,0],f=[.3,.42,0],p=[.55,i,0],g=[-.52,i,0],v=.014;e.add(Qn(l,h,v,a)),e.add(Qn(l,f,v,a)),e.add(Qn(h,u,v,a)),e.add(Qn(f,u,.02,a));for(const x of[-.055,.055])e.add(Qn([l[0],l[1],x],[g[0],g[1],x],v,a)),e.add(Qn([h[0],h[1],x],[g[0],g[1],x],v,a)),e.add(Qn([f[0],f[1],x],[p[0],p[1],x],v,a));e.add(zt(.2,.035,.09,c,-.02,.722,0)),e.add(Qn([.33,.6,0],[.31,.73,0],.012,o));const _=new _t(new Ae(.012,.012,.44,12),o);_.rotation.x=Math.PI/2,_.position.set(.31,.74,0),_.castShadow=!0,e.add(_);for(const x of[-1,1])e.add(Qn([.31,.74,x*.22],[.22,.6,x*.21],.011,o));const m=new _t(new ke(.07,.012,8,20),o);m.position.set(l[0],l[1],0),e.add(m);for(const x of[0,Math.PI]){const w=l[0]+Math.cos(x)*.085,y=l[1]+Math.sin(x)*.085,P=l[0]+Math.cos(x)*.17,T=l[1]+Math.sin(x)*.17;e.add(Qn([w,y,0],[P,T,x===0?.06:-.06],.012,o)),e.add(zt(.07,.018,.05,c,P,T,x===0?.08:-.08))}return e}function hv(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d"),e=128,i=5;let s=20261117;const o=()=>(s=s*16807%2147483647,(s-1)/2147483646);for(let c=0;c<4;c+=1)for(let d=0;d<4;d+=1){const l=52+o()*10+(c+d)%2*3;t.fillStyle=`hsl(${200+o()*12}, ${4+o()*3}%, ${l}%)`,t.fillRect(c*e,d*e,e,e);for(let h=0;h<42;h+=1)t.fillStyle=o()>.5?"rgba(255,255,255,0.05)":"rgba(20,26,30,0.06)",t.fillRect(c*e+o()*e,d*e+o()*e,1+o()*2,1+o()*2)}t.strokeStyle="rgba(38,44,48,0.85)",t.lineWidth=i;for(let c=0;c<=4;c+=1)t.beginPath(),t.moveTo(c*e,0),t.lineTo(c*e,512),t.stroke(),t.beginPath(),t.moveTo(0,c*e),t.lineTo(512,c*e),t.stroke();const a=new Ai(n);return a.colorSpace=Be,a.wrapS=a.wrapT=un,a.anisotropy=8,a}function uv(){const n=qn("grey_plaster_02",{repeat:[4,2],color:11451844,useColorMap:!1,normalScale:.55,roughness:.9});Ze(n,{grunge:1,repeat:[3,2]});const t=qn("grey_plaster_02",{repeat:[2,2],color:15921641,useColorMap:!1,normalScale:.3,roughness:.82});Ze(t,{grunge:1,repeat:[2,2]});const e=qn("fine_grained_wood",{color:14990733,normalScale:.42,roughness:.62}),i=qn("grey_plaster_02",{repeat:[3,2],color:11451844,useColorMap:!1,normalScale:.4,roughness:.94});Ze(i,{grunge:1,repeat:[3,2]});const s=new Ot({color:8887204,roughness:.88});Ze(s,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const o=new Ne({color:1845552,roughness:.34,metalness:.42,clearcoat:.25});Ze(o,{normalScale:.12,rough:!0,repeat:[2,2]});const a=qn("concrete_floor_02",{repeat:[4,1],color:3950670,useColorMap:!1,normalScale:.5,roughness:.88});Ze(a,{grunge:1,repeat:[4,1]});const c=qn("concrete_floor_02",{repeat:[4,1],color:10133666,useColorMap:!1,normalScale:.45,roughness:.92});Ze(c,{grunge:1,repeat:[4,1]});const d=(()=>{const x=hv();x.repeat.set(27.3,6);const w=new Ot({map:x,roughness:.93,metalness:.02});return Ze(w,{normalScale:.3,rough:!0,repeat:[27.3,6]}),w})(),l=new Ot({color:3752522,roughness:.95});Ze(l,{grunge:1,normalScale:.3,rough:!0,repeat:[3,3]});const h=qn("grey_roof_01",{repeat:[2.4,1.4],color:12110808,normalScale:.72,roughness:.78,metalness:.04}),u=new Ot({color:5465969,roughness:.7,metalness:.12});Ze(u,{grunge:1,normalScale:.3,rough:!0,repeat:[3,2]});const f=new Ot({color:3884620,roughness:.96,metalness:.02});Ze(f,{grunge:1,normalScale:.35,rough:!0,repeat:[3,3]});const p=new Ot({color:1515814,roughness:.94});Ze(p,{normalScale:.25,rough:!0,repeat:[3,3]});const g=new Ot({color:14210249,roughness:1,side:sn});Ze(g,{normalScale:.2,rough:!0,repeat:[2,2]});const v=new Ne({color:8889523,roughness:.03,metalness:.05,transparent:!0,opacity:.62,transmission:.48,thickness:.035,ior:1.5,envMapIntensity:2.2,clearcoat:1,clearcoatRoughness:.03,depthWrite:!1}),_=new Ne({color:11652053,roughness:.025,transparent:!0,opacity:.28,transmission:.68,thickness:.025,ior:1.5,envMapIntensity:2.2,clearcoat:1,side:sn,depthWrite:!1}),m=new Ot({color:12163688,roughness:.26,metalness:.78});return Ze(m,{rough:!0,repeat:[2,2]}),{wall:n,trim:t,wood:e,interiorWall:i,siding:s,dark:o,plinth:a,gutterConcrete:c,yardPaver:d,accentStrip:l,roof:h,roofEdge:u,roofFlat:f,interior:p,curtain:g,glass:v,railingGlass:_,brass:m}}function n0(n,t,e){const i=new Ln(n,t,20,1),s=i.attributes.position;for(let o=0;o<s.count;o+=1)s.setZ(o,Math.sin(s.getX(o)/n*Math.PI*12)*.025);return i.computeVertexNormals(),new _t(i,e)}function Xc(n,{width:t,height:e,curtains:i=!1,columns:s=2,rows:o=1,transom:a=!0,bottomTransom:c=!1,largeCenter:d=!1,noGlass:l=!1}){const h=new Ut,u=.065,f=.115;if(!l){const p=new _t(new Ln(t-u*2,e-u*2),n.glass);p.position.z=.025,p.castShadow=!1,h.add(p)}if(h.add(zt(t,u,f,n.dark,0,e/2-u/2,.06)),h.add(zt(t,u,f,n.dark,0,-e/2+u/2,.06)),h.add(zt(u,e,f,n.dark,-t/2+u/2,0,.06)),h.add(zt(u,e,f,n.dark,t/2-u/2,0,.06)),d){for(const p of[.24,.76])h.add(zt(.042,e-u*2,f,n.dark,-t/2+t*p,0,.065));for(const p of[.23,.77])h.add(zt(t-u*2,.042,f,n.dark,0,-e/2+e*p,.065))}else{for(let p=1;p<s;p+=1)h.add(zt(.042,e-u*2,f,n.dark,-t/2+t*p/s,0,.065));for(let p=1;p<o;p+=1)h.add(zt(t-u*2,.042,f,n.dark,0,-e/2+e*p/o,.065));if(a){const p=e/2-Math.min(.6,e*.28);h.add(zt(t-u*2,.042,f,n.dark,0,p,.065))}}if(c){const p=-e/2+Math.min(.55,e*.22);h.add(zt(t-u*2,.042,f,n.dark,0,p,.065))}if(h.add(zt(t+.16,.065,.24,n.dark,0,-e/2-.055,.07)),i){const p=t*.22,g=n0(p,e-.15,n.curtain);g.position.set(-t/2+p/2+.06,0,-.035),h.add(g);const v=n0(p,e-.15,n.curtain);v.position.set(t/2-p/2-.06,0,-.035),h.add(v)}return h}function ph(n,t,e){const i=new Ut;i.add(zt(t,e,.045,n.dark,0,0,0));const s=Math.max(5,Math.round(e/.13));for(let o=0;o<s;o+=1)i.add(zt(t-.1,.035,.075,n.roofEdge,0,-e/2+(o+.5)*e/s,.055));return i}function fv(n,t,e){const i=new Ut;i.add(zt(t+.12,e+.06,.14,n.dark,0,0,-.02));const s=t/2-.055;for(const o of[-1,1]){const a=o*(t/4);i.add(zt(s,e-.12,.09,n.wood,a,0,.07)),i.add(zt(s,e-.12,.09,n.wood,a,0,-.07));const c=new _t(new Ln(s-.2,e*.58),n.glass);c.position.set(a,e*.12,.125),i.add(c),i.add(zt(s-.16,.055,.05,n.wood,a,e*.12,.15)),i.add(zt(.035,.55,.065,n.brass,o*.09,-.1,.19))}return i.add(zt(.055,e,.12,n.dark,0,0,.09)),i}function mh(n,t,e){const i=new Ut;return i.add(zt(t+.06,e+.05,.1,n.wood,0,0,0)),i.add(zt(t-.08,e-.07,.08,n.wood,0,0,0)),i.add(zt(.03,.16,.06,n.brass,t*.32,0,.06)),i}function pv(n,t,e){const i=new Ut,s=.06,o=t/2;for(const a of[-1,1]){const c=a*o/2,d=new _t(new Ln(o-s*2,e-s*2),n.glass);d.position.set(c,0,.02),d.castShadow=!1,i.add(d),i.add(zt(o,s,.07,n.dark,c,e/2-s/2,.04)),i.add(zt(o,s,.07,n.dark,c,-e/2+s/2,.04)),i.add(zt(s,e,.07,n.dark,c-o/2+s/2,0,.04)),i.add(zt(s,e,.07,n.dark,c+o/2-s/2,0,.04))}return i}function gh(n,t,e){const i=new Ut,s=.06,o=new _t(new Ln(t-s*2,e-s*2),n.glass);return o.position.z=.025,o.castShadow=!1,i.add(o),i.add(zt(t,s,.12,n.dark,0,e/2-s/2,.06)),i.add(zt(t,s,.12,n.dark,0,-e/2+s/2,.06)),i.add(zt(s,e,.12,n.dark,-t/2+s/2,0,.06)),i.add(zt(s,e,.12,n.dark,t/2-s/2,0,.06)),i.add(zt(.045,e-s*2,.12,n.dark,0,0,.065)),i.add(zt(t-s*2,.042,.12,n.dark,0,e/2-Math.min(.55,e*.22),.065)),i.add(zt(.035,.3,.05,n.brass,.1,-.02,.14)),i}function _h(n,t,e){const i=new Ut,s=.06;i.add(zt(t,s,.16,n.dark,0,e/2-s/2,-.06)),i.add(zt(s,e,.16,n.dark,-t/2+s/2,0,-.06)),i.add(zt(s,e,.16,n.dark,t/2-s/2,0,-.06)),i.add(zt(t,.02,.16,n.metal,0,-e/2+.01,-.06));const o=t-s*2-.01,a=e-s-.02;i.add(zt(o,a,.07,n.dark,0,-s/2+.005,-.08));for(const l of[-.22,.22])i.add(zt(o-.18,.025,.075,n.metal,0,l*e,-.08));const c=o/2-.12;i.add(zt(.12,.028,.028,n.metal,c-.02,-.05,-.025)),i.add(zt(.035,.05,.02,n.brass,c+.01,-.05,-.03));const d=new _t(new Ae(.014,.014,.015,14),n.metal);return d.rotation.x=Math.PI/2,d.position.set(0,.45,-.04),i.add(d),i}function mv(n,t,e){const i=new Ut,s=.075;i.add(zt(t,s,.17,n.dark,0,e/2-s/2,-.06)),i.add(zt(s,e,.17,n.dark,-t/2+s/2,0,-.06)),i.add(zt(s,e,.17,n.dark,t/2-s/2,0,-.06)),i.add(zt(t-s*2,.025,.2,n.metal,0,-e/2+.0125,-.05));const o=(t-s*2-.012)/2,a=e-s-.02,c=-s/2+.005;for(const l of[-1,1]){const h=l*(o/2+.006);i.add(zt(o,a,.09,n.dark,h,c,-.08));for(const f of[-.55,.55])i.add(zt(o-.14,.03,.095,n.metal,h,c+f*a/2,-.08));i.add(zt(o-.06,.18,.095,n.metal,h,c-a/2+.1,-.08));const u=h+l*(o/2-.085);i.add(zt(.028,.9,.045,n.metal,u,c-.6,-.012)),i.add(zt(.028,.05,.03,n.metal,u,c-.15,-.035)),i.add(zt(.028,.05,.03,n.metal,u,c-1.05,-.035))}i.add(zt(.04,a,.1,n.dark,0,c,-.075)),i.add(zt(.03,.05,.02,n.brass,o/2-.075,c-.72,-.02));const d=new _t(new Ae(.014,.014,.015,14),n.metal);return d.rotation.x=Math.PI/2,d.position.set(o/2+.006,c+.5,-.03),i.add(d),i}const gv={entry:{type:"入户门",material:"钢制门樘 / 木饰门扇 / 玻璃"},insulated:{type:"保温防盗门",material:"钢制门樘 / 保温门扇"},securitydoor:{type:"防盗门",material:"钢制门樘 / 保温门扇"},door:{type:"门",material:"木饰面门扇"},glassdoor:{type:"玻璃门",material:"金属框 / 落地玻璃"},slider:{type:"推拉门",material:"金属框 / 玻璃推拉扇"},vent:{type:"百叶窗",material:"深色金属百叶"},frame:{type:"窗框",material:"深色金属窗框（无玻璃）"}};function vh(n){return n===0?"一层":Math.abs(n-pe)<.01?"二层":Math.abs(n-ue)<.01?"阁楼":"建筑"}function xh(n,t,e,i){const s=gv[t.kind]||{type:"窗",material:"深色金属窗框 / 中空玻璃"},o=t.code&&t.code!=="洞口"?t.code:"",a=t.room||e.room,c=`${s.type}:${o}`,d=(i.get(c)||0)+1;i.set(c,d);const l=Math.round(t.width*1e3),h=Math.round(t.height*1e3),u=Math.round((t.bottom||0)*1e3),f=`${e.floor} · ${a} · ${s.type}${o?` ${o}`:""}${d>1?`（${d}）`:""}`;Ei(n,{name:f,room:a,floor:e.floor,material:s.material,desc:`${o?`图纸编号 ${o}，`:""}洞口净宽 ${l}mm × 净高 ${h}mm，窗台/门槛高 ${u}mm。`})}function Mh(n,t){const{length:e,baseY:i,height:s,thickness:o=.24,openings:a=[],material:c=n.wall,meta:d=null}=t,l=new Map,h=d||{floor:vh(i),room:"屋面山墙"},u=new Ut,f=[...a].sort((g,v)=>g.u-v.u);let p=-e/2;for(const g of f){const v=g.u-g.width/2,_=g.u+g.width/2;v>p&&u.add(zt(v-p,s,o,c,(p+v)/2,s/2,0));const m=g.bottom||0,x=m+g.height;m>0&&u.add(zt(g.width,m,o,c,g.u,m/2,0)),x<s&&u.add(zt(g.width,s-x,o,c,g.u,x+(s-x)/2,0));let w;g.kind==="opening"?w=null:g.kind==="vent"?w=ph(n,g.width,g.height):g.kind==="entry"?w=fv(n,g.width,g.height):g.kind==="insulated"?w=mv(n,g.width,g.height):g.kind==="slider"?w=pv(n,g.width,g.height):g.kind==="door"?w=mh(n,g.width,g.height):g.kind==="glassdoor"?w=gh(n,g.width,g.height):g.kind==="securitydoor"?w=_h(n,g.width,g.height):g.kind==="frame"?w=Xc(n,{...g,noGlass:!0}):w=Xc(n,g),w&&(w.position.set(g.u,m+g.height/2,o/2+.025),u.add(w),xh(w,g,h,l)),p=_}p<e/2&&u.add(zt(e/2-p,s,o,c,(p+e/2)/2,s/2,0)),u.userData.facadeInfo={length:e,height:s,thickness:o,openings:f};for(const g of u.children)g.isMesh&&g.material===c&&(g.userData.facade=u);return u.position.y=i,u}function Fi(n,t,e,i,s,o,a,c=[],d=!1,l,h=ah,u=null){const f=i-e,p=(e+i)/2,g=c.map(_=>({..._,u:(d?i-_.x:_.x-e)-f/2})),v=Mh(n,{length:f,baseY:o,height:a,openings:g,material:l,thickness:h,meta:u});v.position.set(p,o,M(s)),v.rotation.y=d?Math.PI:0,t.add(v),u&&u.exterior&&Ei(v,{name:u.tagName||`外墙 ${u.wallId||""}`,material:"外墙涂料 / 石材",desc:`${u.floor||""}${u.orient||""}：${u.room||""}（${u.wallId||""}），长 ${f.toFixed(2)}m × 高 ${a.toFixed(2)}m × 厚 ${h.toFixed(3)}m。`})}function _v(n,t,e,i,s,o,a,c=[],d=!0,l,h=ah,u=null){const f=s-i,p=(i+s)/2,g=c.map(_=>({..._,u:d?_.z-i-f/2:f/2-(_.z-i)})),v=Mh(n,{length:f,baseY:o,height:a,openings:g,material:l,thickness:h,meta:u});v.position.set(e,o,M(p)),v.rotation.y=d?Math.PI/2:-Math.PI/2,t.add(v),u&&u.exterior&&Ei(v,{name:u.tagName||`外墙 ${u.wallId||""}`,material:"外墙涂料 / 石材",desc:`${u.floor||""}${u.orient||""}：${u.room||""}（${u.wallId||""}），长 ${f.toFixed(2)}m × 高 ${a.toFixed(2)}m × 厚 ${h.toFixed(3)}m。`})}function vv(n){if(n.startsWith("洞口")||n.startsWith("柜口"))return"opening";if(n==="M3027")return"slider";if(n.startsWith("FDM"))return"entry";if(n.startsWith("M"))return"door"}function xv(n){const t=n.to-n.from,e=(n.from+n.to)/2;return{u:e,x:e,z:e,code:n.code,width:t,bottom:n.sill,height:n.head-n.sill,kind:n.kind||vv(n.code),room:n.room,columns:t>r(170)?2:1,largeCenter:t>=r(290),curtains:t>=r(140),bottomTransom:n.sill>=r(90)}}function Mv(n,t,e,i,s,o,a=!1){const c=e.openings.map(xv),d=e.dir==="x",l=r(922);let h="";d?h=e.at>l?"北墙":"南墙":h=e.at>r(900)?"东墙":"西墙";const u=vh(i),f=lv[e.id]||"屋面山墙",p=a?`室外${u} · ${h} · ${f}`:`${u} · ${f}（${e.id}）`,g={floor:u,room:f,wallId:e.id,orient:h,tagName:p,exterior:a},v=Math.min(e.from,e.to),_=Math.max(e.from,e.to);e.dir==="x"?Fi(t,n,v,_,e.at,i,s,c,e.at>r(1e3),o,e.t,g):_v(t,n,e.at,v,_,i,s,c,e.at>r(1500),o,e.t,g)}function Sr(n,t,e,i,s,o){for(const a of e)Mv(n,t,a,i,s,o?t.wall:t.interiorWall,o)}function Ge(n,t){const e=new Xe,i=n.flatMap(([h,u,f])=>[h,u,M(f)]);e.setAttribute("position",new de(i,3)),e.setIndex(n.length===3?[0,1,2]:[0,1,2,0,2,3]);const s=n.map(h=>h[0]),o=n.map(h=>h[2]),a=Math.max(...s)-Math.min(...s)<.01,c=Math.max(...o)-Math.min(...o)<.01;let d;a?d=n.flatMap(([,h,u])=>[u/6,h/3]):c?d=n.flatMap(([h,u])=>[h/19.2,u/3]):d=n.flatMap(([h,,u])=>[h/19.2,u/6]),e.setAttribute("uv",new de(d,2)),e.computeVertexNormals();const l=new _t(e,t);return l.castShadow=!0,l.receiveShadow=!0,l}function Sv(n,t){const s=t.trim,o=(T,A,I,E,S,D=s)=>{const O=A-T,U=E-I,z=(T+A)/2,H=M((I+E)/2);n.add(zt(O,Math.max(S- -.45-.02,.02),U,t.plinth,z,(S-.02+-.45)/2,H)),n.add(zt(O,.02,U,D,z,S-.02/2,H))};o(r(800),r(1300),r(100),r(442),0),o(r(1300),r(1804),r(100),r(292),0),o(r(162),r(1804),r(-260),r(10),-.43,t.yardPaver),o(r(827),r(1007),r(-260),r(10),-.415,t.accentStrip),o(r(162),r(1804),r(-266),r(-256),-.405,t.accentStrip);const a=2,c=r(90)/a;for(let T=1;T<=a;T+=1){const A=r(100)-c*(T-1),I=-.15*T;for(const[E,S]of[[r(800),r(1140)],[r(1290),r(1804)]])o(E,S,A-c,A,I,t.yardPaver)}const d=Math.hypot(r(90),.45),l=Math.atan2(.45,r(90)),h=zt(r(150),r(2),d,t.yardPaver,0,0,0);h.rotation.x=l,h.position.set(r(1215),-.235,M(r(55))),n.add(h);const u=new Ot({color:3747882,roughness:1}),f=new Ot({color:2901282,roughness:.96}),p=new Ot({color:3363114,roughness:.9}),g=new Ot({color:9085012,roughness:.92}),v=new Ot({color:6260087,roughness:.85}),_=new Ot({color:4930091,roughness:.95}),m=new Ot({color:5205303,roughness:.9}),x=new je;let w=917;const y=()=>(w=w*16807%2147483647,(w-1)/2147483646),P=(T,A,I,E,S,D,O,U=-.45,z=.45,H="前坪花池",V=!0)=>{const j=new Ut,Z=Math.min(r(25),(A-T)/5,(E-I)/5),tt=M((I+E)/2);V&&(j.add(zt(A-T,z,Z,s,(T+A)/2,U+z/2,M(I+Z/2))),j.add(zt(A-T,z,Z,s,(T+A)/2,U+z/2,M(E-Z/2))),j.add(zt(Z,z,E-I-2*Z,s,T+Z/2,U+z/2,tt)),j.add(zt(Z,z,E-I-2*Z,s,A-Z/2,U+z/2,tt)));const Mt=V?Z:.02;j.add(zt(A-T-2*Mt,.06,E-I-2*Mt,u,(T+A)/2,U+z-.03,tt));const lt=($,pt)=>n.add(Ei(j,{name:`前坪 · ${H}`,room:"前坪",floor:"室外",material:$,desc:pt}));if(S===1&&D===0&&O===0){const $=(T+A)/2,pt=M((I+E)/2),Rt=U+z,R=Math.min(1,(A-T)/1,(E-I)/1),b=new _t(new Ae(.04*R,.06*R,.36*R,12),_);b.position.set($,Rt+.16*R,pt),b.castShadow=!0,j.add(b);for(const[X,K,vt,ct]of[[0,.62,0,.42],[-.24,.52,.1,.27],[.22,.55,-.12,.29],[.04,.86,.03,.24]]){const kt=new _t(new Ue(ct*R,18,13),p);kt.position.set($+X*R,Rt+K*R,pt+vt*R),kt.scale.y=.82,kt.castShadow=!0,kt.receiveShadow=!0,j.add(kt)}lt("单株常绿灌木 / 培土",`地栽花池，长 ${((A-T)*1e3).toFixed(0)}mm × 宽 ${((E-I)*1e3).toFixed(0)}mm，中央栽一株常绿灌木。`);return}if(S===0&&D===0&&O===0){const $=(T+A)/2,pt=M((I+E)/2),Rt=U+z,R=1.7,b=new _t(new Ae(.055,.09,R,12),_);b.position.set($,Rt+R/2,pt),b.castShadow=!0,j.add(b);for(const[xt,dt]of[[[0,Rt+1.35,0],[.55,Rt+2.25,.3]],[[0,Rt+1.45,0],[-.6,Rt+2.3,-.22]],[[0,Rt+1.55,0],[.18,Rt+2.55,-.5]],[[0,Rt+1.5,0],[-.25,Rt+2.5,.45]]]){const Bt=new F($+xt[0],xt[1],pt+xt[2]),$t=new F($+dt[0],dt[1],pt+dt[2]),Yt=$t.clone().sub(Bt),te=new _t(new Ae(.022,.04,Yt.length(),8),_);te.position.copy(Bt.clone().add($t).multiplyScalar(.5)),te.quaternion.setFromUnitVectors(new F(0,1,0),Yt.clone().normalize()),te.castShadow=!0,j.add(te)}for(const[xt,dt,Bt,$t]of[[.55,2.35,.3,.3],[-.6,2.4,-.22,.28],[.18,2.65,-.5,.26],[-.25,2.6,.45,.27],[.05,2.85,.05,.3],[.75,2.55,-.15,.22],[-.8,2.6,.1,.22],[.35,2.72,.45,.2],[-.3,2.8,-.4,.2],[.62,2.35,-.55,.19],[-.62,2.3,.55,.19],[.1,2.45,.6,.18]]){const Yt=new _t(new Ue($t,14,10),m);Yt.position.set($+xt,Rt+dt,pt+Bt),Yt.scale.set(1,.66,1),Yt.castShadow=!0,j.add(Yt)}const X=[14241615,15249978,14716848,9072580,15921123,14842172],K=72,vt=6,ct=new Ni((()=>{const xt=new Ae(.006,.008,1,5);return xt.translate(0,.5,0),xt})(),new Ot({color:5073716,roughness:.92}),K),kt=new Ni(new Ue(1,8,6),new Ot({color:5535290,roughness:.9}),K*2),Lt=new Ni(new Ue(1,10,8),new Ot({color:16777215,roughness:.62}),K*vt),Gt=new Ni(new Ue(1,10,8),new Ot({color:15321423,roughness:.8}),K),G=T+.2,W=A-.2,at=I+.2,Pt=E-.2,wt=new jt;let Et=0,Vt=0;for(;Et<K&&Vt<K*20;){Vt+=1;const xt=G+y()*(W-G),dt=at+y()*(Pt-at);if(Math.hypot(xt-$,dt-(I+E)/2)<.2)continue;const Bt=M(dt),$t=.24+y()*.22,Yt=.045+y()*.02;x.position.set(xt,Rt,Bt),x.rotation.set(0,0,0),x.scale.set(1,$t,1),x.updateMatrix(),ct.setMatrixAt(Et,x.matrix);for(let Me=0;Me<2;Me+=1){const Oe=y()*Math.PI*2,nn=.3+y()*.35;x.rotation.order="YXZ",x.rotation.set(-.55-y()*.3,Oe,0),x.position.set(xt+Math.sin(Oe)*.015,Rt+$t*nn,Bt+Math.cos(Oe)*.015),x.scale.set(Yt*.42,Yt*.12,Yt*.95),x.updateMatrix(),kt.setMatrixAt(Et*2+Me,x.matrix)}const te=Rt+$t,xe=y()*Math.PI*2;for(let Me=0;Me<vt;Me+=1){const Oe=xe+Me*Math.PI*2/vt;x.rotation.order="YXZ",x.rotation.set(-.42,Oe,0),x.position.set(xt+Math.sin(Oe)*Yt*.62,te,Bt+Math.cos(Oe)*Yt*.62),x.scale.set(Yt*.58,Yt*.15,Yt*1.02),x.updateMatrix(),Lt.setMatrixAt(Et*vt+Me,x.matrix),wt.setHex(X[Et%X.length]),Lt.setColorAt(Et*vt+Me,wt)}x.rotation.set(0,y()*Math.PI,0),x.position.set(xt,te+Yt*.14,Bt),x.scale.set(Yt*.3,Yt*.22,Yt*.3),x.updateMatrix(),Gt.setMatrixAt(Et,x.matrix),Et+=1}x.rotation.order="XYZ";for(const xt of[ct,kt,Lt,Gt])xt.count=Et*(xt===kt?2:xt===Lt?vt:1),xt.castShadow=!0,j.add(xt);j.add(zt(A-T-.36,.02,E-I-.36,new Ot({color:4613679,roughness:.95}),(T+A)/2,Rt+.01,M((I+E)/2)));const q=420,Tt=new Ws(.016,.21,4);Tt.translate(0,.105,0);const Nt=new Ni(Tt,new Ot({color:16777215,roughness:.95}),q),qt=[5141043,6061882,4352556,6654271];for(let xt=0;xt<q;xt+=1){const dt=T+.18+y()*(A-T-.36),Bt=I+.18+y()*(E-I-.36),$t=y()*Math.PI*2,Yt=.12+y()*.35;x.position.set(dt,Rt,M(Bt)),x.rotation.set(Math.sin($t)*Yt,$t,Math.cos($t)*Yt);const te=.7+y()*.75;x.scale.set(te,te,te),x.updateMatrix(),Nt.setMatrixAt(xt,x.matrix),wt.setHex(qt[xt%qt.length]),Nt.setColorAt(xt,wt)}Nt.castShadow=!0,j.add(Nt),lt("3m 稀叶小乔木 / 各色花丛 / 绿草地被 / 培土",`花池内栽一株 3m 高稀叶小乔木，树下点缀红、黄、粉、紫、白、橙各色花丛，长 ${((A-T)*1e3).toFixed(0)}mm × 宽 ${((E-I)*1e3).toFixed(0)}mm。`);return}const St=V?Math.min(.16,(A-T)/10,(E-I)/10):.03,ft=T+Mt+St,Ct=A-Mt-St,Ft=I+Mt+St,nt=E-Mt-St,it=Math.min(.3,(E-I)*.3),At=Math.min(.3,(nt-Ft)*.32);j.add(zt(Ct-ft,it,At,f,(ft+Ct)/2,U+z+it/2,M(Ft))),j.add(zt(Ct-ft,it,At,f,(ft+Ct)/2,U+z+it/2,M(nt))),j.add(zt(At,it,nt-Ft,f,ft,U+z+it/2,(M(Ft)+M(nt))/2)),j.add(zt(At,it,nt-Ft,f,Ct,U+z+it/2,(M(Ft)+M(nt))/2));const rt=Math.min(1,(A-T)/2.4,E-I),Q=Math.min(.5,(Ct-ft)*.3),Dt=Math.min(.5,(nt-Ft)*.3),Wt=[];for(let $=0;$<S+D+O;$+=1)Wt.push([ft+Q+y()*Math.max(0,Ct-ft-2*Q),Ft+Dt+y()*Math.max(0,nt-Ft-2*Dt)]);const N=new Ni(new Ue(1,18,13),p,S);for(let $=0;$<S;$+=1){const pt=(.3+.08*($%3))*rt;x.position.set(Wt[$][0],U+z+pt*.72,M(Wt[$][1])),x.rotation.set(0,y()*Math.PI,0),x.scale.set(pt,pt*.82,pt),x.updateMatrix(),N.setMatrixAt($,x.matrix)}N.castShadow=!0,j.add(N);const mt=new Ws(.02,.62,4);mt.translate(0,.31,0);const st=new Ni(mt,g,D*9);let ot=0;for(let $=0;$<D;$+=1){const[pt,Rt]=Wt[S+$];for(let R=0;R<9;R+=1){const b=.16+y()*.3,X=R*Math.PI*2/9+y()*.5;x.position.set(pt+Math.sin(X)*.03,U+z+.05*rt,M(Rt+Math.cos(X)*.03)),x.rotation.set(Math.sin(X)*b,X,Math.cos(X)*b);const K=(.75+y()*.5)*rt;x.scale.set(K,K,K),x.updateMatrix(),st.setMatrixAt(ot,x.matrix),ot+=1}}st.castShadow=!0,j.add(st);const k=new Ws(.055,.58,5);k.translate(0,.29,0),k.scale(1,1,.45);const Y=new Ni(k,v,O*13);let L=0;for(let $=0;$<O;$+=1){const[pt,Rt]=Wt[S+D+$];for(let R=0;R<13;R+=1){const b=.5+y()*.45,X=R*Math.PI*2/13+y()*.4;x.position.set(pt,U+z+.04*rt,M(Rt)),x.rotation.set(Math.sin(X)*b,X,Math.cos(X)*b);const K=(.8+y()*.4)*rt;x.scale.set(K,K,K),x.updateMatrix(),Y.setMatrixAt(L,x.matrix),L+=1}}Y.castShadow=!0,j.add(Y),lt(V?"白色池壁 / 培土 / 绿篱与观赏草":"培土 / 绿篱与观赏草（无边框）",V?`前坪绿框花池，长 ${((A-T)*1e3).toFixed(0)}mm × 宽 ${((E-I)*1e3).toFixed(0)}mm，池壁高 ${(z*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`:`前坪地栽花池（无池壁边框），长 ${((A-T)*1e3).toFixed(0)}mm × 宽 ${((E-I)*1e3).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`)};P(r(1035),r(1115),r(160),r(240),1,0,0,0,.1,"大门东侧花池",!1),P(r(1470),r(1770),r(130),r(215),3,3,1,0,.1,"客厅前花池",!1),P(r(650),r(960),r(-140),r(10),0,0,0,-.43,.28,"低前坪西花池"),P(r(1444),r(1804),r(-90),r(10),4,4,1,-.43,.1,"低前坪东花池",!1);for(const[T,A,I]of[[r(1160),12597547,"红"],[r(1250),2056127,"蓝"]]){const E=dv(t,A);E.position.set(T,0,M(r(290))),E.rotation.y=Math.PI/2,n.add(Ei(E,{name:`堂屋 · 公路赛车（${I}）`,room:"前坪高坪",floor:"室外",material:"碳纤维车架 / 弯把 / 细胎",desc:"停放在堂屋 C1527(2) 以南的高坪上，车长约 1.7m、轮径 670mm，靠南墙平行停放。"}))}n.add(zt(r(24),1.5,r(178),t.wall,r(1792),.75,M(r(191)))),n.add(zt(r(24)+.03,.03,r(178)+.03,t.trim,r(1792),1.515,M(r(191)))),n.add(zt(r(24)+.08,.07,r(178)+.08,t.trim,r(1792),1.565,M(r(191))))}function yv(n,t){const e=(o,a,c,d,l=0)=>{const h=d-r(10),u=M(c),f=a-o,p=Math.max(2,Math.round(f/r(180)));for(let g=0;g<=p;g+=1)n.add(zt(.045,.95+l,.055,t.dark,o+f*g/p,h+.5+l/2,u));for(let g=0;g<p;g+=1){const v=zt(f/p-.06,.8+l,.022,t.railingGlass,o+(g+.5)*f/p,h+.49+l/2,u);v.castShadow=!1,n.add(v)}n.add(zt(f+.1,.052,.065,t.dark,(o+a)/2,h+.98+l,u))},i=(o,a,c,d,l=0)=>{const h=d-r(10),u=o,f=c-a,p=Math.max(2,Math.round(f/r(180)));for(let g=0;g<=p;g+=1)n.add(zt(.055,.95+l,.045,t.dark,u,h+.5+l/2,M(a+f*g/p)));for(let g=0;g<p;g+=1){const v=zt(.022,.8+l,f/p-.06,t.railingGlass,u,h+.49+l/2,M(a+(g+.5)*f/p));v.castShadow=!1,n.add(v)}n.add(zt(.065,.052,f+.1,t.dark,u,h+.98+l,M((a+c)/2)))};e(r(792),r(1804),r(172),pe,.1),i(r(1804),r(172),r(292),pe,.1);const s=pe-r(17);n.add(zt(r(1012),r(14),r(3),t.dark,r(1298),s,M(r(172)))),n.add(zt(r(3),r(14),r(120),t.dark,r(1804),s,M(r(232))))}const Sh={x1:r(138),x2:r(792),ridgeX:r(465),south:r(-12),north:r(378),ridgeZ1:r(315),ridgeZ2:r(705),ridgeY1:r(855),ridgeY2:r(879.8)};function wv(n,t){const e=t.roof.clone();e.side=sn;const i=__,s=v_,o=Pn,a=Fr,c=Mo,d=r(1041),l=r(1229),h=r(992),u=Sh,f=r(477),p=r(327),g=r(717),v=r(895),_=zn(g);n.add(Ge([[i,c,ye],[r(162),c,ye],[r(162),a,o],[i,a,o]],e)),n.add(Ge([[r(792),c,ye],[s,c,ye],[s,a,o],[r(792),a,o]],e)),n.add(Ge([[r(162),_,g],[f,v,g],[f,a,o]],e)),n.add(Ge([[r(162),_,g],[f,a,o],[r(162),a,o]],e)),n.add(Ge([[f,v,g],[r(792),_,g],[r(792),a,o]],e)),n.add(Ge([[f,v,g],[r(792),a,o],[f,a,o]],e)),n.add(Ge([[r(162),c,r(12)],[r(792),c,r(12)],[f,v,p]],e)),n.add(Ge([[r(162),c,r(12)],[r(162),c,ye],[f,v,g],[f,v,p]],e)),n.add(Ge([[r(792),c,r(12)],[f,v,p],[f,v,g],[r(792),c,ye]],e)),n.add(Ge([[r(162),c,ye],[r(792),c,ye],[f,v,g]],e)),n.add(Ge([[r(162),c,ye],[f,v,g],[r(162),_,g]],e)),n.add(Ge([[r(792),c,ye],[r(792),_,g],[f,v,g]],e));const m=zn(h);n.add(Ge([[r(78),m,h],[s,m,h],[s,a,o],[r(78),a,o]],e)),n.add(Ge([[r(522),c,Mi],[d,c,Mi],[d,m,h],[r(522),m,h]],e)),n.add(Ge([[l,c,Mi],[s,c,Mi],[s,m,h],[l,m,h]],e));const x=Te+r(66.5),w=r(1312),y=r(982),P=k=>o+(r(932)-o)*(k-i)/(r(522)-i),T=k=>k<r(438)?r(1312):r(1322),A=(k,Y)=>a+(x-a)*(Y-P(k))/(T(k)-P(k));n.add(Ge([[i,a,o],[r(78),a,P(r(78))],[r(78),A(r(78),y),y],[i,A(i,y),y]],e)),n.add(Ge([[r(78),a,P(r(78))],[r(438),a,P(r(438))],[r(438),x,w],[r(78),x,w]],e)),n.add(Ge([[r(438),a,P(r(438))],[r(522),a,r(932)],[r(522),x,r(1322)],[r(438),x,r(1322)]],e)),n.add(Ge([[r(438),Te+r(66.5),r(1322)],[r(522),Te+r(66.5),r(1322)],[r(522),r(735),r(1432)],[r(438),r(735),r(1432)]],e)),n.add(Ge([[u.x1,c,u.south],[u.x2,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e)),n.add(Ge([[u.x1,c,u.south],[u.ridgeX,u.ridgeY1,u.ridgeZ1],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.x1,c,u.north]],e)),n.add(Ge([[u.x2,c,u.south],[u.x2,c,u.north],[u.ridgeX,u.ridgeY2,u.ridgeZ2],[u.ridgeX,u.ridgeY1,u.ridgeZ1]],e));const I=(k,Y,L,$,pt=n,Rt=!0,R=0)=>{const b=t.gutterConcrete,X=Math.sign($-L),K=L-X*r(5),vt=$+X*r(6);pt.add(zt(Y-k,r(8),Math.abs($-L),b,(k+Y)/2,ue-r(4)+R,M((L+$)/2)));const ct=ue;pt.add(zt(Y-k,Te-ct,r(10),b,(k+Y)/2,(Te+ct)/2+R,M(K)));const kt=[K];Rt&&(pt.add(zt(Y-k,Te-ue,r(12),b,(k+Y)/2,(Te+ue)/2+R,M(vt))),kt.push(vt));for(const Lt of kt)pt.add(zt(Y-k,r(4),r(14),b,(k+Y)/2,Te+r(2)+R,M(Lt)))},E=(k,Y,L,$,pt=n)=>{const Rt=t.gutterConcrete,R=Math.sign(Y-k),b=k-R*r(5),X=Y+R*r(6);pt.add(zt(Math.abs(Y-k),r(8),$-L,Rt,(k+Y)/2,ue-r(4),M((L+$)/2))),pt.add(zt(r(10),Te-ue,$-L,Rt,b,(Te+ue)/2,M((L+$)/2))),pt.add(zt(r(12),Te-ue,$-L,Rt,X,(Te+ue)/2,M((L+$)/2)));for(const K of[b,X])pt.add(zt(r(14),r(4),$-L,Rt,K,Te+r(2),M((L+$)/2)))},S=[{name:"阁楼 · 天沟 · 南主天沟西段",desc:"主屋面南檐天沟西段（x−0.72~1.62），轴线②~⑥ 之间无天沟。",fn:k=>I(i,r(162),Kd,ye,k)},{name:"阁楼 · 天沟 · 南主天沟东段西截",desc:"主屋面南檐天沟东段 x7.92~13.12，北挡水墙南移 0.40m 回至 C 线 z4.02；轴线②~⑥ 之间无天沟。",fn:k=>I(r(792),r(1312),Kd,r(396),k)},{name:"阁楼 · 天沟 · 南主天沟东段东截",desc:"主屋面南檐天沟东段 x13.12~18.52，南挡水墙自檐口南移 0.70m 至 z2.87，北挡水墙 z4.02。",fn:k=>I(r(1312),s,r(292),r(396),k)},{name:"阁楼 · 天沟 · 北天沟西段（抬升南移段）",desc:"北檐天沟 x0.78~4.38，整段抬升 0.665m（挡水墙顶 8.015），z13.12~13.52（已整体北移 0.12m）。",fn:k=>I(r(78),r(438),r(1352),r(1312),k,!0,r(66.5))},{name:"阁楼 · 天沟 · 北天沟西段（原段位）",desc:"北檐天沟 x4.38~10.41 原位段，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:k=>I(r(438),d,r(1484),r(1444),k)},{name:"阁楼 · 天沟 · 北天沟东段",desc:"主屋面北檐东段天沟 x12.29~18.52，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。",fn:k=>I(l,s,r(1484),r(1444),k)},{name:"阁楼 · 天沟 · 披屋南天沟",desc:"前部披屋南檐天沟（x1.38~7.92，z≈−0.20），接檐口出挑。",fn:k=>I(u.x1,u.x2,u.south-Or,u.south,k)},{name:"阁楼 · 天沟 · 披屋西天沟",desc:"披屋西侧南北向天沟，东挡水墙位于 x1.62（原 x1.44，整体东移 180mm），收披屋西坡落水。",fn:k=>E(r(116),r(156),u.south,u.north,k)},{name:"阁楼 · 天沟 · 披屋东天沟",desc:"披屋东侧南北向天沟（x≈8.01，z−0.12~3.78），收披屋东坡落水。",fn:k=>E(u.x2+Or,u.x2,u.south,u.north,k)}];for(const k of S){const Y=new Ut;Y.name=k.name,k.fn(Y),n.add(Ei(Y,{name:k.name,room:"阁楼屋面",floor:"阁楼",material:"现浇混凝土天沟 / 挡水墙压顶",desc:k.desc}))}const D=new Ot({color:10134184,roughness:.36,metalness:.72}),O=new Ne({color:1452864,roughness:.14,metalness:.42,clearcoat:.85,clearcoatRoughness:.08}),U=Bs.degToRad(30),z=r(120),H=r(90),V=r(340),j=r(734.5),Z=k=>j+(k-V)*Math.tan(U);for(let k=0;k<4;k+=1){const Y=r(1387)+k*r(130),L=new Ut,$=new Ut;$.add(zt(z,r(3),H,D,0,0,0)),$.add(zt(z-r(6),r(1.5),H-r(6),O,0,r(2.2),0)),$.rotation.x=U,L.add($);for(const pt of[r(306),r(374)])L.add(Rn([0,ue-j,V-pt],[0,Z(pt)-r(1.5)-j,V-pt],r(8),t.dark));L.position.set(Y,j,M(V)),n.add(Ei(L,{name:`阁楼 · 光伏板 · 南主天沟东段东截（${k+1}）`,room:"阁楼屋面",floor:"阁楼",material:"单晶硅光伏组件 / 铝合金边框 / 深色钢支架",desc:`南主天沟东段东截沟内并列光伏板（第 ${k+1} 块，x${Y.toFixed(2)}）：4 块沿沟长并列，板面与阁楼楼板成 30°、正面朝南（南低北高），支架落于沟底 7.050，板面占 z3.01~3.79。`}))}for(const k of[d,l])n.add(Ge([[k,c,h],[k,c,x_],[k,m,h]],t.wall));const tt=r(985),Mt=Te,lt=ye+r(6),St=r(396)+r(6),ft=r(1444)-r(6),Ct=(k,Y,L,$)=>Ei(k,{name:Y,room:"阁楼屋面",floor:"阁楼",material:L,desc:$});n.add(Ct(Rn([i,Mt,M(lt)],[i,tt,M(o)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡西博风板（x−0.72）","深色木博风板","南坡西端博风板：低端落南主天沟西段内墙顶 7.350（z4.08），高端屋脊 9.850。")),n.add(Ct(Rn([s,Mt,M(St)],[s,tt,M(o)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 南坡东博风板（x18.52）","深色木博风板","南坡东端博风板：低端落南主天沟东段内墙顶 7.350（z4.02），高端屋脊 9.850。")),n.add(Ct(Rn([i,tt,M(o)],[i,A(i,y),M(y)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡西博风板（x−0.72，截断段）","深色木博风板","北坡西端博风板：低端随屋面截断线落 z9.82（标高 9.568），高端屋脊 9.850。")),n.add(Ct(Rn([s,tt,M(o)],[s,Mt,M(ft)],r(16),t.dark,r(12)),"阁楼 · 博风板 · 北坡东博风板（x18.52）","深色木博风板","北坡东端博风板：低端落北天沟东段内墙顶 7.350（z14.38），高端屋脊 9.850。"));const Ft=[{ax:u.x1,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋西南博风板",desc:"披屋西南博风板：檐口（x1.38，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x2,az:u.south,bx:u.ridgeX,bz:u.ridgeZ1,by:u.ridgeY1,name:"阁楼 · 博风板 · 披屋东南博风板",desc:"披屋东南博风板：檐口（x7.92，z−0.12）→ 屋脊端（x4.65，z3.15）。"},{ax:u.x1,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋西北博风板",desc:"披屋西北博风板：檐口（x1.38，z3.78）→ 屋脊端（x4.65，z7.05）。"},{ax:u.x2,az:u.north,bx:u.ridgeX,bz:u.ridgeZ2,by:u.ridgeY2,name:"阁楼 · 博风板 · 披屋东北博风板",desc:"披屋东北博风板：檐口（x7.92，z3.78）→ 屋脊端（x4.65，z7.05）。"}];for(const k of Ft)n.add(Ct(Rn([k.ax,c,M(k.az)],[k.bx,k.by,M(k.bz)],r(16),t.dark,r(12)),k.name,"深色木博风板",k.desc));n.add(Ct(Rn([i,a+r(5),M(o)],[s,a+r(5),M(o)],r(16),t.roofEdge),"阁楼 · 屋脊 · 主屋脊","金属屋脊压顶","主屋顶屋脊梁：x−0.72~18.52，z9.22，标高约 10.000。")),n.add(Ct(Rn([u.ridgeX,u.ridgeY1+r(8),M(u.ridgeZ1)],[u.ridgeX,u.ridgeY2+r(8),M(u.ridgeZ2)],r(20),t.roofEdge,r(24)),"阁楼 · 屋脊 · 披屋屋脊","金属屋脊压顶","披屋屋脊梁：x4.65，z3.15~7.05。")),n.add(Ct(Rn([f,v+r(8),M(p)],[f,v+r(8),M(g)],r(16),t.roofEdge,r(12)),"阁楼 · 屋脊 · 四坡屋脊（水平段）","金属屋脊压顶","四坡水平屋脊压顶：x4.77，z3.27~7.17，盖住中柱水平连梁（梁顶 9.010）。")),n.add(Ct(Rn([f,v+r(8),M(g)],[f,a+r(5),M(o)],r(16),t.roofEdge,r(12)),"阁楼 · 屋脊 · 四坡屋脊（斜段）","金属屋脊压顶","四坡斜屋脊压顶：x4.77，z7.17~9.22，盖住中柱斜梁（8.950→9.850），与主屋脊衔接。"));const nt=[{ax:f,az:g,ay:v,bx:r(792),bz:ye,by:c,name:"阁楼 · 屋脊 · 四坡东南斜脊"},{ax:f,az:g,ay:v,bx:r(162),bz:ye,by:c,name:"阁楼 · 屋脊 · 四坡西南斜脊"},{ax:f,az:p,ay:v,bx:r(792),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡东北斜脊"},{ax:f,az:p,ay:v,bx:r(162),bz:r(12),by:c,name:"阁楼 · 屋脊 · 四坡西北斜脊"}];for(const k of nt)n.add(Ct(Rn([k.ax,k.ay+r(8),M(k.az)],[k.bx,k.by+r(8),M(k.bz)],r(14),t.roofEdge,r(10)),k.name,"金属屋脊压顶",`四坡斜脊压顶（${k.name}）：盖住对角斜梁穿透。`));const it=(k,Y,L,$)=>n.add(Rn([k,$,M(L)],[Y,$,M(L)],r(2.2),t.roofEdge,r(3.5))),At=(k,Y,L,$,pt)=>n.add(Rn([k,Y,M(pt)],[L,$,M(pt)],r(2.2),t.roofEdge,r(3.5))),rt=k=>c+(v-c)*(k-ye)/(g-ye),Q=k=>{const Y=(k-ye)/(g-ye);return[r(162)+(f-r(162))*Y,r(792)-(r(792)-f)*Y]},Dt=k=>c+(v-c)*(k-r(12))/(p-r(12)),Wt=k=>{const Y=(k-r(12))/(p-r(12));return[r(162)+(f-r(162))*Y,r(792)-(r(792)-f)*Y]},N=k=>v+(a-v)*(k-g)/(o-g),mt=k=>a+(Te+r(66.5)-a)*(k-o)/(r(1312)-o),st=k=>a+(Te+r(66.5)-a)*(k-o)/(r(1322)-o),ot=k=>Te+r(66.5)+(r(735)-(Te+r(66.5)))*(k-r(1322))/(r(1432)-r(1322));for(let k=1;k<27;k+=1){const Y=k/27,L=o+(ye-o)*Y,$=zn(L)+r(3.5);if(it(i,r(162),L,$),it(r(792),s,L,$),L<g){const[pt,Rt]=Q(L);it(pt,Rt,L,rt(L)+r(3.5))}else if(L>g){const pt=zn(L)+r(3.5),Rt=N(L)+r(3.5);At(r(162),pt,f,Rt,L),At(f,Rt,r(792),pt,L)}}for(let k=1;k<9;k+=1){const Y=r(12)+(p-r(12))*k/9,[L,$]=Wt(Y);it(L,$,Y,Dt(Y)+r(3.5))}for(let k=1;k<27;k+=1){const Y=k/27,L=o+(Mi-o)*Y,$=zn(L)+r(3.5);if(L<=r(1322)){const Rt=L>y?r(78):i,R=mt(L)+(st(L)-mt(L))*(Rt-i)/(r(522)-i);At(Rt,R+r(3.5),r(522),st(L)+r(3.5),L)}else L<=r(1432)&&it(r(438),r(522),L,ot(L)+r(3.5));const pt=r(522);L<h?it(pt,s,L,$):(it(pt,d,L,$),it(l,s,L,$))}}function bv(n,t){const e=r(2),i=new Map,s=_=>zn(Math.max(ye,Math.min(Mi,_))),o=(_,m,x,w,y=[],P=!0)=>{const T=[m,x];for(let S=m+r(20);S<x;S+=r(20))T.push(S);for(const S of[Pn,Sh.ridgeZ1])S>m&&S<x&&T.push(S);T.sort((S,D)=>S-D);const A=new ri;A.moveTo(0,0),A.lineTo(x-m,0);for(let S=T.length-1;S>=0;S-=1){const D=T[S];A.lineTo(D-m,Math.max(r(4),w(D)-ue-e))}A.closePath();const I=S=>{const D=S.bottom||0,O=S.z-S.width/2,U=S.z+S.width/2,z=Math.min(w(O),w(U))-ue-e;return Math.max(r(10),Math.min(S.height,z-D))};for(const S of y){const D=S.z-S.width/2-m,O=S.z+S.width/2-m,U=S.bottom||0,z=U+I(S),H=new Ur;H.moveTo(D,U),H.lineTo(D,z),H.lineTo(O,z),H.lineTo(O,U),H.closePath(),A.holes.push(H)}const E=new _t(new oi(A,{depth:r(20),bevelEnabled:!1}),t.wall);E.rotation.y=Math.PI/2,E.position.set(_-r(10),ue,M(m)),E.castShadow=!0,E.receiveShadow=!0,n.add(E);for(const S of y){const D=I(S);let O;S.kind!=="opening"&&(S.kind==="vent"?O=ph(t,S.width,D):S.kind==="door"?O=mh(t,S.width,D):S.kind==="glassdoor"?O=gh(t,S.width,D):S.kind==="securitydoor"?O=_h(t,S.width,D):O=Xc(t,{...S,height:D}),O.position.set(_+(P?r(12.5):-r(12.5)),ue+(S.bottom||0)+D/2,M(S.z)),O.rotation.y=P?Math.PI/2:-Math.PI/2,n.add(O),xh(O,{...S,width:S.width,height:D,code:S.code},{floor:"阁楼",room:"阁楼山墙"},i))}};Fi(t,n,r(162),r(522),r(1312),ue,r(32),[],!0,t.wall,r(20));const a=(_,m,x,w)=>y=>m+(w-m)*(y-_)/(x-_),c=r(922),d=r(985)+e,l=r(1442),h=r(735)+e;o(r(12),r(402),r(922),a(r(402),r(735)+e,r(922),r(985)+e),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"西山墙",code:"BY1"}],!1),o(r(162),r(922),r(1312),a(r(922),r(985)+e,r(1312),Te+r(66.5)+e),[{z:r(1057),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"轴线②山墙",code:"BY2"}],!1),o(r(1792),r(402),r(922),a(r(402),r(735)+e,r(922),r(985)+e),[{z:r(787),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙南坡",code:"BY3"}],!0),o(r(1792),c,l,a(c,d,l,h),[{z:r(1060),width:r(150),height:r(90),bottom:r(60),kind:"vent",room:"东山墙北坡",code:"BY4"}],!0),o(r(712),c,l,a(c,d,l,h)),o(r(982),c,l,a(c,d,l,h),[{z:r(952),width:r(60),height:r(90),bottom:r(90),columns:1}]),o(r(1312),c,l,a(c,d,l,h)),o(r(522),r(1312),r(1432),a(r(1312),Te+r(66.5)+e,r(1432),r(735)+e));const u=s(r(922))-ue-r(10);Fi(t,n,r(12),r(162),r(922),ue,u,[],!0,t.wall,r(20)),Fi(t,n,r(162),r(522),r(922),ue,u,[{x:r(462),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20)),Fi(t,n,r(522),r(982),r(922),ue,u,[{x:r(767),width:r(90),height:r(220),bottom:0,kind:"door"}],!0,t.wall,r(20)),Fi(t,n,r(982),r(1312),r(922),ue,u,[{x:r(1147),width:r(180),height:r(120),bottom:r(75),kind:"vent",room:"F线屋脊墙",code:"BY5"}],!0,t.wall,r(20)),Fi(t,n,r(1312),r(1792),r(922),ue,u,[{x:r(1552),width:r(120),height:r(187),bottom:0,kind:"opening"}],!0,t.wall,r(20));const f=s(r(442))-ue-r(10);Fi(t,n,r(522),r(1312),r(442),ue,f,[],!1,t.wall,r(20));const p=new eo({transparent:!0,opacity:0,depthWrite:!1}),g=s(Pn)+r(2),v=(_,m,x,w,y,P)=>{const T=new Ut;T.name=_;const A=new _t(new _n(Math.max(w-x,r(20))+r(10),g-ue,Math.max(P-y,r(20))+r(10)),p);A.position.set((x+w)/2,(g+ue)/2,M((y+P)/2)),A.renderOrder=-1,A.userData.tagbox=!0,A.castShadow=!1,A.receiveShadow=!1,T.add(A),n.add(Ei(T,{name:_,room:"阁楼墙体",floor:"阁楼",material:"现浇混凝土墙",desc:m}))};v("阁楼 · 墙 · 西山墙（x0.12）","西山墙 z4.02~9.22 线性墙顶：南端 7.350→北端 9.850，含 BY1509 百叶一樘。",r(12),r(12),r(402),r(922)),v("阁楼 · 墙 · 东山墙（x17.92）","东山墙：南坡 z4.02(7.350)→z9.22(9.850)，北坡 z9.22(9.850)→z14.42(7.350)；z810、z1060 各一樘百叶。",r(1792),r(1792),r(402),r(1442)),v("阁楼 · 墙 · F 线西端（x0.12~1.62）","F 线（z9.22）屋脊层最西段墙。",r(12),r(162),r(922),r(922)),v("阁楼 · 墙 · F 线②~③段（x1.62~5.22）","F 线（z9.22）西段，x4.62 处设洞口。",r(162),r(522),r(922),r(922)),v("阁楼 · 墙 · F 线③~⑥段（x5.22~9.82）","F 线（z9.22）中段，x7.67 处设门。",r(522),r(982),r(922),r(922)),v("阁楼 · 墙 · F 线⑥~⑦段（x9.82~13.12）","F 线（z9.22）东段，x11.47 处设百叶。",r(982),r(1312),r(922),r(922)),v("阁楼 · 墙 · F 线⑦~⑧段（x13.12~17.92）","F 线（z9.22）最东段，x15.52 处设洞口。",r(1312),r(1792),r(922),r(922)),v("阁楼 · 墙 · C 线墙（x5.22~13.12）","C 线（z4.42）楼梯间南墙。",r(522),r(1312),r(442),r(442)),v("阁楼 · 墙 · G 线西段（x1.62~5.22）","G 线（z13.12）西北段墙。",r(162),r(522),r(1312),r(1312)),v("阁楼 · 墙 · 轴线②山墙（x1.62）","轴线②处山墙 z9.22~13.12，线性墙顶南端 9.850→北端 8.015，含 BY1509 百叶一樘。",r(162),r(162),r(922),r(1312)),v("阁楼 · 墙 · 轴线③隔墙（x7.12）","轴线③处隔墙 z9.22~14.42（已由 x5.22 东移 1.9m），墙顶南端 9.850 线性降至北端 7.350。",r(712),r(712),r(922),r(1442)),v("阁楼 · 墙 · 轴线⑥隔墙（x9.82）","轴线⑥处隔墙 z9.22~14.42，z9.52 处设窗；墙顶南端 9.850 线性降至北端 7.350。",r(982),r(982),r(922),r(1442)),v("阁楼 · 墙 · 轴线⑦隔墙（x13.12）","轴线⑦处隔墙 z9.22~14.42（原 z7.24~9.22 延伸段已删），墙顶南端 9.850 线性降至北端 7.350。",r(1312),r(1312),r(922),r(1442)),v("阁楼 · 墙 · 轴线④隔墙北段（x5.22）","轴线④处隔墙 z13.12~14.32（G~H 线），线性墙顶南端 8.015→北端 7.350。",r(522),r(522),r(1312),r(1432))}function Ev(n,t){const i=(s,o,a,c)=>n.add(zt(o-s,.45,c-a,t.plinth,(s+o)/2,-.225,M((a+c)/2)));i(1.02,1.62,0,4.02),i(-.48,.12,4.02,9.22),i(1.02,1.62,9.22,13.12),i(1.62,5.22,13.12,13.72),i(4.62,5.22,13.12,14.32),i(5.22,9.82,14.32,14.92),i(13.12,18.04,14.32,14.92),i(18.04,18.64,2.92,14.44)}function Tv(){const n=new Ut;n.name="PDFVilla",n.position.set(-g_/2,0,-rh/2);const t=uv(),e=new Ut,i=new Ut,s=new Ut,o=new Ut;e.name="ExteriorFloor1",i.name="ExteriorFloor2",s.name="IntegratedRoof",o.name="AtticShell";const a=r(2);Sr(e,t,ov,0,pe-a,!0),Sr(e,t,rv,0,pe-a,!1),Sv(e,t),Ev(e,t),Sr(i,t,av,pe,ue-pe-a,!0),Sr(i,t,cv,pe,ue-pe-a,!1),yv(i,t),wv(s,t),bv(o,t);const c=new Ut;c.name="Gutters";for(const u of[...s.children])u.userData.tag&&String(u.userData.tag.name).includes("天沟")&&(s.remove(u),c.add(u));s.position.y+=M_;const d=sv(t);n.add(e,i,o,s,c,d.floor1,d.floor2,d.attic);const{lighting:l,...h}=d;return n.userData.layers={exterior1:e,exterior2:i,atticShell:o,roof:s,gutters:c,...h},n.userData.lighting=l,n.traverse(u=>{u.isMesh&&(u.castShadow=!u.material.transparent,u.receiveShadow=!0)}),n}function Av(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},a={},c=n[0].morphTargetsRelative,d=new Xe;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;d.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[f].attributes.position.count}d.setIndex(u)}for(const h in o){const u=i0(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;d.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][f]);const g=i0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;d.morphAttributes[h].push(g)}}return d}function i0(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const a=new t(o),c=new In(a,e,i);let d=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=d/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);c.setComponent(f+u,g,v)}}else a.set(h.array,d);d+=h.count*e}return s!==void 0&&(c.gpuType=s),c}const s0=["28501","28521","28504","28524","28505","28525","28506","28526","28507","28527"],Cv=.285,Rv=.075,Fs=[{id:"full",factor:1,label:"整面墙",help:"点击外墙即整面铺贴所选型号；同型号同模式再点一次取消。"},{id:"half",factor:.5,label:"半高墙",help:"点击外墙自底部铺贴 1/2 墙高；同型号同模式再点一次取消。"},{id:"quarter",factor:.25,label:"¼高墙",help:"点击外墙自底部铺贴 1/4 墙高；同型号同模式再点一次取消。"},{id:"drag",factor:0,label:"局部框选",help:"在外墙按住左键拖拽框选更换区域；门窗会自动避让。"}];function Pv({renderer:n,camera:t,controls:e,layers:i,setView:s,showToast:o,requestRender:a=()=>{}}){const c=n.domElement,d=new J0,l=new yt,h=new K0,u=new Map,f=new Map,p=new Map,g=new Map,v=[],_=document.querySelector("#cladding-toggle"),m=document.querySelector("#cladding-controls"),x=document.querySelector("#cladding-models"),w=document.querySelector("#cladding-modes"),y=document.querySelector("#cladding-help"),P=document.querySelector("#cladding-history"),T=document.querySelector("#cladding-version-count");let A=!1,I=s0[0],E="full",S=null,D=null,O=null,U=null,z={currentId:null,versions:[]};function H(G,W,at=!1){const Pt=h.load(`/textures/cladding/${G}_${W}.jpg`);return Pt.wrapS=Pt.wrapT=un,Pt.repeat.set(1/Cv,1/Rv),Pt.anisotropy=Math.min(16,n.capabilities.getMaxAnisotropy()),at&&(Pt.colorSpace=Be),Pt}function V(G){return u.has(G)||u.set(G,new Ot({map:H(G,"color",!0),normalMap:H(G,"normal"),normalScale:new yt(.42,.42),roughnessMap:H(G,"roughness"),roughness:.88,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),u.get(G)}function j(G){if(G.userData.claddingKey)return G.userData.claddingKey;G.updateWorldMatrix(!0,!1);const W=G.getWorldPosition(new F),at=new Yn().setFromQuaternion(G.getWorldQuaternion(new Vi)),{length:Pt,height:wt}=G.userData.facadeInfo,Et=[W.x,W.y,W.z,at.y,Pt,wt].map(Vt=>Math.round(Vt*1e3)).join(":");return G.userData.claddingKey=Et,Et}for(const G of[i.exterior1,i.exterior2])G.traverse(W=>{W.userData.facadeInfo&&f.set(j(W),W)});function Z(G){return G.userData.tag?.name||"外墙"}function tt(G,W=!1){const{x1:at,x2:Pt,y1:wt,y2:Et,facade:Vt}=G,q=new ri;if(q.moveTo(at,wt),q.lineTo(Pt,wt),q.lineTo(Pt,Et),q.lineTo(at,Et),q.closePath(),W)for(const Tt of Vt.userData.facadeInfo.openings){const Nt=Tt.u-Tt.width/2,qt=Tt.u+Tt.width/2,xt=Tt.bottom||0,dt=xt+Tt.height,Bt=Math.max(at,Nt),$t=Math.min(Pt,qt),Yt=Math.max(wt,xt),te=Math.min(Et,dt);if($t-Bt>.005&&te-Yt>.005){const xe=new Ur;xe.moveTo(Bt,Yt),xe.lineTo(Bt,te),xe.lineTo($t,te),xe.lineTo($t,Yt),xe.closePath(),q.holes.push(xe)}}return q}function Mt(G,W){const{length:at,height:Pt}=G.userData.facadeInfo,wt=Fs.find(Et=>Et.id===W)?.factor??1;return{facade:G,x1:-at/2,x2:at/2,y1:0,y2:Pt*wt}}function lt(G,W,at){const Pt=new Nr(tt(G,!0)),wt=new _t(Pt,V(W));return wt.position.z=at,wt.castShadow=!1,wt.receiveShadow=!0,wt.userData.facade=G.facade,wt.userData.isCladding=!0,wt.userData.model=W,wt.name=`Cladding_${W}`,G.facade.add(wt),wt}function St(G,W,at){const{length:Pt,thickness:wt,openings:Et}=G.userData.facadeInfo,Vt=.012,q=[],Tt=(dt,Bt,$t,Yt,te,xe,Me)=>{const Oe=new Ln(dt,Bt),nn=Oe.attributes.position,li=Oe.attributes.uv;for(let Vn=0;Vn<li.count;Vn+=1)li.setXY(Vn,nn.getX(Vn),nn.getY(Vn));Oe.rotateX(xe),Oe.rotateY(Me),Oe.translate($t,Yt,te),q.push(Oe)};Tt(wt,W,Pt/2+Vt,W/2,0,0,Math.PI/2),Tt(wt,W,-Pt/2-Vt,W/2,0,0,-Math.PI/2);let Nt=-Pt/2;const qt=Et.filter(dt=>(dt.bottom||0)<W-.001&&(dt.bottom||0)+dt.height>W+.001).sort((dt,Bt)=>dt.u-Bt.u);for(const dt of qt){const Bt=dt.u-dt.width/2,$t=dt.u+dt.width/2;Bt>Nt&&Tt(Bt-Nt,wt,(Nt+Bt)/2,W+Vt,0,-Math.PI/2,0),Nt=$t}Nt<Pt/2&&Tt(Pt/2-Nt,wt,(Nt+Pt/2)/2,W+Vt,0,-Math.PI/2,0);for(const dt of Et){const Bt=dt.u-dt.width/2,$t=dt.u+dt.width/2,Yt=dt.bottom||0,te=Yt+dt.height,xe=Math.max(0,Yt),Me=Math.min(W,te);if(Me-xe<=.005)continue;const Oe=(xe+Me)/2;Tt(wt,Me-xe,Bt+Vt,Oe,0,0,Math.PI/2),Tt(wt,Me-xe,$t-Vt,Oe,0,0,-Math.PI/2),te<=W+.001&&Tt(dt.width,wt,dt.u,te-Vt,0,Math.PI/2,0),Yt>0&&Tt(dt.width,wt,dt.u,Yt+Vt,0,-Math.PI/2,0)}const xt=new _t(Av(q),V(at));for(const dt of q)dt.dispose();return xt.castShadow=!1,xt.receiveShadow=!0,xt.userData.facade=G,xt.userData.isCladding=!0,xt.name=`CladdingSides_${at}`,G.add(xt),xt}function ft(G){return G.userData.facadeInfo.thickness/2+.012}function Ct(G,W){return G.userData.facadeInfo.thickness/2+.016+W*15e-5}function Ft(G){G.parent?.remove(G),G.geometry.dispose()}function nt(G){const W=g.get(G);W&&(Ft(W.front),Ft(W.sides),g.delete(G));const at=p.get(G),Pt=f.get(G);if(!at||!Pt)return;const wt=Mt(Pt,at.mode),Et=lt(wt,at.model,ft(Pt)),Vt=St(Pt,wt.y2,at.model);g.set(G,{front:Et,sides:Vt})}function it(){for(const G of g.values())Ft(G.front),Ft(G.sides);g.clear(),p.clear();for(const G of v)Ft(G.mesh);v.length=0}function At(){D&&(D.parent?.remove(D),D.geometry.dispose(),D.material.dispose(),D=null)}function rt(G){if(At(),!G)return;const W=new Nr(tt(G)),at=new eo({color:5625533,transparent:!0,opacity:.36,side:sn,depthTest:!1,depthWrite:!1});D=new _t(W,at),D.position.z=G.facade.userData.facadeInfo.thickness/2+.045,D.renderOrder=20,G.facade.add(D),a()}const Q=G=>Math.round(G*1e4)/1e4;function Dt(){return{walls:Object.fromEntries([...p].map(([G,W])=>[G,{model:W.model,mode:W.mode}])),patches:v.map(({data:G})=>({facade:G.facade,model:G.model,x1:Q(G.x1),x2:Q(G.x2),y1:Q(G.y1),y2:Q(G.y2)}))}}function Wt(G){const W={full:0,half:0,quarter:0};for(const wt of Object.values(G.walls))W[wt.mode]+=1;const at=[];W.full&&at.push(`整面×${W.full}`),W.half&&at.push(`半高×${W.half}`),W.quarter&&at.push("¼高×"+W.quarter),G.patches.length&&at.push(`局部×${G.patches.length}`);const Pt=[...new Set([...Object.values(G.walls).map(wt=>wt.model),...G.patches.map(wt=>wt.model)])];return Pt.length&&at.push(Pt.join("/")),at.join(" · ")||"空白"}function N(G){it();for(const[W,at]of Object.entries(G.walls||{}))!f.get(W)||!Fs.some(wt=>wt.id===at.mode&&wt.id!=="drag")||(p.set(W,{model:at.model,mode:at.mode}),nt(W));for(const W of G.patches||[]){const at=f.get(W.facade);if(!at)continue;const Pt={facade:W.facade,model:W.model,x1:W.x1,x2:W.x2,y1:W.y1,y2:W.y2},wt=lt({facade:at,...Pt},W.model,Ct(at,v.length));v.push({mesh:wt,data:Pt})}a()}let mt=Promise.resolve();function st(G,W){const at=()=>fetch(`/api/cladding${G}`,W).then(Pt=>{if(!Pt.ok)throw new Error(`HTTP ${Pt.status}`);return Pt.json()});return mt=mt.catch(()=>{}).then(at),mt}function ot(){if(T.textContent=String(z.versions.length),P.textContent="",!z.versions.length){const G=document.createElement("p");G.className="control-help",G.textContent="暂无历史版本，修改后自动保存。",P.appendChild(G);return}for(const G of[...z.versions].reverse()){const W=document.createElement("div");W.className=`cladding-version${G.id===z.currentId?" current":""}`;const at=document.createElement("div");at.className="cv-info";const Pt=document.createElement("span");Pt.className="cv-title";const wt=new Date(G.createdAt),Et=q=>String(q).padStart(2,"0");Pt.textContent=`#${G.id} · ${Et(wt.getMonth()+1)}-${Et(wt.getDate())} ${Et(wt.getHours())}:${Et(wt.getMinutes())}`;const Vt=document.createElement("span");if(Vt.className="cv-label",Vt.textContent=G.label||Wt(G.state),at.append(Pt,Vt),W.appendChild(at),G.id===z.currentId){const q=document.createElement("span");q.className="cv-current",q.textContent="当前",W.appendChild(q)}else W.title="点击切换到该版本";W.addEventListener("click",()=>Y(G.id)),P.appendChild(W)}}function k(){const G=Dt();st("/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({state:G,label:Wt(G)})}).then(W=>{z=W,ot()}).catch(()=>o("服务器保存失败，效果仅保留在本页"))}function Y(G){const W=z.versions.find(at=>at.id===G);!W||G===z.currentId||(N(W.state),z.currentId=G,ot(),o(`已切换到版本 #${G}`),st("/activate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:G})}).then(at=>{z=at,ot()}).catch(()=>o("服务器记录切换失败，本地已应用该版本")))}st("/state").then(G=>{z=G;const W=G.versions.find(at=>at.id===G.currentId);W&&N(W.state),ot()}).catch(()=>ot());function L(G){for(let W=G;W;W=W.parent)if(!W.visible)return!1;return!0}function $(G){const W=c.getBoundingClientRect();return l.set((G.clientX-W.left)/W.width*2-1,-((G.clientY-W.top)/W.height)*2+1),d.setFromCamera(l,t),d.intersectObjects([i.exterior1,i.exterior2],!0).find(Pt=>Pt.object.userData.facade&&L(Pt.object))}function pt(G){if(!S||!G||G.object.userData.facade!==S.facade)return;const W=S.facade.worldToLocal(G.point.clone()),{length:at,height:Pt}=S.facade.userData.facadeInfo,wt=Bs.clamp(W.x,-at/2,at/2),Et=Bs.clamp(W.y,0,Pt);S.x1=Math.min(S.startX,wt),S.x2=Math.max(S.startX,wt),S.y1=Math.min(S.startY,Et),S.y2=Math.max(S.startY,Et),rt(S)}function Rt(G){const W=j(G),at=p.get(W),Pt=Fs.find(wt=>wt.id===E)?.label||"";at&&at.model===I&&at.mode===E?(p.delete(W),nt(W),o(`已取消 ${Z(G)} 的装修`)):(p.set(W,{model:I,mode:E}),nt(W),o(`${Z(G)} · ${Pt} · ${I}`)),At(),O=null,k(),a()}function R(G){const{facade:W,x1:at,x2:Pt,y1:wt,y2:Et}=G;if(Pt-at<.035||Et-wt<.035)return;const Vt={facade:j(W),model:I,x1:at,x2:Pt,y1:wt,y2:Et},q=lt(G,I,Ct(W,v.length));v.push({mesh:q,data:Vt}),o(`已应用 ${I} 丹霞石墙皮`),k(),a()}function b(G){if(!A||G.button!==0)return;if(E!=="drag"){U={x:G.clientX,y:G.clientY,moved:!1};return}const W=$(G);if(!W)return;const at=W.object.userData.facade,Pt=at.worldToLocal(W.point.clone()),{length:wt,height:Et}=at.userData.facadeInfo,Vt=Bs.clamp(Pt.x,-wt/2,wt/2),q=Bs.clamp(Pt.y,0,Et);S={facade:at,startX:Vt,startY:q,x1:Vt,x2:Vt,y1:q,y2:q,pointerId:G.pointerId},e.enabled=!1,c.setPointerCapture(G.pointerId),rt(S),G.preventDefault(),G.stopImmediatePropagation()}function X(G){if(!A)return;if(E==="drag"){if(!S)return;pt($(G)),G.preventDefault(),G.stopImmediatePropagation();return}if(U){Math.hypot(G.clientX-U.x,G.clientY-U.y)>6&&(U.moved=!0,At());return}const W=$(G),at=W?j(W.object.userData.facade):null;at!==O&&(O=at,rt(W?Mt(W.object.userData.facade,E):null))}function K(G,W){S&&(W&&(pt($(G)),R(S)),At(),c.hasPointerCapture(S.pointerId)&&c.releasePointerCapture(S.pointerId),S=null,e.enabled=!0,G.preventDefault(),G.stopImmediatePropagation())}function vt(G){if(A){if(E==="drag"){K(G,!0);return}if(U&&!U.moved&&G.button===0){const W=$(G);W&&Rt(W.object.userData.facade)}U=null}}function ct(G){if(E==="drag"){K(G,!1);return}U=null,At()}function kt(){it(),k(),a(),o("已清除全部外墙装修")}function Lt(G){E=G,S&&K({preventDefault(){},stopImmediatePropagation(){}},!1),U=null,O=null,At(),w.querySelectorAll(".cladding-mode").forEach(W=>{W.classList.toggle("active",W.dataset.mode===G)}),y.textContent=Fs.find(W=>W.id===G)?.help||"",a()}function Gt(G){A=typeof G=="boolean"?G:!A,A&&s("hero"),At(),S=null,U=null,O=null,e.enabled=!0,m.hidden=!A,document.querySelector("#environment-controls").hidden=A,document.querySelector("#display-controls").hidden=A,_.classList.toggle("active",A),_.querySelector("span").textContent=A?"完成外墙装修":"外墙装修",c.style.cursor=A?E==="drag"?"crosshair":"pointer":"grab",A&&o(y.textContent)}for(const G of Fs){const W=document.createElement("button");W.className=`cladding-mode${G.id===E?" active":""}`,W.dataset.mode=G.id,W.textContent=G.label,W.addEventListener("click",()=>{Lt(G.id),c.style.cursor=A?G.id==="drag"?"crosshair":"pointer":"grab"}),w.appendChild(W)}y.textContent=Fs[0].help;for(const G of s0){const W=document.createElement("button");W.className=`cladding-model${G===I?" active":""}`,W.dataset.model=G,W.innerHTML=`<img src="/textures/cladding/${G}_color.jpg" alt="丹霞石 ${G}"><span>${G}</span>`,W.addEventListener("click",()=>{I=G,x.querySelectorAll(".cladding-model").forEach(at=>at.classList.toggle("active",at.dataset.model===G)),o(`已选择 ${G}，${E==="drag"?"请在外墙框选区域":"点击外墙应用"}`)}),x.appendChild(W)}return _.addEventListener("click",()=>Gt()),document.querySelector("#clear-cladding").addEventListener("click",kt),c.addEventListener("pointerdown",b,{capture:!0}),c.addEventListener("pointermove",X,{capture:!0}),c.addEventListener("pointerup",vt,{capture:!0}),c.addEventListener("pointercancel",ct,{capture:!0}),c.addEventListener("pointerleave",()=>{O=null,At()}),window.addEventListener("keydown",G=>{G.key==="Escape"&&A&&Gt(!1)}),{toggle:Gt,clearPatches:kt,isActive:()=>A}}class $r extends _t{constructor(){const t=$r.SkyShader,e=new $e({name:t.name,uniforms:Bn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:hn,depthWrite:!1});super(new _n(1,1,1),e),this.isSky=!0}}$r.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new F},up:{value:new F(0,1,0)}},vertexShader:`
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

		}`};const Dv=n=>Math.min(1,Math.max(0,n)),Xa=(n,t,e)=>{const i=Dv((e-n)/(t-n));return i*i*(3-2*i)};function Iv(n){const t=(n%24+24)%24,e=Math.floor(t),i=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Lv(){const t=new Float32Array(2700);let e=20261116;const i=()=>(e=e*16807%2147483647,(e-1)/2147483646);for(let c=0;c<900;c+=1){const d=i()*Math.PI*2,l=Math.acos(i()*.96),h=118+i()*10;t[c*3]=Math.sin(l)*Math.cos(d)*h,t[c*3+1]=Math.cos(l)*h+2,t[c*3+2]=Math.sin(l)*Math.sin(d)*h}const s=new Xe;s.setAttribute("position",new In(t,3));const o=new O0({color:14674431,size:.42,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),a=new rf(s,o);return a.visible=!1,a.frustumCulled=!1,a}function Uv({scene:n,renderer:t,sun:e,hemisphere:i,fill:s,lighting:o,onUpdate:a}){const c={hours:10.5,auto:!1,secondsPerDay:120,dayFactor:1,elevation:1,lampLevel:0,sunScale:1},d=new F(0,1.6,0),l=new F,h=new $r;h.scale.setScalar(180),h.material.uniforms.sunPosition.value.set(0,1,0),n.add(h);const u=new jt(660260),f=Lv();n.add(f);const p=new Sl(9417446,0);p.position.set(-18,26,-12),n.add(p);const g=new Gc(t),v=new N0;let _=null,m=-100;const x=new jt,w=new jt,y=new jt(14479103),P=new jt(16761492),T=new jt(2570588),A=new jt(6778971),I=new jt(1449256),E=new jt(16755553),S=new jt(16774111),D=new jt(13228242),O=new jt(14199171),U=new jt(1252398),z=new jt(12901608),H=new jt(10466520);function V(){v.add(h);const Z=g.fromScene(v,.02,1,400);n.add(h),_&&_.dispose(),_=Z,n.environment=Z.texture,m=c.hours}function j(Z){const tt=(c.hours-6)/24*Math.PI*2,Mt=Math.sin(tt),lt=Math.cos(tt);l.set(lt*.9,Mt,.45).normalize(),c.elevation=Mt;const St=Xa(-.06,.22,Mt);c.dayFactor=St;const ft=1-Xa(.04,.52,Math.max(Mt,0));c.warm=ft;const Ct=1-St;e.position.copy(l).multiplyScalar(46).add(d),e.target.position.copy(d),e.target.updateMatrixWorld(),e.intensity=St*3.2*c.sunScale,e.color.copy(x.copy(E).lerp(S,Xa(.02,.55,Mt))),p.intensity=Ct*.5,p.position.copy(l).multiplyScalar(-38),p.position.y=Math.max(18,-l.y*38);const Ft=h.material.uniforms;Ft.sunPosition.value.copy(l),Ft.turbidity.value=4.5,Ft.rayleigh.value=1.5+ft*1.2,Ft.mieCoefficient.value=.004+ft*.035,Ft.mieDirectionalG.value=.8+ft*.16,h.visible=St>.015,n.background=h.visible?null:u,f.visible=Ct>.05,f.material.opacity=Ct*.85,St>.02&&Math.abs(c.hours-m)>.25&&V(),n.environmentIntensity=.1+St*.7,i.color.copy(x.copy(T).lerp(y,St).lerp(P,ft*St*.55)),i.groundColor.copy(w.copy(I).lerp(A,St)),i.intensity=.22+St*.78,s.intensity=.12+St*.4,s.color.copy(x.copy(z).lerp(H,Ct)),n.fog&&n.fog.color.copy(x.copy(U).lerp(D,St).lerp(O,ft*St*.65)),t.toneMappingExposure=.82+St*.22;const nt=Mt<.14?1:0;if(c.lampLevel+=(nt-c.lampLevel)*(1-Math.exp(-Z*1.6)),o){o.material.emissiveIntensity=.12+c.lampLevel*2.6;for(const it of o.lamps)it.intensity=c.lampLevel*it.userData.maxIntensity}a&&a(c)}return{state:c,update(Z){c.auto&&(c.hours=(c.hours+Z*24/c.secondsPerDay)%24),j(Z)},setTime(Z){c.hours=(Z%24+24)%24,j(0)},setAuto(Z){c.auto=Z},setSpeed(Z){c.secondsPerDay=Z}}}const Nv=document.querySelector("#scene"),an=new N0;an.fog=new Wr(13360608,48,115);const wn=new yn(32,window.innerWidth/window.innerHeight,.25,160);wn.position.set(23,10.5,27);const Fe=new F2({antialias:!0,preserveDrawingBuffer:!1,logarithmicDepthBuffer:!0});Fe.setSize(window.innerWidth,window.innerHeight);const Lo=1.25;Fe.setPixelRatio(Math.min(window.devicePixelRatio,Lo));Fe.shadowMap.enabled=!0;Fe.shadowMap.autoUpdate=!1;Fe.shadowMap.type=Yc;Fe.toneMapping=Qc;Fe.toneMappingExposure=.94;Fe.outputColorSpace=Be;Nv.appendChild(Fe.domElement);h_(Fe);an.environmentIntensity=.72;an.fog=new Wr(13228242,55,140);const Fv={uniforms:{tDiffuse:{value:null},tint:{value:new jt(1,1,1)},vignette:{value:.28},contrast:{value:1.07},saturation:{value:1.1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec3 tint;
    uniform float vignette;
    uniform float contrast;
    uniform float saturation;
    varying vec2 vUv;
    void main() {
      vec2 centered = vUv - 0.5;
      vec3 color = texture2D(tDiffuse, vUv).rgb;
      color *= tint;
      color = (color - 0.5) * contrast + 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(luma), color, saturation);
      float vig = smoothstep(0.92, 0.28, length(centered) * 1.32);
      color *= mix(1.0, vig, vignette);
      gl_FragColor = vec4(color, 1.0);
    }
  `},Ov=new gn(1,1,{type:Dn,samples:4}),bn=new e_(Fe,Ov);bn.setPixelRatio(Math.min(window.devicePixelRatio,Lo));bn.setSize(window.innerWidth,window.innerHeight);const us=new ti(an,wn,Math.ceil(window.innerWidth/2),Math.ceil(window.innerHeight/2));us.blendIntensity=1;us.updateGtaoMaterial({radius:.55,distanceExponent:1.5,thickness:1.2,distanceFallOff:.7,scale:1.2,samples:8});const zv=us.render.bind(us);us.render=(...n)=>{Fe.capabilities.logarithmicDepthBuffer=!1,zv(...n),Fe.capabilities.logarithmicDepthBuffer=!0};const yh=new to(new yt(window.innerWidth,window.innerHeight),.12,.45,.95),fs=new c_(an,wn,{focus:35,aperture:12e-5,maxblur:.004}),Bv=fs.render.bind(fs);fs.render=(...n)=>{Fe.capabilities.logarithmicDepthBuffer=!1,Bv(...n),Fe.capabilities.logarithmicDepthBuffer=!0};const wh=fs.materialBokeh.uniforms.tDepth.value;wh.minFilter=kn;wh.magFilter=kn;const kv=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b || c.a != c.a) c = vec4(0.0);
      c.rgb = clamp(c.rgb, vec3(0.0), vec3(1e4));
      gl_FragColor = c;
    }`}),Rl=new bl(Fv),Hv=new l_;bn.addPass(new n_(an,wn));bn.addPass(us);bn.addPass(kv);bn.addPass(yh);bn.addPass(fs);bn.addPass(Rl);bn.addPass(Hv);function bh(){const n=Math.min(window.devicePixelRatio,Lo),t=Math.max(1,Math.ceil(window.innerWidth*n/2)),e=Math.max(1,Math.ceil(window.innerHeight*n/2));us.setSize(t,e),fs.setSize(t,e)}bh();const Ce=new z2(wn,Fe.domElement);Ce.target.set(0,3.4,.8);Ce.enableDamping=!0;Ce.dampingFactor=.065;Ce.minDistance=11;Ce.maxDistance=48;Ce.minPolarAngle=.2;Ce.maxPolarAngle=Math.PI/2-.025;let qc=!0;function ci(){qc=!0}Ce.addEventListener("change",ci);for(const n of["pointerdown","pointermove","wheel","touchstart","touchmove"])Fe.domElement.addEventListener(n,ci,{passive:!0});window.addEventListener("keydown",ci);j0.onLoad=ci;const o0=document.querySelector(".ui-layer");if(o0)for(const n of["input","change","click"])o0.addEventListener(n,ci);Ce.autoRotateSpeed=.65;Ce.update();const Zc=new Wf(14479103,6778971,1.35);an.add(Zc);const vn=new Sl(16774111,2.7);vn.position.set(-11,17,16);vn.castShadow=!0;vn.shadow.mapSize.set(2048,2048);vn.shadow.camera.left=-18;vn.shadow.camera.right=18;vn.shadow.camera.top=18;vn.shadow.camera.bottom=-18;vn.shadow.camera.near=1;vn.shadow.camera.far=110;vn.shadow.bias=-25e-5;vn.shadow.normalBias=.025;vn.shadow.radius=4;vn.shadow.camera.updateProjectionMatrix();an.add(vn);const Pl=new Sl(12901608,.7);Pl.position.set(14,9,-12);an.add(Pl);const Eh=new jf(16774370,.35);an.add(Eh);const Vv=qn("grass_path_2",{repeat:[32,32],color:9677938,normalScale:.75,roughness:1}),jr=new _t(new Ln(150,150),Vv);jr.rotation.x=-Math.PI/2;jr.position.y=-.46;jr.receiveShadow=!0;an.add(jr);const Gv=qn("concrete_floor_03",{repeat:[4,4],color:12900584,normalScale:.18,roughness:.9}),Dl=new _t(new _n(30,.09,7.78),Gv);Dl.position.set(0,-.45,1.33);Dl.receiveShadow=!0;an.add(Dl);const Ci=Tv();an.add(Ci);const Wv=new Set(Ci.userData.lighting.lamps);Ci.traverse(n=>{(n.isPointLight||n.isSpotLight)&&!Wv.has(n)&&!n.userData.alwaysOn&&(n.userData.maxIntensity=n.intensity,Ci.userData.lighting.lamps.push(n))});const Th=[];Ci.traverse(n=>{n.userData.update&&Th.push(n.userData.update)});const Xv=b_(),r0=new J0,qa=new yt;let Eo=null,kr=null;const ls=document.querySelector("#furniture-panel"),qv=document.querySelector("#fp-name"),Zv=document.querySelector("#fp-id"),$v=document.querySelector("#fp-room"),jv=document.querySelector("#fp-floor"),Kv=document.querySelector("#fp-dims"),Jv=document.querySelector("#fp-material"),Yv=document.querySelector("#fp-desc");function Ah(){Eo&&(kr&&(Eo.traverse(n=>{if(n.isMesh&&n.userData._origEmissive){const t=n.material;t.emissive.copy(n.userData._origEmissive.color),t.emissiveIntensity=n.userData._origEmissive.intensity}}),kr=null),Eo=null)}function Qv(n){Eo!==n&&(Ah(),n&&(n.userData.tag.cloneMaterials(),kr=[],n.traverse(t=>{t.isMesh&&t.material&&t.material.emissive&&(kr.push(t),t.userData._origEmissive={color:t.material.emissive.clone(),intensity:t.material.emissiveIntensity},t.material.emissive.setHex(1731435),t.material.emissiveIntensity=Math.max(.5,t.material.emissiveIntensity*.4))}),Eo=n,ci()))}function tx(n){let t=n;for(;t;){if(!t.visible)return!1;t=t.parent}return!0}function ex(n){ls&&(qv.textContent=n.name,Zv.textContent=n.id,$v.textContent=n.room||"—",jv.textContent=n.floor||"—",Kv.textContent=`${(n.size.w*1e3).toFixed(0)} × ${(n.size.d*1e3).toFixed(0)} × ${(n.size.h*1e3).toFixed(0)} mm`,Jv.textContent=n.material||"—",Yv.textContent=n.desc||"—",ls.classList.add("open"),ls.setAttribute("aria-hidden","false"))}function Hr(){ls&&(ls.classList.remove("open"),ls.setAttribute("aria-hidden","true")),Ah()}function nx(n){let t=n;for(;t;){if(t.userData&&t.userData.tag)return t;t=t.parent}return null}let Ch=0,Rh=0,$c=!1;Fe.domElement.addEventListener("pointerdown",n=>{Ch=n.clientX,Rh=n.clientY,$c=!0});Fe.domElement.addEventListener("pointerup",n=>{if(!$c||($c=!1,Math.hypot(n.clientX-Ch,n.clientY-Rh)>6)||Vr?.isActive())return;qa.x=n.clientX/window.innerWidth*2-1,qa.y=-(n.clientY/window.innerHeight)*2+1,r0.setFromCamera(qa,wn);const e=Xv.filter(tx),i=r0.intersectObjects(e,!0);if(!i.length){Hr();return}const s=i[0],o=nx(s.object);if(!o){Hr();return}Qv(o),ex(o.userData.tag)});document.querySelector("#fp-close")?.addEventListener("click",Hr);window.addEventListener("keydown",n=>{n.key==="Escape"&&ls?.classList.contains("open")&&Hr()});let a0=0;const jn=Uv({scene:an,renderer:Fe,sun:vn,hemisphere:Zc,fill:Pl,lighting:Ci.userData.lighting,onUpdate:n=>{Math.abs(n.lampLevel-a0)>.002&&(a0=n.lampLevel,ci()),Eh.intensity=(Ti==="interior"?.45:.28)+n.lampLevel*.25,Ti==="interior"&&(an.environmentIntensity*=.55,Zc.intensity*=.72),yh.strength=.12+n.lampLevel*.14;const t=n.warm*n.dayFactor;Rl.uniforms.tint.value.setRGB(1+t*.09-(1-n.dayFactor)*.04,1-t*.03+(1-n.dayFactor)*.01,1-t*.17+(1-n.dayFactor)*.08),document.querySelector("#time-value").value=Iv(n.hours);const e=document.querySelector("#daytime");document.activeElement!==e&&(e.value=n.hours.toFixed(2))}});window.__debug={scene:an,camera:wn,controls:Ce,renderer:Fe,house:Ci,composer:bn,gradePass:Rl,daynight:jn};const io=new Yf(42,42,6585718,9544862);io.position.y=-.395;io.material.transparent=!0;io.material.opacity=.25;io.visible=!1;an.add(io);const ix={hero:{position:[23,10.5,27],target:[0,3.4,.8]},floor1:{position:[8,27,11],target:[0,.2,0]},floor2:{position:[8,30,11],target:[0,3.75,0]},attic:{position:[10,22,12],target:[0,7.2,0]},interior1:{position:[-.3,1.65,.4],target:[6.2,1.35,.3]},interior2:{position:[1.5,5.4,.8],target:[6.2,5.15,2.2]},roof:{position:[0,33,.01],target:[0,0,0]},plan1:{position:[0,46,2.4],target:[0,0,0]},plan2:{position:[0,46,2.4],target:[0,3.75,0]}},vi=Ci.userData.layers;let xi=null,Ti="hero",Ph=1,Vr;function Kr(n){Ce.autoRotate=n,document.querySelector("#rotate-toggle").setAttribute("aria-checked",String(n))}const sx={hero:{src:"/drawings/page-7.png",caption:"立面图"},floor1:{src:"/drawings/page-2.png",caption:"一层平面图"},floor2:{src:"/drawings/page-3.jpg",caption:"二层平面图"},attic:{src:"/drawings/page-4.jpg",caption:"阁楼平面图"},interior:{src:"/drawings/page-9.png",caption:"1-1 剖面图"},roof:{src:"/drawings/page-6.jpg",caption:"屋顶平面图"}},Dh=document.querySelector("#drawing-image"),Ih=document.querySelector("#drawing-caption");function ox(n){const t=sx[n];t&&(Dh.src=t.src,Ih.textContent=t.caption)}const Jr=document.querySelector("#drawing-modal"),Lh=document.querySelector("#drawing-modal-image"),rx=document.querySelector("#drawing-modal-caption");function ax(){Lh.src=Dh.src,rx.textContent=Ih.textContent,Jr.hidden=!1}function Uh(){Jr.hidden=!0,Lh.removeAttribute("src")}document.querySelector(".drawing-viewport").addEventListener("click",ax);Jr.addEventListener("click",n=>{n.target.closest("[data-close-drawing]")&&Uh()});window.addEventListener("keydown",n=>{n.key==="Escape"&&!Jr.hidden&&Uh()});function cx(n){const t=n==="hero"||n==="roof"||n==="interior";vi.exterior1.visible=t||n==="floor1"||n==="plan1",vi.floor1.visible=t||n==="floor1"||n==="plan1",vi.exterior2.visible=t||n==="floor2"||n==="plan2",vi.floor2.visible=t||n==="floor2"||n==="plan2",vi.atticShell.visible=t||n==="attic",vi.attic.visible=t||n==="attic",vi.roof.visible=t,vi.gutters.visible=t||n==="attic",document.querySelector("#interior-controls").hidden=n!=="interior",Ce.minDistance=n==="interior"?.7:8,Ce.maxDistance=n==="interior"?11:65,Ce.minPolarAngle=n==="interior"?.2:.001,Ce.maxPolarAngle=n==="interior"?Math.PI*.72:Math.PI/2-.025}function Gi(n,t=!1){Vr?.isActive()&&n!=="hero"&&Vr.toggle(!1),Ti=n;const e=n==="interior"?`interior${Ph}`:n,i=ix[e];if(!i)return;Kr(!1),cx(n),ox(n),ci(),document.querySelectorAll(".view-button").forEach(a=>{a.classList.toggle("active",a.dataset.view===n)});const s=new F(...i.position),o=new F(...i.target);if(window.innerWidth<680&&n!=="interior"&&n!=="roof"&&s.sub(o).multiplyScalar(1.2).add(o),t){wn.position.copy(s),Ce.target.copy(o),Ce.update();return}xi={start:performance.now(),duration:950,fromPosition:wn.position.clone(),fromTarget:Ce.target.clone(),destination:s,target:o},Ce.enabled=!1}function lx(n){Ph=n,document.querySelectorAll("[data-interior-floor]").forEach(t=>{t.classList.toggle("active",Number(t.dataset.interiorFloor)===n)}),Ti==="interior"&&Gi("interior")}document.querySelectorAll("[data-interior-floor]").forEach(n=>{n.addEventListener("click",()=>lx(Number(n.dataset.interiorFloor)))});document.querySelectorAll(".view-button").forEach(n=>{n.addEventListener("click",()=>Gi(n.dataset.view))});document.querySelector("#reset-view").addEventListener("click",()=>Gi(Ti));Ce.addEventListener("start",()=>{Ce.autoRotate&&Kr(!1)});document.querySelector("#rotate-toggle").addEventListener("click",n=>{Kr(n.currentTarget.getAttribute("aria-checked")!=="true")});document.querySelector("#wire-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),Ci.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.material.wireframe=t)})});document.querySelector("#grid-toggle").addEventListener("click",n=>{const t=n.currentTarget.getAttribute("aria-checked")!=="true";n.currentTarget.setAttribute("aria-checked",String(t)),io.visible=t});function Oo(n){const t=(Number(n.value)-Number(n.min))/(Number(n.max)-Number(n.min))*100;n.style.background=`linear-gradient(to right, #607d75 ${t}%, #d5dad7 ${t}%)`}const jc=document.querySelector("#sunlight");function Nh(){const n=Number(jc.value);jn.state.sunScale=n/2.7,document.querySelector("#sun-value").value=`${Math.round(n/2.7*100)}%`,Oo(jc)}jc.addEventListener("input",Nh);Nh();const Cr=document.querySelector("#daytime"),as=document.querySelector("#dayspeed"),Kc=document.querySelector("#daynight-toggle");function Yr(n){jn.setAuto(n),Kc.setAttribute("aria-checked",String(n))}Yr(!1);Cr.addEventListener("input",()=>{Yr(!1),jn.setTime(Number(Cr.value)),Oo(Cr)});as.addEventListener("input",()=>{jn.setSpeed(Number(as.value)),document.querySelector("#speed-value").value=`${as.value}s / 天`,Oo(as)});Kc.addEventListener("click",()=>{Yr(Kc.getAttribute("aria-checked")!=="true")});Oo(Cr);Oo(as);document.querySelector("#panel-toggle").addEventListener("click",()=>{document.querySelector("#control-panel").classList.toggle("collapsed")});window.innerWidth<680&&(document.querySelector("#control-panel").classList.add("collapsed"),Gi("hero",!0));let c0;function Il(n){const t=document.querySelector("#toast");t.textContent=n,t.classList.add("show"),clearTimeout(c0),c0=setTimeout(()=>t.classList.remove("show"),2200)}Vr=Pv({renderer:Fe,camera:wn,controls:Ce,layers:vi,setView:Gi,showToast:Il,requestRender:ci});document.querySelector("#capture-button").addEventListener("click",()=>{bn.render();const n=document.createElement("a");n.download=`modern-villa-${new Date().toISOString().slice(0,10)}.png`,n.href=Fe.domElement.toDataURL("image/png"),n.click(),Il("场景图片已保存")});document.querySelector("#fullscreen-button").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Il("当前浏览器不支持全屏模式")}});window.addEventListener("keydown",n=>{if(n.target instanceof HTMLInputElement)return;const t={1:"hero",2:"floor1",3:"floor2",4:"attic",5:"interior",6:"roof"};t[n.key]&&Gi(t[n.key]),n.key.toLowerCase()==="r"&&Gi(Ti),n.key.toLowerCase()==="a"&&Kr(!Ce.autoRotate),n.key.toLowerCase()==="g"&&document.querySelector("#grid-toggle").click()});window.addEventListener("resize",()=>{wn.aspect=window.innerWidth/window.innerHeight,wn.updateProjectionMatrix(),Fe.setSize(window.innerWidth,window.innerHeight),Fe.setPixelRatio(Math.min(window.devicePixelRatio,Lo)),bn.setSize(window.innerWidth,window.innerHeight),bn.setPixelRatio(Math.min(window.devicePixelRatio,Lo)),bh(),ci()});function dx(n){return n<.5?4*n**3:1-(-2*n+2)**3/2}let Za=0,$a=0;const hx=1e3/30;let ja=-1;function Fh(n){requestAnimationFrame(Fh);const t=Math.min(Za?(n-Za)/1e3:0,.05);Za=n;let e=!1;if(xi){e=!0;const a=Math.min((n-xi.start)/xi.duration,1),c=dx(a);wn.position.lerpVectors(xi.fromPosition,xi.destination,c),Ce.target.lerpVectors(xi.fromTarget,xi.target,c),a===1&&(xi=null,Ce.enabled=!0)}Ce.update(),jn.update(t);const i=Ti==="hero"||Ti==="floor1"||Ti==="interior";if(i)for(const a of Th)a(n/1e3);const s=jn.state.auto||Ce.autoRotate||e||i,o=n-$a>=hx-.5;if((s||qc)&&(!$a||o)){qc=!1,$a=n;const a=jn.state.auto?.025:0,c=jn.state.hours;c!==ja&&Math.abs(c-ja)>=a&&(ja=c,Fe.shadowMap.needsUpdate=!0),fs.uniforms.focus.value=wn.position.distanceTo(Ce.target),bn.render()}}const ps=new URLSearchParams(window.location.search);ps.has("clean")&&(document.querySelector(".ui-layer").hidden=!0);Gi(ps.get("view")||"hero",!0);ps.has("time")&&jn.setTime(Number(ps.get("time")));ps.has("speed")&&(as.value=ps.get("speed"),as.dispatchEvent(new Event("input")));ps.get("auto")==="0"&&Yr(!1);jn.update(0);setTimeout(()=>document.querySelector("#loading-screen").classList.add("loaded"),350);requestAnimationFrame(Fh);
